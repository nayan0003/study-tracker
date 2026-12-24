// slug: [time complexity, Python code]
const SOLUTIONS = {
 "two-sum": [
  "O(n)",
  "class Solution:\n    def twoSum(self, nums, target):\n        seen = {}\n        for i, x in enumerate(nums):\n            if target - x in seen:\n                return [seen[target - x], i]\n            seen[x] = i"
 ],
 "add-two-numbers": [
  "O(n)",
  "class Solution:\n    def addTwoNumbers(self, l1, l2):\n        head = tail = ListNode()\n        carry = 0\n        while l1 or l2 or carry:\n            if l1: carry, l1 = carry + l1.val, l1.next\n            if l2: carry, l2 = carry + l2.val, l2.next\n            carry, digit = divmod(carry, 10)\n            tail.next = tail = ListNode(digit)\n        return head.next"
 ],
 "palindrome-number": [
  "O(log n)",
  "class Solution:\n    def isPalindrome(self, x):\n        return str(x) == str(x)[::-1]"
 ],
 "valid-palindrome": [
  "O(n)",
  "class Solution:\n    def isPalindrome(self, s):\n        t = [c.lower() for c in s if c.isalnum()]\n        return t == t[::-1]"
 ],
 "contains-duplicate": [
  "O(n)",
  "class Solution:\n    def containsDuplicate(self, nums):\n        return len(set(nums)) < len(nums)"
 ],
 "move-zeroes": [
  "O(n)",
  "class Solution:\n    def moveZeroes(self, nums):\n        k = 0\n        for i in range(len(nums)):\n            if nums[i]:\n                nums[k], nums[i] = nums[i], nums[k]\n                k += 1"
 ],
 "valid-anagram": [
  "O(n)",
  "class Solution:\n    def isAnagram(self, s, t):\n        return Counter(s) == Counter(t)"
 ],
 "best-time-to-buy-and-sell-stock": [
  "O(n)",
  "class Solution:\n    def maxProfit(self, prices):\n        low, best = prices[0], 0\n        for p in prices:\n            low = min(low, p)\n            best = max(best, p - low)\n        return best"
 ],
 "valid-parentheses": [
  "O(n)",
  "class Solution:\n    def isValid(self, s):\n        pairs, stack = {')': '(', ']': '[', '}': '{'}, []\n        for c in s:\n            if c not in pairs:\n                stack.append(c)\n            elif not stack or stack.pop() != pairs[c]:\n                return False\n        return not stack"
 ],
 "binary-search": [
  "O(log n)",
  "class Solution:\n    def search(self, nums, target):\n        i = bisect_left(nums, target)\n        return i if i < len(nums) and nums[i] == target else -1"
 ],
 "reverse-linked-list": [
  "O(n)",
  "class Solution:\n    def reverseList(self, head):\n        prev = None\n        while head:\n            head.next, prev, head = prev, head, head.next\n        return prev"
 ],
 "merge-two-sorted-lists": [
  "O(n + m)",
  "class Solution:\n    def mergeTwoLists(self, a, b):\n        head = tail = ListNode()\n        while a and b:\n            if a.val > b.val:\n                a, b = b, a\n            tail.next = tail = a\n            a = a.next\n        tail.next = a or b\n        return head.next"
 ],
 "plus-one": [
  "O(n)",
  "class Solution:\n    def plusOne(self, digits):\n        return [int(c) for c in str(int(''.join(map(str, digits))) + 1)]"
 ],
 "majority-element": [
  "O(n)",
  "class Solution:\n    def majorityElement(self, nums):\n        return Counter(nums).most_common(1)[0][0]"
 ],
 "climbing-stairs": [
  "O(n)",
  "class Solution:\n    def climbStairs(self, n):\n        a, b = 1, 1\n        for _ in range(n - 1):\n            a, b = b, a + b\n        return b"
 ],
 "3sum": [
  "O(n²)",
  "class Solution:\n    def threeSum(self, nums):\n        nums.sort()\n        res = []\n        for i, x in enumerate(nums):\n            if i and x == nums[i - 1]:\n                continue\n            l, r = i + 1, len(nums) - 1\n            while l < r:\n                s = x + nums[l] + nums[r]\n                if s < 0: l += 1\n                elif s > 0: r -= 1\n                else:\n                    res.append([x, nums[l], nums[r]])\n                    l += 1\n                    while l < r and nums[l] == nums[l - 1]:\n                        l += 1\n        return res"
 ],
 "container-with-most-water": [
  "O(n)",
  "class Solution:\n    def maxArea(self, h):\n        l, r, best = 0, len(h) - 1, 0\n        while l < r:\n            best = max(best, (r - l) * min(h[l], h[r]))\n            if h[l] < h[r]: l += 1\n            else: r -= 1\n        return best"
 ],
 "longest-substring-without-repeating-characters": [
  "O(n)",
  "class Solution:\n    def lengthOfLongestSubstring(self, s):\n        last, start, best = {}, 0, 0\n        for i, c in enumerate(s):\n            start = max(start, last.get(c, -1) + 1)\n            last[c] = i\n            best = max(best, i - start + 1)\n        return best"
 ],
 "group-anagrams": [
  "O(n · k log k)",
  "class Solution:\n    def groupAnagrams(self, strs):\n        groups = defaultdict(list)\n        for w in strs:\n            groups[''.join(sorted(w))].append(w)\n        return list(groups.values())"
 ],
 "product-of-array-except-self": [
  "O(n)",
  "class Solution:\n    def productExceptSelf(self, nums):\n        res, left, right = [1] * len(nums), 1, 1\n        for i in range(len(nums)):\n            res[i] *= left\n            res[~i] *= right\n            left *= nums[i]\n            right *= nums[~i]\n        return res"
 ],
 "search-in-rotated-sorted-array": [
  "O(log n)",
  "class Solution:\n    def search(self, nums, target):\n        l, r = 0, len(nums) - 1\n        while l <= r:\n            m = (l + r) // 2\n            if nums[m] == target:\n                return m\n            if nums[l] <= nums[m]:\n                if nums[l] <= target < nums[m]: r = m - 1\n                else: l = m + 1\n            else:\n                if nums[m] < target <= nums[r]: l = m + 1\n                else: r = m - 1\n        return -1"
 ],
 "daily-temperatures": [
  "O(n)",
  "class Solution:\n    def dailyTemperatures(self, t):\n        res, stack = [0] * len(t), []\n        for i, x in enumerate(t):\n            while stack and t[stack[-1]] < x:\n                j = stack.pop()\n                res[j] = i - j\n            stack.append(i)\n        return res"
 ],
 "merge-intervals": [
  "O(n log n)",
  "class Solution:\n    def merge(self, intervals):\n        res = []\n        for s, e in sorted(intervals):\n            if res and s <= res[-1][1]:\n                res[-1][1] = max(res[-1][1], e)\n            else:\n                res.append([s, e])\n        return res"
 ],
 "remove-nth-node-from-end-of-list": [
  "O(n)",
  "class Solution:\n    def removeNthFromEnd(self, head, n):\n        dummy = ListNode(0, head)\n        fast = slow = dummy\n        for _ in range(n):\n            fast = fast.next\n        while fast.next:\n            fast, slow = fast.next, slow.next\n        slow.next = slow.next.next\n        return dummy.next"
 ],
 "binary-tree-level-order-traversal": [
  "O(n)",
  "class Solution:\n    def levelOrder(self, root):\n        res, level = [], [root] if root else []\n        while level:\n            res.append([n.val for n in level])\n            level = [c for n in level for c in (n.left, n.right) if c]\n        return res"
 ],
 "number-of-islands": [
  "O(rows · cols)",
  "class Solution:\n    def numIslands(self, grid):\n        land = {(r, c) for r, row in enumerate(grid) for c, v in enumerate(row) if v == '1'}\n        count = 0\n        while land:\n            stack = [land.pop()]\n            count += 1\n            while stack:\n                r, c = stack.pop()\n                for p in ((r+1, c), (r-1, c), (r, c+1), (r, c-1)):\n                    if p in land:\n                        land.remove(p)\n                        stack.append(p)\n        return count"
 ],
 "kth-largest-element-in-an-array": [
  "O(n log k)",
  "class Solution:\n    def findKthLargest(self, nums, k):\n        return nlargest(k, nums)[-1]"
 ],
 "house-robber": [
  "O(n)",
  "class Solution:\n    def rob(self, nums):\n        skip = take = 0\n        for x in nums:\n            skip, take = take, max(take, skip + x)\n        return take"
 ],
 "coin-change": [
  "O(amount · coins)",
  "class Solution:\n    def coinChange(self, coins, amount):\n        dp = [0] + [float('inf')] * amount\n        for c in coins:\n            for a in range(c, amount + 1):\n                dp[a] = min(dp[a], dp[a - c] + 1)\n        return dp[amount] if dp[amount] <= amount else -1"
 ]
};
