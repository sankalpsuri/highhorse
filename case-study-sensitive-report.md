# Case Study Sensitive Data Audit

Audited: 2026-12-11  
Scope: All 14 `caseStudy` documents in Sanity, plus the `/case-studies` listing page and service-page `relatedCaseStudies` references.  
Method: Full text extraction of every field (challenge, solution, summary, results, testimonial, SEO, images) via GROQ query. No content was modified.

---

## 1. Client Ad Spend / Internal Revenue Figures

| Case Study | Field | Exact Text | Risk |
|---|---|---|---|
| HIOKI India | challenge (body text) | "High Horse has managed approximately **₹20.9 lakh** in Google Ads spend" | Specific client ad budget disclosed — may be confidential |
| HIOKI India | challenge (outcomes section) | "**₹20.9 Lakh+ Google Ads Spend Managed**: Approximately ₹20.9 lakh invested through the managed Google Ads programme" | Same figure repeated |
| QIQI | challenge (body text) | "Up to **7X ROAS**" and "Consistent **5X ROAS**" with "approximately **₹5 in attributed revenue for every ₹1 spent**" | ROAS multipliers may imply revenue ranges if ad spend is known internally |
| FECH Moving & Cleaning | challenge (body text) | "**Ad spend reduced by 35%**" and "**Cost per conversion dropped to just $42**" | Client cost structure exposed |
| FECH Moving & Cleaning | results field | "**$59.70** — efficient cost per conversion" | Contradicts the $42 figure in body text; both expose cost data |
| PPC service page | relatedCaseStudies overrideMetrics for Bawa | "2.99K — total clicks, 90.1K — total impressions, 3.3% — avg CTR, 11.3 — avg position" | Campaign performance metrics |
| PPC service page | relatedCaseStudies overrideMetrics for FECH | "590 — total clicks, 8.25K — total impressions, 7.2% — avg CTR, 21.1 — avg position" | Campaign performance metrics |

---

## 2. Personal Names of Client Staff

No personal names of client employees, founders, or staff appear in any case study text, testimonial, or SEO field. No testimonial fields are populated on any of the 14 case studies.

---

## 3. Emails, Phone Numbers, Login Details, API Keys, Tokens

None found in any case study content. No emails, phone numbers, passwords, API keys, tokens, account IDs, property IDs, or campaign IDs appear in any text field.

---

## 4. Internal Dashboard / Drive Links

None found. No Google Drive, Google Analytics, Search Console, Google Ads dashboard, or other internal URLs appear in any case study text.

---

## 5. Screenshots with Sensitive Data

No result images (`resultImages`) or proof images (`proofImage`) exist on any of the 14 case studies. The only images are logos and cover images (decorative/branded), listed below for completeness:

| Case Study | Image | Filename |
|---|---|---|
| Party Rack India | Cover | party rack.jpg |
| Easy Access | Cover | 9jhFD5FsOI3BHECRs6K0nD805w8.webp |
| Just Pure | Cover | WhatsApp Image 2026-11-27 at 2.36.52 PM.jpeg |
| HIOKI India | Cover | Hioki.jpg |
| Bawa Polymers | Cover | FnaJPoHxg6eC07HJtbRPZlVqo.avif |
| FECH Moving & Cleaning | Cover | gucjbsckHGIB4aFAWHTa1K5O0s.webp |
| Setmi | Cover | Artboard 3(6).png |
| Easy Vape | Cover | easy wave.jpg |
| Sud & Sud | Cover | Sud & sud.jpg |
| QIQI | Cover | QiQi.jpg |
| Powdertek | Cover | Powder teck.jpg |
| Antharaah Naturestay | Cover | Antharaah Nature Stay.jpg |
| Skylive | Cover | skylive.jpg |
| Terra Curtains | Cover | WhatsApp Image 2026-11-27 at 2.36.51 PM(1).jpeg |

Note: Cover images are brand/product photos. I cannot visually inspect Sanity-hosted images to confirm no dashboard screenshots were uploaded with misleading filenames — manual visual review recommended for all cover images.

---

## 6. Client Approval Status

There is no "approval" or "consent" field in the `caseStudy` Sanity schema. All 14 case studies name their client by brand name. There is no way to determine from the data alone whether each client has approved publication. This should be verified externally.

Client names published:

1. Party Rack India
2. Easy Access
3. Just Pure
4. HIOKI India
5. Bawa Polymers
6. FECH Moving & Cleaning
7. Setmi
8. Easy Vape
9. Sud & Sud
10. QIQI
11. Powdertek
12. Antharaah Naturestay
13. Skylive
14. Terra Curtains

---

## 7. Data Quality Issue: Content Mismatch

| Case Study | Issue |
|---|---|
| **Setmi** | The challenge/solution text contains **Bawa Polymers** content, not Setmi content. The body text is an exact copy of the Bawa Polymers case study. The SEO title/description reference Setmi and WhatsApp retargeting, but the body text describes insulating varnish manufacturing. This is a content error, not a sensitivity issue, but worth flagging. |

---

## Summary

- **Sensitive financial data found**: HIOKI (₹20.9L ad spend), FECH ($42–$59.70 cost/conversion, 35% spend reduction), QIQI (5–7X ROAS). These expose client cost structures and campaign economics.
- **No personal names, emails, phone numbers, login details, API keys, tokens, or internal links** found in any case study.
- **No result/proof screenshots** exist on any case study. Cover images should be manually reviewed.
- **No client approval tracking** exists in the schema — recommend adding an approval field or maintaining an external approval log.
- **Content mismatch**: Setmi case study contains Bawa Polymers content.
