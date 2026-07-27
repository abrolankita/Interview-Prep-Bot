/**
 * generator.js
 * Question bank + contextual question selection engine.
 * Questions are organized by category and profile type.
 * Each question has: id, text, options[4], correctIndex, explanation, category, difficulty, tags[]
 */

const Generator = (() => {

  // ─────────────────────────────────────────────
  // QUESTION BANK
  // ─────────────────────────────────────────────
  const QUESTION_BANK = [];

  // wrongExplanations: array of 4 strings, one per option (index matching options[])
  // For the correct option index, the entry is ignored (use '' or null).
  function q(id, text, options, correctIndex, explanation, wrongExplanations, category, difficulty, tags) {
    QUESTION_BANK.push({ id, text, options, correctIndex, explanation, wrongExplanations, category, difficulty, tags });
  }

  // ── LEADERSHIP & VISION ──────────────────────
  q('lv1',
    'A key product initiative is failing mid-execution. As a leader, what is your FIRST priority?',
    ['Blame the team and escalate to the board','Diagnose the root cause before making any changes','Immediately pivot to a completely different strategy','Cancel the initiative to cut losses'],
    1,
    'Effective leaders diagnose before acting. Jumping to blame, pivot, or cancellation without understanding root cause almost always compounds the problem. Stabilizing the situation requires accurate diagnosis first.',
    ['Blaming creates defensiveness and destroys psychological safety — it does not fix anything and damages team morale irreparably.',null,'Pivoting without diagnosis means you may abandon a fixable strategy and repeat the same mistakes in the new direction.','Cancellation cuts learning and sunk cost but destroys team morale and stakeholder trust without giving the initiative a fair chance.'],
    'Leadership & Vision','Hard',['leadership','execution','problem-solving']);

  q('lv2',
    'How do you best communicate a long-term company vision to skeptical stakeholders?',
    ['Send a detailed 50-page strategy document','Tie the vision to concrete near-term outcomes they care about','Insist the vision is correct and push past objections','Only share the vision with people who already agree'],
    1,
    'Skeptical stakeholders respond to tangible outcomes, not abstract narratives. Connecting the long-term vision to metrics and milestones they already care about builds credibility and buy-in progressively.',
    ['A 50-page document overwhelms skeptics rather than converting them — dense documents are rarely read and do not address emotional resistance.',null,'Insisting and pushing past objections signals that you do not value the stakeholder\'s input, entrenching their skepticism further.','Only sharing with believers is an echo chamber — skeptics hold influence and their concerns often surface real risks worth addressing.'],
    'Leadership & Vision','Medium',['leadership','communication','stakeholders']);

  q('lv3',
    'Which leadership style is MOST effective when onboarding a team of highly experienced engineers?',
    ['Micromanagement to ensure standards are met','Delegative / laissez-faire with clear outcome ownership','Authoritative with strict top-down direction','Avoiding feedback to respect their seniority'],
    1,
    'Experienced engineers are self-directed. Delegating with clear outcome ownership respects their expertise while maintaining accountability. Micromanagement signals distrust and drives attrition.',
    ['Micromanagement signals distrust and removes autonomy — the primary driver of engagement for experienced engineers — causing rapid attrition.',null,'Strict top-down direction stifles the creative problem-solving that senior engineers are hired for and ignores their domain expertise.','Avoiding feedback deprives engineers of growth signals and leaves misalignments unaddressed — feedback is a gift at any level.'],
    'Leadership & Vision','Medium',['leadership','team','management']);

  q('lv4',
    'Your company is considering entering a new market. What framework would you use to evaluate the opportunity?',
    ['Go with your gut feeling about the market','Use TAM/SAM/SOM analysis combined with competitive landscape assessment','Copy what competitors are doing','Launch immediately without analysis to move fast'],
    1,
    'TAM (Total Addressable Market), SAM (Serviceable Addressable Market), and SOM (Serviceable Obtainable Market) provide a structured lens for sizing the opportunity. Pairing this with a competitive landscape assessment surfaces defensibility risks early.',
    ['Gut feel is a cognitive bias — without data it conflates pattern recognition with wishful thinking, especially in unfamiliar markets.',null,'Copying competitors means you are always behind, and you inherit their mistakes and assumptions without understanding whether they actually work.','Launching without analysis wastes engineering resources and burns stakeholder trust if the market turns out to be the wrong one.'],
    'Business Strategy','Hard',['strategy','market','business']);

  q('lv5',
    'What is the primary purpose of an OKR (Objectives and Key Results) framework?',
    ['To replace performance reviews entirely','To align teams around measurable outcomes tied to company goals','To track daily tasks and time allocation','To set compensation targets for employees'],
    1,
    'OKRs connect individual and team work to company-level priorities through measurable Key Results. They are about alignment and focus, not task tracking or compensation.',
    ['OKRs are a goal-setting and alignment tool — they are separate from performance management, though they may inform it.',null,'OKRs operate at the outcome level (what you achieve) not the activity level (what you do each day) — task tracking belongs in a project management tool.','Linking OKRs directly to compensation is explicitly discouraged by most practitioners (including John Doerr) as it incentivises sandbagging and discourages ambitious goals.'],
    'Business Strategy','Easy',['okr','strategy','goals']);

  // ── TEAM & CULTURE ───────────────────────────
  q('tc1',
    'Two senior engineers on your team have a persistent conflict that is slowing delivery. What do you do?',
    ['Ignore it and hope they work it out','Have a joint meeting without preparation','Meet with each individually first to understand their perspectives, then facilitate a structured resolution','Immediately reassign one to another team'],
    2,
    'Meeting individually first lets each person feel heard and gives you an objective view before a joint conversation. Jumping straight to a group confrontation without preparation often escalates tension.',
    ['Ignoring persistent conflict normalises dysfunction — unresolved interpersonal issues compound over time and spread to the broader team.','A joint meeting without prior context puts both engineers on the defensive immediately, often escalating rather than resolving the conflict.',null,'Reassignment avoids the root issue and sends a message that conflict leads to career disruption rather than resolution — it also loses the knowledge held by the reassigned person.'],
    'Team & Culture','Hard',['conflict','teamwork','management']);

  q('tc2',
    'Which of the following BEST describes psychological safety in a team?',
    ['Team members never disagree with each other','Team members feel safe to take risks and voice concerns without fear of punishment','The manager shields the team from all external pressure','Everyone on the team is friends outside of work'],
    1,
    'Amy Edmondson\'s research defines psychological safety as a belief that the team environment is safe for interpersonal risk-taking. It enables candid feedback, innovation, and faster error correction.',
    ['No disagreement is a sign of groupthink, not safety — psychological safety actually increases healthy disagreement because people feel safe to speak up.',null,'Shielding the team from pressure is a management style choice, not psychological safety — over-protection can even infantilise team members.','Social friendships are irrelevant — psychological safety is a professional norm about the work environment, not personal relationships.'],
    'Team & Culture','Medium',['culture','teamwork','safety']);

  q('tc3',
    'What is the MOST effective way to retain top engineering talent?',
    ['Offer the highest salaries in the market','Provide challenging work, growth opportunities, and autonomy','Give unlimited vacation','Buy expensive office equipment'],
    1,
    'Studies consistently show that engineers value impact, growth, and autonomy above compensation alone. Compensation matters for attraction; meaningful work and growth drive retention.',
    ['High salaries attract talent but do not retain it — engineers leave well-paying jobs constantly for more meaningful or challenging opportunities.',null,'Unlimited vacation sounds appealing but research shows it is often used less than fixed vacation due to social norms — it does not address core engagement drivers.','Physical perks are hygiene factors — they prevent dissatisfaction but do not create the intrinsic motivation that retains high performers.'],
    'Team & Culture','Easy',['retention','culture','leadership']);

  // ── SYSTEM DESIGN ────────────────────────────
  q('sd1',
    'You need to design a URL shortener (like bit.ly) serving 100M requests/day. What is the primary scalability concern?',
    ['Database schema design','Read-heavy traffic requiring low-latency caching','Write throughput for new URLs','Frontend rendering performance'],
    1,
    'URL shorteners have ~10:1 read-to-write ratios. The dominant concern is serving redirects at low latency. A CDN + in-memory cache (Redis) for hot URLs handles the majority of traffic before hitting the database.',
    ['Schema design matters but is a one-time concern — the ongoing runtime challenge at scale is read throughput, not schema correctness.',null,'Write throughput is minor because new URLs are created infrequently compared to the billions of redirects they receive.','Frontend is irrelevant for a URL shortener — the entire value is a fast HTTP redirect, which is server-side logic.'],
    'System Design','Hard',['system-design','scalability','caching']);

  q('sd2',
    'What is the main trade-off described by the CAP theorem?',
    ['Consistency vs. Availability vs. Partition Tolerance — you can only guarantee two','Speed vs. Storage vs. Security','CPU vs. Memory vs. Disk','Latency vs. Throughput vs. Cost'],
    0,
    'CAP theorem (Brewer, 2000) states a distributed system can only provide two of: Consistency, Availability, and Partition Tolerance simultaneously. In practice, network partitions are unavoidable, so systems must choose between CP (e.g. HBase) or AP (e.g. Cassandra).',
    [null,'Speed, Storage, and Security are real engineering concerns but are not what CAP theorem describes — this conflates unrelated concepts.','CPU, Memory, and Disk describe hardware resource trade-offs, not distributed system consistency guarantees.','Latency and Throughput are performance metrics, and Cost is operational — none are part of CAP theorem.'],
    'System Design','Hard',['system-design','cap-theorem','distributed']);

  q('sd3',
    'When designing a microservices architecture, which communication pattern is BEST for decoupling services?',
    ['Direct synchronous REST calls between all services','Asynchronous event-driven messaging via a message broker','Shared database accessed by all services','Remote Procedure Calls (gRPC) for everything'],
    1,
    'Asynchronous event-driven messaging (e.g. Kafka, RabbitMQ) decouples producers from consumers, improving fault isolation and scalability. Shared databases and direct REST chains create tight coupling and cascading failure risks.',
    ['Synchronous REST chains create temporal coupling — if any downstream service is slow or down, the entire chain fails or degrades.',null,'A shared database is the tightest possible coupling — schema changes in one service break all others, eliminating the independence microservices are designed to provide.','gRPC is a high-performance RPC protocol but still synchronous — it does not decouple services from availability dependencies.'],
    'System Design','Hard',['system-design','microservices','messaging']);

  q('sd4',
    'What does horizontal scaling mean?',
    ['Upgrading a single server to have more CPU and RAM','Adding more servers to distribute load','Optimizing database queries','Reducing the size of the codebase'],
    1,
    'Horizontal scaling (scaling out) adds more machines to a pool, distributing load across them. Vertical scaling (scaling up) upgrades a single machine. Horizontal scaling is generally preferred for internet-scale services due to commodity hardware costs and fault tolerance.',
    ['Upgrading a single server is vertical scaling (scaling up), not horizontal — it hits physical hardware limits quickly and creates a single point of failure.',null,'Query optimisation improves efficiency but does not scale capacity — it is performance tuning, not scaling.','Reducing codebase size is a developer productivity concern unrelated to infrastructure scaling.'],
    'System Design','Easy',['system-design','scalability','infrastructure']);

  q('sd5',
    'You are designing a real-time chat application. Which database type is MOST appropriate for storing message history?',
    ['A document store like MongoDB or a time-series optimised Cassandra table','A spreadsheet','A purely in-memory cache with no persistence','A traditional relational table with no indexing strategy'],
    0,
    'Chat messages are append-heavy, time-ordered, and queried by conversation ID + timestamp. Cassandra\'s partition-key model or MongoDB\'s document store both handle this well. Pure in-memory caches lose data on restart; unindexed relational tables degrade at scale.',
    [null,'A spreadsheet cannot handle concurrent writes, lacks query capabilities, has no scalability path, and would corrupt under real-time multi-user load.','In-memory caches (Redis) are excellent for active sessions but lose all data on restart — not acceptable for message history that must persist.','An unindexed relational table performs full table scans for every message query — at millions of messages this degrades to unusable latency.'],
    'System Design','Medium',['system-design','database','real-time']);

  // ── ALGORITHMS & DSA ─────────────────────────
  q('ds1',
    'What is the time complexity of searching for an element in a balanced Binary Search Tree (BST)?',
    ['O(1)','O(log n)','O(n)','O(n log n)'],
    1,
    'In a balanced BST, each comparison eliminates half the remaining nodes, giving O(log n) search time. An unbalanced BST degrades to O(n) in the worst case, which is why self-balancing trees (AVL, Red-Black) are preferred.',
    ['O(1) is hash table lookup time — BSTs require traversal from root to node, which always takes more than constant time.',null,'O(n) is the worst case for an unbalanced BST (degenerates to a linked list) — a balanced BST specifically avoids this.','O(n log n) is the complexity of comparison-based sorting algorithms — not single-element search.'],
    'Algorithms & DSA','Medium',['algorithms','data-structures','bst','complexity']);

  q('ds2',
    'Which sorting algorithm has the best average-case time complexity?',
    ['Bubble Sort — O(n²)','Merge Sort — O(n log n)','Insertion Sort — O(n²)','Selection Sort — O(n²)'],
    1,
    'Merge Sort guarantees O(n log n) in all cases (best, average, worst). QuickSort averages O(n log n) but degrades to O(n²) in worst case without good pivot selection. For stable, consistent performance, Merge Sort or Timsort (used in Python/Java) is preferred.',
    ['Bubble Sort compares adjacent pairs and swaps repeatedly — O(n²) makes it impractical for any large dataset.',null,'Insertion Sort is efficient for nearly-sorted small arrays but O(n²) average makes it unsuitable for general sorting at scale.','Selection Sort always performs O(n²) comparisons regardless of input — it never adapts to existing order.'],
    'Algorithms & DSA','Medium',['algorithms','sorting','complexity']);

  q('ds3',
    'What data structure would you use to implement an LRU (Least Recently Used) cache efficiently?',
    ['Array only','Hash Map + Doubly Linked List','Binary Search Tree','Stack'],
    1,
    'LRU cache requires O(1) get and O(1) put. A HashMap gives O(1) key lookup, and a Doubly Linked List maintains access order with O(1) insertion/deletion at both ends. This combination is the canonical LRU implementation.',
    ['An array alone requires O(n) search for lookup and O(n) shifting for eviction — neither operation meets the O(1) requirement.',null,'A BST gives O(log n) operations and does not naturally maintain access-time ordering without additional bookkeeping.','A stack is LIFO (Last In First Out) — LRU requires evicting the least recently accessed item, which is the opposite ordering of a stack.'],
    'Algorithms & DSA','Hard',['algorithms','data-structures','lru','cache']);

  q('ds4',
    'What is the space complexity of a recursive Depth-First Search (DFS) on a graph with V vertices and E edges?',
    ['O(1)','O(V) — due to the call stack','O(E)','O(V * E)'],
    1,
    'Recursive DFS uses the call stack, which can grow as deep as the number of vertices V in the worst case (a linear chain graph). This is why iterative DFS with an explicit stack is preferred for very deep graphs to avoid stack overflow.',
    ['O(1) space would require no auxiliary memory — DFS inherently needs to track visited nodes and the current path, making O(1) impossible.',null,'O(E) would mean space proportional to edges — DFS only tracks the current path (vertices), not all edges simultaneously.','O(V * E) is much larger than needed — DFS space is bounded by the depth of the recursion (O(V)), not the product of vertices and edges.'],
    'Algorithms & DSA','Hard',['algorithms','graphs','dfs','complexity']);

  q('ds5',
    'You have an unsorted array. What is the most efficient way to find if a specific value exists?',
    ['Linear scan — O(n)','Sort then Binary Search — O(n log n)','Build a HashSet then check — O(n) build, O(1) lookup','Always use a BST'],
    2,
    'For a one-off lookup, a linear scan is O(n). If you need repeated lookups, building a HashSet is O(n) once and then O(1) per lookup — the best amortised approach. Sorting first is O(n log n), which is worse unless the sorted order is needed for other reasons.',
    ['A linear scan is correct but suboptimal for repeated lookups — O(n) per query does not scale when you need to check many values.','Sorting first costs O(n log n) which is worse than a HashSet for lookup purposes — only worthwhile if the sorted array is needed for other operations.',null,'A BST requires O(n log n) to build and O(log n) per query — a HashSet is faster to build and has O(1) lookup, making it the superior choice here.'],
    'Algorithms & DSA','Medium',['algorithms','arrays','hashing']);

  // ── TECHNICAL SKILLS ─────────────────────────
  q('ts1',
    'What is the difference between == and === in JavaScript?',
    ['They are identical','== checks value and type; === checks value only','== does type coercion; === checks both value and strict type','=== is faster but less accurate'],
    2,
    '== (loose equality) performs type coercion before comparison (e.g., 0 == false is true). === (strict equality) requires both value AND type to match (0 === false is false). Always prefer === to avoid unexpected coercion bugs.',
    ['They are not identical — == performs type coercion which produces surprising results like null == undefined being true.','This is the reverse — == coerces types, === enforces strict type matching.',null,'=== is not about accuracy vs speed — it is about type strictness. Both operators are equally fast in practice.'],
    'Technical Skills','Easy',['javascript','fundamentals']);

  q('ts2',
    'In Python, what is the difference between a list and a tuple?',
    ['Lists are faster; tuples are slower','Tuples are mutable; lists are immutable','Lists are mutable; tuples are immutable and hashable','They are identical in behaviour'],
    2,
    'Lists are mutable (can be modified after creation). Tuples are immutable and hashable — making them usable as dictionary keys or set elements. Tuples are also slightly faster for iteration due to their fixed size.',
    ['Speed difference is minor and reversed — tuples are slightly faster due to immutability optimisations, not lists.','This is backwards — tuples are immutable, lists are mutable. Confusing these is a common misconception.',null,'They differ fundamentally in mutability, hashability, and use cases — treating them as identical leads to bugs.'],
    'Technical Skills','Easy',['python','fundamentals']);

  q('ts3',
    'What does SOLID stand for in object-oriented design?',
    ['Single, Open, Liskov, Interface, Dependency','Speed, Optimisation, Latency, Integration, Deployment','Separation, Object, Linking, Inheritance, Design','Scalable, Optimised, Layered, Interface, Dynamic'],
    0,
    'SOLID: Single Responsibility, Open/Closed, Liskov Substitution, Interface Segregation, Dependency Inversion. These five principles guide writing maintainable, extensible OO code. Introduced by Robert C. Martin.',
    [null,'These are performance engineering terms, not OOP design principles — conflating them suggests unfamiliarity with software design fundamentals.','Separation, Object, Linking, Inheritance, Design describes some OOP concepts but is not an established acronym and misrepresents SOLID.','Scalable, Optimised, Layered, Interface, Dynamic describes architecture qualities, not the SOLID OOP principles.'],
    'Technical Skills','Medium',['oop','design-principles','solid']);

  q('ts4',
    'What is the purpose of an index in a relational database?',
    ['To store backup copies of data','To enforce foreign key constraints','To speed up data retrieval by creating a separate lookup structure','To encrypt sensitive columns'],
    2,
    'An index creates a separate data structure (typically a B-tree) that maps column values to row locations, enabling the database to find rows without a full table scan. The trade-off is slower writes and additional storage.',
    ['Backups are handled by replication and backup systems — an index has no role in data durability or recovery.','Foreign key constraints are enforced by the database\'s constraint system — while indexes often support FK lookups, enforcing the constraint is a separate concern.',null,'Encryption is handled by column-level encryption features or transparent data encryption — indexes do not encrypt data.'],
    'Technical Skills','Easy',['sql','database','performance']);

  q('ts5',
    'What is the key difference between REST and GraphQL APIs?',
    ['REST is faster; GraphQL is slower','GraphQL lets clients request exactly the data they need; REST returns fixed server-defined shapes','REST supports authentication; GraphQL does not','They are identical in capability'],
    1,
    'REST endpoints return fixed data shapes defined by the server, often causing over-fetching or under-fetching. GraphQL lets clients specify exactly which fields they need in a single request, reducing payload size and round trips. REST is simpler and better for caching; GraphQL shines for complex, nested data requirements.',
    ['Performance depends on implementation, not the protocol — GraphQL can be faster when it eliminates multiple REST round trips.', null,'Both REST and GraphQL fully support authentication via tokens, headers, and other standard mechanisms.','They differ significantly in query flexibility, over-fetching behaviour, schema enforcement, and tooling ecosystems.'],
    'Technical Skills','Medium',['api','rest','graphql','web']);

  // ── BEHAVIORAL ───────────────────────────────
  q('bh1',
    'Using the STAR method, which element comes LAST when answering a behavioral question?',
    ['Situation','Task','Action','Result'],
    3,
    'STAR = Situation, Task, Action, Result. The Result is the final element — where you quantify the impact of your actions. Interviewers listen hardest for the Result because it demonstrates the real-world value you delivered.',
    ['Situation is the first element — it sets the context for the story.','Task is the second element — it describes your specific responsibility within the situation.','Action is the third element — it describes what you specifically did to address the task.',null],
    'Behavioral','Easy',['behavioral','interview','star']);

  q('bh2',
    'You disagree with your manager\'s technical decision. What is the BEST approach?',
    ['Ignore it and do what you think is right','Complain to your skip-level manager immediately','Raise your concern privately with data and proposed alternatives, then commit to the decision','Post about it on internal chat channels'],
    2,
    '"Disagree and commit" is a well-known leadership principle (popularised by Amazon). Raise concerns clearly with evidence and alternatives in private. If the decision stands, commit fully. This preserves trust, demonstrates maturity, and keeps the team aligned.',
    ['Ignoring the decision and acting unilaterally undermines team alignment and your manager\'s authority — it is insubordination regardless of whether you are technically correct.','Going to a skip-level before raising the issue directly with your manager violates the principle of direct communication and damages your relationship with your manager.',null,'Posting publicly on chat channels creates an adversarial dynamic, embarrasses your manager, and forces others to take sides — the worst possible outcome for team cohesion.'],
    'Behavioral','Medium',['behavioral','communication','conflict']);

  q('bh3',
    'Describe the ideal response when you make a mistake that impacts a production system.',
    ['Say nothing and quietly fix it','Blame the code reviewer','Immediately own it, communicate impact and timeline to stakeholders, fix it, and write a blameless postmortem','Wait until your manager notices'],
    2,
    'In engineering, mistakes happen. The gold standard response: own it fast, communicate clearly, fix it, and create a blameless postmortem to prevent recurrence. This demonstrates reliability, ownership, and a learning culture.',
    ['Quietly fixing it without communication leaves stakeholders blind to risk — they cannot make informed decisions about customer impact or rollback options.','Blaming others destroys psychological safety, is factually dishonest (you submitted the code), and will severely damage your professional reputation.',null,'Waiting for your manager to notice wastes the critical window for damage mitigation and signals you do not take ownership of your work.'],
    'Behavioral','Hard',['behavioral','ownership','incidents']);

  q('bh4',
    'What does "working backwards" as a product development approach mean?',
    ['Starting from the last feature and building towards the first','Starting from the desired customer outcome and working back to define the solution','Reviewing old code before writing new code','Launching first and gathering requirements later'],
    1,
    'Amazon popularised "working backwards" — starting with a press release or customer narrative about the end state, then defining what needs to be true to make it real. This keeps teams focused on customer value rather than technology for its own sake.',
    ['Starting from the last feature makes no logical sense as a development methodology — features do not have an intrinsic order.', null,'Reviewing old code first is a useful practice (reading before writing) but is unrelated to the "working backwards" product methodology.','Launching first is a "fail fast" or "lean startup" approach — it is a valid strategy but describes the opposite order from "working backwards."'],
    'Behavioral','Medium',['behavioral','product-thinking','strategy']);

  // ── PRODUCT STRATEGY ─────────────────────────
  q('ps1',
    'What is the difference between a product metric and a vanity metric?',
    ['Product metrics are hard to measure; vanity metrics are easy','Vanity metrics look good but don\'t correlate with business outcomes; product metrics drive decisions','Product metrics are only for B2C; vanity metrics are for B2B','They are the same thing'],
    1,
    'Vanity metrics (e.g., page views, registered users) look impressive but don\'t validate business health. Product metrics (e.g., DAU/MAU ratio, retention cohorts, revenue per user) directly correlate with sustainable growth and inform product decisions.',
    ['The distinction is not about measurement difficulty — both can be easy or hard to measure. The key difference is whether the metric informs decisions and correlates with outcomes.',null,'Both metric types apply to any business model — B2C or B2B. The vanity/product distinction is about actionability, not audience type.','They differ fundamentally — vanity metrics mislead teams into feeling progress when there is none; conflating them causes poor product decisions.'],
    'Product Strategy','Medium',['product','metrics','analytics']);

  q('ps2',
    'You have 10 feature requests and capacity for 2. Which prioritisation framework is MOST commonly used?',
    ['Random selection','RICE (Reach, Impact, Confidence, Effort) scoring','First-come, first-served','Highest engineering complexity first'],
    1,
    'RICE scoring gives each feature a numeric priority score: (Reach × Impact × Confidence) / Effort. This removes gut-feel bias and creates a defensible, data-driven backlog. Other popular frameworks include ICE, Kano model, and MoSCoW.',
    ['Random selection ignores business value entirely — it is not a framework, it is an abdication of product responsibility.', null,'First-come, first-served is a queue, not a prioritisation framework — it ignores impact, effort, and strategic alignment completely.','Highest complexity first increases risk and delays user value — complexity is a cost, not a measure of priority.'],
    'Product Strategy','Medium',['product','prioritization','rice']);

  q('ps3',
    'What is a North Star Metric?',
    ['The metric that looks best in board presentations','A single metric that best captures the core value delivered to customers and predicts long-term growth','The total revenue of the company','The number of features shipped per quarter'],
    1,
    'A North Star Metric (NSM) is the one metric that best reflects customer value AND correlates with long-term growth. Slack\'s NSM is messages sent; Airbnb\'s is nights booked. Teams align roadmaps and experiments around moving this metric.',
    ['A metric chosen for optics rather than substance leads teams to optimise for appearances — the opposite of what a North Star should do.', null,'Revenue is an outcome metric — it tells you what happened, not why. NSMs are often leading indicators that predict revenue, not revenue itself.','Feature count is a vanity metric that measures output, not outcomes. Shipping more features does not correlate with user value or retention.'],
    'Product Strategy','Hard',['product','metrics','north-star']);

  // ── SOFT SKILLS & COMMUNICATION ──────────────
  q('ss1',
    'What is the most effective way to give constructive feedback to a peer?',
    ['Send an email listing all their mistakes','Give feedback publicly to save time','Use the SBI model: Situation, Behaviour, Impact — focused on observable actions','Wait for performance review season'],
    2,
    'SBI (Situation-Behaviour-Impact) keeps feedback objective and non-personal. Describing observable behaviour (not personality) and its concrete impact makes feedback actionable and easier to receive. Public feedback rarely changes behaviour and often causes defensiveness.',
    ['An email listing mistakes is accusatory, lacks context, and removes the dialogue needed for understanding — it is likely to cause defensiveness, not growth.','Public feedback humiliates the recipient, creates social pressure, and permanently damages the relationship — positive public recognition works; negative feedback never should be public.',null,'Delaying feedback to review season means the moment for learning has long passed — timely feedback is far more effective for behaviour change.'],
    'Communication','Medium',['soft-skills','feedback','communication']);

  q('ss2',
    'In a cross-functional meeting, stakeholders are misaligned on priorities. What is the best immediate step?',
    ['Side with the most senior person in the room','Leave the meeting and follow up by email','Surface the misalignment explicitly, agree on the decision criteria, and facilitate a structured vote or escalation','Pretend agreement was reached'],
    2,
    'Naming the misalignment explicitly is the fastest path to resolution. Agreeing on decision criteria (cost, timeline, user impact) before debating options depoliticises the discussion and leads to durable alignment.',
    ['Defaulting to hierarchy avoids the real disagreement — if the senior person\'s priority is wrong, the problem persists and you have lost an opportunity to add value.','Leaving the meeting delays resolution, loses the shared context the meeting created, and email threads are poor environments for nuanced priority discussions.',null,'Pretending agreement was reached creates false alignment — people leave with different understandings and the conflict resurfaces at a more costly moment, typically at delivery time.'],
    'Communication','Hard',['communication','stakeholders','collaboration']);

  q('ss3',
    'Which of the following BEST demonstrates active listening?',
    ['Nodding continuously regardless of what is said','Interrupting with your own experience','Paraphrasing what you heard and asking clarifying questions','Checking your phone while someone speaks'],
    2,
    'Active listening involves full attention, paraphrasing to confirm understanding, and asking clarifying questions. It signals respect and reduces miscommunication. It is a key skill for engineers, managers, and any collaborative role.',
    ['Continuous nodding regardless of content is performative, not attentive — it signals you are going through the motions rather than genuinely processing what is said.','Interrupting redirects the conversation to your own agenda — it signals you are waiting to speak rather than listening to understand.', null,'Checking your phone is a clear signal of disinterest — it immediately undermines trust and the speaker\'s willingness to communicate openly.'],
    'Soft Skills','Easy',['soft-skills','communication','listening']);

  // ── EXECUTION & RESULTS ──────────────────────
  q('er1',
    'A project is 2 weeks behind schedule. What is your FIRST action?',
    ['Work 80-hour weeks to make up time','Immediately cut scope without consulting stakeholders','Conduct a quick root-cause analysis and communicate updated timeline to stakeholders','Blame the delays on external dependencies'],
    2,
    'The first step is diagnosis, not reaction. Understanding WHY the project is delayed determines the right intervention (scope, resources, dependencies). Stakeholders need updated timelines immediately — surprises at deadline are far more damaging than early transparency.',
    ['Crunch culture degrades quality, causes burnout, and accumulates technical debt — and 80-hour weeks rarely recover 2 weeks of delay at sustainable quality.','Cutting scope is a valid lever but must be done with stakeholder buy-in — unilateral scope cuts breach trust and may remove features the business considers non-negotiable.',null,'Blaming external dependencies may sometimes be accurate but is not actionable as a first step — you still own communicating the impact and your mitigation plan.'],
    'Execution & Results','Hard',['execution','project-management','communication']);

  q('er2',
    'What is the purpose of a sprint retrospective in Agile?',
    ['To plan the next sprint\'s features','To demonstrate completed work to stakeholders','To reflect on team process and identify concrete improvements for the next sprint','To assign blame for missed targets'],
    2,
    'A retrospective (commonly "retro") is a structured team reflection: What went well? What could improve? What do we commit to changing? Its value is in creating a safe space for honest process feedback and continuous improvement.',
    ['Sprint planning covers the next sprint\'s features — the retrospective focuses on how the team worked, not what it will build next.','Demonstrating completed work is the sprint review/demo, a separate ceremony with a different audience and purpose.', null,'Assigning blame violates the "blameless" principle that makes retrospectives effective — blame shuts down honest discussion and prevents learning.'],
    'Execution & Results','Easy',['agile','scrum','process']);

  q('er3',
    'You are asked to estimate a complex feature with many unknowns. What is the best approach?',
    ['Give a precise date to appear confident','Refuse to estimate until all details are known','Provide a range with explicit assumptions, unknowns, and a spike task to reduce uncertainty','Always multiply your gut feeling by 3'],
    2,
    'Estimates under uncertainty should be ranges, not point estimates. Documenting assumptions and unknowns gives stakeholders context to interpret the range. A spike (time-boxed investigation) is the standard Agile technique to reduce estimation uncertainty before committing.',
    ['A precise date on an uncertain feature is a false promise — when it inevitably slips, you lose credibility and the stakeholder feels misled.','Refusing to estimate blocks planning entirely — stakeholders need some signal even under uncertainty. Estimates with explicit caveats are always more useful than silence.',null,'The "multiply by 3" heuristic is a joke, not a methodology — it has no basis in the specific unknowns of the feature and produces an arbitrary number.'],
    'Execution & Results','Medium',['agile','estimation','communication']);

  // ── DEBUGGING & TESTING ──────────────────────
  q('dt1',
    'A bug is reported in production but cannot be reproduced locally. What is the BEST approach?',
    ['Close the ticket as "cannot reproduce"','Push a fix based on guessing','Add detailed logging and observability to production, analyse logs, then reproduce in a staging environment that mirrors production','Revert the last 10 deployments'],
    2,
    'Production-only bugs usually involve environment differences (config, data volume, OS, race conditions). Adding observability first gives you evidence. Reproducing in a staging environment that mirrors production lets you fix safely before deploying.',
    ['Closing the ticket ignores a real user-impacting issue — "cannot reproduce locally" does not mean the bug does not exist; it means your local environment differs from production.','Guessing at fixes in production is dangerous — a wrong fix can introduce new bugs or mask the root cause while the original problem continues.', null,'Reverting 10 deployments is a blunt instrument that may be necessary for a critical outage but should not be the first response — it removes functionality and may not even fix the issue if the bug is in older code.'],
    'Debugging & Testing','Hard',['debugging','observability','production']);

  q('dt2',
    'What is the primary benefit of Test-Driven Development (TDD)?',
    ['It makes code run faster','It generates documentation automatically','It forces you to define expected behaviour before writing implementation, leading to more testable, focused code','It replaces the need for code reviews'],
    2,
    'TDD (Red-Green-Refactor) forces clarity about requirements before writing code. Writing a failing test first defines the contract; making it pass implements it; refactoring cleans it up. Benefits include higher test coverage, simpler designs, and faster debugging.',
    ['TDD has no direct effect on runtime performance — it influences design quality and test coverage, not execution speed.','Tests written in TDD do serve as living documentation, but that is a secondary benefit — the primary value is design clarity and correctness.',null,'TDD and code reviews serve different purposes — TDD catches logical errors at design time; code reviews catch issues a second set of eyes can spot that tests miss.'],
    'Debugging & Testing','Medium',['testing','tdd','best-practices']);

  // ── CODE QUALITY & BEST PRACTICES ───────────
  q('cq1',
    'What is the DRY principle in software development?',
    ['Debug, Refactor, Yield','Don\'t Repeat Yourself — every piece of knowledge should have a single authoritative representation','Dynamic Runtime Yielding','Deploy, Run, Yell'],
    1,
    'DRY (Don\'t Repeat Yourself) means avoiding duplication of logic or knowledge. When the same logic appears in multiple places, a change requires updating each occurrence — creating maintenance burden and inconsistency risk. Extract shared logic into functions, modules, or services.',
    ['"Debug, Refactor, Yield" is not a real software principle — confusing acronyms signals a gap in software engineering fundamentals.',null,'"Dynamic Runtime Yielding" is not a real concept — this is a nonsense expansion designed to test whether you know the actual meaning.','"Deploy, Run, Yell" is a humorous description of poor DevOps practices, not a software design principle.'],
    'Best Practices','Easy',['code-quality','dry','principles']);

  q('cq2',
    'What is the main purpose of a code review?',
    ['To catch only syntax errors','To shame junior developers','To share knowledge, ensure correctness, maintain code quality, and improve team consistency','To slow down delivery'],
    2,
    'Code reviews serve multiple functions: catching bugs the author missed, spreading knowledge of the codebase, enforcing team standards, and mentoring. The best code review culture is collaborative and focused on the code, not the person.',
    ['Syntax errors are caught by linters and compilers automatically — code reviews exist for higher-order concerns that tools cannot assess.','Using code reviews for shaming is a form of bullying that destroys psychological safety and actively discourages people from contributing.',null,'When done well, code reviews improve long-term delivery velocity by catching bugs early and spreading knowledge — the short-term slowdown pays dividends in reduced rework.'],
    'Code Quality','Easy',['code-quality','code-review','best-practices']);

  q('cq3',
    'What does CI/CD stand for and what problem does it solve?',
    ['Code Inspection / Code Deployment — for manual quality checks','Continuous Integration / Continuous Delivery — automating build, test, and deployment pipelines to catch issues early and ship faster','Cloud Infrastructure / Cloud Deployment — for hosting','Central Integration / Central Deployment — for monorepos only'],
    1,
    'CI (Continuous Integration) automatically builds and tests code on every commit, catching integration issues early. CD (Continuous Delivery/Deployment) automates the path to production. Together they reduce release risk, shorten feedback loops, and increase deployment frequency.',
    ['"Code Inspection / Code Deployment" describes a manual process — CI/CD is specifically about automation eliminating manual gates.',null,'"Cloud Infrastructure / Cloud Deployment" describes infrastructure provisioning (IaC) — CI/CD is about software delivery pipelines, which can run on cloud or on-prem.','"Central Integration / Central Deployment" for monorepos only is incorrect — CI/CD applies to any repository structure and is not limited to monorepos.'],
    'Best Practices','Medium',['ci-cd','devops','automation']);

  // ── DATA & METRICS ───────────────────────────
  q('dm1',
    'What is the purpose of A/B testing?',
    ['To compare two programming languages','To test if a server can handle high load','To measure the causal effect of a change on a metric by randomly assigning users to control and treatment groups','To audit code quality between two branches'],
    2,
    'A/B testing (controlled experiment) isolates the effect of a single change by randomly splitting users into control (existing) and treatment (new) groups. Statistical significance testing determines whether observed differences are real or due to chance.',
    ['Comparing programming languages is a technology evaluation exercise — A/B testing is a product experimentation methodology about user behaviour.','"Testing if a server can handle load" is load testing or stress testing — a completely separate discipline from A/B testing.',null,'Auditing code quality between branches is a code review or static analysis task — A/B testing operates at the user-experience and metric level, not the code level.'],
    'Data & Metrics','Medium',['data','a-b-testing','analytics','product']);

  q('dm2',
    'What is the difference between precision and recall in a machine learning classifier?',
    ['They are the same metric','Precision = of all predicted positives, how many were correct. Recall = of all actual positives, how many did we find','Precision measures speed; recall measures accuracy','Recall is only used for regression models'],
    1,
    'Precision = TP/(TP+FP): how trustworthy are positive predictions? Recall = TP/(TP+FN): how many real positives did we catch? There is a trade-off — increasing recall often lowers precision. F1 score is their harmonic mean, balancing both.',
    ['They measure fundamentally different things — precision is about prediction quality (false positive rate) while recall is about coverage (false negative rate). Conflating them leads to poorly optimised models.',null,'Precision and recall are both accuracy-related metrics — neither measures speed. Latency is a separate operational concern from classification quality.','Recall applies to classification tasks, not regression. Regression models predict continuous values and use metrics like RMSE or MAE, not precision/recall.'],
    'Data & Metrics','Hard',['machine-learning','metrics','classification']);

  // ── CAREER GOALS & MOTIVATION ────────────────
  q('cg1',
    'Why is it important to articulate your "why" when discussing career motivations in an interview?',
    ['It fills time in the interview','Interviewers don\'t actually care about motivation','It helps the interviewer assess cultural alignment and predict long-term retention','It is only relevant for senior roles'],
    2,
    'Interviewers assess whether your motivations align with the role and company. Candidates who articulate a clear "why" — tied to growth, impact, or mission — are perceived as more deliberate and self-aware. Misaligned motivations are a leading cause of early attrition.',
    ['Filling time is not a goal in interviews — every minute should demonstrate value. Rambling about motivation without substance wastes the opportunity.','Motivation is one of the top predictors of retention — companies invest heavily in recruiting and want to avoid hiring people who will leave in 6 months.',null,'Motivation and cultural fit are assessed at every level — junior roles benefit from articulating growth motivation; senior roles need vision alignment.'],
    'Career Goals','Easy',['career','motivation','culture-fit']);

  q('cg2',
    'What is the BEST way to answer "Where do you see yourself in 5 years?"',
    ['Say you want the interviewer\'s job','Say you have no idea','Describe growth in impact and skills that aligns with both your aspirations and the company\'s trajectory','Give a very specific job title and salary expectation'],
    2,
    'This question assesses ambition, self-awareness, and alignment. The ideal answer shows you have thought about your growth, frames it in terms of increasing impact, and connects naturally to what the role and company offer.',
    ['Saying you want the interviewer\'s job reads as sycophantic or threatening depending on context — neither impression is helpful.','Saying you have no idea signals a lack of self-awareness and ambition — interviewers want to see intentionality about your career.',null,'A very specific title and salary 5 years out is unrealistic and can make you seem inflexible or transactional — the question is about growth direction, not a contract negotiation.'],
    'Career Goals','Easy',['career','interview','soft-skills']);

  q('cg3',
    'You receive two job offers: one pays 20% more but has unclear growth prospects; the other pays market rate at a high-growth company. Which is generally better for long-term career value?',
    ['Always take the highest salary','It depends only on your current debt obligations','The high-growth company role — accelerated learning and equity upside often outweigh short-term salary differences','Neither, keep interviewing forever'],
    2,
    'Long-term career value is built through compounding skills, network, and equity. High-growth companies offer learning velocity, equity upside, and brand value that frequently exceed a short-term salary difference over a 5–10 year horizon.',
    ['Always taking the highest salary optimises for the short term and ignores compounding career value — a 20% salary boost is often eclipsed by equity, brand, and learning at a high-growth company within 2–3 years.','Financial constraints are a real factor, but framing the decision as solely dependent on debt obligations ignores the long-term career value equation.',null,'Perpetual interviewing is indecision, not strategy — at some point you need to make a decision and compound value through execution rather than evaluation.'],
    'Career Goals','Medium',['career','decision-making','growth']);


  // ─────────────────────────────────────────────
  // SELECTION ENGINE
  // ─────────────────────────────────────────────

  /**
   * Given a profile, resume data, JD data, and a set of already-asked IDs,
   * generate a batch of `count` unique questions.
   */
  function generateBatch(profile, resumeData, jdData, usedIds = new Set(), count = 5) {
    const overlap = Parser.getSkillOverlap(resumeData, jdData);
    const categoryWeights = profile.categoryWeights;

    // Score every question by relevance
    const scored = QUESTION_BANK
      .filter(q => !usedIds.has(q.id))
      .map(q => {
        let score = 0;

        // Category alignment
        const catWeight = categoryWeights[q.category] || 0;
        score += catWeight * 100;

        // Skill overlap bonus
        const tagOverlap = q.tags.filter(t =>
          overlap.some(s => s.includes(t) || t.includes(s))
        ).length;
        score += tagOverlap * 20;

        // JD required skills bonus
        if (jdData) {
          const jdMatch = q.tags.filter(t =>
            jdData.requiredSkills.some(s => s.includes(t) || t.includes(s))
          ).length;
          score += jdMatch * 15;
        }

        // Profile focus keyword bonus
        const focusMatch = q.tags.filter(t =>
          profile.focus.some(f => f.includes(t) || t.includes(f))
        ).length;
        score += focusMatch * 10;

        // Randomness to avoid always same order
        score += Math.random() * 15;

        return { q, score };
      })
      .sort((a, b) => b.score - a.score);

    // Pick top questions ensuring category diversity
    const selected = [];
    const usedCategories = new Set();

    // First pass: pick highest-score per category
    for (const { q } of scored) {
      if (selected.length >= count) break;
      if (!usedCategories.has(q.category)) {
        selected.push(q);
        usedCategories.add(q.category);
      }
    }

    // Second pass: fill remaining slots from top of scored list
    for (const { q } of scored) {
      if (selected.length >= count) break;
      if (!selected.find(s => s.id === q.id)) {
        selected.push(q);
      }
    }

    // Shuffle the selected batch so order isn't predictable
    return shuffle(selected.slice(0, count));
  }

  function shuffle(arr) {
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  /** Shuffle the answer options of a question while tracking the new correct index */
  function shuffleOptions(question) {
    const indices = [0, 1, 2, 3];
    shuffle(indices);
    const newOptions           = indices.map(i => question.options[i]);
    const newCorrectIndex      = indices.indexOf(question.correctIndex);
    const newWrongExplanations = indices.map(i =>
      (question.wrongExplanations && question.wrongExplanations[i]) || null
    );
    return { ...question, options: newOptions, correctIndex: newCorrectIndex, wrongExplanations: newWrongExplanations };
  }

  /** Return total number of questions available */
  function getTotalCount() { return QUESTION_BANK.length; }

  return { generateBatch, shuffleOptions, getTotalCount };
})();
