// EDIT YOUR PLAN HERE. One line = one day, written as "Title|link ending"
const START = '2026-12-25';
const LC = 'https://leetcode.com/problems/';
const GML = 'https://developers.google.com/machine-learning/crash-course/';
const SK = 'https://scikit-learn.org/stable/modules/';
const KA = 'https://www.khanacademy.org/math/statistics-probability/';
const FPP = 'https://otexts.com/fpp3/';
const SPARK = 'https://spark.apache.org/docs/latest/';
const HDP = 'https://hadoop.apache.org/docs/stable/';

// hours per day (total 8), revise = how many days back to revise
const PLAN = {
pradnya: {
  revise: [1, 3, 7],
  hours: { DSA: 2, SQL: 1.5, ML: 1.5, 'Advance Analytics': 0.75, 'Big Data Tech': 0.75, Revision: 1.5 },
  DSA: [LC, [
    'Two pointers: Two Sum|two-sum/', 'Basic math: Palindrome Number|palindrome-number/',
    'Two pointers: Valid Palindrome|valid-palindrome/', 'Arrays: Contains Duplicate|contains-duplicate/',
    'Two pointers: Move Zeroes|move-zeroes/', 'Strings: Valid Anagram|valid-anagram/',
    'Arrays: Best Time to Buy and Sell Stock|best-time-to-buy-and-sell-stock/', 'Stack: Valid Parentheses|valid-parentheses/',
    'Binary search|binary-search/', 'Linked list: Reverse|reverse-linked-list/',
    'Linked list: Merge Two Sorted|merge-two-sorted-lists/', 'Math: Plus One|plus-one/',
    'Arrays: Majority Element|majority-element/', 'DP: Climbing Stairs|climbing-stairs/']],
  DSA2: [LC, ['Basic math: Add Two Numbers|add-two-numbers/']],
  SQL: [LC, [
    'WHERE|recyclable-and-low-fat-products/', 'NULL handling|find-customer-referee/', 'Filtering|big-countries/',
    'DISTINCT|article-views-i/', 'String length|invalid-tweets/', 'LEFT JOIN|replace-employee-id-with-the-unique-identifier/',
    'INNER JOIN|product-sales-analysis-i/', 'JOIN + NULL|customer-who-visited-but-did-not-make-any-transactions/',
    'Self join|rising-temperature/', 'Combine tables|combine-two-tables/', 'GROUP BY|classes-more-than-5-students/',
    'Aggregates|game-play-analysis-i/', 'Duplicates|duplicate-emails/', 'Subquery|second-highest-salary/']],
  ML: [GML, [
    'Linear regression|linear-regression', 'Logistic regression|logistic-regression', 'Classification|classification',
    'Numerical data|numerical-data', 'Categorical data|categorical-data', 'Overfitting|overfitting',
    'Neural networks|neural-networks', 'Embeddings|embeddings', 'LLM basics|llm', 'Production ML|production-ml-systems',
    'Fairness|fairness']],
  'Advance Analytics': [KA, [
    'Summarizing data|summarizing-quantitative-data', 'Distributions|modeling-distributions-of-data',
    'Relationships|describing-relationships-quantitative-data', 'Probability|probability-library',
    'Random variables|random-variables-stats-library', 'Sampling|sampling-distributions-library',
    'Confidence intervals|confidence-intervals-one-sample', 'Significance tests|significance-tests-one-sample']],
  'Big Data Tech': [HDP, [
    'HDFS design|hadoop-project-dist/hadoop-hdfs/HdfsDesign.html',
    'MapReduce|hadoop-mapreduce-client/hadoop-mapreduce-client-core/MapReduceTutorial.html',
    'YARN|hadoop-yarn/hadoop-yarn-site/YARN.html']]
},
nayan: {
  revise: [3],
  hours: { DSA: 2.5, SQL: 1.5, ML: 1.5, 'Advance Analytics': 1, 'Big Data Tech': 1, Revision: 0.5 },
  DSA: [LC, [
    'Two pointers: 3Sum|3sum/', 'Two pointers: Container With Most Water|container-with-most-water/',
    'Sliding window: Longest Substring|longest-substring-without-repeating-characters/', 'Hashing: Group Anagrams|group-anagrams/',
    'Prefix: Product Except Self|product-of-array-except-self/', 'Binary search: Rotated Array|search-in-rotated-sorted-array/',
    'Stack: Daily Temperatures|daily-temperatures/', 'Intervals: Merge|merge-intervals/',
    'Linked list: Remove Nth Node|remove-nth-node-from-end-of-list/', 'Trees: Level Order|binary-tree-level-order-traversal/',
    'Graphs: Number of Islands|number-of-islands/', 'Heap: Kth Largest|kth-largest-element-in-an-array/',
    'DP: House Robber|house-robber/', 'DP: Coin Change|coin-change/']],
  SQL: [LC, [
    'Nth highest|nth-highest-salary/', 'Ranking|rank-scores/', 'Consecutive rows|consecutive-numbers/',
    'Top per group|department-highest-salary/', 'Manager join|managers-with-at-least-5-direct-reports/',
    'Conditional rate|confirmation-rate/', 'Monthly aggregates|monthly-transactions-i/', 'Retention|game-play-analysis-iv/',
    'Window sum|restaurant-growth/', 'Median-style logic|investments-in-2016/', 'Friend counts|friend-requests-ii-who-has-the-most-friends/',
    'Swap rows|exchange-seats/', 'Tree nodes|tree-node/', 'Top 3 per group|department-top-three-salaries/']],
  ML: [SK, [
    'Linear models|linear_model.html', 'Trees|tree.html', 'Ensembles|ensemble.html', 'SVM|svm.html',
    'Nearest neighbours|neighbors.html', 'Naive Bayes|naive_bayes.html', 'Preprocessing|preprocessing.html',
    'Cross validation|cross_validation.html', 'Metrics|model_evaluation.html', 'Tuning|grid_search.html',
    'Feature selection|feature_selection.html', 'Pipelines|compose.html', 'Clustering|clustering.html', 'PCA|decomposition.html']],
  'Advance Analytics': [FPP, [
    'Time series graphics|graphics.html', 'Decomposition|decomposition.html', 'Forecasting toolbox|toolbox.html',
    'Regression|regression.html', 'Exponential smoothing|expsmooth.html', 'ARIMA|arima.html', 'Dynamic regression|dynamic.html']],
  'Big Data Tech': [SPARK, [
    'Quick start|quick-start.html', 'RDDs|rdd-programming-guide.html', 'Spark SQL|sql-programming-guide.html',
    'Data sources|sql-data-sources.html', 'Cluster mode|cluster-overview.html', 'Submitting apps|submitting-applications.html',
    'Tuning|tuning.html', 'SQL performance|sql-performance-tuning.html', 'Job scheduling|job-scheduling.html',
    'Monitoring|monitoring.html', 'MLlib|ml-guide.html']]
}};

// Video for each problem (NeetCode on YouTube): 'problem': 'video id'
const VIDEOS = {
  'two-sum': 'KLlXCFG5TnA',
  'add-two-numbers': 'wgFPrzTjm7s',
  'palindrome-number': 'yubRKwixN-U',
  'valid-palindrome': 'jJXJ16kPFWg',
  'contains-duplicate': '3OamzN90kPg',
  'move-zeroes': 'aayNRwUN3Do',
  'valid-anagram': '9UtInBqnCgA',
  'best-time-to-buy-and-sell-stock': '1pkOgXD63yU',
  'valid-parentheses': 'WTzjTskDFMg',
  'binary-search': 's4DPM8ct1pI',
  'reverse-linked-list': 'G0_I-ZF0S38',
  'merge-two-sorted-lists': 'XIdigk956u0',
  'plus-one': 'jIaA8boiG1s',
  'majority-element': '7pnhv842keE',
  'climbing-stairs': 'Y0lT9Fck7qI',
};

// Builds the task list for one person on one date
function tasksFor(id, date) {
  const p = PLAN[id];
  const n = Math.round((Date.parse(date) - Date.parse(START)) / 86400000);
  if (n < 0 || n >= p.DSA[1].length) return [];
  const pick = (key, i) => {
    if (!p[key]) return null;
    const [base, list] = p[key];
    if (key === 'DSA2' && i >= list.length) return null;
    const [title, end] = list[i % list.length].split('|'); // short lists repeat
    return [title, base + end];
  };
  return Object.entries(p.hours).map(([name, hours]) => {
    let items = [pick(name, n), name === 'DSA' && pick('DSA2', n)];
    if (name === 'Revision') {
      items = p.revise.filter(back => n >= back).flatMap(back =>
        [pick('DSA', n - back), pick('DSA2', n - back), pick('SQL', n - back)]);
      if (!items.length) items = [["Re-read today's notes", '']];
    }
    return { name, hours, items: items.filter(Boolean) };
  });
}
