# Drop-In Portfolio Images Folder

This portfolio **automatically discovers** any image placed inside `public/images/profile/` or `public/images/projects/<project-slug>/`!

## How to add images

1. **Profile Photo (Hero Card):**
   - Drop your preferred portrait photo into `public/images/profile/` (the first image alphabetically is used, with `portrait.*` prioritized).
   - Remove `linkedin-portrait.jpg` if you replace it with a newer photo without the green ring.

2. **Project Screenshots / Covers:**
   - Drop any `.png`, `.jpg`, `.jpeg`, `.webp`, `.avif`, `.gif`, or `.svg` file into the matching folder under `public/images/projects/<slug>/`:
     - Images named `cover.*` or starting with `01-` / `1-` are automatically picked as the **card cover image** and shown first in the project modal gallery.
     - Additional images in the same folder appear automatically in the **Preview Gallery** inside the project's Case-Study modal!

3. **Security Reminder for BCA Projects:**
   - Never drop unredacted screenshots showing confidential internal application names or real banking/customer data into `bca-*` folders.
   - Keep those folders using safe, redacted, or custom architecture diagrams.

## Project Folder Slugs

- **Apple:** `lume-style`, `doglens`, `naendi`, `behind-the-reefs`, `connecta`, `lingoquest`
- **BCA (Confidential):** `bca-learning-assistant`, `bca-agentic-networking`, `bca-ocr-checklist`, `bca-multimodal-tts`
- **Research:** `youtube-clickbait-paper`, `bca-ai-exploration`, `yucca-ai`, `cyberbullying-bilstm`, `movie-sentiment-analysis`, `news-headline-bigru`, `superhero-dialogue-hmm`, `diet-recommender`, `cervical-cancer-clustering`
- **Web & Games:** `uc-entrepreneurial-test`, `skillhub`, `nusantara-kafe`, `flover`, `restaurant-management`

## Volunteering Folder Slugs

Drop photos for the **Volunteering** section into `public/images/volunteering/<slug>/` (same `cover.*` priority rule):

- `beyond-guest-speaker`
- `smak-frateran-ai-workshop`
- `bebras-gerakan-pandai-lo`

After dropping new images, rebuild/redeploy on Vercel (or push to GitHub) and they appear automatically — no code changes needed!
