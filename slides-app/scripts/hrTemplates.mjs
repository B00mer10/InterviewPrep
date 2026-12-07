// Generic, privacy-safe reusable fill-in-the-blank templates for all 40 HR round questions
// Added publicly after Question 350 as Section 11 (Q #351 - Q #390)

const TEMPLATES = [
  {
    hrNum: 1,
    tier: 'Tier 1 — Core 20 Templates',
    title: 'Tell me about yourself.',
    spoken:
      '"Hi, thanks for having me. I am a `[Your Degree / Current Role]` with `[CGPA / Years of Experience]` and training in `[Certifications / Core Program]`. My main toolkit includes `[Top 4 Tools, e.g., SQL, Excel, Power BI, Python]`. Recently, in `[Project or Internship Name]`, I worked with `[Scale, e.g., 500+ records]` to `[Key Impact / Automation Built]`. Outside the tools, I stay calm on tight deadlines, explain numbers simply, and own my work end to end—I would love to bring that same consistency to `[Company Name]`."',
    example:
      'Keep under 45–60 seconds using S.E.A.T.: Skills -> Experience/Education -> Concrete Achievement -> Type of Person.',
    strategyHeading: 'S.E.A.T. Introduction Template',
    cues: [
      '**S — Skills:** Name only the core tools matching the job description.',
      '**E — Experience:** Mention education, internships, or hands-on training in 1–2 lines.',
      '**A — Achievement:** Drop one real number or automation metric so your pitch stands out.',
      '**T — Type of person:** End on reliability, clarity, and why `[Company Name]` fits next.'
    ],
    proofPills: ['45–60s Target', '1 Metric + 1 Project', 'S.E.A.T. Structure']
  },
  {
    hrNum: 2,
    tier: 'Tier 1 — Core 20 Templates',
    title: 'Why did you choose Data Analytics as a career?',
    spoken:
      '"I chose Data Analytics for three simple reasons. First, I naturally enjoy finding patterns and turning messy spreadsheets into a clear story. Second, I love seeing numbers replace guesswork—for example, in `[Your Project / Work]`, data helped spot `[Concrete Decision or Pattern]`. Finally, this field keeps evolving with tools like `[SQL / BI / AI]`, so I get to keep learning and solving fresh problems every day."',
    example:
      'Use the 3-Reason Rule so your motivation sounds structured, genuine, and business-focused rather than vague.',
    strategyHeading: '3-Reason Motivation Template',
    cues: [
      '**Reason 1 (Aptitude):** Show what aspect of working with data you genuinely enjoy.',
      '**Reason 2 (Impact):** Tie analytics directly to better business decisions with one brief example.',
      '**Reason 3 (Growth):** Mention continuous learning across BI, SQL, and modern workflows.'
    ],
    proofPills: ['3-Reason Rule', 'Decision Impact', 'Continuous Learning']
  },
  {
    hrNum: 3,
    tier: 'Tier 1 — Core 20 Templates',
    title: 'Why should we hire you?',
    spoken:
      '"I would highlight three simple reasons. First, I already have hands-on experience in `[Core Skills from JD]`, and working on `[Project / Dataset Type]` taught me how to clean messy data accurately. Second, I focus on saving the team time—like `[Automation / Clear Reporting Habit]`. Finally, `[Consistency Proof, e.g., Academic Rank / Past Review]` shows I learn fast and pull my weight early."',
    example:
      'Think of this as your 40-second ROI pitch: Skills Match + Time-Saving Habit + Coachability.',
    strategyHeading: 'F.I.R.E. / Value Pitch Template',
    cues: [
      '**Fit:** Mirror 2–3 exact skills from the job description.',
      '**Speed:** Emphasize needing minimal hand-holding and validating your own numbers.',
      '**Reliability:** Back your work ethic with one track-record fact.'
    ],
    proofPills: ['40s ROI Pitch', 'JD Alignment', 'Low Ramp-Up Time']
  },
  {
    hrNum: 4,
    tier: 'Tier 1 — Core 20 Templates',
    title: 'What do you know about our company?',
    spoken:
      '"From my research, `[Company Name]` stands out in `[Industry]` because you focus on `[Core Product / Service]` for `[Target Customers]`. Two things stood out to me—first, your emphasis on `[Company Value, e.g., speed / customer trust]`, and second, your recent move around `[Recent Launch, Milestone, or Growth Area]`. With growth at that pace, clean reporting matters a lot, which made this role exciting to me."',
    example:
      'Do a 10-minute check before every call: About page + last 3 LinkedIn updates + how the company makes revenue.',
    strategyHeading: '3-Fact Company Research Template',
    cues: [
      '**Product & Audience:** State accurately what they sell and to whom.',
      '**Culture / Value:** Reference one real principle from their site or mission.',
      '**Recent Signal:** Drop one recent product update or expansion to prove genuine effort.'
    ],
    proofPills: ['10-Min Pre-Call Prep', '3 Concrete Facts', 'Business Context']
  },
  {
    hrNum: 5,
    tier: 'Tier 1 — Core 20 Templates',
    title: 'Why do you want to join our company?',
    spoken:
      '"Honestly, there are three reasons `[Company Name]` is at the top of my list. First, your reputation in `[Industry]` for `[Product Quality / Impact]` matches the standards I like to work with. Second, because you are expanding `[Team / Area]`, data directly shapes real weekly decisions here. Finally, the role aligns with my stack in `[Top Tools]`, and I am looking for a team where I can grow long-term."',
    example:
      'Bridge what YOU respect about them with where YOU add day-one value + long-term commitment.',
    strategyHeading: 'Mutual-Fit Template',
    cues: [
      '**Respect:** Give a specific compliment backed by what they built.',
      '**Impact:** Connect their growth stage to why clean analytics matters.',
      '**Longevity:** Signal you want to learn, stay, and grow—not jump in 6 months.'
    ],
    proofPills: ['3-Reason Rule', 'Long-Term Signal', 'Stack Fit']
  },
  {
    hrNum: 6,
    tier: 'Tier 1 — Core 20 Templates',
    title: 'How would you explain your project to a non-technical person?',
    spoken:
      '"I skip code, formulas, and jargon—and just explain the problem, what we found, and what to do next. For example, for `[Project Name]`: \'`[Describe Problem Simply]`—so I built `[Simple Solution]` that immediately showed `[Key Finding in Plain Words]`, helping leadership focus on `[Actionable Fix]` first.\' Then I check in: \'Does that make sense, or should I clarify any part?\'"',
    example:
      'Translate metrics like "churn rate" or "outliers" into everyday words like "1 in 5 staff leaving" or "unexpected spikes."',
    strategyHeading: 'Jargon-Free Translation Template',
    cues: [
      '**Rule:** Zero SQL keywords, Python libraries, or DAX terms.',
      '**Flow:** Problem -> Plain Discovery -> Business Action.',
      '**Check-in:** Always ask if the listener wants any detail unpacked.'
    ],
    proofPills: ['Zero Jargon', 'Problem -> Insight -> Action', 'Empathy Check']
  },
  {
    hrNum: 7,
    tier: 'Tier 1 — Core 20 Templates',
    title: 'What would you do if you made a mistake in a report?',
    spoken:
      '"I would own it right away—no hiding it and no blaming anyone else. First, I check exactly what broke and which metrics were affected. Next, I inform my manager and report users immediately, explain cleanly, and send the corrected version fast. For instance, on `[Past Project]` with `[Total Rows]`, `[Error Spotted]`—I flagged it at once, fixed it, and added `[Prevention Rule]` going forward."',
    example:
      'Never say "I never make mistakes." Show speed of ownership, transparent notice, fix, and systemic prevention.',
    strategyHeading: 'Ownership & Prevention Template',
    cues: [
      '**Own It:** Admit immediately without blaming raw data or teammates.',
      '**Communicate:** Alert stakeholders before wrong numbers steer a decision.',
      '**Prevent:** Name one concrete safeguard (e.g., row-count check) you added permanently.'
    ],
    proofPills: ['Immediate Ownership', 'Clear Notice', 'Checklist Safeguard']
  },
  {
    hrNum: 8,
    tier: 'Tier 1 — Core 20 Templates',
    title: 'What would you do if your manager disagreed with your analysis?',
    spoken:
      '"I listen calmly without getting defensive, because managers often see business context outside the spreadsheet. First, I ask what looks off, re-check my queries and filters, and share my evidence respectfully. For instance, in `[Project / Workplace]`, `[Manager Suggestion vs Your View]`—I explained my reasoning calmly `[Outcome]`. Once a manager makes the final call, I back it fully."',
    example:
      'Balance backbone with humility: verify data objectivity first, discuss calmly, then align behind final decision.',
    strategyHeading: 'Calm Alignment Template',
    cues: [
      '**No Ego:** Listen before defending charts or formulas.',
      '**Verify:** Double-check filters, date grain, and definitions first.',
      '**Align:** Share data calmly; once leadership decides, commit 100%.'
    ],
    proofPills: ['Active Listening', 'Objectivity', 'Team Alignment']
  },
  {
    hrNum: 9,
    tier: 'Tier 1 — Core 20 Templates',
    title: 'What did you learn from your academic projects?',
    spoken:
      '"My projects taught me three practical lessons beyond classroom theory. First, understand the end user goal before building—knowing what `[Audience]` actually needed on `[Project A]` saved hours of rework. Second, data cleaning matters more than fancy charts—most real work goes into validation. Finally, taking feedback from `[Mentor / Professor / Teammates]` taught me how to hit deadlines with clean, usable design."',
    example:
      'Talk about habits (scoping, validation, stakeholder feedback) rather than reciting a list of library names.',
    strategyHeading: 'Real-World Habits Template',
    cues: [
      '**Habit 1:** Clarify requirements before building visuals.',
      '**Habit 2:** Prioritize clean, accurate data over visual clutter.',
      '**Habit 3:** Show how mentor or peer feedback improved the final project.'
    ],
    proofPills: ['Scoping First', 'Data Quality', 'Feedback Loop']
  },
  {
    hrNum: 10,
    tier: 'Tier 1 — Core 20 Templates',
    title: 'What are your strengths?',
    spoken:
      '"My three strongest traits for an analyst role are `[Strength 1, e.g., Consistency]`, `[Strength 2, e.g., Problem-Solving]`, and `[Strength 3, e.g., Working Smart with Automation]`. First, `[Quick Proof for #1]`. Second, `[Example of untangling messy data or complaints]`. Third, I use `[Templates / Automation Tools]` to cut repetitive work while still double-checking every number myself."',
    example:
      'Never list adjectives without proof—every strength gets one 1-line real mini-example.',
    strategyHeading: '3 Strengths + Proof Template',
    cues: [
      '**Pick Relevant Traits:** Consistency, analytical structuring, and workflow efficiency score highest.',
      '**Prove Each One:** Tie each trait to a concrete metric, habit, or project win.',
      '**Keep Verification:** Mention manually checking outputs when citing automation/AI.'
    ],
    proofPills: ['3 Concrete Traits', '1 Mini-Example Each', 'Accuracy Check']
  },
  {
    hrNum: 11,
    tier: 'Tier 1 — Core 20 Templates',
    title: 'What are your weaknesses?',
    spoken:
      '"Honestly, earlier I used to `[Genuine Non-Fatal Flaw, e.g., spend too long polishing dashboard colors / check edge cases twice and slow down]`. To fix that, I `[Concrete System Built, e.g., built reusable layout templates / set a strict time-box for final polish]`. Now I lock down accurate numbers first, plug into `[System]`, and deliver clean reports much faster."',
    example:
      'Avoid clichés like "I am a perfectionist" or "I work too hard." Spend 70% of the answer on how you improved it.',
    strategyHeading: '30% Flaw / 70% Fix Template',
    cues: [
      '**Be Real (Not Fatal):** Never claim weakness with SQL accuracy, deadlines, or attitude.',
      '**Action Taken:** Show a tangible fix (templates, checklists, time-boxing) already working today.'
    ],
    proofPills: ['No Clichés', '70% Improvement Focus', 'Concrete Fix']
  },
  {
    hrNum: 12,
    tier: 'Tier 1 — Core 20 Templates',
    title: 'Describe a challenging situation you faced.',
    spoken:
      '"At `[Company / College Team]`, `[Unexpected Situation, e.g., key dataset arrived late with only 24 hours left]`. My task was to `[Deliverable Needed]` in `[Tight Timeframe]` without hurting data quality. First, I prioritized cleaning and validating raw fields, used `[Tool / Template Shortcut]` to speed up structuring, and verified totals manually. In the end, we shipped cleanly on time and leadership had answers immediately."',
    example:
      'Follow strict S.T.A.R. pacing: Situation (20%), Task (15%), Your Actions (45%), Positive Result (20%).',
    strategyHeading: 'S.T.A.R. Behavioral Template',
    cues: [
      '**S & T:** Set stakes clearly (why it was genuinely tricky or urgent).',
      '**A (Your Action):** Highlight YOUR analytical steps—say "I did X" rather than only "we".',
      '**R (Result):** Close with measurable turnaround and takeaway.'
    ],
    proofPills: ['S.T.A.R. Flow', 'Calm Under Crisis', 'Tangible Outcome']
  },
  {
    hrNum: 13,
    tier: 'Tier 1 — Core 20 Templates',
    title: 'How do you manage multiple tasks?',
    spoken:
      '"I keep a simple system so nothing slips. Every morning I write a quick checklist ranked by two things: deadline urgency and which report blocks a team decision today. I finish verifying data accuracy before layout formatting, use `[Productivity Tool / Templates]` to speed up routine work, and flag my manager early whenever two urgent requests overlap so we agree on order."',
    example:
      'Interviewers love hearing proactive escalation before a deadline breaks—not silent overtime.',
    strategyHeading: 'Triage & Escalation Template',
    cues: [
      '**Daily Tracker:** Checklist / Notion / board sorted by deadline + decision impact.',
      '**Speed Habit:** Templates and summaries save hours cleanly.',
      '**Early Flag:** Ask manager priority cleanly when two P0 tasks collide.'
    ],
    proofPills: ['Urgency × Impact', 'Daily Checklist', 'Early Communication']
  },
  {
    hrNum: 14,
    tier: 'Tier 1 — Core 20 Templates',
    title: 'How do you handle work pressure?',
    spoken:
      '"Honestly, clear deadlines keep me focused as long as I stay organized instead of rushing. When workload spikes, I pause for two minutes, confirm the single top priority with my manager, verify accuracy first, and finish one task cleanly before jumping to the next—like when `[Quick Pressure Example]`. Outside work, `[Healthy Reset, e.g., walking / family / exercise]` keeps me fresh the next day."',
    example:
      'Never say "I never feel stressed." Show calm prioritization under spikes + a healthy, professional reset habit.',
    strategyHeading: 'Composed Execution Template',
    cues: [
      '**Brief Pause:** Verify priority before typing furiously.',
      '**Single-Tasking:** Accuracy drops when juggling 3 tabs at once.',
      '**Clean Reset:** Keep out-of-work recharge healthy and professional.'
    ],
    proofPills: ['Calm Pause', '1 Task at a Time', 'Healthy Reset']
  },
  {
    hrNum: 15,
    tier: 'Tier 1 — Core 20 Templates',
    title: 'How do you handle conflicts with teammates?',
    spoken:
      '"I address disagreements early and privately so small friction stays off group chats. First, I talk one-on-one, listen carefully to their point, and keep focus on what helps `[End User / Project Accuracy]` most instead of ego. For instance, on `[Team Project]`, when we saw `[Approach / Design]` differently, we compared both against clarity for the user and picked the cleaner option. If still stuck, I involve our manager calmly."',
    example:
      'Follow the 3-step ladder cleanly: 1-on-1 private chat -> User/data objective test -> Calm escalation only if deadlocked.',
    strategyHeading: '1-on-1 Resolution Template',
    cues: [
      '**Private First:** Never debate or embarrass teammates publicly.',
      '**Shared Standard:** Let user usability or data accuracy break the tie.',
      '**Manager Last Resort:** Neutral escalation focused on goals, never gossip.'
    ],
    proofPills: ['1-on-1 First', 'No Ego', 'User-Led Tiebreaker']
  },
  {
    hrNum: 16,
    tier: 'Tier 1 — Core 20 Templates',
    title: 'How do you handle criticism?',
    spoken:
      '"I welcome feedback because it speeds up my growth—and I separate feedback on a chart from criticism of me personally. When someone flags an issue, I listen without interrupting, confirm I understood, and fix it right away. For example, when `[Mentor / Manager]` said `[Critique, e.g., dashboard had too many visuals]`, I simplified it to `[Cleaner Result]`, and the team read it much faster."',
    example:
      'Pair zero defensiveness with one real before-and-after change you made from feedback.',
    strategyHeading: 'Coachability & Fix Template',
    cues: [
      '**Zero Ego:** Treat review notes as a free shortcut to better output.',
      '**Clarify & Act:** Ask questions cleanly, then apply fast.',
      '**Prove Change:** Give 1 before -> after example.'
    ],
    proofPills: ['Coachable Attitude', 'Before -> After Proof', 'Fast Iteration']
  },
  {
    hrNum: 17,
    tier: 'Tier 1 — Core 20 Templates',
    title: 'Are you comfortable learning new technologies?',
    spoken:
      '"Yes—I actually learn fastest by building with a new tool right away. My approach is simple: learn the core foundations first, build one small real solution so concepts stick, and test edge cases carefully. For example, when `[Project]` needed `[New Tool / Backend]` I had never touched before, I ramped up in `[Short Time]` and shipped it smoothly—so picking up `[Company Name]`\'s stack will be seamless."',
    example:
      'Prove how you learn (hands-on project + testing) rather than saying "Yes, I watch tutorials fast."',
    strategyHeading: 'Build-to-Learn Template',
    cues: [
      '**Enthusiastic Yes:** Open smoothly with genuine curiosity.',
      '**3-Step Method:** Core concepts -> Build real feature -> Validate output.',
      '**Real Proof:** Mention one unfamiliar tool you picked up quickly.'
    ],
    proofPills: ['Hands-On Ramping', 'Test & Verify', 'Real Tool Example']
  },
  {
    hrNum: 18,
    tier: 'Tier 1 — Core 20 Templates',
    title: 'Where do you see yourself in five years?',
    spoken:
      '"In five years, I would love to still be growing here at `[Company Name]`. In the first year or two, my focus is mastering your business metrics, writing reliable `[SQL / BI]` reports managers trust, and automating slow manual sheets. By years three to five, I want to grow into a senior analyst working closely with `[AI / ML / Strategy]`—owning bigger initiatives and mentoring new joiners."',
    example:
      'Show grounded patience (master fundamentals in Year 1–2) before senior scope (Year 3–5); avoid sounding like a flight risk.',
    strategyHeading: '2-Horizon Career Template',
    cues: [
      '**Horizon 1 (Years 1–2):** Master domain data + earn manager trust + eliminate manual friction.',
      '**Horizon 2 (Years 3–5):** Senior ownership + mentoring—right inside `[Company Name]`.'
    ],
    proofPills: ['Zero Flight Risk', 'Master Basics First', 'Senior Growth Path']
  },
  {
    hrNum: 19,
    tier: 'Tier 1 — Core 20 Templates',
    title: 'What are your salary expectations?',
    spoken:
      '"Option A (Ask Budget First): Honestly, right now my priority is joining the right team where I can add strong value with `[Core Skills]`. I am looking for a fair package within your band—could you share the budget range for this role? ... Option B (If Pressed): Based on my research for `[Role]` with `[Skills & Experience]`, I am targeting around `[Target Range, e.g., ₹X to ₹Y LPA]`, though I am flexible to align with `[Company Name]`\'s full package and growth path."',
    example:
      'Check Glassdoor / AmbitionBox bands for that company tier beforehand so Option B fits their pay grade realistically.',
    strategyHeading: 'Budget-First Salary Template',
    cues: [
      '**Try Option A First:** Asking their budget band prevents under-pricing or pricing yourself out.',
      '**Option B Backup:** Quote a realistic researched band paired with flexibility on total package.'
    ],
    proofPills: ['Option A Deflect', 'Researched Range', 'Mutual Fit Signal']
  },
  {
    hrNum: 20,
    tier: 'Tier 1 — Core 20 Templates',
    title: 'Do you have any questions for us?',
    spoken:
      '"Yes—three quick questions: Question 1 (First 90 Days): What does success look like in the first 90 days for someone stepping into this role? Question 2 (Workflows & Bottlenecks): Which BI, SQL, or automation tools does the team rely on daily, and what manual reporting bottleneck would help most to fix early? Question 3 (Timeline): What separates someone good from great on this team, and what are the next steps?"',
    example:
      'Never say "No, I have no questions." Pick 2 of these 3 depending on how long is left in the call.',
    strategyHeading: 'Closing Questions Template',
    cues: [
      '**Always Ask 2–3:** Signals genuine interest and ownership.',
      '**Impact Over Perks:** Focus on 90-day outcomes, team bottlenecks, and growth expectations—save leave/perks for offer stage.'
    ],
    proofPills: ['Never Say No', '90-Day Curiosity', 'Save Perks for Later']
  },
  {
    hrNum: 21,
    tier: 'Tier 2 — Role Fit & Logistics',
    title: 'What do you know about Data Analytics?',
    spoken:
      '"In simple words, Data Analytics is taking raw, messy numbers, cleaning them up, and turning them into clear answers so a business doesn\'t have to guess. For example, in `[Your Project]` with `[Sample Size]`, messy rows became a clear takeaway around `[Actionable Pattern]`. So good analytics simply turns raw data into one clear picture someone can act on today."',
    example:
      'Keep your definition conversational—avoid sounding like a Wikipedia paragraph of technical buzzwords.',
    strategyHeading: 'Plain-English Definition Template',
    cues: [
      '**1-Sentence Core:** Clean raw numbers -> find clear answers -> replace guesswork.',
      '**Prove Instantly:** Drop 1 concrete two-line project example right after the definition.'
    ],
    proofPills: ['Conversational Tone', 'Decision Focus', 'Quick Example']
  },
  {
    hrNum: 22,
    tier: 'Tier 2 — Role Fit & Logistics',
    title: 'Why are you interested in this position?',
    spoken:
      '"Honestly, two things drew me straight to this position. First, the day-to-day work in your job description—`[Pick 2 Tasks from JD, e.g., cleaning data, writing SQL queries, building dashboards]`—is exactly what I enjoy most and practiced on `[Project]`. Second, I don\'t want to make charts that sit untouched; I want to join a team where clean reporting saves hours and guides faster calls."',
    example:
      'Scan the exact JD bullet points 5 minutes before the interview and echo 2 specific deliverables naturally.',
    strategyHeading: 'JD-to-Passion Bridge Template',
    cues: [
      '**Echo JD Keywords:** Prove you actually read what the day-to-day role entails.',
      '**Action Impact:** Emphasize shipping reports people actually use.'
    ],
    proofPills: ['Mirror 2 JD Tasks', 'Real Practice Proof', 'Action-Oriented']
  },
  {
    hrNum: 23,
    tier: 'Tier 2 — Role Fit & Logistics',
    title: 'Why should we select you over other candidates?',
    spoken:
      '"Look, I cannot compare myself to the other candidates since I am sure many know the tools well—but I can share what you will get with me. You get someone with `[Top Consistency Proof]`, hands-on experience handling `[Messy / Real-World Data Challenge]`, and a habit of `[Automation / Clear Communication Skill]`. Plus, I take feedback calmly and ramp up quickly."',
    example:
      'Never criticize other candidates—stay humble, then deliver your strongest combination of proof + coachability.',
    strategyHeading: 'Humble Differentiation Template',
    cues: [
      '**Respect Peers:** Opens cleanly (*"I cannot speak for others, but..."*).',
      '**3-Point Edge:** Consistency + messy real data + automation/communication habit.'
    ],
    proofPills: ['No Arrogance', 'Proof-Backed Edge', 'Coachable']
  },
  {
    hrNum: 24,
    tier: 'Tier 2 — Role Fit & Logistics',
    title: 'What makes you different from other candidates?',
    spoken:
      '"Two simple things set me apart at this stage. First, I don\'t stop at basic charts—I automate repetitive cleanup too, like building `[Automation Example, e.g., one-click macro / summary script]` that saves recurring manual hours. Second, working with `[Messy Dataset / Live Deadline]` taught me how to stay accurate when files are incomplete, not just on clean sample CSVs."',
    example:
      'Pick 2 crisp differentiators any manager values immediately: Speed via Automation + Calm with Messy Real Data.',
    strategyHeading: '2-Pillar Edge Template',
    cues: [
      '**Pillar 1 (Efficiency):** Show you save recurring hours rather than repeating manual clicks.',
      '**Pillar 2 (Reality):** Real datasets break cleanly—prove you handle dirty real data.'
    ],
    proofPills: ['Automation Mindset', 'Dirty Data Experience', '2 Clear Points']
  },
  {
    hrNum: 25,
    tier: 'Tier 2 — Role Fit & Logistics',
    title: 'Why should we consider you for a Data Analyst role?',
    spoken:
      '"I bring three things a team can rely on from week one. First, solid hands-on fundamentals across `[SQL, Excel, BI, Python]` backed by `[Certifications / Training]`. Second, real care for data accuracy—like `[Validation Habit, e.g., checking row counts]` and keeping visuals uncluttered for executives. Third, `[Grade / Project Consistency]` proves I show up steady every day and own results."',
    example:
      'Think Skills + Validation Discipline + Steady Work Ethic—keep this punchy (~25 seconds).',
    strategyHeading: 'Skills + Rigor + Grit Template',
    cues: [
      '**Tools:** Core stack ready cleanly.',
      '**Accuracy:** Mention one quality habit (row counts, null checks, clean design).',
      '**Grit:** Show consistency over time.'
    ],
    proofPills: ['Under 30s', 'Validation Rigor', 'Dependability']
  },
  {
    hrNum: 26,
    tier: 'Tier 2 — Role Fit & Logistics',
    title: 'What is your biggest achievement?',
    spoken:
      '"Something I am genuinely proud of is `[Major Milestone, e.g., keeping top academic rank / shipping X project]` while also building real work outside class. Specifically, on `[Project Name]`, `[Measurable Praise or Impact Received]`. Balancing both alongside `[Other Responsibility]` taught me how to deliver consistently without letting quality drop."',
    example:
      'Combining academic discipline + a practical build with third-party praise makes the answer twice as credible.',
    strategyHeading: 'Dual-Proof Achievement Template',
    cues: [
      '**Anchor Metric:** Cite concrete rank, scale, or measurable result.',
      '**Outside Validation:** Mention positive feedback from a manager, client, or department head.'
    ],
    proofPills: ['Concrete Milestone', 'External Praise', 'Consistent Effort']
  },
  {
    hrNum: 27,
    tier: 'Tier 2 — Role Fit & Logistics',
    title: 'Describe your educational background.',
    spoken:
      '"I completed my `[Degree Name]` with `[CGPA / Percentage]` `[Optional Rank Highlight]`. Alongside my coursework, I earned `[Relevant Certifications]` to build practical analytics foundations, worked on `[Real Dataset / Internship]` to test my skills in live scenarios, and currently practice `[Core Stack]` hands-on so I am ready to contribute quickly."',
    example:
      'Skip school grades unless asked; go straight from highest degree -> practical certs -> applied project readiness.',
    strategyHeading: 'Education-to-Readiness Bridge',
    cues: [
      '**Stay Concise:** Highest degree + grade/rank in 1 sentence.',
      '**Bridge Immediately:** Connect degree directly to hands-on analytics readiness.'
    ],
    proofPills: ['No Rambling', 'Certs + Practice', 'Job-Ready Ending']
  },
  {
    hrNum: 28,
    tier: 'Tier 2 — Role Fit & Logistics',
    title: 'Are you a quick learner?',
    spoken:
      '"Yes—because I don\'t wait until I feel 100% ready, I learn straight by building. For example, when `[Project Name]` needed `[Unfamiliar Tool / Feature]` I had never used before, I learned the core mechanics fast, tested as I built, and got it running cleanly. Even on `[Urgent Deadline Story]`, picking up new templates fast showed how quickly I adapt when the team needs output."',
    example:
      'Replace empty adjectives ("I am very fast!") with one real story of adopting an unfamiliar tool on a project.',
    strategyHeading: 'Proof-Over-Adjectives Template',
    cues: [
      '**Avoid Boasting:** Prove speed using an unfamiliar tech you actually shipped with.',
      '**Show Method:** Learn core -> apply -> test -> ship.'
    ],
    proofPills: ['Build to Learn', 'Concrete Tool Story', 'Urgent Adaptability']
  },
  {
    hrNum: 29,
    tier: 'Tier 2 — Role Fit & Logistics',
    title: 'How do you handle failure?',
    spoken:
      '"I never hide behind excuses—if something misses the mark, I trace what broke and change how I work next time. For example, on `[Project]` with `[Scale]`, `[Specific Mistake or Miss Happened]`. Instead of brushing it off, I flagged it immediately, fixed the root cause `[Specific Fix]`, and made `[New Check / Habit]` a permanent rule on every report."',
    example:
      'Pick a different story here from Q16 ("Criticism") if both questions get asked in the same interview.',
    strategyHeading: 'Root-Cause Fix Template',
    cues: [
      '**Accountability:** Zero finger-pointing or luck excuses.',
      '**Systemic Change:** Prove the mistake permanently upgraded your process.'
    ],
    proofPills: ['Root Cause', 'No Blame', 'Permanent Rule Added']
  },
  {
    hrNum: 30,
    tier: 'Tier 2 — Role Fit & Logistics',
    title: 'What are your career goals?',
    spoken:
      '"In my first year or two, my main goal is simple: really understand `[Company Name]`\'s business data, automate slow manual spreadsheets so our team saves hours, and become someone managers trust blindly for clean numbers. Over three to five years, I want to grow into a senior analyst working closely with `[BI / AI / ML Workflows]`—helping build smarter systems and mentoring newer joiners."',
    example:
      'Align both short-term execution (1–2 yrs) and senior trajectory (3–5 yrs) cleanly inside the target company.',
    strategyHeading: 'Short + Long Goal Alignment',
    cues: [
      '**Short Term:** Reliability, domain depth, automating manual friction.',
      '**Long Term:** Senior impact & mentoring—keep it realistic and loyal.'
    ],
    proofPills: ['1–2yr Reliability', '3–5yr Senior Scope', 'Company Alignment']
  },
  {
    hrNum: 31,
    tier: 'Tier 2 — Role Fit & Logistics',
    title: 'Are you comfortable working in a team?',
    spoken:
      '"Very comfortable—honestly, most good analytics falls flat if you sit in a corner alone. On `[Team Project]`, I worked closely with `[Teammates / Stakeholders]` on `[Deliverable]` and took direct feedback to improve usability. And when `[Debugging / Tight Deadline Moment]` came up, working calmly together helped us solve it quickly without finger-pointing."',
    example:
      'Show you collaborate well BOTH on routine builds (UX/specs) AND during troubleshooting under pressure.',
    strategyHeading: 'Cross-Functional Team Template',
    cues: [
      '**Collaboration Loop:** Requirements -> Build -> Feedback -> Fix together.',
      '**Zero Blame:** Highlight calm collective debugging.'
    ],
    proofPills: ['No Silo Work', 'Calm Debugging', 'Stakeholder Feedback']
  },
  {
    hrNum: 32,
    tier: 'Tier 2 — Role Fit & Logistics',
    title: 'Are you comfortable working with deadlines?',
    spoken:
      '"Yes—a real deadline keeps me sharp and stops me from over-polishing small details. My rule is simple: clean and double-check the numbers first, then plug into ready templates so formatting doesn\'t eat my time. When `[Specific Tight-Deadline Case]` left us with just `[Hours / Days]`, sticking to accuracy first helped me ship cleanly on schedule."',
    example:
      'Emphasize HOW you hit deadlines cleanly (validate first + reusable templates), not just saying "Yes, I work fast."',
    strategyHeading: 'Deadline System Template',
    cues: [
      '**Rule:** Validate data first -> format with templates last.',
      '**1 Proof:** Cite one tight turnaround you hit cleanly.'
    ],
    proofPills: ['Numbers First', 'Reusable Templates', 'Proven Turnaround']
  },
  {
    hrNum: 33,
    tier: 'Tier 2 — Role Fit & Logistics',
    title: 'What motivates you?',
    spoken:
      '"Two things keep me genuinely energized. First, solving puzzles inside messy raw files—like organizing `[Scattered Issues / Data]` so a team sees top priorities immediately. Second, killing repetitive manual effort—like building `[1-Click Automation / Macro]` so nobody loses hours cleaning the same sheet by hand again. Seeing my report actually make someone\'s job easier feels rewarding."',
    example:
      'Connect internal curiosity (data detective work) with external usefulness (saving teammates real hours).',
    strategyHeading: 'Curiosity + Usefulness Template',
    cues: [
      '**Intrinsic Drive:** Solving tricky patterns in raw data.',
      '**Impact Drive:** Saving people hours and helping teams decide faster.'
    ],
    proofPills: ['Data Detective', 'Save Team Hours', 'Tangible Impact']
  },
  {
    hrNum: 34,
    tier: 'Tier 2 — Role Fit & Logistics',
    title: 'What is your ideal working environment?',
    spoken:
      '"Honestly, I do my best work in a team where people speak plainly, numbers guide decisions, and feedback flows without ego. For example, when `[Manager / Mentor]` suggested `[Simplification / Design Alignment]` on a past project, that open back-and-forth immediately raised the quality of the report—and that kind of honest, practical culture is where I thrive."',
    example:
      'Describe a healthy feedback-friendly culture grounded in one quick example—avoid rigid demands.',
    strategyHeading: 'Egoless Culture Fit Template',
    cues: [
      '**Core Traits:** Plain communication, data-informed decisions, constructive feedback.',
      '**Ground It:** Share a brief 1-line feedback moment that made work better.'
    ],
    proofPills: ['Open Feedback', 'Data-Guided', 'Zero Ego']
  },
  {
    hrNum: 35,
    tier: 'Tier 2 — Role Fit & Logistics',
    title: 'How do you prioritize important tasks?',
    spoken:
      '"I keep it straightforward: first I check which request blocks a manager\'s decision today versus what can wait till tomorrow, and get verified numbers finished before polishing layout. I use `[Templates / Smart Summary Tools]` to clear routine prep faster, and if two urgent requests hit the same hour, I message my manager right away so we confirm order cleanly."',
    example:
      'Decision impact + deadline + proactive confirmation with manager hits every HR prioritization rubric cleanly.',
    strategyHeading: 'Decision-Impact Priority Template',
    cues: [
      '**Filter:** Today\'s decision blocker vs tomorrow\'s nice-to-have.',
      '**Escalate Ties:** Ask manager order early rather than guessing silently.'
    ],
    proofPills: ['Decision Blocker First', 'Speed Tools', 'Proactive Check-In']
  },
  {
    hrNum: 36,
    tier: 'Tier 2 — Role Fit & Logistics',
    title: 'What do you expect from your manager?',
    spoken:
      '"Just three straightforward things: clear priorities on what matters most first, honest constructive feedback—even direct notes on simplifying messy charts—so I grow quickly, and an open ear when I share what the data shows. In return, you get someone dependable who checks row counts carefully and never surprises you with a missed deadline."',
    example:
      'Keep expectations light (clarity + feedback + openness) and flip cleanly back to your own reliability.',
    strategyHeading: 'Expectations + Reciprocity Template',
    cues: [
      '**Keep Reasonable:** Clarity + honest feedback + calm data discussion.',
      '**Flip Back:** Always end by promising reliability and clean verification from your side.'
    ],
    proofPills: ['Clarity & Feedback', 'No Micromanagement', 'Reciprocal Ownership']
  },
  {
    hrNum: 37,
    tier: 'Tier 2 — Role Fit & Logistics',
    title: 'Are you willing to relocate?',
    spoken:
      '"Yes, I am open to relocating for the right Data Analyst opportunity. At this early stage in my career, joining a strong team where I can learn fast and add real value matters most—I am currently based in `[Your City / State]` and comfortable moving wherever the team needs me."',
    example:
      'State your honest true preference immediately (relocate anywhere vs strict city/hybrid/remote) so there are zero offer surprises.',
    strategyHeading: 'Logistics Clarity Template',
    cues: [
      '**Stay Honest:** Only say yes to relocation if you genuinely mean it.',
      '**Keep Focus on Fit:** Frame flexibility around learning and team value.'
    ],
    proofPills: ['Clear Yes/No', 'Current Base Stated', 'No Offer Surprises']
  },
  {
    hrNum: 38,
    tier: 'Tier 2 — Role Fit & Logistics',
    title: 'Are you comfortable working night shifts?',
    spoken:
      '"Yes—if the role supports `[US / UK / Global]` stakeholders or rotating coverage, I am happy to adjust my schedule cleanly for the team. Just so I plan ahead well, could you share what the regular working hours look like for this position?"',
    example:
      'Only commit to night/US shifts if you can sustain them comfortably for 12+ months.',
    strategyHeading: 'Flexible + Clarifying Template',
    cues: [
      '**Clear Answer First:** Give an upfront yes/no before asking hours.',
      '**Clarify Smoothly:** Politely ask exact team hours at the end.'
    ],
    proofPills: ['Direct Stance', 'Schedule Question', 'Sustainability Check']
  },
  {
    hrNum: 39,
    tier: 'Tier 2 — Role Fit & Logistics',
    title: 'Are you willing to sign a service agreement if required?',
    spoken:
      '"I am looking for a team where I can stay, learn deeply, and build real long-term value anyway—so signing a reasonable service agreement works for me, as long as I can review the exact duration, expectations, and notice terms clearly beforehand."',
    example:
      'Shows maturity and long-term commitment while signaling you read contract details responsibly.',
    strategyHeading: 'Committed + Careful Review Template',
    cues: [
      '**Signal Loyalty:** Show you intend to stay long term regardless.',
      '**Protect Yourself:** Always ask cleanly to read terms & exit clauses before signing.'
    ],
    proofPills: ['Long-Term Mindset', 'Mature Contract Check', 'Polite & Calm']
  },
  {
    hrNum: 40,
    tier: 'Tier 2 — Role Fit & Logistics',
    title: 'What is your notice period?',
    spoken:
      '"`[Select One: I am a recent graduate / currently not on notice, and my schedule is completely flexible—so I am available to join immediately after your onboarding steps. OR: My official notice period is X days, negotiable down to Y days cleanly]`."',
    example:
      'Give exact calendar clarity (immediate vs X days / exact date available) with zero ambiguity.',
    strategyHeading: 'Exact Availability Template',
    cues: [
      '**Exact Timing:** State immediate or exact day count clearly.',
      '**Confirm Clean Exit:** Mention smooth handover or flexible training end if applicable.'
    ],
    proofPills: ['Zero Ambiguity', 'Exact Start Window', 'Onboarding Ready']
  }
];

export function buildPublicHrTemplatesTopic() {
  const questions = TEMPLATES.map((t) => ({
    num: 390 + t.hrNum,
    hrNum: t.hrNum,
    isTemplate: true,
    topicId: '11',
    topicShort: 'HR Templates',
    topicFull: 'HR Round Templates (Free Practice)',
    tier: t.tier,
    subtopic: `Template #${t.hrNum}`,
    title: t.title,
    spoken: t.spoken,
    example: t.example,
    slideType: 'hr',
    hrMeta: {
      strategyHeading: t.strategyHeading,
      cues: t.cues,
      proofPills: t.proofPills
    }
  }));

  return {
    topic: {
      id: '11',
      shortTitle: 'HR Templates',
      fullTitle: 'HR Round Templates (Free Practice)',
      seal: '型',
      accent: '#4F775A',
      count: questions.length,
      firstNum: questions[0].num,
      lastNum: questions[questions.length - 1].num
    },
    questions
  };
}
