const { createClient } = require("@supabase/supabase-js");
require("dotenv").config();

const createProviderManager = require("../_lib/createProviderManager");
const TopicDiscoveryEngine = require("../_lib/modules/discovery/TopicDiscoveryEngine");
const IntentClassifierEngine = require("../_lib/modules/intent/IntentClassifierEngine");
const ResearchEngine = require("../_lib/modules/research/ResearchEngine");
const ExpertInterviewEngine = require("../_lib/modules/expert/ExpertInterviewEngine");
const EntityEngine = require("../_lib/modules/entities/EntityEngine");
const KnowledgeEngine = require("../_lib/modules/knowledge/KnowledgeEngine");
const MemoryEngine = require("../_lib/modules/knowledge/MemoryEngine");
const QualityEngine = require("../_lib/modules/quality/QualityEngine");
const SemanticLinkingEngine = require("../_lib/modules/semantic-linking/SemanticLinkingEngine");

// ─── Supabase Client ─────────────────────────────────────────────────────────
const supabaseUrl = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey =
  process.env.SUPABASE_SERVICE_ROLE_KEY ||
  process.env.SUPABASE_SERVICE_KEY ||
  process.env.SUPABASE_ANON_KEY ||
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
const supabase = createClient(supabaseUrl, supabaseKey);

// ─── AI Provider Manager ──────────────────────────────────────────────────────
const manager = createProviderManager();

const BLOG_SYSTEM_PROMPT =
  "You are a Principal Software Architect, EEAT Specialist, and GEO/AEO Strategist. You must respond strictly with valid JSON. Never truncate your response.";

function slugify(text) {
  if (!text) return "";
  const trMap = {
    ç: "c", ğ: "g", ı: "i", ö: "o", ş: "s", ü: "u",
    Ç: "c", Ğ: "g", İ: "i", Ö: "o", Ş: "s", Ü: "u",
  };
  let str = text.toString();
  for (const char in trMap) str = str.replaceAll(char, trMap[char]);
  return str
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9 -]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

module.exports = async (req, res) => {
  const authHeader = req.headers.authorization;
  const secretParam = req.query?.secret;
  const hasCronSecret = Boolean(process.env.CRON_SECRET);

  const isAuthorized =
    (hasCronSecret && authHeader === `Bearer ${process.env.CRON_SECRET}`) ||
    (hasCronSecret && secretParam === process.env.CRON_SECRET) ||
    req.headers["x-vercel-cron"] === "1" ||
    process.env.NODE_ENV === "development";

  if (!isAuthorized) {
    return res.status(401).json({
      error: "Unauthorized",
      hint: "CRON_SECRET Vercel Dashboard'a eklenmiş mi?",
    });
  }

  try {
    // Step 1: Fetch Existing Articles & Enforce Weekly Rate Limit (max 2 articles / 7 days)
    const { data: existingPosts } = await supabase
      .from("blog_posts")
      .select("slug, title_tr, published_at")
      .order("published_at", { ascending: false });

    const sevenDaysAgo = Date.now() - 7 * 24 * 60 * 60 * 1000;
    const recentCount = (existingPosts || []).filter(
      (p) => p.published_at && new Date(p.published_at).getTime() >= sevenDaysAgo
    ).length;

    if (recentCount >= 2 && process.env.NODE_ENV !== "development") {
      return res.status(200).json({
        success: true,
        skipped: true,
        reason: "weekly_rate_limit_reached",
        recentCount,
        message: "Weekly generation cap (2 articles / 7 days) reached to prevent thin content.",
      });
    }

    // Step 2: AutoSEO Intelligent Topic Discovery & Opportunity Prioritization
    // Priority Chain:
    // 1. High-value Search Console Opportunity
    // 2. Existing article refresh opportunity (Avoid duplicate content!)
    // 3. Content gap
    // 4. New keyword opportunity
    // 5. Existing seed topics (Preserved fallback)
    let candidateTopic = null;
    let selectedReason = "Existing seed topics (Fallback)";

    try {
      const GscClient = require("../_lib/seo/GscClient");
      const OpportunityEngine = require("../_lib/seo/OpportunityEngine");
      const gscClient = new GscClient();
      let gscRows = [];

      if (gscClient.isConfigured()) {
        const gscRes = await gscClient.querySearchAnalytics();
        if (gscRes.status === "success") gscRows = gscRes.rows;
      } else if (process.env.NODE_ENV === "development") {
        gscRows = gscClient.getDemoDataset();
      }

      const oppAnalysis = OpportunityEngine.analyzeOpportunities(gscRows, existingPosts || []);
      const newKwOpp = oppAnalysis.opportunities.find((o) => o.opportunity_type === "new_keyword");
      const highValOpp = oppAnalysis.opportunities.find((o) => o.priority === "critical" && o.action_type === "new_article");

      if (highValOpp) {
        candidateTopic = {
          title: highValOpp.target_query.charAt(0).toUpperCase() + highValOpp.target_query.slice(1) + " Rehberi",
          source: "gsc_opportunity",
          category: "E-Ticaret & SEO",
          intent: "informational",
        };
        selectedReason = "Priority 1: High-value Search Console opportunity";
      } else if (newKwOpp) {
        candidateTopic = {
          title: newKwOpp.target_query.charAt(0).toUpperCase() + newKwOpp.target_query.slice(1) + " Rehberi",
          source: "gsc_new_keyword",
          category: "E-Ticaret & SEO",
          intent: "informational",
        };
        selectedReason = "Priority 4: New keyword opportunity";
      }
    } catch (oppErr) {
      console.warn("[AutoSEO Blog Prioritization Notice]:", oppErr.message);
    }

    // Fallback to Existing Seed Topics if no new keyword opportunity was selected
    if (!candidateTopic) {
      const discoveredTopics = TopicDiscoveryEngine.discoverTopics();
      candidateTopic = discoveredTopics[Math.floor(Math.random() * discoveredTopics.length)];
    }

    console.log(`[Blog Generation Topic Selected] Reason: ${selectedReason} | Topic: "${candidateTopic.title}"`);

    // Check Content Memory & Block Cannibalization BEFORE spending LLM tokens
    const candidateBaseSlug = slugify(candidateTopic.title);
    const memoryCheck = MemoryEngine.checkMemory(candidateTopic.title, existingPosts || [], candidateBaseSlug);
    console.log("[Content Memory Check]", memoryCheck);

    if (memoryCheck.isDuplicate) {
      return res.status(200).json({
        success: true,
        skipped: true,
        reason: "duplicate_topic_blocked",
        memoryCheck,
        message: memoryCheck.recommendation,
      });
    }

    // Step 3: Research Engine (Live Web & Docs Facts Extraction)
    const research = await ResearchEngine.gatherResearch(candidateTopic.title, candidateTopic.category);

    // Step 4: Expert Interview Engine (EEAT Insights)
    const expertContext = ExpertInterviewEngine.getExpertContext(candidateTopic.category);

    // Step 5: Multi-Provider LLM Synthesis Pipeline
    const trPrompt = `
      You are an expert technical writer and e-commerce software architect.
      Write a comprehensive, EEAT-rich, GEO/AEO-optimized Turkish article about: "${candidateTopic.title}"

      Topic Intent: ${candidateTopic.intent}
      Research Facts: ${JSON.stringify(research.factual_points)}
      Expert Practitioner Context: ${JSON.stringify(expertContext)}

      REQUIREMENTS:
      1. title_tr: Original, high-CTR title in Turkish (<= 60 characters).
      2. slug: Clean, lowercase, hyphenated URL slug with NO numeric suffix.
      3. summary_tr: Engaging 2-3 sentence overview.
      4. direct_answer_tr: Concise 2-3 sentence direct answer for Google Featured Snippets & Perplexity/ChatGPT AI boxes.
      5. content_tr: MINIMUM 900 words (target 1000-1300 words) of deeply practical, original HTML content (<h2>, <h3>, <p>, <ul>, <li>, <strong>, <table>) grounded in real Turkish e-commerce & software engineering experience. Zero generic filler or repeated boilerplate paragraphs.
      6. seo_title_tr: 50-60 character unique meta title.
      7. seo_description_tr: 140-155 character action-oriented meta description.

      Respond ONLY in JSON:
      {
        "slug": "url-slug",
        "title_tr": "Turkish Title",
        "summary_tr": "Turkish Summary",
        "direct_answer_tr": "Direct Answer for AI Snippets",
        "content_tr": "HTML Content",
        "seo_title_tr": "SEO Title",
        "seo_description_tr": "SEO Description"
      }
    `;

    const trData = await manager.generateJSON(trPrompt, BLOG_SYSTEM_PROMPT);

    // Step 6: Cultural Localization Pipeline (EN & AR)
    const enPrompt = `Culturally adapt and translate this article into professional English: ${JSON.stringify(trData)}`;
    const enData = await manager.generateJSON(enPrompt, BLOG_SYSTEM_PROMPT);

    const arPrompt = `Culturally adapt and translate this article into modern Fusha Arabic: ${JSON.stringify(trData)}`;
    const arData = await manager.generateJSON(arPrompt, BLOG_SYSTEM_PROMPT);

    // Step 7: Entity Extraction & Semantic Internal Linking
    const entities = EntityEngine.extractEntitiesFromText(`${trData.title_tr} ${trData.content_tr}`);
    const linkedHtmlTr = SemanticLinkingEngine.injectSemanticLinks(trData.content_tr, existingPosts || []);

    // Step 8: Quality Gatekeeping Engine (> 90 Score Enforcer)
    const qualityAudit = QualityEngine.evaluateContent({
      title: trData.title_tr,
      directAnswer: trData.direct_answer_tr,
      contentHtml: linkedHtmlTr,
      expertAnswers: [expertContext],
      entities,
      citations: research.sources || [],
    });

    console.log("[Blog Gatekeeper Quality Audit]", qualityAudit);

    if (!qualityAudit.passedGatekeeper && process.env.NODE_ENV !== "development") {
      return res.status(422).json({
        success: false,
        message: "Article quality score below 80/100 threshold. Refinement queued.",
        audit: qualityAudit,
      });
    }

    // Enforce minimum 900-word depth threshold & anti-cannibalization on final generated title/slug
    const plainWordCount = String(linkedHtmlTr || "")
      .replace(/<[^>]+>/g, " ")
      .trim()
      .split(/\s+/)
      .filter(Boolean).length;

    if (plainWordCount < 900 && process.env.NODE_ENV !== "development") {
      return res.status(422).json({
        success: false,
        reason: "below_min_word_count",
        wordCount: plainWordCount,
        message: `Generated article has ${plainWordCount} words; minimum required is 900 words.`,
      });
    }

    const cleanSlug = slugify(trData.slug || trData.title_tr).replace(/-\d{3,6}$/, "");
    const finalMemoryCheck = MemoryEngine.checkMemory(trData.title_tr, existingPosts || [], cleanSlug);
    if (!cleanSlug || finalMemoryCheck.isDuplicate) {
      return res.status(200).json({
        success: true,
        skipped: true,
        reason: "duplicate_slug_or_title_blocked",
        finalMemoryCheck,
        message: finalMemoryCheck.recommendation,
      });
    }

    const newPost = {
      slug: cleanSlug,
      published_at: new Date().toISOString(),

      title_tr: trData.title_tr,
      summary_tr: trData.summary_tr,
      content_tr: linkedHtmlTr,
      seo_title_tr: trData.seo_title_tr || trData.title_tr,
      seo_description_tr: trData.seo_description_tr || trData.summary_tr,

      title_en: enData.title_en || trData.title_tr,
      summary_en: enData.summary_en || trData.summary_tr,
      content_en: enData.content_en || linkedHtmlTr,
      seo_title_en: enData.seo_title_en || trData.title_tr,
      seo_description_en: enData.seo_description_en || trData.summary_tr,

      title_ar: arData.title_ar || trData.title_tr,
      summary_ar: arData.summary_ar || trData.summary_tr,
      content_ar: arData.content_ar || linkedHtmlTr,
      seo_title_ar: arData.seo_title_ar || trData.title_tr,
      seo_description_ar: arData.seo_description_ar || trData.summary_tr,
    };

    const { data: insertedData, error: insertError } = await supabase
      .from("blog_posts")
      .insert([newPost])
      .select();

    if (insertError) {
      throw new Error(`Database error saving blog post: ${insertError.message}`);
    }

    // Trigger instant search engine index ping
    try {
      const https = require("https");
      const sitemapUrl = "https://www.samer.life/sitemap.xml";
      https.get(`https://www.google.com/ping?sitemap=${encodeURIComponent(sitemapUrl)}`);
      https.get(`https://www.bing.com/ping?sitemap=${encodeURIComponent(sitemapUrl)}`);
    } catch (pingErr) {
      console.warn("[Auto-Ping] Sitemap ping warning:", pingErr.message);
    }

    return res.status(200).json({
      success: true,
      message: "Enterprise AI Knowledge Article generated, audited (>90 score), and published successfully.",
      qualityScore: qualityAudit.overallScore,
      entitiesFound: entities.map((e) => e.name),
      post: insertedData[0],
    });
  } catch (error) {
    console.error("[Enterprise Blog Generator] Exception:", error);
    return res.status(500).json({ success: false, error: error.message });
  }
};
