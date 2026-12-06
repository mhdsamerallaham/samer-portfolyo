# Samer Pose Generation Prompts (Gemini Image / Nano Banana)

> **Why this file exists:** `.env.local` with `GEMINI_API_KEY` was not present in the workspace, so Shutter Street currently uses cleanly cut-out studio photos from `public/samer/poses/` mapped to the exact drop-in filenames below.
>
> **Zero-code-change drop-in:** Generate any pose below using Google AI Studio or the Gemini API (`gemini-3-pro-image-preview` / `gemini-3.1-flash-image-preview` / `gemini-2.5-flash-image`), remove the flat `#00FF00` chroma background, save as transparent WebP (`960×1320` max) into `public/samer/poses/<filename>`, and reload `/design-preview-d` — no code changes required.

---

## Reference Photo Input
Upload 2–3 of Samer's existing studio photos from `public/samer/poses/` (e.g., `avatar.jpeg`, `You_are_given_5_images__202606280040.jpeg`, `You_are_given_5_images__202606272305.jpeg`) alongside each prompt to preserve exact likeness, glasses, beard, and black ribbed turtleneck.

---

## 1. `pose-front.webp` (Chapters 0–1: Entry & Hero)
```text
Editorial studio portrait of this exact man (short buzzed dark hair, trimmed beard, dark rectangular glasses, wearing a fitted black ribbed turtleneck sweater), standing straight facing the camera with relaxed posture and hands in trouser pockets, waist-up three-quarter shot, calm confident expression, dramatic hard top-down key light with deep navy-black shadows and subtle crisp rim light on shoulders. High-contrast monochrome portrait, dramatic rim light, solid flat #00FF00 background, no shadow on background, sharp clean silhouette edges.
```

## 2. `pose-left.webp` (Chapter 3: Looking toward left shop windows)
```text
Editorial studio portrait of this exact man (short buzzed dark hair, trimmed beard, dark rectangular glasses, wearing a fitted black ribbed turtleneck sweater), torso angled 35 degrees to the viewer's left, head turned further left looking intently toward a lit shop window off-frame left, waist-up shot, dramatic hard directional key light from the left side with deep shadows on the right. High-contrast monochrome portrait, dramatic rim light, solid flat #00FF00 background, no shadow on background, sharp clean silhouette edges.
```

## 3. `pose-right.webp` (Chapter 3: Looking toward right shop windows)
```text
Editorial studio portrait of this exact man (short buzzed dark hair, trimmed beard, dark rectangular glasses, wearing a fitted black ribbed turtleneck sweater), torso angled 35 degrees to the viewer's right, head turned further right looking intently toward a lit shop window off-frame right, waist-up shot, dramatic hard directional key light from the right side with deep shadows on the left. High-contrast monochrome portrait, dramatic rim light, solid flat #00FF00 background, no shadow on background, sharp clean silhouette edges.
```

## 4. `pose-arms.webp` (Chapter 2: Services / Roller Shutters)
```text
Editorial studio portrait of this exact man (short buzzed dark hair, trimmed beard, dark rectangular glasses, wearing a fitted black ribbed turtleneck sweater), standing straight facing camera with arms crossed firmly over chest, calm authoritative engineering posture, waist-up shot, hard overhead studio light sculpting cheekbones and forearms. High-contrast monochrome portrait, dramatic rim light, solid flat #00FF00 background, no shadow on background, sharp clean silhouette edges.
```

## 5. `pose-point.webp` (Chapter 2/3: Gesturing toward lit shopfront)
```text
Editorial studio portrait of this exact man (short buzzed dark hair, trimmed beard, dark rectangular glasses, wearing a fitted black ribbed turtleneck sweater), three-quarter angle leaning slightly forward and gesturing subtly with one open hand toward the side as if presenting a storefront display, confident focused expression, waist-up shot. High-contrast monochrome portrait, dramatic rim light, solid flat #00FF00 background, no shadow on background, sharp clean silhouette edges.
```

## 6. `pose-laptop.webp` (Chapter 4: Proof / Engineering Metrics)
```text
Editorial studio portrait of this exact man (short buzzed dark hair, trimmed beard, dark rectangular glasses, wearing a fitted black ribbed turtleneck sweater), standing three-quarter view holding an open matte-black laptop in one arm while looking down slightly at the screen with subtle upward screen-glow reflecting softly on his glasses, waist-up shot. High-contrast monochrome portrait, dramatic rim light, solid flat #00FF00 background, no shadow on background, sharp clean silhouette edges.
```

## 7. `pose-up.webp` (Chapter 6: Finale / Looking up as camera pulls back)
```text
Editorial studio portrait of this exact man (short buzzed dark hair, trimmed beard, dark rectangular glasses, wearing a fitted black ribbed turtleneck sweater), standing waist-up with chin tilted slightly upward looking up toward a bright doorway light above, subtle confident half-smile, strong top-down rim lighting tracing head and shoulders. High-contrast monochrome portrait, dramatic rim light, solid flat #00FF00 background, no shadow on background, sharp clean silhouette edges.
```
