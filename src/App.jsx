import { useEffect, useMemo, useState } from "react";

// Edit these if your GCrawl dashboard lists different type values.
const RESULT_TYPES = [
  { value: "all", label: "All results" },
  { value: "organic_results", label: "Organic results" },
  { value: "product_ads", label: "Product ads" },
  { value: "sponsored_brands", label: "Sponsored brands" },
  { value: "featured_products", label: "Featured products" },
  { value: "video_results", label: "Video results" },
  { value: "filters", label: "Filters" },
  { value: "related_searches", label: "Related searches" },
  { value: "spell_check", label: "Spell check" },
];

const DOMAINS = ["amazon.in", "amazon.com", "amazon.co.uk", "amazon.de", "amazon.ae", "amazon.ca"];
const QUICK = ["shirts", "wireless headphones", "running shoes", "smart watch", "laptop"];
const STEPS = [
  "Sending your query to the scraper",
  "Loading the Amazon search page",
  "Reading products, ads and filters",
  "Packing everything as JSON",
];

const pct = (s) => parseInt(String(s || "").replace(/\D/g, ""), 10) || 0;
const reviewsNum = (s) => {
  const t = String(s || "0").replace(/,/g, "");
  return t.endsWith("K") ? parseFloat(t) * 1000 : parseFloat(t) || 0;
};
const inr = (n) => (n ? `₹${Math.round(n).toLocaleString("en-IN")}` : "–");

function highlight(json) {
  const esc = json.replace(/&/g, "&amp;").replace(/</g, "&lt;");
  return esc.replace(
    /("(\\u[a-zA-Z0-9]{4}|\\[^u]|[^\\"])*"(\s*:)?|\b(true|false|null)\b|-?\d+(?:\.\d*)?(?:[eE][+-]?\d+)?)/g,
    (m) => {
      let c = "n";
      if (/^"/.test(m)) c = /:$/.test(m) ? "k" : "s";
      else if (/true|false/.test(m)) c = "b";
      else if (/null/.test(m)) c = "z";
      return `<span class="j-${c}">${m}</span>`;
    }
  );
}

function Loader({ seconds }) {
  const step = Math.min(STEPS.length - 1, Math.floor(seconds / 3));
  return (
    <section className="loader" role="status" aria-live="polite">
      <div className="loader-top">
        <span className="spin" />
        <div>
          <strong>Scraping Amazon…</strong>
          <p>{STEPS[step]} · {seconds}s (usually 10–15s)</p>
        </div>
      </div>
      <div className="grid">
        {Array.from({ length: 8 }).map((_, i) => (
          <div className="card skel" key={i}>
            <div className="skel-img" />
            <div className="body">
              <span className="skel-line w80" />
              <span className="skel-line w50" />
              <span className="skel-line w30" />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function JsonPanel({ value, title, filename }) {
  const text = useMemo(() => JSON.stringify(value, null, 2), [value]);
  const [copied, setCopied] = useState(false);
  const html = useMemo(() => highlight(text), [text]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch { /* clipboard blocked */ }
  }
  function download() {
    const url = URL.createObjectURL(new Blob([text], { type: "application/json" }));
    const a = Object.assign(document.createElement("a"), { href: url, download: filename });
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="json">
      <div className="json-bar">
        <span>{title}</span>
        <div>
          <button type="button" onClick={copy}>{copied ? "Copied" : "Copy"}</button>
          <button type="button" onClick={download}>Download</button>
        </div>
      </div>
      <pre dangerouslySetInnerHTML={{ __html: html }} />
    </div>
  );
}

function labelOf(it) {
  if (typeof it === "string") return it;
  return it.title || it.name || it.text || it.query || it.label || it.value || it.keyword || "";
}

function OtherBlocks({ groups }) {
  const entries = Object.entries(groups).filter(([, v]) => v.length);
  if (!entries.length) return <p className="empty">No ads, filters or related-search blocks came back for this query. Try the "All results" type or a broader keyword.</p>;
  return (
    <div className="blocks">
      {entries.map(([name, items]) => (
        <section key={name} className="block">
          <h3>{name.replace(/_/g, " ")} <span>{items.length}</span></h3>
          <ul>
            {items.slice(0, 40).map((it, i) => {
              const text = labelOf(it);
              const href = typeof it === "object" ? it.link || it.url : "";
              return (
                <li key={i}>
                  {text ? (href ? <a href={href} target="_blank" rel="noreferrer">{text}</a> : text) : <code>{JSON.stringify(it).slice(0, 90)}</code>}
                </li>
              );
            })}
          </ul>
        </section>
      ))}
    </div>
  );
}

export default function App() {
  const [query, setQuery] = useState("shirts");
  const [domain, setDomain] = useState("amazon.in");
  const [type, setType] = useState("all");
  const [loading, setLoading] = useState(false);
  const [seconds, setSeconds] = useState(0);
  const [error, setError] = useState("");
  const [data, setData] = useState(null);
  const [tab, setTab] = useState("products");

  // client-side filters
  const [sort, setSort] = useState("relevance");
  const [ads, setAds] = useState("all");
  const [minStars, setMinStars] = useState(0);
  const [maxPrice, setMaxPrice] = useState("");
  const [brand, setBrand] = useState("");
  const [minDiscount, setMinDiscount] = useState(0);

  const payload = { query: query.trim() || "…", domain, type };

  useEffect(() => {
    if (!loading) return;
    setSeconds(0);
    const id = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, [loading]);

  async function search(e, q = query) {
    e?.preventDefault();
    if (!q.trim()) return;
    setLoading(true);
    setError("");
    setData(null);
    setTab("products");
    try {
      const res = await fetch("/api/amazon", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: q.trim(), domain, type }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(json.message || json.error || `Request failed (${res.status})`);
      setData(json);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  const all = useMemo(
    () => (data?.results || data?.data?.organic_results || []).filter((r) => r.type === "search_product"),
    [data]
  );

  const products = useMemo(() => {
    let list = all.filter((p) => {
      if (ads === "hide" && p.sponsored) return false;
      if (ads === "only" && !p.sponsored) return false;
      if (minStars && parseFloat(p.stars || 0) < minStars) return false;
      if (maxPrice && (p.extracted_price || 0) > Number(maxPrice)) return false;
      if (minDiscount && pct(p.discount) < minDiscount) return false;
      if (brand && !`${p.title}`.toLowerCase().includes(brand.toLowerCase())) return false;
      return true;
    });
    const by = {
      low: (a, b) => a.extracted_price - b.extracted_price,
      high: (a, b) => b.extracted_price - a.extracted_price,
      rating: (a, b) => parseFloat(b.stars || 0) - parseFloat(a.stars || 0),
      reviews: (a, b) => reviewsNum(b.total_reviews) - reviewsNum(a.total_reviews),
      discount: (a, b) => pct(b.discount) - pct(a.discount),
    }[sort];
    return by ? [...list].sort(by) : list;
  }, [all, ads, minStars, maxPrice, minDiscount, brand, sort]);

  const stats = useMemo(() => {
    if (!all.length) return null;
    const prices = all.map((p) => p.extracted_price).filter(Boolean);
    const disc = all.map((p) => pct(p.discount)).filter(Boolean);
    return {
      count: all.length,
      sponsored: all.filter((p) => p.sponsored).length,
      min: Math.min(...prices),
      max: Math.max(...prices),
      avg: prices.reduce((a, b) => a + b, 0) / prices.length,
      avgDisc: disc.length ? Math.round(disc.reduce((a, b) => a + b, 0) / disc.length) : 0,
      brands: new Set(all.map((p) => p.title).filter(Boolean)).size,
    };
  }, [all]);

  const groups = useMemo(() => {
    if (!data) return {};
    const g = {};
    (data.results || []).filter((r) => r.type !== "search_product").forEach((r) => {
      (g[r.type || "other"] ||= []).push(r);
    });
    Object.entries(data.data || {}).forEach(([k, v]) => {
      if (k === "search_information" || k === "organic_results") return;
      if (Array.isArray(v) && v.length) g[k] = [...(g[k] || []), ...v];
    });
    ["related_searches", "filters", "spell_check", "video_results"].forEach((k) => {
      if (Array.isArray(data[k]) && data[k].length) g[k] = data[k];
    });
    return g;
  }, [data]);

  const otherCount = Object.values(groups).reduce((n, v) => n + v.length, 0);
  const resetFilters = () => { setSort("relevance"); setAds("all"); setMinStars(0); setMaxPrice(""); setBrand(""); setMinDiscount(0); };

  return (
    <>
      <section className="hero">
        <nav className="nav">
          <b>GCrawlAI</b>
          <a href="https://gcrawlai.com" target="_blank" rel="noreferrer">Get API key</a>
        </nav>
        <div className="hero-in">
          <div>
            <h1>Scrape Amazon search results as clean JSON</h1>
            <p>
              Type a keyword, pick a store, and get products, prices, discounts, ratings, sponsored ads,
              filters and related searches from the live Amazon page.
            </p>
          </div>

          <form className="bar" onSubmit={search}>
            <label className="grow">
              <span>Search keyword</span>
              <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="wireless headphones" />
            </label>
            <label>
              <span>Store</span>
              <select value={domain} onChange={(e) => setDomain(e.target.value)}>
                {DOMAINS.map((d) => <option key={d}>{d}</option>)}
              </select>
            </label>
            <label>
              <span>Result type</span>
              <select value={type} onChange={(e) => setType(e.target.value)}>
                {RESULT_TYPES.map((t) => <option key={t.value} value={t.value}>{t.label}</option>)}
              </select>
            </label>
            <button type="submit" disabled={loading}>{loading ? "Scraping…" : "Scrape Amazon"}</button>
          </form>

          <div className="quick">
            Try:
            {QUICK.map((q) => (
              <button key={q} type="button" onClick={() => { setQuery(q); search(null, q); }} disabled={loading}>{q}</button>
            ))}
          </div>
        </div>
      </section>

      <main className="page">
        {error && (
          <p className="error" role="alert">
            Scrape failed: {error}. Check GCRAWL_API_KEY in .env, then restart <code>npm run dev</code>.
          </p>
        )}

        {loading && <Loader seconds={seconds} />}

        {!loading && !data && (
          <section className="split">
            <div>
              <h2>Request</h2>
              <JsonPanel value={payload} title="POST /gc/api/v1/amazon" filename="request.json" />
              <p className="note">This is exactly what gets sent when you press the button. Change the fields above and it updates.</p>
            </div>
            <div>
              <h2>Response shape</h2>
              <JsonPanel
                title="200 OK (sample)"
                filename="sample.json"
                value={{
                  status: "success",
                  url: `https://www.${domain}/s?k=${encodeURIComponent(payload.query)}`,
                  search_information: { total_results: "1-48 of over 40,000 results" },
                  results: [{ type: "search_product", title: "Allen Solly", price: "₹491", mrp: "₹1,099", discount: "55% off", stars: "4.1", total_reviews: "83.7K", sponsored: false, asin: "B06Y2C9TSR" }],
                }}
              />
            </div>
          </section>
        )}

        {!loading && data && (
          <>
            <p className="meta">
              {data.search_information?.total_results || data.search_message}
              {data.location ? ` · ${data.location}` : ""}
              {data.scraping_time ? ` · scraped in ${data.scraping_time}s` : ""}
            </p>

            {stats && (
              <section className="stats">
                <div><b>{stats.count}</b><span>products</span></div>
                <div><b>{inr(stats.min)} – {inr(stats.max)}</b><span>price range</span></div>
                <div><b>{inr(stats.avg)}</b><span>average price</span></div>
                <div><b>{stats.avgDisc}%</b><span>average discount</span></div>
                <div><b>{stats.sponsored}</b><span>sponsored</span></div>
              </section>
            )}

            <div className="tabs" role="tablist">
              <button role="tab" aria-selected={tab === "products"} onClick={() => setTab("products")}>Products ({products.length})</button>
              <button role="tab" aria-selected={tab === "other"} onClick={() => setTab("other")}>Ads, filters and related ({otherCount})</button>
              <button role="tab" aria-selected={tab === "json"} onClick={() => setTab("json")}>Full JSON</button>
            </div>

            {tab === "products" && (
              <div className="layout">
                <aside className="filters">
                  <h3>Filter and sort</h3>
                  <label>Sort by
                    <select value={sort} onChange={(e) => setSort(e.target.value)}>
                      <option value="relevance">Amazon order</option>
                      <option value="low">Price: low to high</option>
                      <option value="high">Price: high to low</option>
                      <option value="rating">Rating</option>
                      <option value="reviews">Most reviews</option>
                      <option value="discount">Biggest discount</option>
                    </select>
                  </label>
                  <label>Ads
                    <select value={ads} onChange={(e) => setAds(e.target.value)}>
                      <option value="all">Show all</option>
                      <option value="hide">Hide sponsored</option>
                      <option value="only">Sponsored only</option>
                    </select>
                  </label>
                  <label>Minimum rating
                    <select value={minStars} onChange={(e) => setMinStars(Number(e.target.value))}>
                      <option value={0}>Any</option>
                      <option value={3}>3★ & up</option>
                      <option value={4}>4★ & up</option>
                      <option value={4.5}>4.5★ & up</option>
                    </select>
                  </label>
                  <label>Minimum discount
                    <select value={minDiscount} onChange={(e) => setMinDiscount(Number(e.target.value))}>
                      <option value={0}>Any</option>
                      <option value={25}>25% & up</option>
                      <option value={50}>50% & up</option>
                      <option value={70}>70% & up</option>
                    </select>
                  </label>
                  <label>Max price (₹)
                    <input type="number" min="0" value={maxPrice} onChange={(e) => setMaxPrice(e.target.value)} placeholder="e.g. 500" />
                  </label>
                  <label>Title contains
                    <input value={brand} onChange={(e) => setBrand(e.target.value)} placeholder="Allen Solly" />
                  </label>
                  <button type="button" className="ghost" onClick={resetFilters}>Reset filters</button>
                </aside>

                <section className="grid">
                  {products.map((p) => (
                    <article className="card" key={`${p.asin}-${p.position}`}>
                      {pct(p.discount) > 0 && <span className="off">{p.discount}</span>}
                      <img
                        src={p.thumbnail || p.image?.[0]}
                        alt={p.title}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        onError={(e) => {
                          e.currentTarget.onerror = null;
                          e.currentTarget.src =
                            "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='300' height='300'><rect width='100%' height='100%' fill='%23eef1f5'/><text x='50%' y='50%' text-anchor='middle' fill='%235f6e7d' font-family='sans-serif' font-size='16'>No image</text></svg>";
                        }}
                      />
                      <div className="body">
                        {p.sponsored && <span className="tag">Sponsored</span>}
                        <h4>{p.title}</h4>
                        <p className="price">{p.price}{p.mrp && <s>{p.mrp}</s>}</p>
                        <p className="rating">{p.stars ? `${p.stars} ★ · ${p.total_reviews} reviews` : "No ratings yet"}</p>
                        {p.number_of_people_bought && <p className="bought">{p.number_of_people_bought}</p>}
                        <a href={`https://www.${domain}/dp/${p.asin}`} target="_blank" rel="noreferrer">View on Amazon</a>
                      </div>
                    </article>
                  ))}
                  {!products.length && <p className="empty">No product matches these filters. Reset them to see all {all.length} products.</p>}
                </section>
              </div>
            )}

            {tab === "other" && <OtherBlocks groups={groups} />}
            {tab === "json" && <JsonPanel value={data} title="Full response" filename={`amazon-${payload.query.replace(/\s+/g, "-")}.json`} />}

            {tab !== "json" && (
              <details className="raw" open>
                <summary>Raw JSON (default view)</summary>
                <JsonPanel value={data} title="Full response" filename={`amazon-${payload.query.replace(/\s+/g, "-")}.json`} />
              </details>
            )}
          </>
        )}

        <section className="info">
          <h2>How the Amazon scraper works</h2>
          <ol>
            <li><b>Send a keyword.</b> Your React app posts the query, store and result type to the GCrawl AI Amazon endpoint.</li>
            <li><b>GCrawl loads the page.</b> It opens the Amazon search results for you and handles blocking and rendering.</li>
            <li><b>Get structured JSON.</b> Products, prices, ratings, ads and filters come back ready to sort, filter or save.</li>
          </ol>

          <h2>What you can scrape from Amazon search</h2>
          <div className="feat">
            <div><h3>Product data</h3><p>Title, ASIN, price, MRP, discount, stars, review count and "bought in past month" signals.</p></div>
            <div><h3>Ads and sponsored</h3><p>Spot sponsored products, sponsored brands and featured products next to organic rankings.</p></div>
            <div><h3>Filters and related</h3><p>Pull the left-side filters, related searches and spell-check suggestions for keyword research.</p></div>
            <div><h3>Many stores</h3><p>Amazon India, US, UK, Germany, UAE and Canada through one <code>domain</code> field.</p></div>
          </div>

          <h2>Frequently asked questions</h2>
          <details><summary>How do I scrape Amazon search results with React?</summary><p>Post your keyword, store domain, and extraction type to <code>https://gcrawlai.com/gc/api/v1/amazon</code> via a server-side proxy, then render the returned JSON. This app does that out of the box with Vite and the GcrawlAI Amazon API.</p></details>
          <details><summary>Is my GcrawlAI API key safe from browser exposure?</summary><p>Yes. The key lives in <code>.env</code> as <code>GCRAWL_API_KEY</code> (without a <code>VITE_</code> prefix) and is injected server-side by the Vite dev proxy in <code>vite.config.js</code>, so it never reaches the browser bundle. Use a serverless function for production.</p></details>
          <details><summary>Which Amazon marketplaces and result types are supported?</summary><p>You can query 6 stores (<code>amazon.in</code>, <code>amazon.com</code>, <code>amazon.co.uk</code>, <code>amazon.de</code>, <code>amazon.ae</code>, <code>amazon.ca</code>) and 9 structured modes including organic results, product ads, sponsored brands, featured products, video results, filters, related searches, and spell check.</p></details>
          <details><summary>Can I separate Sponsored Ads from Organic Amazon rankings?</summary><p>Yes. Every returned product includes a <code>sponsored</code> flag, and the filter panel lets you hide sponsored listings or isolate sponsored placements in one click.</p></details>
          <details><summary>Can I track Amazon prices, MRP discounts, and ASINs over time?</summary><p>Yes. Save or download the structured JSON to compare <code>extracted_price</code>, <code>mrp</code>, <code>discount</code>, and ratings over time for each product <code>asin</code>.</p></details>
          <details><summary>Does it work for Amazon India (₹) out of the box?</summary><p>Yes. The default store is <code>amazon.in</code>, formatting KPIs and price ranges in Indian Rupees (₹).</p></details>
        </section>
      </main>

      <footer className="foot">
        Open source Amazon product scraper demo · React, Vite and GCrawl AI · Prices and availability come from Amazon at scrape time.
      </footer>
    </>
  );
}
