---
topic: "web-scraping-data-extraction-automation"
domain: "programming"
created: "2026-04-09"
total_cards: 18
---

### Card 1
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: What are the four layers of the web scraping stack?
A: 1. **HTTP Client Layer** — Makes requests (httpx, requests, browser)
2. **Rendering Layer** — Executes JavaScript (Playwright, Puppeteer)
3. **Parsing Layer** — Extracts data from HTML (BeautifulSoup, lxml, LLMs)
4. **Pipeline Layer** — Orchestrates crawling, queuing, storage, retries (Scrapy, Crawlee, custom)

### Card 2
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: When should you use Playwright/Puppeteer instead of httpx + BeautifulSoup?
A: When the target site renders content via JavaScript after the initial page load (SPAs, React/Vue/Angular apps, infinite scroll, client-side auth). Always check for underlying APIs in DevTools Network tab first — scraping an API is faster and cheaper than browser automation.

### Card 3
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: How does Scrapy's AUTOTHROTTLE work, and why is it useful?
A: AUTOTHROTTLE dynamically adjusts download delay based on server response times. If the server is slow (overloaded), it backs off; if fast, it increases throughput. It prevents hammering the server while maximizing crawl speed. Key setting: `AUTOTHROTTLE_TARGET_CONCURRENCY` controls how many parallel requests to aim for.

### Card 4
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: What is a common mistake when using Playwright for scraping that causes flaky runs?
A: Using hard sleeps (`waitForTimeout(10000)`) or `time.sleep()` as the primary wait strategy. Instead, use `wait_for_selector()` to wait for specific DOM elements, or `expect_response()` to wait for API calls. Hard sleeps are either too short (causing failures) or too long (wasting time) and look like bot behavior.

### Card 5
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: How does LLM-based data extraction differ from traditional CSS selector extraction? What are the cost implications?
A: LLMs understand semantic meaning ("find the price") regardless of HTML structure, while CSS selectors depend on specific DOM paths that break when layouts change. LLM extraction is 10-50x more expensive per page than CSS parsing, so the best approach is hybrid: CSS selectors for stable fields, LLM fallback for variable layouts or when selectors fail.

### Card 6
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: What are the four levels of web scraping architecture, and when do you move between them?
A: **Level 1 — Single Script**: <1K URLs, proof-of-concept, no durability.
**Level 2 — Queue-Based**: 1K-500K URLs, production use, adds durable queue (Redis), retries, DB storage, dead letter queue.
**Level 3 — Distributed**: 500K+ URLs, multiple worker nodes, proxy rotation, auto-scaling.
**Level 4 — Managed Platform**: Any scale, outsource infrastructure to Apify/ScrapingBee.
Move up when reliability, scale, or maintenance burden demands it.

### Card 7
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: What is the significance of the hiQ v. LinkedIn ruling for web scraping in the US?
A: The Ninth Circuit ruled that scraping publicly accessible data does not automatically violate the CFAA (Computer Fraud and Abuse Act). However, this does not mean all scraping is legal — Meta v. Bright Data (2024) established that scraping data behind contractual restrictions (ToS) can constitute a breach. The legality depends on whether data is truly public and whether you violate site ToS.

### Card 8
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: How do modern anti-bot systems like Cloudflare detect scrapers? Name at least 4 detection methods.
A: 1. **TLS Fingerprinting** — Each HTTP client has a unique TLS handshake signature (Python requests looks different from Chrome).
2. **JavaScript Challenges** — Proof-of-work that verifies a real browser environment.
3. **Behavioral Analysis** — Mouse movements, scroll patterns, click timing, navigation speed.
4. **Browser Fingerprinting** — `navigator.webdriver` flag, WebGL rendering, canvas fingerprint, installed plugins.
5. **IP Reputation** — Datacenter IPs are flagged; residential IPs are trusted.

### Card 9
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: You need to scrape product prices from 50 different e-commerce sites with varying HTML structures. What extraction approach would you use and why?
A: LLM-based extraction (schema-driven). Define a JSON schema with fields like `{product_name, price, currency, availability}` and send cleaned page text to an LLM. This avoids writing and maintaining 50 different CSS selector sets. Use a hybrid approach: if any site has a stable structure, use CSS selectors for it (cheaper and faster) and reserve LLM extraction for the rest.

### Card 10
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: What is exponential backoff, and how should you implement it in a scraper?
A: Exponential backoff increases the wait time between retries exponentially: 1s, 2s, 4s, 8s, 16s... with a maximum cap (e.g., 60s). It prevents overwhelming a struggling server. Implementation: use the `tenacity` library with `wait_exponential(multiplier=1, min=1, max=60)` and `stop_after_attempt(5)`. Also handle HTTP 429 by reading the `Retry-After` header.

### Card 11
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: What is a dead letter queue in a scraping pipeline, and why is it important?
A: A dead letter queue (DLQ) captures URLs/tasks that fail after exhausting all retry attempts. Instead of silently dropping failures, the DLQ preserves them for manual investigation. This lets you identify patterns (e.g., a site changed its layout, a specific page type is broken) and fix the scraper without losing data. Essential for production reliability.

### Card 12
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: How does `playwright-stealth` help avoid bot detection? What does it patch?
A: `playwright-stealth` patches common detection vectors that distinguish automated browsers from real users: sets `navigator.webdriver` to false, spoofs plugin/mime info, adjusts WebGL rendering details, modifies Chrome-specific properties. However, it is an arms race — advanced anti-bot systems (Cloudflare) evolve faster than open-source stealth modules, so stealth alone is not sufficient for well-protected sites.

### Card 13
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: What is the GDPR risk when scraping EU websites, even if the data appears publicly accessible?
A: Under GDPR, even "public" web pages may contain personal data (names, emails, photos). Scraping personal data requires a lawful basis (consent, legitimate interest, etc.). The French CNIL clarified in 2025 that public availability does not exempt data from GDPR protections. Scraping PII from EU sites without a lawful basis can result in significant fines (up to 4% of global revenue).

### Card 14
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: What should you always check before writing a scraper for a website?
A: 1. Does the site offer a public API? (Use it instead.)
2. Read `robots.txt` for crawl directives and Crawl-delay.
3. Review the Terms of Service for scraping prohibitions.
4. Check if the data contains personal/PII information.
5. Verify the data is publicly accessible (not behind login).
6. Check DevTools Network tab for underlying XHR/Fetch API calls.

### Card 15
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: How does intercepting network requests in Playwright improve scraping? Give a practical example.
A: Intercepting requests serves two purposes: (1) **Blocking** unnecessary resources (images, CSS, fonts) gives 2-5x speedup and reduces bandwidth; (2) **Capturing** API responses is often cleaner than parsing DOM — e.g., clicking "Load More" triggers a `GET /api/products?page=2` response containing structured JSON, which is easier and more reliable to parse than extracting from rendered HTML.

### Card 16
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: Compare residential proxies vs. datacenter proxies for web scraping. When do you need each?
A: **Datacenter proxies**: Cheap, fast, large IP pools, but easily detected by anti-bot systems via IP reputation databases. Good for sites without anti-bot protection.
**Residential proxies**: Real ISP IPs, harder to detect, but more expensive (5-10x) and slower. Necessary for sites using Cloudflare, PerimeterX, or DataDome that check IP reputation. Use residential for sensitive targets, datacenter for everything else.

### Card 17
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: Your Scrapy spider suddenly starts returning 403 errors from a site it was scraping fine last week. What are the most likely causes and how do you troubleshoot?
A: Most likely causes: (1) The site added/upgraded anti-bot protection — check if Cloudflare/PerimeterX was added. (2) Your IP was blocked — try a different IP or proxy. (3) Your User-Agent was blacklisted — rotate UA strings. (4) The site now requires cookies/session from a JS challenge. Troubleshoot by: opening the URL in a real browser with DevTools to compare headers, checking for JS redirects, trying with `curl` to isolate the issue, checking robots.txt for new restrictions.

### Card 18
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: What are the key strategies to reduce LLM extraction costs when using AI-powered web scraping?
A: 1. **Clean HTML before sending** — Strip scripts, styles, nav, footer; extract just the main content area. Reduces token count significantly.
2. **Use smaller models** (GPT-4o-mini, Claude Haiku) for simpler extraction tasks.
3. **Hybrid approach** — CSS selectors for stable fields, LLM only for variable/complex ones.
4. **Batch processing** — Send multiple small pages in one request where possible.
5. **Cache results** — Do not re-extract unchanged pages.
6. **Strict JSON schemas** with required fields — prevents hallucination and reduces retries.
