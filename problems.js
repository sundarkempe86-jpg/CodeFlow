const PROBLEM_DATABASE = [
  // --- ARRAYS & HASHING ---
  {
    id: "two-sum",
    title: "1. Two Sum",
    category: "Arrays & Hashing",
    difficulty: "Easy",
    companies: ["Google", "Amazon", "Microsoft", "Meta", "TCS", "Infosys"],
    tags: ["Array", "Hash Table"],
    description: `Given an array of integers \`nums\` and an integer \`target\`, return *indices of the two numbers such that they add up to \`target\`*.\n\nYou may assume that each input would have ***exactly one solution***, and you may not use the same element twice.`,
    constraints: ["2 <= nums.length <= 10^4", "-10^9 <= nums[i] <= 10^9", "-10^9 <= target <= 10^9"],
    testCases: [
      { input: { nums: [2, 7, 11, 15], target: 9 }, expected: [0, 1] },
      { input: { nums: [3, 2, 4], target: 6 }, expected: [1, 2] }
    ],
    starterCode: {
      python: `def twoSum(nums: list[int], target: int) -> list[int]:\n    pass`,
      java: `class Solution {\n    public int[] twoSum(int[] nums, int target) {\n        return new int[]{};\n    }\n}`,
      cpp: `class Solution {\npublic:\n    vector<int> twoSum(vector<int>& nums, int target) {\n        return {};\n    }\n};`,
      javascript: `function twoSum(nums, target) {\n    return [];\n}`
    },
    hints: ["Use a Hash Map to store numbers and their indices for O(1) average lookup time."],
    complexity: { time: "O(N)", space: "O(N)" },
    solutionExplanation: "Store value -> index in a HashMap. For each number x, check if target - x exists in map."
  },
  {
    id: "group-anagrams",
    title: "2. Group Anagrams",
    category: "Arrays & Hashing",
    difficulty: "Medium",
    companies: ["Amazon", "Google", "Uber", "Apple", "Infosys"],
    tags: ["Array", "Hash Table", "String"],
    description: `Given an array of strings \`strs\`, group **the anagrams** together. You can return the answer in **any order**.`,
    constraints: ["1 <= strs.length <= 10^4", "0 <= strs[i].length <= 100"],
    testCases: [
      { input: { strs: ["eat","tea","tan","ate","nat","bat"] }, expected: [["bat"],["nat","tan"],["ate","eat","tea"]] }
    ],
    starterCode: {
      python: `def groupAnagrams(strs: list[str]) -> list[list[str]]:\n    pass`,
      java: `class Solution {\n    public List<List<String>> groupAnagrams(String[] strs) {\n        return new ArrayList<>();\n    }\n}`,
      cpp: `class Solution {\npublic:\n    vector<vector<string>> groupAnagrams(vector<string>& strs) {\n        return {};\n    }\n};`,
      javascript: `function groupAnagrams(strs) {\n    return [];\n}`
    },
    hints: ["Use sorted string as key in HashMap."],
    complexity: { time: "O(N * K log K)", space: "O(N * K)" },
    solutionExplanation: "Map sorted string representation to list of original strings."
  },

  // --- TWO POINTERS ---
  {
    id: "three-sum",
    title: "3. 3Sum",
    category: "Two Pointers",
    difficulty: "Medium",
    companies: ["Meta", "Amazon", "Microsoft", "Google"],
    tags: ["Array", "Two Pointers", "Sorting"],
    description: `Given an integer array nums, return all the triplets \`[nums[i], nums[j], nums[k]]\` such that \`i != j != k\` and \`nums[i] + nums[j] + nums[k] == 0\`.`,
    constraints: ["3 <= nums.length <= 3000", "-10^5 <= nums[i] <= 10^5"],
    testCases: [
      { input: { nums: [-1, 0, 1, 2, -1, -4] }, expected: [[-1, -1, 2], [-1, 0, 1]] }
    ],
    starterCode: {
      python: `def threeSum(nums: list[int]) -> list[list[int]]:\n    pass`,
      java: `class Solution {\n    public List<List<Integer>> threeSum(int[] nums) {\n        return new ArrayList<>();\n    }\n}`,
      cpp: `class Solution {\npublic:\n    vector<vector<int>> threeSum(vector<int>& nums) {\n        return {};\n    }\n};`,
      javascript: `function threeSum(nums) {\n    return [];\n}`
    },
    hints: ["Sort array, fix nums[i], then use two pointers left and right."],
    complexity: { time: "O(N^2)", space: "O(1)" },
    solutionExplanation: "Sort array. Iterate i, use left and right pointers. Skip duplicate values."
  },

  // --- SLIDING WINDOW ---
  {
    id: "longest-substring-no-repeat",
    title: "4. Longest Substring Without Repeating Characters",
    category: "Sliding Window",
    difficulty: "Medium",
    companies: ["Google", "Amazon", "Microsoft", "Meta"],
    tags: ["Hash Table", "String", "Sliding Window"],
    description: `Given a string \`s\`, find the length of the **longest substring** without repeating characters.`,
    constraints: ["0 <= s.length <= 5 * 10^4"],
    testCases: [
      { input: { s: "abcabcbb" }, expected: 3 },
      { input: { s: "bbbbb" }, expected: 1 }
    ],
    starterCode: {
      python: `def lengthOfLongestSubstring(s: str) -> int:\n    pass`,
      java: `class Solution {\n    public int lengthOfLongestSubstring(String s) {\n        return 0;\n    }\n}`,
      cpp: `class Solution {\npublic:\n    int lengthOfLongestSubstring(string s) {\n        return 0;\n    }\n};`,
      javascript: `function lengthOfLongestSubstring(s) {\n    return 0;\n}`
    },
    hints: ["Use sliding window pointers left and right with a Set."],
    complexity: { time: "O(N)", space: "O(M)" },
    solutionExplanation: "Expand right pointer. If char is in set, contract left pointer until unique."
  },

  // --- STACK & QUEUE ---
  {
    id: "valid-parentheses",
    title: "5. Valid Parentheses",
    category: "Stack & Queue",
    difficulty: "Easy",
    companies: ["Amazon", "Microsoft", "Google", "Infosys"],
    tags: ["Stack", "String"],
    description: `Given a string \`s\` containing characters \`'(' \')' '{' '}' '[' ']'\`, determine if valid.`,
    constraints: ["1 <= s.length <= 10^4"],
    testCases: [
      { input: { s: "()" }, expected: true },
      { input: { s: "()[]{}" }, expected: true },
      { input: { s: "(]" }, expected: false }
    ],
    starterCode: {
      python: `def isValid(s: str) -> bool:\n    pass`,
      java: `class Solution {\n    public boolean isValid(String s) {\n        return false;\n    }\n}`,
      cpp: `class Solution {\npublic:\n    bool isValid(string s) {\n        return false;\n    }\n};`,
      javascript: `function isValid(s) {\n    return false;\n}`
    },
    hints: ["Use stack to match opening and closing brackets."],
    complexity: { time: "O(N)", space: "O(N)" },
    solutionExplanation: "Push opening brackets to stack. On closing bracket, pop and verify match."
  },

  // --- BINARY SEARCH ---
  {
    id: "binary-search",
    title: "6. Binary Search",
    category: "Binary Search",
    difficulty: "Easy",
    companies: ["Google", "Amazon", "TCS", "Infosys"],
    tags: ["Array", "Binary Search"],
    description: `Given an array of integers \`nums\` sorted in ascending order and a \`target\`, return its index or \`-1\`.`,
    constraints: ["1 <= nums.length <= 10^4"],
    testCases: [
      { input: { nums: [-1, 0, 3, 5, 9, 12], target: 9 }, expected: 4 }
    ],
    starterCode: {
      python: `def search(nums: list[int], target: int) -> int:\n    pass`,
      java: `class Solution {\n    public int search(int[] nums, int target) {\n        return -1;\n    }\n}`,
      cpp: `class Solution {\npublic:\n    int search(vector<int>& nums, int target) {\n        return -1;\n    }\n};`,
      javascript: `function search(nums, target) {\n    return -1;\n}`
    },
    hints: ["Maintain low and high indices, compare mid element."],
    complexity: { time: "O(log N)", space: "O(1)" },
    solutionExplanation: "Standard binary search implementation."
  },

  // --- LINKED LIST ---
  {
    id: "reverse-linked-list",
    title: "7. Reverse Linked List",
    category: "Linked List",
    difficulty: "Easy",
    companies: ["Amazon", "Google", "Microsoft", "Apple"],
    tags: ["Linked List"],
    description: `Given the \`head\` of a singly linked list, reverse the list and return its head.`,
    constraints: ["The number of nodes in list is in [0, 5000]."],
    testCases: [
      { input: { head: [1, 2, 3, 4, 5] }, expected: [5, 4, 3, 2, 1] }
    ],
    starterCode: {
      python: `def reverseList(head):\n    prev = None\n    curr = head\n    while curr:\n        nxt = curr.next\n        curr.next = prev\n        prev = curr\n        curr = nxt\n    return prev`,
      java: `class Solution {\n    public ListNode reverseList(ListNode head) {\n        ListNode prev = null, curr = head;\n        while (curr != null) {\n            ListNode nxt = curr.next;\n            curr.next = prev;\n            prev = curr;\n            curr = nxt;\n        }\n        return prev;\n    }\n}`,
      cpp: `class Solution {\npublic:\n    ListNode* reverseList(ListNode* head) {\n        ListNode *prev = nullptr, *curr = head;\n        while (curr) {\n            ListNode *nxt = curr->next;\n            curr->next = prev;\n            prev = curr;\n            curr = nxt;\n        }\n        return prev;\n    }\n};`,
      javascript: `function reverseList(head) {\n    let prev = null, curr = head;\n    while (curr) {\n        let nxt = curr.next;\n        curr.next = prev;\n        prev = curr;\n        curr = nxt;\n    }\n    return prev;\n}`
    },
    hints: ["Iterate maintaining prev, curr, and next pointers."],
    complexity: { time: "O(N)", space: "O(1)" },
    solutionExplanation: "Re-point curr.next to prev sequentially."
  },

  // --- TREES ---
  {
    id: "invert-binary-tree",
    title: "8. Invert Binary Tree",
    category: "Trees",
    difficulty: "Easy",
    companies: ["Google", "Amazon", "Microsoft"],
    tags: ["Tree", "DFS", "Binary Tree"],
    description: `Given the \`root\` of a binary tree, invert the tree and return its root.`,
    constraints: ["Number of nodes in tree is [0, 100]."],
    testCases: [
      { input: { root: [4, 2, 7, 1, 3, 6, 9] }, expected: [4, 7, 2, 9, 6, 3, 1] }
    ],
    starterCode: {
      python: `def invertTree(root):\n    if not root: return None\n    root.left, root.right = invertTree(root.right), invertTree(root.left)\n    return root`,
      java: `class Solution {\n    public TreeNode invertTree(TreeNode root) {\n        if (root == null) return null;\n        TreeNode l = invertTree(root.left);\n        TreeNode r = invertTree(root.right);\n        root.left = r;\n        root.right = l;\n        return root;\n    }\n}`,
      cpp: `class Solution {\npublic:\n    TreeNode* invertTree(TreeNode* root) {\n        if (!root) return nullptr;\n        TreeNode *l = invertTree(root->left);\n        TreeNode *r = invertTree(root->right);\n        root->left = r;\n        root->right = l;\n        return root;\n    }\n};`,
      javascript: `function invertTree(root) {\n    if (!root) return null;\n    let l = invertTree(root.left);\n    let r = invertTree(root.right);\n    root.left = r;\n    root.right = l;\n    return root;\n}`
    },
    hints: ["Recursively swap left and right subtrees."],
    complexity: { time: "O(N)", space: "O(H)" },
    solutionExplanation: "Recursively invert subtrees and swap left/right assignments."
  },

  // --- TRIES ---
  {
    id: "implement-trie",
    title: "9. Implement Trie (Prefix Tree)",
    category: "Tries",
    difficulty: "Medium",
    companies: ["Google", "Amazon", "Microsoft", "Uber"],
    tags: ["Trie", "Design", "String"],
    description: `A **trie** (pronounced as "try") or prefix tree is a tree data structure used to efficiently store and retrieve keys in a dataset of strings. Implement Trie with \`insert\`, \`search\`, and \`startsWith\`.`,
    constraints: ["1 <= word.length, prefix.length <= 2000"],
    testCases: [
      { input: { ops: ["Trie", "insert", "search", "search", "startsWith"], args: [[], ["apple"], ["apple"], ["app"], ["app"]] }, expected: [null, null, true, false, true] }
    ],
    starterCode: {
      python: `class TrieNode:\n    def __init__(self):\n        self.children = {}\n        self.isEnd = False\n\nclass Trie:\n    def __init__(self):\n        self.root = TrieNode()\n    def insert(self, word: str) -> None:\n        pass\n    def search(self, word: str) -> bool:\n        pass\n    def startsWith(self, prefix: str) -> bool:\n        pass`,
      java: `class Trie {\n    public Trie() {}\n    public void insert(String word) {}\n    public boolean search(String word) { return false; }\n    public boolean startsWith(String prefix) { return false; }\n}`,
      cpp: `class Trie {\npublic:\n    Trie() {}\n    void insert(string word) {}\n    bool search(string word) { return false; }\n    bool startsWith(string prefix) { return false; }\n};`,
      javascript: `class Trie {\n    constructor() {}\n    insert(word) {}\n    search(word) { return false; }\n    startsWith(prefix) { return false; }\n}`
    },
    hints: ["Use a TrieNode class with a hash map or array of 26 children."],
    complexity: { time: "O(N)", space: "O(N * Alphabet)" },
    solutionExplanation: "Each character maps to a child node. Mark isEnd = true at the end of inserted words."
  },

  // --- HEAP / PRIORITY QUEUE ---
  {
    id: "kth-largest-element",
    title: "10. Kth Largest Element in an Array",
    category: "Heap / Priority Queue",
    difficulty: "Medium",
    companies: ["Meta", "Amazon", "Google", "Microsoft"],
    tags: ["Array", "Divide and Conquer", "Heap", "Quickselect"],
    description: `Given an integer array \`nums\` and an integer \`k\`, return the \`k-th\` largest element in the array.`,
    constraints: ["1 <= k <= nums.length <= 10^5"],
    testCases: [
      { input: { nums: [3,2,1,5,6,4], k: 2 }, expected: 5 },
      { input: { nums: [3,2,3,1,2,4,5,5,6], k: 4 }, expected: 4 }
    ],
    starterCode: {
      python: `import heapq\n\ndef findKthLargest(nums: list[int], k: int) -> int:\n    pass`,
      java: `class Solution {\n    public int findKthLargest(int[] nums, int k) {\n        return 0;\n    }\n}`,
      cpp: `class Solution {\npublic:\n    int findKthLargest(vector<int>& nums, int k) {\n        return 0;\n    }\n};`,
      javascript: `function findKthLargest(nums, k) {\n    return 0;\n}`
    },
    hints: ["Use a Min-Heap of size k or Quickselect algorithm."],
    complexity: { time: "O(N log K)", space: "O(K)" },
    solutionExplanation: "Maintain Min-Heap of size k. Heap root will be the kth largest element."
  },

  // --- BACKTRACKING ---
  {
    id: "subsets",
    title: "11. Subsets",
    category: "Backtracking",
    difficulty: "Medium",
    companies: ["Amazon", "Google", "Microsoft", "Meta"],
    tags: ["Array", "Backtracking", "Bit Manipulation"],
    description: `Given an integer array \`nums\` of **unique** elements, return *all possible subsets (the power set)*.`,
    constraints: ["1 <= nums.length <= 10"],
    testCases: [
      { input: { nums: [1, 2, 3] }, expected: [[],[1],[2],[1,2],[3],[1,3],[2,3],[1,2,3]] }
    ],
    starterCode: {
      python: `def subsets(nums: list[int]) -> list[list[int]]:\n    pass`,
      java: `class Solution {\n    public List<List<Integer>> subsets(int[] nums) {\n        return new ArrayList<>();\n    }\n}`,
      cpp: `class Solution {\npublic:\n    vector<vector<int>> subsets(vector<int>& nums) {\n        return {};\n    }\n};`,
      javascript: `function subsets(nums) {\n    return [];\n}`
    },
    hints: ["Backtrack at each element: either include it in current subset or skip it."],
    complexity: { time: "O(N * 2^N)", space: "O(N)" },
    solutionExplanation: "Recursive decision tree including or excluding each element."
  },

  // --- GRAPHS ---
  {
    id: "number-of-islands",
    title: "12. Number of Islands",
    category: "Graphs",
    difficulty: "Medium",
    companies: ["Amazon", "Google", "Microsoft", "Meta", "Uber"],
    tags: ["Array", "DFS", "BFS", "Union Find"],
    description: `Given an \`m x n\` 2D binary grid \`grid\` which represents a map of \`'1'\`s (land) and \`'0'\`s (water), return *the number of islands*.`,
    constraints: ["m == grid.length", "n == grid[i].length", "1 <= m, n <= 300"],
    testCases: [
      { input: { grid: [["1","1","1","1","0"],["1","1","0","1","0"],["1","1","0","0","0"],["0","0","0","0","0"]] }, expected: 1 }
    ],
    starterCode: {
      python: `def numIslands(grid: list[list[str]]) -> int:\n    pass`,
      java: `class Solution {\n    public int numIslands(char[][] grid) {\n        return 0;\n    }\n}`,
      cpp: `class Solution {\npublic:\n    int numIslands(vector<vector<char>>& grid) {\n        return 0;\n    }\n};`,
      javascript: `function numIslands(grid) {\n    return 0;\n}`
    },
    hints: ["Traverse grid. When grid[r][c] == '1', trigger DFS/BFS to sink connected '1's."],
    complexity: { time: "O(M * N)", space: "O(M * N)" },
    solutionExplanation: "Iterate through cells. On land cell, increment count and run DFS to sink island."
  },

  // --- DYNAMIC PROGRAMMING ---
  {
    id: "coin-change",
    title: "13. Coin Change",
    category: "Dynamic Programming",
    difficulty: "Medium",
    companies: ["Amazon", "Google", "Microsoft", "TCS"],
    tags: ["Array", "Dynamic Programming"],
    description: `You are given an integer array \`coins\` and an integer \`amount\`. Return fewest coins needed to make amount, or \`-1\`.`,
    constraints: ["1 <= coins.length <= 12", "0 <= amount <= 10^4"],
    testCases: [
      { input: { coins: [1, 2, 5], amount: 11 }, expected: 3 }
    ],
    starterCode: {
      python: `def coinChange(coins: list[int], amount: int) -> int:\n    pass`,
      java: `class Solution {\n    public int coinChange(int[] coins, int amount) {\n        return -1;\n    }\n}`,
      cpp: `class Solution {\npublic:\n    int coinChange(vector<int>& coins, int amount) {\n        return -1;\n    }\n};`,
      javascript: `function coinChange(coins, amount) {\n    return -1;\n}`
    },
    hints: ["dp[i] = min(dp[i], 1 + dp[i - c]) for each coin c."],
    complexity: { time: "O(amount * len(coins))", space: "O(amount)" },
    solutionExplanation: "Bottom-up DP array storing min coins for amounts 0 to target."
  },

  // --- GREEDY ---
  {
    id: "jump-game",
    title: "14. Jump Game",
    category: "Greedy Algorithms",
    difficulty: "Medium",
    companies: ["Amazon", "Microsoft", "Google", "Apple"],
    tags: ["Array", "Dynamic Programming", "Greedy"],
    description: `You are given an integer array \`nums\`. You are initially positioned at the array's **first index**, and each element in the array represents your maximum jump length at that position. Return \`true\` if you can reach the last index.`,
    constraints: ["1 <= nums.length <= 10^4", "0 <= nums[i] <= 10^5"],
    testCases: [
      { input: { nums: [2, 3, 1, 1, 4] }, expected: true },
      { input: { nums: [3, 2, 1, 0, 4] }, expected: false }
    ],
    starterCode: {
      python: `def canJump(nums: list[int]) -> bool:\n    pass`,
      java: `class Solution {\n    public boolean canJump(int[] nums) {\n        return false;\n    }\n}`,
      cpp: `class Solution {\npublic:\n    bool canJump(vector<int>& nums) {\n        return false;\n    }\n};`,
      javascript: `function canJump(nums) {\n    return false;\n}`
    },
    hints: ["Maintain maxReachable index while iterating."],
    complexity: { time: "O(N)", space: "O(1)" },
    solutionExplanation: "Greedy approach tracking furthest reachable index."
  },

  // --- BIT MANIPULATION ---
  {
    id: "single-number",
    title: "15. Single Number",
    category: "Bit Manipulation",
    difficulty: "Easy",
    companies: ["Amazon", "Google", "Meta", "TCS", "Infosys"],
    tags: ["Array", "Bit Manipulation"],
    description: `Given a **non-empty** array of integers \`nums\`, every element appears *twice* except for one. Find that single one.`,
    constraints: ["1 <= nums.length <= 3 * 10^4"],
    testCases: [
      { input: { nums: [2, 2, 1] }, expected: 1 },
      { input: { nums: [4, 1, 2, 1, 2] }, expected: 4 }
    ],
    starterCode: {
      python: `def singleNumber(nums: list[int]) -> int:\n    pass`,
      java: `class Solution {\n    public int singleNumber(int[] nums) {\n        return 0;\n    }\n}`,
      cpp: `class Solution {\npublic:\n    int singleNumber(vector<int>& nums) {\n        return 0;\n    }\n};`,
      javascript: `function singleNumber(nums) {\n    return 0;\n}`
    },
    hints: ["Use XOR operator! x ^ x = 0 and x ^ 0 = x."],
    complexity: { time: "O(N)", space: "O(1)" },
    solutionExplanation: "XOR all numbers in array together; duplicate numbers cancel out to 0."
  }
];
