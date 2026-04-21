---
topic: "product-analytics-metrics-that-matter"
domain: "product-management"
created: "2026-04-09"
total_cards: 18
---

### Card 1
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: What are the five stages of the AARRR (Pirate Metrics) framework, and in what order should you fix bottlenecks?
A: The five stages are **Acquisition, Activation, Retention, Referral, Revenue**. Fix bottlenecks in roughly reverse order: **Retention first** (nothing matters if users leave), then Activation, Revenue, Acquisition, and Referral last. Retention is the foundation — optimizing acquisition before retention is filling a leaky bucket.

### Card 2
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: What is a North Star Metric (NSM), and what five characteristics make a strong one?
A: A North Star Metric is a single metric capturing the core value your product delivers to customers. A strong NSM: (1) measures customer value, not company revenue, (2) reflects your product strategy, (3) acts as a leading indicator of revenue, (4) cannot be easily gamed, and (5) the whole team can influence it. Example: Airbnb's NSM is "nights booked" — it measures successful host-guest matches.

### Card 3
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: How do you distinguish a vanity metric from an actionable metric?
A: Apply the "So What?" test: If the metric goes up, do you know *what you did* to cause it? If it goes down, do you know *what to change*? If the answer to both is no, it is a vanity metric. Example: "Total registered users" is vanity (always goes up, tells you nothing). "Weekly active users" is actionable (changes based on product decisions).

### Card 4
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: What is cohort analysis and why does it matter more than looking at averages?
A: Cohort analysis groups users by a shared characteristic (usually signup date) and tracks their behavior over time. Averages hide trends: if "average retention = 40%" but January cohort retains at 55% and March cohort at 25%, your product is getting worse. Cohort analysis reveals whether newer cohorts improve or degrade, which averages completely obscure.

### Card 5
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: What is the difference between a "smile" retention curve and a "death" retention curve?
A: A **smile curve** drops steeply at first, then flattens — indicating a stable retained core of users. This is healthy. A **death curve** drops steeply and continues asymptoting toward zero — no users stick around long-term. A death curve means retention is fundamentally broken and must be fixed before investing in acquisition or monetization.

### Card 6
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: How do you find your product's activation metric?
A: (1) Look at users who retained for 30+ days vs. those who churned in Week 1. (2) Compare their behavior in the first session or first 3 days. (3) Find the action or threshold that best separates the two groups. That action is your activation event. Examples: Slack = team sent 2,000 messages; Facebook = added 7 friends in 10 days; Dropbox = uploaded 1 file to a synced folder.

### Card 7
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: What is the LTV/CAC ratio, what is the target, and what does it tell you?
A: LTV/CAC = Customer Lifetime Value / Customer Acquisition Cost. The target is **3:1 minimum** — meaning each customer generates at least 3x what you spend to acquire them. Below 1:1 means you are losing money on every customer. Between 1:1 and 3:1 means unit economics are fragile. Above 5:1 may mean you are underinvesting in growth.

### Card 8
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: What is statistical significance in A/B testing, and what are the two most common mistakes teams make?
A: Statistical significance (p < 0.05) means there is less than a 5% chance the observed difference is due to random noise. The two most common mistakes: (1) **Peeking too early** — checking results before reaching required sample size inflates false positives. (2) **Confusing statistical significance with practical significance** — a 0.1% lift may be "significant" with huge traffic but not worth engineering effort.

### Card 9
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: (Scenario) Your startup has 500 users. The CEO wants to A/B test three different pricing pages. What do you recommend and why?
A: Push back on the A/B test. With only 500 users, you lack the traffic for statistical significance — especially with 3 variants (needing ~1,000+ users per variant). Instead, recommend: (1) qualitative user interviews about pricing perception, (2) sequential testing (show one variant for 2 weeks, then switch), or (3) a simple A/B with only 2 variants and a longer runtime. Save formal A/B testing for when you have sufficient traffic.

### Card 10
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: What is the difference between leading and lagging indicators? Give a paired example.
A: **Leading indicators** predict future outcomes and respond quickly to intervention (e.g., activation rate). **Lagging indicators** measure results after the fact and are slow to change (e.g., churn rate). Paired example: Activation rate (leading) predicts 30-day retention (lagging). If you improve onboarding today, activation rate improves this week, but the retention impact shows up a month later.

### Card 11
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: What is the DAU/MAU stickiness ratio, and what threshold indicates strong habit formation?
A: Stickiness = DAU / MAU — it measures how often monthly users return daily. A ratio above **20% (0.2)** indicates strong habit formation. For context: a social app like Facebook targets 50%+, a B2B SaaS tool might target 30-40%, and an e-commerce app might be content with 10-15%. Low stickiness with high MAU means users try the product but do not build a daily habit.

### Card 12
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: (Scenario) Your SaaS product's D7 retention dropped from 25% to 18% for the March cohort, but D1 retention stayed flat at 40%. Where do you investigate first?
A: Investigate what happens between Day 1 and Day 7 for March users specifically. Since D1 is flat, acquisition quality and first-session experience are likely unchanged. The problem is in the Day 2-7 experience. Check: (1) Did a product change ship that affects returning users? (2) Did onboarding emails/nudges change? (3) Segment March cohort by acquisition channel — did the channel mix shift? (4) Compare feature usage patterns between March and February cohorts in the D2-D7 window.

### Card 13
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: What three metrics should a pre-product-market-fit startup track, and why only three?
A: (1) **Activation confirmation** — are users completing the core action? (2) **Day 1 and Day 7 retention** — are users coming back? (3) **One core engagement metric** — are users repeating the key behavior? Only three because at pre-PMF, your goal is proving value, not optimizing funnels. More metrics create noise and false signals. Revenue metrics, CAC optimization, and referral mechanics are premature until retention is proven.

### Card 14
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: What is a counter-metric (guardrail metric) in A/B testing, and why is it essential?
A: A counter-metric measures potential negative side effects of optimizing your primary metric. It prevents local optimization that harms the overall product. Examples: if you optimize **conversion rate**, guard against increased **support ticket volume** (users confused into converting). If you optimize **engagement time**, guard against decreased **task completion rate** (users stuck, not engaged). Always pair every primary test metric with at least one counter-metric.

### Card 15
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: How does the Metrics Pyramid work? What are its three levels and what is the PM's role at each?
A: **Top — Business Metrics** (MRR, LTV, profitability): Audience is C-suite. PM influences indirectly through product metrics below. **Middle — Product Metrics** (retention, conversion, NSM): PM owns and drives these. **Bottom — Engagement Metrics** (DAU, session duration, feature adoption): PM monitors daily for diagnosis. The key principle: you own the middle layer. Business metrics are lagging outcomes; engagement metrics are diagnostic tools.

### Card 16
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: (Gotcha) Why is "total app downloads" a dangerous metric to report to stakeholders?
A: Total downloads is a vanity metric that only goes up (it is cumulative and irreversible). It tells you nothing about whether users actually use the product, retain, or generate value. A CEO who sees "1M downloads" may resist investment in retention, thinking growth is healthy — while actual weekly active users might be 20K and declining. Always report activation rate or weekly active users instead, which reflect real product health.

### Card 17
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: Compare Amplitude, Mixpanel, and PostHog — when would you choose each one?
A: **PostHog** for MVP/side projects: generous free tier, autocapture (fast setup), open source, includes session replay + feature flags + A/B testing. **Mixpanel** for growing startups: easy point-and-click UI, fast time-to-insight, good for non-technical PMs. **Amplitude** for enterprise/scale-ups: deep behavioral cohorting, journey mapping, cross-team governance, but complex and expensive. Key differentiator: PostHog is event-priced; Amplitude and Mixpanel are MTU-priced.

### Card 18
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: (Scenario) Your team built a beautiful dashboard with 40+ metrics. Leadership says they never look at it. What do you do?
A: Ruthlessly cut to 5-7 metrics using the "So What?" test: for each metric, ask "If this changes, what do we do differently?" Remove anything that fails the test. Structure into: (1) NSM + 3-4 input metrics for the executive view, (2) separate team-level dashboards for diagnostic depth. Add comparison baselines (week-over-week, cohort-over-cohort). Set up automated alerts for threshold breaches instead of expecting people to check daily. A dashboard nobody reads is worse than no dashboard — it gives a false sense of being data-driven.
