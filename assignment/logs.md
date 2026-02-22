# Execution Logs

This file contains the runtime output and observations from the assignment execution.

## Runtime Output

```text
--- SECTION 1: Set & Map ---

Task 1.1: Set Behavior Investigation
Adding different types...
Current Size: 4

Attempting to add duplicates...
Size after duplicate attempts: 5
Current Contents: [
  42,
  'Hello ES6',
  { name: 'Original Object' },
  [ 1, 2, 3 ],
  { name: 'Original Object' }
]

Modifying stored object...
Does Set reflect modification? { name: 'Modified Object' }

Task 1.2: Map vs Object Comparison
Adding entries with non-string keys...
Object keys: [ '() => "I am a key"', '[object Object]' ]
Map keys: [ [Function: keyFunc], { id: 101 } ]

Retrieving values:
Object (keyObj): Object Result
Map (keyObj): Object Result
Map can retrieve with the EXACT reference? true

--- SECTION 2: Default Parameters ---

Task 2.1: Default Value Traps
Input -> name: Alice, age: 25 | Result: Hello Alice, you are 25
Input -> name: Stranger, age: 30 | Result: Hello Stranger, you are 30
Input -> name: null, age: 40 | Result: Hello null, you are 40
Input -> name: Stranger, age: 18 | Result: Hello Stranger, you are 18

Task 2.2: Defaults with Functions & Objects
Call 1 (using defaults):
Generating default level...
Creating Hero: Level 3, Health 100, Weapon Sword
Internal Side Effect -> Health reduced to 90

Call 2 (providing config):
Generating default level...
Creating Warrior: Level 3, Health 200, Weapon Axe
Internal Side Effect -> Health reduced to 190
Was external object modified? Yes (Value: 190)

--- SECTION 3: First-Class & Higher-Order Functions ---

Task 3.1: Functions as Data
Stored in variable: HELLO!!!
Transforming "callback" using provided function...
Result of passing as argument: CALLBACK!!!
Returned function result: 20

Task 3.2: Custom Higher-Order Function
[Run #1]
Hi, Alice!
[Run #2]
Hi, Bob!
[BLOCKED] Execution limit of 2 reached.

--- SECTION 4: Callback Functions ---

Task 4.1: Synchronous Callback Flow
Configuration A:
> Step 1: Starting process for User123
> Step 2: Logging data -> User123
> Step 3: Cleaning up after User123

Configuration B (rearranged callback):
> Step 1: Starting process for User123
> Step 2: !!! ALERT: User123 !!!
> Step 3: Cleaning up after User123

Task 4.2: Asynchronous Callback Observation
[55:29.055] Start of Script
[55:30.056] End of script instructions (but script is still alive...)

--- FINAL PROJECT: JavaScript Task Runner App ---
Added: [Greeting] | Priority: high
Added: [Calc] | Priority: low

Executing all queued tasks...
--- Running: Greeting ---
Result for Greeting: Task Runner initialized successfully!
--- Running: Calc ---
Result for Calc: Sum is 15
[55:30.058] Callback B (Delayed 0ms)
[55:30.565] Callback A (Delayed 500ms)
```

## Execution Logs (Observations)

1.  **Observation 1: Object References in Sets**
    - **Behavior:** The Set allowed two objects with the same structure (`{name: 'Original Object'}`) but refused to add the exact same reference.
    - **Explanation:** In JavaScript, objects are compared by reference, not by value. Adding a literal object creates a new reference, so the Set treats it as a unique entry even if its properties are identical to another stored object.

2.  **Observation 2: Default Parameter Trap with `null`**
    - **Behavior:** When `null` was passed to a function with a default parameter, the default was **not** used. However, when `undefined` was passed, the default **was** used.
    - **Explanation:** Default parameters only trigger when an argument is strictly `undefined`. `null` is considered a valid value (representing the intentional absence of an object) and thus overrides the default.

3.  **Observation 3: Async Callback Ordering vs Written Order**
    - **Behavior:** The `setTimeout` with 0ms delay executed **after** the "End of script" log, and the one with 500ms executed last.
    - **Explanation:** This demonstrates the Event Loop. Synchronous code finishes completely before the message queue is processed. Even a 0ms timeout is offloaded to the Web API/Node environment and placed in the queue, waiting for the stack to clear.
