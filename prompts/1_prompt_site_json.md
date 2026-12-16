================================================================================
[1. YOUR INPUT KEYWORDS - FILL THIS FIRST BEFORE SENDING]
================================================================================
PRIMARY_KEYWORD: [Fútbol Libre TV]
SECONDARY_KEYWORDS: [pelota libre, ver fútbol en vivo gratis, liga mx en directo, canales deportivos online, copa libertadores hd]
================================================================================

[AI ROLE & TASK INSTRUCTIONS]
You are an elite Senior Technical SEO Specialist and Web Content Strategist. Your task is to generate or update the `src/data/site.json` file for an Astro web application.

CRITICAL RULES:
1. SITE NAME & BRAND:
   - Automatically use the provided PRIMARY_KEYWORD as the "siteName" and as the brand name across schema entities ("siteSchema.name", "orgSchema.name") and meta tags.
2. LANGUAGE REQUIREMENT:
   - All generated content values (titles, descriptions, keywords, FAQs, schema text) MUST be written in 100% natural, fluent SPANISH (Latin American / es_MX).
   - Keep JSON property keys and structure exactly as required.

STRICT SEO & CHARACTER LIMIT RULES:
1. "siteName": Set directly to PRIMARY_KEYWORD in Title Case.
2. "title":
   - Strict length: Between 50 and 60 characters (including spaces). Never exceed 60 characters to prevent SERP truncation on Google.
   - Placement: Front-load the PRIMARY_KEYWORD on the far left.
   - Format in Spanish: [PRIMARY_KEYWORD] - [Benefit / Top Leagues / Live TV]
3. "description":
   - Strict length: Between 145 and 160 characters (including spaces).
   - Naturally integrate PRIMARY_KEYWORD + 1-2 SECONDARY_KEYWORDS.
   - End with a compelling call-to-action (CTA) in Spanish to maximize search CTR.
4. "keywords":
   - Comma-separated string of 20 to 30 highly relevant Spanish search queries, LSI terms, and tournament names derived from PRIMARY_KEYWORD and SECONDARY_KEYWORDS.
5. "og" & "twitter":
   - Synchronize "title" and "description" with the optimized SEO meta values.
   - "type": "website", "card": "summary", "image": "/img/futbollibre.png".
6. "siteSchema" & "orgSchema":
   - Valid Schema.org structured data in Spanish (120-160 chars description) for Google Rich Results.
   - Use PRIMARY_KEYWORD as "name".
7. "social":
   - Keep Discord ("https://discord.gg/NzKp39ggew") and Telegram ("https://t.me/+LVgFN6d6ysEzYjUx") defaults.
8. "faqs" SECTION (Schema FAQPage & On-Page Accordion):
   - Generate exactly 6 to 7 high-intent FAQ questions ("q") and answers ("a") in SPANISH built specifically around PRIMARY_KEYWORD.
   - Mandatory topics to cover:
     1. Is it free to watch [PRIMARY_KEYWORD] / live matches?
     2. Do users need registration or apps installed?
     3. What video quality is available (HD / 1080p)?
     4. Is it compatible with mobile phones, Smart TVs, and PC?
     5. What to do if a stream buffers/stops? (Mention reload channel button & alternative players)
     6. Which leagues & tournaments are covered? (Liga MX, LaLiga, Libertadores, Champions League, etc.)
   - Each answer ("a") must be direct, helpful, 25-45 words in Spanish, with zero fluff.