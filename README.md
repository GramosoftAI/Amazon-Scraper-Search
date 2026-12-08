# Amazon Product Search React App | Amazon Scraper API Demo

A simple **React + Vite** app that searches **Amazon India** (and other Amazon stores) using the **GCrawl AI Amazon scraper API**. Get product titles, prices, MRP, discounts, ratings, review counts, sponsored ads, related searches and more, all in one clean page.

> Looking for an **Amazon product search API example in React**, an **Amazon price scraper**, or a starter for an **e-commerce price comparison tool**? Fork this repo and build on it.

## Features

- Search Amazon with any keyword (for example `wireless headphones`, `shirts`, `running shoes`)
- Choose the store: `amazon.in`, `amazon.com`, `amazon.co.uk`, `amazon.de`, `amazon.ae`
- Choose the result type: organic results, product ads, sponsored brands, featured products, video results, filters, related searches, spell check
- Product cards with price, MRP, discount %, star rating, review count and "bought in past month" data
- API key stored in `.env` and added by a server-side proxy, so it is not shipped in the browser bundle
- Light and dark mode, responsive layout, keyboard accessible

## Quick start

```bash
git clone https://github.com/<your-username>/amazon-product-search-react.git
cd amazon-product-search-react
npm install
cp .env.example .env     # then paste your GCrawl API key
npm run dev
```

Open http://localhost:5173 and search.

## Environment variables

| Name | Description |
| --- | --- |
| `GCRAWL_API_KEY` | Your GCrawl AI API key (starts with `gc-`). Get it from [gcrawlai.com](https://gcrawlai.com). |

Never commit `.env`. It is already in `.gitignore`.

## API used

```bash
curl -X POST "https://gcrawlai.com/gc/api/v1/amazon" \
  -H "X-API-Key: gc-YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{ "query": "wireless headphones", "domain": "amazon.in", "type": "organic_results" }'
```

The `type` values live in `src/App.jsx` (`RESULT_TYPES`). If the GCrawl docs use different names, edit that list.

## Deploying

The Vite proxy only runs in development. For production (Vercel, Netlify, Cloudflare), move the proxy into a serverless function that adds the `X-API-Key` header and forwards the request. **Do not** put the key in a `VITE_` variable, because anything with that prefix is public in the built JavaScript.

## Project structure

```
src/App.jsx      search form, API call, product cards
src/App.css      styles (light and dark)
vite.config.js   dev proxy that injects the API key
.env.example     environment variable template
```

## Keywords

amazon scraper, amazon product search, amazon api react, amazon india scraper, amazon price tracker, amazon price comparison, web scraping api, react vite example, ecommerce scraper, amazon sponsored ads scraper, amazon related searches, gcrawl

## Contributing

Pull requests are welcome. Ideas: pagination, price sorting, CSV export, product detail page, wishlist.

## License

MIT
