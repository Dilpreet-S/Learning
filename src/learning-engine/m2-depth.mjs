// CP-008: original bounded semantic models; run the shown Python separately.
// All frame arrays are snapshots, not physical addresses or arbitrary execution traces.
export const M2_SCENES={
  "growth-14": [
    [
      "growth",
      "Count work before timing it",
      "A receipt archive grows into a network of stations. Compare one visit per record to all ordered pairs and repeated halving. Count operations, not clock time."
    ],
    [
      "bounds",
      "Best, worst and auxiliary space",
      "A scan may find a match immediately or inspect the whole input. Extra memory and output storage are separate costs. Big O is an upper bound; Θ is a tight order under stated assumptions."
    ],
    [
      "amortized",
      "Occasional expensive copies",
      "A conceptual array that doubles capacity copies old values occasionally. Individual insertions can be expensive, but total copies grow linearly over many appends. This is a doubling model, not Python's exact allocator."
    ]
  ],
  "arrays-15": [
    [
      "scan",
      "Index versus search",
      "A known index identifies a slot; an unknown value needs a search. Return the first matching index or -1. Duplicates make the contract important."
    ],
    [
      "shift",
      "Insertion shifts positions",
      "An array insertion in the middle must make room. Move from right to left before writing the new value, otherwise unread values can be overwritten."
    ],
    [
      "substring",
      "Search for a contiguous pattern",
      "A string pattern must match consecutive characters. Check candidate starts and stop at the first full match. This simple algorithm costs O(nm) in the worst case; slicing may allocate."
    ]
  ],
  "hashing-16": [
    [
      "bucket",
      "Hash, equality and collisions",
      "A toy table maps nonnegative integer keys to key mod capacity. Different keys can land in the same bucket; equality distinguishes them. This is separate chaining, not CPython dict's actual layout."
    ],
    [
      "rehash",
      "Resize and reassign buckets",
      "When capacity changes, recompute each existing key's bucket. The old bucket number is not the key. This illustrates load factor and rehashing, not Python's exact policy."
    ],
    [
      "frequency",
      "Build counts in one pass",
      "Frequency maps record multiplicity; sets record distinct membership. Each scan updates the key's count. Expected linear time assumes ordinary hashing behavior."
    ]
  ],
  "stack-17": [
    [
      "stack",
      "Last in, first out",
      "Undo removes the latest action. A stack supports push and pop at one end. Define what happens when empty."
    ],
    [
      "queue",
      "First in, first out",
      "A station queue serves oldest requests first. deque can append and popleft efficiently; list.pop(0) shifts remaining elements."
    ],
    [
      "brackets",
      "Match nested delimiters",
      "Store unmatched opening delimiters. A closing delimiter must match the top, not merely an opening anywhere. Empty stack and leftover openings are failure conditions."
    ]
  ],
  "linked-18": [
    [
      "linked-insert",
      "Redirect references",
      "Given a predecessor, save its successor, point the new node to it, then link the predecessor to the new node. Finding that predecessor may be linear."
    ],
    [
      "linked-delete",
      "Bypass a node",
      "To delete after a known predecessor, reconnect to the removed node's successor. The list's logical reachability changes; memory reclamation is a separate issue."
    ],
    [
      "cycle",
      "Detect a cycle with two speeds",
      "A slow reference moves one link and a fast reference two. In a cycle they eventually meet; reaching None means no cycle. Compare identities, not node values."
    ]
  ],
  "search-sort-19": [
    [
      "binary",
      "Maintain a half-open interval",
      "Find the first index whose value is at least target. Keep [lo, hi), choose mid, exclude only positions that cannot contain the answer. A sorted list and efficient indexing are prerequisites."
    ],
    [
      "bubble",
      "Adjacent comparisons and swaps",
      "Each pass moves a largest remaining value toward the end. Compare adjacent values, swap when out of order. A fixed-pass implementation is quadratic."
    ],
    [
      "insertion",
      "Grow a sorted prefix",
      "Hold the next key, shift larger prefix entries right and insert into the gap. The prefix invariant is preserved. Already ordered input uses fewer comparisons."
    ],
    [
      "merge",
      "Merge two sorted runs",
      "Compare the first unconsumed values; emit the smaller, then advance its pointer. Merge sort repeatedly splits and merges; merging costs linear work and requires output storage."
    ]
  ],
  "recursion-20": [
    [
      "recursion",
      "Make progress toward a base case",
      "A triangular count can be decomposed into n plus the result for n-1. Calls suspend until the base returns; values then unwind in reverse order. Stack space grows with depth."
    ],
    [
      "recursive-tree",
      "Count leaves recursively",
      "For each internal node, count leaves in each child and add. Empty children contribute zero; a leaf contributes one. The shape, not only the count, affects call depth."
    ]
  ],
  "trees-21": [
    [
      "tree",
      "One tree, different traversal orders",
      "Preorder visits a node before its children; inorder visits between left and right; postorder visits after both. The same tree can give different sequences."
    ],
    [
      "bst",
      "Search using the ordering invariant",
      "A binary search tree restricts all keys in the left subtree and all keys in the right. Compare at each node; height determines cost, not a guaranteed logarithm."
    ],
    [
      "heap",
      "Sift up after inserting",
      "A min-heap needs parent <= child. Append at the next array slot and swap upward while the invariant fails. It is not a fully sorted list."
    ],
    [
      "heap-pop",
      "Restore the heap after removing root",
      "Move the last value to the root, then swap down with the smaller child while needed. This is logarithmic in heap height."
    ]
  ],
  "graphs-22": [
    [
      "bfs",
      "Explore breadth by breadth",
      "Stations form a graph with cycles. Mark at discovery, use a FIFO frontier, record predecessors. BFS finds shortest edge-count paths in unweighted graphs."
    ],
    [
      "dfs",
      "Follow a path, then backtrack",
      "Use a stack (or recursion) and mark visited so cycles terminate. DFS order depends on neighbor order; it does not generally minimize edge count."
    ],
    [
      "components",
      "Find disconnected regions",
      "Start another traversal at each unseen vertex. In an undirected graph each traversal identifies a connected component. Isolated vertices are components too."
    ]
  ],
  "vectors-23": [
    [
      "vector",
      "Add and scale geometric arrows",
      "Feature vectors have components and a dimension. Addition combines matching components; scalar multiplication changes length and may reverse direction. Draw head-to-tail addition."
    ],
    [
      "dot",
      "Project one vector onto another",
      "The dot product sums component products, equals |a||b|cosθ, and can be negative. Projection onto a nonzero vector is dot(a,b)/dot(b,b) times b; it is not cosine similarity."
    ],
    [
      "matrix",
      "Transform basis vectors",
      "A matrix's columns are images of the basis vectors. Multiplying by [x,y] combines the columns with weights x,y. Matrix dimensions must agree."
    ],
    [
      "matrix-product",
      "Compose linear maps in order",
      "A matrix product applies the right-hand map first. Each output element is a row-column dot product. Order generally matters; matrices need compatible inner dimensions."
    ]
  ],
  "probability-24": [
    [
      "sample",
      "Count outcomes, not just successes",
      "An empirical proportion divides event count by every observation. Changing sample size and composition changes the estimate. A deterministic sample is illustrative, not evidence of a population probability."
    ],
    [
      "conditional",
      "Restrict the sample space",
      "P(A|B) counts A and B among B. It differs from P(B|A); independence is a separate assumption. If no B outcomes exist the ratio is undefined."
    ],
    [
      "variance",
      "Mean, deviations and spread",
      "The population mean is sum/n; population variance averages squared deviations; standard deviation is its square root. Sample variance uses n-1 to estimate a population variance under assumptions."
    ],
    [
      "expectation",
      "Weight outcomes by probability",
      "Expected value is the sum of outcome times probability. It is a long-run average, not necessarily a possible individual result. Probability weights must be nonnegative and sum to one."
    ],
    [
      "sampling",
      "Sampling variation is real",
      "A fair-coin model gives independent Bernoulli trials. The standard deviation of the sample proportion is sqrt(p(1-p)/n). Larger samples reduce modeled random error, not systematic sampling bias."
    ]
  ],
  "dsa-review-25": [
    [
      "pair",
      "Choose a structure from the contract",
      "Find a pair of distinct indices that sums to target. Compare each value with the earlier complement before inserting it. A value cannot pair with itself unless a second occurrence exists."
    ],
    [
      "mixed",
      "Compare an independent solution strategy",
      "For a first repeated station code, scan earlier values versus keep a set. Count explicit comparisons or membership requests. Explain why observed counts are not timings or guarantees."
    ]
  ]
};
for(const [id,scenes] of Object.entries({"search-sort-19":[["merge-sort","Split, sort and merge","Split until runs have at most one element; merge sorted children. Sort delivery tickets by priority only; equal priorities keep arrival order. Case A shows recursion with numbers; Case B exposes ties using tagged records. Each level merges at most n elements, across O(log n) levels. Peak auxiliary array space is O(n)."],["quick-sort","Partition around a pivot","Group smaller, equal and larger values, then recursively sort smaller and larger groups. Balanced partitions give O(n log n) work; unbalanced partitions can give O(n²). This version uses extra lists."]],"trees-21":[["trie","Shared prefixes","Follow one edge per character. A terminal marker distinguishes a stored word from a mere prefix; lookup is proportional to word length with efficient child lookup."],["union-find","Connect disjoint sets","Find follows parent links to a root. Union by size joins smaller root to larger; path compression shortens future searches. Connectivity is not shortest-path routing."]],"graphs-22":[["path","Recover a shortest route","Record a predecessor at first BFS discovery. Follow links backward from the destination, then reverse. A destination never discovered is unreachable. Neighbor order resolves ties."]]}))M2_SCENES[id].push(...scenes);
// Original course thread; examples preserve separate units and data contracts.
export const M2_STORY={
 "growth-14":["The checkout receipts now enter a growing delivery archive. Will scanning each record still fit a dispatch shift?","Count visits first. Next: model the archive as an indexed sequence."],
 "arrays-15":["The dispatcher has ordered receipt IDs and a text item code. Some queries know a slot; others only know what to look for.","Insertion can move every following receipt. Next: look up a key without assuming a position."],
 "hashing-16":["Every receipt has a key. The index must still retrieve the right receipt when two keys share a bucket.","An index answers where a record is. Next: decide which requests get served first."],
 "stack-17":["Dispatch serves waiting deliveries in arrival order, while undo reverses the last edit. Those rules use opposite ends.","When insertion must update connections rather than shift slots, use linked nodes."],
 "linked-18":["Reassign a delivery to a route. A change to links must preserve access to the rest of the route.","A route can now be edited, but ordered ticket priorities require a sorting rule."],
 "search-sort-19":["Sort dispatch tickets by priority without reversing ticket arrival when keys are equal.","Merge sort keeps combining ordered runs. Next: unwind the split calls that produced those runs."],
 "recursion-20":["Dispatch splits a large manifest into smaller tasks. A call must know what is smaller and when to stop splitting.","Calls form a tree. Next: store parent–child relationships directly."],
 "trees-21":["The delivery hub groups stations into a hierarchy, and needs both ordered navigation and the next urgent request.","A tree models hierarchy, but delivery stations can have multiple paths between them."],
 "graphs-22":["Road links connect stations in more than one way. Recover a hop-shortest route and distinguish it from fastest time.","Routes also have direction, distance and transforms; start with displacement vectors."],
 "vectors-23":["Dispatch compares displacement and a road direction in compatible spatial units. Vector addition and projection answer different questions.","Routes vary even with the same directions. Next: reason about observations and uncertainty."],
 "probability-24":["Recorded delivery outcomes can estimate rates or compare variability, but only with a stated denominator and a defined population.","Use engineering evidence with the data-structure choices in a fresh dispatch problem."],
 "dsa-review-25":["An incoming manifest mixes duplicate IDs and matching requirements. Decide what must remain ordered before choosing a structure.","M3 can now compare more complex algorithms, query plans and evidence of performance."]
};

export function m2Experiment(topic,kind,variant=0,custom=null){
 if(!M2_SCENES[topic]?.some(s=>s[0]===kind)||!Number.isInteger(variant)||variant<0||variant>1)throw Error("Invalid M2 experiment");
 if(["merge-sort","quick-sort","path","trie","union-find"].includes(kind))return m2ClosureExperiment(kind,variant,custom);
 const v=variant,frames=[];
 const integer=x=>Number.isInteger(x)&&x>=-99&&x<=99;
 const intList=x=>Array.isArray(x)&&x.length<=8&&x.every(integer);
 function arrayTarget(value,def){const pair=value??def;if(!Array.isArray(pair)||pair.length!==2||!intList(pair[0])||!integer(pair[1]))throw Error("Enter [integer array (up to 8), target], values -99 to 99.");return pair;}
 const py=x=>JSON.stringify(x).replace(/\bnull\b/g,"None").replace(/\btrue\b/g,"True").replace(/\bfalse\b/g,"False");
 const repr=x=>Array.isArray(x)?"["+x.map(repr).join(", ")+"]":typeof x==="string"?"'"+x+"'":x===null?"None":typeof x==="boolean"?x?"True":"False":String(x);
 const frame=(caption,view,line=0)=>frames.push({caption,view:JSON.parse(JSON.stringify(view)),line});
 const arr=(items,active=[],extra="",labels=[])=>({type:"array",items,active,extra,labels});
 const rows=(items,extra="")=>({type:"rows",items,extra});
 const bars=(items,extra="")=>({type:"bars",items,extra});
 const graph=(nodes,edges,active=[],seen=[],extra="",positions=null)=>({type:"graph",nodes,edges,active,seen,extra,positions});
 const finish=(code,output)=>({code,output:String(output),frames});
 let code,output;
 switch(kind){
 case "growth":{const n=v?8:4,counts=[n,n*n,Math.floor(Math.log2(n))+1];for(let k=1;k<=n;k++)frame("Input size "+k+": compare operation counts.",{type:"growth",n:k,max:n,counts:[k,k*k,Math.floor(Math.log2(k))+1]},0);code="n = "+n+"\nlinear = sum(1 for _ in range(n))\npairs = sum(1 for _ in range(n) for _ in range(n))\nk, halves = n, 0\nwhile k:\n    halves += 1\n    k //= 2\nprint(linear, pairs, halves)";output=counts.join(" ");break;}
 case "bounds":{const [a,target]=arrayTarget(custom,[[3,8,1,6,5],v?9:3]);let visits=0;frame("No comparisons yet.",arr(a,[],"target "+target));for(let i=0;i<a.length;i++){visits++;frame("Compare index "+i,arr(a,[i],"visits "+visits+"; target "+target),3);if(a[i]===target)break;}code="a = "+py(a)+"\ntarget = "+target+"\nvisits = 0\nfor x in a:\n    visits += 1\n    if x == target: break\nprint(visits)";output=visits;break;}
 case "amortized":{const n=v?9:5;let cap=1,copies=0,size=0;for(let k=0;k<n;k++){if(size===cap){copies+=size;cap*=2;frame("Capacity full: copy "+size+" items into doubled storage.",arr(Array.from({length:cap},(_,i)=>i<size?i:"·"),[],"capacity "+cap+" · copies "+copies),4);}size++;frame("Append into next available slot.",arr(Array.from({length:cap},(_,i)=>i<size?i:"·"),[size-1],"size "+size+" · capacity "+cap+" · copies "+copies),6);}code="capacity, size, copies = 1, 0, 0\nfor _ in range("+n+"):\n    if size == capacity:\n        copies += size\n        capacity *= 2\n    size += 1\nprint(capacity, copies)";output=cap+" "+copies;break;}
 case "scan":{const [a,target]=arrayTarget(custom,[[4,2,4,7,9],v?6:4]);let result=-1;frame(a.length?"A known index identifies one value directly; finding a target requires comparison.":"Empty array: no valid index can be read.",arr(a,a.length?[Math.min(2,a.length-1)]:[],"target "+target));for(let i=0;i<a.length;i++){frame("Compare target with slot "+i,arr(a,[i],a[i]===target?"match":"not equal"),3);if(a[i]===target){result=i;break;}}frame("First matching index, or -1 if absent.",arr(a,result<0?[]:[result],"result "+result),6);code="a = "+py(a)+"\ntarget = "+target+"\nresult = -1\nfor i, x in enumerate(a):\n    if x == target:\n        result = i\n        break\nprint(result)";output=result;break;}
 case "shift":{const values=custom??[[2,4,6,8],v?0:2,5];if(!Array.isArray(values)||values.length!==3||!intList(values[0])||!Number.isInteger(values[1])||values[1]<0||values[1]>values[0].length||!integer(values[2]))throw Error("Enter [integer array (up to 8), valid insertion index, integer value].");const [a,index,x]=values,b=[...a,"·"];frame("Allocate one empty slot.",arr(b,[a.length],"insert "+x+" at "+index));for(let i=a.length;i>index;i--){b[i]=b[i-1];frame("Copy slot "+(i-1)+" into "+i+" before overwriting it.",arr(b,[i-1,i],"move right"),3);}b[index]=x;frame("Write into the open position.",arr(b,[index],"inserted"),4);code="a = "+py(a)+"\na.append(None)\nfor i in range(len(a)-1, "+index+", -1):\n    a[i] = a[i-1]\na["+index+"] = "+x+"\nprint(a)";output=repr(b);break;}
 case "substring":{const text="ABABA",p=v?"ABB":"BAB";let result=-1;for(let i=0;i<=text.length-p.length;i++){let j=0;for(;j<p.length;j++){frame("Compare pattern position "+j+" with text position "+(i+j)+".",arr(text.split(""),[i+j],"pattern "+p+" · start "+i),4);if(text[i+j]!==p[j])break;}if(j===p.length){result=i;break;}}frame("Stop at first full match, or return -1.",arr(text.split(""),result<0?[]:Array.from({length:p.length},(_,j)=>result+j),"index "+result),8);code="text, p = "+py(text)+", "+py(p)+"\nresult = -1\nfor i in range(len(text)-len(p)+1):\n    for j in range(len(p)):\n        if text[i+j] != p[j]: break\n    else:\n        result = i\n        break\nprint(result)";output=result;break;}
 case "bucket":case "rehash":{
  const input=custom??[v?[1,5,9,2]:[1,5,3],kind==="rehash"?8:4];if(!Array.isArray(input)||input.length!==2||!intList(input[0])||input[0].some(x=>x<0)||!Number.isInteger(input[1])||input[1]<1||input[1]>8)throw Error("Enter [nonnegative integer keys (up to 8), capacity 1–8].");
  const [keys,cap]=input,initial=kind==="rehash"?4:cap;
  let table=Array.from({length:initial},()=>[]);
  const snap=(caption,key,bucket,capacity,line)=>{
   frame(caption,{type:"hash-buckets",buckets:table.map(a=>[...a]),key,bucket,capacity,extra:"capacity "+capacity+" · keys stored "+table.reduce((n,a)=>n+a.length,0)},line);
  };
  snap("Start with empty storage. Modulo locates a bucket, not a unique identity.",null,null,initial,1);
  for(const k of keys){const i=k%initial;const repeat=table[i].includes(k),collision=table[i].some(x=>x!==k);table[i].push(k);snap("Key "+k+" mod "+initial+" = "+i+". "+(repeat?"Repeated key in this illustrative list; a map would update the existing key.":collision?"Collision: retain distinct keys in the chain; compare full keys.":"The bucket was empty."),k,i,initial,3);}
  if(kind==="rehash"){table=Array.from({length:cap},()=>[]);snap("Allocate "+cap+" empty buckets; recompute from the original keys, not the old positions.",null,null,cap,4);for(const k of keys){table[k%cap].push(k);snap("Recompute "+k+" mod "+cap+" = "+k%cap+".",k,k%cap,cap,6);}}
  code="keys = "+py(keys)+"\nbuckets = [[] for _ in range("+initial+")]\nfor k in keys:\n    buckets[k % "+initial+"].append(k)"+(kind==="rehash"?"\nbuckets = [[] for _ in range("+cap+")]\nfor k in keys:\n    buckets[k % "+cap+"].append(k)":"")+"\nprint(buckets)";output=repr(table);break;
 }
 case "frequency":{const a=v?["A","B","A","C","A"]:["B","B","A"],counts={};for(let i=0;i<a.length;i++){counts[a[i]]=(counts[a[i]]||0)+1;frame("Update count for "+a[i]+".",rows(Object.entries(counts).map(([k,x])=>[k,x]),"input index "+i+" · distinct "+Object.keys(counts).length),3);}code="items = "+py(a)+"\ncounts = {}\nfor x in items:\n    counts[x] = counts.get(x, 0) + 1\nprint(sorted(counts.items()))";output="["+Object.keys(counts).sort().map(k=>"("+repr(k)+", "+counts[k]+")").join(", ")+"]";break;}
 case "stack":case "queue":{const input=v?[4,2,8]:[1,2,3],list=[],removed=[];for(const x of input){list.push(x);frame("Add "+x+" at the back.",{type:kind==="stack"?"stack":"array",items:[...list],active:[list.length-1],extra:"push / append"},3);}while(list.length){removed.push(kind==="stack"?list.pop():list.shift());frame("Remove "+removed.at(-1)+"; the order is "+(kind==="stack"?"LIFO":"FIFO")+".",{type:kind==="stack"?"stack":"array",items:[...list],active:[],extra:"removed "+removed.join(", ")},5);}code=kind==="stack"?"s = []\nfor x in "+py(input)+":\n    s.append(x)\nremoved = []\nwhile s:\n    removed.append(s.pop())\nprint(removed)":"from collections import deque\ns = deque()\nfor x in "+py(input)+":\n    s.append(x)\nremoved = []\nwhile s:\n    removed.append(s.popleft())\nprint(removed)";output=repr(removed);break;}
 case "brackets":{const text=v?"([)]":"([])",stack=[];let ok=true;for(const c of text){if("([".includes(c)){stack.push(c);frame("Opening "+c+": push.",{type:"stack",items:stack,extra:"input "+text},4);}else if(!stack.length||stack.at(-1)!==({")":"(","]":"["}[c])){ok=false;frame("Mismatch at "+c+". Stop.",{type:"stack",items:stack,extra:"mismatch"},6);break;}else{stack.pop();frame("Closing "+c+": pop matching opening.",{type:"stack",items:stack,extra:"input "+text},8);}}ok=ok&&!stack.length;code="s = "+py(text)+"\nstack = []\nok = True\nfor c in s:\n    if c in '([': stack.append(c)\n    elif not stack or stack[-1] != {')':'(', ']':'['}[c]:\n        ok = False\n        break\n    else: stack.pop()\nprint(ok and not stack)";output=repr(ok);break;}
 case "linked-insert":case "linked-delete":{const pre=v?"B":"A",next={A:"B",B:"C",C:null};const draw=(msg,active)=>frame(msg,graph(Object.keys(next),Object.entries(next).filter(x=>x[1]!==null),active,[],"head A; null ends list", {A:[45,70],B:[150,70],C:[260,70],X:[150,160]}));draw("Follow references from head.",[pre]);if(kind==="linked-insert"){next.X=next[pre];draw("First save successor in X.next.",["X",next.X]);next[pre]="X";draw("Then redirect predecessor.",[pre,"X"]);}else{const removed=next[pre];next[pre]=next[removed];draw("Bypass "+removed+"; it is no longer reached from head.",[pre]);}const out=[];for(let cur="A";cur!==null;cur=next[cur])out.push(cur);code="links = {'A':'B','B':'C','C':None}\npre = "+py(pre)+"\n"+(kind==="linked-insert"?"links['X'] = links[pre]\nlinks[pre] = 'X'":"links[pre] = links[links[pre]]")+"\ncur, out = 'A', []\nwhile cur is not None:\n    out.append(cur)\n    cur = links[cur]\nprint(out)";output=repr(out);break;}
 case "cycle":{const next={A:"B",B:"C",C:v?null:"B"};let slow="A",fast="A",hit=false;const g=()=>graph(Object.keys(next),Object.entries(next).filter(x=>x[1]!==null),[slow,fast].filter(Boolean),[],"slow "+slow+" · fast "+fast,{A:[45,70],B:[175,70],C:[285,140]});frame("Both references start at head.",g());while(fast!==null&&next[fast]!==null){slow=next[slow];fast=next[next[fast]];frame("Slow one step; fast two.",g(),4);if(slow===fast){hit=true;break;}}frame(hit?"References meet: cycle.":"Fast reaches end: no cycle.",g(),7);code="links = {'A':'B','B':'C','C':"+py(next.C)+"}\nslow = fast = 'A'\ncycle = False\nwhile fast is not None and links[fast] is not None:\n    slow = links[slow]; fast = links[links[fast]]\n    if slow == fast:\n        cycle = True; break\nprint(cycle)";output=repr(hit);break;}
 case "binary":{const a=[1,3,3,5,8,10],target=v?11:3;let lo=0,hi=a.length;frame("All positions are candidates.",arr(a,[],"["+lo+", "+hi+") target "+target));while(lo<hi){const mid=Math.floor((lo+hi)/2);frame("Compare midpoint; keep the appropriate half-open interval.",arr(a,[mid],"lo="+lo+" mid="+mid+" hi="+hi),4);if(a[mid]<target)lo=mid+1;else hi=mid;frame("Shrink interval to ["+lo+", "+hi+").",arr(a,Array.from({length:hi-lo},(_,i)=>lo+i),"candidate range"),5);}frame("Empty interval: boundary is "+lo+".",arr(a,lo<a.length?[lo]:[],"boundary "+lo),7);code="a = "+py(a)+"\ntarget = "+target+"\nlo, hi = 0, len(a)\nwhile lo < hi:\n    mid = (lo + hi) // 2\n    if a[mid] < target: lo = mid + 1\n    else: hi = mid\nprint(lo)";output=lo;break;}
 case "bubble":case "insertion":{const original=v?[1,2,3,4]:[5,2,4,1],a=[...original];frame("Unsorted input; preserve order among equal keys.",arr(a));if(kind==="bubble"){for(let end=a.length-1;end>0;end--)for(let j=0;j<end;j++){frame("Compare adjacent slots "+j+" and "+(j+1)+".",arr(a,[j,j+1],"sorted suffix starts after "+end),3);if(a[j]>a[j+1]){[a[j],a[j+1]]=[a[j+1],a[j]];frame("Swap the inverted pair.",arr(a,[j,j+1],"largest moves right"),4);}}}else{for(let i=1;i<a.length;i++){let key=a[i],j=i-1;frame("Save key "+key+"; prefix before it is sorted.",arr(a,[i],"held key "+key),3);while(j>=0&&a[j]>key){a[j+1]=a[j];frame("Shift "+a[j]+" right; key is held separately.",arr(a,[j,j+1],"held key "+key),5);j--;}a[j+1]=key;frame("Insert held key in gap.",arr(a,[j+1],"sorted prefix through "+i),7);}}frame("All values are ordered.",arr(a,a.map((_,i)=>i),"sorted"),8);code="a = "+py(original)+"\n"+(kind==="bubble"?"for end in range(len(a)-1, 0, -1):\n    for j in range(end):\n        if a[j] > a[j+1]:\n            a[j], a[j+1] = a[j+1], a[j]":"for i in range(1, len(a)):\n    key = a[i]; j = i-1\n    while j >= 0 and a[j] > key:\n        a[j+1] = a[j]\n        j -= 1\n    a[j+1] = key")+"\nprint(a)";output=repr(a);break;}
 case "merge":{const a=v?[1,4,4]:[1,5,8],b=v?[4,9]:[2,3,7],out=[];let i=0,j=0;while(i<a.length||j<b.length){const left=j===b.length||(i<a.length&&a[i]<=b[j]);out.push(left?a[i++]:b[j++]);frame("Emit smallest available head; advance that pointer.",rows([["left remaining",repr(a.slice(i))],["right remaining",repr(b.slice(j))],["merged",repr(out)]],"ties choose left"),4);}code="a, b = "+py(a)+", "+py(b)+"\ni = j = 0\nout = []\nwhile i < len(a) or j < len(b):\n    if j == len(b) or (i < len(a) and a[i] <= b[j]):\n        out.append(a[i]); i += 1\n    else:\n        out.append(b[j]); j += 1\nprint(out)";output=repr(out);break;}
 case "recursion":{const n=v?4:2,stack=[];for(let k=n;k>=0;k--){stack.push(k);frame(k?"Call f("+k+"); caller waits.":"Base case returns 0.",{type:"stack",items:stack.map(x=>"f("+x+")"),extra:"depth "+stack.length},1);}let total=0;while(stack.length){const k=stack.pop();total+=k;frame("Return "+total+" from f("+k+").",{type:"stack",items:stack.map(x=>"f("+x+")"),extra:"returned "+total},2);}code="def f(n):\n    if n == 0: return 0\n    return n + f(n-1)\nprint(f("+n+"))";output=total;break;}
 case "recursive-tree":{const tree=v?[[],[[],[]]]:[[[],[]],[]];let total=0;const walk=(node,path)=>{frame("Visit "+path+".",rows([["path",path],["children",node.length],["leaves found",total]]),1);if(!node.length){total++;frame("Leaf returns one.",rows([["path",path],["leaf count so far",total]]),2);return 1;}let sum=0;for(let i=0;i<node.length;i++)sum+=walk(node[i],path+"."+i);frame("Combine children at "+path+".",rows([["path",path],["returned",sum]]),3);return sum;};const result=walk(tree,"root");code="def leaves(node):\n    if not node: return 1\n    return sum(leaves(child) for child in node)\nprint(leaves("+py(tree)+"))";output=result;break;}
 case "tree":case "bst":{const children={4:[2,6],2:[1,3],6:[5,7],1:[],3:[],5:[],7:[]},nodes=[4,2,6,1,3,5,7],edges=Object.entries(children).flatMap(([k,a])=>a.map(x=>[Number(k),x])),pos={4:[180,30],2:[90,95],6:[270,95],1:[40,165],3:[130,165],5:[230,165],7:[320,165]};if(kind==="tree"){const out=[];function walk(x){const a=children[x];if(!v){out.push(x);frame("Visit "+x+" before its children.",graph(nodes,edges,[x],out,"preorder "+out.join(", "),pos),3);}if(a.length)walk(a[0]);if(v){out.push(x);frame("Visit "+x+" between children.",graph(nodes,edges,[x],out,"inorder "+out.join(", "),pos),4);}if(a.length)walk(a[1]);}walk(4);code="children = {4:[2,6], 2:[1,3], 6:[5,7], 1:[], 3:[], 5:[], 7:[]}\nout = []\ndef walk(x):\n    "+(!v?"out.append(x)":"pass")+"\n    if children[x]: walk(children[x][0])\n    "+(v?"out.append(x)":"pass")+"\n    if children[x]: walk(children[x][1])\nwalk(4)\nprint(out)";output=repr(out);}else{const target=v?8:5,path=[];let x=4,found=false;while(x!==null){path.push(x);frame("Compare "+target+" with "+x+".",graph(nodes,edges,[x],path,"target "+target,pos),4);if(x===target){found=true;break;}const a=children[x];x=a.length?a[target<x?0:1]:null;}frame(found?"Found.":"Reached missing child.",graph(nodes,edges,[],path,"found "+found,pos),7);code="children = {4:[2,6], 2:[1,3], 6:[5,7], 1:[], 3:[], 5:[], 7:[]}\ntarget = "+target+"\nx = 4\nwhile x is not None:\n    if x == target: break\n    a = children[x]\n    x = a[0 if target < x else 1] if a else None\nprint(x is not None)";output=repr(found);}break;}
 case "heap":case "heap-pop":{const a=kind==="heap-pop"&&v?[1,3,2,7,5]:[2,4,5,8,7],original=[...a];const g=(active,extra)=>graph(a.map((_,i)=>i),a.slice(1).map((_,i)=>[Math.floor(i/2),i+1]),active,[],extra,Object.fromEntries(a.map((_,i)=>[i,[[180,30],[95,95],[265,95],[45,165],[140,165],[220,165],[315,165]][i]])));const snap=(caption,active)=>{const view=g(active,"array "+repr(a));view.nodeLabels=a.map(String);frame(caption,view,3);};snap("Initial min-heap.",[]);if(kind==="heap"){const x=v?9:1;a.push(x);let i=a.length-1;snap("Append at next available slot.",[i]);while(i>0){const p=Math.floor((i-1)/2);if(a[p]<=a[i])break;[a[p],a[i]]=[a[i],a[p]];snap("Swap with larger parent.",[p,i]);i=p;}code="a = "+py(original)+"\na.append("+x+")\ni = len(a)-1\nwhile i > 0:\n    p = (i-1)//2\n    if a[p] <= a[i]: break\n    a[p], a[i] = a[i], a[p]\n    i = p\nprint(a)";output=repr(a);}else{const root=a[0];a[0]=a.pop();let i=0;snap("Move last value to root.",[0]);while(2*i+1<a.length){let j=2*i+1;if(j+1<a.length&&a[j+1]<a[j])j++;if(a[i]<=a[j])break;[a[i],a[j]]=[a[j],a[i]];snap("Swap down with smaller child.",[i,j]);i=j;}code="a = "+py(original)+"\nroot = a[0]\na[0] = a.pop()\ni = 0\nwhile 2*i+1 < len(a):\n    j = 2*i+1\n    if j+1 < len(a) and a[j+1] < a[j]: j += 1\n    if a[i] <= a[j]: break\n    a[i], a[j] = a[j], a[i]\n    i = j\nprint(root, a)";output=root+" "+repr(a);}break;}
 case "bfs":case "dfs":case "components":{const edges=[["A","B"],["A","C"],["B","D"],["C","D"],...(v?[["D","E"]]:[])],nodes=["A","B","C","D","E"],adj=Object.fromEntries(nodes.map(x=>[x,[]]));for(const [a,b] of edges){adj[a].push(b);adj[b].push(a);}const seen=new Set(),order=[],groups=[];const draw=(caption,current,q)=>frame(caption,graph(nodes,edges,current?[current]:[],[...seen],"frontier "+(q.join(", ")||"empty")+" · visited "+order.join(", "),{A:[60,65],B:[180,28],C:[180,125],D:[295,65],E:[295,165]}),4);
 function visit(start){const q=[start],group=[];seen.add(start);draw("Discover "+start+".",start,q);while(q.length){const x=kind==="dfs"?q.pop():q.shift();order.push(x);group.push(x);draw("Remove "+x+" from "+(kind==="dfs"?"stack":"queue")+".",x,q);const neighbors=kind==="dfs"?[...adj[x]].reverse():adj[x];for(const y of neighbors)if(!seen.has(y)){seen.add(y);q.push(y);draw("Mark "+y+" at discovery and add to frontier.",y,q);}}return group;}
 if(kind==="components"){for(const n of nodes)if(!seen.has(n))groups.push(visit(n));}else visit("A");const adjPy="{"+nodes.map(n=>repr(n)+":"+repr(adj[n])).join(",")+"}";code="from collections import deque\nadj = "+adjPy+"\nseen, order = set(), []\ndef visit(start):\n    q, group = deque([start]), []\n    seen.add(start)\n    while q:\n        x = q."+ (kind==="dfs"?"pop":"popleft")+"()\n        group.append(x); order.append(x)\n        for y in "+(kind==="dfs"?"reversed(adj[x])":"adj[x]")+":\n            if y not in seen:\n                seen.add(y); q.append(y)\n    return group\n"+(kind==="components"?"groups = []\nfor x in adj:\n    if x not in seen: groups.append(visit(x))\nprint(groups)":"visit('A')\nprint(order)");output=repr(kind==="components"?groups:order);break;}
 case "vector":case "dot":{if(custom!==null&&(!["vector","dot"].includes(kind)||!Array.isArray(custom)||custom.length!==2||custom.some(row=>!Array.isArray(row)||row.length!==2||row.some(x=>!Number.isInteger(x)||x < -3||x>3))))throw Error("Enter two vectors with two integer coordinates each, from −3 to 3.");const [a,b]=custom??[v?[-1,2]:[2,1],[1,2]];if(kind==="vector"){const c=a.map((x,i)=>x+b[i]);frame("Vectors originate at zero.",{type:"vectors",arrows:[{a:[0,0],b:a,label:"a"},{a:[0,0],b:b,label:"b"}],extra:"a="+repr(a)+" b="+repr(b)});frame("Move b to the tip of a; the resultant is a+b.",{type:"vectors",arrows:[{a:[0,0],b:a,label:"a"},{a:a,b:c,label:"b"},{a:[0,0],b:c,label:"a+b"}],extra:"result "+repr(c)},1);code="a, b = "+py(a)+", "+py(b)+"\nprint([x+y for x,y in zip(a,b)])";output=repr(c);}else if(kind==="dot"){const q=a[0]*b[0]+a[1]*b[1],normSquared=b[0]**2+b[1]**2,scale=normSquared?q/normSquared:null,p=b.map(x=>x*scale);frame("Multiply matching coordinates.",rows([["x term",a[0]+" × "+b[0]+" = "+a[0]*b[0]],["y term",a[1]+" × "+b[1]+" = "+a[1]*b[1]]],"sum "+q),1);frame(normSquared?"Scale b by (a·b)/(b·b) to project a onto b.":"The dot product is zero, but b has no direction and b·b is zero. This projection is undefined.",{type:"vectors",arrows:[{a:[0,0],b:a,label:"a"},{a:[0,0],b:b,label:"b"},...(normSquared?[{a:[0,0],b:p,label:"proj"},{a:p,b:a,label:"residual",guide:true}]:[])],extra:normSquared?"dot "+q+" · b·b "+normSquared:"dot 0 · projection undefined"},2);code="a, b = "+py(a)+", "+py(b)+"\ndot = sum(x*y for x,y in zip(a,b))\nprint(dot)";output=q;}break;}
 case "matrix":case "matrix-product":{
  const integer=x=>Number.isInteger(x)&&x>=-3&&x<=3;
  const validMatrix=x=>Array.isArray(x)&&x.length>=1&&x.length<=3&&Array.isArray(x[0])&&x[0].length>=1&&x[0].length<=3&&x.every(r=>Array.isArray(r)&&r.length===x[0].length&&r.every(integer));
  if(kind==="matrix"){
   const [A,x]=custom??[v?[[0,-1],[1,0]]:[[2,1],[0,1]],v?[-1,2]:[2,1]];
   if(!validMatrix(A)||A.length!==2||A[0].length!==2||!Array.isArray(x)||x.length!==2||!x.every(integer))throw Error("Enter [2×2 matrix, 2-coordinate vector] with integers -3 to 3.");
   const e1=[A[0][0],A[1][0]],e2=[A[0][1],A[1][1]],u=e1.map(a=>a*x[0]),w=e2.map(a=>a*x[1]),r=u.map((a,i)=>a+w[i]);
   frame("Before transformation: x is "+x[0]+" copies of e1 plus "+x[1]+" copies of e2.",{type:"vectors",arrows:[{a:[0,0],b:[1,0],label:"e1"},{a:[0,0],b:[0,1],label:"e2"},{a:[0,0],b:x,label:"x"}],extra:"input "+repr(x)});
   frame("A transforms the basis: columns are A·e1 and A·e2.",{type:"vectors",arrows:[{a:[0,0],b:e1,label:"Ae1"},{a:[0,0],b:e2,label:"Ae2"}],extra:"A="+repr(A)});
   frame("Scale the transformed columns by the original coordinates, then add tip-to-tail.",{type:"vectors",arrows:[{a:[0,0],b:u,label:"x₁Ae1"},{a:u,b:r,label:"x₂Ae2"},{a:[0,0],b:r,label:"Ax"}],extra:repr(u)+" + "+repr(w)+" = "+repr(r)},1);
   code="A, x = "+py(A)+", "+py(x)+"\nprint([sum(v*w for v,w in zip(row,x)) for row in A])";output=repr(r);
  }else{
   const A=[[1,1],[0,1]],B=[[2,0],[0,1]],[left,right]=custom??(v?[B,A]:[A,B]);
   if(!validMatrix(left)||!validMatrix(right)||left[0].length!==right.length)throw Error("Enter two rectangular matrices (1–3 rows and columns, integer -3 to 3); inner dimensions must match.");
   const m=left.length,k=right.length,n=right[0].length,r=Array.from({length:m},()=>Array(n).fill(null));
   frame("Right-hand map "+k+"×"+n+" maps "+n+" coordinates into "+k+". Left-hand map "+m+"×"+k+" maps these into "+m+".",{type:"matrix-product",left,right,result:r,focus:null,extra:"Result shape "+m+" × "+n});
   for(let i=0;i<m;i++)for(let j=0;j<n;j++){
    const terms=left[i].map((x,h)=>x*right[h][j]);r[i][j]=terms.reduce((a,b)=>a+b,0);
    frame("Cell ("+i+","+j+"): "+left[i].map((x,h)=>"("+x+" × "+right[h][j]+")").join(" + ")+" = "+r[i][j],{type:"matrix-product",left,right,result:r,focus:[i,j],extra:"Row "+i+" · column "+j+" · inner length "+k},1);
   }
   code="A, B = "+py(left)+", "+py(right)+"\nprint([[sum(A[i][k]*B[k][j] for k in range(len(B))) for j in range(len(B[0]))] for i in range(len(A))])";output=repr(r);
  }break;
 }
 case "sample":{const items=v?[1,0,1,1,0,0,0,0]:[1,0,1,1];let count=0;for(let i=0;i<items.length;i++){count+=items[i];frame("Include every observation in the denominator.",bars([["event",count],["not event",i+1-count]],"observed "+(i+1)+" · proportion "+count+"/"+(i+1)),2);}code="items = "+py(items)+"\nprint(sum(items), len(items))";output=count+" "+items.length;break;}
 case "conditional":{const records=[[1,1],[1,0],[0,1],[1,1],[1,0],[0,0]],selected=records.filter(x=>x[v?0:1]===1),both=selected.filter(x=>x[v?1:0]===1).length;frame("Each pair records A and B.",rows(records.map((x,i)=>["case "+(i+1),"A="+x[0]+" B="+x[1]]),"all observations"));frame("Restrict denominator to "+(v?"A":"B")+".",bars([["both",both],["condition only",selected.length-both]],"conditional fraction "+both+"/"+selected.length),2);code="rows = "+py(records)+"\nselected = [r for r in rows if r["+ (v?0:1)+"] == 1]\nprint(sum(r["+(v?1:0)+"] for r in selected), len(selected))";output=both+" "+selected.length;break;}
 case "variance":{const a=v?[1,5,9]:[3,5,7],mean=5;let ss=0;frame("Mean is the balance point: 5.",bars(a.map((x,i)=>["x"+i,x]),"mean 5"));for(let i=0;i<a.length;i++){ss+=(a[i]-mean)**2;frame("Square deviation "+(a[i]-mean)+".",bars(a.map((x,j)=>["d²"+j,(x-mean)**2]),"partial squared sum "+ss),2);}frame("Population variance divides by n; sample variance by n-1.",rows([["sum squared",ss],["population denominator",a.length],["sample denominator",a.length-1]]),3);code="a = "+py(a)+"\nmean = sum(a)/len(a)\nss = sum((x-mean)**2 for x in a)\nprint(round(ss/len(a), 4), round(ss/(len(a)-1), 4))";output=String(Number((ss/a.length).toFixed(4)))+" "+(Number.isInteger(ss/(a.length-1))?(ss/(a.length-1)).toFixed(1):String(Number((ss/(a.length-1)).toFixed(4))));break;}
 case "expectation":{const a=v?[[0,1],[10,3]]:[[0,2],[10,2]],den=4,contrib=a.map(([x,w])=>x*w),sum=contrib.reduce((a,b)=>a+b,0);frame("Four equally weighted outcomes summarized by counts.",bars(a.map(([x,w])=>["outcome "+x,w]),"total weight 4"));frame("Multiply outcomes by weights, add, divide by 4.",bars(a.map(([x,w])=>["term "+x,x*w]),"weighted numerator "+sum),2);code="items = "+py(a)+"\nprint(sum(x*w for x,w in items)/4)";output=Number.isInteger(sum/4)?(sum/4).toFixed(1):String(sum/4);break;}
 case "sampling":{
  const ns=custom??[4,16,v?256:64];if(!Array.isArray(ns)||ns.length!==3||ns.some(n=>!Number.isInteger(n)||n<1||n>256))throw Error("Enter three integer sample sizes from 1 to 256.");
  for(const n of ns){
   const bins=Array(11).fill(0);let probability=2**(-n);
   for(let k=0;k<=n;k++){bins[Math.round(10*k/n)]+=probability;probability*= (n-k)/(k+1);}
   const se=.5/Math.sqrt(n);
   frame("Exact distribution of the fraction of heads K/n, for "+n+" independent fair-coin flips. Its center stays .5; its modeled spread is .5/√n.",{type:"sampling",n,bins,extra:"Standard error "+Number(se.toFixed(6))},1);
  }
  code="from math import sqrt\nprint(\"[\" + \", \".join(f\"{0.5/sqrt(n):.6f}\" for n in "+py(ns)+") + \"]\")";output="["+ns.map(n=>(.5/Math.sqrt(n)).toFixed(6)).join(", ")+"]";break;
 }
 case "pair":{const a=v?[3,3]:[2,5,1,8],target=v?6:9,seen=new Map();let out=[];for(let i=0;i<a.length;i++){const x=a[i],need=target-x;frame("Before adding "+x+", look for earlier "+need+".",arr(a,[i],"seen "+[...seen.keys()].join(", ")+" · need "+need),4);if(seen.has(need)){out=[seen.get(need),i];break;}seen.set(x,i);}frame("Result uses distinct indices.",arr(a,out,"indices "+repr(out)),7);code="a, target = "+py(a)+", "+target+"\nseen, out = {}, []\nfor i,x in enumerate(a):\n    need = target-x\n    if need in seen:\n        out = [seen[need],i]; break\n    seen[x] = i\nprint(out)";output=repr(out);break;}
 case "mixed":{const a=v?["A","B","C","D"]:["A","B","C","B"],seen=new Set();let scans=0,lookups=0,first="none";for(let i=0;i<a.length;i++){lookups++;let hit=false;for(let j=0;j<i;j++){scans++;if(a[j]===a[i]){hit=true;break;}}frame("Compare earlier scan versus one membership request.",bars([["scan comparisons",scans],["set requests",lookups]],"current "+a[i]),4);if(hit){first=a[i];break;}seen.add(a[i]);}code="a = "+py(a)+"\nseen = set()\nfirst = 'none'\nfor x in a:\n    if x in seen:\n        first=x; break\n    seen.add(x)\nprint(first)";output=first;break;}
 default:throw Error("Unknown M2 kind");
 }
 if(!frames.length)throw Error("No frames");
 return finish(code,output);
}

export function m2ClosureExperiment(kind,v,custom=null){
 const frames=[],snap=(caption,view,line=0)=>frames.push({caption,view:JSON.parse(JSON.stringify(view)),line});
 const repr=x=>Array.isArray(x)?"["+x.map(repr).join(", ")+"]":x===null?"None":typeof x==="string"?"'"+x+"'":typeof x==="boolean"?x?"True":"False":String(x);
 let code,output;
 if(kind==="merge-sort"||kind==="quick-sort"){
  const input=custom===null?(kind==="merge-sort"&&v?[[2,"Z"],[1,"A"],[2,"B"],[1,"Y"]]:v?[4,4,1,3,0]:[8,3,5,1]):custom;
  const integer=x=>Number.isInteger(x)&&Math.abs(x)<=99;
  const tagged=kind==="merge-sort"&&Array.isArray(input)&&input.length>0&&input.length<=4&&input.every(x=>Array.isArray(x)&&x.length===2&&integer(x[0])&&typeof x[1]==="string"&&/^[A-Z]$/.test(x[1]))&&new Set(input.map(x=>x[1])).size===input.length;
  if(!Array.isArray(input)||(!tagged&&(input.length>8||!input.every(integer))))throw Error(kind==="merge-sort"?"Use up to eight integers (-99 to 99), or up to four [priority, unique uppercase label] records.":"Use up to eight integers between -99 and 99.");
  const key=x=>tagged?x[0]:x, label=x=>tagged?x[0]+"·"+x[1]:String(x);
  const nodes=[],edges=[];
  const draw=(id,caption,extra,line)=>snap(caption,{type:"sort-tree",nodes,edges,active:[id],extra},line);
  function sort(a,depth=0,parent=null){
   const id=nodes.length,node={id,depth,values:[...a],status:"input"};nodes.push(node);if(parent!==null)edges.push([parent,id]);
   draw(id,"Enter sort with "+repr(a),"depth "+depth,1);
   if(a.length<=1){node.status="sorted";draw(id,"Base case returns directly.","return "+repr(a),1);return [...a];}
   let result;
   if(kind==="merge-sort"){
    const mid=Math.floor(a.length/2);draw(id,"Split at index "+mid+".",repr(a.slice(0,mid))+" | "+repr(a.slice(mid)),2);
    const left=sort(a.slice(0,mid),depth+1,id),right=sort(a.slice(mid),depth+1,id);
    result=[];let i=0,j=0;node.status="merging";node.values=[];
    while(i<left.length||j<right.length){
     const tie=i<left.length&&j<right.length&&key(left[i])===key(right[j]);
     const l=j===right.length||(i<left.length&&key(left[i])<=key(right[j]));
     if(tagged)snap(tie?"Equal priorities: predict which ticket should go first.":i===left.length||j===right.length?"One run is empty; take from the remaining run.":"Compare the first unconsumed priorities.",{type:"merge-runs",left:left.slice(i),right:right.slice(j),output:[...result],chosen:null,extra:"Compare priority only; labels identify arrival order."},6);
     result.push(l?left[i++]:right[j++]);node.values=[...result];
     if(tagged)snap("Take "+label(result.at(-1))+" from "+(l?"left":"right")+(tie?"; left-first keeps earlier arrival.":" run."),{type:"merge-runs",left:left.slice(i),right:right.slice(j),output:[...result],chosen:result.at(-1)[1],extra:"Merged prefix: sorted; equal priorities retain input order."},l?7:9);
     else draw(id,"Take "+label(result.at(-1))+" from "+(l?"left":"right")+" run.","left "+repr(left.slice(i))+" · right "+repr(right.slice(j)),l?7:9);
    }
   }else{
    const pivot=a[Math.floor(a.length/2)],lo=[],eq=[],hi=[];
    for(const x of a){(x<pivot?lo:x===pivot?eq:hi).push(x);draw(id,"Compare "+x+" to pivot "+pivot+".","< "+repr(lo)+" = "+repr(eq)+" > "+repr(hi),3);}
    result=[...sort(lo,depth+1,id),...eq,...sort(hi,depth+1,id)];
   }
   node.status="sorted";node.values=result;draw(id,"Return sorted run "+repr(result)+".","unwind",kind==="merge-sort"?10:6);return result;
  }
  output=repr(sort(input));
  code="def sort(a):\n    if len(a) <= 1: return a[:]\n"+(kind==="merge-sort"?"    mid = len(a)//2\n    left, right = sort(a[:mid]), sort(a[mid:])\n    i = j = 0\n    out = []\n    while i < len(left) or j < len(right):\n        if j == len(right) or (i < len(left) and "+(tagged?"left[i][0] <= right[j][0]":"left[i] <= right[j]")+ "):\n            out.append(left[i]); i += 1\n        else:\n            out.append(right[j]); j += 1\n    return out":"    pivot = a[len(a)//2]\n    lo = [x for x in a if x < pivot]\n    eq = [x for x in a if x == pivot]\n    hi = [x for x in a if x > pivot]\n    return sort(lo) + eq + sort(hi)")+"\nprint(sort("+repr(input)+"))";
 }else if(kind==="path"){
  const nodes=["A","B","C","D","E"],options=[["A","B"],["A","C"],["B","D"],["C","D"],["D","E"],["B","E"]],ids=custom===null?(v?[0,1,2,3]:[0,1,2,3,4]):custom;
  if(!Array.isArray(ids)||ids.some(i=>!Number.isInteger(i)||i<0||i>=options.length)||new Set(ids).size!==ids.length)throw Error("Choose distinct edge IDs 0–5.");
  const edges=options.filter((_,i)=>ids.includes(i)),adj=Object.fromEntries(nodes.map(n=>[n,[]]));for(const [a,b] of edges){adj[a].push(b);adj[b].push(a);}
  const queue=["A"],prev={A:null},path=[];
  const draw=(caption,current,line)=>snap(caption,{type:"graph",nodes,edges,active:current?[current]:[],seen:Object.keys(prev),extra:"frontier: "+queue.join(", "),positions:{A:[45,75],B:[145,30],C:[145,125],D:[245,75],E:[315,145]},predecessors:Object.entries(prev).filter(x=>x[1]!==null).map(([a,b])=>[b,a]),path},line);
  draw("Start from A; destination E.","A",2);
  while(queue.length){const x=queue.shift();draw("Remove "+x+" from the FIFO frontier.",x,4);if(x==="E")break;for(const y of adj[x])if(!Object.hasOwn(prev,y)){prev[y]=x;queue.push(y);draw("Discover "+y+" and store predecessor "+x+".",y,8);}}
  if(Object.hasOwn(prev,"E"))for(let x="E";x!==null;x=prev[x]){path.unshift(x);draw("Walk backward to "+x+".",x,13);}
  draw(path.length?"Recovered shortest path.":"Destination is unreachable.",null,14);output=repr(path);
  code="from collections import deque\nadj = {"+nodes.map(n=>repr(n)+":"+repr(adj[n])).join(",")+"}\nq = deque(['A']); prev = {'A': None}\nwhile q:\n    x = q.popleft()\n    if x == 'E': break\n    for y in adj[x]:\n        if y not in prev:\n            prev[y] = x; q.append(y)\npath = []\nif 'E' in prev:\n    x = 'E'\n    while x is not None:\n        path.append(x); x = prev[x]\nprint(path[::-1])";
 }else if(kind==="trie"){
  const words=["cat","car","dog"],query=custom===null?(v?"ca":"car"):custom;
  if(typeof query!=="string"||!/^[a-z]{0,8}$/.test(query))throw Error("Enter up to eight lowercase letters.");
  const nodes=["root"],edges=[],ends=new Set(),positions={root:[180,20],c:[80,65],d:[280,65],ca:[80,110],do:[280,110],cat:[35,160],car:[130,160],dog:[280,160]};
  const draw=(caption,active,extra)=>snap(caption,{type:"graph",nodes,edges,active,seen:[...ends],extra,positions,nodeLabels:nodes.map(n=>n==="root"?"root":n.at(-1)+(ends.has(n)?" ✓":""))},3);
  for(const w of words){let p="root";for(let i=1;i<=w.length;i++){const n=w.slice(0,i);if(!nodes.includes(n)){nodes.push(n);edges.push([p,n]);draw("Create edge for "+n.at(-1)+".",[n],"insert "+w);}p=n;}ends.add(w);draw("Mark terminal word.",[w],"stored "+w);}
  let prefix="",found=true;for(const ch of query){prefix+=ch;if(!nodes.includes(prefix)){found=false;draw("Missing edge "+ch+".",[],"query "+query);break;}draw("Follow "+ch+".",[prefix],"query "+query);}
  found=found&&ends.has(prefix);draw(found?"Terminal marker found.":"Not a complete stored word.",nodes.includes(prefix)?[prefix]:[],"result "+found);output=repr(found);
  code="root = {}\nfor word in "+repr(words)+":\n    node = root\n    for ch in word: node = node.setdefault(ch, {})\n    node['#'] = True\nnode = root\nfor ch in "+repr(query)+":\n    if ch not in node:\n        node = {}; break\n    node = node[ch]\nprint('#' in node)";
 }else if(kind==="union-find"){
  const operations=custom===null?(v?[[0,1],[2,3],[1,3]]:[[0,1],[2,3],[0,2],[4,5]]):custom;
  if(!Array.isArray(operations)||operations.length>8||!operations.every(p=>Array.isArray(p)&&p.length===2&&p.every(x=>Number.isInteger(x)&&x>=0&&x<6)))throw Error("Use up to eight pairs of node IDs 0–5.");
  const nodes=[0,1,2,3,4,5],parent=[...nodes],size=nodes.map(()=>1);
  const draw=(caption,active)=>{const levels={};for(const x of nodes){let d=0,r=x;while(parent[r]!==r){r=parent[r];d++;}(levels[d]??=[]).push(x);}
   const positions={};for(const [d,xs] of Object.entries(levels))xs.forEach((x,i)=>positions[x]=[(i+.5)*360/xs.length,25+Number(d)*57]);
   snap(caption,{type:"graph",nodes,edges:nodes.filter(x=>parent[x]!==x).map(x=>[x,parent[x]]),active,seen:nodes.filter(x=>parent[x]===x),extra:"parents "+repr(parent),positions},2);};
  function find(x){if(parent[x]!==x){parent[x]=find(parent[x]);draw("Compress the path from "+x+".",[x,parent[x]]);}return parent[x];}
  draw("Six separate groups.",[]);for(const [a,b] of operations){let x=find(a),y=find(b);if(x===y){draw("Already connected.",[x]);continue;}if(size[x]<size[y])[x,y]=[y,x];parent[y]=x;size[x]+=size[y];draw("Attach root "+y+" under "+x+".",[x,y]);}
  const roots=nodes.map(find);draw("Same root means same component.",[]);output=repr(roots);
  code="parent = list(range(6)); size = [1]*6\ndef find(x):\n    if parent[x] != x: parent[x] = find(parent[x])\n    return parent[x]\nfor a,b in "+repr(operations)+":\n    x,y = find(a),find(b)\n    if x == y: continue\n    if size[x] < size[y]: x,y = y,x\n    parent[y] = x; size[x] += size[y]\nprint([find(x) for x in range(6)])";
 }else throw Error("Unknown closure scene");
 return {code,output,frames};
}

// Dispatch continuity, now at the atomic rather than group boundary. These
// are reasons to need the next mechanism, not extra unrelated stories.
export const M2_CONCEPT_BRIDGES={
 growth:"The archive has repeated work. Next ask when a scan stops and how much memory it needs.",
 bounds:"Even a cheap scan can be fed by an expensive buffer. Next examine why resizing is occasional.",
 amortized:"A growing receipt buffer is now usable; to retrieve a receipt we need its index or a search.",
 scan:"The matching receipt may need to be inserted or removed without losing adjacent records.",
 shift:"A field inside one receipt is also ordered. Next search contiguous text rather than whole records.",
 substring:"Scanning text helped find patterns; frequent exact ID lookups now justify building an index.",
 bucket:"Collisions preserve full keys, but a crowded index suggests adjusting its capacity.",
 rehash:"Rebuilding keeps lookup possible; counts of repeated product IDs now use the same key lookup.",
 frequency:"A frequency table answers how many, not the order of actions. Next choose an undo structure.",
 stack:"Undo reverses recent actions; dispatch service must instead honor arrival order.",
 queue:"Requests preserve order; validating nested package delimiters needs the opposite end discipline.",
 brackets:"A matching stack remembers structure; next represent a chain with explicit links rather than indices.",
 "linked-insert":"Preserving successor references makes insertion safe; removal reverses the reachability change.",
 "linked-delete":"A chain may no longer terminate if links are erroneous; next detect that with identities.",
 cycle:"With chain integrity understood, sorted indexed records can enable logarithmic lookup.",
 binary:"The interval proof relies on order. Next create that order instead of assuming it.",
 bubble:"Bubble sorts by moving an extreme to the suffix; insertion instead preserves a sorted prefix.",
 insertion:"A sorted prefix is useful but repeated shifting is costly; merge sorted runs instead.",
 merge:"A single merge joins already-sorted runs. Next recursively split an unsorted batch and merge on return.",
 recursion:"The return rule generalizes from a single smaller call to a hierarchy of packages.",
 "recursive-tree":"Hierarchy processing needs a choice of visit order; next compare traversal strategies.",
 tree:"Traversal visits the hierarchy; an ordered hierarchy additionally enables pruning by value.",
 bst:"Search trees organize keys, but dispatch urgency only requires easy access to the smallest key.",
 heap:"After insertion, servicing the next urgent ticket requires removing the root and restoring order.",
 "heap-pop":"Urgency ordering does not implement prefix search or arbitrary connectivity; these need different structures.",
 trie:"A prefix index branches by characters; grouping stations by connectivity instead needs disjoint sets.",
 "union-find":"Connectivity tells whether stations are linked, not the route between them; next explore graph traversal.",
 bfs:"Breadth gives fewest-edge distances; depth follows a branch and backtracks instead.",
 dfs:"A traversal covers reachable vertices; next restart from unseen vertices to identify every region.",
 components:"Knowing regions does not recover the actual journey; store predecessor edges.",
 path:"Once a route is known, describe displacement and movement using coordinates.",
 vector:"Displacements can be combined; measuring their alignment motivates the dot product.",
 dot:"A projection extracts the component along a direction; transformations change all basis directions.",
 matrix:"A transformation maps one coordinate frame into another; composing maps requires matrix products.",
 "matrix-product":"After planning routes geometrically, quantify uncertainty about delivery outcomes.",
 sample:"An overall observed delay fraction can hide subgroup behavior; restrict to conditions.",
 conditional:"Conditional proportions describe event frequencies; delivery times require numerical spread.",
 variance:"Spread alone does not describe average cost under different probabilities; use weighted expectation.",
 expectation:"A theoretical expected outcome is different from a sample estimate; quantify the estimate's variability.",
 sampling:"Model assumptions and sample variability matter when choosing an algorithm from measured results.",
 pair:"The complement lookup keeps earlier values; compare it with other approaches under changed constraints.",
 mixed:"Review which invariant and data structure are appropriate before entering advanced algorithms.",
 "merge-sort":"Recursive merge creates stable sorted runs. Next compare partition-based sorting and its worst case.",
 "quick-sort":"Both sorts rely on shrinking subproblems. Next isolate the call/return mechanism and its base case."
};
