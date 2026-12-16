# 🚀 SEO Prompts Toolkit for Astro

Aapke project ke liye teeno prompts update kar diye gaye hain:

### 🌟 Key Highlights:
1. **Simplified Inputs:** Aapko sirf **`PRIMARY_KEYWORD`** aur **`SECONDARY_KEYWORDS`** provide karne hain.
2. **Primary Keyword = Site Name:** AI automatically aapke `PRIMARY_KEYWORD` ko hi as a **Site Name / Brand Name** use karega har jagah (Metadata, H1, Article, Schema, aur FAQs mein).
3. **Prompt Language:** English instructions (for 100% precision from any AI).
4. **Generated Output:** 100% Spanish (`es_MX`).
5. **Internal Linking & FAQ:** Tamam internal links (`/#agenda`, `/#canales`, `/deportes`) aur FAQs automatically primary keyword ke mutabiq generate hon ge.

---

## 📁 Prompts Overview

| Prompt File | Target Project File | What it Generates / Updates |
| :--- | :--- | :--- |
| **[`1_prompt_site_json.md`](./1_prompt_site_json.md)** | `src/data/site.json` | SEO Title (50-60 chars), Description (145-160 chars), Keywords, Social Meta, Schema.org, & 6-7 custom Spanish FAQs. |
| **[`2_prompt_home_intro.md`](./2_prompt_home_intro.md)** | `src/content/home-intro.md` | Single `# H1` tag (20-45 chars), 25-45 words Spanish lead intro with primary keyword & internal link to `/deportes`. |
| **[`3_prompt_home_article.md`](./3_prompt_home_article.md)** | `src/content/home-article.md` | Complete SEO article in Spanish (250-450 words) with `## H2` structure, 1.5-2.5% keyword density, bullet points, and mandatory internal links to `/#agenda`, `/#canales`, and `/deportes`. |

---

## 🛠️ Step-by-Step Usage

1. Open any prompt file (e.g. [`1_prompt_site_json.md`](./1_prompt_site_json.md)).
2. Fill only these 2 lines at the top:
   ```text
   PRIMARY_KEYWORD: [Enter your Primary Keyword here]
   SECONDARY_KEYWORDS: [Enter your Secondary / LSI Keywords here]
   ```
3. Copy the whole prompt and paste it into ChatGPT, Claude, or Gemini.
4. Copy the generated response and paste it directly into your project's corresponding file.
