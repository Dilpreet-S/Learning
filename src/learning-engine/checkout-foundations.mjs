// CP-005: original checkout scenes. Models describe Python semantics, not physical object layout.
export const CHECKOUT_FOUNDATIONS={
 "variables-04":{question:"How can the checkout remember and update a price?",title:"Give a price a name",source:"https://docs.python.org/3.13/reference/simple_stmts.html#assignment-statements",depth:"A name is a binding in a namespace. Assignment evaluates the right-hand expression before establishing the target binding. Python integers and strings are immutable. An implementation may reuse objects; the diagram does not assert physical addresses or allocations.",scenes:[
 ["Why use names?","A price appears on the receipt and in the total. Repeating the literal price everywhere makes changes error-prone. Give the value a meaningful name.","reuse"],
 ["Names and objects","In Python, a name refers to an object. The integer object has a type and value. The name is not the number itself.","bind"],
 ["Remember the old price","Assigning old_price = price makes both names refer to the current integer. It does not create a live formula linking the names.","alias"],
 ["Evaluate first, then assign","When the price changes, Python reads price, adds 2, then binds price to the resulting integer. The old name remains bound to its earlier value.","assign"],
 ["Names can refer to different types","A name can be rebound to text, even if it previously referred to a number. Python checks the operation using the actual type at runtime.","types"],
 ["Update shorthand","For an integer, price += 2 has the same resulting value as price = price + 2. Mutable objects can behave differently; we will explore that later.","augmented"]
 ],traceCount:5},
 "operators-05":{question:"How does checkout calculate prices, groups and change?",title:"Choose a calculation",source:"https://docs.python.org/3.13/reference/expressions.html",depth:"For integers and a nonzero divisor b, a == (a // b)*b + a % b. Floor division rounds toward negative infinity; the remainder has the sign of the divisor or is zero. True division of integers returns a float, which can be approximate. Money examples use integer cents; real tax and rounding policies vary.",scenes:[
 ["A price is not a rule","Two items at 3 cents each cost 6 cents. The quantity multiplies the unit price; adding those two inputs would answer a different question.","multiply"],
 ["Whole packs and leftovers","A shopper buys loose items in packs of four. Arrange the items into full groups and a leftover group. Whole packs and leftovers answer different questions.","groups"],
 ["Three kinds of division","/ gives a quotient, // gives the floor quotient, and % gives the remainder. For positive counts, the last two reconstruct the original count.","divide"],
 ["Order matters","The checkout charges 2 cents plus three items at four cents each. Multiplication happens before addition, unless parentheses change the grouping.","precedence"],
 ["Negative values are different","A credit can be negative. Floor division rounds down on the number line, not toward zero. The remainder still reconstructs the original value.","negative"],
 ["Powers, percentages and ratios","Repeated multiplication gives powers. A 25% discount means 25 per 100, or one quarter. Compute the part from the whole, keeping units explicit.","percentage"],
 ["Exact cents versus approximate floats","Binary floating-point cannot exactly represent many decimal fractions. Use integer cents where possible, or Decimal with an explicit rounding policy when appropriate.","precision"],
 ["Format the receipt","Formatting controls how a value looks, not the underlying value. An f-string inserts an evaluated expression into text.","format"]
 ],traceCount:4},
 "boolean-06":{question:"How does the checkout decide whether a discount is allowed?",title:"Rules that answer yes or no",source:"https://docs.python.org/3.13/library/stdtypes.html#truth-value-testing",depth:"Boolean logic formalizes truth-valued propositions. Python comparisons usually yield bool. and/or evaluate left-to-right and return the selected operand, not necessarily a bool; not always returns a bool. A chained comparison evaluates the middle expression once. Identity is a different question from equality.",scenes:[
 ["A question with two answers","A discount is available for baskets of at least 5 items. The comparison asks whether the requirement is met; it returns True or False.","compare"],
 ["Both requirements","A coupon requires at least 5 items AND a valid membership. Change either input to see why one requirement alone is insufficient.","and"],
 ["Either requirement","Some promotions accept membership OR a coupon code. One true requirement is enough, including when both are true.","or"],
 ["Reverse a condition","NOT reverses a truth value. If a coupon has expired, not expired is False. It does not change the coupon itself.","not"],
 ["Stop when the answer is known","If the left side of and is false, the right side cannot change the result. Python skips evaluating it. or skips the right side when the left side is truthy.","short"],
 ["Truthiness and selected operands","Zero and empty strings are falsey; nonzero numbers and nonempty strings are truthy. and/or return one operand. bool converts truthiness to True or False.","truth"]
 ],traceCount:3},
 "conditions-07":{question:"How does checkout choose the next instruction?",title:"Choose a path",source:"https://docs.python.org/3.13/tutorial/controlflow.html#if-statements",depth:"if and elif conditions are evaluated in order until one is true. At most one suite of an if/elif/else chain runs. Separate if statements may both run. Indentation determines suites. A conditional expression selects one value; nested conditions can often be simplified with Boolean predicates.",scenes:[
 ["A Boolean is not an action","Knowing a basket qualifies for a discount is useful, but the checkout must now choose whether to apply it. That is control flow.","branch"],
 ["One path, not both","if executes its indented block only when the condition is true. else executes the alternative when false. Both paths rejoin after the conditional.","ifelse"],
 ["Exact boundaries","A minimum of five includes five. Compare >= and > using the same input to see how a single character changes the selected path.","boundary"],
 ["More than two cases","For 10 or more items use a larger discount; for 5 or more use a smaller one; otherwise use none. elif is checked only if the earlier condition was false.","elif"],
 ["Independent versus exclusive decisions","Two separate if statements may both run. An if/elif chain selects at most one. Choose based on whether the rules are meant to accumulate or exclude one another.","independent"],
 ["Indentation and nesting","Indented statements belong to a block. An unindented print runs after the branch. A nested if asks a second question only inside the selected outer path.","indent"]
 ],traceCount:4}
};
Object.assign(CHECKOUT_FOUNDATIONS,{
 "loops-08":{question:"How can checkout add an entire basket without repeating code?",title:"Repeat a rule for every item",source:"https://docs.python.org/3.13/tutorial/controlflow.html",depth:"A for statement obtains an iterator from an iterable and repeatedly requests its next item until exhaustion. A while statement rechecks its condition before each iteration. A loop invariant describes a property that holds before and after each iteration. range excludes its stop. Avoid mutating the collection you are iterating unless the behavior is deliberate.",scenes:[
 ["A basket can contain many prices","The receipt must work for zero, three or a hundred items. A list stores a sequence of values using square brackets. Commas separate the entries.","basket"],
 ["One repeated instruction","Instead of writing one addition for every price, use for to visit each item in order. Each visit is an iteration.","visit"],
 ["Remember the running total","Initialize total to zero before the loop. During each iteration add the current price to the previous total. The total is called an accumulator.","accumulate"],
 ["An empty basket","An empty list supplies no items, so the body runs zero times. The initialized total is still zero. The final print is outside the loop.","empty"],
 ["The reset bug","Putting total = 0 inside the body forgets the earlier prices. Compare both programs with the same basket.","reset"],
 ["Count only selected items","Use the condition you learned earlier inside the loop. Add one when an item qualifies; add its price only if you want a sum, not a count.","filter"],
 ["Repeat while a condition holds","A while loop checks its condition before running its body. In a stock countdown, reducing stock brings the condition closer to false. Without progress it may never stop.","while"],
 ["Generate positions with range","range(3) supplies 0, 1, 2. The stopping value is excluded. Use it when you need positions or a known number of repetitions.","range"],
 ["Skip or stop a loop","continue skips the remaining body for this iteration. break leaves the nearest loop entirely. Use them only when the problem calls for skipping or stopping.","stop"]
 ],traceCount:5},
 "collections-09":{question:"How can checkout find, group and organize different data?",title:"Choose how to store information",source:"https://docs.python.org/3.13/tutorial/datastructures.html",depth:"Lists are mutable sequences, tuples are immutable sequences, strings are immutable Unicode sequences, dict preserves insertion order and maps hashable keys to values, and set stores distinct hashable elements without a guaranteed iteration order. Python indexing is zero-based; negative indices are relative to the end. Slices exclude the stop and clip out-of-range bounds. Dictionary and set operations use hash/equality semantics; deeper complexity comes in Month 2.",scenes:[
 ["Positions in a basket","Each price occupies a position. Python starts at index zero: first item at 0, second at 1. The index is not the price.","index"],
 ["Count and access","len gives the number of items, not the final index. For three items, indices 0, 1, 2 are valid. Trying index 3 raises IndexError.","bounds"],
 ["Count from the other end","Negative indices count backwards from the end. -1 is last, -2 is second last. Empty sequences still have no valid index.","negative-index"],
 ["Take a slice","A slice selects a sequence of positions from start up to, but not including, stop. A list slice makes a new outer list.","slice"],
 ["Text is a sequence too","A string can be indexed and sliced just like a sequence. Unlike a list, its individual elements cannot be reassigned.","text-index"],
 ["Edit a list","Lists are mutable: change an item at an index, append an item at the end, or pop an item. The object can retain its identity while contents change.","list-edit"],
 ["Fixed records with tuples","A product record can hold a code and price as a tuple. A tuple does not support assigning to its slots; a mutable object inside a tuple can still change.","tuple"],
 ["Look up by key","A dictionary associates a key with a value. A product code identifies a price. Unlike a list, we look up by key rather than numeric position.","dict"],
 ["Remove duplicates with a set","A set stores distinct elements. Repeated product codes count once when we need the number of distinct products. Set order is not a positional guarantee.","set"]
 ],traceCount:4},
 "references-10":{question:"Why did editing the test basket change the original?",title:"Names, shared objects and safe copies",source:"https://docs.python.org/3.13/library/copy.html",depth:"Assignment binds names, not copies. Identity (is) tests whether references denote the same object; equality (==) compares values using the object's equality behavior. A shallow copy creates a new outer container and shares its element references. deepcopy recursively copies supported objects while preserving shared relationships via a memo; some objects customize copying. Diagrams show semantic identities, not memory addresses or CPython allocation behavior.",scenes:[
 ["Two labels, one basket","A test basket is assigned from the original. Both names now refer to the same list. No new list is created.","shared"],
 ["Mutation versus reassignment","append changes the existing list; assigning a new list changes the name's binding. Compare the consequences for the original basket.","mutate"],
 ["Make a separate outer list","Use .copy() before adding a test item. The two list objects are now different, even though they initially contain the same values.","copy"],
 ["Equal does not mean identical","Two separate lists can contain equal values. == compares contents here; is checks whether the objects are the same.","identity"],
 ["A basket with nested groups","A list can contain other lists. The outer list stores references to the inner objects. A shallow copy still refers to the same inner groups.","nested"],
 ["Shallow versus deep copying","When you modify a shared inner list, both outer containers see the change. deepcopy can copy the nested lists too, so this particular edit stays isolated.","deep"],
 ["Methods can return None","append mutates the list and returns None. Assigning its result back to the name loses that name's reference to the list. Keep the append call as a statement.","none"]
 ],traceCount:4}
});
Object.assign(CHECKOUT_FOUNDATIONS,{
 "functions-11":{question:"How can one price rule work for many receipts?",title:"Reuse a rule without mixing its state",source:"https://docs.python.org/3.13/tutorial/controlflow.html#defining-functions",depth:"A function is an object. Each call binds parameters in its own local namespace; ordinary name resolution follows local, enclosing function, global and built-in scopes. Defaults are evaluated at definition time. Python passes object references by assignment. Type annotations are not generally enforced at runtime. Closures retain access to enclosing bindings; decorators transform functions. Recursive calls and stack depth are developed with trees in M2.",scenes:[
 ["One recipe, many calls","Repeated price corrections can use one named rule. def creates a function and binds its name; the body runs only when called.","f-define"],
 ["Arguments and parameters","An argument is supplied by the caller; a parameter is the local name that receives it. The same function can receive different arguments.","f-bind"],
 ["Return is not print","return sends a value back to the caller. print displays something and returns None. A function with no explicit return also returns None.","f-return"],
 ["Match arguments to slots","Positional arguments fill slots in order. Keyword arguments name the slots. Missing required or duplicate arguments raise TypeError.","f-keyword"],
 ["A default value","A parameter can have a default for calls that omit it. A default expression is evaluated when def executes, not on every call.","f-default"],
 ["The mutable default trap","A default list is one shared object across calls. Mutating it can leak state into later calls. Use None and create a new list inside when fresh state is intended.","f-mutable"],
 ["Local and global names","A local parameter can have the same name as a global without changing that global. Each call has its own local binding.","f-scope"],
 ["Enclosing scope and closures","A nested function can refer to a name in its enclosing function. Returning the inner function retains access to that binding even after the outer call ends.","f-closure"],
 ["Variable argument counts","*args gathers extra positional arguments into a tuple; **kwargs gathers extra keyword arguments into a dictionary. A bare * makes following parameters keyword-only; / marks preceding parameters positional-only.","f-args"],
 ["Side effects and contracts","A function can change a shared list or return a fresh result. Choose an explicit contract. A pure calculation need not change its inputs or print anything.","f-pure"],
 ["Guard and return multiple values","An early return ends the call immediately. A comma-separated return creates a tuple that the caller can unpack into names.","f-guard"],
 ["Functions as values","A function can be passed to another function. A sort key supplies a comparable value for each item. lambda creates a small anonymous expression function.","f-higher"],
 ["A wrapper around a function","A decorator receives a function and returns a replacement. A wrapper can run extra code before and after the original function. @ syntax applies that transformation at definition.","f-wrap"],
 ["Document the contract","A docstring describes behavior. An annotation states the intended type; it does not automatically validate inputs. Tests check whether the implementation meets its contract.","f-contract"]
 ],traceCount:5},
 "exceptions-12":{question:"What happens when checkout receives invalid data?",title:"Find the failure, then handle it deliberately",source:"https://docs.python.org/3.13/tutorial/errors.html",depth:"A SyntaxError is typically detected while parsing source; exceptions during evaluation propagate outward through active calls until a matching handler. Traceback order is outermost to innermost with the error at the bottom. finally executes on ordinary exits including return and exception; it is not a guarantee against process termination. assert is for debugging/testing, can be disabled by optimization, and must not replace input validation.",scenes:[
 ["A mistake is not always a crash","A wrong calculation can run without an exception. A syntax error prevents the script from parsing. A runtime exception interrupts normal execution.","e-kind"],
 ["Read an actual error","A scanner supplies 'bad' rather than an integer. int('bad') raises ValueError. The final exception type and message tell you what failed.","e-value"],
 ["Choose the specific error","A missing list index raises IndexError; a missing dictionary key raises KeyError. Using an undefined name raises NameError; incompatible operand types can raise TypeError.","e-types"],
 ["Follow the traceback","When conversion fails inside parse, its caller cannot continue normally. The traceback records active calls so we can find the failing operation.","e-stack"],
 ["Catch what you expect","try runs normally until an exception. A matching except handles that failure; later statements in the try suite are skipped.","e-catch"],
 ["Success and cleanup","else runs when the try suite completes without an exception. finally runs on ordinary exits from either path, including an unhandled exception.","e-finally"],
 ["Raise a meaningful error","A negative quantity is invalid for this contract even though Python can represent it. Check the condition and raise ValueError explicitly.","e-raise"],
 ["Zero is not failure","Returning zero for bad text hides a difference between an invalid record and a legitimate zero. Choose an explicit outcome, such as None or a raised exception.","e-zero"],
 ["Reproduce and isolate","Find the smallest input that produces a wrong result. Compare expected and actual values, inspect intermediate state, then correct the rule.","e-debug"],
 ["Test boundaries and regressions","Check normal, empty, exact threshold and invalid inputs. A regression test repeats the case that used to fail. Passing examples do not prove every possible behavior.","e-test"]
 ],traceCount:4},
 "modules-13":{question:"How can checkout become a maintainable receipt program?",title:"Organize, save and process receipts",source:"https://docs.python.org/3.13/tutorial/modules.html",depth:"A module has its own global namespace. Imports normally execute module top-level code once per interpreter session and cache the module. Packages organize modules. Context managers handle ordinary entry/exit resource cleanup. Python classes model instances and behavior; generators are iterators that suspend at yield. Local Python experiments use an isolated temporary filesystem, not the user's actual receipt files. CPython internals and deeper object protocols remain separate planned depth.",scenes:[
 ["Separate responsibilities","Parsing turns text into values, calculation uses numeric inputs, and presentation displays a result. Each responsibility has a clear input and output contract.","m-flow"],
 ["Import a reusable module","A module contains definitions and statements in its own namespace. import math binds the module name; math.ceil accesses an attribute in it.","m-import"],
 ["Run a module or import it","The main guard checks __name__ == '__main__'. It allows a script entry point to run when launched directly without running that entry point when imported.","m-main"],
 ["Packages and dependency direction","A package groups related modules. A reporting component can use pricing and parsing without those components needing to import reporting. Environments isolate installed dependencies.","m-package"],
 ["Save text as bytes","A text file uses an encoding to translate characters to bytes. A binary file reads or writes bytes directly. Use an explicit UTF-8 encoding for this receipt text.","m-file"],
 ["Open and close a resource","with open(...) binds an open file inside the block and closes it on ordinary block exit, including exceptions. The lab example uses only a temporary synthetic file.","m-with"],
 ["Structured records: CSV and JSON","CSV represents tabular rows and JSON represents nested values. Parsing reconstructs data; it does not guarantee the fields satisfy our business rules.","m-record"],
 ["Why define a class?","A class groups a data model and behavior. Each receipt instance can store its own list of prices and expose a method to compute its total.","m-class"],
 ["Instance state and self","Calling a method binds the instance to self. Attributes assigned on self belong to that instance; mutable class attributes can instead be shared across instances.","m-self"],
 ["Composition and inheritance","Composition gives one object another object to use. Inheritance defines a subclass that can override inherited behavior. Choose based on the relationship, not to avoid all duplicate code.","m-compose"],
 ["An iterable supplies an iterator","A list is iterable; iter(list) returns an iterator. next requests one item at a time. Exhaustion raises StopIteration, which for handles automatically.","m-iter"],
 ["Yield and lazy execution","A generator function returns a generator when called. Each next resumes its body until yield or exhaustion. Values can be produced without materializing all of them first.","m-yield"],
 ["One-shot consumption","A generator is an iterator and usually consumed once. A list can be iterated again using a new iterator. A generator expression is useful when values are needed one at a time.","m-once"],
 ["Integrate the parts","A synthetic receipt summarizer must validate the records, calculate totals and report errors clearly. Test individual functions and their composition before claiming it works.","m-integrate"]
 ],traceCount:4}
});
export function checkoutFoundationTrace(id,n,member,step){
 if(!Number.isInteger(n)||n<0||n>15||typeof member!=="boolean"||!CHECKOUT_FOUNDATIONS[id]||!Number.isInteger(step)||step<0||step>=CHECKOUT_FOUNDATIONS[id].traceCount)throw Error("Invalid foundation trace");
 const tf=b=>b?"True":"False";
 if(id==="variables-04"){const lines=["price = "+n,"old_price = price","price = price + 2","print(old_price, price)"];return {lines,line:[0,1,2,2,3][step],phase:["Bind price","Bind old_price","Evaluate right side","Rebind price","Display"][step],caption:["Bind price to an integer.","old_price refers to the same integer.","Read price and compute "+(n+2)+". The bindings are unchanged.","Bind price to the result. old_price still refers to "+n+".","Read both names and print their values."][step],output:step===4?n+" "+(n+2):"",value:n,price:step>=3?n+2:n,old:step>=1?n:null,result:step>=2?n+2:null};}
 if(id==="operators-05"){const q=Math.floor(n/4),r=n%4;return {lines:["count = "+n,"packs = count // 4","left = count % 4","print(packs, left)"],line:step,phase:["Read count","Count complete groups","Find leftover","Display"][step],caption:["Read the number of loose items.","Four items fill each pack; there are "+q+" complete packs.","After the full packs, "+r+" items remain.","Check "+q+" × 4 + "+r+" = "+n+"."][step],output:step===3?q+" "+r:"",q,r};}
 if(id==="boolean-06"){const pass=n>=5;return {lines:["count = "+n,"member = "+tf(member),"ready = count >= 5 and member","print(ready)"],line:[2,2,3][step],phase:["Compare","Combine or skip","Display"][step],caption:["Evaluate count >= 5: "+tf(pass)+".",pass?"Read member; both requirements must hold.":"The left operand is False; the right operand is skipped.","Print the resulting Boolean." ][step],output:step===2?tf(pass&&member):"",pass,member,ready:pass&&member};}
 if(id==="loops-08"){const items=[n,4,2],k=Math.min(3,step),total=items.slice(0,k).reduce((a,b)=>a+b,0);return {lines:["prices = ["+items.join(", ")+"]","total = 0","for price in prices:","    total += price","print(total)"],line:step===0?1:step===4?4:3,phase:step===0?"Initialize":step===4?"Display":"Iteration "+k,caption:step===0?"Before any item, total is zero.":step===4?"The iterator is exhausted. Print the accumulated total.":"Add "+items[k-1]+" to "+(total-items[k-1])+". After "+k+" items, total = "+total+".",output:step===4?String(total):"",items,k,total,current:step>0&&step<4?k-1:-1};}
 if(id==="collections-09"){return {lines:["prices = ["+n+", 4, 2]","first = prices[0]","last = prices[-1]","print(first, last)"],line:step,phase:["List","First index","Last index","Display"][step],caption:["Create an ordered list of three prices.","Index zero selects the first price.","Index -1 selects the final price, at index two.","Display the two selected values."][step],output:step===3?n+" 2":"",items:[n,4,2],selected:[-1,0,2,-1][step]};}
 if(id==="references-10"){const copy=member,raw=step>=2&&!copy?[n,4,9]:[n,4],work=step===0?null:step>=2?[n,4,9]:[n,4];return {lines:["raw = ["+n+", 4]","work = raw"+(copy?".copy()":""),"work.append(9)","print(raw, work)"],line:step,phase:["Original",copy?"Copy":"Alias","Append","Display"][step],caption:["Bind raw to a list object.",copy?"Create another outer list and bind work.":"Bind work to the same list as raw.",copy?"Append changes only the new outer list.":"Append changes the one shared list.","Print the lists through both names."][step],output:step===3?"["+raw.join(", ")+"] ["+work.join(", ")+"]":"",raw,work,copy};}
 if(id==="functions-11"){const returns=member,result=n+2;return {lines:["def add_fee(price):","    "+(returns?"return":"print")+" price + 2","result = add_fee("+n+")","print(result)"].map((s,i)=>i===1&&!returns?"    print(price + 2)":s),line:[0,2,1,2,3][step],phase:["Define","Bind argument","Evaluate body","Return to caller","Display"][step],caption:["Bind add_fee to the function. The body has not run.","Evaluate the argument and bind the local parameter price.","Compute "+result+(returns?". The value is ready to return.":". print displays it; the function will return None."),"The call ends. Bind result to "+(returns?result:"None")+".","Display the caller's result."][step],output:returns?(step===4?String(result):""):(step>=2?String(result)+(step===4?"\nNone":""):""),returns,result,step};}
 if(id==="exceptions-12"){const valid=member,input=valid?String(n):"bad";return {lines:["text = '"+input+"'","try:","    value = int(text)","    print(value)","except ValueError:","    print('invalid')","print('done')"],line:[0,2,valid?3:5,6][step],phase:["Read text","Convert","Normal path or handler","Continue"][step],caption:["Receive the scanner text.",valid?"Conversion produces "+n+".":"Conversion raises ValueError and skips the remaining try body.",valid?"Print the numeric value.":"The matching except displays invalid.","Continue after the handled try statement."][step],output:step>=2?(valid?String(n):"invalid")+(step===3?"\ndone":""):"",valid,input};}
 if(id==="modules-13"){return {lines:["def parse(text):","    return int(text)","def total(a, b):","    return a + b","a = parse('"+n+"')","b = parse('4')","result = total(a, b)","print(result)"],line:[4,5,6,7][step],phase:["Parse first","Parse second","Calculate","Present"][step],caption:["Parse the first text input into an integer.","Parse the second text input.","Pass the two integers to total; return "+(n+4)+".","Display the returned value."][step],output:step===3?String(n+4):"",a:n,b:4,result:n+4};}
 const pass=n>=5;return {lines:["count = "+n,"if count >= 5:","    print('DISCOUNT')","else:","    print('REGULAR')","print('RECEIPT')"],line:[0,1,pass?2:4,5][step],phase:["Read count","Evaluate condition","Selected branch","Rejoin"][step],caption:["Read the basket size.","Compare with the inclusive threshold of five.","Only the "+(pass?"if":"else")+" body executes.","The final unindented statement executes in either case."][step],output:step>=2?(pass?"DISCOUNT":"REGULAR")+(step===3?"\nRECEIPT":""):"",pass};
}

// CP-007 core prerequisite extensions; append to preserve existing scene positions.
for(const [id,scenes] of Object.entries({
  "variables-04": [
    [
      "Names follow rules",
      "A name such as unit_price can contain letters, underscores and digits after its first character. A digit cannot start an identifier; Python keywords are reserved. Names are case-sensitive.",
      "p-identifier"
    ],
    [
      "Unpack before rebinding",
      "A pair of values can be assigned to two names at once. Python evaluates the right side before assigning the targets, so exchanging two names does not lose the original values.",
      "p-unpack"
    ]
  ],
  "operators-05": [
    [
      "Subtract a refund",
      "A refund reduces a total. Subtraction answers how much remains, rather than how much was added. The sign of the result distinguishes a positive balance from a credit.",
      "p-subtract"
    ],
    [
      "Count partial packages",
      "Full boxes are not the same as boxes needed. If a remainder exists, allocate one more box. For nonnegative counts and positive capacity, ceiling division is (n + capacity - 1) // capacity.",
      "p-ceil"
    ],
    [
      "Division needs a nonzero divisor",
      "Dividing a total by the item count gives a per-item average only when the count is nonzero. An empty basket has total zero, but no defined average. Python raises ZeroDivisionError for division by zero.",
      "p-divzero"
    ]
  ],
  "boolean-06": [
    [
      "Compare in every direction",
      "Equality and inequality ask whether values match. Less than and greater than compare order; adding equality includes the boundary. A chained comparison checks both sides of a range.",
      "p-comparisons"
    ],
    [
      "Derive the truth table",
      "Two Boolean inputs have four possible combinations. AND needs both; OR needs either. NOT reverses its input. Use the full table to check a rule, including cases that are easy to overlook.",
      "p-truthtable"
    ],
    [
      "Membership is another question",
      "The in operator asks whether a value occurs in a collection or a substring occurs in text. It is not a numerical comparison. not in reverses the membership result.",
      "p-membership"
    ]
  ],
  "conditions-07": [
    [
      "Guard an unsafe calculation",
      "Check a prerequisite before doing a calculation that could fail. For an empty basket, report that an average is unavailable rather than dividing by zero. The branch controls whether division executes.",
      "p-guard"
    ],
    [
      "Choose one value",
      "Sometimes the two paths differ only in the value they produce. Python's conditional expression chooses one value: value_if_true if condition else value_if_false. Only the selected expression is evaluated.",
      "p-conditional"
    ]
  ]
}))CHECKOUT_FOUNDATIONS[id].scenes.push(...scenes);

export function checkoutCoreExample(kind,n,member,variant=0){
 if(!Number.isInteger(n)||n<0||n>15||typeof member!=="boolean"||!Number.isInteger(variant)||variant<0)throw Error("Invalid core example inputs");
 const pyBool=v=>v?"True":"False";
 switch(kind){
 case "p-identifier":{const name=["unit_price","2price","class","Unit_price"][variant%4],valid=variant%4===0||variant%4===3;return {name,valid,code:name+" = "+n+"\nprint("+name+")",output:valid?String(n):null,error:valid?null:"SyntaxError"};}
 case "p-unpack":{const swapped=variant%2===1,a=swapped?4:n,b=swapped?n:4;return {a,b,swapped,code:"bread, milk = "+n+", 4\n"+(swapped?"bread, milk = milk, bread\n":"")+"print(bread, milk)",output:a+" "+b};}
 case "p-subtract":return {value:n-4,code:"print("+n+" - 4)",output:String(n-4)};
 case "p-ceil":{const full=Math.floor(n/4),rest=n%4,needed=full+Number(rest>0);return {full,rest,needed,code:"n = "+n+"\nfull, rest = n // 4, n % 4\nneeded = (n + 3) // 4\nprint(full, rest, needed)",output:full+" "+rest+" "+needed};}
 case "p-divzero":{const divisor=variant%2===1?0:4;return {divisor,code:"print("+n+" / "+divisor+")",output:divisor===0?null:Number.isInteger(n/4)?(n/4).toFixed(1):String(n/4),error:divisor===0?"ZeroDivisionError":null};}
 case "p-comparisons":{const i=variant%7,op=["==","!=","<","<=",">",">=","range"][i],ok=[n===5,n!==5,n<5,n<=5,n>5,n>=5,5<=n&&n<=10][i],expr=i===6?"5 <= "+n+" <= 10":n+" "+op+" 5";return {op,expr,ok,code:"print("+expr+")",output:pyBool(ok)};}
 case "p-truthtable":{const a=n>=5,b=member,and=a&&b,or=a||b,not=!a;return {a,b,and,or,not,code:"a, b = "+pyBool(a)+", "+pyBool(b)+"\nprint(a and b, a or b, not a)",output:[and,or,not].map(pyBool).join(" ")};}
 case "p-membership":{const query=variant%2===0?"EGG":"MILK",neg=variant%4>=2,has=query==="EGG",ok=neg?!has:has;return {query,neg,ok,code:"label = 'EGG-003'\nprint('"+query+"' "+(neg?"not in":"in")+" label)",output:pyBool(ok)};}
 case "p-guard":{const guarded=variant%2===0,zero=n===0,code="count = "+n+"\n"+(guarded?"if count == 0:\n    print('unavailable')\nelse:\n    print(20 / count)":"print(20 / count)");return {guarded,zero,code,output:zero?guarded?"unavailable":null:Number.isInteger(20/n)?(20/n).toFixed(1):String(20/n),error:zero&&!guarded?"ZeroDivisionError":null,number:zero?null:20/n};}
 case "p-conditional":{const eligible=n>=5&&member,selected=eligible?"DISCOUNT":"REGULAR";return {eligible,selected,code:"count = "+n+"\nmember = "+pyBool(member)+"\nlabel = 'DISCOUNT' if count >= 5 and member else 'REGULAR'\nprint(label)",output:selected};}
 default:throw Error("Unknown core scene");
 }
}

// CP-007 Week 3 depth, append-only for saved scene positions.
for(const [id,scenes] of Object.entries({
  "loops-08": [
    [
      "Choose the direction and step",
      "range(start, stop, step) includes the start and excludes the stop. Positive steps move upward; negative steps move downward. A step of zero is invalid.",
      "c-range"
    ],
    [
      "Repeat inside a repetition",
      "Each row of a receipt grid contains two items. The inner loop runs for every outer iteration, so three rows of two items require six visits. Trace the row and column separately.",
      "c-nested"
    ],
    [
      "Keep the item and its position",
      "enumerate supplies an index and value together. Use the index when the receipt needs line numbers, and the value when it needs a price.",
      "c-enumerate"
    ]
  ],
  "collections-09": [
    [
      "Slices can skip or reverse",
      "The third slice argument is a step. Positive steps move forward; a negative step moves backward. Missing bounds follow the direction of the step. Slicing clips bounds rather than raising IndexError.",
      "c-slice"
    ],
    [
      "Append, extend, insert or remove",
      "append adds one object, extend visits an iterable and adds its elements, insert places an item at an index, and remove deletes the first matching value. These methods mutate the list and return None.",
      "c-edit"
    ],
    [
      "Build a new list from a rule",
      "A comprehension combines iteration, an optional filter and a result expression. Read it as: for each price, if it qualifies, compute the new value. It creates a new outer list.",
      "c-comp"
    ],
    [
      "Pair related sequences",
      "zip pairs corresponding elements, stopping at the shortest input by default. A missing quantity is not automatically zero. Check equal lengths when every item must have a partner.",
      "c-zip"
    ],
    [
      "Missing keys and updates",
      "A dictionary maps distinct keys to values. Assigning an existing key updates its value; assigning a new key inserts an entry. get can provide a default without inserting a key.",
      "c-dict"
    ],
    [
      "Keys must be hashable",
      "Dictionary keys and set elements must be hashable. Strings and tuples of hashable elements can be keys; lists cannot. Iterate over items to obtain each key and its value together.",
      "c-hash"
    ],
    [
      "Compare groups with sets",
      "Union combines distinct members, intersection retains common members and difference retains members of the first set absent from the second. These operations answer different questions.",
      "c-set"
    ],
    [
      "Split, clean and reassemble text",
      "strip removes leading and trailing whitespace. split separates text into parts using a separator. join builds a new string from strings; the original string is unchanged.",
      "c-text"
    ],
    [
      "An immutable tuple can refer to a mutable list",
      "A tuple cannot have one of its slots reassigned. If a slot refers to a list, that list can still be mutated. Container immutability is not recursive immutability.",
      "c-tuple"
    ]
  ]
}))CHECKOUT_FOUNDATIONS[id].scenes.push(...scenes);

export function checkoutCollectionExample(kind,n,variant=0){
 if(!Number.isInteger(n)||n<0||n>15||!Number.isInteger(variant)||variant<0)throw Error("Invalid collection example");
 const py=v=>Array.isArray(v)?"["+v.map(py).join(", ")+"]":typeof v==="string"?"'"+v+"'":String(v);
 const prices=[n,4,2,8,4], list=py(prices);
 switch(kind){
 case "c-range":{const i=variant%4,[start,stop,step]=[[0,5,2],[1,6,2],[5,0,-2],[0,5,0]][i],items=[];if(step)for(let k=start;step>0?k<stop:k>stop;k+=step)items.push(k);return {items,expr:"range("+start+", "+stop+", "+step+")",code:"print(list(range("+start+", "+stop+", "+step+")))",output:step?py(items):null,error:step?null:"ValueError"};}
 case "c-nested":{const rows=Math.min(n,3),cols=variant%2?3:2,pairs=Array.from({length:rows*cols},(_,i)=>[Math.floor(i/cols),i%cols]);return {rows,cols,pairs,code:"visits = []\nfor row in range("+rows+"):\n    for col in range("+cols+"):\n        visits.append([row, col])\nprint(visits)",output:py(pairs)};}
 case "c-enumerate":{const start=variant%2,items=prices.slice(0,3),result=items.map((x,i)=>[i+start,x]);return {items,result,start,code:"prices = "+py(items)+"\nprint([[i, price] for i, price in enumerate(prices, start="+start+")])",output:py(result)};}
 case "c-slice":{const i=variant%4,indices=[[0,2,4],[4,3,2,1,0],[1,3],[3,2,1]][i],slice=["[::2]","[::-1]","[1:9:2]","[3:0:-1]"][i],result=indices.map(k=>prices[k]);return {items:prices,indices,result,slice,code:"prices = "+list+"\nprint(prices"+slice+")",output:py(result)};}
 case "c-edit":{const i=variant%4,items=[n,4,4],arg=8,result=items.slice(),method=["append(8)","extend([8, 9])","insert(1, 8)","remove(4)"][i];if(i===0)result.push(arg);if(i===1)result.push(8,9);if(i===2)result.splice(1,0,arg);if(i===3)result.splice(result.indexOf(4),1);return {items,result,method,code:"prices = "+py(items)+"\nresult = prices."+method+"\nprint(prices)\nprint(result)",output:py(result)+"\nNone"};}
 case "c-comp":{const filter=variant%2===1,items=prices.slice(0,4),result=items.filter(x=>!filter||x>=4).map(x=>x*2);return {items,result,filter,code:"prices = "+py(items)+"\nresult = [price * 2 for price in prices"+(filter?" if price >= 4":"")+"]\nprint(result)",output:py(result)};}
 case "c-zip":{const items=prices.slice(0,3),counts=variant%2?[2,1]:[2,1,3],result=counts.map((q,i)=>[items[i],q]);return {items,counts,result,code:"prices = "+py(items)+"\nquantities = "+py(counts)+"\nprint([[p, q] for p, q in zip(prices, quantities)])",output:py(result)};}
 case "c-dict":{const i=variant%4,entries=[["EGG",n],["MILK",4]],instruction=["print(prices['BREAD'])","print(prices.get('BREAD', 0))","prices['EGG'] = 8\nprint(list(prices.items()))","prices['BREAD'] = 8\nprint(list(prices.items()))"][i];if(i===2)entries[0][1]=8;if(i===3)entries.push(["BREAD",8]);return {entries,i,code:"prices = {'EGG': "+n+", 'MILK': 4}\n"+instruction,output:i===0?null:i===1?"0":"["+entries.map(([k,v])=>"("+py(k)+", "+v+")").join(", ")+"]",error:i===0?"KeyError":null};}
 case "c-hash":{const i=variant%3,key=["'EGG'","('EGG', 1)","['EGG', 1]"][i];return {key,valid:i!==2,code:"prices = {"+key+": "+n+"}\nfor key, value in prices.items():\n    print(key, value)",output:i===2?null:i===0?"EGG "+n:"('EGG', 1) "+n,error:i===2?"TypeError":null};}
 case "c-set":{const i=variant%3,a=["EGG","MILK"],b=["MILK","TEA"],result=[["EGG","MILK","TEA"],["MILK"],["EGG"]][i],op=["|","&","-"][i];return {a,b,result,op,code:"a = {'EGG', 'MILK'}\nb = {'MILK', 'TEA'}\nprint(sorted(a "+op+" b))",output:py(result)};}
 case "c-text":{const i=variant%3,input="  EGG, MILK  ",parts=["EGG"," MILK"],result=i===0?"EGG, MILK":i===1?parts:"EGG | MILK",code="text = '  EGG, MILK  '\n"+["print(repr(text.strip()))","print(text.strip().split(','))","print(' | '.join(part.strip() for part in text.strip().split(',')))"][i];return {input,parts,result,i,code,output:i===1?py(result):i===0?py(result):result};}
 case "c-tuple":{const edited=variant%2===1;return {edited,items:edited?[n,4,8]:[n,4],code:"record = ('EGG', ["+n+", 4])\n"+(edited?"record[1].append(8)\nprint(record)":"record[1] = [8]"),output:edited?"('EGG', "+py([n,4,8])+")":null,error:edited?null:"TypeError"};}
 default:throw Error("Unknown collection example");
 }
}
