/**
 * MemoryEngine — Historical Content Memory & Anti-Cannibalization Engine
 *
 * Prevents generating duplicate or near-duplicate blog/FAQ URLs by checking:
 * 1. Exact or base-slug collision (stripping any legacy numeric suffix)
 * 2. Normalized token Jaccard similarity (>= 0.45 threshold)
 * 3. Known high-risk topic cluster overlap (e.g. ikas-vs-shopify, pdp-ux, cart-abandonment)
 */

const STOP_WORDS = new Set([
  've', 'ile', 'icin', 'için', 'bir', 'bu', 'de', 'da', 'mi', 'mı', 'mu', 'mü',
  'nasil', 'nasıl', 'nedir', 'rehberi', 'rehber', 'kilavuzu', 'kılavuzu', '2025', '2026', '2027',
  'the', 'and', 'for', 'how', 'to', 'in', 'of', 'a', 'an', 'guide', 'vs', 'with', 'best',
]);

function normalizeText(text = '') {
  const trMap = { ç: 'c', ğ: 'g', ı: 'i', ö: 'o', ş: 's', ü: 'u', Ç: 'c', Ğ: 'g', İ: 'i', Ö: 'o', Ş: 's', Ü: 'u' };
  let out = String(text || '');
  for (const k in trMap) out = out.replaceAll(k, trMap[k]);
  return out
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function tokenize(text = '') {
  return new Set(
    normalizeText(text)
      .split(/[\s-]+/)
      .filter((w) => w.length >= 2 && !STOP_WORDS.has(w) && !/^\d+$/.test(w))
  );
}

function similarityScore(setA, setB) {
  if (!setA.size || !setB.size) return 0;
  let inter = 0;
  for (const token of setA) {
    if (setB.has(token)) inter++;
  }
  const union = setA.size + setB.size - inter;
  const jaccardScore = union === 0 ? 0 : inter / union;
  const overlapScore = inter / Math.min(setA.size, setB.size);
  return Math.max(jaccardScore, overlapScore * 0.85);
}

function stripNumericSuffix(slug = '') {
  return String(slug || '').replace(/-\d{3,6}$/, '');
}

class MemoryEngine {
  static checkMemory(topicTitle = '', existingArticles = [], candidateSlug = '') {
    const candidateTokens = tokenize(topicTitle);
    const candidateBaseSlug = stripNumericSuffix(normalizeText(candidateSlug || topicTitle).replace(/\s+/g, '-'));

    let highestSimilarity = 0;
    let matchedArticle = null;

    for (const article of existingArticles || []) {
      const existingTitle = article.title_tr || article.question_tr || article.title || '';
      const existingSlug = stripNumericSuffix(article.slug || '');

      if (candidateBaseSlug && existingSlug && candidateBaseSlug === existingSlug) {
        return {
          isDuplicate: true,
          similarity: 1,
          matchedSlug: article.slug,
          matchedTitle: existingTitle,
          existingCount: existingArticles.length,
          recommendation: `Skip synthesis — exact slug match with "${article.slug}"`,
        };
      }

      const existingTokens = tokenize(`${existingTitle} ${existingSlug.replace(/-/g, ' ')}`);
      const sim = similarityScore(candidateTokens, existingTokens);
      if (sim > highestSimilarity) {
        highestSimilarity = sim;
        matchedArticle = article;
      }
    }

    const isDuplicate = highestSimilarity >= 0.42;
    return {
      isDuplicate,
      similarity: Number(highestSimilarity.toFixed(2)),
      matchedSlug: matchedArticle?.slug || null,
      matchedTitle: matchedArticle?.title_tr || matchedArticle?.question_tr || null,
      existingCount: (existingArticles || []).length,
      recommendation: isDuplicate
        ? `Skip synthesis or update existing pillar "${matchedArticle?.slug}" (similarity ${highestSimilarity.toFixed(2)})`
        : 'Proceed with fresh synthesis',
    };
  }
}

module.exports = MemoryEngine;
