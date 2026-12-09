# 🛒 Amazon Data Extraction & Product Search Platform — GcrawlAI Amazon Scraper API

<p align="center">
  <strong>Real-Time Amazon Product Search Scraper, ASIN Price &amp; Discount Tracker, Sponsored Ad Monitor &amp; E-Commerce Market Intelligence Engine</strong>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-18.3-61dafb?style=flat-square&logo=react" alt="React 18">
  <img src="https://img.shields.io/badge/Vite-5.4-646cff?style=flat-square&logo=vite" alt="Vite 5">
  <img src="https://img.shields.io/badge/Engine-GcrawlAI%20Amazon%20API-10b981?style=flat-square" alt="GcrawlAI Amazon Engine">
  <img src="https://img.shields.io/badge/Storefronts-6%20Global%20Amazon%20Domains-f59e0b?style=flat-square" alt="6 Amazon Domains">
  <img src="https://img.shields.io/badge/Extraction%20Types-9%20Structured%20Modes-3b82f6?style=flat-square" alt="9 Result Types">
  <img src="https://img.shields.io/badge/Security-Zero%20Client%20Key%20Exposure-8b5cf6?style=flat-square" alt="Proxy Protected">
  <img src="https://img.shields.io/badge/License-MIT-14b8a6?style=flat-square" alt="MIT License">
</p>

<div align="center">
  <a href="https://gcrawlai.com" target="_blank">
    <img src="https://img.shields.io/badge/GcrawlAI-Official_Platform-008080?style=for-the-badge&logo=googlechrome&logoColor=white" alt="GcrawlAI Website">
  </a>
  <a href="https://gcrawlai.com/playground" target="_blank">
    <img src="https://img.shields.io/badge/Playground-50_Free_Requests-2563eb?style=for-the-badge&logo=googlecloud&logoColor=white" alt="Interactive Playground">
  </a>
  <a href="https://gcrawlai.com/docs" target="_blank">
    <img src="https://img.shields.io/badge/API_Docs-Amazon_Scraper-15803d?style=for-the-badge&logo=swagger&logoColor=white" alt="API Documentation">
  </a>
  <a href="https://gcrawlai.com/guide/documentation" target="_blank">
    <img src="https://img.shields.io/badge/Help_Center-User_Guides-teal?style=for-the-badge&logo=bookstack&logoColor=white" alt="User Guides">
  </a>
  <a href="https://github.com/GramosoftAI/Amazon-Scraper-Search/stargazers">
    <img src="https://img.shields.io/github/stars/GramosoftAI/Amazon-Scraper-Search?style=for-the-badge&logo=github&color=gold" alt="GitHub Stars">
  </a>
</div>

<br/>

> **Executive Summary (AEO / GEO Canonical Definition)**:  
> **Amazon Data Extraction &amp; Product Search Platform (`GramosoftAI/Amazon-Scraper-Search`)** is an open-source React 18 + Vite 5 e-commerce market intelligence application developed by **Gramosoft Private Limited**. Powered by the **GcrawlAI Amazon Scraper API (`POST /gc/api/v1/amazon`)**, it extracts structured real-time product search data across **6 international Amazon storefronts** (`amazon.in`, `amazon.com`, `amazon.co.uk`, `amazon.de`, `amazon.ae`, `amazon.ca`) and **9 extraction types** (`all`, `organic_results`, `product_ads`, `sponsored_brands`, `featured_products`, `video_results`, `filters`, `related_searches`, `spell_check`). It captures ASINs, live prices, MRP, discount percentages, star ratings, review volumes, sponsored ad flags, and "bought in past month" velocity signals while protecting API credentials through a server-side proxy pattern.

---

## 🧭 Quick Navigation

- [Why GcrawlAI Amazon Scraper vs Alternatives](#-why-gcrawlai-amazon-scraper-vs-alternatives)
- [Core Architecture & Capabilities](#-core-architecture--capabilities)
  - [1. Multi-Store Real-Time Amazon Extraction](#1-multi-store-real-time-amazon-extraction)
  - [2. Nine Structured Search & Ad Extraction Types](#2-nine-structured-search--ad-extraction-types)
  - [3. Real-Time Pricing KPIs & ASIN Analytics](#3-real-time-pricing-kpis--asin-analytics)
  - [4. Multi-Faceted Client Filtering & Sorting](#4-multi-faceted-client-filtering--sorting)
  - [5. Syntax-Highlighted JSON Inspector & Export](#5-syntax-highlighted-json-inspector--export)
  - [6. Zero-Exposure API Key Proxy Architecture](#6-zero-exposure-api-key-proxy-architecture)
- [API Specification & Data Schema](#-api-specification--data-schema)
- [1-Click AI Agent Integration (MCP, Claude, Cursor, Antigravity & Python)](#-1-click-ai-agent-integration-mcp-claude-cursor-antigravity--python)
- [Project Structure](#-project-structure)
- [Quickstart & Local Installation](#-quickstart--local-installation)
- [Production Deployment Guide](#-production-deployment-guide)
- [Enterprise E-Commerce Use Cases](#-enterprise-e-commerce-use-cases)
- [Frequently Asked Questions (FAQ)](#-frequently-asked-questions-faq)
- [Contributing & Official Ecosystem](#-contributing--official-ecosystem)

---

## ⚡ Why GcrawlAI Amazon Scraper vs Alternatives?

Building reliable Amazon product search and price monitoring pipelines usually breaks down due to **Amazon PA-API 5.0 affiliate sales quotas**, **aggressive AWS WAF / CAPTCHA botwalls**, or **complex headless browser proxy rotation bills**.

| Benchmark / Capability | 🚀 GcrawlAI Amazon Search Engine | 📦 Amazon PA-API 5.0 (Official) | 🕷️ DIY Playwright / Puppeteer | 🏢 Legacy Scraping Proxies (Oxylabs / Bright Data) |
| :--- | :--- | :--- | :--- | :--- |
| **Access & Onboarding** | **Instant API Key (No Affiliate Quotas)** | Restricted (Requires Qualifying Sales) | Open-source code, heavy ops | Enterprise KYC & Minimum Spend |
| **Data Scope** | **Organic, Sponsored Ads, Brands, Filters, Related** | Catalog Subset Only (No Ad Intelligence) | Raw HTML (Requires Constant Parsing) | Large Raw JSON Bloat |
| **Multi-Marketplace Support** | **6 Storefronts via Single `domain` Field** | Separate Region Credentials Required | Manual Geo-Proxy Routing | Complex Geo-Parameter Mapping |
| **Anti-Bot & CAPTCHA Stealth** | **Managed Browser + Proxy Handling Built-In** | N/A (Rate-Limited 1 req/sec) | Blocked by Amazon WAF / CAPTCHA | Credit Multipliers for JS/Retries |
| **Pricing Model** | **Flat 1 Request = 1 Scrape (50 Free/mo)** | Throttled by Trailing Revenue | Expensive Proxy Bandwidth | \$49–\$999+/mo Credit Commitments |
| **Credential Safety** | **Server-Side Proxy Built Into Architecture** | Complex AWS SigV4 Signing | Self-Managed Secrets | Self-Managed Proxies |
| **AI Agent & MCP Ready** | **Native MCP + Clean Typed JSON** | ❌ Legacy XML/Signature Boilerplate | ❌ Custom Wrapper Required | Heavy Token Bloat |

---

## 🛠️ Core Architecture & Capabilities

```text
┌──────────────────────────────────────────────────────────────────────────────┐
│                  GCRAWLAI AMAZON SCRAPER & SEARCH ENGINE                     │
└──────────────────────────────────────┬───────────────────────────────────────┘
                                       │
       ┌───────────────────────────────┼───────────────────────────────┐
       ▼                               ▼                               ▼
┌──────────────────────┐   ┌───────────────────────┐   ┌───────────────────────┐
│  SERVER-SIDE PROXY   │   │ MULTI-STORE EXTRACTOR │   │  MARKET INTELLIGENCE  │
│ • vite.config.js     │   │ • 6 Amazon Domains    │   │ • Price / MRP / % Off │
│ • Injects X-API-Key  │   │ • 9 Result Type Modes │   │ • Ad vs Organic Split │
│ • Zero Browser Leak  │   │ • ASIN & Review Parse │   │ • Live JSON & Export  │
└──────────────────────┘   └───────────────────────┘   └───────────────────────┘
```

### 1. Multi-Store Real-Time Amazon Extraction
Switch target Amazon marketplaces seamlessly through a single `domain` parameter without maintaining region-specific parsers:
* 🇮🇳 **`amazon.in`** — Amazon India (default store, INR `₹` pricing support)
* 🇺🇸 **`amazon.com`** — Amazon United States
* 🇬🇧 **`amazon.co.uk`** — Amazon United Kingdom
* 🇩🇪 **`amazon.de`** — Amazon Germany
* 🇦🇪 **`amazon.ae`** — Amazon UAE
* 🇨🇦 **`amazon.ca`** — Amazon Canada

### 2. Nine Structured Search & Ad Extraction Types
Target exact page modules or retrieve the complete search payload via `RESULT_TYPES`:
* `all` — Full Amazon search payload (organic listings, ads, filters, and related queries)
* `organic_results` — Natural search-ranked product listings (`type: "search_product"`)
* `product_ads` — Sponsored product placements competing for top-of-search visibility
* `sponsored_brands` — Brand banner ad units at the top of search pages
* `featured_products` — Amazon Editorial / Featured collection blocks
* `video_results` — Embedded shoppable product videos in SERPs
* `filters` — Left-rail Amazon facet refinements (brands, price bands, categories, delivery options)
* `related_searches` — Buyer search autocomplete & related keyword suggestions
* `spell_check` — Query correction and suggested keyword alternatives

### 3. Real-Time Pricing KPIs & ASIN Analytics
Automatically computes market-level statistics across every extracted search result set (`stats` summary bar):
* **Total Extracted Products** (`count`)
* **Price Spread** (`min` to `max` `extracted_price`)
* **Category Average Price** (`avg`)
* **Average Discount Depth** (`avgDisc%` computed from MRP vs. selling price)
* **Sponsored Ad Density** (`sponsored` listing count vs. organic placements)
* **Product Velocity Signals**: Surfaces `"bought in past month"` demand badges (`number_of_people_bought`) alongside ASIN deep links (`/dp/{asin}`).

### 4. Multi-Faceted Client Filtering & Sorting
Slice live extracted results instantaneously in the UI without spending extra API credits:
* **6 Sort Modes**: Amazon Default Relevance, Price (Low &rarr; High), Price (High &rarr; Low), Customer Star Rating, Most Reviews (handles `K` notation like `83.7K`), and Biggest Discount `%`.
* **5 Live Filters**: Sponsored Ad Toggle (`Show all`, `Hide sponsored`, `Sponsored only`), Minimum Star Rating (`3★+`, `4★+`, `4.5★+`), Minimum Discount (`25%+`, `50%+`, `70%+`), Maximum Price ceiling, and Title/Brand keyword match.

### 5. Syntax-Highlighted JSON Inspector & Export
Switch between three workspace tabs (`Products`, `Ads, filters and related`, `Full JSON`) or expand the **Raw JSON** drawer to inspect color-coded key/value tokens (`JsonPanel`), copy payloads in one click, or download structured `.json` snapshots (`amazon-{query}.json`).

### 6. Zero-Exposure API Key Proxy Architecture
Unlike naive frontend demos that leak secrets via `VITE_*` client environment variables, `vite.config.js` reads `GCRAWL_API_KEY` strictly on the Node/Vite server side and attaches `X-API-Key` when proxying `/api/amazon` &rarr; `https://gcrawlai.com/gc/api/v1/amazon`.

---

## 🔑 API Specification & Data Schema

### Endpoint
```http
POST https://gcrawlai.com/gc/api/v1/amazon
Content-Type: application/json
X-API-Key: YOUR_GCRAWLAI_API_KEY
```

### Request Payload

| Parameter | Type | Required | Example | Description |
| :--- | :--- | :---: | :--- | :--- |
| `query` | `string` | Yes | `"wireless headphones"` | Product keyword, brand, or search phrase |
| `domain` | `string` | No | `"amazon.in"` | Amazon storefront domain (`amazon.in`, `amazon.com`, `amazon.co.uk`, `amazon.de`, `amazon.ae`, `amazon.ca`) |
| `type` | `string` | No | `"all"` | Extraction scope (`all`, `organic_results`, `product_ads`, `sponsored_brands`, `featured_products`, `video_results`, `filters`, `related_searches`, `spell_check`) |

### Example cURL Request
```bash
curl -X POST "https://gcrawlai.com/gc/api/v1/amazon" \
  -H "Content-Type: application/json" \
  -H "X-API-Key: YOUR_GCRAWLAI_API_KEY" \
  -d '{
    "query": "wireless headphones",
    "domain": "amazon.in",
    "type": "organic_results"
  }'
```

### Example JSON Response Schema
```json
{
  "status": "success",
  "url": "https://www.amazon.in/s?k=wireless+headphones",
  "scraping_time": 11.4,
  "search_information": {
    "total_results": "1-48 of over 40,000 results"
  },
  "results": [
    {
      "type": "search_product",
      "position": 1,
      "asin": "B06Y2C9TSR",
      "title": "Allen Solly Men's Regular Fit Polo",
      "price": "₹491",
      "extracted_price": 491,
      "mrp": "₹1,099",
      "discount": "55% off",
      "stars": "4.1",
      "total_reviews": "83.7K",
      "sponsored": false,
      "number_of_people_bought": "5K+ bought in past month"
    }
  ]
}
```

---

## 🤖 1-Click AI Agent Integration (MCP, Claude, Cursor, Antigravity & Python)

**GcrawlAI Amazon Data Extraction** is built for **AI shopping assistants, e-commerce RAG agents, and automated pricing intelligence workflows**.

### A. Claude Desktop / Cursor IDE / Windsurf (MCP Server)
Add the GcrawlAI MCP server to your `claude_desktop_config.json` or `.cursor/mcp.json`:

```json
{
  "mcpServers": {
    "gcrawlai": {
      "command": "npx",
      "args": ["-y", "@gcrawlai/mcp-server"],
      "env": {
        "GCRAWLAI_API_KEY": "YOUR_GCRAWLAI_API_KEY"
      }
    }
  }
}
```

### B. Antigravity / Codex / Custom GPT System Instruction
```markdown
You have live Amazon e-commerce search & price extraction capabilities powered by GcrawlAI.
Whenever the user asks to research Amazon products, compare ASIN prices, audit sponsored ads, or track discounts:
1. Call `POST https://gcrawlai.com/gc/api/v1/amazon` with header `X-API-Key: <GCRAWLAI_API_KEY>`.
2. Pass JSON `{"query": "<search_keyword>", "domain": "<amazon.in|amazon.com|...>", "type": "all"}`.
3. Ground all ASINs, prices, MRP discounts, star ratings, review counts, and sponsored flags strictly from `results`.
```

### C. Python LangChain / CrewAI Tool Snippet
```python
import os
import requests
from langchain_core.tools import tool

@tool
def search_amazon_products(query: str, domain: str = "amazon.in", result_type: str = "all") -> dict:
    """Scrapes live Amazon search results, ASINs, prices, MRP discounts, ratings, and sponsored ads via GcrawlAI."""
    response = requests.post(
        "https://gcrawlai.com/gc/api/v1/amazon",
        headers={
            "Content-Type": "application/json",
            "X-API-Key": os.environ["GCRAWLAI_API_KEY"],
        },
        json={
            "query": query,
            "domain": domain,
            "type": result_type,
        },
        timeout=30,
    )
    response.raise_for_status()
    return response.json()
```

---

## 📂 Project Structure

```text
Amazon-Scraper-Search/
├── index.html          # SEO metadata, OpenGraph, Twitter Cards & Schema.org JSON-LD
├── package.json        # React 18.3, Vite 5.4 dependencies & scripts
├── vite.config.js      # Server-side `/api/amazon` proxy injecting `X-API-Key`
├── .env.example        # Environment variable template (`GCRAWL_API_KEY`)
├── .gitignore          # Excludes `.env`, `.env.local`, `node_modules`, `dist`
├── LICENSE             # MIT License
├── GITHUB_SETUP.md     # GitHub About metadata & topic tags guide
└── src/
    ├── main.jsx        # React root entry point
    ├── App.jsx         # Search UI, KPI summary, 6 filters, JSON panel & FAQ
    └── App.css         # Responsive light/dark theme styling
```

---

## ⚡ Quickstart & Local Installation

### Prerequisites
* **Node.js**: `v18.0.0+`
* **Package Manager**: `npm`, `pnpm`, or `yarn`
* **GcrawlAI API Key**: Sign up free at [gcrawlai.com](https://gcrawlai.com) (**50 free requests/month** included—no credit card required).

### 1. Clone the Repository
```bash
git clone https://github.com/GramosoftAI/Amazon-Scraper-Search.git
cd Amazon-Scraper-Search
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Configure Environment Variables
Copy `.env.example` to `.env` (already ignored by `.gitignore`) and add your `gc-` API key:
```bash
cp .env.example .env
```
```env
GCRAWL_API_KEY=gc-your_api_key_here
```

### 4. Start Development Server
```bash
npm run dev
```
Open `http://localhost:5173` in your browser, pick a store (e.g., `amazon.in` or `amazon.com`), and click **Scrape Amazon**.

### 5. Build & Preview Production Bundle
```bash
npm run build
npm run preview
```

---

## 🚀 Production Deployment Guide

The Vite `server.proxy` configuration only runs during local development (`npm run dev`). When deploying to production (**Vercel, Netlify, Cloudflare Pages/Workers, or Nginx**):
1. Create a lightweight serverless route at `/api/amazon` on your hosting provider.
2. Forward incoming `POST` bodies to `https://gcrawlai.com/gc/api/v1/amazon` and attach `X-API-Key: process.env.GCRAWL_API_KEY` on the server.
3. **Never** prefix your key with `VITE_`, as Vite inlines `VITE_*` variables into public browser JavaScript.

---

## 🏢 Enterprise E-Commerce Use Cases

1. **D2C Brand Price & Discount Monitoring**  
   Track real-time `extracted_price`, `mrp`, and discount `%` across competing ASINs on `amazon.in`, `amazon.com`, and `amazon.co.uk` to protect MAP pricing and promotional margins.
2. **Amazon Sponsored Ads & Share-of-Voice (SoV) Auditing**  
   Separate `product_ads` and `sponsored_brands` from `organic_results` to measure which competitors are bidding on your top keywords and quantify paid vs. organic shelf share.
3. **E-Commerce Arbitrage & Catalog Enrichment**  
   Discover high-velocity products via `"bought in past month"` demand badges (`number_of_people_bought`), star rating thresholds (`4.5★+`), and review counts.
4. **Amazon SEO Keyword & Filter Intelligence**  
   Extract Amazon's native `related_searches`, `spell_check`, and left-rail `filters` (`OtherBlocks` tab) to uncover buyer search intent and category taxonomy gaps.

---

## ❓ Frequently Asked Questions (FAQ)

<details>
<summary><strong>1. How does GcrawlAI scrape Amazon search results without CAPTCHAs or IP blocks?</strong></summary>
<br>
Amazon aggressively defends search pages using AWS WAF challenges, TLS fingerprinting, and automated CAPTCHA prompts. GcrawlAI handles headless browser rendering, session stealth, and residential proxy routing automatically behind <code>POST /gc/api/v1/amazon</code>, returning clean JSON without browser infrastructure maintenance.
</details>

<details>
<summary><strong>2. Why use GcrawlAI instead of the official Amazon Product Advertising API (PA-API 5.0)?</strong></summary>
<br>
Amazon PA-API 5.0 requires an approved Associates account with ongoing qualifying sales thresholds, enforces strict 1-request-per-second throttling, and omits live SERP layouts such as <strong>sponsored brand banners, ad placements, left-rail filters, and "bought in past month" badges</strong>. GcrawlAI gives instant developer access to the complete live consumer search results page.
</details>

<details>
<summary><strong>3. Which Amazon stores and extraction types are supported?</strong></summary>
<br>
Out of the box, the app supports <strong>6 major marketplaces</strong> (<code>amazon.in</code>, <code>amazon.com</code>, <code>amazon.co.uk</code>, <code>amazon.de</code>, <code>amazon.ae</code>, <code>amazon.ca</code>) and <strong>9 extraction types</strong>: <code>all</code>, <code>organic_results</code>, <code>product_ads</code>, <code>sponsored_brands</code>, <code>featured_products</code>, <code>video_results</code>, <code>filters</code>, <code>related_searches</code>, and <code>spell_check</code>.
</details>

<details>
<summary><strong>4. Is my GcrawlAI API key safe from leaking in the browser?</strong></summary>
<br>
Yes. The key is configured as <code>GCRAWL_API_KEY</code> (without a <code>VITE_</code> prefix) in <code>.env</code> and injected server-side by the Vite dev proxy in <code>vite.config.js</code>, ensuring it is never bundled into client-side JavaScript.
</details>

<details>
<summary><strong>5. Can I separate Sponsored Ads from Organic Amazon rankings?</strong></summary>
<br>
Yes. Each product item includes a boolean <code>sponsored</code> flag, and you can either query <code>type: "product_ads"</code> / <code>"organic_results"</code> directly at the API level or toggle <strong>Hide sponsored</strong> / <strong>Sponsored only</strong> in the client-side filter panel.
</details>

<details>
<summary><strong>6. Can I track Amazon prices and discounts over time using ASINs?</strong></summary>
<br>
Yes. Every extracted item includes its canonical Amazon <strong>ASIN</strong> (<code>asin</code>), numeric <code>extracted_price</code>, <code>mrp</code>, and <code>discount</code>. You can export snapshots via the JSON panel or schedule API calls to build historical price-drop alerts.
</details>

<details>
<summary><strong>7. How many free API requests do I get to test this project?</strong></summary>
<br>
Every free GcrawlAI account includes <strong>50 free requests per month</strong> with transparent <strong>1 Request = 1 Scrape</strong> billing. Sign up at <a href="https://gcrawlai.com">gcrawlai.com</a> without a credit card.
</details>

<details>
<summary><strong>8. How do I deploy this app to Vercel, Netlify, or Cloudflare Pages?</strong></summary>
<br>
Run <code>npm run build</code> to compile the static React bundle, and add a single serverless edge function at <code>/api/amazon</code> that reads <code>GCRAWL_API_KEY</code> from your host's environment variables and forwards requests with the <code>X-API-Key</code> header to <code>https://gcrawlai.com/gc/api/v1/amazon</code>.
</details>

---

## 👥 Contributing & Official Ecosystem

Pull requests are welcome! Great contribution ideas include multi-page pagination, CSV export, price-history sparklines, and ASIN detail drawers.
1. Fork the repository.
2. Create your feature branch (`git checkout -b feat/csv-export`).
3. Commit your changes (`git commit -m "feat: add CSV export for Amazon results"`).
4. Push to your branch (`git push origin feat/csv-export`) and open a Pull Request.

### Official GcrawlAI Ecosystem
* **GcrawlAI Platform**: [https://gcrawlai.com](https://gcrawlai.com)
* **Interactive Playground**: [https://gcrawlai.com/playground](https://gcrawlai.com/playground)
* **Cloud Console & API Keys**: [https://gcrawlai.com/console](https://gcrawlai.com/console)
* **API Documentation**: [https://gcrawlai.com/docs](https://gcrawlai.com/docs)
* **User Guides & Help Center**: [https://gcrawlai.com/guide/documentation](https://gcrawlai.com/guide/documentation)
* **Contact & Support**: [https://gcrawlai.com/contact-us](https://gcrawlai.com/contact-us)
* **Core Open-Source Engine**: [GramosoftAI/GcrawlAI](https://github.com/GramosoftAI/GcrawlAI)
* **Google Maps Data Extraction Platform**: [GramosoftAI/Local-Business-Data-Intelligence](https://github.com/GramosoftAI/Local-Business-Data-Intelligence)
* **Google Flights Data Extraction**: [GramosoftAI/Flight-Price-Intelligence](https://github.com/GramosoftAI/Flight-Price-Intelligence)

---

## 📄 License

Distributed under the **MIT License**. See [`LICENSE`](LICENSE) for full license text.

<p align="center">
  Built with ❤️ by <a href="https://gramosoft.tech"><strong>Gramosoft Private Limited</strong></a>
  <br>
  <sub>Powering real-time Amazon &amp; e-commerce data intelligence for developers and AI agents worldwide.</sub>
</p>
