// Original local Python challenges. The test harness executes only on the learner's
// own machine; it is not an in-browser sandbox or a hidden-test judge.
const ch=(id,requires,level,title,prompt,args,solution,tests,hint,complexity)=>({id,requires:[requires],level,title,prompt,args,solution,tests,hint,complexity});
export const CODING_CHALLENGES=[
ch("ch01","execution-02",1,"Shift total","Return the total of two nonnegative shift counts.","morning, evening","return morning + evening",[[[8,5],13],[[0,4],4],[[0,0],0]],"Add both inputs; don't hard-code a number.","O(1) operations."),
ch("ch02","representation-03",1,"Text counts","Convert two valid integer strings and return their numeric sum.","a, b","return int(a) + int(b)",[[["7","6"],13],[["0","12"],12],[["-4","5"],1]],"Convert each input before adding.","O(len(a)+len(b)) character processing, ignoring arbitrary-precision arithmetic."),
ch("ch03","variables-04",1,"Inventory update","Return remaining stock after a delivery and a shipment. Inputs are nonnegative and shipment never exceeds available stock.","stock, delivered, shipped","return stock + delivered - shipped",[[[3,8,5],6],[[0,0,0],0],[[10,1,11],0]],"Use the earlier stock value in the update.","O(1) arithmetic operations."),
ch("ch04","operators-05",1,"Full boxes","Return the number of full boxes of capacity k that can be packed from n items (n >= 0, k > 0).","n, k","return n // k",[[[17,5],3],[[0,5],0],[[12,4],3]],"Use floor division.","O(1) arithmetic operations."),
ch("ch05","operators-05",1,"Pages needed","Return the number of pages needed for n records, at most k per page (n >= 0, k > 0).","n, k","return (n + k - 1) // k",[[[13,5],3],[[0,5],0],[[10,5],2]],"A nonempty remainder needs another page.","O(1) arithmetic operations."),
ch("ch06","boolean-06",1,"Release gate","Return True only if count meets minimum and the quality flag is True.","count, minimum, quality","return count >= minimum and quality",[[[4,4,true],true],[[7,4,false],false],[[3,4,true],false]],"Both predicates must hold.","O(1)."),
ch("ch07","conditions-07",1,"Temperature band","Return 'cold' below 10, 'normal' from 10 through 25, and 'hot' above 25.","reading","if reading < 10:\n    return 'cold'\nif reading <= 25:\n    return 'normal'\nreturn 'hot'",[[[9],"cold"],[[10],"normal"],[[25],"normal"],[[26],"hot"]],"Test boundaries before writing the branches.","O(1)."),
ch("ch08","loops-08",1,"Count valid readings","Count readings strictly greater than limit. An empty list returns zero.","readings, limit","count = 0\nfor x in readings:\n    if x > limit:\n        count += 1\nreturn count",[[[[2,6,8],5],2],[[[],0],0],[[[5,5],5],0]],"Initialize a counter once; increment on a match.","O(n) time, O(1) extra space."),
ch("ch09","loops-08",1,"Sum positive amounts","Return the sum of only positive amounts, including duplicates.","amounts","total = 0\nfor x in amounts:\n    if x > 0:\n        total += x\nreturn total",[[[[2,-3,4]],6],[[[]],0],[[[-3,0]],0]],"Track an accumulator across the loop.","O(n) time, O(1) extra space."),
ch("ch10","collections-09",1,"First and last","Return a two-item list containing the first and last item, or an empty list for empty input.","items","if not items:\n    return []\nreturn [items[0], items[-1]]",[[[[1,5,9]],[1,9]],[[[]],[]],[[[3]],[3,3]]],"Check emptiness before indexing.","O(1) time and extra space."),
ch("ch11","collections-09",2,"Reverse identifier","Return the characters of a string in reverse order.","text","return text[::-1]",[[["lab"],"bal"],[[""],""],[["a"],"a"],[["a b"],"b a"]],"A slice with step -1 reverses a sequence.","O(n) time and output space."),
ch("ch12","references-10",2,"Safe extra reading","Return a new list with the extra reading appended, without changing the source list.","source, extra","result = source.copy()\nresult.append(extra)\nreturn result",[[[[2,3],4],[2,3,4]],[[[],7],[7]],[[[1],1],[1,1]]],"Make a new outer list before mutating it.","O(n) time and output space."),
ch("ch13","functions-11",2,"Clamp a value","Return low if x is below low, high if above high, otherwise x. low <= high.","x, low, high","return max(low, min(x, high))",[[[2,4,8],4],[[10,4,8],8],[[6,4,8],6]],"Think about the output contract for all three cases.","O(1)."),
ch("ch14","exceptions-12",2,"Parse optional count","Return an integer for valid integer text, otherwise None.","text","try:\n    return int(text)\nexcept ValueError:\n    return None",[[["8"],8],[["bad"],null],[["0"],0],[["-2"],-2]],"Catch the specific conversion error.","O(n) character processing, ignoring arbitrary-precision arithmetic."),
ch("ch15","modules-13",2,"Batch totals","Convert valid integer strings to numbers; skip invalid text and return the sum.","rows","total = 0\nfor text in rows:\n    try:\n        total += int(text)\n    except ValueError:\n        continue\nreturn total",[[[["4","bad","6"]],10],[[[]],0],[[["0","-3"]],-3]],"Separate parsing success from the accumulation.","Linear in total input characters under bounded integers."),
ch("ch16","growth-14",2,"Distinct index pairs","For n items, return the number of unordered pairs of distinct indices (n >= 0), without enumerating pairs.","n","return n * (n-1) // 2",[[[4],6],[[0],0],[[1],0],[[10],45]],"Each pair can be ordered in two ways; divide by two.","O(1) arithmetic operations versus quadratic enumeration."),
ch("ch17","arrays-15",2,"First occurrence","Return the index of the first occurrence of target, or -1 if absent.","items, target","for i, x in enumerate(items):\n    if x == target:\n        return i\nreturn -1",[[[[3,2,2],2],1],[[[],5],-1],[[[1,2],3],-1]],"Track the index as well as the value.","O(n) time, O(1) extra space."),
ch("ch18","arrays-15",2,"Longest equal run","Return the length of the longest contiguous run of equal values. Empty input gives 0.","items","best = run = 0\nprevious = None\nfor x in items:\n    run = run + 1 if run and x == previous else 1\n    best = max(best, run)\n    previous = x\nreturn best",[[[[1,1,2,2,2,1]],3],[[[]],0],[[[4]],1]],"Maintain the current run and best run separately.","O(n) time, O(1) extra space."),
ch("ch19","hashing-16",2,"First repeated reading","Return the first item whose second occurrence is encountered during a left-to-right scan, or None.","items","seen = set()\nfor x in items:\n    if x in seen:\n        return x\n    seen.add(x)\nreturn None",[[[[2,1,2,1]],2],[[[]],null],[[[1,2,3]],null]],"Store earlier values; check before adding.","Expected O(n) time, O(n) extra space."),
ch("ch20","hashing-16",2,"Frequency winner","Return the most frequent integer, breaking ties by smaller value. Empty input returns None.","items","from collections import Counter\ncounts = Counter(items)\nreturn min(counts, key=lambda x: (-counts[x], x)) if counts else None",[[[[4,2,4,2]],2],[[[]],null],[[[9,9,1]],9]],"Count once, then compare frequency and tie-break key.","Expected O(n) time, O(n) extra space."),
ch("ch21","hashing-16",3,"Complement pair","Return True if two distinct indices sum to target.","items, target","seen = set()\nfor x in items:\n    if target-x in seen:\n        return True\n    seen.add(x)\nreturn False",[[[[2,7,3],9],true],[[[5],10],false],[[[5,5],10],true],[[[],0],false]],"Look for target minus x among previous items.","Expected O(n) time, O(n) extra space."),
ch("ch22","stack-17",2,"Undo counter","Apply commands 'add' (+1) and 'undo' (remove one preceding un-undone add, if any). Return the final number of active adds.","commands","stack = []\nfor cmd in commands:\n    if cmd == 'add':\n        stack.append(1)\n    elif stack:\n        stack.pop()\nreturn len(stack)",[[[["add","add","undo"]],1],[[["undo"]],0],[[[]],0]],"Use LIFO behavior; an integer counter is also enough for this simplified contract.","O(n) time, O(n) space for a stack; O(1) space possible."),
ch("ch23","stack-17",3,"Balanced delimiters","Check a string containing only (), [] and {} for correctly nested matching delimiters.","text","stack = []\npairs = {')':'(', ']':'[', '}':'{'}\nfor x in text:\n    if x in '([{':\n        stack.append(x)\n    elif not stack or stack.pop() != pairs[x]:\n        return False\nreturn not stack",[[["([])"],true],[["([)]"],false],[[""],true],[["("],false]],"The most recent opening delimiter must match the next closing delimiter.","O(n) time, O(n) extra space."),
ch("ch24","linked-18",3,"Follow references","A list next_index gives each node's successor index or -1. Start at head (valid index or -1). Return the number of distinct nodes reached, stopping before a repeated node.","next_index, head","seen = set()\nwhile head != -1 and head not in seen:\n    seen.add(head)\n    head = next_index[head]\nreturn len(seen)",[[[[1,2,-1],0],3],[[[1,0],0],2],[[[],-1],0]],"Track visited nodes to handle cycles.","O(n) time and space."),
ch("ch25","search-sort-19",2,"Insertion boundary","For a sorted integer list, return the first index whose value is at least target, or len(items) if none.","items, target","lo, hi = 0, len(items)\nwhile lo < hi:\n    mid = (lo + hi)//2\n    if items[mid] < target:\n        lo = mid + 1\n    else:\n        hi = mid\nreturn lo",[[[[1,3,3,9],3],1],[[[],1],0],[[[2,4],8],2]],"Maintain a half-open candidate interval; don't exit early on equality.","O(log n) time, O(1) extra space."),
ch("ch26","search-sort-19",2,"Sort readings","Return a new ascending list, preserving duplicates and leaving the original unchanged.","items","return sorted(items)",[[[[3,1,3,2]],[1,2,3,3]],[[[]],[]],[[[-2,0,-3]],[-3,-2,0]]],"Use sorted instead of in-place sort.","Python sorting worst-case O(n log n), O(n) output space."),
ch("ch27","recursion-20",3,"Recursive digit sum","Return the sum of decimal digits of a nonnegative integer.","n","if n < 10:\n    return n\nreturn n % 10 + solve(n // 10)",[[[123],6],[[0],0],[[9005],14]],"Separate the last digit and recurse on the remaining prefix.","O(d) recursive calls and stack frames for d digits."),
ch("ch28","trees-21",3,"Smallest k priorities","Return the k smallest values in ascending order. 0 <= k <= len(items).","items, k","from heapq import nsmallest\nreturn nsmallest(k, items)",[[[[5,2,7,1],2],[1,2]],[[[3,3,1],3],[1,3,3]],[[[2],0],[]]],"A heap can keep only the best k candidates.","Typical bounded-heap approach O(n log k), O(k) space; sorting may be used for large k."),
ch("ch29","graphs-22",3,"Reachable stations","Given a list of adjacency lists and a valid start index, return the number of nodes reachable from start.","graph, start","from collections import deque\nseen = {start}\nq = deque([start])\nwhile q:\n    for v in graph[q.popleft()]:\n        if v not in seen:\n            seen.add(v)\n            q.append(v)\nreturn len(seen)",[[[[[1],[2],[0],[]],0],3],[[[[],[]],1],1],[[[[1,2],[],[]],0],3]],"A queue and visited set avoid cycles.","O(V+E) time and O(V) extra space for reachable graph."),
ch("ch30","vectors-23",2,"Weighted score","Return the dot product of two equal-length integer vectors.","x, w","return sum(a*b for a,b in zip(x,w))",[[[[2,4],[3,1]],10],[[[],[]],0],[[[-2,3],[2,2]],2]],"Multiply corresponding components, then sum.","O(n) time, O(1) auxiliary space for a generator.")
];
// The generated file runs a visible test bank in local Python. No remote calls.
export function challengeScript(task,source=""){
 const body=source.trim()?source:"raise NotImplementedError('Write your solution here')";
 const code="def solve("+task.args+"):\n"+body.split("\n").map(s=>"    "+s).join("\n");
 const fixture=JSON.stringify(JSON.stringify(task.tests));
 return (task.provenance?"# Adapted test fixtures: "+task.provenance.url+"\n"+"# The MIT License (MIT)\n# \n# Copyright (c) 2014, 2019, 2021 Exercism\n# \n# Permission is hereby granted, free of charge, to any person obtaining a copy\n# of this software and associated documentation files (the \"Software\"), to deal\n# in the Software without restriction, including without limitation the rights\n# to use, copy, modify, merge, publish, distribute, sublicense, and/or sell\n# copies of the Software, and to permit persons to whom the Software is\n# furnished to do so, subject to the following conditions:\n# \n# The above copyright notice and this permission notice shall be included in all\n# copies or substantial portions of the Software.\n# \n# THE SOFTWARE IS PROVIDED \"AS IS\", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR\n# IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,\n# FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE\n# AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER\n# LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,\n# OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE\n# SOFTWARE.\n":"")+"# Learning local coding challenge: "+task.title+"\n# "+task.prompt+"\n# Edit solve(), then run this file with Python 3. These are visible tests.\n# Run only your own trusted code locally; this is not a security sandbox.\n"+code+"\n\nimport json, copy\ntests = json.loads("+fixture+")\npassed = 0\nfor i, (args, expected) in enumerate(tests, 1):\n    original = copy.deepcopy(args)\n    try:\n        actual = solve(*args)\n        ok = actual == expected and args == original\n        if ok: passed += 1\n        print(('PASS' if ok else 'FAIL') + f' case {i}: expected {expected!r}, got {actual!r}')\n        if args != original: print('  Input mutated; this contract preserves inputs.')\n    except Exception as error:\n        print(f'FAIL case {i}: {type(error).__name__}: {error}')\nprint(f'Passed {passed}/{len(tests)} visible tests')\nraise SystemExit(0 if passed == len(tests) else 1)\n";
}

CODING_CHALLENGES.push(
ch("ch31","probability-24",2,"Observed failure rate","Given a nonempty list of Boolean failure flags, return the proportion of True values.","flags","return sum(flags) / len(flags)",[[[[true,false,true,false]],0.5],[[[false]],0],[[[true,true]],1]],"Count actual events and divide by all observations.","O(n) time, O(1) extra space."),
ch("ch32","dsa-review-25",3,"Count complement pairs","Return the number of distinct unordered index pairs whose values sum to target. Repeated values count by index.","items, target","from collections import Counter\nseen = Counter()\npairs = 0\nfor x in items:\n    pairs += seen[target-x]\n    seen[x] += 1\nreturn pairs",[[[[2,2,2],4],3],[[[1,2,3,4],5],2],[[[],0],0]],"Use counts rather than just presence.","Expected O(n) time and O(n) extra space."),
ch("ch33","window-26",3,"Peak fixed window","Return the maximum sum of any k consecutive integers, with 1 <= k <= len(items). Values may be negative.","items, k","window = sum(items[:k])\nbest = window\nfor i in range(k,len(items)):\n    window += items[i] - items[i-k]\n    best = max(best,window)\nreturn best",[[[[2,5,1,4],2],7],[[[-5,-2,-3],2],-5],[[[2],1],2]],"Initialize from the first window, not zero.","O(n) time, O(1) working space excluding the initial slice (O(k))."),
ch("ch34","window-26",3,"Sorted pair","Given a sorted integer list, return True if two distinct indices sum to target; use opposite ends.","items, target","lo, hi = 0, len(items)-1\nwhile lo < hi:\n    total = items[lo] + items[hi]\n    if total == target: return True\n    if total < target: lo += 1\n    else: hi -= 1\nreturn False",[[[[1,3,7,9],10],true],[[[2],4],false],[[[1,3],8],false]],"If the sum is too small, increase the smaller value.","O(n) time, O(1) extra space."),
ch("ch35","prefix-27",3,"Many range totals","Return one sum per half-open query [l,r) over items. Query boundaries satisfy 0 <= l <= r <= len(items).","items, queries","prefix = [0]\nfor x in items: prefix.append(prefix[-1]+x)\nreturn [prefix[r]-prefix[l] for l,r in queries]",[[[[2,4,1],[[0,2],[1,3],[2,2]]],[6,5,0]],[[[],[[0,0]]],[0]],[[[5],[]],[]]],"Start prefix with zero so ranges beginning at zero work.","O(n+q) time, O(n) working space plus output."),
ch("ch36","greedy-28",3,"Maximum compatible jobs","Return maximum count of nonoverlapping half-open intervals [start,end), with start < end. Intervals may be unsorted.","jobs","end = None\ncount = 0\nfor a,b in sorted(jobs,key=lambda x:x[1]):\n    if end is None or a >= end:\n        count += 1\n        end = b\nreturn count",[[[[[0,4],[1,2],[2,3],[3,5]]],3],[[[]],0],[[[[-5,-2],[-2,0]]],2]],"Choose the compatible interval that ends earliest.","O(n log n) time, O(n) space for sorting copy."),
ch("ch37","backtracking-29",4,"Feasible subsets","Count all index subsets whose nonnegative costs sum to at most budget (budget >= 0). Include the empty subset.","costs, budget","def visit(i, used):\n    if used > budget: return 0\n    if i == len(costs): return 1\n    return visit(i+1,used)+visit(i+1,used+costs[i])\nreturn visit(0,0)",[[[[2,3,5],5],5],[[[],0],1],[[[0,0],0],4]],"Branch into include/exclude; prune only when the remaining positive costs cannot fix an over-budget prefix.","Worst-case O(2^n) time, O(n) stack."),
ch("ch38","dp-30",3,"Ways to reach n","Return the number of sequences of steps of length 1 or 2 that sum to n (n >= 0), with one empty route for n=0.","n","a,b = 1,1\nfor _ in range(n):\n    a,b = b,a+b\nreturn a",[[[0],1],[[1],1],[[5],8],[[8],34]],"Each route ends in a step of 1 or 2; keep the previous two counts.","O(n) arithmetic operations, O(1) stored integers (integer bit size grows)."),
ch("ch39","dp-30",4,"Minimum coins","Given positive integer coin values and nonnegative amount, return minimum number of coins needed with unlimited reuse, or -1 if impossible.","coins, amount","dp = [0]+[amount+1]*amount\nfor x in range(1,amount+1):\n    for c in coins:\n        if c <= x: dp[x] = min(dp[x],1+dp[x-c])\nreturn dp[amount] if dp[amount] <= amount else -1",[[[[1,3,4],6],2],[[[2],3],-1],[[[],0],0]],"Define dp[x] as minimum coins for amount x; use unreachable sentinel.","O(amount × number of coins) time, O(amount) space."),
ch("ch40","weighted-31",4,"Cheapest transfer","Given adjacency lists of [neighbor, nonnegative_weight] pairs, return minimum distance from start to goal, or None if unreachable.","graph, start, goal","import heapq\ndist = {start:0}\nq = [(0,start)]\nwhile q:\n    d,u = heapq.heappop(q)\n    if d != dist[u]: continue\n    if u == goal: return d\n    for v,w in graph[u]:\n        nd = d+w\n        if nd < dist.get(v,float('inf')):\n            dist[v] = nd\n            heapq.heappush(q,(nd,v))\nreturn None",[[[[[[1,6],[2,1]],[],[[1,2]]],0,1],3],[[[[],[]],0,1],null],[[[[]],0,0],0]],"Expand the smallest current distance; discard stale queue entries.","O((V+E) log(V+E)) time with lazy duplicate heap entries, O(V+E) auxiliary space."),
ch("ch41","sql-joins-32",3,"SQL totals by station","Rows are [station_id, amount]; stations are unique IDs with names. Return totals for matching names as sorted [name,total] pairs using an actual SQL join and GROUP BY.","rows, stations","import sqlite3\ndb = sqlite3.connect(':memory:')\ndb.executescript('CREATE TABLE r(id INT,qty INT); CREATE TABLE s(id INT,name TEXT);')\ndb.executemany('INSERT INTO r VALUES (?,?)',rows)\ndb.executemany('INSERT INTO s VALUES (?,?)',stations)\nreturn [list(x) for x in db.execute('SELECT name,SUM(qty) FROM r JOIN s USING(id) GROUP BY name ORDER BY name')]",[[[[[1,2],[1,4],[2,3]],[[1,"A"],[2,"B"]]],[["A",6],["B",3]]],[[[[3,5]],[[1,"A"]]],[]],[[[],[]],[]]],"Join by station ID, then group by station name.","Database cost depends on plan, cardinalities and indexes."),
ch("ch42","sql-windows-33",3,"SQL running totals","Amounts are ordered by their list index. Return the running totals using a SQL window function.","amounts","import sqlite3\ndb = sqlite3.connect(':memory:')\ndb.execute('CREATE TABLE r(i INT,qty INT)')\ndb.executemany('INSERT INTO r VALUES (?,?)',enumerate(amounts))\nreturn [r[0] for r in db.execute('SELECT SUM(qty) OVER (ORDER BY i ROWS UNBOUNDED PRECEDING) FROM r ORDER BY i')]",[[[[3,2,-1]],[3,5,4]],[[[]],[]],[[[0]],[0]]],"Use SUM(qty) OVER with a deterministic order and rows frame.","Plan-dependent; ordering can require sorting."),
ch("ch43","pipelines-34",3,"Retry-safe aggregation","Each event is [id, amount]. Repeated IDs have identical amounts. Return the sum counting each ID once.","events","return sum(dict(events).values())",[[[[["a",3],["a",3],["b",5]]],8],[[[]],0],[[[["a",0]]],0]],"Use the stable event ID as a key.","Expected O(n) time and O(n) space."),
ch("ch44","regression-36",2,"Batch linear predictions","Return affine predictions w*x+b for a list of scalar features.","features, w, b","return [w*x+b for x in features]",[[[[1,2,3],2,1],[3,5,7]],[[[],2,1],[]],[[[-2,0],3,-1],[-7,-1]]],"Apply the same coefficients to each feature.","O(n) time and output space."),
ch("ch45","loss-37",3,"Squared-error gradient","Given scalar w and a list of targets, return the integer sum of derivatives of (w-y)^2 with respect to w.","w, targets","return sum(2*(w-y) for y in targets)",[[[3,[1,5]],0],[[2,[1,1]],4],[[7,[]],0]],"Differentiate one example, then sum the contributions.","O(n) time and O(1) working space."),
ch("ch46","metrics-38",3,"Confusion counts","Given equally sized lists of binary labels and predictions (0 or 1), return [TP,FP,TN,FN].","actual, predicted","tp=fp=tn=fn=0\nfor a,p in zip(actual,predicted):\n    if a and p: tp+=1\n    elif p: fp+=1\n    elif a: fn+=1\n    else: tn+=1\nreturn [tp,fp,tn,fn]",[[[[1,0,0,1],[1,1,0,0]],[1,1,1,1]],[[[],[]],[0,0,0,0]],[[[0],[1]],[0,1,0,0]]],"Classify each actual/predicted pair into exactly one cell.","O(n) time, O(1) extra space."),
ch("ch47","neurons-41",2,"ReLU layer","Given values, apply ReLU independently and return the output list.","values","return [max(0,x) for x in values]",[[[[-3,0,2]],[0,0,2]],[[[]],[]],[[[5]],[5]]],"Keep positive values and clip negative values.","O(n) time and output space."),
ch("ch48","ranking-47",3,"Top-ranked document IDs","Given query and equal-dimensional document vectors, return the IDs (indices) of the k highest dot-product scores. Break ties by smaller index; 0<=k<=len(docs).","query, docs, k","scores = [sum(x*y for x,y in zip(query,d)) for d in docs]\nreturn sorted(range(len(docs)),key=lambda i:(-scores[i],i))[:k]",[[[[1,1],[[2,1],[1,2],[0,1]],2],[0,1]],[[[1],[],0],[]],[[[2],[[1],[3]],1],[1]]],"Compute scores and use a deterministic tie rule.","O(Nd+N log N) time, O(N) working space."),
ch("ch49","mcp-51",2,"Least-privilege intersection","Return sorted distinct requested string capabilities that appear in allowed.","requested, allowed","return sorted(set(requested)&set(allowed))",[[[["read","write","read"],["read"]],["read"]],[[[],["read"]],[]],[[["b","a"],["a","b"]],["a","b"]]],"Intersect two sets; never infer permission from a request.","Expected O(n+m+k log k) time, O(n+m) space."),
ch("ch50","cache-54",3,"LRU cache hits","Given integer requests and positive capacity, simulate an initially empty least-recently-used cache. Return number of hits; refresh recency on hits.","requests, capacity","from collections import OrderedDict\ncache = OrderedDict()\nhits = 0\nfor key in requests:\n    if key in cache:\n        hits += 1\n        cache.move_to_end(key)\n    else:\n        cache[key] = None\n        if len(cache)>capacity: cache.popitem(last=False)\nreturn hits",[[[[1,2,1,3,2],2],1],[[[],1],0],[[[1,1,1],1],2]],"Track recency separately from membership.","Expected O(n) time and O(capacity) space.")
);


// Adapted canonical test fixtures from Exercism (MIT). Original prompts and solutions.
/*
The MIT License (MIT)

Copyright (c) 2014, 2019, 2021 Exercism

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
*/
CODING_CHALLENGES.push(...[
  {
    "id": "ch51",
    "requires": [
      "loops-08",
      "operators-05"
    ],
    "level": 1,
    "title": "Compare two square calculations",
    "prompt": "For a positive integer n, subtract the sum of the squares of 1 through n from the square of their sum.",
    "args": "n",
    "solution": "total = 0\nsquares = 0\nfor i in range(1, n + 1):\n    total += i\n    squares += i * i\nreturn total * total - squares",
    "tests": [
      [
        [
          1
        ],
        0
      ],
      [
        [
          5
        ],
        170
      ],
      [
        [
          100
        ],
        25164150
      ]
    ],
    "hint": "Maintain two different running totals. Squaring a total is not the same as totaling squares.",
    "complexity": "O(n) arithmetic operations, O(1) auxiliary space (excluding integer size).",
    "provenance": {
      "source": "Exercism problem-specifications",
      "url": "https://github.com/exercism/problem-specifications/blob/2d081737e4914003f1b4c83781652c4b3fa0e3f5/exercises/difference-of-squares/canonical-data.json",
      "revision": "2d081737e4914003f1b4c83781652c4b3fa0e3f5",
      "cases": [
        "44f72ae6-31a7-437f-858d-2c0837adabb6",
        "005cb2bf-a0c8-46f3-ae25-924029f8b00b",
        "b1bf19de-9a16-41c0-a62b-1f02ecc0b036"
      ],
      "scope": "3 of 9 canonical cases; original prompt and solution; adapted to Learning's return-value harness",
      "license": "MIT"
    }
  },
  {
    "id": "ch52",
    "requires": [
      "loops-08",
      "collections-09",
      "representation-03"
    ],
    "level": 2,
    "title": "Digit power checksum",
    "prompt": "Given a nonnegative integer n, let k be its decimal digit count. Return True exactly when the sum of each digit raised to k equals n. Zero has one digit.",
    "args": "n",
    "solution": "digits = str(n)\nk = len(digits)\nreturn sum(int(d) ** k for d in digits) == n",
    "tests": [
      [
        [
          0
        ],
        true
      ],
      [
        [
          5
        ],
        true
      ],
      [
        [
          10
        ],
        false
      ],
      [
        [
          153
        ],
        true
      ],
      [
        [
          100
        ],
        false
      ],
      [
        [
          9474
        ],
        true
      ],
      [
        [
          9475
        ],
        false
      ],
      [
        [
          9926315
        ],
        true
      ],
      [
        [
          9926314
        ],
        false
      ]
    ],
    "hint": "Convert the number to decimal text to find its digits; convert each digit back before exponentiation.",
    "complexity": "O(k) digit visits; large-integer exponentiation and conversions add arithmetic cost.",
    "provenance": {
      "source": "Exercism problem-specifications",
      "url": "https://github.com/exercism/problem-specifications/blob/2d081737e4914003f1b4c83781652c4b3fa0e3f5/exercises/armstrong-numbers/canonical-data.json",
      "revision": "2d081737e4914003f1b4c83781652c4b3fa0e3f5",
      "cases": [
        "c1ed103c-258d-45b2-be73-d8c6d9580c7b",
        "579e8f03-9659-4b85-a1a2-d64350f6b17a",
        "2d6db9dc-5bf8-4976-a90b-b2c2b9feba60",
        "509c087f-e327-4113-a7d2-26a4e9d18283",
        "7154547d-c2ce-468d-b214-4cb953b870cf",
        "6bac5b7b-42e9-4ecb-a8b0-4832229aa103",
        "eed4b331-af80-45b5-a80b-19c9ea444b2e",
        "f971ced7-8d68-4758-aea1-d4194900b864",
        "7ee45d52-5d35-4fbd-b6f1-5c8cd8a67f18"
      ],
      "scope": "9 of 11 canonical cases; original prompt and solution; adapted to Learning's return-value harness",
      "license": "MIT"
    }
  },
  {
    "id": "ch53",
    "requires": [
      "collections-09",
      "loops-08"
    ],
    "level": 2,
    "title": "Overlapping digit windows",
    "prompt": "Return every consecutive substring of length k from a nonempty string of decimal digits, from left to right, including duplicate substrings and leading zeros. Assume 1 <= k <= len(text).",
    "args": "text, k",
    "solution": "return [text[i:i+k] for i in range(len(text)-k+1)]",
    "tests": [
      [
        [
          "1",
          1
        ],
        [
          "1"
        ]
      ],
      [
        [
          "12",
          1
        ],
        [
          "1",
          "2"
        ]
      ],
      [
        [
          "35",
          2
        ],
        [
          "35"
        ]
      ],
      [
        [
          "9142",
          2
        ],
        [
          "91",
          "14",
          "42"
        ]
      ],
      [
        [
          "777777",
          3
        ],
        [
          "777",
          "777",
          "777",
          "777"
        ]
      ],
      [
        [
          "918493904243",
          5
        ],
        [
          "91849",
          "18493",
          "84939",
          "49390",
          "93904",
          "39042",
          "90424",
          "04243"
        ]
      ]
    ],
    "hint": "Work out how many starting positions leave exactly k characters available.",
    "complexity": "O((n-k+1)k) time and output space.",
    "provenance": {
      "source": "Exercism problem-specifications",
      "url": "https://github.com/exercism/problem-specifications/blob/2d081737e4914003f1b4c83781652c4b3fa0e3f5/exercises/series/canonical-data.json",
      "revision": "2d081737e4914003f1b4c83781652c4b3fa0e3f5",
      "cases": [
        "7ae7a46a-d992-4c2a-9c15-a112d125ebad",
        "3143b71d-f6a5-4221-aeae-619f906244d2",
        "dbb68ff5-76c5-4ccd-895a-93dbec6d5805",
        "19bbea47-c987-4e11-a7d1-e103442adf86",
        "8e17148d-ba0a-4007-a07f-d7f87015d84c",
        "bd5b085e-f612-4f81-97a8-6314258278b0"
      ],
      "scope": "6 of 11 canonical cases; original prompt and solution; adapted to Learning's return-value harness",
      "license": "MIT"
    }
  },
  {
    "id": "ch54",
    "requires": [
      "collections-09",
      "hashing-16"
    ],
    "level": 2,
    "title": "Repeated letter detector",
    "prompt": "Return True if a phrase contains no repeated English letters, ignoring case, spaces and hyphens. Assume the input consists only of ASCII letters, spaces and hyphens.",
    "args": "phrase",
    "solution": "seen = set()\nfor c in phrase.lower():\n    if c in ' -':\n        continue\n    if c in seen:\n        return False\n    seen.add(c)\nreturn True",
    "tests": [
      [
        [
          ""
        ],
        true
      ],
      [
        [
          "isogram"
        ],
        true
      ],
      [
        [
          "eleven"
        ],
        false
      ],
      [
        [
          "zzyzx"
        ],
        false
      ],
      [
        [
          "subdermatoglyphic"
        ],
        true
      ],
      [
        [
          "Alphabet"
        ],
        false
      ],
      [
        [
          "alphAbet"
        ],
        false
      ],
      [
        [
          "thumbscrew-japingly"
        ],
        true
      ],
      [
        [
          "thumbscrew-jappingly"
        ],
        false
      ],
      [
        [
          "six-year-old"
        ],
        true
      ],
      [
        [
          "Emily Jung Schwartzkopf"
        ],
        true
      ],
      [
        [
          "accentor"
        ],
        false
      ],
      [
        [
          "angola"
        ],
        false
      ],
      [
        [
          "up-to-date"
        ],
        false
      ]
    ],
    "hint": "Normalize the case before checking membership. Skip separators.",
    "complexity": "O(n) time; at most 26 stored letters, excluding the normalized string.",
    "provenance": {
      "source": "Exercism problem-specifications",
      "url": "https://github.com/exercism/problem-specifications/blob/2d081737e4914003f1b4c83781652c4b3fa0e3f5/exercises/isogram/canonical-data.json",
      "revision": "2d081737e4914003f1b4c83781652c4b3fa0e3f5",
      "cases": [
        "a0e97d2d-669e-47c7-8134-518a1e2c4555",
        "9a001b50-f194-4143-bc29-2af5ec1ef652",
        "8ddb0ca3-276e-4f8b-89da-d95d5bae78a4",
        "6450b333-cbc2-4b24-a723-0b459b34fe18",
        "a15ff557-dd04-4764-99e7-02cc1a385863",
        "f1a7f6c7-a42f-4915-91d7-35b2ea11c92e",
        "14a4f3c1-3b47-4695-b645-53d328298942",
        "423b850c-7090-4a8a-b057-97f1cadd7c42",
        "93dbeaa0-3c5a-45c2-8b25-428b8eacd4f2",
        "36b30e5c-173f-49c6-a515-93a3e825553f",
        "cdabafa0-c9f4-4c1f-b142-689c6ee17d93",
        "5fc61048-d74e-48fd-bc34-abfc21552d4d",
        "310ac53d-8932-47bc-bbb4-b2b94f25a83e",
        "0d0b8644-0a1e-4a31-a432-2b3ee270d847"
      ],
      "scope": "14 of 14 canonical cases; original prompt and solution; adapted to Learning's return-value harness",
      "license": "MIT"
    }
  },
  {
    "id": "ch55",
    "requires": [
      "representation-03",
      "operators-05",
      "collections-09",
      "loops-08"
    ],
    "level": 2,
    "title": "Wrap around the alphabet",
    "prompt": "Shift each ASCII letter forward by k positions, wrapping Z to A and z to a. Preserve case and every nonletter character. k is a nonnegative integer. This is a historical cipher exercise, not secure encryption.",
    "args": "text, k",
    "solution": "out = []\nfor c in text:\n    if 'a' <= c <= 'z':\n        base = ord('a')\n    elif 'A' <= c <= 'Z':\n        base = ord('A')\n    else:\n        out.append(c)\n        continue\n    out.append(chr(base + (ord(c) - base + k) % 26))\nreturn ''.join(out)",
    "tests": [
      [
        [
          "a",
          0
        ],
        "a"
      ],
      [
        [
          "a",
          1
        ],
        "b"
      ],
      [
        [
          "a",
          26
        ],
        "a"
      ],
      [
        [
          "m",
          13
        ],
        "z"
      ],
      [
        [
          "n",
          13
        ],
        "a"
      ],
      [
        [
          "OMG",
          5
        ],
        "TRL"
      ],
      [
        [
          "O M G",
          5
        ],
        "T R L"
      ],
      [
        [
          "Testing 1 2 3 testing",
          4
        ],
        "Xiwxmrk 1 2 3 xiwxmrk"
      ],
      [
        [
          "Let's eat, Grandma!",
          21
        ],
        "Gzo'n zvo, Bmviyhv!"
      ],
      [
        [
          "The quick brown fox jumps over the lazy dog.",
          13
        ],
        "Gur dhvpx oebja sbk whzcf bire gur ynml qbt."
      ]
    ],
    "hint": "Find the letter's zero-based offset using ord; wrap the offset with modulo 26 and convert back with chr.",
    "complexity": "O(n) time and output space.",
    "provenance": {
      "source": "Exercism problem-specifications",
      "url": "https://github.com/exercism/problem-specifications/blob/2d081737e4914003f1b4c83781652c4b3fa0e3f5/exercises/rotational-cipher/canonical-data.json",
      "revision": "2d081737e4914003f1b4c83781652c4b3fa0e3f5",
      "cases": [
        "74e58a38-e484-43f1-9466-877a7515e10f",
        "7ee352c6-e6b0-4930-b903-d09943ecb8f5",
        "edf0a733-4231-4594-a5ee-46a4009ad764",
        "e3e82cb9-2a5b-403f-9931-e43213879300",
        "19f9eb78-e2ad-4da4-8fe3-9291d47c1709",
        "a116aef4-225b-4da9-884f-e8023ca6408a",
        "71b541bb-819c-4dc6-a9c3-132ef9bb737b",
        "ef32601d-e9ef-4b29-b2b5-8971392282e6",
        "32dd74f6-db2b-41a6-b02c-82eb4f93e549",
        "9fb93fe6-42b0-46e6-9ec1-0bf0a062d8c9"
      ],
      "scope": "10 of 10 canonical cases; original prompt and solution; adapted to Learning's return-value harness",
      "license": "MIT"
    }
  },
  {
    "id": "ch56",
    "requires": [
      "recursion-20",
      "collections-09",
      "references-10"
    ],
    "level": 3,
    "title": "Flatten nested readings",
    "prompt": "Input is a finite nested list containing integers, None, or other lists. Return a single list of integers in original traversal order, omitting None, preserving zero and duplicates. Do not modify input.",
    "args": "items",
    "solution": "out = []\ndef visit(xs):\n    for x in xs:\n        if isinstance(x, list):\n            visit(x)\n        elif x is not None:\n            out.append(x)\nvisit(items)\nreturn out",
    "tests": [
      [
        [
          []
        ],
        []
      ],
      [
        [
          [
            0,
            1,
            2
          ]
        ],
        [
          0,
          1,
          2
        ]
      ],
      [
        [
          [
            [
              []
            ]
          ]
        ],
        []
      ],
      [
        [
          [
            1,
            [
              2,
              3,
              4,
              5,
              6,
              7
            ],
            8
          ]
        ],
        [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8
        ]
      ],
      [
        [
          [
            0,
            2,
            [
              [
                2,
                3
              ],
              8,
              100,
              4,
              [
                [
                  [
                    50
                  ]
                ]
              ]
            ],
            -2
          ]
        ],
        [
          0,
          2,
          2,
          3,
          8,
          100,
          4,
          50,
          -2
        ]
      ],
      [
        [
          [
            1,
            [
              2,
              [
                [
                  3
                ]
              ],
              [
                4,
                [
                  [
                    5
                  ]
                ]
              ],
              6,
              7
            ],
            8
          ]
        ],
        [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8
        ]
      ],
      [
        [
          [
            1,
            2,
            null
          ]
        ],
        [
          1,
          2
        ]
      ],
      [
        [
          [
            null,
            null,
            3
          ]
        ],
        [
          3
        ]
      ],
      [
        [
          [
            null,
            null,
            3
          ]
        ],
        [
          3
        ]
      ],
      [
        [
          [
            1,
            null,
            null,
            4
          ]
        ],
        [
          1,
          4
        ]
      ],
      [
        [
          [
            1,
            null,
            null,
            4
          ]
        ],
        [
          1,
          4
        ]
      ],
      [
        [
          [
            0,
            2,
            [
              [
                2,
                3
              ],
              8,
              [
                [
                  100
                ]
              ],
              null,
              [
                [
                  null
                ]
              ]
            ],
            -2
          ]
        ],
        [
          0,
          2,
          2,
          3,
          8,
          100,
          -2
        ]
      ],
      [
        [
          [
            0,
            2,
            [
              [
                2,
                3
              ],
              8,
              [
                [
                  100
                ]
              ],
              null,
              [
                [
                  null
                ]
              ]
            ],
            -2
          ]
        ],
        [
          0,
          2,
          2,
          3,
          8,
          100,
          -2
        ]
      ],
      [
        [
          [
            null,
            [
              [
                [
                  null
                ]
              ]
            ],
            null,
            null,
            [
              [
                null,
                null
              ],
              null
            ],
            null
          ]
        ],
        []
      ],
      [
        [
          [
            null,
            [
              [
                [
                  null
                ]
              ]
            ],
            null,
            null,
            [
              [
                null,
                null
              ],
              null
            ],
            null
          ]
        ],
        []
      ]
    ],
    "hint": "A nested list needs the same operation as the outer list. The base case is an integer or None.",
    "complexity": "O(number of visited entries) time, O(depth) call stack plus output.",
    "provenance": {
      "source": "Exercism problem-specifications",
      "url": "https://github.com/exercism/problem-specifications/blob/2d081737e4914003f1b4c83781652c4b3fa0e3f5/exercises/flatten-array/canonical-data.json",
      "revision": "2d081737e4914003f1b4c83781652c4b3fa0e3f5",
      "cases": [
        "8c71dabd-da60-422d-a290-4a571471fb14",
        "d268b919-963c-442d-9f07-82b93f1b518c",
        "3f15bede-c856-479e-bb71-1684b20c6a30",
        "c84440cc-bb3a-48a6-862c-94cf23f2815d",
        "d3d99d39-6be5-44f5-a31d-6037d92ba34f",
        "d572bdba-c127-43ed-bdcd-6222ac83d9f7",
        "0705a8e5-dc86-4cec-8909-150c5e54fa9c",
        "c6cf26de-8ccd-4410-84bd-b9efd88fd2bc",
        "bc72da10-5f55-4ada-baf3-50e4da02ec8e",
        "382c5242-587e-4577-b8ce-a5fb51e385a1",
        "6991836d-0d9b-4703-80a0-3f1f23eb5981",
        "ef1d4790-1b1e-4939-a179-51ace0829dbd",
        "dc90a09c-5376-449c-a7b3-c2d20d540069",
        "85721643-705a-4150-93ab-7ae398e2942d",
        "51f5d9af-8f7f-4fb5-a156-69e8282cb275"
      ],
      "scope": "15 of 15 canonical cases; original prompt and solution; adapted to Learning's return-value harness",
      "license": "MIT"
    }
  },
  {
    "id": "ch57",
    "requires": [
      "collections-09",
      "vectors-23",
      "arrays-15"
    ],
    "level": 3,
    "title": "Find matrix saddle points",
    "prompt": "For a rectangular matrix of integers, find every position whose value is a maximum in its row and a minimum in its column. Return a list of [row, column] pairs using 1-based indices in row-major order. Empty matrix returns [].",
    "args": "matrix",
    "solution": "if not matrix or not matrix[0]:\n    return []\nrow_max = [max(row) for row in matrix]\ncol_min = [min(col) for col in zip(*matrix)]\nreturn [[i+1, j+1] for i, row in enumerate(matrix) for j, v in enumerate(row) if v == row_max[i] == col_min[j]]",
    "tests": [
      [
        [
          [
            [
              9,
              8,
              7
            ],
            [
              5,
              3,
              2
            ],
            [
              6,
              6,
              7
            ]
          ]
        ],
        [
          [
            2,
            1
          ]
        ]
      ],
      [
        [
          [
            []
          ]
        ],
        []
      ],
      [
        [
          [
            [
              1,
              2,
              3
            ],
            [
              3,
              1,
              2
            ],
            [
              2,
              3,
              1
            ]
          ]
        ],
        []
      ],
      [
        [
          [
            [
              4,
              5,
              4
            ],
            [
              3,
              5,
              5
            ],
            [
              1,
              5,
              4
            ]
          ]
        ],
        [
          [
            1,
            2
          ],
          [
            2,
            2
          ],
          [
            3,
            2
          ]
        ]
      ],
      [
        [
          [
            [
              6,
              7,
              8
            ],
            [
              5,
              5,
              5
            ],
            [
              7,
              5,
              6
            ]
          ]
        ],
        [
          [
            2,
            1
          ],
          [
            2,
            2
          ],
          [
            2,
            3
          ]
        ]
      ],
      [
        [
          [
            [
              8,
              7,
              9
            ],
            [
              6,
              7,
              6
            ],
            [
              3,
              2,
              5
            ]
          ]
        ],
        [
          [
            3,
            3
          ]
        ]
      ],
      [
        [
          [
            [
              3,
              1,
              3
            ],
            [
              3,
              2,
              4
            ]
          ]
        ],
        [
          [
            1,
            1
          ],
          [
            1,
            3
          ]
        ]
      ],
      [
        [
          [
            [
              2
            ],
            [
              1
            ],
            [
              4
            ],
            [
              1
            ]
          ]
        ],
        [
          [
            2,
            1
          ],
          [
            4,
            1
          ]
        ]
      ],
      [
        [
          [
            [
              2,
              5,
              3,
              5
            ]
          ]
        ],
        [
          [
            1,
            2
          ],
          [
            1,
            4
          ]
        ]
      ]
    ],
    "hint": "Compute row maxima and column minima once; then check both conditions at each position.",
    "complexity": "O(rows * columns) time, O(rows + columns) auxiliary space plus output.",
    "provenance": {
      "source": "Exercism problem-specifications",
      "url": "https://github.com/exercism/problem-specifications/blob/2d081737e4914003f1b4c83781652c4b3fa0e3f5/exercises/saddle-points/canonical-data.json",
      "revision": "2d081737e4914003f1b4c83781652c4b3fa0e3f5",
      "cases": [
        "3e374e63-a2e0-4530-a39a-d53c560382bd",
        "6b501e2b-6c1f-491f-b1bb-7f278f760534",
        "8c27cc64-e573-4fcb-a099-f0ae863fb02f",
        "6d1399bd-e105-40fd-a2c9-c6609507d7a3",
        "3e81dce9-53b3-44e6-bf26-e328885fd5d1",
        "88868621-b6f4-4837-bb8b-3fad8b25d46b",
        "5b9499ca-fcea-4195-830a-9c4584a0ee79",
        "ee99ccd2-a1f1-4283-ad39-f8c70f0cf594",
        "63abf709-a84b-407f-a1b3-456638689713"
      ],
      "scope": "9 of 9 canonical cases; original prompt and solution; adapted to Learning's return-value harness",
      "license": "MIT"
    }
  }
]);

export const CHALLENGE_LEVELS=["Beginner","Easy","Medium","Hard"];
export function challengeDay(at=Date.now()){const d=new Date(at);return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");}
export function challengeHistory(events){
 const out=[];for(const e of events){try{const x=JSON.parse(e.text),t=CODING_CHALLENGES.find(t=>t.id===x.id);if(x.format==="coding-local-v1"&&t&&Number.isInteger(x.passed)&&x.passed>=0&&x.passed<=t.tests.length&&x.total===t.tests.length&&typeof x.assisted==="boolean"&&typeof x.source==="string")out.push({...x,at:e.at});}catch{}}
 return out.sort((a,b)=>a.at-b.at);
}
export function challengeRecommendation(events,completed,at=Date.now()){
 const history=challengeHistory(events),pool=CODING_CHALLENGES.filter(t=>t.requires.every(id=>completed.has(id))),recent=history.filter(a=>a.at>=at-30*86400000&&a.at<=at);
 if(!pool.length)return {task:null,level:1,done:false,history,eligible:pool};
 const ok=a=>a.passed===a.total&&!a.assisted;
 let level=1;
 for(let current=1;current<4;current++){
  const good=recent.filter(a=>ok(a)&&CODING_CHALLENGES.find(t=>t.id===a.id)?.level===current);
  const ids=new Set(good.map(a=>a.id)),days=new Set(good.map(a=>challengeDay(a.at)));
  const delayed=good.some(a=>good.some(b=>b.id===a.id&&a.at-b.at>=86400000));
  if(ids.size>=3&&days.size>=2&&delayed)level=current+1;else break;
 }
 const last=recent.slice(-2);if(last.length===2&&last.every(a=>!ok(a)))level=Math.max(1,level-1);
 const daily=history.filter(a=>a.daily&&challengeDay(a.at)===challengeDay(at));
 const seen=new Map(history.map(a=>[a.id,a]));
 const dueRepeat=t=>{const a=seen.get(t.id);return a&&t.level===level&&ok(a)&&at-a.at>=86400000&&!recent.some(b=>b.id===a.id&&b.at-a.at>=86400000);};
 const eligible=pool.filter(t=>t.level<=level),priority=t=>{const a=seen.get(t.id);return a&&!ok(a)&&at-a.at>=86400000?0:!a?1:dueRepeat(t)?2:3;};
 const sorted=[...eligible].sort((a,b)=>priority(a)-priority(b)||b.level-a.level||(seen.get(a.id)?.at??0)-(seen.get(b.id)?.at??0)||a.id.localeCompare(b.id));
 return {task:daily.length?pool.find(t=>t.id===daily[0].id)??sorted[0]:sorted[0],level,done:daily.length>0,history,eligible:pool};
}
