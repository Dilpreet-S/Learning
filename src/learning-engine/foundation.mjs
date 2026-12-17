import {ADVANCED_UNITS} from "./advanced.mjs";
// Original foundation curriculum. Visuals are bounded teaching simulations;
// applied line checks are not a general Python interpreter. All reference
// snippets are executed by real Python in CI.
const fFrame=(label,line,caption,nodes,links=[],output="—")=>({label,line,caption,nodes,links,output});
const fNode=(name,value,kind="value",active=false)=>({name,value,kind,active});
const fQ=(kind,prompt,code,answer,wrong,reason,misconceptions,why,py=null,stdout=null)=>({kind,prompt,code,answer,wrong,reason,misconceptions,why,py,stdout});
export const FOUNDATION_UNITS=[
{
 id:"variables-04",title:"Names and variables",week:1,requires:["representation-03"],minutes:15,
 question:"Why give a value a name?",context:"The lab counter works, but each report repeats numbers. Give the morning count a name so a later instruction can reuse it.",carry:"Earlier: Python distinguishes values and types.",next:"Now we can combine named values using operators.",takeaway:"A name refers to a value; assigning again changes the binding.",
 objective:"Trace assignment, reassignment and value reuse.",rule:"Evaluate the right side first, then bind the name on the left to that value.",
 vocab:[["binding","Association between a name and an object","count = 8 binds count to the integer 8."],["reassignment","Binding an existing name to a different value","count = count + 1 changes the binding."]],
 ladder:["A label lets me reuse a value.","Assignment binds a name to an object.","I trace the right-hand expression before updating the binding.","Reassignment changes a name's binding; it does not retroactively change other names."],
 model:n=>({code:"count = "+n+"\nold = count\ncount = count + 2\nprint(old, count)",frames:[
 fFrame("Bind",0,"The name points to the integer object.",[fNode("count","name","name",true),fNode("object A",n,"value",true)],[["count","object A"]]),
 fFrame("Reuse",1,"Both names now refer to the same integer.",[fNode("count","name","name"),fNode("old","name","name",true),fNode("object A",n)],[["count","object A"],["old","object A"]]),
 fFrame("Rebind",2,"Addition makes a new value; old still refers to the first.",[fNode("count","name","name",true),fNode("old","name","name"),fNode("object A",n),fNode("object B",n+2,"value",true)],[["count","object B"],["old","object A"]],n+" "+(n+2))
 ]}),edge:{question:"Does count = count + 2 mean equality?",explanation:"No. Python assignment evaluates the expression on the right before binding the left name. Integers are immutable; the original value is not changed."},
 apply:"Reuse the input count instead of hard-coding the result.",example:"count = 8\ncount = count + 2\nprint(count)",explain:"Explain why old does not change when count is reassigned.",
 task:{prompt:"Complete the missing line: update count by adding 3.",template:"count = 6\n# YOUR LINE\nprint(count)",accepted:["count = count + 3","count += 3"],expected:["9"],hint:"Use the previous value on the right of =.",reference:"count = count + 3"},
 drills:[
 fQ("predict","What prints?","x = 4\ny = x\nx = 7\nprint(y)", "4",["7","Error"],"Reassigning x does not rebind y.",["Names stay linked forever.","Assignment copies every future change."],"y still refers to 4.","x = 4\ny = x\nx = 7\nprint(y)","4\n"),
 fQ("flaw","Which line updates the current count by one?","count = 8","count = count + 1",["count = 1","count + 1"],"Assignment stores the newly evaluated value under the name.",["An expression alone updates a binding.","The original number is always discarded."],"Evaluate count + 1, then bind count."),
 fQ("explain","What does a name represent?","total = 13","A reference to an object",["A box physically containing every byte of the object","A command to print the value"],"Python names are bound to objects.",["Every name owns a separate physical copy.","Names automatically display their values."],"Names refer to values, not a guaranteed physical memory layout."),
 fQ("predict","What prints?","a = 2\nb = a + 3\na = 9\nprint(b)","5",["12","9"],"b was evaluated using the old a.",["b recomputes whenever a changes.","a and b are always the same."],"The expression runs once at assignment.","a = 2\nb = a + 3\na = 9\nprint(b)","5\n"),
 fQ("flaw","Which line preserves the original reading before increasing count?","count = 5\n# missing\ncount = count + 4","original = count",["original = count + 4","count = original"],"Bind original before reassigning count.",["Store the new reading as original.","Read an undefined name."],"Original must refer to the earlier integer."),
 fQ("predict","What prints?","a = 3\na = a + a\nprint(a)","6",["3","Error"],"Both right-hand references resolve before reassignment.",["One a is already updated.","The assignment is a mathematical equation."],"The right side evaluates to 6.","a = 3\na = a + a\nprint(a)","6\n")]
},
{
 id:"operators-05",title:"Operators and data types",week:2,requires:["variables-04"],minutes:16,
 question:"How can we calculate more than a total?",context:"The lab packs samples in boxes of four. It needs full boxes and leftovers, not a rounded decimal.",carry:"Earlier: use a name to refer to the sample count.",next:"A leftover count lets us ask a yes/no question.",takeaway:"Choose operators that match the meaning of the result.",
 objective:"Distinguish addition, multiplication, division, floor division and remainder for positive counts.",rule:"For nonnegative integers and a positive divisor, // gives complete groups and % gives the remainder; / produces a floating-point quotient.",
 vocab:[["operand","Value supplied to an operator","In n % 4, n and 4 are operands."],["remainder","Amount left after complete integer groups","13 % 4 is 1."],["precedence","Rules determining evaluation order","Multiplication binds more tightly than addition."]],
 ladder:["Fill whole boxes, then count leftovers.","Floor division gives the quotient; modulo gives the remainder.","I use integer grouping instead of rounding a floating-point result.","For nonnegative n and positive d, n = (n // d) * d + n % d."],
 model:n=>{const count=n+5,full=Math.floor(count/4),left=count%4;return {code:"count = "+count+"\nboxes = count // 4\nleft = count % 4\nprint(boxes, left)",frames:[
 fFrame("Input",0,"Samples arrive; each box holds four.",[fNode("samples",Array(count).fill("●"),"array",true),fNode("capacity",4)]),
 fFrame("Full groups",1,"Floor division counts complete groups.",[fNode("samples",Array(count).fill("●"),"array"),fNode("full boxes",Array(full).fill("4"),"array",true),fNode("boxes",full,"value",true)],[["samples","full boxes"],["full boxes","boxes"]]),
 fFrame("Remainder",2,"Modulo gives the unboxed samples.",[fNode("full boxes",Array(full).fill("4"),"array"),fNode("leftover",Array(left).fill("●"),"array",true),fNode("left",left,"value",true)],[["leftover","left"]],full+" "+left)
 ]}},edge:{question:"What changes if the count is exactly divisible?",explanation:"The remainder is zero. For negative integers Python floor division rounds toward negative infinity; this lab uses nonnegative counts only."},
 apply:"Packing, pagination and batch processing need whole groups and remainders.",example:"count = 13\nprint(count // 4, count % 4)",explain:"Why is // more useful than / when counting complete boxes?",
 task:{prompt:"Fill the line to calculate leftovers from 19 samples in boxes of 5.",template:"count = 19\n# YOUR LINE\nprint(left)",accepted:["left = count % 5"],expected:["4"],hint:"Modulo gives what remains after complete groups.",reference:"left = count % 5"},
 drills:[
 fQ("predict","What prints?","print(17 // 5, 17 % 5)","3 2",["3.4 0","4 3"],"Three full groups leave two.",["Floor division rounds to nearest.","Modulo gives the quotient."],"17 = 3 × 5 + 2.","print(17 // 5, 17 % 5)","3 2\n"),
 fQ("flaw","Which expression gives complete boxes?","count = 14; capacity = 4","count // capacity",["count / capacity","count % capacity"],"Use floor division for complete groups.",["True division always returns an integer.","The remainder counts full groups."],"14 // 4 is 3, with two remaining."),
 fQ("explain","Which is evaluated first?","2 + 3 * 4","3 * 4",["2 + 3","All at the same time"],"Multiplication has higher precedence than addition.",["Python always evaluates operators strictly left to right.","Addition always has priority."],"Multiplication yields 12, then addition yields 14.","print(2 + 3 * 4)","14\n"),
 fQ("predict","What prints?","print(12 % 4)","0",["3","4"],"There are no leftover units.",["Modulo counts full groups.","Modulo returns the divisor."],"12 divides evenly.","print(12 % 4)","0\n"),
 fQ("predict","What prints?","print((2 + 3) * 4)","20",["14","12"],"Parentheses group the addition first.",["Parentheses are ignored.","Multiplication always wins even inside parentheses."],"5 times 4 is 20.","print((2 + 3) * 4)","20\n"),
 fQ("flaw","Which expression gives pages needed for 13 rows, 5 per page?","13 rows; 5 per page","(13 + 5 - 1) // 5",["13 // 5","13 % 5"],"A partial page needs an extra page.",["Only complete pages count.","The remainder is the number of pages."],"13 requires three pages; the ceiling formula works for nonnegative integers and positive page size.","print((13 + 5 - 1) // 5)","3\n")]
},
{
 id:"boolean-06",title:"Boolean logic",week:2,requires:["operators-05"],minutes:14,
 question:"How can a program tell if a sample is ready?",context:"The lab can release a batch only if it has at least four samples and the quality check passed. Numbers alone cannot express that decision.",carry:"Earlier: operators calculate values.",next:"Use a Boolean result to choose which instruction runs.",takeaway:"A predicate produces True or False; and combines requirements.",
 objective:"Evaluate comparisons and Boolean and/or/not.",rule:"Comparisons produce booleans. For Boolean operands, and needs both True, or needs at least one, and not inverts the value.",
 vocab:[["predicate","Expression that evaluates to a truth value","count >= 4 is a predicate."],["Boolean","True or False value","ready is Boolean."],["conjunction","Logical and","Both conditions must hold."]],
 ladder:["Both requirements need to pass.","A comparison returns a Boolean; and combines predicates.","I model each release requirement independently before combining them.","I test each Boolean branch, including the exact threshold and false conditions."],
 model:n=>{const quality=n%2===0,countOK=n>=4,ready=countOK&&quality;return {code:"count = "+n+"\nquality = "+(quality?"True":"False")+"\nready = count >= 4 and quality\nprint(ready)",frames:[
 fFrame("Read inputs",0,"We have a count and a quality flag.",[fNode("count",n,"value",true),fNode("quality",quality?"True":"False","bool",true)]),
 fFrame("Compare",2,"Check the threshold and quality separately.",[fNode("count",n),fNode("count >= 4",countOK?"True":"False","bool",true),fNode("quality",quality?"True":"False","bool")],[["count","count >= 4"]]),
 fFrame("Combine",2,"Both predicates must be true.",[fNode("count >= 4",countOK?"True":"False","bool"),fNode("quality",quality?"True":"False","bool"),fNode("ready",ready?"True":"False","bool",true)],[["count >= 4","ready"],["quality","ready"]],ready?"True":"False")
 ]}},edge:{question:"What if one requirement is sufficient?",explanation:"Use or for alternatives. With Boolean operands, False or True is True. Python and/or short-circuit and can return non-Boolean operands; here both operands are booleans."},
 apply:"Validate a batch before sending it downstream.",example:"count = 4\nquality = True\nprint(count >= 4 and quality)",explain:"Explain why a true count comparison does not guarantee release.",
 task:{prompt:"Fill the line to mark ready only when count is at least 5 and quality passed.",template:"count = 5\nquality = False\n# YOUR LINE\nprint(ready)",accepted:["ready = count >= 5 and quality","ready = quality and count >= 5"],expected:["False"],hint:"Combine the comparison and Boolean flag with and.",reference:"ready = count >= 5 and quality"},
 drills:[
 fQ("predict","What prints?","print(5 >= 5 and False)","False",["True","5"],"and needs both Boolean operands true.",["One true operand suffices.","A comparison returns the original number."],"The first comparison is true; the second operand is false.","print(5 >= 5 and False)","False\n"),
 fQ("flaw","Which comparison includes exactly 4?","Minimum count = 4","count >= 4",["count > 4","count == 5"],">= includes equality.",["> includes equality.","==5 checks every count above four."],"The boundary belongs to the accepted set."),
 fQ("explain","Which rule requires at least one approval?","a and b are Boolean flags","a or b",["a and b","not a"],"or accepts either or both true.",["and accepts either.","not a checks b."],"Both false is the only false case."),
 fQ("predict","What prints?","print(not (3 < 4))","False",["True","3"],"not negates the comparison result.",["not changes the number.","Parentheses remove the comparison."],"3 < 4 is True; negation is False.","print(not (3 < 4))","False\n"),
 fQ("predict","What prints?","print(False or True)","True",["False","Error"],"One true Boolean satisfies or.",["or requires both true.","Different booleans cannot be combined."],"The result is True.","print(False or True)","True\n"),
 fQ("flaw","Which rule rejects a batch if quality failed?","count >= 4; quality is Boolean","count >= 4 and quality",["count >= 4 or quality","not quality"],"Both conditions are required for acceptance.",["or guarantees both.","not quality means passed."],"A failed quality flag makes the conjunction false.")]
},
{
 id:"conditions-07",title:"Conditions and branching",week:2,requires:["boolean-06"],minutes:16,
 question:"How can code choose between two actions?",context:"Instead of just showing a Boolean, the lab report should print READY or WAIT based on whether it has enough samples.",carry:"Earlier: a comparison produces True or False.",next:"One decision handles one batch; repeating it handles many batches.",takeaway:"An if statement chooses a path; indentation defines its body.",
 objective:"Trace if/else execution and threshold boundaries.",rule:"Evaluate the if condition once; execute its indented body if true, otherwise its else body.",
 vocab:[["branch","One path of execution","The else branch handles false."],["indentation","Leading whitespace defining a Python block","Four spaces indent the body."],["control flow","Order in which instructions execute","if changes the next instruction."]],
 ladder:["Choose one of two paths.","The predicate controls which block executes.","I trace only the branch taken and test its boundary.","I check true, false and exact-threshold cases rather than assuming both bodies execute."],
 model:n=>{const ready=n>=4;return {code:"count = "+n+"\nif count >= 4:\n    print('READY')\nelse:\n    print('WAIT')",frames:[
 fFrame("Read",0,"The program receives the count.",[fNode("count",n,"value",true)]),
 fFrame("Decide",1,"The condition selects one path.",[fNode("count >= 4",ready?"True":"False","bool",true),fNode("true path","READY","branch",ready),fNode("false path","WAIT","branch",!ready)],[["count >= 4",ready?"true path":"false path"]]),
 fFrame("Execute",ready?2:4,"Only the selected body runs.",[fNode("true path","READY","branch",ready),fNode("false path","WAIT","branch",!ready),fNode("output",ready?"READY":"WAIT","value",true)],[[ready?"true path":"false path","output"]],ready?"READY":"WAIT")
 ]}},edge:{question:"What if count equals four?",explanation:"The >= comparison is true at the boundary. Using > would incorrectly exclude exactly four. An if without else simply skips its body when false."},
 apply:"Choose a report status using a threshold.",example:"count = 2\nif count >= 4:\n    print('READY')\nelse:\n    print('WAIT')",explain:"Explain why the false branch is skipped when the condition is true.",
 task:{prompt:"Fill the if header to print OK for a reading at least 10.",template:"reading = 10\n# YOUR LINE\n    print('OK')\nelse:\n    print('LOW')",accepted:["if reading >= 10:"],expected:["OK"],hint:"The condition includes 10; end the header with a colon.",reference:"if reading >= 10:"},
 drills:[
 fQ("predict","What prints?","n = 4\nif n >= 4:\n    print('yes')\nelse:\n    print('no')","yes",["no","yes then no"],"The predicate is true, so only the if body runs.",["Both bodies run in order.","Equality makes >= false."],"The boundary is accepted.","n = 4\nif n >= 4:\n    print('yes')\nelse:\n    print('no')","yes\n"),
 fQ("flaw","Which header rejects zero and accepts positive counts?","if ...:\n    print('positive')","if count > 0:",["if count >= 0:","if count == 0:"],"> excludes zero.",[">= excludes equality.","== accepts any positive value."],"The rule must exclude the boundary zero."),
 fQ("explain","What determines which statements belong to an if body?","if ready:\n    print('go')\nprint('done')","Indentation",["Quotes","The print function"],"Python uses indentation to define blocks.",["All lines after if belong to it.","Quoted text defines blocks."],"The final print is outside the block."),
 fQ("predict","What prints?","n = 0\nif n > 0:\n    print('yes')\nprint('done')","done",["yes then done","Nothing"],"The if body is skipped, then execution continues outside.",["A false if ends the program.","A body runs regardless."],"Only the unindented print runs.","n = 0\nif n > 0:\n    print('yes')\nprint('done')","done\n"),
 fQ("predict","What prints?","n = 3\nif n >= 4:\n    print('ready')\nelse:\n    print('wait')","wait",["ready","Both"],"The else block runs when the condition is false.",["The if body always runs.","else executes in addition to if."],"3 is below four.","n = 3\nif n >= 4:\n    print('ready')\nelse:\n    print('wait')","wait\n"),
 fQ("flaw","What test best catches > versus >= at a threshold of 10?","Accept at least 10","10",["100","0"],"The conditions differ at the equality boundary.",["Very large values distinguish them.","Zero distinguishes them."],"Only the exact threshold exposes this boundary error.")]
},
{
 id:"loops-08",title:"Loops and accumulation",week:3,requires:["conditions-07"],minutes:18,
 question:"How do we repeat work without repeating code?",context:"The lab now receives two daily batch counts. Repeating the same addition by hand is tedious; let the machine update a running total for each item.",carry:"Earlier: control flow chooses instructions.",next:"Store collections of readings so loops can work over any number of items.",takeaway:"A loop repeats a body; the accumulator retains its value between iterations.",
 objective:"Trace a for loop over a small collection and a running total.",rule:"for binds the loop variable to each item in order; initialize the accumulator once before the loop.",
 vocab:[["iteration","One execution of a loop body","Each count produces one iteration."],["accumulator","Value updated across iterations","total accumulates counts."],["iterable","Object that supplies items one at a time","A list is iterable."]],
 ladder:["Add one item at a time.","The loop binds each item and updates an accumulator.","I initialize outside the loop and trace the invariant after every iteration.","After k iterations, total equals the sum of the first k items."],
 model:n=>({code:"total = 0\nfor count in ["+n+", 5]:\n    total = total + count\nprint(total)",frames:[
 fFrame("Initialize",0,"Before any item, total is zero.",[fNode("items",[n,5],"array"),fNode("total",0,"value",true)]),
 fFrame("Iteration 1",2,"The first item is added to the accumulator.",[fNode("items",[n,5],"array"),fNode("count",n,"value",true),fNode("total",n,"value",true)],[["items","count"],["count","total"]]),
 fFrame("Iteration 2",2,"The second item is added to the previous total.",[fNode("items",[n,5],"array"),fNode("count",5,"value",true),fNode("total",n+5,"value",true)],[["items","count"],["count","total"]],n+5)
 ]}),edge:{question:"What if the list is empty?",explanation:"The body never runs. A total initialized to zero remains zero. Resetting total inside the loop loses previous work."},
 apply:"Aggregate readings without writing one addition per reading.",example:"total = 0\nfor count in [2, 4]:\n    total = total + count\nprint(total)",explain:"State what total means after each iteration, including before the first.",
 task:{prompt:"Fill the indented update expression. The final total should include every item.",template:"total = 0\nfor count in [3, 7, 2]:\n    # YOUR LINE\nprint(total)",accepted:["total = total + count","total += count","total = count + total"],expected:["12"],hint:"Add the current item to the previous total, not to zero.",reference:"total = total + count"},
 drills:[
 fQ("predict","What prints?","total = 0\nfor x in [2, 3]:\n    total = total + x\nprint(total)","5",["3","0"],"The accumulator is reused between iterations.",["total resets automatically.","The loop body never runs."],"The trace is 0 → 2 → 5.","total = 0\nfor x in [2, 3]:\n    total = total + x\nprint(total)","5\n"),
 fQ("flaw","Where should total = 0 go?","We need a sum across all items.","Before the loop",["Inside every iteration","After the loop"],"Initialize once to preserve accumulated work.",["Reset each time to preserve previous values.","Reset after the loop to display the sum."],"Repeated resetting discards earlier contributions."),
 fQ("explain","What does the loop variable x contain during the second iteration?","for x in [7, 9]: ...","9",["1","The entire list"],"for visits item values in order.",["for always assigns indices.","x always refers to the collection."],"The second item is 9."),
 fQ("predict","What prints?","total = 0\nfor x in []:\n    total = total + x\nprint(total)","0",["Error","Nothing"],"An empty iterable produces zero iterations.",["A loop must run at least once.","The print is skipped."],"Initialization remains visible.","total = 0\nfor x in []:\n    total = total + x\nprint(total)","0\n"),
 fQ("predict","What prints?","total = 0\nfor x in [3, 5]:\n    total = x\nprint(total)","5",["8","0"],"The assignment replaces total instead of accumulating.",["= automatically adds.","The first value is never replaced."],"The last iteration assigns 5.","total = 0\nfor x in [3, 5]:\n    total = x\nprint(total)","5\n"),
 fQ("flaw","Which update counts items above 4?","for x in [2, 7, 5]:\n    if x > 4:\n        # update","count = count + 1",["count = count + x","count = 0"],"A count adds one for each matching item.",["Counting adds each item's magnitude.","Resetting increments the count."],"Initialize count before the loop; two items qualify.")]
},
{
 id:"collections-09",title:"Strings, lists and indexing",week:3,requires:["loops-08"],minutes:16,
 question:"How do we retrieve one item from a sequence?",context:"Our lab stores readings in order. To inspect the first or last one, we need a reliable way to identify positions.",carry:"Earlier: a for loop visits each item.",next:"When two names point to the same list, changes can affect both.",takeaway:"Sequences have positions; Python indices start at zero.",
 objective:"Trace indexing, length and out-of-range errors.",rule:"For a nonempty sequence, index 0 is first, len(sequence)-1 is last, and -1 also selects the last item.",
 vocab:[["sequence","Ordered collection of elements","Lists and strings are sequences."],["index","Integer position used to access an item","items[0] selects the first item."],["length","Number of items","len(items) counts elements."]],
 ladder:["Positions let me retrieve a reading.","An index selects an element in a zero-based sequence.","I distinguish an item value from its index and validate bounds.","For length n, valid nonnegative indices range from 0 to n-1."],
 model:n=>({code:"readings = ["+n+", 5, 9]\nfirst = readings[0]\nlast = readings[-1]\nprint(first, last)",frames:[
 fFrame("Sequence",0,"The list contains three items in order.",[fNode("readings",[n,5,9],"array",true),fNode("length",3)]),
 fFrame("First index",1,"Index zero selects the first element.",[fNode("readings",[n,5,9],"array:0",true),fNode("first",n,"value",true)],[["readings","first"]]),
 fFrame("Last index",2,"Index -1 selects the last element.",[fNode("readings",[n,5,9],"array:2",true),fNode("first",n),fNode("last",9,"value",true)],[["readings","last"]],n+" 9")
 ]}),edge:{question:"What happens at index 3 in a three-item list?",explanation:"It raises IndexError. The largest nonnegative valid index is 2. Strings use the same indexing convention, but individual characters cannot be reassigned."},
 apply:"Inspect boundary readings in a batch.",example:"readings = [8, 5, 9]\nprint(readings[0], readings[-1])",explain:"Explain why length and last index differ by one.",
 task:{prompt:"Fill the line to select the last reading using an index that works for any nonempty list.",template:"readings = [4, 6, 11]\n# YOUR LINE\nprint(last)",accepted:["last = readings[-1]","last = readings[len(readings) - 1]"],expected:["11"],hint:"Python supports negative indices; -1 is the last item.",reference:"last = readings[-1]"},
 drills:[
 fQ("predict","What prints?","print([7, 9, 2][1])","9",["7","2"],"Index 1 refers to the second item.",["Indices start at 1.","The index is the item value."],"Index zero is first.","print([7, 9, 2][1])","9\n"),
 fQ("flaw","Which index is invalid?","items = [3, 4, 5]","3",["0","-1"],"The largest nonnegative index is len(items)-1.",["Length is always a valid index.","Negative indices are never allowed."],"Index 3 is outside the list."),
 fQ("explain","What is len('lab')?","'lab'","3",["2","0"],"Length counts elements rather than the last index.",["Length returns the last index.","Strings are not sequences."],"There are three characters.","print(len('lab'))","3\n"),
 fQ("predict","What prints?","print('lab'[-1])","b",["l","a"],"Negative one indexes the final character.",["Negative one selects first.","Indexing a string reverses it."],"The last character is b.","print('lab'[-1])","b\n"),
 fQ("predict","What prints?","items = [4, 5]\nprint(len(items), items[0])","2 4",["1 5","4 2"],"len counts items; index zero selects first.",["len is last index.","Index zero is last."],"There are two items, first is four.","items = [4, 5]\nprint(len(items), items[0])","2 4\n"),
 fQ("flaw","What should be checked before accessing items[-1]?","items may be empty","len(items) > 0",["len(items) >= 0","items[0] == 0"],"A last element exists only for a nonempty sequence.",["All lengths guarantee a last item.","Reading index zero is safe for an empty list."],"An empty list has no valid index.")]
},
{
 id:"references-10",title:"References, mutation and copying",week:3,requires:["collections-09"],minutes:18,
 question:"Why did changing a working list change the original?",context:"The lab needs to try an extra reading without altering the source batch. Assignment alone creates another name for the same list, not a copy.",carry:"Earlier: names refer to objects and lists store ordered items.",next:"Package safe list operations into reusable functions.",takeaway:"Mutation changes an object; reassignment changes a binding; copy creates a new outer list.",
 objective:"Distinguish shared references, append and shallow copying.",rule:"work = raw shares the list. work.append(x) mutates it. work = raw.copy() creates a separate outer list.",
 vocab:[["alias","Another name for the same object","work and raw can alias one list."],["mutation","Change to an existing object's contents","append mutates a list."],["shallow copy","New outer collection sharing nested objects","copy separates the outer list."]],
 ladder:["Two labels can point to one list.","Assignment creates an alias; append mutates the shared object.","I copy before mutating when the source must remain unchanged.","A shallow copy separates the outer container, not recursively nested objects."],
 model:(n,variant=0)=>{const copy=variant===1,extra=9;return {code:"raw = ["+n+", 5]\nwork = raw"+(copy?".copy()":"")+"\nwork.append("+extra+")\nprint(raw, work)",frames:[
 fFrame("Original",0,"raw refers to the original list object.",[fNode("raw","name","name"),fNode("list A",[n,5],"array",true)],[["raw","list A"]]),
 fFrame(copy?"Copy":"Alias",1,copy?"copy creates a new outer list.":"Assignment binds work to the same object.",[fNode("raw","name","name"),fNode("work","name","name",true),fNode("list A",[n,5],"array"),...(copy?[fNode("list B",[n,5],"array",true)]:[])],[["raw","list A"],["work",copy?"list B":"list A"]]),
 fFrame("Append",2,copy?"Only the copied list changes.":"Both names see the same mutated list.",[fNode("raw","name","name"),fNode("work","name","name"),fNode("list A",copy?[n,5]:[n,5,extra],"array",!copy),...(copy?[fNode("list B",[n,5,extra],"array",true)]:[])],[["raw","list A"],["work",copy?"list B":"list A"]],(copy?"["+n+", 5]":"["+n+", 5, 9]")+" ["+n+", 5, 9]")
 ]}},variants:["Shared reference","Shallow copy"],edge:{question:"Does copy recursively copy a nested list?",explanation:"No. A shallow copy creates a new outer list, but nested mutable objects can still be shared. Deep copying is a separate operation."},
 apply:"Create a safe working batch before adding a new reading.",example:"raw = [8, 5]\nwork = raw.copy()\nwork.append(9)\nprint(raw, work)",explain:"Explain assignment versus mutation versus a shallow copy.",
 task:{prompt:"Fill the line so appending to work does not mutate raw.",template:"raw = [2, 3]\n# YOUR LINE\nwork.append(4)\nprint(raw, work)",accepted:["work = raw.copy()","work = raw[:]","work = list(raw)"],expected:["[2, 3] [2, 3, 4]"],hint:"Create a separate outer list before append.",reference:"work = raw.copy()"},
 drills:[
 fQ("predict","What prints?","raw = [1, 2]\nwork = raw\nwork.append(3)\nprint(raw)","[1, 2, 3]",["[1, 2]","None"],"Both names refer to the same mutable list.",["Assignment makes an independent copy.","append replaces the name with None."],"The object changes through either reference.","raw = [1, 2]\nwork = raw\nwork.append(3)\nprint(raw)","[1, 2, 3]\n"),
 fQ("flaw","Which line creates an independent outer list?","raw = [1, 2]","work = raw.copy()",["work = raw","work = raw.append(3)"],"copy creates a new outer container.",["Assignment copies mutable objects.","append returns the new list."],"append returns None and changes raw."),
 fQ("explain","What changes when append runs?","items.append(4)","The existing list object",["Only the variable name","A new list every time"],"append mutates the list in place.",["append rebinds the variable.","append always allocates a distinct list object."],"Every alias observes the updated contents."),
 fQ("predict","What prints?","a = [1]\nb = a.copy()\nb.append(2)\nprint(a)","[1]",["[1, 2]","None"],"The copied outer list is separate.",["copy leaves both names on one list.","append changes all lists."],"a stays unchanged.","a = [1]\nb = a.copy()\nb.append(2)\nprint(a)","[1]\n"),
 fQ("predict","What prints?","a = [1]\nb = a\nb = [2]\nprint(a)","[1]",["[2]","[1, 2]"],"Reassignment changes b's binding, not a's object.",["Rebinding always mutates shared objects.","Assignment concatenates lists."],"a still refers to the first list.","a = [1]\nb = a\nb = [2]\nprint(a)","[1]\n"),
 fQ("flaw","Why can a nested list still change after a shallow copy?","a = [[1]]\nb = a.copy()\nb[0].append(2)","The inner list is still shared.",["The outer lists are the same object.","append never mutates."],"Shallow copying copies references to nested elements.",["Shallow copy recursively duplicates every object.","Nested objects cannot mutate."],"The outer lists differ but their inner list aliases.")]
},
{
 id:"functions-11",title:"Functions, scope and return",week:4,requires:["references-10"],minutes:18,
 question:"How do we avoid rewriting the same calculation?",context:"Every lab shift needs the same count update. Define the calculation once and call it with different inputs.",carry:"Earlier: names, values, control flow and collections.",next:"Now we can test a small reusable function and handle bad input.",takeaway:"A call creates local bindings; return sends a value back.",
 objective:"Trace function definition, call, parameters, local scope and return.",rule:"def defines a function; calling it binds arguments to local parameters, executes its body, and returns a value.",
 vocab:[["parameter","Name declared in a function definition","count is a parameter."],["argument","Value supplied at a call","8 is an argument."],["return","Send a value back to the caller","return count + 2."],["scope","Region where a name can be resolved","Local names belong to a call."]],
 ladder:["A reusable recipe takes an input and gives a result.","A call binds arguments to parameters and returns a value.","I keep local state separate from the caller's bindings.","I reason about input/output contracts and test calls with different arguments."],
 model:n=>({code:"def add_extra(count):\n    return count + 2\nresult = add_extra("+n+")\nprint(result)",frames:[
 fFrame("Define",0,"def binds the function name; its body has not run.",[fNode("caller","global scope","scope"),fNode("add_extra","function","value",true)],[["caller","add_extra"]]),
 fFrame("Call",2,"The argument is bound to a local parameter.",[fNode("caller argument",n),fNode("local count",n,"scope",true),fNode("expression",n+" + 2")],[["caller argument","local count"],["local count","expression"]]),
 fFrame("Return",1,"The return value flows back; the local call ends.",[fNode("return value",n+2,"value",true),fNode("caller result",n+2,"scope",true)],[["return value","caller result"]],n+2)
 ]}),edge:{question:"What if the function prints instead of returning?",explanation:"print displays text; it does not return the printed value. A Python function that reaches the end without return returns None."},
 apply:"Turn the report update into a reusable function.",example:"def add_extra(count):\n    return count + 2\nprint(add_extra(8))",explain:"Explain the difference between a parameter, an argument, and the returned value.",
 task:{prompt:"Fill the function body so add_extra returns count + 3, not just prints it.",template:"def add_extra(count):\n    # YOUR LINE\nprint(add_extra(4))\nprint(add_extra(10))",accepted:["return count + 3","return 3 + count"],expected:["7","13"],hint:"Use return to send the computed value back.",reference:"return count + 3"},
 drills:[
 fQ("predict","What prints?","def f(x):\n    return x + 2\nprint(f(3))","5",["3","None"],"The call binds x to 3 and returns the sum.",["def immediately executes the body.","return only displays text."],"The caller receives 5.","def f(x):\n    return x + 2\nprint(f(3))","5\n"),
 fQ("flaw","Which body sends a numeric result to the caller?","def f(x):","return x + 1",["print(x + 1)","x + 1"],"return transfers the computed value to the caller.",["print returns the displayed number.","An expression alone automatically returns."],"Without return, Python returns None."),
 fQ("explain","Which is the argument?","def f(x): ...\nf(7)","7",["x","f"],"The call supplies 7 to the parameter x.",["The definition parameter is the argument.","The function name is the argument."],"x is the parameter."),
 fQ("predict","What prints?","x = 10\ndef f(x):\n    return x + 1\nprint(f(3), x)","4 10",["4 4","11 10"],"The function's local x is independent of global x.",["Parameters overwrite the caller's name.","The function ignores arguments."],"The global binding stays 10.","x = 10\ndef f(x):\n    return x + 1\nprint(f(3), x)","4 10\n"),
 fQ("predict","What prints?","def f(x):\n    x + 1\nprint(f(2))","None",["3","2"],"A function without explicit return returns None.",["The last expression automatically returns in Python.","The input is always returned."],"The expression is discarded.","def f(x):\n    x + 1\nprint(f(2))","None\n"),
 fQ("flaw","Which test checks that a function is not hard-coded for input 3?","f(3) should be 5","Also check f(8) == 10",["Check f(3) again","Only read the function name"],"Different inputs expose fixed-output implementations.",["Repeating one input proves generality.","Names determine correctness."],"Test the input/output contract across cases.")]
},
{
 id:"exceptions-12",title:"Exceptions and testing",week:4,requires:["functions-11"],minutes:17,
 question:"What should happen when the input is invalid?",context:"Some lab rows contain text instead of a numeric count. The report must explicitly handle invalid input rather than quietly count it as zero.",carry:"Earlier: int converts valid numeric strings; functions return values.",next:"Separate parsing, calculation and reporting into reusable pieces.",takeaway:"Exceptions signal failures; tests make expected behavior explicit.",
 objective:"Trace try/except ValueError and test successful and failing inputs.",rule:"try executes its body; a matching except handles a raised exception. Test both normal and invalid cases.",
 vocab:[["exception","Signal that normal execution cannot continue","int('bad') raises ValueError."],["handler","Code that handles a matching exception","except ValueError catches invalid conversion."],["assertion","Check that a condition is true","assert parse('8') == 8."]],
 ladder:["Bad data needs a clear response.","A matching exception handler runs when conversion fails.","I handle the specific expected error and test the success and failure paths.","I define an explicit error contract rather than hiding invalid data with a silent default."],
 model:(n,variant=0)=>{const bad=variant===1,input=bad?"bad":String(n);return {code:"text = '"+input+"'\ntry:\n    value = int(text)\n    print(value)\nexcept ValueError:\n    print('invalid')",frames:[
 fFrame("Input",0,"The input is text.",[fNode("text",JSON.stringify(input),"value",true)]),
 fFrame("Conversion",2,bad?"Conversion raises ValueError.":"Conversion produces an integer.",[fNode("text",JSON.stringify(input)),fNode("int(text)",bad?"ValueError":n,bad?"error":"value",true)],[["text","int(text)"]]),
 fFrame("Outcome",bad?5:3,bad?"The matching handler runs.":"The normal path prints the value.",[fNode("normal path",bad?"skipped":n,"branch",!bad),fNode("error handler",bad?"invalid":"skipped","branch",bad)],[],bad?"invalid":n)
 ]}},variants:["Valid number","Invalid text"],edge:{question:"Should we catch every exception?",explanation:"Catch expected specific exceptions. A broad catch can hide programming errors. Testing with known valid and invalid inputs helps distinguish them."},
 apply:"Return None for invalid numeric text so the caller can handle missing data.",example:"def parse(text):\n    try:\n        return int(text)\n    except ValueError:\n        return None\nassert parse('8') == 8\nassert parse('bad') is None",explain:"Explain why invalid input and a legitimate zero are different outcomes.",
 task:{prompt:"Fill the matching handler header for invalid integer text.",template:"try:\n    print(int('bad'))\n# YOUR LINE\n    print('invalid')",accepted:["except ValueError:"],expected:["invalid"],hint:"int raises ValueError for text that cannot represent an integer.",reference:"except ValueError:"},
 drills:[
 fQ("predict","What prints?","try:\n    print(int('bad'))\nexcept ValueError:\n    print('invalid')","invalid",["0","bad"],"The conversion raises the matching exception.",["int silently converts text to zero.","print returns the unconverted string."],"The handler runs.","try:\n    print(int('bad'))\nexcept ValueError:\n    print('invalid')","invalid\n"),
 fQ("flaw","Which input tests the invalid conversion path?","parse uses int(text)","'bad'",["'12'","'0'"],"Non-numeric text raises ValueError.",["Every string is invalid.","Zero is always invalid."],"Numeric strings, including zero, are valid."),
 fQ("explain","Why use assert parse('8') == 8?","Expected numeric result: 8","It checks the stated expected behavior.",["It defines the parse function.","It catches every exception."],"An assertion fails if the condition is false.",["assert creates a function.","assert automatically fixes incorrect output."],"Assertions express test expectations."),
 fQ("predict","What prints?","try:\n    print(int('7'))\nexcept ValueError:\n    print('invalid')","7",["invalid","Both"],"No exception occurs; the handler is skipped.",["except always runs.","All text conversion fails."],"The normal path succeeds.","try:\n    print(int('7'))\nexcept ValueError:\n    print('invalid')","7\n"),
 fQ("flaw","Why not return 0 for every invalid count?","Input '0' can be valid.","It makes invalid data indistinguishable from real zero.",["Zero is not an integer.","Python cannot return zero."],"A distinct failure outcome preserves information.",["All zero values are invalid.","Returning zero automatically records a failure."],"Use an explicit error contract."),
 fQ("predict","What happens?","assert 2 + 2 == 5","AssertionError",["True","5"],"The assertion condition is false.",["assert prints the expected value.","assert changes arithmetic."],"A failed assertion raises AssertionError.")]
},
{
 id:"modules-13",title:"Modular programs",week:4,requires:["exceptions-12"],minutes:18,
 question:"How do small functions become a program?",context:"Our lab report now has three jobs: parse input, add the counts, display the answer. Separate these responsibilities so each can be tested and changed independently.",carry:"Earlier: functions, errors, tests and reusable operations.",next:"Now measure how work grows with input size and choose efficient data structures.",takeaway:"Decompose a program into clear functions with explicit contracts.",
 objective:"Trace data across function boundaries and recognize useful separation of concerns.",rule:"A function's output becomes the next function's input; keep parsing, calculation and presentation separate when useful.",
 vocab:[["decomposition","Breaking a task into smaller parts","Parse, total, report."],["interface","Contract at a component boundary","total takes numeric inputs."],["module","Python file containing definitions and statements","A report module can import reusable utilities."]],
 ladder:["Break the job into small jobs.","Functions have inputs, outputs and responsibilities.","I test parsing and calculation separately before composing them.","I design explicit contracts so implementation changes do not require unrelated components to change."],
 model:n=>({code:"def parse(text):\n    return int(text)\ndef total(a, b):\n    return a + b\nresult = total(parse('"+n+"'), parse('5'))\nprint(result)",frames:[
 fFrame("Parse",4,"Parse converts text to numeric input.",[fNode("raw inputs",[String(n),"5"],"array"),fNode("parse","int(text)","operation",true),fNode("numeric inputs",[n,5],"array",true)],[["raw inputs","parse"],["parse","numeric inputs"]]),
 fFrame("Calculate",3,"The total function uses only numbers.",[fNode("numeric inputs",[n,5],"array"),fNode("total","a + b","operation",true),fNode("result",n+5,"value",true)],[["numeric inputs","total"],["total","result"]]),
 fFrame("Present",5,"Display the returned result; the calculation stays reusable.",[fNode("result",n+5),fNode("print","display","operation",true),fNode("output",n+5,"value",true)],[["result","print"],["print","output"]],n+5)
 ]}),edge:{question:"Why not put everything inside print?",explanation:"A calculation that returns a value can be independently tested and reused by other callers. Presentation may change without changing arithmetic. For a tiny script, extra functions are not always needed."},
 apply:"Build a reusable count pipeline.",example:"def total(a, b):\n    return a + b\nassert total(2, 3) == 5\nprint(total(8, 5))",explain:"Describe each responsibility and the data contract between them.",
 task:{prompt:"Fill the line to compose the parsing and calculation functions for two strings.",template:"def parse(text):\n    return int(text)\ndef total(a, b):\n    return a + b\na = '7'\nb = '5'\n# YOUR LINE\nprint(result)",accepted:["result = total(parse(a), parse(b))","result = total(parse(b), parse(a))"],expected:["12"],hint:"Convert both strings using parse, then pass the returned values into total.",reference:"result = total(parse(a), parse(b))"},
 drills:[
 fQ("predict","What prints?","def f(x):\n    return x + 1\nprint(f(f(2)))","4",["3","5"],"The inner call returns 3; the outer call receives 3.",["Both calls receive 2.","Calls are evaluated outside-in without arguments."],"The inner call runs first.","def f(x):\n    return x + 1\nprint(f(f(2)))","4\n"),
 fQ("flaw","Which responsibility should total(a,b) have?","Inputs are already numeric.","Return their sum",["Parse every file and print the result","Return the original text"],"A clear numeric contract makes calculation reusable.",["Every function must handle all program tasks.","Numeric functions should return input text."],"Separate parsing and presentation from calculation."),
 fQ("explain","Why test total separately?","parse → total → report","To verify arithmetic independently of parsing and display.",["To prove every possible system behavior.","To avoid writing any code."],"A focused test isolates one responsibility.",["One unit test proves all integrations.","Tests replace implementation."],"Unit tests and integration tests answer different questions."),
 fQ("predict","What prints?","def parse(s):\n    return int(s)\nprint(parse('4') + parse('6'))","10",["46","Error"],"Both calls return integers before addition.",["The inputs remain strings.","int cannot convert digit strings."],"Numeric addition produces 10.","def parse(s):\n    return int(s)\nprint(parse('4') + parse('6'))","10\n"),
 fQ("flaw","A report's display format changes. Which function should change first?","parse → total → display","display",["total","parse"],"Presentation is the responsibility of display.",["Arithmetic must change with formatting.","Parsing always determines output layout."],"Keep the underlying result unchanged."),
 fQ("explain","What does import normally let a Python file do?","from helpers import total","Use a definition from another module.",["Copy the module's entire source into every variable.","Automatically run every function in the module."],"Imports make definitions available; module top-level code can execute on import.",["Every defined function is automatically called.","Imports duplicate all data values."],"Organize reusable definitions into modules; avoid unintended top-level effects.")]
}
];

export const COURSE_UNITS=[...FOUNDATION_UNITS,...ADVANCED_UNITS];
export function foundationUnit(id){return COURSE_UNITS.find(u=>u.id===id)??null;}
export function foundationStop(u){
 const m=u.model(8,0);
 return {...u,story:u.context,why:u.question,bridge:u.next,trace:m.frames.map(f=>({label:f.label,code:m.code,cells:[],changed:[],caption:f.caption}))};
}
export function foundationModel(id,n=8,variant=0){
 const u=foundationUnit(id);if(!u)throw Error("Unknown foundation topic.");
 if(!Number.isInteger(n)||n<0||n>9)throw Error("Choose a digit from zero to nine.");
 return u.model(n,variant===1?1:0);
}
export function foundationProgram(task,line){
 // All accepted lines are single lines; retain template indentation.
 return task.template.replace("# YOUR LINE",line);
}
export function foundationCheck(id,source){
 const u=foundationUnit(id);if(!u)throw Error("Unknown guided exercise.");
 const normalize=s=>s.trim().replace(/\s+/g," ").replace(/\s*([=+%:(),\[\]<>])\s*/g,"$1").replace(/"/g,"'");
 if(typeof source!=="string"||source.trim().includes("\n"))return {correct:false,why:"Enter one line for the highlighted gap."};
 const ok=u.task.accepted.some(line=>normalize(line)===normalize(source));
 return {correct:ok,expected:u.task.expected,output:ok?u.task.expected:undefined,why:ok?"Matches an accepted solution. The displayed expected output was verified with Python in CI.":"Not a recognized solution for this guided gap. Check the hint or run your own alternative in local Python."};
}
