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
export function m1TransferScript(task,source=""){
 if(!M1_TRANSFER_TASKS.some(t=>t.id===task.id))throw Error("Unknown M1 transfer");
 const body=source.trim()?source:"raise NotImplementedError('Write your script here')";
 return "# M1 transfer: "+task.title+"\n# Public visible checks; no hidden assessment.\nimport json, io, contextlib, copy\nsource = "+JSON.stringify(body)+"\ntests = json.loads("+JSON.stringify(JSON.stringify(task.tests))+")\npassed = 0\nfor i, (inputs, expected) in enumerate(tests, 1):\n    env = {'__name__': '__main__', **copy.deepcopy(inputs)}\n    console = io.StringIO()\n    try:\n        with contextlib.redirect_stdout(console):\n            exec(compile(source, '<learner-script>', 'exec'), env)\n        actual = console.getvalue()\n        ok = actual == expected + '\\n'\n        if ok: passed += 1\n        print(('PASS' if ok else 'FAIL') + f' case {i}: expected {expected!r}, got {actual!r}')\n    except Exception as error:\n        print(f'FAIL case {i}: {type(error).__name__}: {error}')\nprint(f'Passed {passed}/{len(tests)} visible tests')\nraise SystemExit(0 if passed == len(tests) else 1)\n";
}
