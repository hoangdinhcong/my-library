---
topic: "product-owner-mindset"
domain: "career"
created: "2026-03-19"
total_cards: 20
---

### Card 1
- ease: 2.5
- interval: 1
- next_review: "2026-03-20"
- repetitions: 0
- last_quality: null

Q: What are the three pillars of the Product Owner mindset?
A: **Value Orientation** (what creates the most impact right now?), **Decision-Making Under Uncertainty** (choosing wisely with incomplete information), and **Influence Without Authority** (aligning people around a shared direction without being their boss).

### Card 2
- ease: 2.5
- interval: 1
- next_review: "2026-03-20"
- repetitions: 0
- last_quality: null

Q: What is the core difference between "output thinking" and "outcome thinking"?
A: Output thinking measures what you deliver (features shipped, velocity, stories completed). Outcome thinking measures what changes because of it (churn reduced, retention improved, task completion time decreased). Value is created when user behavior changes, not when code deploys.

### Card 3
- ease: 2.5
- interval: 1
- next_review: "2026-03-20"
- repetitions: 0
- last_quality: null

Q: In Amazon's door framework, what is a "two-way door" decision and what is the developer trap around it?
A: A two-way door decision is reversible with low cost (UI experiments, internal tooling choices). The developer trap is treating every technical decision as a one-way door -- over-engineering, committee review, analysis paralysis. Ask: "If this doesn't work, how hard is it to change?" If the answer is "a day or two," just ship it.

### Card 4
- ease: 2.5
- interval: 1
- next_review: "2026-03-20"
- repetitions: 0
- last_quality: null

Q: What is the RICE formula and when should you use it over other frameworks?
A: `RICE = (Reach x Impact x Confidence%) / Effort`. Best for comparing 15+ feature requests on a team backlog. Use WSJF instead for time-sensitive portfolio decisions, MoSCoW for fixed-deadline scoping, ICE for rapid growth experiments.

### Card 5
- ease: 2.5
- interval: 1
- next_review: "2026-03-20"
- repetitions: 0
- last_quality: null

Q: How does WSJF differ from RICE, and what does it optimize for that RICE misses?
A: WSJF = Cost of Delay / Job Duration. Unlike RICE, WSJF explicitly accounts for **time sensitivity** through the Cost of Delay (Business Value + Time Criticality + Risk Reduction). RICE ignores cost of delay entirely. WSJF also naturally favors smaller items, encouraging teams to slice work thinner for faster value delivery.

### Card 6
- ease: 2.5
- interval: 1
- next_review: "2026-03-20"
- repetitions: 0
- last_quality: null

Q: What is Kano decay and why does it matter for product strategy?
A: Kano decay is the phenomenon where today's delighters become tomorrow's basics. Example: Uber showing car location on a map was magical in 2013; now it's expected table stakes. This means teams must continuously innovate on delighters because performance and basic features get commoditized over time.

### Card 7
- ease: 2.5
- interval: 1
- next_review: "2026-03-20"
- repetitions: 0
- last_quality: null

Q: [SCENARIO] Your PO asks you to build a complex recommendation engine (3-sprint effort). You know a simple rule-based filter could deliver 70% of the value in 2 days. What do you do, and which mental model applies?
A: Propose the tradeoff: "We can get ~70% of the outcome with a rule-based filter shipped this sprint. We can iterate to ML-based recommendations if the metrics justify it." This applies **"maximize the work not done"** and **two-way door thinking** -- the simple approach is reversible and lets you learn faster. It also improves the WSJF score (smaller job duration = higher score).

### Card 8
- ease: 2.5
- interval: 1
- next_review: "2026-03-20"
- repetitions: 0
- last_quality: null

Q: What is Teresa Torres' test for distinguishing an opportunity from a solution?
A: Ask: "Can I think of multiple different solutions that could address this?" If yes, it's an opportunity (a customer need/pain point). If no, it's likely a solution disguised as an opportunity. Example: "Users struggle to find answers" = opportunity. "Build a chatbot" = solution.

### Card 9
- ease: 2.5
- interval: 1
- next_review: "2026-03-20"
- repetitions: 0
- last_quality: null

Q: What are the four layers of an Opportunity Solution Tree, top to bottom?
A: 1. **Desired Outcome** (measurable business goal, e.g., "Increase 30-day retention by 10%"). 2. **Opportunities** (customer needs/pain points from interviews). 3. **Solutions** (multiple per opportunity). 4. **Assumption Tests** (experiments to validate riskiest assumptions before committing to a full build).

### Card 10
- ease: 2.5
- interval: 1
- next_review: "2026-03-20"
- repetitions: 0
- last_quality: null

Q: What is the "60% rule" in MoSCoW prioritization?
A: Must-haves should not exceed ~60% of total capacity for the release. If everything is labeled a must-have, the framework has failed -- no real decisions have been made. The "Won't Have (this time)" category is the most important because it forces explicit exclusion.

### Card 11
- ease: 2.5
- interval: 1
- next_review: "2026-03-20"
- repetitions: 0
- last_quality: null

Q: What does DACI stand for and why is the single Approver critical?
A: **D**river (owns the process), **A**pprover (single person making the final call), **C**ontributors (experts providing input), **I**nformed (told after the decision). Having a single Approver prevents decision-by-committee paralysis and ensures accountability. Without it, decisions get endlessly debated.

### Card 12
- ease: 2.5
- interval: 1
- next_review: "2026-03-20"
- repetitions: 0
- last_quality: null

Q: [GOTCHA] A developer says "We should use RICE to decide whether to fix this production outage." What's wrong with this thinking?
A: RICE is for comparing features on a backlog, not for urgent operational decisions. A production outage is a **must-have fix** (MoSCoW basic) or an **Eisenhower "do first"** item (urgent + important). Using a scoring framework for something obviously critical is analysis paralysis. Not everything needs a framework -- judgment still matters.

### Card 13
- ease: 2.5
- interval: 1
- next_review: "2026-03-20"
- repetitions: 0
- last_quality: null

Q: What is the "Feature Factory" anti-pattern and how can a developer help fix it?
A: A Feature Factory measures success by delivery volume (velocity, features shipped) without checking if users actually use what was built. Developers can help by asking in refinement: "What metric does this feature move?" and "How will we know it worked in 2 weeks?" This forces outcome-oriented conversation.

### Card 14
- ease: 2.5
- interval: 1
- next_review: "2026-03-20"
- repetitions: 0
- last_quality: null

Q: [COMPARISON] How do the Kano categories (Basic, Performance, Delighter) differ in their relationship to customer satisfaction?
A: **Basic**: Absence causes dissatisfaction, presence creates zero delight (expected). **Performance**: Satisfaction scales linearly -- more is better. **Delighter**: Absence causes no dissatisfaction, presence creates disproportionate joy (unexpected). Strategy: fix basics (prevent churn), compete on performance (linear ROI), differentiate with delighters (loyalty).

### Card 15
- ease: 2.5
- interval: 1
- next_review: "2026-03-20"
- repetitions: 0
- last_quality: null

Q: What are the three components of Cost of Delay in WSJF?
A: 1. **Business Value** -- revenue or user value delivered. 2. **Time Criticality** -- how much value decays if delayed (regulatory deadlines, competitive windows). 3. **Risk Reduction / Opportunity Enablement** -- reduces risk or unlocks future work. CoD = BV + TC + RR.

### Card 16
- ease: 2.5
- interval: 1
- next_review: "2026-03-20"
- repetitions: 0
- last_quality: null

Q: [SCENARIO] In sprint planning, the team has 5 features. The PO marked all 5 as "Must Have." What's wrong, and what should you advocate for?
A: If everything is a must-have, nothing is. The MoSCoW 60% rule says must-haves should not exceed ~60% of capacity. Advocate for: "Let's force-rank these. Which 2-3 would make the sprint a failure if missing? Those are must-haves. The rest are should-haves with a fallback plan."

### Card 17
- ease: 2.5
- interval: 1
- next_review: "2026-03-20"
- repetitions: 0
- last_quality: null

Q: What is the "Yes, and here's when" pattern for saying no to stakeholders?
A: Instead of rejecting ideas outright, acknowledge their value and provide a timeline or trade-off: "This is valuable. Based on current priorities, I'd slot this into Q3. Here's what we'd need to deprioritize to bring it forward." This preserves the relationship while maintaining focus and making the cost of the decision visible.

### Card 18
- ease: 2.5
- interval: 1
- next_review: "2026-03-20"
- repetitions: 0
- last_quality: null

Q: What are the 5 questions to ask before building anything?
A: 1. What **outcome** does this drive? 2. **Who** benefits and how do we know? (segment + evidence) 3. What's the **cost of NOT doing this**? (cost of delay) 4. Is this a **one-way or two-way door**? (determines analysis investment) 5. How will we **know it worked**? (success metric + timeline)

### Card 19
- ease: 2.5
- interval: 1
- next_review: "2026-03-20"
- repetitions: 0
- last_quality: null

Q: [COMPARISON] What's the recommended layered approach for using prioritization frameworks at different organizational levels?
A: **Portfolio level**: WSJF (accounts for time sensitivity and economic sequencing). **Team backlog**: RICE (quantitative ranking with confidence weighting). **Sprint scope**: MoSCoW (binary in/out decisions). **Weekly experiments**: ICE (speed, score 30 items in 20 minutes). **Feature strategy**: Kano (understand type of value). They complement, not compete.

### Card 20
- ease: 2.5
- interval: 1
- next_review: "2026-03-20"
- repetitions: 0
- last_quality: null

Q: [GOTCHA] Why does breaking a large feature into smaller vertical slices improve its WSJF score?
A: WSJF = Cost of Delay / Job Duration. When you split a large feature (high duration) into smaller slices, each slice has a smaller denominator (duration), which increases the WSJF score. The first slice often captures a disproportionate share of the business value. This is why vertical slicing is not just an agile best practice -- it's an economic optimization.
