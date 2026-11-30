export type Difficulty = 'Easy' | 'Medium' | 'Hard';

export type Topic =
  | 'Arrays'
  | 'Strings'
  | 'Hash Maps'
  | 'Two Pointers'
  | 'Sliding Window'
  | 'Prefix Sum'
  | 'Binary Search'
  | 'Sorting'
  | 'Stack'
  | 'Queue'
  | 'Linked Lists'
  | 'Trees'
  | 'Graphs'
  | 'Recursion'
  | 'Backtracking'
  | 'Greedy'
  | 'Dynamic Programming';

export interface Question {
  id: number; // LeetCode problem ID
  title: string;
  slug: string;
  difficulty: Difficulty;
  topic: Topic;
  pattern: string;
  companies: string[];
  timeCx: string;
  spaceCx: string;
  frequency?: number; // 1-5, community-reported rough frequency
}

export const leetcodeUrl = (slug: string) => `https://leetcode.com/problems/${slug}/`;

/**
 * Curated pool of genuine LeetCode problems with real IDs and slugs.
 * Company tags reflect widely-circulated community-reported interview data and
 * are NOT officially verified by the companies — see the disclaimer on the
 * Companies page. Frequency is a rough community popularity indicator (1-5).
 */
export const QUESTIONS: Question[] = [
  // ---------------- Arrays ----------------
  { id: 1, title: 'Two Sum', slug: 'two-sum', difficulty: 'Easy', topic: 'Arrays', pattern: 'Hash Map', companies: ['Amazon', 'Google', 'Adobe', 'Microsoft'], timeCx: 'O(n)', spaceCx: 'O(n)', frequency: 5 },
  { id: 217, title: 'Contains Duplicate', slug: 'contains-duplicate', difficulty: 'Easy', topic: 'Arrays', pattern: 'Hash Set', companies: ['Amazon', 'Microsoft'], timeCx: 'O(n)', spaceCx: 'O(n)', frequency: 3 },
  { id: 26, title: 'Remove Duplicates from Sorted Array', slug: 'remove-duplicates-from-sorted-array', difficulty: 'Easy', topic: 'Arrays', pattern: 'Two Pointers', companies: ['Amazon', 'Microsoft'], timeCx: 'O(n)', spaceCx: 'O(1)', frequency: 3 },
  { id: 27, title: 'Remove Element', slug: 'remove-element', difficulty: 'Easy', topic: 'Arrays', pattern: 'Two Pointers', companies: ['Amazon'], timeCx: 'O(n)', spaceCx: 'O(1)', frequency: 2 },
  { id: 35, title: 'Search Insert Position', slug: 'search-insert-position', difficulty: 'Easy', topic: 'Arrays', pattern: 'Binary Search', companies: ['Amazon'], timeCx: 'O(log n)', spaceCx: 'O(1)', frequency: 3 },
  { id: 66, title: 'Plus One', slug: 'plus-one', difficulty: 'Easy', topic: 'Arrays', pattern: 'Math', companies: ['Amazon', 'Microsoft'], timeCx: 'O(n)', spaceCx: 'O(1)', frequency: 3 },
  { id: 88, title: 'Merge Sorted Array', slug: 'merge-sorted-array', difficulty: 'Easy', topic: 'Arrays', pattern: 'Two Pointers', companies: ['Amazon', 'Microsoft', 'Adobe'], timeCx: 'O(m+n)', spaceCx: 'O(1)', frequency: 4 },
  { id: 118, title: "Pascal's Triangle", slug: 'pascals-triangle', difficulty: 'Easy', topic: 'Arrays', pattern: 'Simulation', companies: ['Amazon', 'Adobe'], timeCx: 'O(n^2)', spaceCx: 'O(n^2)', frequency: 3 },
  { id: 121, title: 'Best Time to Buy and Sell Stock', slug: 'best-time-to-buy-and-sell-stock', difficulty: 'Easy', topic: 'Arrays', pattern: 'Kadane / One Pass', companies: ['Amazon', 'Microsoft', 'Goldman Sachs'], timeCx: 'O(n)', spaceCx: 'O(1)', frequency: 5 },
  { id: 136, title: 'Single Number', slug: 'single-number', difficulty: 'Easy', topic: 'Arrays', pattern: 'Bit Manipulation', companies: ['Amazon', 'Google'], timeCx: 'O(n)', spaceCx: 'O(1)', frequency: 3 },
  { id: 169, title: 'Majority Element', slug: 'majority-element', difficulty: 'Easy', topic: 'Arrays', pattern: 'Boyer-Moore Vote', companies: ['Amazon', 'Microsoft'], timeCx: 'O(n)', spaceCx: 'O(1)', frequency: 3 },
  { id: 283, title: 'Move Zeroes', slug: 'move-zeroes', difficulty: 'Easy', topic: 'Arrays', pattern: 'Two Pointers', companies: ['Amazon', 'Microsoft', 'Adobe'], timeCx: 'O(n)', spaceCx: 'O(1)', frequency: 4 },
  { id: 448, title: 'Find All Numbers Disappeared in an Array', slug: 'find-all-numbers-disappeared-in-an-array', difficulty: 'Easy', topic: 'Arrays', pattern: 'In-place Marking', companies: ['Amazon'], timeCx: 'O(n)', spaceCx: 'O(1)', frequency: 2 },
  { id: 485, title: 'Max Consecutive Ones', slug: 'max-consecutive-ones', difficulty: 'Easy', topic: 'Arrays', pattern: 'One Pass', companies: ['Amazon'], timeCx: 'O(n)', spaceCx: 'O(1)', frequency: 2 },
  { id: 11, title: 'Container With Most Water', slug: 'container-with-most-water', difficulty: 'Medium', topic: 'Arrays', pattern: 'Two Pointers', companies: ['Amazon', 'Google', 'Goldman Sachs'], timeCx: 'O(n)', spaceCx: 'O(1)', frequency: 5 },
  { id: 15, title: '3Sum', slug: '3sum', difficulty: 'Medium', topic: 'Arrays', pattern: 'Two Pointers', companies: ['Amazon', 'Google', 'Microsoft', 'Adobe'], timeCx: 'O(n^2)', spaceCx: 'O(1)', frequency: 5 },
  { id: 56, title: 'Merge Intervals', slug: 'merge-intervals', difficulty: 'Medium', topic: 'Arrays', pattern: 'Sorting', companies: ['Amazon', 'Google', 'Microsoft', 'Adobe', 'Flipkart'], timeCx: 'O(n log n)', spaceCx: 'O(n)', frequency: 5 },
  { id: 75, title: 'Sort Colors', slug: 'sort-colors', difficulty: 'Medium', topic: 'Arrays', pattern: 'Dutch National Flag', companies: ['Amazon', 'Microsoft'], timeCx: 'O(n)', spaceCx: 'O(1)', frequency: 4 },
  { id: 238, title: 'Product of Array Except Self', slug: 'product-of-array-except-self', difficulty: 'Medium', topic: 'Arrays', pattern: 'Prefix/Suffix Product', companies: ['Amazon', 'Google', 'Microsoft', 'Adobe', 'Goldman Sachs'], timeCx: 'O(n)', spaceCx: 'O(1)', frequency: 5 },
  { id: 152, title: 'Maximum Product Subarray', slug: 'maximum-product-subarray', difficulty: 'Medium', topic: 'Arrays', pattern: 'DP / Kadane Variant', companies: ['Amazon', 'Microsoft'], timeCx: 'O(n)', spaceCx: 'O(1)', frequency: 4 },
  { id: 128, title: 'Longest Consecutive Sequence', slug: 'longest-consecutive-sequence', difficulty: 'Medium', topic: 'Arrays', pattern: 'Hash Set', companies: ['Amazon', 'Google', 'Microsoft'], timeCx: 'O(n)', spaceCx: 'O(n)', frequency: 5 },
  { id: 347, title: 'Top K Frequent Elements', slug: 'top-k-frequent-elements', difficulty: 'Medium', topic: 'Arrays', pattern: 'Bucket Sort / Heap', companies: ['Amazon', 'Google', 'Microsoft'], timeCx: 'O(n log k)', spaceCx: 'O(n)', frequency: 4 },
  { id: 54, title: 'Spiral Matrix', slug: 'spiral-matrix', difficulty: 'Medium', topic: 'Arrays', pattern: 'Simulation', companies: ['Amazon', 'Microsoft', 'Adobe'], timeCx: 'O(mn)', spaceCx: 'O(1)', frequency: 4 },
  { id: 73, title: 'Set Matrix Zeroes', slug: 'set-matrix-zeroes', difficulty: 'Medium', topic: 'Arrays', pattern: 'In-place Marking', companies: ['Amazon', 'Microsoft'], timeCx: 'O(mn)', spaceCx: 'O(1)', frequency: 3 },
  { id: 48, title: 'Rotate Image', slug: 'rotate-image', difficulty: 'Medium', topic: 'Arrays', pattern: 'Transpose + Reverse', companies: ['Amazon', 'Microsoft', 'Adobe'], timeCx: 'O(n^2)', spaceCx: 'O(1)', frequency: 4 },
  { id: 189, title: 'Rotate Array', slug: 'rotate-array', difficulty: 'Medium', topic: 'Arrays', pattern: 'Reversal', companies: ['Amazon', 'Microsoft'], timeCx: 'O(n)', spaceCx: 'O(1)', frequency: 3 },
  { id: 560, title: 'Subarray Sum Equals K', slug: 'subarray-sum-equals-k', difficulty: 'Medium', topic: 'Arrays', pattern: 'Prefix Sum + Hash Map', companies: ['Amazon', 'Google', 'Microsoft'], timeCx: 'O(n)', spaceCx: 'O(n)', frequency: 5 },
  { id: 53, title: 'Maximum Subarray', slug: 'maximum-subarray', difficulty: 'Medium', topic: 'Arrays', pattern: 'Kadane', companies: ['Amazon', 'Microsoft', 'Adobe'], timeCx: 'O(n)', spaceCx: 'O(1)', frequency: 5 },
  { id: 31, title: 'Next Permutation', slug: 'next-permutation', difficulty: 'Medium', topic: 'Arrays', pattern: 'Two Pointers', companies: ['Amazon', 'Google'], timeCx: 'O(n)', spaceCx: 'O(1)', frequency: 3 },
  { id: 42, title: 'Trapping Rain Water', slug: 'trapping-rain-water', difficulty: 'Hard', topic: 'Arrays', pattern: 'Two Pointers', companies: ['Amazon', 'Google', 'Microsoft', 'Goldman Sachs'], timeCx: 'O(n)', spaceCx: 'O(1)', frequency: 5 },
  { id: 41, title: 'First Missing Positive', slug: 'first-missing-positive', difficulty: 'Hard', topic: 'Arrays', pattern: 'Cyclic Sort', companies: ['Amazon', 'Microsoft'], timeCx: 'O(n)', spaceCx: 'O(1)', frequency: 4 },
  { id: 4, title: 'Median of Two Sorted Arrays', slug: 'median-of-two-sorted-arrays', difficulty: 'Hard', topic: 'Arrays', pattern: 'Binary Search', companies: ['Amazon', 'Google', 'Microsoft', 'Goldman Sachs'], timeCx: 'O(log(min(m,n)))', spaceCx: 'O(1)', frequency: 5 },

  // ---------------- Strings ----------------
  { id: 14, title: 'Longest Common Prefix', slug: 'longest-common-prefix', difficulty: 'Easy', topic: 'Strings', pattern: 'Vertical Scan', companies: ['Amazon', 'Microsoft', 'Adobe'], timeCx: 'O(S)', spaceCx: 'O(1)', frequency: 3 },
  { id: 20, title: 'Valid Parentheses', slug: 'valid-parentheses', difficulty: 'Easy', topic: 'Strings', pattern: 'Stack', companies: ['Amazon', 'Google', 'Microsoft', 'Adobe', 'Flipkart'], timeCx: 'O(n)', spaceCx: 'O(n)', frequency: 5 },
  { id: 28, title: 'Find the Index of the First Occurrence in a String', slug: 'find-the-index-of-the-first-occurrence-in-a-string', difficulty: 'Easy', topic: 'Strings', pattern: 'Two Pointers', companies: ['Amazon'], timeCx: 'O(n+m)', spaceCx: 'O(1)', frequency: 2 },
  { id: 58, title: 'Length of Last Word', slug: 'length-of-last-word', difficulty: 'Easy', topic: 'Strings', pattern: 'Reverse Scan', companies: ['Amazon'], timeCx: 'O(n)', spaceCx: 'O(1)', frequency: 2 },
  { id: 67, title: 'Add Binary', slug: 'add-binary', difficulty: 'Easy', topic: 'Strings', pattern: 'Math / Simulation', companies: ['Amazon', 'Microsoft'], timeCx: 'O(max(n,m))', spaceCx: 'O(1)', frequency: 3 },
  { id: 125, title: 'Valid Palindrome', slug: 'valid-palindrome', difficulty: 'Easy', topic: 'Strings', pattern: 'Two Pointers', companies: ['Amazon', 'Microsoft', 'Adobe'], timeCx: 'O(n)', spaceCx: 'O(1)', frequency: 4 },
  { id: 242, title: 'Valid Anagram', slug: 'valid-anagram', difficulty: 'Easy', topic: 'Strings', pattern: 'Frequency Count', companies: ['Amazon', 'Microsoft'], timeCx: 'O(n)', spaceCx: 'O(1)', frequency: 4 },
  { id: 344, title: 'Reverse String', slug: 'reverse-string', difficulty: 'Easy', topic: 'Strings', pattern: 'Two Pointers', companies: ['Amazon', 'Microsoft'], timeCx: 'O(n)', spaceCx: 'O(1)', frequency: 3 },
  { id: 345, title: 'Reverse Vowels of a String', slug: 'reverse-vowels-of-a-string', difficulty: 'Easy', topic: 'Strings', pattern: 'Two Pointers', companies: ['Amazon'], timeCx: 'O(n)', spaceCx: 'O(1)', frequency: 2 },
  { id: 205, title: 'Isomorphic Strings', slug: 'isomorphic-strings', difficulty: 'Easy', topic: 'Strings', pattern: 'Hash Map', companies: ['Amazon', 'Google'], timeCx: 'O(n)', spaceCx: 'O(1)', frequency: 3 },
  { id: 392, title: 'Is Subsequence', slug: 'is-subsequence', difficulty: 'Easy', topic: 'Strings', pattern: 'Two Pointers', companies: ['Amazon'], timeCx: 'O(n)', spaceCx: 'O(1)', frequency: 3 },
  { id: 409, title: 'Longest Palindrome', slug: 'longest-palindrome', difficulty: 'Easy', topic: 'Strings', pattern: 'Frequency Count', companies: ['Amazon'], timeCx: 'O(n)', spaceCx: 'O(1)', frequency: 2 },
  { id: 415, title: 'Add Strings', slug: 'add-strings', difficulty: 'Easy', topic: 'Strings', pattern: 'Math / Simulation', companies: ['Amazon', 'Microsoft'], timeCx: 'O(max(n,m))', spaceCx: 'O(1)', frequency: 2 },
  { id: 917, title: 'Reverse Only Letters', slug: 'reverse-only-letters', difficulty: 'Easy', topic: 'Strings', pattern: 'Two Pointers', companies: ['Amazon'], timeCx: 'O(n)', spaceCx: 'O(1)', frequency: 1 },
  { id: 3, title: 'Longest Substring Without Repeating Characters', slug: 'longest-substring-without-repeating-characters', difficulty: 'Medium', topic: 'Strings', pattern: 'Sliding Window', companies: ['Amazon', 'Google', 'Microsoft', 'Adobe'], timeCx: 'O(n)', spaceCx: 'O(min(n,a))', frequency: 5 },
  { id: 5, title: 'Longest Palindromic Substring', slug: 'longest-palindromic-substring', difficulty: 'Medium', topic: 'Strings', pattern: 'Expand Around Center', companies: ['Amazon', 'Microsoft', 'Adobe'], timeCx: 'O(n^2)', spaceCx: 'O(1)', frequency: 4 },
  { id: 6, title: 'Zigzag Conversion', slug: 'zigzag-conversion', difficulty: 'Medium', topic: 'Strings', pattern: 'Simulation', companies: ['Amazon'], timeCx: 'O(n)', spaceCx: 'O(n)', frequency: 2 },
  { id: 8, title: 'String to Integer (atoi)', slug: 'string-to-integer-atoi', difficulty: 'Medium', topic: 'Strings', pattern: 'Simulation', companies: ['Amazon', 'Microsoft'], timeCx: 'O(n)', spaceCx: 'O(1)', frequency: 3 },
  { id: 38, title: 'Count and Say', slug: 'count-and-say', difficulty: 'Medium', topic: 'Strings', pattern: 'Simulation', companies: ['Amazon', 'Microsoft'], timeCx: 'O(n * len)', spaceCx: 'O(len)', frequency: 2 },
  { id: 151, title: 'Reverse Words in a String', slug: 'reverse-words-in-a-string', difficulty: 'Medium', topic: 'Strings', pattern: 'Two Pointers', companies: ['Amazon', 'Microsoft'], timeCx: 'O(n)', spaceCx: 'O(n)', frequency: 3 },
  { id: 165, title: 'Compare Version Numbers', slug: 'compare-version-numbers', difficulty: 'Medium', topic: 'Strings', pattern: 'Two Pointers', companies: ['Amazon'], timeCx: 'O(n+m)', spaceCx: 'O(1)', frequency: 2 },
  { id: 424, title: 'Longest Repeating Character Replacement', slug: 'longest-repeating-character-replacement', difficulty: 'Medium', topic: 'Strings', pattern: 'Sliding Window', companies: ['Amazon', 'Google'], timeCx: 'O(n)', spaceCx: 'O(1)', frequency: 4 },
  { id: 451, title: 'Sort Characters By Frequency', slug: 'sort-characters-by-frequency', difficulty: 'Medium', topic: 'Strings', pattern: 'Bucket Sort', companies: ['Amazon'], timeCx: 'O(n)', spaceCx: 'O(n)', frequency: 2 },
  { id: 647, title: 'Palindromic Substrings', slug: 'palindromic-substrings', difficulty: 'Medium', topic: 'Strings', pattern: 'Expand Around Center', companies: ['Amazon', 'Google'], timeCx: 'O(n^2)', spaceCx: 'O(1)', frequency: 4 },
  { id: 680, title: 'Valid Palindrome II', slug: 'valid-palindrome-ii', difficulty: 'Easy', topic: 'Strings', pattern: 'Two Pointers', companies: ['Amazon', 'Microsoft'], timeCx: 'O(n)', spaceCx: 'O(1)', frequency: 3 },
  { id: 767, title: 'Reorganize String', slug: 'reorganize-string', difficulty: 'Medium', topic: 'Strings', pattern: 'Greedy / Heap', companies: ['Amazon', 'Google'], timeCx: 'O(n log a)', spaceCx: 'O(a)', frequency: 3 },
  { id: 49, title: 'Group Anagrams', slug: 'group-anagrams', difficulty: 'Medium', topic: 'Strings', pattern: 'Hash Map', companies: ['Amazon', 'Google', 'Microsoft', 'Adobe'], timeCx: 'O(nk log k)', spaceCx: 'O(nk)', frequency: 5 },
  { id: 17, title: 'Letter Combinations of a Phone Number', slug: 'letter-combinations-of-a-phone-number', difficulty: 'Medium', topic: 'Strings', pattern: 'Backtracking', companies: ['Amazon', 'Microsoft', 'Adobe'], timeCx: 'O(4^n)', spaceCx: 'O(4^n)', frequency: 4 },
  { id: 12, title: 'Integer to Roman', slug: 'integer-to-roman', difficulty: 'Medium', topic: 'Strings', pattern: 'Greedy', companies: ['Amazon'], timeCx: 'O(1)', spaceCx: 'O(1)', frequency: 2 },
  { id: 13, title: 'Roman to Integer', slug: 'roman-to-integer', difficulty: 'Easy', topic: 'Strings', pattern: 'Hash Map', companies: ['Amazon'], timeCx: 'O(n)', spaceCx: 'O(1)', frequency: 2 },

  // ---------------- Hash Maps ----------------
  { id: 49, title: 'Group Anagrams', slug: 'group-anagrams', difficulty: 'Medium', topic: 'Hash Maps', pattern: 'Hash Map', companies: ['Amazon', 'Google'], timeCx: 'O(nk log k)', spaceCx: 'O(nk)', frequency: 4 },
  { id: 290, title: 'Word Pattern', slug: 'word-pattern', difficulty: 'Easy', topic: 'Hash Maps', pattern: 'Bijection Map', companies: ['Amazon', 'Microsoft'], timeCx: 'O(n)', spaceCx: 'O(n)', frequency: 2 },
  { id: 387, title: 'First Unique Character in a String', slug: 'first-unique-character-in-a-string', difficulty: 'Easy', topic: 'Hash Maps', pattern: 'Frequency Count', companies: ['Amazon', 'Microsoft'], timeCx: 'O(n)', spaceCx: 'O(1)', frequency: 3 },
  { id: 389, title: 'Find the Difference', slug: 'find-the-difference', difficulty: 'Easy', topic: 'Hash Maps', pattern: 'Frequency Count', companies: ['Amazon'], timeCx: 'O(n)', spaceCx: 'O(1)', frequency: 2 },
  { id: 771, title: 'Jewels and Stones', slug: 'jewels-and-stones', difficulty: 'Easy', topic: 'Hash Maps', pattern: 'Hash Set', companies: ['Amazon', 'Google'], timeCx: 'O(n)', spaceCx: 'O(1)', frequency: 2 },
  { id: 1207, title: 'Unique Number of Occurrences', slug: 'unique-number-of-occurrences', difficulty: 'Easy', topic: 'Hash Maps', pattern: 'Hash Set', companies: ['Amazon'], timeCx: 'O(n)', spaceCx: 'O(n)', frequency: 2 },
  { id: 560, title: 'Subarray Sum Equals K', slug: 'subarray-sum-equals-k', difficulty: 'Medium', topic: 'Hash Maps', pattern: 'Prefix Sum + Hash Map', companies: ['Amazon', 'Google'], timeCx: 'O(n)', spaceCx: 'O(n)', frequency: 5 },
  { id: 525, title: 'Contiguous Array', slug: 'contiguous-array', difficulty: 'Medium', topic: 'Hash Maps', pattern: 'Prefix Sum + Hash Map', companies: ['Amazon', 'Microsoft'], timeCx: 'O(n)', spaceCx: 'O(n)', frequency: 3 },
  { id: 974, title: 'Subarray Sums Divisible by K', slug: 'subarray-sums-divisible-by-k', difficulty: 'Medium', topic: 'Hash Maps', pattern: 'Prefix Sum + Hash Map', companies: ['Amazon'], timeCx: 'O(n)', spaceCx: 'O(k)', frequency: 3 },

  // ---------------- Two Pointers ----------------
  { id: 167, title: 'Two Sum II - Input Array Is Sorted', slug: 'two-sum-ii-input-array-is-sorted', difficulty: 'Medium', topic: 'Two Pointers', pattern: 'Two Pointers', companies: ['Amazon', 'Microsoft', 'Adobe'], timeCx: 'O(n)', spaceCx: 'O(1)', frequency: 4 },
  { id: 16, title: '3Sum Closest', slug: '3sum-closest', difficulty: 'Medium', topic: 'Two Pointers', pattern: 'Two Pointers', companies: ['Amazon', 'Google'], timeCx: 'O(n^2)', spaceCx: 'O(1)', frequency: 3 },
  { id: 18, title: '4Sum', slug: '4sum', difficulty: 'Medium', topic: 'Two Pointers', pattern: 'Two Pointers', companies: ['Amazon'], timeCx: 'O(n^3)', spaceCx: 'O(1)', frequency: 2 },
  { id: 80, title: 'Remove Duplicates from Sorted Array II', slug: 'remove-duplicates-from-sorted-array-ii', difficulty: 'Medium', topic: 'Two Pointers', pattern: 'Two Pointers', companies: ['Amazon', 'Microsoft'], timeCx: 'O(n)', spaceCx: 'O(1)', frequency: 2 },
  { id: 977, title: 'Squares of a Sorted Array', slug: 'squares-of-a-sorted-array', difficulty: 'Easy', topic: 'Two Pointers', pattern: 'Two Pointers', companies: ['Amazon', 'Microsoft'], timeCx: 'O(n)', spaceCx: 'O(n)', frequency: 3 },

  // ---------------- Sliding Window ----------------
  { id: 209, title: 'Minimum Size Subarray Sum', slug: 'minimum-size-subarray-sum', difficulty: 'Medium', topic: 'Sliding Window', pattern: 'Sliding Window', companies: ['Amazon', 'Microsoft'], timeCx: 'O(n)', spaceCx: 'O(1)', frequency: 3 },
  { id: 239, title: 'Sliding Window Maximum', slug: 'sliding-window-maximum', difficulty: 'Hard', topic: 'Sliding Window', pattern: 'Deque', companies: ['Amazon', 'Google', 'Microsoft'], timeCx: 'O(n)', spaceCx: 'O(k)', frequency: 4 },
  { id: 567, title: 'Permutation in String', slug: 'permutation-in-string', difficulty: 'Medium', topic: 'Sliding Window', pattern: 'Sliding Window', companies: ['Amazon', 'Microsoft'], timeCx: 'O(n)', spaceCx: 'O(1)', frequency: 3 },
  { id: 643, title: 'Maximum Average Subarray I', slug: 'maximum-average-subarray-i', difficulty: 'Easy', topic: 'Sliding Window', pattern: 'Sliding Window', companies: ['Amazon'], timeCx: 'O(n)', spaceCx: 'O(1)', frequency: 2 },
  { id: 1456, title: 'Maximum Number of Vowels in a Substring of Given Length', slug: 'maximum-number-of-vowels-in-a-substring-of-given-length', difficulty: 'Medium', topic: 'Sliding Window', pattern: 'Sliding Window', companies: ['Amazon'], timeCx: 'O(n)', spaceCx: 'O(1)', frequency: 2 },

  // ---------------- Prefix Sum ----------------
  { id: 303, title: 'Range Sum Query - Immutable', slug: 'range-sum-query-immutable', difficulty: 'Easy', topic: 'Prefix Sum', pattern: 'Prefix Sum', companies: ['Amazon'], timeCx: 'O(1) per query', spaceCx: 'O(n)', frequency: 2 },
  { id: 862, title: 'Shortest Subarray with Sum at Least K', slug: 'shortest-subarray-with-sum-at-least-k', difficulty: 'Hard', topic: 'Prefix Sum', pattern: 'Deque + Prefix Sum', companies: ['Amazon', 'Google'], timeCx: 'O(n)', spaceCx: 'O(n)', frequency: 3 },
  { id: 1310, title: 'XOR Queries of a Subarray', slug: 'xor-queries-of-a-subarray', difficulty: 'Medium', topic: 'Prefix Sum', pattern: 'Prefix XOR', companies: ['Amazon'], timeCx: 'O(n)', spaceCx: 'O(n)', frequency: 2 },

  // ---------------- Binary Search ----------------
  { id: 704, title: 'Binary Search', slug: 'binary-search', difficulty: 'Easy', topic: 'Binary Search', pattern: 'Binary Search', companies: ['Amazon', 'Microsoft'], timeCx: 'O(log n)', spaceCx: 'O(1)', frequency: 3 },
  { id: 278, title: 'First Bad Version', slug: 'first-bad-version', difficulty: 'Easy', topic: 'Binary Search', pattern: 'Binary Search', companies: ['Amazon', 'Microsoft'], timeCx: 'O(log n)', spaceCx: 'O(1)', frequency: 3 },
  { id: 367, title: 'Valid Perfect Square', slug: 'valid-perfect-square', difficulty: 'Easy', topic: 'Binary Search', pattern: 'Binary Search', companies: ['Amazon'], timeCx: 'O(log n)', spaceCx: 'O(1)', frequency: 2 },
  { id: 374, title: 'Guess Number Higher or Lower', slug: 'guess-number-higher-or-lower', difficulty: 'Easy', topic: 'Binary Search', pattern: 'Binary Search', companies: ['Amazon'], timeCx: 'O(log n)', spaceCx: 'O(1)', frequency: 2 },
  { id: 69, title: 'Sqrt(x)', slug: 'sqrtx', difficulty: 'Easy', topic: 'Binary Search', pattern: 'Binary Search', companies: ['Amazon', 'Microsoft'], timeCx: 'O(log n)', spaceCx: 'O(1)', frequency: 3 },
  { id: 33, title: 'Search in Rotated Sorted Array', slug: 'search-in-rotated-sorted-array', difficulty: 'Medium', topic: 'Binary Search', pattern: 'Binary Search', companies: ['Amazon', 'Microsoft', 'Adobe'], timeCx: 'O(log n)', spaceCx: 'O(1)', frequency: 5 },
  { id: 34, title: 'Find First and Last Position of Element in Sorted Array', slug: 'find-first-and-last-position-of-element-in-sorted-array', difficulty: 'Medium', topic: 'Binary Search', pattern: 'Binary Search', companies: ['Amazon', 'Microsoft'], timeCx: 'O(log n)', spaceCx: 'O(1)', frequency: 4 },
  { id: 74, title: 'Search a 2D Matrix', slug: 'search-a-2d-matrix', difficulty: 'Medium', topic: 'Binary Search', pattern: 'Binary Search', companies: ['Amazon', 'Microsoft'], timeCx: 'O(log mn)', spaceCx: 'O(1)', frequency: 3 },
  { id: 153, title: 'Find Minimum in Rotated Sorted Array', slug: 'find-minimum-in-rotated-sorted-array', difficulty: 'Medium', topic: 'Binary Search', pattern: 'Binary Search', companies: ['Amazon', 'Microsoft', 'Goldman Sachs'], timeCx: 'O(log n)', spaceCx: 'O(1)', frequency: 4 },
  { id: 287, title: 'Find the Duplicate Number', slug: 'find-the-duplicate-number', difficulty: 'Medium', topic: 'Binary Search', pattern: 'Floyd / Binary Search', companies: ['Amazon', 'Microsoft'], timeCx: 'O(n)', spaceCx: 'O(1)', frequency: 4 },
  { id: 162, title: 'Find Peak Element', slug: 'find-peak-element', difficulty: 'Medium', topic: 'Binary Search', pattern: 'Binary Search', companies: ['Amazon', 'Google'], timeCx: 'O(log n)', spaceCx: 'O(1)', frequency: 3 },
  { id: 410, title: 'Split Array Largest Sum', slug: 'split-array-largest-sum', difficulty: 'Hard', topic: 'Binary Search', pattern: 'Binary Search on Answer', companies: ['Amazon', 'Google'], timeCx: 'O(n log sum)', spaceCx: 'O(1)', frequency: 3 },

  // ---------------- Sorting ----------------
  { id: 215, title: 'Kth Largest Element in an Array', slug: 'kth-largest-element-in-an-array', difficulty: 'Medium', topic: 'Sorting', pattern: 'Quickselect / Heap', companies: ['Amazon', 'Microsoft', 'Adobe', 'Goldman Sachs'], timeCx: 'O(n) avg', spaceCx: 'O(1)', frequency: 5 },
  { id: 57, title: 'Insert Interval', slug: 'insert-interval', difficulty: 'Medium', topic: 'Sorting', pattern: 'Linear Merge', companies: ['Amazon', 'Google', 'Microsoft'], timeCx: 'O(n)', spaceCx: 'O(n)', frequency: 4 },
  { id: 252, title: 'Meeting Rooms', slug: 'meeting-rooms', difficulty: 'Easy', topic: 'Sorting', pattern: 'Sorting', companies: ['Amazon'], timeCx: 'O(n log n)', spaceCx: 'O(1)', frequency: 2 },
  { id: 253, title: 'Meeting Rooms II', slug: 'meeting-rooms-ii', difficulty: 'Medium', topic: 'Sorting', pattern: 'Heap / Sweep Line', companies: ['Amazon', 'Google', 'Microsoft', 'Flipkart'], timeCx: 'O(n log n)', spaceCx: 'O(n)', frequency: 5 },
  { id: 179, title: 'Largest Number', slug: 'largest-number', difficulty: 'Medium', topic: 'Sorting', pattern: 'Custom Comparator', companies: ['Amazon', 'Google'], timeCx: 'O(n log n)', spaceCx: 'O(n)', frequency: 3 },
  { id: 973, title: 'K Closest Points to Origin', slug: 'k-closest-points-to-origin', difficulty: 'Medium', topic: 'Sorting', pattern: 'Quickselect / Heap', companies: ['Amazon', 'Google', 'Microsoft'], timeCx: 'O(n log k)', spaceCx: 'O(k)', frequency: 4 },

  // ---------------- Stack ----------------
  { id: 155, title: 'Min Stack', slug: 'min-stack', difficulty: 'Medium', topic: 'Stack', pattern: 'Auxiliary Stack', companies: ['Amazon', 'Microsoft', 'Adobe'], timeCx: 'O(1)', spaceCx: 'O(n)', frequency: 4 },
  { id: 150, title: 'Evaluate Reverse Polish Notation', slug: 'evaluate-reverse-polish-notation', difficulty: 'Medium', topic: 'Stack', pattern: 'Stack', companies: ['Amazon', 'Microsoft'], timeCx: 'O(n)', spaceCx: 'O(n)', frequency: 3 },
  { id: 71, title: 'Simplify Path', slug: 'simplify-path', difficulty: 'Medium', topic: 'Stack', pattern: 'Stack', companies: ['Amazon', 'Microsoft'], timeCx: 'O(n)', spaceCx: 'O(n)', frequency: 2 },
  { id: 394, title: 'Decode String', slug: 'decode-string', difficulty: 'Medium', topic: 'Stack', pattern: 'Stack', companies: ['Amazon', 'Google', 'Microsoft'], timeCx: 'O(n)', spaceCx: 'O(n)', frequency: 4 },
  { id: 739, title: 'Daily Temperatures', slug: 'daily-temperatures', difficulty: 'Medium', topic: 'Stack', pattern: 'Monotonic Stack', companies: ['Amazon', 'Microsoft'], timeCx: 'O(n)', spaceCx: 'O(n)', frequency: 4 },
  { id: 496, title: 'Next Greater Element I', slug: 'next-greater-element-i', difficulty: 'Easy', topic: 'Stack', pattern: 'Monotonic Stack', companies: ['Amazon', 'Microsoft'], timeCx: 'O(n)', spaceCx: 'O(n)', frequency: 3 },
  { id: 84, title: 'Largest Rectangle in Histogram', slug: 'largest-rectangle-in-histogram', difficulty: 'Hard', topic: 'Stack', pattern: 'Monotonic Stack', companies: ['Amazon', 'Microsoft', 'Goldman Sachs'], timeCx: 'O(n)', spaceCx: 'O(n)', frequency: 4 },

  // ---------------- Queue ----------------
  { id: 232, title: 'Implement Queue Using Stacks', slug: 'implement-queue-using-stacks', difficulty: 'Easy', topic: 'Queue', pattern: 'Amortized Stack', companies: ['Amazon', 'Microsoft'], timeCx: 'O(1) amortized', spaceCx: 'O(n)', frequency: 3 },
  { id: 225, title: 'Implement Stack Using Queues', slug: 'implement-stack-using-queues', difficulty: 'Easy', topic: 'Queue', pattern: 'Queue', companies: ['Amazon', 'Microsoft'], timeCx: 'O(n)', spaceCx: 'O(n)', frequency: 2 },
  { id: 622, title: 'Design Circular Queue', slug: 'design-circular-queue', difficulty: 'Medium', topic: 'Queue', pattern: 'Circular Array', companies: ['Amazon', 'Microsoft'], timeCx: 'O(1)', spaceCx: 'O(k)', frequency: 2 },
  { id: 933, title: 'Number of Recent Calls', slug: 'number-of-recent-calls', difficulty: 'Easy', topic: 'Queue', pattern: 'Queue', companies: ['Amazon'], timeCx: 'O(n)', spaceCx: 'O(n)', frequency: 2 },

  // ---------------- Linked Lists ----------------
  { id: 206, title: 'Reverse Linked List', slug: 'reverse-linked-list', difficulty: 'Easy', topic: 'Linked Lists', pattern: 'Pointer Manipulation', companies: ['Amazon', 'Microsoft', 'Adobe'], timeCx: 'O(n)', spaceCx: 'O(1)', frequency: 5 },
  { id: 21, title: 'Merge Two Sorted Lists', slug: 'merge-two-sorted-lists', difficulty: 'Easy', topic: 'Linked Lists', pattern: 'Merge', companies: ['Amazon', 'Microsoft', 'Adobe'], timeCx: 'O(n+m)', spaceCx: 'O(1)', frequency: 5 },
  { id: 83, title: 'Remove Duplicates from Sorted List', slug: 'remove-duplicates-from-sorted-list', difficulty: 'Easy', topic: 'Linked Lists', pattern: 'Pointer Manipulation', companies: ['Amazon', 'Microsoft'], timeCx: 'O(n)', spaceCx: 'O(1)', frequency: 3 },
  { id: 141, title: 'Linked List Cycle', slug: 'linked-list-cycle', difficulty: 'Easy', topic: 'Linked Lists', pattern: 'Floyd Cycle', companies: ['Amazon', 'Microsoft', 'Adobe'], timeCx: 'O(n)', spaceCx: 'O(1)', frequency: 4 },
  { id: 160, title: 'Intersection of Two Linked Lists', slug: 'intersection-of-two-linked-lists', difficulty: 'Easy', topic: 'Linked Lists', pattern: 'Two Pointers', companies: ['Amazon', 'Microsoft'], timeCx: 'O(m+n)', spaceCx: 'O(1)', frequency: 3 },
  { id: 203, title: 'Remove Linked List Elements', slug: 'remove-linked-list-elements', difficulty: 'Easy', topic: 'Linked Lists', pattern: 'Dummy Node', companies: ['Amazon'], timeCx: 'O(n)', spaceCx: 'O(1)', frequency: 2 },
  { id: 234, title: 'Palindrome Linked List', slug: 'palindrome-linked-list', difficulty: 'Easy', topic: 'Linked Lists', pattern: 'Two Pointers', companies: ['Amazon', 'Microsoft', 'Adobe'], timeCx: 'O(n)', spaceCx: 'O(1)', frequency: 4 },
  { id: 876, title: 'Middle of the Linked List', slug: 'middle-of-the-linked-list', difficulty: 'Easy', topic: 'Linked Lists', pattern: 'Slow/Fast', companies: ['Amazon', 'Microsoft'], timeCx: 'O(n)', spaceCx: 'O(1)', frequency: 3 },
  { id: 19, title: 'Remove Nth Node From End of List', slug: 'remove-nth-node-from-end-of-list', difficulty: 'Medium', topic: 'Linked Lists', pattern: 'Two Pointers', companies: ['Amazon', 'Microsoft', 'Adobe'], timeCx: 'O(n)', spaceCx: 'O(1)', frequency: 4 },
  { id: 2, title: 'Add Two Numbers', slug: 'add-two-numbers', difficulty: 'Medium', topic: 'Linked Lists', pattern: 'Simulation', companies: ['Amazon', 'Microsoft', 'Adobe'], timeCx: 'O(max(m,n))', spaceCx: 'O(max(m,n))', frequency: 5 },
  { id: 24, title: 'Swap Nodes in Pairs', slug: 'swap-nodes-in-pairs', difficulty: 'Medium', topic: 'Linked Lists', pattern: 'Pointer Manipulation', companies: ['Amazon', 'Microsoft'], timeCx: 'O(n)', spaceCx: 'O(1)', frequency: 3 },
  { id: 92, title: 'Reverse Linked List II', slug: 'reverse-linked-list-ii', difficulty: 'Medium', topic: 'Linked Lists', pattern: 'Pointer Manipulation', companies: ['Amazon', 'Microsoft'], timeCx: 'O(n)', spaceCx: 'O(1)', frequency: 3 },
  { id: 142, title: 'Linked List Cycle II', slug: 'linked-list-cycle-ii', difficulty: 'Medium', topic: 'Linked Lists', pattern: 'Floyd Cycle', companies: ['Amazon', 'Microsoft'], timeCx: 'O(n)', spaceCx: 'O(1)', frequency: 4 },
  { id: 143, title: 'Reorder List', slug: 'reorder-list', difficulty: 'Medium', topic: 'Linked Lists', pattern: 'Reverse + Merge', companies: ['Amazon', 'Microsoft'], timeCx: 'O(n)', spaceCx: 'O(1)', frequency: 3 },
  { id: 82, title: 'Remove Duplicates from Sorted List II', slug: 'remove-duplicates-from-sorted-list-ii', difficulty: 'Medium', topic: 'Linked Lists', pattern: 'Dummy Node', companies: ['Amazon', 'Microsoft'], timeCx: 'O(n)', spaceCx: 'O(1)', frequency: 3 },
  { id: 148, title: 'Sort List', slug: 'sort-list', difficulty: 'Medium', topic: 'Linked Lists', pattern: 'Merge Sort', companies: ['Amazon', 'Microsoft'], timeCx: 'O(n log n)', spaceCx: 'O(log n)', frequency: 4 },
  { id: 23, title: 'Merge k Sorted Lists', slug: 'merge-k-sorted-lists', difficulty: 'Hard', topic: 'Linked Lists', pattern: 'Heap / Divide & Conquer', companies: ['Amazon', 'Google', 'Microsoft', 'Adobe'], timeCx: 'O(N log k)', spaceCx: 'O(k)', frequency: 5 },
  { id: 25, title: 'Reverse Nodes in k-Group', slug: 'reverse-nodes-in-k-group', difficulty: 'Hard', topic: 'Linked Lists', pattern: 'Pointer Manipulation', companies: ['Amazon', 'Microsoft'], timeCx: 'O(n)', spaceCx: 'O(1)', frequency: 4 },
  { id: 146, title: 'LRU Cache', slug: 'lru-cache', difficulty: 'Medium', topic: 'Linked Lists', pattern: 'HashMap + DLL', companies: ['Amazon', 'Google', 'Microsoft', 'Adobe', 'Goldman Sachs'], timeCx: 'O(1)', spaceCx: 'O(capacity)', frequency: 5 },

  // ---------------- Trees ----------------
  { id: 104, title: 'Maximum Depth of Binary Tree', slug: 'maximum-depth-of-binary-tree', difficulty: 'Easy', topic: 'Trees', pattern: 'DFS', companies: ['Amazon', 'Microsoft', 'Adobe'], timeCx: 'O(n)', spaceCx: 'O(h)', frequency: 4 },
  { id: 100, title: 'Same Tree', slug: 'same-tree', difficulty: 'Easy', topic: 'Trees', pattern: 'DFS', companies: ['Amazon', 'Microsoft'], timeCx: 'O(n)', spaceCx: 'O(h)', frequency: 3 },
  { id: 101, title: 'Symmetric Tree', slug: 'symmetric-tree', difficulty: 'Easy', topic: 'Trees', pattern: 'DFS/BFS', companies: ['Amazon', 'Microsoft'], timeCx: 'O(n)', spaceCx: 'O(h)', frequency: 4 },
  { id: 226, title: 'Invert Binary Tree', slug: 'invert-binary-tree', difficulty: 'Easy', topic: 'Trees', pattern: 'DFS', companies: ['Amazon', 'Google', 'Microsoft'], timeCx: 'O(n)', spaceCx: 'O(h)', frequency: 4 },
  { id: 112, title: 'Path Sum', slug: 'path-sum', difficulty: 'Easy', topic: 'Trees', pattern: 'DFS', companies: ['Amazon', 'Microsoft'], timeCx: 'O(n)', spaceCx: 'O(h)', frequency: 3 },
  { id: 94, title: 'Binary Tree Inorder Traversal', slug: 'binary-tree-inorder-traversal', difficulty: 'Easy', topic: 'Trees', pattern: 'DFS / Stack', companies: ['Amazon', 'Microsoft'], timeCx: 'O(n)', spaceCx: 'O(h)', frequency: 4 },
  { id: 144, title: 'Binary Tree Preorder Traversal', slug: 'binary-tree-preorder-traversal', difficulty: 'Easy', topic: 'Trees', pattern: 'DFS / Stack', companies: ['Amazon'], timeCx: 'O(n)', spaceCx: 'O(h)', frequency: 2 },
  { id: 572, title: 'Subtree of Another Tree', slug: 'subtree-of-another-tree', difficulty: 'Easy', topic: 'Trees', pattern: 'DFS', companies: ['Amazon', 'Microsoft'], timeCx: 'O(mn)', spaceCx: 'O(h)', frequency: 3 },
  { id: 108, title: 'Convert Sorted Array to Binary Search Tree', slug: 'convert-sorted-array-to-binary-search-tree', difficulty: 'Easy', topic: 'Trees', pattern: 'Divide & Conquer', companies: ['Amazon', 'Microsoft'], timeCx: 'O(n)', spaceCx: 'O(log n)', frequency: 3 },
  { id: 110, title: 'Balanced Binary Tree', slug: 'balanced-binary-tree', difficulty: 'Easy', topic: 'Trees', pattern: 'DFS', companies: ['Amazon', 'Microsoft'], timeCx: 'O(n)', spaceCx: 'O(h)', frequency: 3 },
  { id: 102, title: 'Binary Tree Level Order Traversal', slug: 'binary-tree-level-order-traversal', difficulty: 'Medium', topic: 'Trees', pattern: 'BFS', companies: ['Amazon', 'Microsoft', 'Adobe'], timeCx: 'O(n)', spaceCx: 'O(n)', frequency: 5 },
  { id: 103, title: 'Binary Tree Zigzag Level Order Traversal', slug: 'binary-tree-zigzag-level-order-traversal', difficulty: 'Medium', topic: 'Trees', pattern: 'BFS', companies: ['Amazon', 'Microsoft'], timeCx: 'O(n)', spaceCx: 'O(n)', frequency: 3 },
  { id: 98, title: 'Validate Binary Search Tree', slug: 'validate-binary-search-tree', difficulty: 'Medium', topic: 'Trees', pattern: 'DFS', companies: ['Amazon', 'Microsoft', 'Adobe'], timeCx: 'O(n)', spaceCx: 'O(h)', frequency: 4 },
  { id: 230, title: 'Kth Smallest Element in a BST', slug: 'kth-smallest-element-in-a-bst', difficulty: 'Medium', topic: 'Trees', pattern: 'Inorder', companies: ['Amazon', 'Microsoft'], timeCx: 'O(h+k)', spaceCx: 'O(h)', frequency: 4 },
  { id: 235, title: 'Lowest Common Ancestor of a BST', slug: 'lowest-common-ancestor-of-a-binary-search-tree', difficulty: 'Easy', topic: 'Trees', pattern: 'DFS', companies: ['Amazon', 'Microsoft', 'Adobe'], timeCx: 'O(h)', spaceCx: 'O(h)', frequency: 4 },
  { id: 236, title: 'Lowest Common Ancestor of a Binary Tree', slug: 'lowest-common-ancestor-of-a-binary-tree', difficulty: 'Medium', topic: 'Trees', pattern: 'DFS', companies: ['Amazon', 'Microsoft', 'Adobe'], timeCx: 'O(n)', spaceCx: 'O(h)', frequency: 5 },
  { id: 105, title: 'Construct Binary Tree from Preorder and Inorder Traversal', slug: 'construct-binary-tree-from-preorder-and-inorder-traversal', difficulty: 'Medium', topic: 'Trees', pattern: 'Divide & Conquer', companies: ['Amazon', 'Microsoft', 'Adobe'], timeCx: 'O(n)', spaceCx: 'O(n)', frequency: 4 },
  { id: 114, title: 'Flatten Binary Tree to Linked List', slug: 'flatten-binary-tree-to-linked-list', difficulty: 'Medium', topic: 'Trees', pattern: 'DFS', companies: ['Amazon', 'Microsoft'], timeCx: 'O(n)', spaceCx: 'O(h)', frequency: 3 },
  { id: 199, title: 'Binary Tree Right Side View', slug: 'binary-tree-right-side-view', difficulty: 'Medium', topic: 'Trees', pattern: 'BFS/DFS', companies: ['Amazon', 'Microsoft'], timeCx: 'O(n)', spaceCx: 'O(h)', frequency: 4 },
  { id: 543, title: 'Diameter of Binary Tree', slug: 'diameter-of-binary-tree', difficulty: 'Easy', topic: 'Trees', pattern: 'DFS', companies: ['Amazon', 'Google', 'Microsoft'], timeCx: 'O(n)', spaceCx: 'O(h)', frequency: 5 },
  { id: 124, title: 'Binary Tree Maximum Path Sum', slug: 'binary-tree-maximum-path-sum', difficulty: 'Hard', topic: 'Trees', pattern: 'DFS', companies: ['Amazon', 'Google', 'Microsoft'], timeCx: 'O(n)', spaceCx: 'O(h)', frequency: 5 },
  { id: 297, title: 'Serialize and Deserialize Binary Tree', slug: 'serialize-and-deserialize-binary-tree', difficulty: 'Hard', topic: 'Trees', pattern: 'DFS/BFS', companies: ['Amazon', 'Google', 'Microsoft', 'Adobe'], timeCx: 'O(n)', spaceCx: 'O(n)', frequency: 5 },

  // ---------------- Graphs ----------------
  { id: 200, title: 'Number of Islands', slug: 'number-of-islands', difficulty: 'Medium', topic: 'Graphs', pattern: 'DFS/BFS/Union-Find', companies: ['Amazon', 'Google', 'Microsoft', 'Adobe', 'Flipkart'], timeCx: 'O(mn)', spaceCx: 'O(mn)', frequency: 5 },
  { id: 133, title: 'Clone Graph', slug: 'clone-graph', difficulty: 'Medium', topic: 'Graphs', pattern: 'DFS/BFS', companies: ['Amazon', 'Google', 'Microsoft'], timeCx: 'O(V+E)', spaceCx: 'O(V)', frequency: 4 },
  { id: 207, title: 'Course Schedule', slug: 'course-schedule', difficulty: 'Medium', topic: 'Graphs', pattern: 'Topological Sort', companies: ['Amazon', 'Microsoft', 'Adobe'], timeCx: 'O(V+E)', spaceCx: 'O(V+E)', frequency: 5 },
  { id: 210, title: 'Course Schedule II', slug: 'course-schedule-ii', difficulty: 'Medium', topic: 'Graphs', pattern: 'Topological Sort', companies: ['Amazon', 'Microsoft'], timeCx: 'O(V+E)', spaceCx: 'O(V+E)', frequency: 4 },
  { id: 994, title: 'Rotting Oranges', slug: 'rotting-oranges', difficulty: 'Medium', topic: 'Graphs', pattern: 'BFS', companies: ['Amazon', 'Microsoft', 'Adobe'], timeCx: 'O(mn)', spaceCx: 'O(mn)', frequency: 4 },
  { id: 130, title: 'Surrounded Regions', slug: 'surrounded-regions', difficulty: 'Medium', topic: 'Graphs', pattern: 'DFS/BFS', companies: ['Amazon', 'Microsoft'], timeCx: 'O(mn)', spaceCx: 'O(mn)', frequency: 3 },
  { id: 417, title: 'Pacific Atlantic Water Flow', slug: 'pacific-atlantic-water-flow', difficulty: 'Medium', topic: 'Graphs', pattern: 'DFS/BFS', companies: ['Amazon', 'Google', 'Microsoft'], timeCx: 'O(mn)', spaceCx: 'O(mn)', frequency: 3 },
  { id: 785, title: 'Is Graph Bipartite?', slug: 'is-graph-bipartite', difficulty: 'Medium', topic: 'Graphs', pattern: 'DFS/BFS Coloring', companies: ['Amazon', 'Google'], timeCx: 'O(V+E)', spaceCx: 'O(V)', frequency: 3 },
  { id: 787, title: 'Cheapest Flights Within K Stops', slug: 'cheapest-flights-within-k-stops', difficulty: 'Medium', topic: 'Graphs', pattern: 'Bellman-Ford / BFS', companies: ['Amazon', 'Google', 'Microsoft'], timeCx: 'O(E*k)', spaceCx: 'O(V)', frequency: 4 },
  { id: 1091, title: 'Shortest Path in Binary Matrix', slug: 'shortest-path-in-binary-matrix', difficulty: 'Medium', topic: 'Graphs', pattern: 'BFS', companies: ['Amazon', 'Microsoft'], timeCx: 'O(mn)', spaceCx: 'O(mn)', frequency: 3 },
  { id: 997, title: 'Find the Town Judge', slug: 'find-the-town-judge', difficulty: 'Easy', topic: 'Graphs', pattern: 'Degree Count', companies: ['Amazon', 'Microsoft'], timeCx: 'O(n+m)', spaceCx: 'O(n)', frequency: 2 },
  { id: 127, title: 'Word Ladder', slug: 'word-ladder', difficulty: 'Hard', topic: 'Graphs', pattern: 'BFS', companies: ['Amazon', 'Google', 'Microsoft', 'Adobe'], timeCx: 'O(n * L^2)', spaceCx: 'O(n*L)', frequency: 4 },

  // ---------------- Recursion ----------------
  { id: 50, title: 'Pow(x, n)', slug: 'powx-n', difficulty: 'Medium', topic: 'Recursion', pattern: 'Fast Exponentiation', companies: ['Amazon', 'Google', 'Microsoft'], timeCx: 'O(log n)', spaceCx: 'O(log n)', frequency: 4 },
  { id: 509, title: 'Fibonacci Number', slug: 'fibonacci-number', difficulty: 'Easy', topic: 'Recursion', pattern: 'Recursion / DP', companies: ['Amazon'], timeCx: 'O(n)', spaceCx: 'O(n)', frequency: 2 },
  { id: 231, title: 'Power of Two', slug: 'power-of-two', difficulty: 'Easy', topic: 'Recursion', pattern: 'Bit Manipulation', companies: ['Amazon'], timeCx: 'O(1)', spaceCx: 'O(1)', frequency: 2 },
  { id: 326, title: 'Power of Three', slug: 'power-of-three', difficulty: 'Easy', topic: 'Recursion', pattern: 'Math', companies: ['Amazon'], timeCx: 'O(1)', spaceCx: 'O(1)', frequency: 1 },
  { id: 77, title: 'Combinations', slug: 'combinations', difficulty: 'Medium', topic: 'Recursion', pattern: 'Backtracking', companies: ['Amazon', 'Google'], timeCx: 'O(C(n,k))', spaceCx: 'O(k)', frequency: 3 },

  // ---------------- Backtracking ----------------
  { id: 78, title: 'Subsets', slug: 'subsets', difficulty: 'Medium', topic: 'Backtracking', pattern: 'Backtracking', companies: ['Amazon', 'Google', 'Microsoft', 'Adobe'], timeCx: 'O(2^n * n)', spaceCx: 'O(n)', frequency: 5 },
  { id: 46, title: 'Permutations', slug: 'permutations', difficulty: 'Medium', topic: 'Backtracking', pattern: 'Backtracking', companies: ['Amazon', 'Microsoft', 'Adobe'], timeCx: 'O(n! * n)', spaceCx: 'O(n)', frequency: 5 },
  { id: 47, title: 'Permutations II', slug: 'permutations-ii', difficulty: 'Medium', topic: 'Backtracking', pattern: 'Backtracking', companies: ['Amazon', 'Microsoft'], timeCx: 'O(n! * n)', spaceCx: 'O(n)', frequency: 3 },
  { id: 39, title: 'Combination Sum', slug: 'combination-sum', difficulty: 'Medium', topic: 'Backtracking', pattern: 'Backtracking', companies: ['Amazon', 'Google', 'Microsoft', 'Adobe'], timeCx: 'O(2^t)', spaceCx: 'O(t)', frequency: 5 },
  { id: 40, title: 'Combination Sum II', slug: 'combination-sum-ii', difficulty: 'Medium', topic: 'Backtracking', pattern: 'Backtracking', companies: ['Amazon', 'Microsoft'], timeCx: 'O(2^n)', spaceCx: 'O(n)', frequency: 4 },
  { id: 22, title: 'Generate Parentheses', slug: 'generate-parentheses', difficulty: 'Medium', topic: 'Backtracking', pattern: 'Backtracking', companies: ['Amazon', 'Google', 'Microsoft', 'Adobe'], timeCx: 'O(4^n / sqrt(n))', spaceCx: 'O(n)', frequency: 5 },
  { id: 79, title: 'Word Search', slug: 'word-search', difficulty: 'Medium', topic: 'Backtracking', pattern: 'Backtracking', companies: ['Amazon', 'Microsoft', 'Adobe'], timeCx: 'O(mn * 4^L)', spaceCx: 'O(L)', frequency: 5 },
  { id: 51, title: 'N-Queens', slug: 'n-queens', difficulty: 'Hard', topic: 'Backtracking', pattern: 'Backtracking', companies: ['Amazon', 'Google', 'Microsoft'], timeCx: 'O(N!)', spaceCx: 'O(N)', frequency: 4 },
  { id: 131, title: 'Palindrome Partitioning', slug: 'palindrome-partitioning', difficulty: 'Medium', topic: 'Backtracking', pattern: 'Backtracking + DP', companies: ['Amazon', 'Microsoft'], timeCx: 'O(2^n * n)', spaceCx: 'O(n)', frequency: 4 },
  { id: 93, title: 'Restore IP Addresses', slug: 'restore-ip-addresses', difficulty: 'Medium', topic: 'Backtracking', pattern: 'Backtracking', companies: ['Amazon', 'Microsoft'], timeCx: 'O(1)', spaceCx: 'O(1)', frequency: 2 },

  // ---------------- Greedy ----------------
  { id: 55, title: 'Jump Game', slug: 'jump-game', difficulty: 'Medium', topic: 'Greedy', pattern: 'Greedy', companies: ['Amazon', 'Microsoft', 'Adobe'], timeCx: 'O(n)', spaceCx: 'O(1)', frequency: 4 },
  { id: 45, title: 'Jump Game II', slug: 'jump-game-ii', difficulty: 'Medium', topic: 'Greedy', pattern: 'Greedy', companies: ['Amazon', 'Microsoft', 'Adobe'], timeCx: 'O(n)', spaceCx: 'O(1)', frequency: 4 },
  { id: 134, title: 'Gas Station', slug: 'gas-station', difficulty: 'Medium', topic: 'Greedy', pattern: 'Greedy', companies: ['Amazon', 'Microsoft', 'Adobe'], timeCx: 'O(n)', spaceCx: 'O(1)', frequency: 4 },
  { id: 406, title: 'Queue Reconstruction by Height', slug: 'queue-reconstruction-by-height', difficulty: 'Medium', topic: 'Greedy', pattern: 'Greedy + Sort', companies: ['Amazon', 'Google'], timeCx: 'O(n^2)', spaceCx: 'O(n)', frequency: 3 },
  { id: 435, title: 'Non-overlapping Intervals', slug: 'non-overlapping-intervals', difficulty: 'Medium', topic: 'Greedy', pattern: 'Greedy + Sort', companies: ['Amazon', 'Microsoft'], timeCx: 'O(n log n)', spaceCx: 'O(1)', frequency: 4 },
  { id: 452, title: 'Minimum Number of Arrows to Burst Balloons', slug: 'minimum-number-of-arrows-to-burst-balloons', difficulty: 'Medium', topic: 'Greedy', pattern: 'Greedy + Sort', companies: ['Amazon', 'Microsoft'], timeCx: 'O(n log n)', spaceCx: 'O(1)', frequency: 3 },
  { id: 455, title: 'Assign Cookies', slug: 'assign-cookies', difficulty: 'Easy', topic: 'Greedy', pattern: 'Greedy + Sort', companies: ['Amazon'], timeCx: 'O(n log n)', spaceCx: 'O(1)', frequency: 2 },
  { id: 605, title: 'Can Place Flowers', slug: 'can-place-flowers', difficulty: 'Easy', topic: 'Greedy', pattern: 'Greedy', companies: ['Amazon', 'Microsoft'], timeCx: 'O(n)', spaceCx: 'O(1)', frequency: 2 },
  { id: 763, title: 'Partition Labels', slug: 'partition-labels', difficulty: 'Medium', topic: 'Greedy', pattern: 'Greedy', companies: ['Amazon', 'Google'], timeCx: 'O(n)', spaceCx: 'O(1)', frequency: 3 },
  { id: 135, title: 'Candy', slug: 'candy', difficulty: 'Hard', topic: 'Greedy', pattern: 'Greedy', companies: ['Amazon', 'Microsoft'], timeCx: 'O(n)', spaceCx: 'O(n)', frequency: 3 },

  // ---------------- Dynamic Programming ----------------
  { id: 70, title: 'Climbing Stairs', slug: 'climbing-stairs', difficulty: 'Easy', topic: 'Dynamic Programming', pattern: 'DP', companies: ['Amazon', 'Microsoft', 'Adobe'], timeCx: 'O(n)', spaceCx: 'O(1)', frequency: 4 },
  { id: 746, title: 'Min Cost Climbing Stairs', slug: 'min-cost-climbing-stairs', difficulty: 'Easy', topic: 'Dynamic Programming', pattern: 'DP', companies: ['Amazon'], timeCx: 'O(n)', spaceCx: 'O(1)', frequency: 3 },
  { id: 338, title: 'Counting Bits', slug: 'counting-bits', difficulty: 'Easy', topic: 'Dynamic Programming', pattern: 'DP / Bit Manipulation', companies: ['Amazon'], timeCx: 'O(n)', spaceCx: 'O(n)', frequency: 3 },
  { id: 62, title: 'Unique Paths', slug: 'unique-paths', difficulty: 'Medium', topic: 'Dynamic Programming', pattern: '2D DP', companies: ['Amazon', 'Microsoft', 'Adobe'], timeCx: 'O(mn)', spaceCx: 'O(mn)', frequency: 4 },
  { id: 64, title: 'Minimum Path Sum', slug: 'minimum-path-sum', difficulty: 'Medium', topic: 'Dynamic Programming', pattern: '2D DP', companies: ['Amazon', 'Microsoft'], timeCx: 'O(mn)', spaceCx: 'O(mn)', frequency: 3 },
  { id: 198, title: 'House Robber', slug: 'house-robber', difficulty: 'Medium', topic: 'Dynamic Programming', pattern: 'DP', companies: ['Amazon', 'Microsoft', 'Adobe'], timeCx: 'O(n)', spaceCx: 'O(1)', frequency: 4 },
  { id: 213, title: 'House Robber II', slug: 'house-robber-ii', difficulty: 'Medium', topic: 'Dynamic Programming', pattern: 'DP', companies: ['Amazon', 'Microsoft'], timeCx: 'O(n)', spaceCx: 'O(1)', frequency: 3 },
  { id: 139, title: 'Word Break', slug: 'word-break', difficulty: 'Medium', topic: 'Dynamic Programming', pattern: 'DP', companies: ['Amazon', 'Google', 'Microsoft', 'Adobe'], timeCx: 'O(n^2)', spaceCx: 'O(n)', frequency: 5 },
  { id: 300, title: 'Longest Increasing Subsequence', slug: 'longest-increasing-subsequence', difficulty: 'Medium', topic: 'Dynamic Programming', pattern: 'DP / Binary Search', companies: ['Amazon', 'Microsoft'], timeCx: 'O(n log n)', spaceCx: 'O(n)', frequency: 5 },
  { id: 322, title: 'Coin Change', slug: 'coin-change', difficulty: 'Medium', topic: 'Dynamic Programming', pattern: 'DP', companies: ['Amazon', 'Microsoft', 'Adobe'], timeCx: 'O(n*amount)', spaceCx: 'O(amount)', frequency: 5 },
  { id: 279, title: 'Perfect Squares', slug: 'perfect-squares', difficulty: 'Medium', topic: 'Dynamic Programming', pattern: 'DP / BFS', companies: ['Amazon', 'Google', 'Microsoft'], timeCx: 'O(n sqrt n)', spaceCx: 'O(n)', frequency: 4 },
  { id: 1143, title: 'Longest Common Subsequence', slug: 'longest-common-subsequence', difficulty: 'Medium', topic: 'Dynamic Programming', pattern: '2D DP', companies: ['Amazon', 'Microsoft', 'Adobe'], timeCx: 'O(mn)', spaceCx: 'O(mn)', frequency: 5 },
  { id: 416, title: 'Partition Equal Subset Sum', slug: 'partition-equal-subset-sum', difficulty: 'Medium', topic: 'Dynamic Programming', pattern: '0/1 Knapsack DP', companies: ['Amazon', 'Microsoft'], timeCx: 'O(n*sum)', spaceCx: 'O(sum)', frequency: 4 },
  { id: 494, title: 'Target Sum', slug: 'target-sum', difficulty: 'Medium', topic: 'Dynamic Programming', pattern: '0/1 Knapsack DP', companies: ['Amazon', 'Microsoft'], timeCx: 'O(n*sum)', spaceCx: 'O(sum)', frequency: 4 },
  { id: 72, title: 'Edit Distance', slug: 'edit-distance', difficulty: 'Medium', topic: 'Dynamic Programming', pattern: '2D DP', companies: ['Amazon', 'Google', 'Microsoft', 'Adobe'], timeCx: 'O(mn)', spaceCx: 'O(mn)', frequency: 5 },
  { id: 91, title: 'Decode Ways', slug: 'decode-ways', difficulty: 'Medium', topic: 'Dynamic Programming', pattern: 'DP', companies: ['Amazon', 'Microsoft', 'Adobe'], timeCx: 'O(n)', spaceCx: 'O(1)', frequency: 4 },
  { id: 221, title: 'Maximal Square', slug: 'maximal-square', difficulty: 'Medium', topic: 'Dynamic Programming', pattern: '2D DP', companies: ['Amazon', 'Google', 'Microsoft'], timeCx: 'O(mn)', spaceCx: 'O(mn)', frequency: 4 },
  { id: 516, title: 'Longest Palindromic Subsequence', slug: 'longest-palindromic-subsequence', difficulty: 'Medium', topic: 'Dynamic Programming', pattern: '2D DP', companies: ['Amazon', 'Microsoft'], timeCx: 'O(n^2)', spaceCx: 'O(n^2)', frequency: 4 },
  { id: 32, title: 'Longest Valid Parentheses', slug: 'longest-valid-parentheses', difficulty: 'Hard', topic: 'Dynamic Programming', pattern: 'DP / Stack', companies: ['Amazon', 'Microsoft', 'Adobe'], timeCx: 'O(n)', spaceCx: 'O(n)', frequency: 4 },
  { id: 123, title: 'Best Time to Buy and Sell Stock III', slug: 'best-time-to-buy-and-sell-stock-iii', difficulty: 'Hard', topic: 'Dynamic Programming', pattern: 'DP', companies: ['Amazon', 'Microsoft', 'Goldman Sachs'], timeCx: 'O(n)', spaceCx: 'O(1)', frequency: 4 },
  { id: 188, title: 'Best Time to Buy and Sell Stock IV', slug: 'best-time-to-buy-and-sell-stock-iv', difficulty: 'Hard', topic: 'Dynamic Programming', pattern: 'DP', companies: ['Amazon', 'Microsoft', 'Goldman Sachs'], timeCx: 'O(nk)', spaceCx: 'O(k)', frequency: 3 },
  { id: 174, title: 'Dungeon Game', slug: 'dungeon-game', difficulty: 'Hard', topic: 'Dynamic Programming', pattern: '2D DP', companies: ['Amazon', 'Microsoft'], timeCx: 'O(mn)', spaceCx: 'O(mn)', frequency: 3 },
  { id: 698, title: 'Partition to K Equal Sum Subsets', slug: 'partition-to-k-equal-sum-subsets', difficulty: 'Medium', topic: 'Dynamic Programming', pattern: 'Backtracking + Bitmask DP', companies: ['Amazon', 'Microsoft'], timeCx: 'O(n * 2^n)', spaceCx: 'O(2^n)', frequency: 3 },
];

// Dedupe by LeetCode ID, preserving first occurrence (primary topic).
export const UNIQUE_QUESTIONS: Question[] = Array.from(
  QUESTIONS.reduce((map, q) => {
    if (!map.has(q.id)) map.set(q.id, q);
    return map;
  }, new Map<number, Question>()).values()
);

export const QUESTION_MAP: Record<number, Question> = UNIQUE_QUESTIONS.reduce(
  (acc, q) => {
    acc[q.id] = q;
    return acc;
  },
  {} as Record<number, Question>
);

export const TOPICS: Topic[] = [
  'Arrays',
  'Strings',
  'Hash Maps',
  'Two Pointers',
  'Sliding Window',
  'Prefix Sum',
  'Binary Search',
  'Sorting',
  'Stack',
  'Queue',
  'Linked Lists',
  'Trees',
  'Graphs',
  'Recursion',
  'Backtracking',
  'Greedy',
  'Dynamic Programming',
];
