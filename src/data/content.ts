export interface ConceptItem {
  id: string;
  title: string;
  category: string;
  summary: string;
  keyPoints: string[];
  reference?: string;
}

export const DSA_TOPICS: ConceptItem[] = [
  {
    id: 'arrays',
    title: 'Arrays',
    category: 'DSA',
    summary: 'Contiguous memory blocks accessed by index. Foundation for two pointers, sliding window, and prefix sums.',
    keyPoints: [
      'Random access O(1); insert/delete at end O(1) amortized, middle O(n).',
      'Sorting unlocks binary search and two-pointer techniques.',
      'In-place marking avoids extra space for 1..n range problems.',
    ],
    reference: 'https://leetcode.com/explore/learn/card/array-and-string/',
  },
  {
    id: 'strings',
    title: 'Strings',
    category: 'DSA',
    summary: 'Immutable (most languages) sequences of characters. Pattern matching, palindromes, frequency counting.',
    keyPoints: [
      'Two pointers from both ends for palindrome checks.',
      'Sliding window for longest/shortest substring constraints.',
      'Character frequency arrays (26/128/256) beat hash maps for ASCII.',
    ],
    reference: 'https://leetcode.com/explore/learn/card/string/',
  },
  {
    id: 'hashmaps',
    title: 'Hash Maps',
    category: 'DSA',
    summary: 'O(1) average lookup/insert. Key for counting, grouping, prefix-sum lookups, and caching.',
    keyPoints: [
      'Trade space for time — replace O(n) scans with O(1) lookups.',
      'Pair prefix sums with hash maps to count subarrays with a target sum.',
      'Watch for hash collisions and rehashing amortization.',
    ],
  },
  {
    id: 'twopointers',
    title: 'Two Pointers',
    category: 'DSA',
    summary: 'Two indices moving through a structure to reduce O(n^2) to O(n) on sorted input.',
    keyPoints: [
      'Opposite ends converge inward (container, palindrome, 2-sum sorted).',
      'Same-direction fast/slow detects cycles and finds midpoints.',
      'Requires sorted input for sum/target problems.',
    ],
  },
  {
    id: 'slidingwindow',
    title: 'Sliding Window',
    category: 'DSA',
    summary: 'Maintain a window over the array/string, expand/contract to satisfy a constraint in O(n).',
    keyPoints: [
      'Fixed window: advance both edges together.',
      'Variable window: expand right, shrink left while invalid.',
      'Track window state with frequency maps or counters.',
    ],
  },
  {
    id: 'binarysearch',
    title: 'Binary Search',
    category: 'DSA',
    summary: 'Halve the search space each step. Works on any monotonic predicate, not just sorted arrays.',
    keyPoints: [
      'Define the invariant: what does the mid value guarantee?',
      'Rotated arrays: decide which half is sorted by comparing endpoints.',
      'Binary search on the answer space for optimization problems.',
    ],
  },
  {
    id: 'linkedlists',
    title: 'Linked Lists',
    category: 'DSA',
    summary: 'Nodes connected by pointers. O(1) insert/delete at known node, O(n) access.',
    keyPoints: [
      'Dummy head node eliminates edge-case branching for insertions.',
      'Floyd slow/fast finds cycles and meeting points.',
      'Reversing segments underpins rotate/reorder/k-group problems.',
    ],
  },
  {
    id: 'trees',
    title: 'Trees',
    category: 'DSA',
    summary: 'Hierarchical structure. DFS for depth/path, BFS for level-order, recursion is natural.',
    keyPoints: [
      'Inorder of a BST yields sorted order.',
      'LCA via post-order recursion returning found markers.',
      'Path-sum problems pass a running sum down and reset at leaves.',
    ],
  },
  {
    id: 'graphs',
    title: 'Graphs',
    category: 'DSA',
    summary: 'Vertices and edges. BFS for shortest unweighted, DFS for connectivity, topological sort for DAGs.',
    keyPoints: [
      'Adjacency list for sparse, matrix for dense graphs.',
      'Kahn or DFS for topological ordering / cycle detection in DAGs.',
      'Union-Find with path compression + rank is near O(1) per op.',
    ],
  },
  {
    id: 'dp',
    title: 'Dynamic Programming',
    category: 'DSA',
    summary: 'Overlapping subproblems + optimal substructure. Memoize or tabulate.',
    keyPoints: [
      'Define state in terms of index / capacity / previous choice.',
      '0/1 knapsack: include-or-exclude recurrence.',
      'Roll arrays to save space when state depends only on i-1.',
    ],
  },
];

export interface FundamentalsModule {
  id: string;
  title: string;
  icon: string; // lucide icon name (string)
  description: string;
}

export const CS_MODULES: FundamentalsModule[] = [
  { id: 'sql', title: 'SQL Practice', icon: 'Database', description: 'Hands-on SQL queries — joins, aggregations, window functions.' },
  { id: 'dbms', title: 'DBMS', icon: 'Database', description: 'Normalization, transactions, indexing, concurrency.' },
  { id: 'os', title: 'Operating Systems', icon: 'Cpu', description: 'Processes, scheduling, memory, deadlocks, paging.' },
  { id: 'cn', title: 'Computer Networks', icon: 'Network', description: 'OSI/TCP-IP, protocols, routing, TCP vs UDP.' },
  { id: 'oop', title: 'OOP', icon: 'Boxes', description: 'Pillars, design principles, SOLID, common patterns.' },
];

export interface QAItem {
  id: string;
  question: string;
  answer: string;
  module: string; // module id
  tag?: string;
}

export const CS_QA: QAItem[] = [
  // SQL
  { id: 'sql-1', module: 'sql', question: 'Difference between WHERE and HAVING?', answer: 'WHERE filters rows before grouping; HAVING filters groups after GROUP BY. HAVING can use aggregates, WHERE cannot.', tag: 'Basics' },
  { id: 'sql-2', module: 'sql', question: 'What is a window function?', answer: 'A function that performs a calculation across a set of rows related to the current row (OVER clause) without collapsing them like GROUP BY. e.g. ROW_NUMBER(), RANK(), SUM(col) OVER (PARTITION BY x ORDER BY y).', tag: 'Advanced' },
  { id: 'sql-3', module: 'sql', question: 'Difference between INNER JOIN and LEFT JOIN?', answer: 'INNER JOIN returns only matching rows from both tables. LEFT JOIN returns all rows from the left table plus matched rows from the right; unmatched right columns are NULL.', tag: 'Joins' },
  { id: 'sql-4', module: 'sql', question: 'What is normalization? Explain 1NF, 2NF, 3NF.', answer: '1NF: atomic values, no repeating groups. 2NF: 1NF + no partial dependency on a composite key. 3NF: 2NF + no transitive dependency on a non-key attribute.', tag: 'DBMS' },
  { id: 'sql-5', module: 'sql', question: 'Difference between TRUNCATE, DELETE and DROP?', answer: 'DELETE removes rows with WHERE filter, logged, rollbackable. TRUNCATE removes all rows, minimal logging, faster, resets identity. DROP removes the entire table structure.', tag: 'DDL/DML' },
  { id: 'sql-6', module: 'sql', question: 'What is an index? When to avoid it?', answer: 'An index is a data structure (usually B-tree) that speeds up lookups. Avoid on small tables, columns with low cardinality, or tables with heavy write/low read workload since every write updates the index.', tag: 'Indexing' },
  // DBMS
  { id: 'dbms-1', module: 'dbms', question: 'ACID properties?', answer: 'Atomicity: all-or-nothing. Consistency: valid state to valid state. Isolation: concurrent transactions appear serial. Durability: committed data survives crashes.', tag: 'Transactions' },
  { id: 'dbms-2', module: 'dbms', question: 'What is a deadlock? How to prevent it?', answer: 'Two or more transactions each hold a resource the other needs. Prevent via resource ordering (acquire locks in a fixed order), timeouts, or deadlock detection/rollback.', tag: 'Concurrency' },
  { id: 'dbms-3', module: 'dbms', question: 'Difference between clustered and non-clustered index?', answer: 'Clustered index determines the physical row order (one per table, leaf = data). Non-clustered is a separate structure with pointers to rows (many allowed, leaf = pointer).', tag: 'Indexing' },
  { id: 'dbms-4', module: 'dbms', question: 'What is a B+ tree? Why use it for DB indexes?', answer: 'A balanced tree where only leaves store data and leaves are linked. Good for range queries (linked leaves) and point lookups, with bounded height keeping I/O low.', tag: 'Indexing' },
  { id: 'dbms-5', module: 'dbms', question: 'Explain isolation levels.', answer: 'Read Uncommitted (dirty reads), Read Committed (no dirty reads), Repeatable Read (no non-repeatable reads), Serializable (no phantom reads). Higher isolation = less concurrency.', tag: 'Transactions' },
  // OS
  { id: 'os-1', module: 'os', question: 'Process vs Thread?', answer: 'A process is an independent program with its own memory space. A thread is a unit of execution within a process, sharing its heap but having its own stack/registers. Threads are lighter to create/switch.', tag: 'Processes' },
  { id: 'os-2', module: 'os', question: 'What is a deadlock? Coffman conditions?', answer: 'Mutual exclusion, hold and wait, no preemption, circular wait. Break any one to prevent deadlocks.', tag: 'Deadlocks' },
  { id: 'os-3', module: 'os', question: 'Difference between paging and segmentation?', answer: 'Paging divides memory into fixed-size frames/pages — no external fragmentation. Segmentation divides into variable-size logical units (code, data, stack) — reflects program structure, can have external fragmentation.', tag: 'Memory' },
  { id: 'os-4', module: 'os', question: 'What is virtual memory? Paging advantage?', answer: 'Virtual memory gives each process the illusion of contiguous, isolated memory backed by disk. Paging allows non-contiguous physical allocation and on-demand loading (demand paging).', tag: 'Memory' },
  { id: 'os-5', module: 'os', question: 'CPU scheduling algorithms?', answer: 'FCFS, SJF (preemptive = SRTF), Priority, Round Robin, Multilevel Queue. Metrics: turnaround, waiting, response time. RR gives fair response; SJF minimizes average waiting.', tag: 'Scheduling' },
  { id: 'os-6', module: 'os', question: 'Semaphore vs Mutex?', answer: 'A mutex is a binary lock owned by one thread at a time (ownership). A semaphore is a counter controlling access for N units, no ownership. Use mutex for mutual exclusion, semaphore for signalling/counting.', tag: 'Synchronization' },
  // CN
  { id: 'cn-1', module: 'cn', question: 'TCP vs UDP?', answer: 'TCP: connection-oriented, reliable, ordered, flow/congestion control, heavier. UDP: connectionless, unreliable, unordered, lightweight, low overhead — used for DNS, video, games.', tag: 'Transport' },
  { id: 'cn-2', module: 'cn', question: 'Explain the OSI model layers.', answer: '7 layers: Physical, Data Link, Network, Transport, Session, Presentation, Application. Each serves the layer above; TCP/IP collapses them into Link, Internet, Transport, Application.', tag: 'Models' },
  { id: 'cn-3', module: 'cn', question: 'What happens when you type a URL in the browser?', answer: 'DNS lookup → TCP handshake (often TLS) → HTTP request → server processes → response → browser parses HTML, fetches assets, renders. Involves DNS, TCP, TLS, HTTP, and rendering pipeline.', tag: 'Application' },
  { id: 'cn-4', module: 'cn', question: 'What is the three-way handshake?', answer: 'Client sends SYN with a sequence number. Server replies SYN-ACK acknowledging and with its own seq. Client sends ACK. Connection is now established; both sides know initial seq numbers.', tag: 'Transport' },
  { id: 'cn-5', module: 'cn', question: 'Difference between HTTP and HTTPS?', answer: 'HTTPS is HTTP over TLS. TLS adds encryption, server authentication (certificates), and integrity. HTTPS runs on 443 by default; HTTP on 80.', tag: 'Application' },
  // OOP
  { id: 'oop-1', module: 'oop', question: 'Four pillars of OOP?', answer: 'Encapsulation (bundle data + methods, hide internals), Abstraction (expose essentials, hide complexity), Inheritance (reuse via hierarchy), Polymorphism (one interface, many forms).', tag: 'Pillars' },
  { id: 'oop-2', module: 'oop', question: 'Abstract class vs Interface?', answer: 'Abstract class can have fields, constructors, and method implementations; single inheritance. Interface (pre-Java 8) had only abstract methods; multiple implementation. Use abstract class for shared identity, interface for capability contracts.', tag: 'Design' },
  { id: 'oop-3', module: 'oop', question: 'What is polymorphism? Types?', answer: 'Compile-time (overloading, generics) and runtime (overriding via dynamic dispatch). Runtime polymorphism uses a vtable to call the actual derived method through a base reference.', tag: 'Pillars' },
  { id: 'oop-4', module: 'oop', question: 'SOLID principles?', answer: 'S: Single Responsibility. O: Open/Closed (open for extension, closed for modification). L: Liskov Substitution. I: Interface Segregation. D: Dependency Inversion (depend on abstractions).', tag: 'Design' },
  { id: 'oop-5', module: 'oop', question: 'Composition vs Inheritance?', answer: 'Prefer composition — "has-a" relationships are looser and changeable at runtime. Inheritance ("is-a") is rigid and couples classes across the hierarchy. Favor composition for flexibility.', tag: 'Design' },
];

export interface AptitudeItem {
  id: string;
  category: 'Quantitative' | 'Logical' | 'Verbal';
  question: string;
  options: string[];
  answerIndex: number;
  explanation: string;
}

export const APTITUDE_QUESTIONS: AptitudeItem[] = [
  { id: 'apt-1', category: 'Quantitative', question: 'A train 150 m long passes a pole in 15 seconds. Its speed is?', options: ['36 km/h', '54 km/h', '45 km/h', '60 km/h'], answerIndex: 0, explanation: 'Speed = 150/15 = 10 m/s = 10 * 18/5 = 36 km/h.' },
  { id: 'apt-2', category: 'Quantitative', question: 'If 20% of a number is 40, the number is?', options: ['150', '200', '180', '220'], answerIndex: 1, explanation: '0.2x = 40 → x = 200.' },
  { id: 'apt-3', category: 'Quantitative', question: 'The average of 5 consecutive integers is 12. The largest is?', options: ['13', '14', '15', '12'], answerIndex: 1, explanation: 'Middle = 12 → numbers 10,11,12,13,14 → largest 14.' },
  { id: 'apt-4', category: 'Quantitative', question: 'A sum doubles in 8 years at simple interest. Rate per annum is?', options: ['10%', '12.5%', '15%', '8%'], answerIndex: 1, explanation: 'SI = P in 8 yrs → rate = 100/8 = 12.5%.' },
  { id: 'apt-5', category: 'Logical', question: 'Find the next term: 2, 6, 12, 20, 30, ?', options: ['40', '42', '44', '36'], answerIndex: 1, explanation: 'Differences 4,6,8,10,12 → next 30+12 = 42.' },
  { id: 'apt-6', category: 'Logical', question: 'If CAT = 24, DOG = 26, then FOX = ?', options: ['44', '45', '46', '43'], answerIndex: 1, explanation: 'Sum of letter positions: F(6)+O(15)+X(24) = 45.' },
  { id: 'apt-7', category: 'Logical', question: 'A is B\'s brother. C is B\'s mother. D is C\'s father. How is A related to D?', options: ['Grandson', 'Son', 'Father', 'Grandfather'], answerIndex: 0, explanation: 'D → C (mother) → A and B. A is D\'s grandson.' },
  { id: 'apt-8', category: 'Verbal', question: 'Choose the synonym of "Ephemeral".', options: ['Eternal', 'Short-lived', 'Strong', 'Hidden'], answerIndex: 1, explanation: 'Ephemeral means lasting a very short time.' },
  { id: 'apt-9', category: 'Verbal', question: 'Fill in: She is fond ___ music.', options: ['of', 'for', 'with', 'about'], answerIndex: 0, explanation: '"Fond of" is the correct preposition.' },
  { id: 'apt-10', category: 'Verbal', question: 'Choose the antonym of "Verbose".', options: ['Talkative', 'Concise', 'Wordy', 'Lengthy'], answerIndex: 1, explanation: 'Verbose = using many words; concise is the opposite.' },
];

export interface MockTestQuestion {
  id: string;
  title: string;
  slug: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  topic: string;
  url: string;
}

export interface MockTest {
  id: string;
  title: string;
  durationMin: number;
  difficulty: string;
  description: string;
  questions: MockTestQuestion[];
}

const lc = (slug: string) => `https://leetcode.com/problems/${slug}/`;

export const MOCK_TESTS: MockTest[] = [
  {
    id: 'mock-1',
    title: 'Warm-up Sprint',
    durationMin: 45,
    difficulty: 'Easy',
    description: 'Two easy array/string problems to build speed and confidence.',
    questions: [
      { id: 'm1q1', title: 'Two Sum', slug: 'two-sum', difficulty: 'Easy', topic: 'Arrays', url: lc('two-sum') },
      { id: 'm1q2', title: 'Valid Palindrome', slug: 'valid-palindrome', difficulty: 'Easy', topic: 'Strings', url: lc('valid-palindrome') },
    ],
  },
  {
    id: 'mock-2',
    title: 'Array & String Drill',
    durationMin: 70,
    difficulty: 'Medium',
    description: 'Classic medium array and string problems frequently asked in interviews.',
    questions: [
      { id: 'm2q1', title: '3Sum', slug: '3sum', difficulty: 'Medium', topic: 'Arrays', url: lc('3sum') },
      { id: 'm2q2', title: 'Longest Substring Without Repeating Characters', slug: 'longest-substring-without-repeating-characters', difficulty: 'Medium', topic: 'Strings', url: lc('longest-substring-without-repeating-characters') },
      { id: 'm2q3', title: 'Product of Array Except Self', slug: 'product-of-array-except-self', difficulty: 'Medium', topic: 'Arrays', url: lc('product-of-array-except-self') },
    ],
  },
  {
    id: 'mock-3',
    title: 'Trees & Graphs Special',
    durationMin: 90,
    difficulty: 'Medium-Hard',
    description: 'Tree traversals, BFS/DFS, and graph problems for SDE rounds.',
    questions: [
      { id: 'm3q1', title: 'Binary Tree Level Order Traversal', slug: 'binary-tree-level-order-traversal', difficulty: 'Medium', topic: 'Trees', url: lc('binary-tree-level-order-traversal') },
      { id: 'm3q2', title: 'Number of Islands', slug: 'number-of-islands', difficulty: 'Medium', topic: 'Graphs', url: lc('number-of-islands') },
      { id: 'm3q3', title: 'Binary Tree Maximum Path Sum', slug: 'binary-tree-maximum-path-sum', difficulty: 'Hard', topic: 'Trees', url: lc('binary-tree-maximum-path-sum') },
    ],
  },
  {
    id: 'mock-4',
    title: 'DP Master Set',
    durationMin: 120,
    difficulty: 'Hard',
    description: 'Placement-level dynamic programming problems for final revision.',
    questions: [
      { id: 'm4q1', title: 'Longest Increasing Subsequence', slug: 'longest-increasing-subsequence', difficulty: 'Medium', topic: 'DP', url: lc('longest-increasing-subsequence') },
      { id: 'm4q2', title: 'Edit Distance', slug: 'edit-distance', difficulty: 'Medium', topic: 'DP', url: lc('edit-distance') },
      { id: 'm4q3', title: 'Best Time to Buy and Sell Stock III', slug: 'best-time-to-buy-and-sell-stock-iii', difficulty: 'Hard', topic: 'DP', url: lc('best-time-to-buy-and-sell-stock-iii') },
    ],
  },
  {
    id: 'mock-5',
    title: 'Placement Simulation',
    durationMin: 90,
    difficulty: 'Mixed',
    description: 'A realistic mixed-difficulty set mirroring a typical online assessment.',
    questions: [
      { id: 'm5q1', title: 'Merge Intervals', slug: 'merge-intervals', difficulty: 'Medium', topic: 'Arrays', url: lc('merge-intervals') },
      { id: 'm5q2', title: 'LRU Cache', slug: 'lru-cache', difficulty: 'Medium', topic: 'Design', url: lc('lru-cache') },
      { id: 'm5q3', title: 'Trapping Rain Water', slug: 'trapping-rain-water', difficulty: 'Hard', topic: 'Arrays', url: lc('trapping-rain-water') },
    ],
  },
];

export interface TechInterviewItem {
  id: string;
  question: string;
  hint: string;
  modelAnswer: string;
  tag: string;
}

export const TECH_INTERVIEW: TechInterviewItem[] = [
  { id: 'ti-1', question: 'Tell me about yourself.', hint: 'Keep it 60-90s: present, past, future.', modelAnswer: 'I\'m a final-year CS student focused on backend systems and DSA. Over the past year I\'ve solved 300+ LeetCode problems and built [project]. I\'m looking for an SDE role where I can work on distributed systems.', tag: 'HR' },
  { id: 'ti-2', question: 'Why should we hire you?', hint: 'Map your skills to the role\'s needs.', modelAnswer: 'I combine strong fundamentals in DSA and CS core with hands-on project experience. I learn fast, communicate clearly, and I\'ve already built and shipped working features end to end.', tag: 'HR' },
  { id: 'ti-3', question: 'Explain your most challenging project.', hint: 'STAR: Situation, Task, Action, Result.', modelAnswer: 'I built a real-time chat app. The hard part was scaling message delivery — I used WebSockets with a Redis pub/sub layer and saw a 3x throughput improvement. I learned to profile bottlenecks before optimizing.', tag: 'Project' },
  { id: 'ti-4', question: 'Describe a time you failed.', hint: 'Own it; focus on the lesson.', modelAnswer: 'I once shipped a feature that broke under load because I didn\'t test concurrency. I added stress tests afterward and now always test the happy and edge paths under realistic conditions.', tag: 'Behavioural' },
  { id: 'ti-5', question: 'How do you handle tight deadlines?', hint: 'Prioritization + communication.', modelAnswer: 'I break the work into must-have and nice-to-have, tackle the riskiest part first, and communicate progress and blockers early so the team can re-scope if needed.', tag: 'Behavioural' },
  { id: 'ti-6', question: 'What is your biggest strength?', hint: 'Back it with evidence, not adjectives.', modelAnswer: 'I pick up new tools quickly. I learned React and Supabase in a week for a hackathon and shipped a working app — I enjoy ramping up on unfamiliar stacks.', tag: 'HR' },
];
