// CP-005: original checkout scenes. Models describe Python semantics, not physical object layout.
export const CHECKOUT_FOUNDATIONS={
 "variables-04":{question:"How can the checkout remember and update a price?",title:"Give a price a name",source:"https://docs.python.org/3.13/reference/simple_stmts.html#assignment-statements",depth:"A name is a binding in a namespace. Assignment evaluates the right-hand expression before establishing the target binding. Python integers and strings are immutable. An implementation may reuse objects; the diagram does not assert physical addresses or allocations.",scenes:[
 ["Why use names?","The scanner has decoded the price. Now the register needs the same price for both receipt and total. Give the value one name so a changed price reaches both uses.","reuse"],
 ["Names and objects","In Python, a name refers to an object. The integer object has a type and value. The name is not the number itself.","bind"],
 ["Remember the old price","Assigning old_price = price makes both names refer to the current integer. It does not create a live formula linking the names.","alias"],
 ["Evaluate first, then assign","When the price changes, Python reads price, adds 2, then binds price to the resulting integer. The old name remains bound to its earlier value.","assign"],
 ["Names can refer to different types","A name can be rebound to text, even if it previously referred to a number. Python checks the operation using the actual type at runtime.","types"],
 ["Update shorthand","For an integer, price += 2 has the same resulting value as price = price + 2. Mutable objects can behave differently; we will explore that later.","augmented"]
 ],traceCount:5},
 "operators-05":{question:"How does checkout calculate prices, groups and change?",title:"Choose a calculation",source:"https://docs.python.org/3.13/reference/expressions.html",depth:"For integers and a nonzero divisor b, a == (a // b)*b + a % b. Floor division rounds toward negative infinity; the remainder has the sign of the divisor or is zero. True division of integers returns a float, which can be approximate. Money examples use integer cents; real tax and rounding policies vary.",scenes:[
 ["A price is not a rule","The next customer buys two identical items. The scanner supplies one unit price. The quantity tells us how many times to use it, so multiply the unit price by the quantity, not add them.","multiply"],
 ["Whole packs and leftovers","A shopper buys loose items in packs of four. Arrange the items into full groups and a leftover group. Whole packs and leftovers answer different questions.","groups"],
 ["Three kinds of division","/ gives a quotient, // gives the floor quotient, and % gives the remainder. For positive counts, the last two reconstruct the original count.","divide"],
 ["Order matters","The checkout charges 2 cents plus three items at four cents each. Multiplication happens before addition, unless parentheses change the grouping.","precedence"],
 ["Negative values are different","A credit can be negative. Floor division rounds down on the number line, not toward zero. The remainder still reconstructs the original value.","negative"],
 ["Powers, percentages and ratios","Repeated multiplication gives powers. A 25% discount means 25 per 100, or one quarter. Compute the part from the whole, keeping units explicit.","percentage"],
 ["Exact cents versus approximate floats","Binary floating-point cannot exactly represent many decimal fractions. Use integer cents where possible, or Decimal with an explicit rounding policy when appropriate.","precision"],
 ["Format the receipt","Formatting controls how a value looks, not the underlying value. An f-string inserts an evaluated expression into text.","format"]
 ],traceCount:4},
 "boolean-06":{question:"How does the checkout decide whether a discount is allowed?",title:"Rules that answer yes or no",source:"https://docs.python.org/3.13/library/stdtypes.html#truth-value-testing",depth:"Boolean logic formalizes truth-valued propositions. Python comparisons usually yield bool. and/or evaluate left-to-right and return the selected operand, not necessarily a bool; not always returns a bool. A chained comparison evaluates the middle expression once. Identity is a different question from equality.",scenes:[
 ["A question with two answers","The total is correct. The store now has a promotion: at least 5 items. The register must decide whether the threshold is reached; the comparison returns True or False, not a receipt.","compare"],
 ["Both requirements","A coupon requires at least 5 items AND a valid membership. Change either input to see why one requirement alone is insufficient.","and"],
 ["Either requirement","Some promotions accept membership OR a coupon code. One true requirement is enough, including when both are true.","or"],
 ["Reverse a condition","NOT reverses a truth value. If a coupon has expired, not expired is False. It does not change the coupon itself.","not"],
 ["Stop when the answer is known","If the left side of and is false, the right side cannot change the result. Python skips evaluating it. or skips the right side when the left side is truthy.","short"],
 ["Truthiness and selected operands","Zero and empty strings are falsey; nonzero numbers and nonempty strings are truthy. and/or return one operand. bool converts truthiness to True or False.","truth"]
 ],traceCount:3},
 "conditions-07":{question:"How does checkout choose the next instruction?",title:"Choose a path",source:"https://docs.python.org/3.13/tutorial/controlflow.html#if-statements",depth:"if and elif conditions are evaluated in order until one is true. At most one suite of an if/elif/else chain runs. Separate if statements may both run. Indentation determines suites. A conditional expression selects one value; nested conditions can often be simplified with Boolean predicates.",scenes:[
 ["A Boolean is not an action","The promotion comparison returned a Boolean. Now the cashier must take one path: print a discount if eligible, otherwise print regular price. That choice is control flow.","branch"],
 ["One path, not both","if executes its indented block only when the condition is true. else executes the alternative when false. Both paths rejoin after the conditional.","ifelse"],
 ["Exact boundaries","A minimum of five includes five. Compare >= and > using the same input to see how a single character changes the selected path.","boundary"],
 ["More than two cases","For 10 or more items use a larger discount; for 5 or more use a smaller one; otherwise use none. elif is checked only if the earlier condition was false.","elif"],
 ["Independent versus exclusive decisions","Two separate if statements may both run. An if/elif chain selects at most one. Choose based on whether the rules are meant to accumulate or exclude one another.","independent"],
 ["Indentation and nesting","Indented statements belong to a block. An unindented print runs after the branch. A nested if asks a second question only inside the selected outer path.","indent"]
 ],traceCount:4}
};
Object.assign(CHECKOUT_FOUNDATIONS,{
 "loops-08":{question:"One checkout. Any basket size. How does it know when to stop?",title:"From groceries to a receipt",source:"https://docs.python.org/3.13/tutorial/controlflow.html",depth:"A for statement obtains an iterator from an iterable and repeatedly requests its next item until exhaustion. A while statement rechecks its condition before each iteration. A loop invariant describes a property that holds before and after each iteration. range excludes its stop. Avoid mutating the collection you are iterating unless the behavior is deliberate.",scenes:[
 ["A new shopper arrives","The checkout handled two items before. This shopper has a different basket. Find an item by its position before we teach the scanner to visit them all.","basket"],
 ["Scan one item, then the next","Scan each grocery once. The loop variable price receives that grocery’s price, not its position. Each visit is an iteration.","visit"],
 ["Build the receipt one scan at a time","The register starts at $0. Each scan adds the price to what was already charged. This running total is an accumulator.","accumulate"],
 ["A shopper changes their mind","With no groceries to scan, the scanner never runs the loop body. The register still prints its initial total of zero.","empty"],
 ["The register loses the earlier scans","Try a register that resets to $0 before every scan. Watch earlier charges disappear. Then repair the rule.","reset"],
 ["The cashier counts qualifying items","The receipt needs a count of groceries priced at least $4. Add one when the condition is true, not the price.","filter"],
 ["Repeat while a condition holds","A while loop checks its condition before running its body. In a stock countdown, reducing stock brings the condition closer to false. Without progress it may never stop.","while"],
 ["Generate positions with range","range(3) supplies 0, 1, 2. The stopping value is excluded. Use it when you need positions or a known number of repetitions.","range"],
 ["Skip or stop a loop","continue skips the remaining body for this iteration. break leaves the nearest loop entirely. Use them only when the problem calls for skipping or stopping.","stop"]
 ],traceCount:5},
 "collections-09":{question:"How can checkout find, group and organize different data?",title:"Choose how to store information",source:"https://docs.python.org/3.13/tutorial/datastructures.html",depth:"Lists are mutable sequences, tuples are immutable sequences, strings are immutable Unicode sequences, dict preserves insertion order and maps hashable keys to values, and set stores distinct hashable elements without a guaranteed iteration order. Python indexing is zero-based; negative indices are relative to the end. Slices exclude the stop and clip out-of-range bounds. Dictionary and set operations use hash/equality semantics; deeper complexity comes in Month 2.",scenes:[
 ["Positions in a basket","The shopper's variable-size basket has become a receipt. We need to find one stored price without scanning again. Each ordered slot has a zero-based index, not the price itself.","index"],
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
 ["Two labels, one basket","The receipt is paid, but the engineer wants to test one more item. Assigning work = raw gives a second name to the live basket. Both refer to the same list; no copy was created.","shared"],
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
 ["One recipe, many calls","The engineer needs the same fee rule for every new receipt. Define one named function rather than duplicating code. def binds the function; only a call runs its body.","f-define"],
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
// Beginner bridge: nonnegative indices only; the later collections lesson adds negative indices.
export function checkoutSequenceBridge(first, count, index) {
 if (!Number.isInteger(first) || first < 0 || first > 15 || !Number.isInteger(count) || count < 0 || count > 3 ||
     !Number.isInteger(index) || index < 0 || index > 3) throw Error("Invalid basket demo input.");
 const items = [first, 4, 2].slice(0, count);
 const found = index < items.length;
 const value = found ? items[index] : null;
 return {items, index, value, found, code: "prices = [" + items.join(", ") + "]\nprint(len(prices))\nprint(prices[" + index + "])"};
}

export function checkoutFoundationTrace(id,n,member,step,basketCount=3){
 if(!Number.isInteger(n)||n<0||n>15||typeof member!=="boolean"||!CHECKOUT_FOUNDATIONS[id]||!Number.isInteger(step)||step<0||step>=CHECKOUT_FOUNDATIONS[id].traceCount)throw Error("Invalid foundation trace");
 const tf=b=>b?"True":"False";
 if(id==="variables-04"){const lines=["price = "+n,"old_price = price","price = price + 2","print(old_price, price)"];return {lines,line:[0,1,2,2,3][step],phase:["Bind price","Bind old_price","Evaluate right side","Rebind price","Display"][step],caption:["Bind price to an integer.","old_price refers to the same integer.","Read price and compute "+(n+2)+". The bindings are unchanged.","Bind price to the result. old_price still refers to "+n+".","Read both names and print their values."][step],output:step===4?n+" "+(n+2):"",value:n,price:step>=3?n+2:n,old:step>=1?n:null,result:step>=2?n+2:null};}
 if(id==="operators-05"){const q=Math.floor(n/4),r=n%4;return {lines:["count = "+n,"packs = count // 4","left = count % 4","print(packs, left)"],line:step,phase:["Read count","Count complete groups","Find leftover","Display"][step],caption:["Read the number of loose items.","Four items fill each pack; there are "+q+" complete packs.","After the full packs, "+r+" items remain.","Check "+q+" × 4 + "+r+" = "+n+"."][step],output:step===3?q+" "+r:"",q,r};}
 if(id==="boolean-06"){const pass=n>=5;return {lines:["count = "+n,"member = "+tf(member),"ready = count >= 5 and member","print(ready)"],line:[2,2,3][step],phase:["Compare","Combine or skip","Display"][step],caption:["Evaluate count >= 5: "+tf(pass)+".",pass?"Read member; both requirements must hold.":"The left operand is False; the right operand is skipped.","Print the resulting Boolean." ][step],output:step===2?tf(pass&&member):"",pass,member,ready:pass&&member};}
 if(id==="loops-08"){if(!Number.isInteger(basketCount)||basketCount<0||basketCount>3||step>=basketCount+2)throw Error("Invalid loop basket trace");const items=[n,4,2].slice(0,basketCount),k=Math.min(items.length,step),done=step===items.length+1,total=items.slice(0,k).reduce((a,b)=>a+b,0);return {lines:["prices = ["+items.join(", ")+"]","total = 0","for price in prices:","    total += price","print(total)"],line:step===0?1:done?4:3,phase:step===0?"Initialize":done?"Display":"Iteration "+k,caption:step===0?"Before any item, total is zero.":done?"The iterator is exhausted. Print the accumulated total.":"Add "+items[k-1]+" to "+(total-items[k-1])+". After "+k+" items, total = "+total+".",output:done?String(total):"",items,k,total,current:step>0&&!done?k-1:-1};}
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

// CP-007 consolidated M1 core and introductory extensions.
export const M1_FINAL_DEPTH={
  "operators-05": {
    "w-map": {
      "title": "A mathematical rule maps input to output",
      "text": "A function in mathematics maps each allowed input to one output. For a unit price of 3, cost = 3 × quantity. A zero quantity maps to zero. Changing the input changes the output according to the same rule.",
      "layout": "map",
      "cases": [
        {
          "label": "One item",
          "code": "q = 1\nprint(3 * q)",
          "output": "3",
          "boxes": [
            [
              "quantity",
              "1"
            ],
            [
              "rule",
              "× 3"
            ],
            [
              "cost",
              "3"
            ]
          ],
          "error": null
        },
        {
          "label": "Four items",
          "code": "q = 4\nprint(3 * q)",
          "output": "12",
          "boxes": [
            [
              "quantity",
              "4"
            ],
            [
              "rule",
              "× 3"
            ],
            [
              "cost",
              "12"
            ]
          ],
          "error": null
        },
        {
          "label": "Zero items",
          "code": "q = 0\nprint(3 * q)",
          "output": "0",
          "boxes": [
            [
              "quantity",
              "0"
            ],
            [
              "rule",
              "× 3"
            ],
            [
              "cost",
              "0"
            ]
          ],
          "error": null
        }
      ]
    },
    "w-round": {
      "title": "Choose an explicit rounding policy",
      "text": "Decimal represents finite decimal inputs exactly when constructed from text. A rounding rule is still needed when choosing a fixed number of decimal places. Half-even and half-up can differ at ties; neither is a universal business rule.",
      "layout": "map",
      "cases": [
        {
          "label": "Half-even",
          "code": "from decimal import Decimal, ROUND_HALF_EVEN\nprint(Decimal('2.345').quantize(Decimal('0.01'), rounding=ROUND_HALF_EVEN))",
          "output": "2.34",
          "boxes": [
            [
              "exact decimal",
              "2.345"
            ],
            [
              "tie rule",
              "half-even"
            ],
            [
              "rounded",
              "2.34"
            ]
          ],
          "error": null
        },
        {
          "label": "Half-up",
          "code": "from decimal import Decimal, ROUND_HALF_UP\nprint(Decimal('2.345').quantize(Decimal('0.01'), rounding=ROUND_HALF_UP))",
          "output": "2.35",
          "boxes": [
            [
              "exact decimal",
              "2.345"
            ],
            [
              "tie rule",
              "half-up"
            ],
            [
              "rounded",
              "2.35"
            ]
          ],
          "error": null
        }
      ]
    }
  },
  "functions-11": {
    "w-arg-errors": {
      "title": "When a call cannot bind its arguments",
      "text": "A required parameter needs exactly one argument. Missing, duplicate or unexpected arguments raise TypeError before the function body runs. Compare the parameter slots.",
      "layout": "args",
      "cases": [
        {
          "label": "Valid call",
          "code": "def total(price, qty):\n    return price * qty\nprint(total(3, 2))",
          "output": "6",
          "boxes": [
            [
              "price",
              "3"
            ],
            [
              "qty",
              "2"
            ],
            [
              "body",
              "runs"
            ]
          ],
          "error": null
        },
        {
          "label": "Missing qty",
          "code": "def total(price, qty):\n    return price * qty\nprint(total(3))",
          "output": null,
          "boxes": [
            [
              "price",
              "3"
            ],
            [
              "qty",
              "missing"
            ],
            [
              "body",
              "not run"
            ]
          ],
          "error": "TypeError"
        },
        {
          "label": "Duplicate price",
          "code": "def total(price, qty):\n    return price * qty\nprint(total(3, 2, price=4))",
          "output": null,
          "boxes": [
            [
              "price",
              "3 and 4"
            ],
            [
              "qty",
              "2"
            ],
            [
              "body",
              "not run"
            ]
          ],
          "error": "TypeError"
        },
        {
          "label": "Unexpected keyword",
          "code": "def total(price, qty):\n    return price * qty\nprint(total(3, amount=2))",
          "output": null,
          "boxes": [
            [
              "price",
              "3"
            ],
            [
              "qty",
              "missing"
            ],
            [
              "body",
              "not run"
            ]
          ],
          "error": "TypeError"
        }
      ]
    },
    "w-param-kinds": {
      "title": "Separate positional-only and keyword-only slots",
      "text": "The slash marks earlier parameters as positional-only; a bare star makes later parameters keyword-only. Other parameters can use either style. This is a function interface rule, not a mathematical operation.",
      "layout": "args",
      "cases": [
        {
          "label": "Correct interface",
          "code": "def total(price, /, *, qty):\n    return price * qty\nprint(total(3, qty=2))",
          "output": "6",
          "boxes": [
            [
              "price (/)",
              "3"
            ],
            [
              "qty (*)",
              "2"
            ],
            [
              "body",
              "runs"
            ]
          ],
          "error": null
        },
        {
          "label": "Name positional-only",
          "code": "def total(price, /, *, qty):\n    return price * qty\nprint(total(price=3, qty=2))",
          "output": null,
          "boxes": [
            [
              "price (/)",
              "wrong form"
            ],
            [
              "qty (*)",
              "2"
            ],
            [
              "body",
              "not run"
            ]
          ],
          "error": "TypeError"
        },
        {
          "label": "Pass keyword-only positionally",
          "code": "def total(price, /, *, qty):\n    return price * qty\nprint(total(3, 2))",
          "output": null,
          "boxes": [
            [
              "price (/)",
              "3"
            ],
            [
              "qty (*)",
              "wrong form"
            ],
            [
              "body",
              "not run"
            ]
          ],
          "error": "TypeError"
        }
      ]
    },
    "w-unpack-call": {
      "title": "Expand a collection into a call",
      "text": "A star at the call site expands an iterable into positional arguments. Two stars expand a mapping with string keys into keyword arguments. At the definition site, stars gather arguments instead.",
      "layout": "args",
      "cases": [
        {
          "label": "Expand tuple",
          "code": "def total(price, qty):\n    return price * qty\nargs = (3, 2)\nprint(total(*args))",
          "output": "6",
          "boxes": [
            [
              "*args",
              "3 → price"
            ],
            [
              "second",
              "2 → qty"
            ],
            [
              "return",
              "6"
            ]
          ],
          "error": null
        },
        {
          "label": "Expand mapping",
          "code": "def total(price, qty):\n    return price * qty\nkw = {'qty': 2, 'price': 3}\nprint(total(**kw))",
          "output": "6",
          "boxes": [
            [
              "**kw",
              "price: 3"
            ],
            [
              "**kw",
              "qty: 2"
            ],
            [
              "return",
              "6"
            ]
          ],
          "error": null
        }
      ]
    },
    "w-legb": {
      "title": "Find a name through the scope chain",
      "text": "For ordinary function code, name lookup searches local, enclosing function scopes, global module scope and then built-ins. A found binding stops the search. The chain is lexical, not the order in which callers happened to run.",
      "layout": "scope",
      "cases": [
        {
          "label": "Local name",
          "code": "price = 10\ndef outer():\n    price = 7\n    def inner():\n        price = 3\n        return price\n    return inner()\nprint(outer())",
          "output": "3",
          "boxes": [
            [
              "Local",
              "price=3"
            ],
            [
              "Enclosing",
              "price=7"
            ],
            [
              "Global",
              "price=10"
            ],
            [
              "Built-in",
              "not searched"
            ]
          ],
          "error": null
        },
        {
          "label": "Enclosing name",
          "code": "price = 10\ndef outer():\n    price = 7\n    def inner():\n        return price\n    return inner()\nprint(outer())",
          "output": "7",
          "boxes": [
            [
              "Local",
              "absent"
            ],
            [
              "Enclosing",
              "price=7"
            ],
            [
              "Global",
              "price=10"
            ],
            [
              "Built-in",
              "not searched"
            ]
          ],
          "error": null
        },
        {
          "label": "Global name",
          "code": "price = 10\ndef outer():\n    def inner():\n        return price\n    return inner()\nprint(outer())",
          "output": "10",
          "boxes": [
            [
              "Local",
              "absent"
            ],
            [
              "Enclosing",
              "absent"
            ],
            [
              "Global",
              "price=10"
            ],
            [
              "Built-in",
              "not searched"
            ]
          ],
          "error": null
        },
        {
          "label": "Built-in name",
          "code": "def outer():\n    def inner():\n        return len([3, 4])\n    return inner()\nprint(outer())",
          "output": "2",
          "boxes": [
            [
              "Local",
              "len absent"
            ],
            [
              "Enclosing",
              "absent"
            ],
            [
              "Global",
              "absent"
            ],
            [
              "Built-in",
              "len → 2"
            ]
          ],
          "error": null
        }
      ]
    },
    "w-scope-write": {
      "title": "Reading and assigning are different",
      "text": "Assignment inside a function normally makes that name local throughout the function. Reading it before it has a local value raises UnboundLocalError. global and nonlocal explicitly target a module or enclosing binding.",
      "layout": "scope",
      "cases": [
        {
          "label": "Unbound local",
          "code": "count = 5\ndef add():\n    count += 1\nadd()",
          "output": null,
          "boxes": [
            [
              "Local",
              "count unbound"
            ],
            [
              "Global",
              "count=5"
            ],
            [
              "Assignment",
              "local by default"
            ]
          ],
          "error": "UnboundLocalError"
        },
        {
          "label": "Global write",
          "code": "count = 5\ndef add():\n    global count\n    count += 1\nadd()\nprint(count)",
          "output": "6",
          "boxes": [
            [
              "Local",
              "global directive"
            ],
            [
              "Global",
              "count: 5 → 6"
            ],
            [
              "Result",
              "6"
            ]
          ],
          "error": null
        },
        {
          "label": "Nonlocal write",
          "code": "def outer():\n    count = 5\n    def add():\n        nonlocal count\n        count += 1\n    add()\n    return count\nprint(outer())",
          "output": "6",
          "boxes": [
            [
              "Local",
              "nonlocal"
            ],
            [
              "Enclosing",
              "count: 5 → 6"
            ],
            [
              "Result",
              "6"
            ]
          ],
          "error": null
        }
      ]
    },
    "w-frames": {
      "title": "Every call has its own local state",
      "text": "Two calls to the same function bind separate local names. The second call does not inherit the first call's local variable. Observe actual call and return events rather than assuming a physical stack layout.",
      "layout": "args",
      "cases": [
        {
          "label": "Two separate calls",
          "code": "def add_fee(price):\n    total = price + 2\n    return total\nprint(add_fee(3), add_fee(8))",
          "output": "5 10",
          "boxes": [
            [
              "call 1",
              "price=3"
            ],
            [
              "call 2",
              "price=8"
            ],
            [
              "results",
              "5, 10"
            ]
          ],
          "error": null
        },
        {
          "label": "Repeated call",
          "code": "def add_fee(price):\n    total = price + 2\n    return total\nprint(add_fee(3), add_fee(3))",
          "output": "5 5",
          "boxes": [
            [
              "call 1",
              "price=3"
            ],
            [
              "call 2",
              "price=3"
            ],
            [
              "results",
              "5, 5"
            ]
          ],
          "error": null
        }
      ]
    },
    "w-late": {
      "title": "Closures look up bindings when called",
      "text": "A closure retains a binding, not necessarily a snapshot of its earlier value. Functions created in a loop may share the same binding. A default argument can capture the current value at definition time.",
      "layout": "object",
      "cases": [
        {
          "label": "Shared binding",
          "code": "def make():\n    return [lambda: i for i in range(3)]\nprint([f() for f in make()])",
          "output": "[2, 2, 2]",
          "boxes": [
            [
              "three functions",
              "f0, f1, f2"
            ],
            [
              "binding",
              "shared i=2"
            ],
            [
              "result",
              "2, 2, 2"
            ]
          ],
          "error": null
        },
        {
          "label": "Capture each value",
          "code": "def make():\n    return [lambda i=i: i for i in range(3)]\nprint([f() for f in make()])",
          "output": "[0, 1, 2]",
          "boxes": [
            [
              "three functions",
              "f0, f1, f2"
            ],
            [
              "defaults",
              "0, 1, 2"
            ],
            [
              "result",
              "0, 1, 2"
            ]
          ],
          "error": null
        }
      ]
    },
    "w-wraps": {
      "title": "A decorator should preserve useful metadata",
      "text": "A decorator replaces a callable. functools.wraps copies useful metadata and exposes the wrapped callable through __wrapped__. It does not itself make a wrapper preserve the result; the wrapper must return it.",
      "layout": "map",
      "cases": [
        {
          "label": "Plain wrapper",
          "code": "def log(fn):\n    def wrapped(x):\n        return fn(x)\n    return wrapped\n@log\ndef price(x):\n    return x + 2\nprint(price.__name__, price(3))",
          "output": "wrapped 5",
          "boxes": [
            [
              "original",
              "price"
            ],
            [
              "replacement",
              "wrapped"
            ],
            [
              "call",
              "5"
            ]
          ],
          "error": null
        },
        {
          "label": "Use wraps",
          "code": "from functools import wraps\ndef log(fn):\n    @wraps(fn)\n    def wrapped(x):\n        return fn(x)\n    return wrapped\n@log\ndef price(x):\n    return x + 2\nprint(price.__name__, price(3))",
          "output": "price 5",
          "boxes": [
            [
              "original",
              "price"
            ],
            [
              "metadata",
              "price"
            ],
            [
              "call",
              "5"
            ]
          ],
          "error": null
        }
      ]
    }
  },
  "exceptions-12": {
    "w-propagate": {
      "title": "An unmatched handler does not catch an error",
      "text": "An exception propagates out of a call if its local handler does not match. finally still executes on ordinary unwinding. A matching outer handler can recover; statements after the failed operation in that try block are skipped.",
      "layout": "scope",
      "cases": [
        {
          "label": "Outer catches",
          "code": "def parse():\n    try:\n        return int('bad')\n    except KeyError:\n        return 0\n    finally:\n        print('cleanup')\ntry:\n    parse()\nexcept ValueError:\n    print('outer caught')",
          "output": "cleanup\nouter caught",
          "boxes": [
            [
              "parse",
              "ValueError"
            ],
            [
              "except KeyError",
              "no match"
            ],
            [
              "finally",
              "cleanup"
            ],
            [
              "outer",
              "caught"
            ]
          ],
          "error": null
        },
        {
          "label": "Local catches",
          "code": "def parse():\n    try:\n        return int('bad')\n    except ValueError:\n        return None\n    finally:\n        print('cleanup')\nprint(parse())",
          "output": "cleanup\nNone",
          "boxes": [
            [
              "parse",
              "ValueError"
            ],
            [
              "except ValueError",
              "matches"
            ],
            [
              "finally",
              "cleanup"
            ],
            [
              "caller",
              "None"
            ]
          ],
          "error": null
        }
      ]
    },
    "w-traceback": {
      "title": "Read the real traceback from the bottom",
      "text": "The final line names the exception and message. The preceding frames show the chain from the outer call to the failure. Inspect the innermost failing expression, then trace the input back to its origin.",
      "layout": "scope",
      "cases": [
        {
          "label": "Bad text",
          "code": "def parse(text):\n    return int(text)\ndef load(text):\n    return parse(text)\nload('bad')",
          "output": null,
          "boxes": [
            [
              "module",
              "load('bad')"
            ],
            [
              "load",
              "parse(text)"
            ],
            [
              "parse",
              "int('bad')"
            ],
            [
              "error",
              "ValueError"
            ]
          ],
          "error": "ValueError"
        },
        {
          "label": "Valid text",
          "code": "def parse(text):\n    return int(text)\ndef load(text):\n    return parse(text)\nprint(load('4'))",
          "output": "4",
          "boxes": [
            [
              "module",
              "load('4')"
            ],
            [
              "load",
              "parse(text)"
            ],
            [
              "parse",
              "int('4')"
            ],
            [
              "result",
              "4"
            ]
          ],
          "error": null
        }
      ]
    },
    "w-assert": {
      "title": "Assertions do not replace input validation",
      "text": "An assert is an internal check, and optimized Python can disable it. External invalid inputs require explicit validation. A test may assert a contract after calling the validator.",
      "layout": "map",
      "cases": [
        {
          "label": "Explicit validation",
          "code": "def total(n):\n    if n < 0:\n        raise ValueError('negative')\n    return n * 2\nprint(total(-1))",
          "output": null,
          "boxes": [
            [
              "input",
              "−1"
            ],
            [
              "validate",
              "reject"
            ],
            [
              "error",
              "ValueError"
            ]
          ],
          "error": "ValueError"
        },
        {
          "label": "Test internal contract",
          "code": "def total(n):\n    if n < 0:\n        raise ValueError('negative')\n    return n * 2\nassert total(0) == 0\nassert total(3) == 6\nprint('passed')",
          "output": "passed",
          "boxes": [
            [
              "input",
              "0, 3"
            ],
            [
              "expected",
              "0, 6"
            ],
            [
              "test",
              "passed"
            ]
          ],
          "error": null
        },
        {
          "label": "Failed assertion",
          "code": "assert 3 * 2 == 5",
          "output": null,
          "boxes": [
            [
              "actual",
              "6"
            ],
            [
              "expected",
              "5"
            ],
            [
              "test",
              "AssertionError"
            ]
          ],
          "error": "AssertionError"
        }
      ]
    },
    "w-isolation": {
      "title": "Tests should not depend on earlier tests",
      "text": "If one test mutates a shared fixture, later tests may receive different data. Create a fresh fixture for each case. Repeat the same case to check that test order is not changing the result.",
      "layout": "object",
      "cases": [
        {
          "label": "Shared fixture",
          "code": "items = []\nfor _ in range(2):\n    items.append(1)\n    print(items)",
          "output": "[1]\n[1, 1]",
          "boxes": [
            [
              "test 1",
              "[1]"
            ],
            [
              "same list",
              "shared"
            ],
            [
              "test 2",
              "[1, 1]"
            ]
          ],
          "error": null
        },
        {
          "label": "Fresh fixtures",
          "code": "for _ in range(2):\n    items = []\n    items.append(1)\n    print(items)",
          "output": "[1]\n[1]",
          "boxes": [
            [
              "test 1",
              "list A [1]"
            ],
            [
              "new list",
              "separate"
            ],
            [
              "test 2",
              "list B [1]"
            ]
          ],
          "error": null
        }
      ]
    },
    "w-debugger": {
      "title": "Observe execution instead of guessing",
      "text": "A debugger pauses at a selected execution point and lets you inspect state or step. A trace records events. The standard bdb debugger API can observe a line before it executes; here the breakpoint is an actual line event in a tiny script, not an imagined CPU instruction.",
      "layout": "scope",
      "cases": [
        {
          "label": "Inspect before assignment",
          "code": "import bdb\nseen = []\nclass Watch(bdb.Bdb):\n    def user_line(self, frame):\n        if frame.f_code.co_filename == '<receipt>':\n            seen.append(frame.f_lineno)\nWatch().run(compile('x = 3\\nx = x + 2\\nprint(x)', '<receipt>', 'exec'), {})\nprint(seen)",
          "output": "5\n[1, 2, 3]",
          "boxes": [
            [
              "line 1",
              "x not assigned"
            ],
            [
              "line 2",
              "x=3"
            ],
            [
              "line 3",
              "x=5"
            ],
            [
              "console",
              "5"
            ]
          ],
          "error": null
        }
      ]
    }
  },
  "modules-13": {
    "w-import-forms": {
      "title": "Import binds names in a namespace",
      "text": "import math binds the module name. from math import ceil binds a function directly. An alias binds the same imported object under a chosen name. Avoid wildcard imports because they obscure the origin of names.",
      "layout": "args",
      "cases": [
        {
          "label": "Module name",
          "code": "import math\nprint(math.ceil(2.1))",
          "output": "3",
          "boxes": [
            [
              "namespace",
              "math"
            ],
            [
              "attribute",
              "ceil"
            ],
            [
              "output",
              "3"
            ]
          ],
          "error": null
        },
        {
          "label": "Direct import",
          "code": "from math import ceil\nprint(ceil(2.1))",
          "output": "3",
          "boxes": [
            [
              "namespace",
              "ceil"
            ],
            [
              "attribute",
              "function"
            ],
            [
              "output",
              "3"
            ]
          ],
          "error": null
        },
        {
          "label": "Alias",
          "code": "import math as m\nprint(m.ceil(2.1))",
          "output": "3",
          "boxes": [
            [
              "namespace",
              "m"
            ],
            [
              "attribute",
              "ceil"
            ],
            [
              "output",
              "3"
            ]
          ],
          "error": null
        }
      ]
    },
    "w-real-package": {
      "title": "A package contains importable modules",
      "text": "A directory with __init__.py can be a regular package. A module can import a sibling through the package name. This example creates synthetic temporary source files, imports them and restores the search path. A virtual environment instead isolates installed dependencies.",
      "layout": "scope",
      "cases": [
        {
          "label": "Import a real temporary package",
          "code": "import sys, tempfile\nfrom pathlib import Path\nwith tempfile.TemporaryDirectory() as folder:\n    pkg = Path(folder) / 'receipt_demo_pkg'\n    pkg.mkdir()\n    (pkg / '__init__.py').write_text('', encoding='utf-8')\n    (pkg / 'pricing.py').write_text('def cost(q):\\n    return q * 3\\n', encoding='utf-8')\n    sys.path.insert(0, folder)\n    try:\n        from receipt_demo_pkg.pricing import cost\n        print(cost(4))\n    finally:\n        sys.path.pop(0)\n        sys.modules.pop('receipt_demo_pkg.pricing', None)\n        sys.modules.pop('receipt_demo_pkg', None)",
          "output": "12",
          "boxes": [
            [
              "report",
              "imports cost"
            ],
            [
              "receipt_demo_pkg",
              "__init__.py"
            ],
            [
              "pricing.py",
              "cost(q)"
            ],
            [
              "output",
              "12"
            ]
          ],
          "error": null
        }
      ]
    },
    "w-file-errors": {
      "title": "File access can fail before parsing begins",
      "text": "A path identifies a location, not a promise that a file exists. Opening a missing file raises FileNotFoundError. A decoding error or malformed record is a different failure. Handle only the cases the program can recover from.",
      "layout": "map",
      "cases": [
        {
          "label": "Missing file",
          "code": "import tempfile\nfrom pathlib import Path\nwith tempfile.TemporaryDirectory() as folder:\n    try:\n        print((Path(folder) / 'missing.txt').read_text(encoding='utf-8'))\n    except FileNotFoundError:\n        print('missing')",
          "output": "missing",
          "boxes": [
            [
              "path",
              "missing.txt"
            ],
            [
              "open",
              "file absent"
            ],
            [
              "handler",
              "missing"
            ]
          ],
          "error": null
        },
        {
          "label": "Existing file",
          "code": "import tempfile\nfrom pathlib import Path\nwith tempfile.TemporaryDirectory() as folder:\n    path = Path(folder) / 'receipt.txt'\n    path.write_text('EGG,5', encoding='utf-8')\n    print(path.read_text(encoding='utf-8'))",
          "output": "EGG,5",
          "boxes": [
            [
              "path",
              "receipt.txt"
            ],
            [
              "open",
              "UTF-8 text"
            ],
            [
              "result",
              "EGG,5"
            ]
          ],
          "error": null
        }
      ]
    },
    "w-with-exit": {
      "title": "A resource closes even when ordinary code raises",
      "text": "A context manager's exit method is called when leaving its with block, including an exception. A file closes before the outer handler runs. This is not a promise against abrupt process termination.",
      "layout": "scope",
      "cases": [
        {
          "label": "Normal exit",
          "code": "import io\nwith io.StringIO('5') as f:\n    print(f.read())\nprint(f.closed)",
          "output": "5\nTrue",
          "boxes": [
            [
              "enter",
              "file open"
            ],
            [
              "body",
              "read 5"
            ],
            [
              "exit",
              "closed"
            ],
            [
              "caller",
              "True"
            ]
          ],
          "error": null
        },
        {
          "label": "Exceptional exit",
          "code": "import io\ntry:\n    with io.StringIO('bad') as f:\n        int(f.read())\nexcept ValueError:\n    print(f.closed)",
          "output": "True",
          "boxes": [
            [
              "enter",
              "file open"
            ],
            [
              "body",
              "ValueError"
            ],
            [
              "exit",
              "closed"
            ],
            [
              "handler",
              "True"
            ]
          ],
          "error": null
        }
      ]
    },
    "w-dataclass": {
      "title": "A data class is a convenient record model",
      "text": "A class defines a type; an instance holds its own state. dataclass can generate an initializer, representation and equality from declared fields. It does not generally validate field types. A mutable list default should use default_factory.",
      "layout": "object",
      "cases": [
        {
          "label": "Two independent records",
          "code": "from dataclasses import dataclass, field\n@dataclass\nclass Receipt:\n    prices: list = field(default_factory=list)\na = Receipt()\nb = Receipt()\na.prices.append(5)\nprint(a.prices, b.prices)",
          "output": "[5] []",
          "boxes": [
            [
              "Receipt A",
              "prices A [5]"
            ],
            [
              "Receipt B",
              "prices B []"
            ],
            [
              "factory",
              "new list each"
            ]
          ],
          "error": null
        },
        {
          "label": "Value equality",
          "code": "from dataclasses import dataclass\n@dataclass\nclass Item:\n    price: int\na, b = Item(5), Item(5)\nprint(a == b, a is b)",
          "output": "True False",
          "boxes": [
            [
              "Item A",
              "price=5"
            ],
            [
              "Item B",
              "price=5"
            ],
            [
              "comparison",
              "equal, not same"
            ]
          ],
          "error": null
        }
      ]
    },
    "w-lazy": {
      "title": "A generator expression delays work",
      "text": "A list comprehension builds its results immediately. A generator expression produces results when requested; the iterator's state advances with each request. Avoid treating a consumed generator as reusable data.",
      "layout": "object",
      "cases": [
        {
          "label": "List now",
          "code": "def mark(x):\n    print('visit', x)\n    return x * 2\nvalues = [mark(x) for x in [3, 4]]\nprint('ready')\nprint(values[0])",
          "output": "visit 3\nvisit 4\nready\n6",
          "boxes": [
            [
              "creation",
              "visit 3, 4"
            ],
            [
              "stored",
              "[6, 8]"
            ],
            [
              "first",
              "6"
            ]
          ],
          "error": null
        },
        {
          "label": "Generator later",
          "code": "def mark(x):\n    print('visit', x)\n    return x * 2\nvalues = (mark(x) for x in [3, 4])\nprint('ready')\nprint(next(values))",
          "output": "ready\nvisit 3\n6",
          "boxes": [
            [
              "creation",
              "no body visits"
            ],
            [
              "next",
              "visit 3"
            ],
            [
              "first",
              "6; 4 pending"
            ]
          ],
          "error": null
        }
      ]
    },
    "w-protocol": {
      "title": "Objects cooperate through protocols",
      "text": "A protocol specifies supported behavior. len calls a suitable length method; iteration uses __iter__ and next. __repr__ is a developer-oriented representation. This introductory example demonstrates behavior without requiring an inheritance relationship.",
      "layout": "map",
      "cases": [
        {
          "label": "Length and iteration",
          "code": "class Basket:\n    def __init__(self):\n        self.prices = [3, 4]\n    def __len__(self):\n        return len(self.prices)\n    def __iter__(self):\n        return iter(self.prices)\n    def __repr__(self):\n        return 'Basket(2 items)'\nb = Basket()\nprint(len(b), list(b), repr(b))",
          "output": "2 [3, 4] Basket(2 items)",
          "boxes": [
            [
              "len(b)",
              "__len__"
            ],
            [
              "list(b)",
              "__iter__"
            ],
            [
              "repr(b)",
              "__repr__"
            ]
          ],
          "error": null
        }
      ]
    },
    "w-internals": {
      "title": "Measure implementation behavior, not a memory myth",
      "text": "CPython uses reference counting and a cyclic garbage collector. Object sizes depend on the build; sys.getsizeof is shallow, not total reachable memory. A reference diagram is not a physical address map. Use measured operation counts before comparing speed.",
      "layout": "object",
      "cases": [
        {
          "label": "Observe object size",
          "code": "import sys\nx = [1, 2]\ny = x\nprint(x is y)\nprint(sys.getsizeof(x) > 0)",
          "output": "True\nTrue",
          "boxes": [
            [
              "x",
              "reference"
            ],
            [
              "y",
              "same object"
            ],
            [
              "size",
              "shallow bytes"
            ]
          ],
          "error": null
        },
        {
          "label": "Separate object",
          "code": "import sys\nx = [1, 2]\ny = x.copy()\nprint(x is y)\nprint(sys.getsizeof(x) > 0)",
          "output": "False\nTrue",
          "boxes": [
            [
              "x",
              "list A"
            ],
            [
              "y",
              "list B"
            ],
            [
              "size",
              "implementation dependent"
            ]
          ],
          "error": null
        }
      ]
    },
    "w-integration": {
      "title": "Build a transaction summarizer with explicit contracts",
      "text": "Parse each synthetic row, reject malformed or negative quantities, accumulate valid costs, and report rejected rows separately. The independent transfer bank supplies a different program specification and tests. Do not mistake this worked example for independent implementation.",
      "layout": "map",
      "cases": [
        {
          "label": "Mixed rows",
          "code": "def parse(row):\n    code, p, q = row.split(',')\n    p, q = int(p), int(q)\n    if not code or p < 0 or q < 0:\n        raise ValueError('invalid')\n    return p * q\ntotal = bad = 0\nfor row in ['EGG,3,2', 'bad', 'MILK,4,1']:\n    try:\n        total += parse(row)\n    except ValueError:\n        bad += 1\nprint(total, bad)",
          "output": "10 1",
          "boxes": [
            [
              "parse",
              "3 rows"
            ],
            [
              "validate",
              "2 valid, 1 bad"
            ],
            [
              "report",
              "10 cents, 1 bad"
            ]
          ],
          "error": null
        },
        {
          "label": "Empty batch",
          "code": "total = bad = 0\nfor row in []:\n    total += int(row)\nprint(total, bad)",
          "output": "0 0",
          "boxes": [
            [
              "parse",
              "no rows"
            ],
            [
              "validate",
              "0 valid"
            ],
            [
              "report",
              "0, 0"
            ]
          ],
          "error": null
        }
      ]
    }
  }
};
Object.assign(M1_FINAL_DEPTH["modules-13"],{
  "w-protocol-text": {
    "title": "Developer representation versus user text",
    "text": "repr aims to help debugging; str aims to present a readable value. Both call a method on the object when provided. The language does not require repr to be a reconstructible expression.",
    "layout": "args",
    "cases": [
      {
        "label": "Developer view",
        "code": "class Item:\n    def __repr__(self): return 'Item(price=5)'\n    def __str__(self): return '5 cents'\nprint(repr(Item()))",
        "output": "Item(price=5)",
        "boxes": [
          [
            "object",
            "Item"
          ],
          [
            "repr",
            "__repr__"
          ],
          [
            "result",
            "Item(price=5)"
          ]
        ],
        "error": null
      },
      {
        "label": "User view",
        "code": "class Item:\n    def __repr__(self): return 'Item(price=5)'\n    def __str__(self): return '5 cents'\nprint(str(Item()))",
        "output": "5 cents",
        "boxes": [
          [
            "object",
            "Item"
          ],
          [
            "str",
            "__str__"
          ],
          [
            "result",
            "5 cents"
          ]
        ],
        "error": null
      }
    ]
  },
  "w-protocol-equality": {
    "title": "Equality and hashing must agree",
    "text": "If two hashable objects compare equal, their hashes must be equal. A frozen data class can generate value equality and hashing. A mutable value-based data class is normally unhashable so it cannot accidentally invalidate its bucket.",
    "layout": "object",
    "cases": [
      {
        "label": "Immutable value key",
        "code": "from dataclasses import dataclass\n@dataclass(frozen=True)\nclass Key:\n    code: str\na,b = Key('A'),Key('A')\nprint(a == b, hash(a) == hash(b), len({a,b}))",
        "output": "True True 1",
        "boxes": [
          [
            "Key A",
            "code='A'"
          ],
          [
            "Key B",
            "code='A'"
          ],
          [
            "set",
            "one equal key"
          ]
        ],
        "error": null
      },
      {
        "label": "Mutable key rejected",
        "code": "from dataclasses import dataclass\n@dataclass\nclass Key:\n    code: str\nprint(hash(Key('A')))",
        "output": null,
        "boxes": [
          [
            "Key",
            "mutable code"
          ],
          [
            "hash",
            "not supplied"
          ],
          [
            "result",
            "TypeError"
          ]
        ],
        "error": "TypeError"
      }
    ]
  },
  "w-properties": {
    "title": "Protect an attribute with a property",
    "text": "A property lets normal attribute syntax invoke access logic. A setter can enforce a contract before storing the value. It is not a security boundary; Python's underscore names are a convention.",
    "layout": "map",
    "cases": [
      {
        "label": "Valid update",
        "code": "class Item:\n    def __init__(self): self._price = 0\n    @property\n    def price(self): return self._price\n    @price.setter\n    def price(self, n):\n        if n < 0: raise ValueError('negative')\n        self._price = n\nx = Item(); x.price = 5\nprint(x.price)",
        "output": "5",
        "boxes": [
          [
            "assignment",
            "price=5"
          ],
          [
            "setter",
            "validate"
          ],
          [
            "stored",
            "5"
          ]
        ],
        "error": null
      },
      {
        "label": "Invalid update",
        "code": "class Item:\n    def __init__(self): self._price = 0\n    @property\n    def price(self): return self._price\n    @price.setter\n    def price(self, n):\n        if n < 0: raise ValueError('negative')\n        self._price = n\nx = Item(); x.price = -1",
        "output": null,
        "boxes": [
          [
            "assignment",
            "price=-1"
          ],
          [
            "setter",
            "reject"
          ],
          [
            "stored",
            "unchanged"
          ]
        ],
        "error": "ValueError"
      }
    ]
  },
  "w-mro": {
    "title": "Method lookup in a class hierarchy",
    "text": "Python's method resolution order (MRO) determines where a method is found. super() continues lookup along that order. Multiple inheritance is not simply an arbitrary parent search; choose composition when a shared interface is enough.",
    "layout": "scope",
    "cases": [
      {
        "label": "Diamond order",
        "code": "class A: pass\nclass B(A): pass\nclass C(A): pass\nclass D(B,C): pass\nprint([c.__name__ for c in D.__mro__])",
        "output": "['D', 'B', 'C', 'A', 'object']",
        "boxes": [
          [
            "D",
            "starts lookup"
          ],
          [
            "B",
            "first parent"
          ],
          [
            "C",
            "second parent"
          ],
          [
            "A → object",
            "shared base"
          ]
        ],
        "error": null
      },
      {
        "label": "Cooperative super",
        "code": "class A:\n    def label(self): return 'A'\nclass B(A):\n    def label(self): return 'B' + super().label()\nclass C(A):\n    def label(self): return 'C' + super().label()\nclass D(B,C): pass\nprint(D().label())",
        "output": "BCA",
        "boxes": [
          [
            "D",
            "inherits B"
          ],
          [
            "B",
            "super → C"
          ],
          [
            "C",
            "super → A"
          ],
          [
            "result",
            "BCA"
          ]
        ],
        "error": null
      }
    ]
  },
  "w-contextmanager": {
    "title": "The context manager protocol",
    "text": "with invokes __enter__ and later __exit__. If the body raises, exit receives the exception type, value and traceback. A truthy return from exit suppresses the exception; return False to allow propagation.",
    "layout": "scope",
    "cases": [
      {
        "label": "Propagate error",
        "code": "class Resource:\n    def __enter__(self): print('enter'); return self\n    def __exit__(self,t,v,tb): print(t.__name__ if t else 'exit'); return False\ntry:\n    with Resource(): raise ValueError('bad')\nexcept ValueError: print('caught')",
        "output": "enter\nValueError\ncaught",
        "boxes": [
          [
            "enter",
            "resource"
          ],
          [
            "body",
            "ValueError"
          ],
          [
            "exit",
            "False"
          ],
          [
            "outer",
            "caught"
          ]
        ],
        "error": null
      },
      {
        "label": "Suppress intentionally",
        "code": "class Resource:\n    def __enter__(self): print('enter'); return self\n    def __exit__(self,t,v,tb): print(t.__name__ if t else 'exit'); return True\nwith Resource(): raise ValueError('bad')\nprint('continued')",
        "output": "enter\nValueError\ncontinued",
        "boxes": [
          [
            "enter",
            "resource"
          ],
          [
            "body",
            "ValueError"
          ],
          [
            "exit",
            "True"
          ],
          [
            "caller",
            "continued"
          ]
        ],
        "error": null
      }
    ]
  },
  "w-gc": {
    "title": "References and cyclic garbage collection",
    "text": "CPython uses reference counting plus cyclic collection. A weak reference observes lifetime without owning the target. Two objects may reference each other yet be unreachable; cyclic collection can reclaim them. Exact counts and collection timing are implementation-dependent.",
    "layout": "object",
    "cases": [
      {
        "label": "Extra strong reference",
        "code": "import sys\nx = []\nbefore = sys.getrefcount(x)\ny = x\nprint(sys.getrefcount(x) == before + 1)",
        "output": "True",
        "boxes": [
          [
            "x",
            "list"
          ],
          [
            "y",
            "same list"
          ],
          [
            "CPython",
            "count rises"
          ]
        ],
        "error": null
      },
      {
        "label": "Unreachable cycle",
        "code": "import gc, weakref\nclass Node: pass\na = Node(); b = Node(); a.other = b; b.other = a\nw = weakref.ref(a)\nprint(w() is not None)\ndel a,b\ngc.collect()\nprint(w() is None)",
        "output": "True\nTrue",
        "boxes": [
          [
            "node A",
            "ref to B"
          ],
          [
            "node B",
            "ref to A"
          ],
          [
            "after collect",
            "weak ref gone"
          ]
        ],
        "error": null
      }
    ]
  },
  "w-disprofile": {
    "title": "Measure operations and inspect bytecode",
    "text": "dis inspects compiled CPython instructions; instruction names and offsets can change by version. Count calls or iterations before interpreting timings. A timer observes one run, not an asymptotic proof. In our browser, CPython runs in WebAssembly.",
    "layout": "map",
    "cases": [
      {
        "label": "Inspect compilation",
        "code": "import dis\ncode = compile('x = 3 + y', '<example>', 'exec')\nprint(len(list(dis.get_instructions(code))) > 0)",
        "output": "True",
        "boxes": [
          [
            "source",
            "x = 3 + y"
          ],
          [
            "compile",
            "code object"
          ],
          [
            "dis",
            "instructions"
          ]
        ],
        "error": null
      },
      {
        "label": "Count before timing",
        "code": "from time import perf_counter\nstart = perf_counter()\nvisits = sum(1 for _ in range(4) for _ in range(4))\nelapsed = perf_counter() - start\nprint(visits, elapsed >= 0)",
        "output": "16 True",
        "boxes": [
          [
            "input",
            "4 × 4"
          ],
          [
            "counter",
            "16 visits"
          ],
          [
            "timer",
            "one measurement"
          ]
        ],
        "error": null
      }
    ]
  }
});
for(const [id,group] of Object.entries(M1_FINAL_DEPTH))for(const [kind,scene] of Object.entries(group))CHECKOUT_FOUNDATIONS[id].scenes.push([scene.title,scene.text,kind]);
export function m1FinalExample(id,kind,variant=0){const scene=M1_FINAL_DEPTH[id]?.[kind];if(!scene||!Number.isInteger(variant)||variant<0)throw Error('Invalid depth example');return {...scene,...scene.cases[variant%scene.cases.length]};}
