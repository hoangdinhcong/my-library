---
topic: "cognitive-biases-decision-making"
domain: "lifestyle"
created: "2026-04-09"
total_cards: 18
---

### Card 1
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: What are System 1 and System 2 thinking, and which one is responsible for most cognitive biases?
A: System 1 is fast, automatic, and intuitive (pattern matching). System 2 is slow, deliberate, and analytical. Most cognitive biases arise from System 1 making decisions that should involve System 2. The key insight: System 2 is lazy and only activates when explicitly triggered.

### Card 2
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: What is confirmation bias, and why is it called the "mother of all biases"?
A: Confirmation bias is the tendency to search for, interpret, and remember information that confirms existing beliefs while ignoring contradictory evidence. It is called the "mother of all biases" because it self-reinforces -- once you believe something, your brain constructs a world where that belief appears true, making it progressively harder to escape.

### Card 3
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: How does the sunk cost fallacy differ from rational decision-making? Give a tech example.
A: Rational decisions evaluate only expected future value, regardless of past investment. The sunk cost fallacy irrationally factors in past investment ("we already spent 6 months on this"). Tech example: continuing to build a custom ML pipeline that underperforms an off-the-shelf solution because "we've already invested so much" -- instead of cutting losses and switching.

### Card 4
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: Why does Planning Poker use simultaneous card reveals instead of sequential verbal estimates?
A: To prevent anchoring bias. When estimates are given sequentially, the first number spoken acts as an "anchor" that pulls all subsequent estimates toward it. Simultaneous reveals ensure each person generates an independent estimate before being influenced by others.

### Card 5
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: Your team reads about a high-profile AWS outage caused by a DNS misconfiguration. They propose spending the next sprint hardening DNS infrastructure. What bias might be at work, and how should you evaluate this?
A: The availability heuristic -- the vivid, recent news makes DNS failure seem more probable than it statistically is. Debias by checking base rates: What is the actual frequency of DNS-caused outages for your infrastructure? What are the statistically more common failure modes? Invest effort proportional to actual risk, not recency of news.

### Card 6
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: What is the Dunning-Kruger effect, and how does it manifest differently in junior vs. senior engineers?
A: The Dunning-Kruger effect is a cognitive bias where people with low competence overestimate their ability, while highly competent people underestimate theirs. Junior engineers confidently estimate complex tasks as simple (they do not know what they do not know). Senior engineers hesitate and pad estimates (they are aware of all the edge cases). In meetings, the loudest voice often belongs to the least informed person.

### Card 7
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: You are studying successful startups (Dropbox, Airbnb, Uber) to learn what strategy to follow for your side project. What bias should you watch out for?
A: Survivorship bias. You are only seeing companies that "survived" -- the thousands that used similar strategies but failed are invisible. The common thread among unicorns may be luck and timing, not their strategy. Fix: research failed startups in the same space, check base rates (what % of startups with similar approaches succeed?), and account for the role of timing and market conditions.

### Card 8
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: What is a premortem analysis, and how does it differ from a postmortem?
A: A premortem is conducted BEFORE a project starts: you imagine the project has already failed and work backward to identify what went wrong. A postmortem is conducted AFTER a failure. The premortem is more valuable because it surfaces risks while you can still prevent them, and it gives people social permission to voice concerns they would otherwise suppress (countering groupthink and optimism bias).

### Card 9
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: How does confirmation bias combine with sunk cost fallacy to create a "trap" in failing projects?
A: The combination is devastating: sunk cost keeps you investing in the failing project ("we've already spent too much to stop"), while confirmation bias makes you selectively find evidence that it is working ("look, this one metric is up"). Together, they make it nearly impossible to exit without external intervention. This is why outside perspective (red teams, advisors) is critical for stuck projects.

### Card 10
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: What is reference class forecasting and how does it counter the planning fallacy?
A: Reference class forecasting means estimating by looking at how long similar projects took historically (the "outside view") rather than building a bottom-up estimate for your specific project (the "inside view"). It counters the planning fallacy because historical data includes all the delays, surprises, and complications that optimism bias causes you to ignore in your own estimates. The average software project takes 2.5x the original estimate.

### Card 11
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: What is a common mistake people make after learning about cognitive biases? (Gotcha)
A: The "bias blind spot" -- believing that because you know about biases, you are now immune to them. In fact, bias awareness can create a false sense of security. Studies show that people who score highest on bias knowledge still exhibit biases in their own decisions. The solution is not just knowledge but systematic processes (premortems, decision journals, checklists) that force debiasing behaviors regardless of how "aware" you feel.

### Card 12
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: How does the framing effect work, and what is the debiasing technique for it?
A: The framing effect means drawing different conclusions from the same data depending on how it is presented. "95% satisfaction rate" vs. "5% of users are dissatisfied" triggers different reactions despite being identical data. Debiasing: always reframe important decisions in at least two ways (gains frame and losses frame), use absolute numbers alongside percentages, and ask "how would this look if presented differently?"

### Card 13
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: When should you trust System 1 (intuition) vs. engage System 2 (deliberate debiasing)?
A: Trust intuition for Type 2 decisions (reversible, low stakes, deep domain expertise, time pressure). Engage debiasing for Type 1 decisions (irreversible, high stakes, unfamiliar territory, you have time to think). The key distinction maps to Jeff Bezos's decision framework: most decisions are Type 2 (two-way doors) where speed matters more than precision.

### Card 14
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: Your team is evaluating whether to adopt Kubernetes. Three popular tech blogs recommend it, two senior engineers on your team are enthusiastic, and your CTO mentioned it at the last all-hands. You have 3 services and 2 engineers. What biases are likely at play?
A: Multiple biases are compounding: (1) Bandwagon effect -- "everyone is doing it," (2) Authority bias -- CTO mentioned it, (3) Availability heuristic -- you keep seeing K8s content everywhere, (4) Survivorship bias -- the blogs only show companies where K8s worked. Debias by checking: What are the base rates of success for teams your size adopting K8s? What do the failure stories look like? Would you choose K8s if you had never heard of it and evaluated on pure requirements?

### Card 15
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: What five things should you record in a decision journal entry?
A: (1) The decision being made, (2) Your reasoning and key factors considered, (3) What you expect to happen (specific, measurable predictions), (4) Your confidence level (0-100%), (5) What evidence would change your mind. Reviewing the journal over time calibrates your confidence and exposes recurring biases (e.g., consistently overconfident at 80%+ but only right 50% of the time).

### Card 16
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: What is the "clean slate test" and which bias does it counter?
A: The clean slate test asks: "If I were starting from scratch today, with no prior investment, would I choose this path?" If the answer is no, you should stop or pivot. It directly counters the sunk cost fallacy by forcing you to evaluate the decision on future merits only, stripping away the emotional weight of past investment.

### Card 17
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: How does status quo bias affect salary negotiations, and what is the counter?
A: Status quo bias makes you prefer your current salary because it feels "safe" and any change feels risky, even when market rate has shifted 20% higher. The counter: (1) research current market rates to establish an objective anchor, (2) frame inaction as a choice -- by not negotiating, you are actively choosing to be underpaid, (3) calculate the compounding cost of not negotiating (a $10K difference compounds over years and affects future offers).

### Card 18
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: What is the 10/10/10 rule and how does it connect to Stoic philosophy?
A: The 10/10/10 rule asks: "How will I feel about this decision in 10 minutes? 10 months? 10 years?" It forces temporal perspective-shifting, countering the framing effect and emotional decision-making. It connects to the Stoic practice of "the view from above" (seeing events from a wider, more detached perspective) and memento mori (remembering that time is finite, so optimize for long-term regret minimization over short-term comfort).
