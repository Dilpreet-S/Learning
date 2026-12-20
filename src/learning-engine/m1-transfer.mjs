// Original script-first M1 transfer fixtures. All tests and references are public.
// Stable child IDs align with CP-004; no new persisted completion or mastery claim.
export const M1_TRANSFER_TASKS=[
  {
    "id": "m1-computation-01.goal",
    "child": "computation-01.goal",
    "topic": "computation-01",
    "title": "Remaining library books",
    "prompt": "Given stock and borrowed counts, print the remaining books. Borrowed is between zero and stock. Explain why addition would answer a different question.",
    "solution": "print(stock - borrowed)",
    "tests": [
      [
        {
          "stock": 12,
          "borrowed": 7
        },
        "5"
      ],
      [
        {
          "stock": 8,
          "borrowed": 0
        },
        "8"
      ],
      [
        {
          "stock": 6,
          "borrowed": 6
        },
        "0"
      ]
    ],
    "trap": "Add stock and borrowed.",
    "why": "Remaining stock is initial stock minus items removed.",
    "priority": "P0"
  },
  {
    "id": "m1-computation-01.contract",
    "child": "computation-01.contract",
    "topic": "computation-01",
    "title": "Ticket charge contract",
    "prompt": "Given fare (cents per rider) and riders (nonnegative count), print total cents, before fees. Zero riders or a free fare must yield zero.",
    "solution": "print(fare * riders)",
    "tests": [
      [
        {
          "fare": 125,
          "riders": 3
        },
        "375"
      ],
      [
        {
          "fare": 125,
          "riders": 0
        },
        "0"
      ],
      [
        {
          "fare": 0,
          "riders": 4
        },
        "0"
      ]
    ],
    "trap": "Add a count of riders to a price in cents.",
    "why": "Multiply cents per rider by rider count; units cancel to cents.",
    "priority": "P0"
  },
  {
    "id": "m1-execution-02.statement",
    "child": "execution-02.statement",
    "topic": "execution-02",
    "title": "Report in sequence",
    "prompt": "Print the combined sensor counts, then the second count on a separate line. Do not print anything else.",
    "solution": "print(a + b)\nprint(b)",
    "tests": [
      [
        {
          "a": 6,
          "b": 9
        },
        "15\n9"
      ],
      [
        {
          "a": 0,
          "b": 4
        },
        "4\n4"
      ],
      [
        {
          "a": 7,
          "b": 0
        },
        "7\n0"
      ]
    ],
    "trap": "Write a + b as a bare expression, then print b.",
    "why": "A Python script does not print a bare expression; statements run in order.",
    "priority": "P0"
  },
  {
    "id": "m1-execution-02.machine",
    "child": "execution-02.machine",
    "topic": "execution-02",
    "title": "Compile, then execute",
    "prompt": "Given trusted synthetic source code (program), compile it in exec mode and execute the resulting code object. Print exactly what the source prints. Do not merely echo its source. Explain compiler vs interpreter.",
    "solution": "compiled = compile(program, '<exercise>', 'exec')\nexec(compiled, {})",
    "tests": [
      [
        {
          "program": "print(3 * 4)"
        },
        "12"
      ],
      [
        {
          "program": "x = 2\nprint(x + 1)"
        },
        "3"
      ],
      [
        {
          "program": "print('ready')"
        },
        "ready"
      ]
    ],
    "trap": "Assume compile() runs the source immediately.",
    "why": "Compilation produces a code object; execution is separate.",
    "priority": "P0"
  },
  {
    "id": "m1-representation-03.number",
    "child": "representation-03.number",
    "topic": "representation-03",
    "title": "Decode a signed byte",
    "prompt": "Given u, an unsigned byte value 0–255, print its interpretation as an eight-bit two's-complement integer. Do not assume Python ints themselves are fixed-width.",
    "solution": "print(u - 256 if u >= 128 else u)",
    "tests": [
      [
        {
          "u": 127
        },
        "127"
      ],
      [
        {
          "u": 128
        },
        "-128"
      ],
      [
        {
          "u": 255
        },
        "-1"
      ]
    ],
    "trap": "Treat every bit position as a positive weight in a signed value.",
    "why": "With eight-bit two's complement, subtract 256 if the top bit is set.",
    "priority": "P0"
  },
  {
    "id": "m1-representation-03.text",
    "child": "representation-03.text",
    "topic": "representation-03",
    "title": "Preserve a label",
    "prompt": "Given product_code (a string, possibly with leading zeros) and quantity_text (valid integer text), print the code unchanged and then quantity as an integer on separate lines.",
    "solution": "print(product_code)\nprint(int(quantity_text))",
    "tests": [
      [
        {
          "product_code": "003",
          "quantity_text": "05"
        },
        "003\n5"
      ],
      [
        {
          "product_code": "000",
          "quantity_text": "0"
        },
        "000\n0"
      ],
      [
        {
          "product_code": "é12",
          "quantity_text": "-2"
        },
        "é12\n-2"
      ]
    ],
    "trap": "Convert the identifier to int to save space.",
    "why": "Identifiers preserve text; quantities need numeric semantics.",
    "priority": "P0"
  },
  {
    "id": "m1-representation-03.precision",
    "child": "representation-03.precision",
    "topic": "representation-03",
    "title": "Exact decimal total",
    "prompt": "Given two nonnegative decimal strings a and b, add them using Decimal constructed from text and print the result rounded to two decimal places using ROUND_HALF_UP.",
    "solution": "from decimal import Decimal, ROUND_HALF_UP\nprint((Decimal(a)+Decimal(b)).quantize(Decimal('0.01'), rounding=ROUND_HALF_UP))",
    "tests": [
      [
        {
          "a": "0.1",
          "b": "0.2"
        },
        "0.30"
      ],
      [
        {
          "a": "2.345",
          "b": "0"
        },
        "2.35"
      ],
      [
        {
          "a": "1.005",
          "b": "1.000"
        },
        "2.01"
      ]
    ],
    "trap": "First convert the decimal strings to floats.",
    "why": "Create Decimal from strings; apply the stated tie rule explicitly.",
    "priority": "P1"
  },
  {
    "id": "m1-variables-04.bind",
    "child": "variables-04.bind",
    "topic": "variables-04",
    "title": "Keep the initial reading",
    "prompt": "Bind initial to reading. Add delta to reading using reassignment, then print the initial and updated values separated by a space. Explain why the old integer stays unchanged.",
    "solution": "initial = reading\nreading = reading + delta\nprint(initial, reading)",
    "tests": [
      [
        {
          "reading": 5,
          "delta": 2
        },
        "5 7"
      ],
      [
        {
          "reading": 0,
          "delta": 0
        },
        "0 0"
      ],
      [
        {
          "reading": 7,
          "delta": -3
        },
        "7 4"
      ]
    ],
    "trap": "After updating reading, assign initial = reading.",
    "why": "Bind the old value before rebinding reading.",
    "priority": "P0"
  },
  {
    "id": "m1-variables-04.state",
    "child": "variables-04.state",
    "topic": "variables-04",
    "title": "Rotate station labels",
    "prompt": "Given left and right strings, exchange their bindings with simultaneous assignment and print left and right separated by a space.",
    "solution": "left, right = right, left\nprint(left, right)",
    "tests": [
      [
        {
          "left": "A",
          "right": "B"
        },
        "B A"
      ],
      [
        {
          "left": "X",
          "right": "X"
        },
        "X X"
      ],
      [
        {
          "left": "East",
          "right": "West"
        },
        "West East"
      ]
    ],
    "trap": "Use left = right; right = left.",
    "why": "Evaluate both right-hand values before rebinding either target.",
    "priority": "P0"
  },
  {
    "id": "m1-operators-05.arithmetic",
    "child": "operators-05.arithmetic",
    "topic": "operators-05",
    "title": "Pack remaining items",
    "prompt": "Given stock, shipped and capacity (>0), print remaining stock, full boxes and leftover items separated by spaces. All counts are nonnegative and shipped <= stock.",
    "solution": "remaining = stock - shipped\nprint(remaining, remaining // capacity, remaining % capacity)",
    "tests": [
      [
        {
          "stock": 21,
          "shipped": 4,
          "capacity": 5
        },
        "17 3 2"
      ],
      [
        {
          "stock": 10,
          "shipped": 10,
          "capacity": 4
        },
        "0 0 0"
      ],
      [
        {
          "stock": 12,
          "shipped": 0,
          "capacity": 3
        },
        "12 4 0"
      ]
    ],
    "trap": "Use / for the number of full boxes.",
    "why": "Floor division counts complete groups; modulo gives the remainder.",
    "priority": "P0"
  },
  {
    "id": "m1-operators-05.format",
    "child": "operators-05.format",
    "topic": "operators-05",
    "title": "Format a diagnostic line",
    "prompt": "Given station (text) and count (int), use an f-string to print 'Station <station>: <count> records'.",
    "solution": "print(f'Station {station}: {count} records')",
    "tests": [
      [
        {
          "station": "A",
          "count": 5
        },
        "Station A: 5 records"
      ],
      [
        {
          "station": "B",
          "count": 0
        },
        "Station B: 0 records"
      ],
      [
        {
          "station": "North",
          "count": 12
        },
        "Station North: 12 records"
      ]
    ],
    "trap": "Concatenate the int directly to a str.",
    "why": "Format the value into text instead of changing the numeric value.",
    "priority": "P0"
  },
  {
    "id": "m1-operators-05.math",
    "child": "operators-05.math",
    "topic": "operators-05",
    "title": "Number of shuttle trips",
    "prompt": "Given passengers >= 0 and seats > 0, print the minimum number of trips. A partially full trip counts as one.",
    "solution": "print((passengers + seats - 1) // seats)",
    "tests": [
      [
        {
          "passengers": 13,
          "seats": 5
        },
        "3"
      ],
      [
        {
          "passengers": 0,
          "seats": 4
        },
        "0"
      ],
      [
        {
          "passengers": 10,
          "seats": 5
        },
        "2"
      ]
    ],
    "trap": "Use passengers // seats for every case.",
    "why": "A nonzero remainder requires one more trip; exact multiples do not.",
    "priority": "P0"
  },
  {
    "id": "m1-boolean-06.compare",
    "child": "boolean-06.compare",
    "topic": "boolean-06",
    "title": "Accept a bounded reading",
    "prompt": "Print True when low <= reading <= high, otherwise False. Assume low <= high.",
    "solution": "print(low <= reading <= high)",
    "tests": [
      [
        {
          "low": 2,
          "reading": 2,
          "high": 5
        },
        "True"
      ],
      [
        {
          "low": 2,
          "reading": 6,
          "high": 5
        },
        "False"
      ],
      [
        {
          "low": 4,
          "reading": 4,
          "high": 4
        },
        "True"
      ]
    ],
    "trap": "Use a strict comparison at both endpoints.",
    "why": "The specified interval includes both endpoints.",
    "priority": "P0"
  },
  {
    "id": "m1-boolean-06.logic",
    "child": "boolean-06.logic",
    "topic": "boolean-06",
    "title": "Safe ratio eligibility",
    "prompt": "Print True only if denominator is nonzero and numerator / denominator is at least 2. Use short circuiting to avoid dividing by zero.",
    "solution": "print(denominator != 0 and numerator / denominator >= 2)",
    "tests": [
      [
        {
          "numerator": 8,
          "denominator": 4
        },
        "True"
      ],
      [
        {
          "numerator": 8,
          "denominator": 0
        },
        "False"
      ],
      [
        {
          "numerator": 3,
          "denominator": 2
        },
        "False"
      ]
    ],
    "trap": "Evaluate numerator / denominator before checking denominator.",
    "why": "and skips its right operand when the left operand is false.",
    "priority": "P0"
  },
  {
    "id": "m1-conditions-07.branch",
    "child": "conditions-07.branch",
    "topic": "conditions-07",
    "title": "Classify a signal",
    "prompt": "Print 'invalid' if reading is negative, 'low' if it is 0 through 9, and 'normal' otherwise. Use mutually exclusive branches.",
    "solution": "if reading < 0:\n    print('invalid')\nelif reading < 10:\n    print('low')\nelse:\n    print('normal')",
    "tests": [
      [
        {
          "reading": -1
        },
        "invalid"
      ],
      [
        {
          "reading": 0
        },
        "low"
      ],
      [
        {
          "reading": 10
        },
        "normal"
      ]
    ],
    "trap": "Use separate if statements that can print multiple labels.",
    "why": "An if/elif/else chain selects at most one block.",
    "priority": "P0"
  },
  {
    "id": "m1-collections-09.sequence",
    "child": "collections-09.sequence",
    "topic": "collections-09",
    "title": "Select alternating labels",
    "prompt": "Given a list of labels, print a list of entries at indices 0, 2, 4, ... in reverse order. Handle empty input.",
    "solution": "print(labels[::2][::-1])",
    "tests": [
      [
        {
          "labels": [
            "A",
            "B",
            "C",
            "D",
            "E"
          ]
        },
        "['E', 'C', 'A']"
      ],
      [
        {
          "labels": []
        },
        "[]"
      ],
      [
        {
          "labels": [
            "A",
            "B",
            "C",
            "D"
          ]
        },
        "['C', 'A']"
      ]
    ],
    "trap": "Reverse first and then take every second item.",
    "why": "For even-length input the order of these operations matters.",
    "priority": "P0"
  },
  {
    "id": "m1-loops-08.for",
    "child": "loops-08.for",
    "topic": "loops-08",
    "title": "Aggregate qualified measurements",
    "prompt": "Given readings and minimum, print the count and sum of values >= minimum. Include duplicates and handle an empty list. Use a loop.",
    "solution": "count = total = 0\nfor value in readings:\n    if value >= minimum:\n        count += 1\n        total += value\nprint(count, total)",
    "tests": [
      [
        {
          "readings": [
            2,
            5,
            5,
            7
          ],
          "minimum": 5
        },
        "3 17"
      ],
      [
        {
          "readings": [],
          "minimum": 1
        },
        "0 0"
      ],
      [
        {
          "readings": [
            -2,
            0,
            2
          ],
          "minimum": 0
        },
        "2 2"
      ]
    ],
    "trap": "Reset count and total inside the loop.",
    "why": "Initialize accumulators once, then update only on matches.",
    "priority": "P0"
  },
  {
    "id": "m1-loops-08.while",
    "child": "loops-08.while",
    "topic": "loops-08",
    "title": "Countdown with a stop",
    "prompt": "Given nonnegative stock and positive batch, repeatedly consume up to batch units until none remain. Print the number of iterations and final stock. Use a while loop.",
    "solution": "steps = 0\nwhile stock > 0:\n    stock = max(0, stock - batch)\n    steps += 1\nprint(steps, stock)",
    "tests": [
      [
        {
          "stock": 7,
          "batch": 3
        },
        "3 0"
      ],
      [
        {
          "stock": 0,
          "batch": 3
        },
        "0 0"
      ],
      [
        {
          "stock": 6,
          "batch": 3
        },
        "2 0"
      ]
    ],
    "trap": "Never update stock inside the loop.",
    "why": "A positive batch makes progress toward the terminating condition.",
    "priority": "P0"
  },
  {
    "id": "m1-collections-09.list",
    "child": "collections-09.list",
    "topic": "collections-09",
    "title": "Transform sensor readings",
    "prompt": "Print a new list containing twice each nonnegative reading, preserving order. Then print the original list unchanged.",
    "solution": "result = [x * 2 for x in readings if x >= 0]\nprint(result)\nprint(readings)",
    "tests": [
      [
        {
          "readings": [
            -2,
            0,
            3
          ]
        },
        "[0, 6]\n[-2, 0, 3]"
      ],
      [
        {
          "readings": []
        },
        "[]\n[]"
      ],
      [
        {
          "readings": [
            -1,
            -3
          ]
        },
        "[]\n[-1, -3]"
      ]
    ],
    "trap": "Delete elements from the list while iterating it.",
    "why": "Filter and transform into a fresh list.",
    "priority": "P0"
  },
  {
    "id": "m1-collections-09.tuple",
    "child": "collections-09.tuple",
    "topic": "collections-09",
    "title": "Fixed coordinate record",
    "prompt": "Given point as a two-item list, convert it to a tuple, unpack the two coordinates, and print the tuple then the sum. Do not modify point.",
    "solution": "record = tuple(point)\nx, y = record\nprint(record)\nprint(x + y)",
    "tests": [
      [
        {
          "point": [
            3,
            4
          ]
        },
        "(3, 4)\n7"
      ],
      [
        {
          "point": [
            0,
            0
          ]
        },
        "(0, 0)\n0"
      ],
      [
        {
          "point": [
            -2,
            4
          ]
        },
        "(-2, 4)\n2"
      ]
    ],
    "trap": "Try to assign to record[0].",
    "why": "Tuple slots cannot be reassigned; unpacking binds separate names.",
    "priority": "P0"
  },
  {
    "id": "m1-collections-09.map",
    "child": "collections-09.map",
    "topic": "collections-09",
    "title": "Frequency report",
    "prompt": "Given a list of labels, build a dictionary of counts. Print the count of the requested label (0 if absent), then the number of distinct labels.",
    "solution": "counts = {}\nfor label in labels:\n    counts[label] = counts.get(label, 0) + 1\nprint(counts.get(query, 0), len(counts))",
    "tests": [
      [
        {
          "labels": [
            "A",
            "B",
            "A"
          ],
          "query": "A"
        },
        "2 2"
      ],
      [
        {
          "labels": [],
          "query": "X"
        },
        "0 0"
      ],
      [
        {
          "labels": [
            "A"
          ],
          "query": "B"
        },
        "0 1"
      ]
    ],
    "trap": "Read counts[label] before any entry exists.",
    "why": "Use get with a default when building counts.",
    "priority": "P0"
  },
  {
    "id": "m1-collections-09.text",
    "child": "collections-09.text",
    "topic": "collections-09",
    "title": "Normalize a record",
    "prompt": "Given comma-separated text, strip whitespace from each part and join the parts with '|'. Preserve empty parts. Print the normalized record.",
    "solution": "parts = [part.strip() for part in text.split(',')]\nprint('|'.join(parts))",
    "tests": [
      [
        {
          "text": " A, B , C "
        },
        "A|B|C"
      ],
      [
        {
          "text": " A,, B "
        },
        "A||B"
      ],
      [
        {
          "text": " X "
        },
        "X"
      ]
    ],
    "trap": "Only strip the entire string before joining.",
    "why": "Whitespace inside each field needs its own strip.",
    "priority": "P0"
  },
  {
    "id": "m1-references-10.identity",
    "child": "references-10.identity",
    "topic": "references-10",
    "title": "Separate an editable list",
    "prompt": "Given items, assign alias = items and make copy_items as a shallow copy. Print equality and identity for alias vs items, then copy_items vs items.",
    "solution": "alias = items\ncopy_items = items.copy()\nprint(alias == items, alias is items)\nprint(copy_items == items, copy_items is items)",
    "tests": [
      [
        {
          "items": [
            1,
            2
          ]
        },
        "True True\nTrue False"
      ],
      [
        {
          "items": []
        },
        "True True\nTrue False"
      ],
      [
        {
          "items": [
            [
              1
            ]
          ]
        },
        "True True\nTrue False"
      ]
    ],
    "trap": "Use == to decide if two names reference the same object.",
    "why": "Equal contents do not imply identical objects.",
    "priority": "P0"
  },
  {
    "id": "m1-references-10.copy",
    "child": "references-10.copy",
    "topic": "references-10",
    "title": "Preserve a nested schedule",
    "prompt": "Given rows (nonempty list of lists) and extra, create a deep copy, append extra to its first inner list, then print original and copy on separate lines.",
    "solution": "from copy import deepcopy\nwork = deepcopy(rows)\nwork[0].append(extra)\nprint(rows)\nprint(work)",
    "tests": [
      [
        {
          "rows": [
            [
              1
            ],
            [
              2
            ]
          ],
          "extra": 3
        },
        "[[1], [2]]\n[[1, 3], [2]]"
      ],
      [
        {
          "rows": [
            []
          ],
          "extra": 5
        },
        "[[]]\n[[5]]"
      ],
      [
        {
          "rows": [
            [
              0,
              0
            ]
          ],
          "extra": 0
        },
        "[[0, 0]]\n[[0, 0, 0]]"
      ]
    ],
    "trap": "Use rows.copy() and mutate work[0].",
    "why": "A shallow copy shares the inner list; use a recursive copy for this nested fixture.",
    "priority": "P0"
  },
  {
    "id": "m1-functions-11.call",
    "child": "functions-11.call",
    "topic": "functions-11",
    "title": "A reusable distance rule",
    "prompt": "Define convert(meters) that returns centimeters. Call it with a and b, add the returned values, and print the combined result. Do not print inside convert.",
    "solution": "def convert(meters):\n    return meters * 100\nprint(convert(a) + convert(b))",
    "tests": [
      [
        {
          "a": 3,
          "b": 2
        },
        "500"
      ],
      [
        {
          "a": 0,
          "b": 0
        },
        "0"
      ],
      [
        {
          "a": 1,
          "b": 9
        },
        "1000"
      ]
    ],
    "trap": "Print meters * 100 inside convert instead of returning it.",
    "why": "The caller needs returned values; print alone returns None.",
    "priority": "P0"
  },
  {
    "id": "m1-functions-11.bind",
    "child": "functions-11.bind",
    "topic": "functions-11",
    "title": "A configurable charge",
    "prompt": "Define charge(rate, /, *, units, fee=2) that returns rate * units + fee. Call it using the supplied rate and units, overriding fee with extra. Print the result.",
    "solution": "def charge(rate, /, *, units, fee=2):\n    return rate * units + fee\nprint(charge(rate, units=units, fee=extra))",
    "tests": [
      [
        {
          "rate": 3,
          "units": 4,
          "extra": 1
        },
        "13"
      ],
      [
        {
          "rate": 0,
          "units": 5,
          "extra": 2
        },
        "2"
      ],
      [
        {
          "rate": 4,
          "units": 0,
          "extra": 0
        },
        "0"
      ]
    ],
    "trap": "Call charge(rate, units, extra) positionally.",
    "why": "Parameters after the bare star require keyword arguments.",
    "priority": "P0"
  },
  {
    "id": "m1-functions-11.scope",
    "child": "functions-11.scope",
    "topic": "functions-11",
    "title": "Independent counters",
    "prompt": "Define make_counter(start) returning a nested function that increments an enclosing count using nonlocal and returns it. Create two counters from a and b; print first A call, first B call, second A call.",
    "solution": "def make_counter(start):\n    count = start\n    def tick():\n        nonlocal count\n        count += 1\n        return count\n    return tick\nx, y = make_counter(a), make_counter(b)\nprint(x(), y(), x())",
    "tests": [
      [
        {
          "a": 0,
          "b": 5
        },
        "1 6 2"
      ],
      [
        {
          "a": 2,
          "b": 2
        },
        "3 3 4"
      ],
      [
        {
          "a": -1,
          "b": 0
        },
        "0 1 1"
      ]
    ],
    "trap": "Assign count inside tick without nonlocal.",
    "why": "The assignment must target the enclosing binding, not an uninitialized local.",
    "priority": "P0"
  },
  {
    "id": "m1-functions-11.contract",
    "child": "functions-11.contract",
    "topic": "functions-11",
    "title": "Pure adjustment function",
    "prompt": "Define adjust(values, delta) with a docstring and type hints. Return a fresh list with delta added to each value, preserving input. Print the result then original.",
    "solution": "def adjust(values: list, delta: int) -> list:\n    '''Return adjusted values without mutation.'''\n    return [x + delta for x in values]\nprint(adjust(values, delta))\nprint(values)",
    "tests": [
      [
        {
          "values": [
            1,
            2
          ],
          "delta": 3
        },
        "[4, 5]\n[1, 2]"
      ],
      [
        {
          "values": [],
          "delta": 4
        },
        "[]\n[]"
      ],
      [
        {
          "values": [
            0
          ],
          "delta": -1
        },
        "[-1]\n[0]"
      ]
    ],
    "trap": "Modify the caller's list in place.",
    "why": "The contract says no mutation; type annotations alone cannot enforce it.",
    "priority": "P0"
  },
  {
    "id": "m1-functions-11.higher",
    "child": "functions-11.higher",
    "topic": "functions-11",
    "title": "Order records by a field",
    "prompt": "Given records as [name, value] pairs, print a new list sorted by value ascending using a key function. Preserve original order among equal values.",
    "solution": "print(sorted(records, key=lambda row: row[1]))",
    "tests": [
      [
        {
          "records": [
            [
              "B",
              4
            ],
            [
              "A",
              2
            ]
          ]
        },
        "[['A', 2], ['B', 4]]"
      ],
      [
        {
          "records": [
            [
              "X",
              1
            ],
            [
              "Y",
              1
            ]
          ]
        },
        "[['X', 1], ['Y', 1]]"
      ],
      [
        {
          "records": []
        },
        "[]"
      ]
    ],
    "trap": "Sort the full pairs without a key.",
    "why": "The requested ordering is numeric field 1; stable sorting preserves ties.",
    "priority": "P1"
  },
  {
    "id": "m1-functions-11.wrap",
    "child": "functions-11.wrap",
    "topic": "functions-11",
    "title": "A result-preserving wrapper",
    "prompt": "Define a decorator with functools.wraps that prints 'start', calls a one-argument function and returns its result. Decorate double(x), print its result for value, then its __name__.",
    "solution": "from functools import wraps\ndef log(fn):\n    @wraps(fn)\n    def wrapped(x):\n        print('start')\n        return fn(x)\n    return wrapped\n@log\ndef double(x):\n    return x * 2\nprint(double(value))\nprint(double.__name__)",
    "tests": [
      [
        {
          "value": 3
        },
        "start\n6\ndouble"
      ],
      [
        {
          "value": 0
        },
        "start\n0\ndouble"
      ],
      [
        {
          "value": -2
        },
        "start\n-4\ndouble"
      ]
    ],
    "trap": "Call fn(x) without returning its result.",
    "why": "The wrapper must explicitly return the result; wraps preserves metadata.",
    "priority": "P1"
  },
  {
    "id": "m1-exceptions-12.trace",
    "child": "exceptions-12.trace",
    "topic": "exceptions-12",
    "title": "Classify failed lookups",
    "prompt": "Given records (dictionary) and key, print int(records[key]) if successful, 'missing' for KeyError, or 'invalid' for ValueError. Explain which operation failed.",
    "solution": "try:\n    print(int(records[key]))\nexcept KeyError:\n    print('missing')\nexcept ValueError:\n    print('invalid')",
    "tests": [
      [
        {
          "records": {
            "A": "7"
          },
          "key": "A"
        },
        "7"
      ],
      [
        {
          "records": {},
          "key": "A"
        },
        "missing"
      ],
      [
        {
          "records": {
            "A": "bad"
          },
          "key": "A"
        },
        "invalid"
      ]
    ],
    "trap": "Treat missing and malformed values as the same zero.",
    "why": "The error type identifies the failed operation.",
    "priority": "P0"
  },
  {
    "id": "m1-exceptions-12.handle",
    "child": "exceptions-12.handle",
    "topic": "exceptions-12",
    "title": "Validate and report",
    "prompt": "Define parse(text) converting valid nonnegative integer text, raising ValueError for negative or invalid text. At the caller catch ValueError, print 'rejected' on failure, and always print 'done' using finally.",
    "solution": "def parse(text):\n    n = int(text)\n    if n < 0:\n        raise ValueError('negative')\n    return n\ntry:\n    print(parse(text))\nexcept ValueError:\n    print('rejected')\nfinally:\n    print('done')",
    "tests": [
      [
        {
          "text": "4"
        },
        "4\ndone"
      ],
      [
        {
          "text": "-1"
        },
        "rejected\ndone"
      ],
      [
        {
          "text": "bad"
        },
        "rejected\ndone"
      ]
    ],
    "trap": "Catch every exception or omit finally.",
    "why": "Handle the contract's expected ValueError and clean up on both paths.",
    "priority": "P0"
  },
  {
    "id": "m1-exceptions-12.test",
    "child": "exceptions-12.test",
    "topic": "exceptions-12",
    "title": "Test a boundary rule",
    "prompt": "Define eligible(n) meaning n >= minimum (minimum is supplied). For each input in cases, print the Boolean result. Include an assertion for the exact threshold.",
    "solution": "def eligible(n):\n    return n >= minimum\nassert eligible(minimum)\nfor n in cases:\n    print(eligible(n))",
    "tests": [
      [
        {
          "minimum": 5,
          "cases": [
            4,
            5,
            6
          ]
        },
        "False\nTrue\nTrue"
      ],
      [
        {
          "minimum": 0,
          "cases": [
            -1,
            0
          ]
        },
        "False\nTrue"
      ],
      [
        {
          "minimum": 3,
          "cases": [
            3
          ]
        },
        "True"
      ]
    ],
    "trap": "Use > instead of >= and test only large values.",
    "why": "Boundary tests distinguish the two predicates.",
    "priority": "P0"
  },
  {
    "id": "m1-modules-13.import",
    "child": "modules-13.import",
    "topic": "modules-13",
    "title": "Use a library function",
    "prompt": "Import ceil from math under an alias round_up. Given number, print round_up(number). Explain the difference between import binding and a module's namespace.",
    "solution": "from math import ceil as round_up\nprint(round_up(number))",
    "tests": [
      [
        {
          "number": -2.1
        },
        "-2"
      ],
      [
        {
          "number": 2
        },
        "2"
      ],
      [
        {
          "number": 2.1
        },
        "3"
      ]
    ],
    "trap": "Use int(number) as ceiling for all numbers.",
    "why": "int truncates toward zero; ceil rounds toward positive infinity.",
    "priority": "P0"
  },
  {
    "id": "m1-modules-13.files",
    "child": "modules-13.files",
    "topic": "modules-13",
    "title": "Temporary JSON record",
    "prompt": "Using tempfile.TemporaryDirectory, write the supplied dictionary record to a UTF-8 JSON file, read it back, and print its 'count' field. Use with or Path helpers, not real user files.",
    "solution": "import json, tempfile\nfrom pathlib import Path\nwith tempfile.TemporaryDirectory() as folder:\n    path = Path(folder) / 'record.json'\n    path.write_text(json.dumps(record), encoding='utf-8')\n    restored = json.loads(path.read_text(encoding='utf-8'))\n    print(restored['count'])",
    "tests": [
      [
        {
          "record": {
            "count": 4,
            "name": "é"
          }
        },
        "4"
      ],
      [
        {
          "record": {
            "count": 0
          }
        },
        "0"
      ],
      [
        {
          "record": {
            "count": -1,
            "name": "X"
          }
        },
        "-1"
      ]
    ],
    "trap": "Read the file as text and index it with 'count'.",
    "why": "Deserialize JSON into a dictionary before key lookup.",
    "priority": "P0"
  },
  {
    "id": "m1-modules-13.oop",
    "child": "modules-13.oop",
    "topic": "modules-13",
    "title": "Independent stock objects",
    "prompt": "Define a class Stock with __init__(self, initial) and add(self, amount) that updates its own count. Create objects from a and b, add delta to the first, print both counts.",
    "solution": "class Stock:\n    def __init__(self, initial):\n        self.count = initial\n    def add(self, amount):\n        self.count += amount\nx, y = Stock(a), Stock(b)\nx.add(delta)\nprint(x.count, y.count)",
    "tests": [
      [
        {
          "a": 3,
          "b": 4,
          "delta": 2
        },
        "5 4"
      ],
      [
        {
          "a": 0,
          "b": 0,
          "delta": 1
        },
        "1 0"
      ],
      [
        {
          "a": 8,
          "b": 2,
          "delta": -3
        },
        "5 2"
      ]
    ],
    "trap": "Store all instance state in a shared mutable class variable.",
    "why": "Each object's self.count is its own instance attribute.",
    "priority": "P0"
  },
  {
    "id": "m1-modules-13.iter",
    "child": "modules-13.iter",
    "topic": "modules-13",
    "title": "Stream transformed values",
    "prompt": "Define a generator positive_doubles(values) yielding twice each strictly positive value. Create it from readings, print list(generator) and then list(generator) again.",
    "solution": "def positive_doubles(values):\n    for x in values:\n        if x > 0:\n            yield x * 2\ng = positive_doubles(readings)\nprint(list(g))\nprint(list(g))",
    "tests": [
      [
        {
          "readings": [
            -1,
            2,
            3
          ]
        },
        "[4, 6]\n[]"
      ],
      [
        {
          "readings": []
        },
        "[]\n[]"
      ],
      [
        {
          "readings": [
            0,
            1
          ]
        },
        "[2]\n[]"
      ]
    ],
    "trap": "Assume the same generator starts over on the second list call.",
    "why": "A generator advances and is exhausted after consumption.",
    "priority": "P0"
  },
  {
    "id": "m1-modules-13.integration",
    "child": "modules-13.integration",
    "topic": "modules-13",
    "title": "Independent transit fare summarizer",
    "prompt": "Given synthetic rows 'station,rides,fare_cents', parse and validate each row; station must be nonempty after stripping, rides and fare must be nonnegative integers. Skip invalid rows. Decompose into parsing and aggregation functions. Print total cents, valid row count and rejected row count. Test empty, invalid and repeated rows. Explain assumptions, complexity and how to extend to a file.",
    "solution": "def parse(row):\n    station, rides, fare = row.split(',')\n    rides, fare = int(rides), int(fare)\n    if not station.strip() or rides < 0 or fare < 0:\n        raise ValueError('invalid row')\n    return rides * fare\n\ndef summarize(rows):\n    total = good = bad = 0\n    for row in rows:\n        try:\n            total += parse(row)\n            good += 1\n        except ValueError:\n            bad += 1\n    return total, good, bad\nprint(*summarize(rows))",
    "tests": [
      [
        {
          "rows": [
            "A,2,125",
            "bad",
            "B,1,50"
          ]
        },
        "300 2 1"
      ],
      [
        {
          "rows": []
        },
        "0 0 0"
      ],
      [
        {
          "rows": [
            "A,0,5",
            "A,2,5",
            "A,2,5",
            ",1,2",
            "B,-1,4",
            "C,1,x"
          ]
        },
        "20 3 3"
      ]
    ],
    "trap": "Treat invalid data as zero-cost valid rows.",
    "why": "Reject malformed rows separately; duplicates are distinct rides batches, not deduplicated.",
    "priority": "P0"
  },
  {
    "id": "m1-modules-13.objectprotocol",
    "child": "modules-13.objectprotocol",
    "topic": "modules-13",
    "title": "A length-aware container",
    "prompt": "Define a class Readings implementing __len__ and __iter__ for its stored readings. Instantiate with values, print len(instance) and list(instance).",
    "solution": "class Readings:\n    def __init__(self, values):\n        self.values = values.copy()\n    def __len__(self):\n        return len(self.values)\n    def __iter__(self):\n        return iter(self.values)\nr = Readings(values)\nprint(len(r), list(r))",
    "tests": [
      [
        {
          "values": [
            1,
            2
          ]
        },
        "2 [1, 2]"
      ],
      [
        {
          "values": []
        },
        "0 []"
      ],
      [
        {
          "values": [
            0
          ]
        },
        "1 [0]"
      ]
    ],
    "trap": "Return a list itself from __iter__ instead of an iterator.",
    "why": "The protocol expects an iterator; iter(list) produces one.",
    "priority": "P1"
  },
  {
    "id": "m1-modules-13.internals",
    "child": "modules-13.internals",
    "topic": "modules-13",
    "title": "Observe shallow memory size",
    "prompt": "Given values, create alias and an independent shallow copy. Print whether alias is values, copy is values, and sys.getsizeof(values) is positive. Do not assert a fixed byte count.",
    "solution": "import sys\nalias = values\nother = values.copy()\nprint(alias is values, other is values, sys.getsizeof(values) > 0)",
    "tests": [
      [
        {
          "values": [
            1,
            2
          ]
        },
        "True False True"
      ],
      [
        {
          "values": []
        },
        "True False True"
      ],
      [
        {
          "values": [
            [
              1
            ]
          ]
        },
        "True False True"
      ]
    ],
    "trap": "Interpret getsizeof as all memory reachable through a nested list.",
    "why": "Object size is shallow and implementation-dependent.",
    "priority": "P1"
  }
];
export const M2_TRANSFER_TASKS=[
  {
    "id": "m2-growth-14.growth",
    "child": "growth-14.growth",
    "topic": "growth-14",
    "title": "Count ordered pairs of different indices",
    "prompt": "Given n >= 0, print the number of ordered pairs (i,j) with 0 <= i,j < n and i != j. Derive the count without enumerating the pairs.",
    "solution": "print(n * (n-1))",
    "tests": [
      [
        {
          "n": 5
        },
        "20"
      ],
      [
        {
          "n": 0
        },
        "0"
      ],
      [
        {
          "n": 1
        },
        "0"
      ]
    ],
    "trap": "Use n*n and include self-pairs.",
    "why": "Each of n first choices has n-1 different partners; the count grows quadratically.",
    "priority": "P0"
  },
  {
    "id": "m2-growth-14.bounds",
    "child": "growth-14.bounds",
    "topic": "growth-14",
    "title": "Count comparisons to first match",
    "prompt": "Given items and target, scan until first match. Print the exact number of comparisons (0 for empty). Explain best and worst cases.",
    "solution": "count = 0\nfor x in items:\n    count += 1\n    if x == target:\n        break\nprint(count)",
    "tests": [
      [
        {
          "items": [
            4,
            1,
            5
          ],
          "target": 4
        },
        "1"
      ],
      [
        {
          "items": [],
          "target": 3
        },
        "0"
      ],
      [
        {
          "items": [
            3,
            2,
            1
          ],
          "target": 9
        },
        "3"
      ]
    ],
    "trap": "Always report len(items).",
    "why": "Early exit means the number of actual comparisons depends on the input.",
    "priority": "P0"
  },
  {
    "id": "m2-growth-14.amortized",
    "child": "growth-14.amortized",
    "topic": "growth-14",
    "title": "Track doubling copies",
    "prompt": "Starting with capacity 2 and size 0, append n items. Whenever full, double capacity and count every previous item copied. Print final capacity and total copies.",
    "solution": "capacity, copies = 2, 0\nfor size in range(n):\n    if size == capacity:\n        copies += size\n        capacity *= 2\nprint(capacity, copies)",
    "tests": [
      [
        {
          "n": 5
        },
        "8 6"
      ],
      [
        {
          "n": 0
        },
        "2 0"
      ],
      [
        {
          "n": 3
        },
        "4 2"
      ]
    ],
    "trap": "Copy the entire allocated capacity on every append.",
    "why": "Only a full array triggers a resize; cumulative copy counts form a geometric series.",
    "priority": "P0"
  },
  {
    "id": "m2-arrays-15.scan",
    "child": "arrays-15.scan",
    "topic": "arrays-15",
    "title": "Last matching position",
    "prompt": "Return by printing the last index where target occurs or -1 if absent. Use an explicit loop and handle empty input.",
    "solution": "result = -1\nfor i, x in enumerate(items):\n    if x == target:\n        result = i\nprint(result)",
    "tests": [
      [
        {
          "items": [
            2,
            1,
            2
          ],
          "target": 2
        },
        "2"
      ],
      [
        {
          "items": [],
          "target": 2
        },
        "-1"
      ],
      [
        {
          "items": [
            1,
            2
          ],
          "target": 4
        },
        "-1"
      ]
    ],
    "trap": "Stop at the first matching item.",
    "why": "The last-match contract requires keeping later matches.",
    "priority": "P0"
  },
  {
    "id": "m2-arrays-15.shift",
    "child": "arrays-15.shift",
    "topic": "arrays-15",
    "title": "Delete one indexed item",
    "prompt": "Given a nonempty list and valid index, simulate array deletion by shifting later values left and popping the last slot. Print the resulting list.",
    "solution": "for i in range(index, len(items)-1):\n    items[i] = items[i+1]\nitems.pop()\nprint(items)",
    "tests": [
      [
        {
          "items": [
            1,
            2,
            3,
            4
          ],
          "index": 1
        },
        "[1, 3, 4]"
      ],
      [
        {
          "items": [
            9
          ],
          "index": 0
        },
        "[]"
      ],
      [
        {
          "items": [
            2,
            4,
            6
          ],
          "index": 0
        },
        "[4, 6]"
      ]
    ],
    "trap": "Shift right after deleting a slot.",
    "why": "Deletion leaves a gap; later slots move left.",
    "priority": "P0"
  },
  {
    "id": "m2-arrays-15.substring",
    "child": "arrays-15.substring",
    "topic": "arrays-15",
    "title": "Count overlapping matches",
    "prompt": "Given text and a nonempty pattern, count every starting index where the contiguous pattern matches, including overlaps. Print the count.",
    "solution": "count = 0\nfor i in range(len(text)-len(pattern)+1):\n    if text[i:i+len(pattern)] == pattern:\n        count += 1\nprint(count)",
    "tests": [
      [
        {
          "text": "AAAA",
          "pattern": "AA"
        },
        "3"
      ],
      [
        {
          "text": "A",
          "pattern": "AA"
        },
        "0"
      ],
      [
        {
          "text": "ABABA",
          "pattern": "ABA"
        },
        "2"
      ]
    ],
    "trap": "Advance by the full pattern length after every match.",
    "why": "Overlapping matches can start one position apart.",
    "priority": "P0"
  },
  {
    "id": "m2-hashing-16.bucket",
    "child": "hashing-16.bucket",
    "topic": "hashing-16",
    "title": "Build toy hash chains",
    "prompt": "Given nonnegative integer keys and capacity > 0, use key % capacity to place distinct keys into chains. Preserve insertion order within chains and print all buckets.",
    "solution": "buckets = [[] for _ in range(capacity)]\nfor k in keys:\n    bucket = buckets[k % capacity]\n    if k not in bucket:\n        bucket.append(k)\nprint(buckets)",
    "tests": [
      [
        {
          "keys": [
            1,
            5,
            1,
            2
          ],
          "capacity": 4
        },
        "[[], [1, 5], [2], []]"
      ],
      [
        {
          "keys": [],
          "capacity": 2
        },
        "[[], []]"
      ],
      [
        {
          "keys": [
            2,
            4
          ],
          "capacity": 2
        },
        "[[2, 4], []]"
      ]
    ],
    "trap": "Replace a bucket whenever a collision occurs.",
    "why": "A collision does not establish key equality; retain distinct colliding keys.",
    "priority": "P0"
  },
  {
    "id": "m2-hashing-16.rehash",
    "child": "hashing-16.rehash",
    "topic": "hashing-16",
    "title": "Rebuild under a new capacity",
    "prompt": "Given distinct nonnegative keys and new_capacity > 0, print chains under key mod new_capacity. Explain why old bucket indices cannot be reused.",
    "solution": "buckets = [[] for _ in range(new_capacity)]\nfor k in keys:\n    buckets[k % new_capacity].append(k)\nprint(buckets)",
    "tests": [
      [
        {
          "keys": [
            2,
            6
          ],
          "new_capacity": 4
        },
        "[[], [], [2, 6], []]"
      ],
      [
        {
          "keys": [
            2,
            6
          ],
          "new_capacity": 3
        },
        "[[6], [], [2]]"
      ],
      [
        {
          "keys": [],
          "new_capacity": 1
        },
        "[[]]"
      ]
    ],
    "trap": "Use the previous capacity after resizing.",
    "why": "The bucket mapping depends on the current capacity.",
    "priority": "P0"
  },
  {
    "id": "m2-hashing-16.frequency",
    "child": "hashing-16.frequency",
    "topic": "hashing-16",
    "title": "First uniquely occurring label",
    "prompt": "Print the first label whose total frequency is one, or 'none'. Use a frequency map and preserve original sequence order.",
    "solution": "counts = {}\nfor x in labels:\n    counts[x] = counts.get(x, 0) + 1\nresult = 'none'\nfor x in labels:\n    if counts[x] == 1:\n        result = x\n        break\nprint(result)",
    "tests": [
      [
        {
          "labels": [
            "A",
            "B",
            "A",
            "C"
          ]
        },
        "B"
      ],
      [
        {
          "labels": []
        },
        "none"
      ],
      [
        {
          "labels": [
            "A",
            "B",
            "B",
            "A"
          ]
        },
        "none"
      ]
    ],
    "trap": "A set alone identifies which labels occur exactly once.",
    "why": "Sets discard multiplicity; count first, then scan in original order.",
    "priority": "P0"
  },
  {
    "id": "m2-stack-17.stack",
    "child": "stack-17.stack",
    "topic": "stack-17",
    "title": "Undo named edits",
    "prompt": "Process operations: nonempty strings other than 'UNDO' are edits; 'UNDO' removes the latest retained edit if any. Print the remaining stack.",
    "solution": "stack = []\nfor op in operations:\n    if op == 'UNDO':\n        if stack: stack.pop()\n    else:\n        stack.append(op)\nprint(stack)",
    "tests": [
      [
        {
          "operations": [
            "A",
            "B",
            "UNDO",
            "C"
          ]
        },
        "['A', 'C']"
      ],
      [
        {
          "operations": [
            "UNDO"
          ]
        },
        "[]"
      ],
      [
        {
          "operations": [
            "A",
            "UNDO",
            "UNDO"
          ]
        },
        "[]"
      ]
    ],
    "trap": "Remove from index zero on UNDO.",
    "why": "Undo is LIFO; protect empty pops.",
    "priority": "P0"
  },
  {
    "id": "m2-stack-17.queue",
    "child": "stack-17.queue",
    "topic": "stack-17",
    "title": "Serve queued requests",
    "prompt": "Given arrivals and a nonnegative service limit, print served requests in FIFO order and the remaining queue. Use deque.",
    "solution": "from collections import deque\nq = deque(arrivals)\nserved = []\nfor _ in range(limit):\n    if not q: break\n    served.append(q.popleft())\nprint(served)\nprint(list(q))",
    "tests": [
      [
        {
          "arrivals": [
            "A",
            "B",
            "C"
          ],
          "limit": 2
        },
        "['A', 'B']\n['C']"
      ],
      [
        {
          "arrivals": [],
          "limit": 2
        },
        "[]\n[]"
      ],
      [
        {
          "arrivals": [
            "A"
          ],
          "limit": 3
        },
        "['A']\n[]"
      ]
    ],
    "trap": "Use pop from the right to serve arrivals.",
    "why": "FIFO removes the earliest outstanding request.",
    "priority": "P0"
  },
  {
    "id": "m2-stack-17.brackets",
    "child": "stack-17.brackets",
    "topic": "stack-17",
    "title": "Balanced three bracket types",
    "prompt": "Given text consisting only of ()[]{} delimiters, print whether it is correctly nested. Empty text is valid.",
    "solution": "stack = []\npairs = {')':'(', ']':'[', '}':'{'}\nok = True\nfor ch in text:\n    if ch in '([{':\n        stack.append(ch)\n    elif not stack or stack.pop() != pairs[ch]:\n        ok = False\n        break\nprint(ok and not stack)",
    "tests": [
      [
        {
          "text": "{[()]}"
        },
        "True"
      ],
      [
        {
          "text": ""
        },
        "True"
      ],
      [
        {
          "text": "([)]"
        },
        "False"
      ]
    ],
    "trap": "Compare only the total counts of open and close delimiters.",
    "why": "A closing delimiter must match the most recent unmatched opening.",
    "priority": "P0"
  },
  {
    "id": "m2-linked-18.linked-insert",
    "child": "linked-18.linked-insert",
    "topic": "linked-18",
    "title": "Insert into a reference chain",
    "prompt": "Given links as a mapping from string node IDs to next ID or None, head, predecessor and a fresh new ID, insert new after predecessor. Print the reachable IDs from head. The input chain is acyclic.",
    "solution": "links[new] = links[predecessor]\nlinks[predecessor] = new\nout = []\ncur = head\nwhile cur is not None:\n    out.append(cur)\n    cur = links[cur]\nprint(out)",
    "tests": [
      [
        {
          "links": {
            "A": "B",
            "B": null
          },
          "head": "A",
          "predecessor": "A",
          "new": "X"
        },
        "['A', 'X', 'B']"
      ],
      [
        {
          "links": {
            "A": null
          },
          "head": "A",
          "predecessor": "A",
          "new": "X"
        },
        "['A', 'X']"
      ],
      [
        {
          "links": {
            "A": "B",
            "B": "C",
            "C": null
          },
          "head": "A",
          "predecessor": "B",
          "new": "X"
        },
        "['A', 'B', 'X', 'C']"
      ]
    ],
    "trap": "Set predecessor.next before remembering its old successor.",
    "why": "Save the old successor first or lose the remaining chain.",
    "priority": "P0"
  },
  {
    "id": "m2-linked-18.linked-delete",
    "child": "linked-18.linked-delete",
    "topic": "linked-18",
    "title": "Remove a head or following node",
    "prompt": "Given a nonempty acyclic next-ID mapping, head, and target known to occur, unlink target and print the remaining reachable sequence.",
    "solution": "if head == target:\n    head = links[head]\nelse:\n    cur = head\n    while links[cur] != target:\n        cur = links[cur]\n    links[cur] = links[target]\nout = []\ncur = head\nwhile cur is not None:\n    out.append(cur)\n    cur = links[cur]\nprint(out)",
    "tests": [
      [
        {
          "links": {
            "A": "B",
            "B": "C",
            "C": null
          },
          "head": "A",
          "target": "B"
        },
        "['A', 'C']"
      ],
      [
        {
          "links": {
            "A": null
          },
          "head": "A",
          "target": "A"
        },
        "[]"
      ],
      [
        {
          "links": {
            "A": "B",
            "B": null
          },
          "head": "A",
          "target": "B"
        },
        "['A']"
      ]
    ],
    "trap": "Delete only the target's dictionary entry.",
    "why": "Reconnect its predecessor, or update head if target is first.",
    "priority": "P0"
  },
  {
    "id": "m2-linked-18.cycle",
    "child": "linked-18.cycle",
    "topic": "linked-18",
    "title": "Find a repeated node identity",
    "prompt": "Given a finite next-ID mapping, head can be None. Print whether a cycle exists using slow/fast references. Do not compare stored payload values.",
    "solution": "slow = fast = head\ncycle = False\nwhile fast is not None and links[fast] is not None:\n    slow = links[slow]\n    fast = links[links[fast]]\n    if slow == fast:\n        cycle = True\n        break\nprint(cycle)",
    "tests": [
      [
        {
          "links": {
            "A": "B",
            "B": "C",
            "C": "B"
          },
          "head": "A"
        },
        "True"
      ],
      [
        {
          "links": {},
          "head": null
        },
        "False"
      ],
      [
        {
          "links": {
            "A": null
          },
          "head": "A"
        },
        "False"
      ]
    ],
    "trap": "Move both pointers by the same number of edges.",
    "why": "Different speeds force a meeting inside a cycle; guard against reaching None.",
    "priority": "P0"
  },
  {
    "id": "m2-search-sort-19.binary",
    "child": "search-sort-19.binary",
    "topic": "search-sort-19",
    "title": "Find upper bound",
    "prompt": "Given sorted nondecreasing items and target, print the first index of a value strictly greater than target, or len(items). Implement binary search, not bisect.",
    "solution": "lo, hi = 0, len(items)\nwhile lo < hi:\n    mid = (lo + hi)//2\n    if items[mid] <= target:\n        lo = mid+1\n    else:\n        hi = mid\nprint(lo)",
    "tests": [
      [
        {
          "items": [
            1,
            3,
            3,
            5
          ],
          "target": 3
        },
        "3"
      ],
      [
        {
          "items": [],
          "target": 5
        },
        "0"
      ],
      [
        {
          "items": [
            1,
            2
          ],
          "target": 9
        },
        "2"
      ]
    ],
    "trap": "Use < target instead of <= target to discard the lower half.",
    "why": "Upper bound skips all values equal to the target.",
    "priority": "P0"
  },
  {
    "id": "m2-search-sort-19.bubble",
    "child": "search-sort-19.bubble",
    "topic": "search-sort-19",
    "title": "Count adjacent swaps",
    "prompt": "Sort items ascending with bubble sort and print sorted list then swap count. Count only actual swaps.",
    "solution": "swaps = 0\nfor end in range(len(items)-1,0,-1):\n    for j in range(end):\n        if items[j] > items[j+1]:\n            items[j], items[j+1] = items[j+1], items[j]\n            swaps += 1\nprint(items)\nprint(swaps)",
    "tests": [
      [
        {
          "items": [
            3,
            2,
            1
          ]
        },
        "[1, 2, 3]\n3"
      ],
      [
        {
          "items": []
        },
        "[]\n0"
      ],
      [
        {
          "items": [
            1,
            1,
            2
          ]
        },
        "[1, 1, 2]\n0"
      ]
    ],
    "trap": "Swap whenever values are equal too.",
    "why": "Strict inversion swaps preserve equal-key order and avoid needless swaps.",
    "priority": "P0"
  },
  {
    "id": "m2-search-sort-19.insertion",
    "child": "search-sort-19.insertion",
    "topic": "search-sort-19",
    "title": "Insertion sort descending",
    "prompt": "Sort items descending in place with insertion sort. Print the resulting list. Preserve equal-key order.",
    "solution": "for i in range(1,len(items)):\n    key = items[i]\n    j = i-1\n    while j >= 0 and items[j] < key:\n        items[j+1] = items[j]\n        j -= 1\n    items[j+1] = key\nprint(items)",
    "tests": [
      [
        {
          "items": [
            2,
            5,
            1
          ]
        },
        "[5, 2, 1]"
      ],
      [
        {
          "items": []
        },
        "[]"
      ],
      [
        {
          "items": [
            2,
            2,
            3
          ]
        },
        "[3, 2, 2]"
      ]
    ],
    "trap": "Overwrite the key during shifts before saving it.",
    "why": "Save the current key; the already sorted prefix moves around the gap.",
    "priority": "P0"
  },
  {
    "id": "m2-search-sort-19.merge",
    "child": "search-sort-19.merge",
    "topic": "search-sort-19",
    "title": "Merge sorted sequences with duplicates",
    "prompt": "Given two sorted lists, merge without calling sorted or sort. Preserve all entries, print merged list.",
    "solution": "i = j = 0\nout = []\nwhile i < len(a) and j < len(b):\n    if a[i] <= b[j]:\n        out.append(a[i]); i += 1\n    else:\n        out.append(b[j]); j += 1\nout.extend(a[i:]); out.extend(b[j:])\nprint(out)",
    "tests": [
      [
        {
          "a": [
            1,
            4
          ],
          "b": [
            2,
            4
          ]
        },
        "[1, 2, 4, 4]"
      ],
      [
        {
          "a": [],
          "b": [
            1
          ]
        },
        "[1]"
      ],
      [
        {
          "a": [
            2
          ],
          "b": []
        },
        "[2]"
      ]
    ],
    "trap": "Stop when one sequence ends without copying leftovers.",
    "why": "Append remaining entries after one side is exhausted.",
    "priority": "P0"
  },
  {
    "id": "m2-recursion-20.recursion",
    "child": "recursion-20.recursion",
    "topic": "recursion-20",
    "title": "Recursive digit sum",
    "prompt": "Given nonnegative integer n, define a recursive digit_sum using n % 10 and n // 10. Print the sum; zero returns zero.",
    "solution": "def digit_sum(n):\n    if n == 0:\n        return 0\n    return n % 10 + digit_sum(n // 10)\nprint(digit_sum(n))",
    "tests": [
      [
        {
          "n": 502
        },
        "7"
      ],
      [
        {
          "n": 0
        },
        "0"
      ],
      [
        {
          "n": 9
        },
        "9"
      ]
    ],
    "trap": "Call digit_sum(n) again without changing n.",
    "why": "A recursive call must progress toward its base case.",
    "priority": "P0"
  },
  {
    "id": "m2-recursion-20.recursive-tree",
    "child": "recursion-20.recursive-tree",
    "topic": "recursion-20",
    "title": "Recursive nested total",
    "prompt": "Given node as an integer or list of such nodes, recursively sum integer leaves. Empty list contributes zero.",
    "solution": "def total(node):\n    if isinstance(node, int):\n        return node\n    return sum(total(child) for child in node)\nprint(total(node))",
    "tests": [
      [
        {
          "node": [
            1,
            [
              2,
              3
            ],
            []
          ]
        },
        "6"
      ],
      [
        {
          "node": []
        },
        "0"
      ],
      [
        {
          "node": [
            -1,
            [
              1
            ]
          ]
        },
        "0"
      ]
    ],
    "trap": "Treat every list as a numeric leaf.",
    "why": "Branch on the node's type; sum results returned from children.",
    "priority": "P0"
  },
  {
    "id": "m2-trees-21.tree",
    "child": "trees-21.tree",
    "topic": "trees-21",
    "title": "Postorder tree traversal",
    "prompt": "Given binary children mapping node ID to [left,right] (None for absent), and root ID or None, print postorder IDs.",
    "solution": "out = []\ndef walk(node):\n    if node is None:\n        return\n    left, right = children[node]\n    walk(left); walk(right)\n    out.append(node)\nwalk(root)\nprint(out)",
    "tests": [
      [
        {
          "children": {
            "A": [
              "B",
              "C"
            ],
            "B": [
              null,
              null
            ],
            "C": [
              null,
              null
            ]
          },
          "root": "A"
        },
        "['B', 'C', 'A']"
      ],
      [
        {
          "children": {},
          "root": null
        },
        "[]"
      ],
      [
        {
          "children": {
            "A": [
              null,
              "B"
            ],
            "B": [
              null,
              null
            ]
          },
          "root": "A"
        },
        "['B', 'A']"
      ]
    ],
    "trap": "Append the parent before visiting its children.",
    "why": "Postorder visits both subtrees before their parent.",
    "priority": "P0"
  },
  {
    "id": "m2-trees-21.bst",
    "child": "trees-21.bst",
    "topic": "trees-21",
    "title": "Search a binary search tree",
    "prompt": "Given root as a nested [key,left,right] tree or None with unique ordered keys, print whether target is present. Descend along one branch at a time.",
    "solution": "node = root\nwhile node is not None and node[0] != target:\n    node = node[1] if target < node[0] else node[2]\nprint(node is not None)",
    "tests": [
      [
        {
          "root": [
            4,
            [
              2,
              null,
              null
            ],
            [
              6,
              null,
              null
            ]
          ],
          "target": 6
        },
        "True"
      ],
      [
        {
          "root": null,
          "target": 1
        },
        "False"
      ],
      [
        {
          "root": [
            4,
            [
              2,
              null,
              null
            ],
            null
          ],
          "target": 3
        },
        "False"
      ]
    ],
    "trap": "Search only the left child regardless of comparison.",
    "why": "The BST invariant determines which subtree can contain the target.",
    "priority": "P0"
  },
  {
    "id": "m2-trees-21.heap",
    "child": "trees-21.heap",
    "topic": "trees-21",
    "title": "Insert into a min-heap",
    "prompt": "Given a valid min-heap array and value, append and sift upward. Print the resulting heap array. Do not globally sort.",
    "solution": "heap.append(value)\ni = len(heap)-1\nwhile i > 0:\n    p = (i-1)//2\n    if heap[p] <= heap[i]: break\n    heap[p], heap[i] = heap[i], heap[p]\n    i = p\nprint(heap)",
    "tests": [
      [
        {
          "heap": [
            2,
            4,
            5
          ],
          "value": 1
        },
        "[1, 2, 5, 4]"
      ],
      [
        {
          "heap": [],
          "value": 3
        },
        "[3]"
      ],
      [
        {
          "heap": [
            1,
            2
          ],
          "value": 9
        },
        "[1, 2, 9]"
      ]
    ],
    "trap": "Swap with any larger node rather than the parent.",
    "why": "Only the inserted node's ancestor path can violate the heap invariant.",
    "priority": "P0"
  },
  {
    "id": "m2-trees-21.heap-pop",
    "child": "trees-21.heap-pop",
    "topic": "trees-21",
    "title": "Extract smallest k",
    "prompt": "Given items and 0 <= k <= len(items), use heapq to print k smallest values in extraction order. Include duplicates.",
    "solution": "import heapq\nheap = items.copy()\nheapq.heapify(heap)\nprint([heapq.heappop(heap) for _ in range(k)])",
    "tests": [
      [
        {
          "items": [
            8,
            1,
            3,
            1
          ],
          "k": 3
        },
        "[1, 1, 3]"
      ],
      [
        {
          "items": [],
          "k": 0
        },
        "[]"
      ],
      [
        {
          "items": [
            4,
            2
          ],
          "k": 0
        },
        "[]"
      ]
    ],
    "trap": "Take heap[:k] after heapify.",
    "why": "Only the root is guaranteed minimal; pop repeatedly.",
    "priority": "P0"
  },
  {
    "id": "m2-graphs-22.bfs",
    "child": "graphs-22.bfs",
    "topic": "graphs-22",
    "title": "Shortest unweighted distance",
    "prompt": "Given adjacency lists and start/target nodes present in the graph, print shortest number of edges or -1 when unreachable. Use a queue and distance mapping.",
    "solution": "from collections import deque\nq = deque([start]); dist = {start:0}\nwhile q:\n    x = q.popleft()\n    if x == target: break\n    for y in adj[x]:\n        if y not in dist:\n            dist[y] = dist[x]+1\n            q.append(y)\nprint(dist.get(target,-1))",
    "tests": [
      [
        {
          "adj": {
            "A": [
              "B",
              "C"
            ],
            "B": [
              "D"
            ],
            "C": [
              "D"
            ],
            "D": [
              "A"
            ]
          },
          "start": "A",
          "target": "D"
        },
        "2"
      ],
      [
        {
          "adj": {
            "A": [],
            "B": []
          },
          "start": "A",
          "target": "B"
        },
        "-1"
      ],
      [
        {
          "adj": {
            "A": []
          },
          "start": "A",
          "target": "A"
        },
        "0"
      ]
    ],
    "trap": "Use a LIFO stack to guarantee shortest distance.",
    "why": "FIFO BFS discovers vertices in nondecreasing edge distance.",
    "priority": "P0"
  },
  {
    "id": "m2-graphs-22.dfs",
    "child": "graphs-22.dfs",
    "topic": "graphs-22",
    "title": "Reachable vertex count",
    "prompt": "Given a directed graph adjacency mapping and start, print how many distinct vertices are reachable including start. Use a stack and visited set.",
    "solution": "seen = set(); stack = [start]\nwhile stack:\n    x = stack.pop()\n    if x in seen: continue\n    seen.add(x)\n    stack.extend(adj[x])\nprint(len(seen))",
    "tests": [
      [
        {
          "adj": {
            "A": [
              "B"
            ],
            "B": [
              "A",
              "C"
            ],
            "C": []
          },
          "start": "A"
        },
        "3"
      ],
      [
        {
          "adj": {
            "A": [],
            "B": []
          },
          "start": "A"
        },
        "1"
      ],
      [
        {
          "adj": {
            "A": [
              "A"
            ]
          },
          "start": "A"
        },
        "1"
      ]
    ],
    "trap": "Revisit every neighbor regardless of previously visited vertices.",
    "why": "Visited identities prevent cycles from causing endless traversal.",
    "priority": "P0"
  },
  {
    "id": "m2-graphs-22.components",
    "child": "graphs-22.components",
    "topic": "graphs-22",
    "title": "Count connected components",
    "prompt": "Given an undirected adjacency mapping that includes isolated vertices, print number of connected components. Use a fresh traversal for each unseen start.",
    "solution": "seen = set(); count = 0\nfor start in adj:\n    if start in seen: continue\n    count += 1\n    stack = [start]; seen.add(start)\n    while stack:\n        for y in adj[stack.pop()]:\n            if y not in seen:\n                seen.add(y); stack.append(y)\nprint(count)",
    "tests": [
      [
        {
          "adj": {
            "A": [
              "B"
            ],
            "B": [
              "A"
            ],
            "C": []
          }
        },
        "2"
      ],
      [
        {
          "adj": {}
        },
        "0"
      ],
      [
        {
          "adj": {
            "A": [],
            "B": []
          }
        },
        "2"
      ]
    ],
    "trap": "Run just one traversal from the first node.",
    "why": "Each new unseen start identifies another component.",
    "priority": "P0"
  },
  {
    "id": "m2-vectors-23.vector",
    "child": "vectors-23.vector",
    "topic": "vectors-23",
    "title": "Scale then add",
    "prompt": "Given equal-length integer vectors a,b and integer scale, print scale*a + b component-wise.",
    "solution": "print([scale*x+y for x,y in zip(a,b)])",
    "tests": [
      [
        {
          "a": [
            1,
            2
          ],
          "b": [
            3,
            4
          ],
          "scale": 2
        },
        "[5, 8]"
      ],
      [
        {
          "a": [
            -1,
            2
          ],
          "b": [
            0,
            1
          ],
          "scale": -2
        },
        "[2, -3]"
      ],
      [
        {
          "a": [
            0,
            0
          ],
          "b": [
            2,
            3
          ],
          "scale": 0
        },
        "[2, 3]"
      ]
    ],
    "trap": "Concatenate both vectors.",
    "why": "Vector addition combines corresponding dimensions.",
    "priority": "P0"
  },
  {
    "id": "m2-vectors-23.dot",
    "child": "vectors-23.dot",
    "topic": "vectors-23",
    "title": "Squared norm and dot",
    "prompt": "Given equal-length integer vectors a,b, print their dot product and squared Euclidean norm of a.",
    "solution": "print(sum(x*y for x,y in zip(a,b)), sum(x*x for x in a))",
    "tests": [
      [
        {
          "a": [
            1,
            2
          ],
          "b": [
            3,
            4
          ]
        },
        "11 5"
      ],
      [
        {
          "a": [
            -1,
            0
          ],
          "b": [
            2,
            3
          ]
        },
        "-2 1"
      ],
      [
        {
          "a": [
            0,
            0
          ],
          "b": [
            1,
            1
          ]
        },
        "0 0"
      ]
    ],
    "trap": "Assume the dot product cannot be negative.",
    "why": "Products may be negative; squared norm uses a dot product with itself.",
    "priority": "P0"
  },
  {
    "id": "m2-vectors-23.matrix",
    "child": "vectors-23.matrix",
    "topic": "vectors-23",
    "title": "Rectangular linear map",
    "prompt": "Given nonempty rectangular matrix A and vector x of matching input dimension, print Ax. Use a dot product per row.",
    "solution": "print([sum(a*b for a,b in zip(row,x)) for row in A])",
    "tests": [
      [
        {
          "A": [
            [
              1,
              2
            ],
            [
              3,
              4
            ],
            [
              0,
              1
            ]
          ],
          "x": [
            2,
            1
          ]
        },
        "[4, 10, 1]"
      ],
      [
        {
          "A": [
            [
              0,
              0
            ]
          ],
          "x": [
            3,
            7
          ]
        },
        "[0]"
      ],
      [
        {
          "A": [
            [
              2
            ],
            [
              3
            ]
          ],
          "x": [
            4
          ]
        },
        "[8, 12]"
      ]
    ],
    "trap": "Use one output value per column.",
    "why": "Each matrix row defines one output coordinate.",
    "priority": "P0"
  },
  {
    "id": "m2-vectors-23.matrix-product",
    "child": "vectors-23.matrix-product",
    "topic": "vectors-23",
    "title": "Compose rectangular matrices",
    "prompt": "Given nonempty rectangular compatible matrices A (m×k) and B (k×n), print AB. No external libraries.",
    "solution": "print([[sum(A[i][k]*B[k][j] for k in range(len(B))) for j in range(len(B[0]))] for i in range(len(A))])",
    "tests": [
      [
        {
          "A": [
            [
              1,
              2
            ]
          ],
          "B": [
            [
              3
            ],
            [
              4
            ]
          ]
        },
        "[[11]]"
      ],
      [
        {
          "A": [
            [
              1
            ],
            [
              2
            ]
          ],
          "B": [
            [
              3,
              4
            ]
          ]
        },
        "[[3, 4], [6, 8]]"
      ],
      [
        {
          "A": [
            [
              0,
              1
            ],
            [
              1,
              0
            ]
          ],
          "B": [
            [
              2,
              3
            ],
            [
              4,
              5
            ]
          ]
        },
        "[[4, 5], [2, 3]]"
      ]
    ],
    "trap": "Multiply same-position elements only.",
    "why": "Row-column products sum over the shared inner dimension.",
    "priority": "P0"
  },
  {
    "id": "m2-probability-24.sample",
    "child": "probability-24.sample",
    "topic": "probability-24",
    "title": "Event fraction",
    "prompt": "Given binary flags, print event count and sample size. If empty print 'undefined' on the next line; otherwise print the proportion formatted to three decimal places.",
    "solution": "print(sum(flags),len(flags))\nprint(f'{sum(flags)/len(flags):.3f}' if flags else 'undefined')",
    "tests": [
      [
        {
          "flags": [
            1,
            0,
            1
          ]
        },
        "2 3\n0.667"
      ],
      [
        {
          "flags": []
        },
        "0 0\nundefined"
      ],
      [
        {
          "flags": [
            0,
            0
          ]
        },
        "0 2\n0.000"
      ]
    ],
    "trap": "Report zero proportion for an empty sample.",
    "why": "The denominator must be positive for a proportion to be defined.",
    "priority": "P0"
  },
  {
    "id": "m2-probability-24.conditional",
    "child": "probability-24.conditional",
    "topic": "probability-24",
    "title": "Conditional frequency",
    "prompt": "Given binary [A,B] records, print fraction of A successes among B successes as 'numerator/denominator'; print 'undefined' when no B successes.",
    "solution": "selected = [a for a,b in rows if b]\nprint(f'{sum(selected)}/{len(selected)}' if selected else 'undefined')",
    "tests": [
      [
        {
          "rows": [
            [
              1,
              1
            ],
            [
              1,
              0
            ],
            [
              0,
              1
            ]
          ]
        },
        "1/2"
      ],
      [
        {
          "rows": [
            [
              1,
              0
            ]
          ]
        },
        "undefined"
      ],
      [
        {
          "rows": [
            [
              1,
              1
            ],
            [
              1,
              1
            ]
          ]
        },
        "2/2"
      ]
    ],
    "trap": "Divide by the total number of records.",
    "why": "Conditioning restricts the denominator to records satisfying B.",
    "priority": "P0"
  },
  {
    "id": "m2-probability-24.variance",
    "child": "probability-24.variance",
    "topic": "probability-24",
    "title": "Population spread",
    "prompt": "Given a nonempty list, print population mean and variance formatted to two decimal places. Use the mean in the squared deviations.",
    "solution": "mean = sum(values)/len(values)\nvariance = sum((x-mean)**2 for x in values)/len(values)\nprint(f'{mean:.2f} {variance:.2f}')",
    "tests": [
      [
        {
          "values": [
            1,
            3,
            5
          ]
        },
        "3.00 2.67"
      ],
      [
        {
          "values": [
            4
          ]
        },
        "4.00 0.00"
      ],
      [
        {
          "values": [
            2,
            2,
            2
          ]
        },
        "2.00 0.00"
      ]
    ],
    "trap": "Average signed deviations rather than their squares.",
    "why": "Signed deviations cancel; squared deviations quantify spread.",
    "priority": "P0"
  },
  {
    "id": "m2-probability-24.expectation",
    "child": "probability-24.expectation",
    "topic": "probability-24",
    "title": "Weighted outcome",
    "prompt": "Given nonnegative integer weights of positive total and corresponding outcomes, print the weighted expectation to two decimals.",
    "solution": "print(f'{sum(x*w for x,w in zip(outcomes,weights))/sum(weights):.2f}')",
    "tests": [
      [
        {
          "outcomes": [
            0,
            8
          ],
          "weights": [
            1,
            3
          ]
        },
        "6.00"
      ],
      [
        {
          "outcomes": [
            -2,
            2
          ],
          "weights": [
            1,
            1
          ]
        },
        "0.00"
      ],
      [
        {
          "outcomes": [
            5
          ],
          "weights": [
            9
          ]
        },
        "5.00"
      ]
    ],
    "trap": "Divide by the number of outcome categories.",
    "why": "Normalize weights by their sum.",
    "priority": "P0"
  },
  {
    "id": "m2-probability-24.sampling",
    "child": "probability-24.sampling",
    "topic": "probability-24",
    "title": "Modeled standard error",
    "prompt": "Given p between zero and one and positive n, print sqrt(p*(1-p)/n) to four decimal places. This formula assumes independent Bernoulli trials.",
    "solution": "from math import sqrt\nprint(f'{sqrt(p*(1-p)/n):.4f}')",
    "tests": [
      [
        {
          "p": 0.5,
          "n": 100
        },
        "0.0500"
      ],
      [
        {
          "p": 0,
          "n": 5
        },
        "0.0000"
      ],
      [
        {
          "p": 0.5,
          "n": 4
        },
        "0.2500"
      ]
    ],
    "trap": "Divide standard deviation by n instead of sqrt(n).",
    "why": "The variance of the sample mean scales as 1/n under independence.",
    "priority": "P0"
  },
  {
    "id": "m2-dsa-review-25.pair",
    "child": "dsa-review-25.pair",
    "topic": "dsa-review-25",
    "title": "Count distinct index pairs",
    "prompt": "Given items and target, print the number of unordered distinct-index pairs summing to target, including duplicates. Use an earlier frequency map.",
    "solution": "seen = {}; count = 0\nfor x in items:\n    count += seen.get(target-x,0)\n    seen[x] = seen.get(x,0)+1\nprint(count)",
    "tests": [
      [
        {
          "items": [
            2,
            2,
            2
          ],
          "target": 4
        },
        "3"
      ],
      [
        {
          "items": [],
          "target": 2
        },
        "0"
      ],
      [
        {
          "items": [
            3
          ],
          "target": 6
        },
        "0"
      ]
    ],
    "trap": "Insert current value before looking up its complement.",
    "why": "Look up prior occurrences before insertion to exclude using one index twice.",
    "priority": "P0"
  },
  {
    "id": "m2-dsa-review-25.mixed",
    "child": "dsa-review-25.mixed",
    "topic": "dsa-review-25",
    "title": "Earliest duplicate discovery",
    "prompt": "Given labels, print the index of the first entry whose label has appeared earlier, or -1 if all distinct. Select and justify an appropriate structure.",
    "solution": "seen = set(); result = -1\nfor i,x in enumerate(labels):\n    if x in seen:\n        result = i; break\n    seen.add(x)\nprint(result)",
    "tests": [
      [
        {
          "labels": [
            "A",
            "B",
            "B",
            "A"
          ]
        },
        "2"
      ],
      [
        {
          "labels": []
        },
        "-1"
      ],
      [
        {
          "labels": [
            "A",
            "B",
            "C"
          ]
        },
        "-1"
      ]
    ],
    "trap": "Sort labels before looking for the earliest repeat.",
    "why": "Sorting destroys original index order; maintain earlier membership while scanning.",
    "priority": "P0"
  }
];
M2_TRANSFER_TASKS.push(...[
  {
    "id": "m2-search-sort-19.merge-sort",
    "child": "search-sort-19.merge-sort",
    "topic": "search-sort-19",
    "title": "Sort records with a stable recursive merge",
    "prompt": "Given items as [priority, ticket_label] records in arrival order, implement recursive merge sort without sorted or sort. Compare priority only; equal priorities must retain arrival order. Print the sorted records. Justify the sorted-prefix invariant, why ties choose left, time and auxiliary space.",
    "solution": "def sort(a):\n    if len(a) <= 1: return a[:]\n    m = len(a)//2\n    left, right = sort(a[:m]), sort(a[m:])\n    i = j = 0\n    out = []\n    while i < len(left) and j < len(right):\n        if left[i][0] <= right[j][0]:\n            out.append(left[i]); i += 1\n        else:\n            out.append(right[j]); j += 1\n    return out + left[i:] + right[j:]\nprint(sort(items))",
    "tests": [
      [
        {
          "items": [
            [
              2,
              "Z"
            ],
            [
              1,
              "A"
            ],
            [
              2,
              "B"
            ],
            [
              1,
              "Y"
            ]
          ]
        },
        "[[1, 'A'], [1, 'Y'], [2, 'Z'], [2, 'B']]"
      ],
      [
        {
          "items": []
        },
        "[]"
      ],
      [
        {
          "items": [
            [
              -1,
              "Q"
            ],
            [
              -1,
              "P"
            ],
            [
              -1,
              "M"
            ]
          ]
        },
        "[[-1, 'Q'], [-1, 'P'], [-1, 'M']]"
      ]
    ],
    "trap": "Compare full records or pick the right run first on equal priorities.",
    "why": "Sorting records lexicographically may rearrange equal priorities by label. Left-first ties preserve the input order because the left run came from the earlier half. Recursively sort both runs; each merge emits the smallest remaining key while preserving equal-key order.",
    "priority": "P0"
  },
  {
    "id": "m2-search-sort-19.quick-sort",
    "child": "search-sort-19.quick-sort",
    "topic": "search-sort-19",
    "title": "Sort using three-way partitioning",
    "prompt": "Given integer items, implement recursive quicksort using smaller/equal/larger partitions. Print all values in ascending order, preserving duplicates.",
    "solution": "def sort(a):\n    if len(a) <= 1: return a[:]\n    pivot = a[len(a)//2]\n    lo = [x for x in a if x < pivot]\n    eq = [x for x in a if x == pivot]\n    hi = [x for x in a if x > pivot]\n    return sort(lo) + eq + sort(hi)\nprint(sort(items))",
    "tests": [
      [
        {
          "items": [
            2,
            2,
            1,
            4
          ]
        },
        "[1, 2, 2, 4]"
      ],
      [
        {
          "items": []
        },
        "[]"
      ],
      [
        {
          "items": [
            3,
            3,
            3
          ]
        },
        "[3, 3, 3]"
      ]
    ],
    "trap": "Recurse on partitions containing all values equal to the pivot.",
    "why": "Remove the equal group from further recursive calls so every recursive subproblem shrinks.",
    "priority": "P0"
  },
  {
    "id": "m2-trees-21.trie",
    "child": "trees-21.trie",
    "topic": "trees-21",
    "title": "Build and query a trie",
    "prompt": "Given lowercase words and query, insert each into a trie and print whether query is a complete stored word. Empty strings are allowed. Do not use membership in words as the algorithm.",
    "solution": "root = {}\nfor word in words:\n    node = root\n    for ch in word: node = node.setdefault(ch,{})\n    node['#'] = True\nnode = root\nfor ch in query:\n    if ch not in node:\n        node = {}; break\n    node = node[ch]\nprint('#' in node)",
    "tests": [
      [
        {
          "words": [
            "car",
            "cat",
            "dog"
          ],
          "query": "car"
        },
        "True"
      ],
      [
        {
          "words": [
            ""
          ],
          "query": ""
        },
        "True"
      ],
      [
        {
          "words": [
            "cart"
          ],
          "query": "car"
        },
        "False"
      ]
    ],
    "trap": "Accept any reachable prefix as a complete word.",
    "why": "A terminal flag distinguishes stored words from prefixes.",
    "priority": "P0"
  },
  {
    "id": "m2-trees-21.union-find",
    "child": "trees-21.union-find",
    "topic": "trees-21",
    "title": "Query connectivity after unions",
    "prompt": "Given n positive, edges as pairs of indices and a,b valid indices, use disjoint-set union by size and path compression. Print whether a and b are connected.",
    "solution": "parent = list(range(n)); size = [1]*n\ndef find(x):\n    if parent[x] != x: parent[x] = find(parent[x])\n    return parent[x]\nfor a1,b1 in edges:\n    x,y = find(a1),find(b1)\n    if x == y: continue\n    if size[x] < size[y]: x,y = y,x\n    parent[y] = x; size[x] += size[y]\nprint(find(a) == find(b))",
    "tests": [
      [
        {
          "n": 5,
          "edges": [
            [
              0,
              1
            ],
            [
              1,
              3
            ]
          ],
          "a": 0,
          "b": 3
        },
        "True"
      ],
      [
        {
          "n": 1,
          "edges": [],
          "a": 0,
          "b": 0
        },
        "True"
      ],
      [
        {
          "n": 4,
          "edges": [
            [
              0,
              1
            ],
            [
              2,
              3
            ]
          ],
          "a": 0,
          "b": 3
        },
        "False"
      ]
    ],
    "trap": "Compare direct parent indices without finding the roots.",
    "why": "Two nodes belong to the same component exactly when their roots agree.",
    "priority": "P0"
  },
  {
    "id": "m2-graphs-22.path",
    "child": "graphs-22.path",
    "topic": "graphs-22",
    "title": "Return a shortest unweighted path",
    "prompt": "Given adjacency lists and start,target, use BFS and predecessor reconstruction. Print the vertex list from start to target or [] if unreachable. Use neighbor list order to resolve ties.",
    "solution": "from collections import deque\nq = deque([start]); prev = {start:None}\nwhile q:\n    x = q.popleft()\n    if x == target: break\n    for y in adj[x]:\n        if y not in prev:\n            prev[y] = x; q.append(y)\npath = []\nif target in prev:\n    x = target\n    while x is not None:\n        path.append(x); x = prev[x]\nprint(path[::-1])",
    "tests": [
      [
        {
          "adj": {
            "A": [
              "B",
              "C"
            ],
            "B": [
              "D"
            ],
            "C": [
              "D"
            ],
            "D": []
          },
          "start": "A",
          "target": "D"
        },
        "['A', 'B', 'D']"
      ],
      [
        {
          "adj": {
            "A": []
          },
          "start": "A",
          "target": "A"
        },
        "['A']"
      ],
      [
        {
          "adj": {
            "A": [],
            "B": []
          },
          "start": "A",
          "target": "B"
        },
        "[]"
      ]
    ],
    "trap": "Use the full BFS visit order as the route.",
    "why": "Visit order is not a path; reconstruct the connected predecessor chain.",
    "priority": "P0"
  }
]);
export function m1TransferScript(task,source=""){
 if(![...M1_TRANSFER_TASKS,...M2_TRANSFER_TASKS].some(t=>t.id===task.id))throw Error("Unknown transfer");
 const body=source.trim()?source:"raise NotImplementedError('Write your script here')";
 return "# Depth transfer: "+task.title+"\n# Public visible checks; no hidden assessment.\nimport json, io, contextlib, copy\nsource = "+JSON.stringify(body)+"\ntests = json.loads("+JSON.stringify(JSON.stringify(task.tests))+")\npassed = 0\nfor i, (inputs, expected) in enumerate(tests, 1):\n    env = {'__name__': '__main__', **copy.deepcopy(inputs)}\n    console = io.StringIO()\n    try:\n        with contextlib.redirect_stdout(console):\n            exec(compile(source, '<learner-script>', 'exec'), env)\n        actual = console.getvalue()\n        ok = actual == expected + '\\n'\n        if ok: passed += 1\n        print(('PASS' if ok else 'FAIL') + f' case {i}: expected {expected!r}, got {actual!r}')\n    except Exception as error:\n        print(f'FAIL case {i}: {type(error).__name__}: {error}')\nprint(f'Passed {passed}/{len(tests)} visible tests')\nraise SystemExit(0 if passed == len(tests) else 1)\n";
}

// Public-capstone evidence for private mentor review, never a mastery event.
export function m1CapstoneSnapshot({source,reasoning,confidence,assisted=false,ranChecks=false}){
 if(typeof source!=="string"||!source.trim()||source.length>5000||
    typeof reasoning!=="string"||!reasoning.trim()||reasoning.length>1000||
    ![1,2,3,4,5].includes(confidence))throw Error("Add your script, a short explanation and your confidence.");
 const record={format:"sprint-journal-v1",stop:"modules-13",mode:"m1-capstone",
  context:{mode:"m1-capstone",stage:3,topic:"M1 capstone first snapshot"},
  body:reasoning.trim(),build:{source,confidence,assisted:!!assisted,ranChecks:!!ranChecks,
   taskId:"m1-modules-13.integration",evidence:"public-formative-ungraded"}};
 if(JSON.stringify(record).length>12000)throw Error("This entry is too long to save. Shorten the script or explanation.");
 return record;
}
