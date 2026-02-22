
// SECTION 1: Set & Map


function section1SetAndMap() {
    console.log("--- SECTION 1: Set & Map ---");

    // Task 1.1 – Set Behavior Investigation
    console.log("\nTask 1.1: Set Behavior Investigation");
    const mySet = new Set();
    const myObj = { name: "Original Object" };
    const myArr = [1, 2, 3];

    console.log("Adding different types...");
    mySet.add(42);
    mySet.add("Hello ES6");
    mySet.add(myObj);
    mySet.add(myArr);
    console.log(`Current Size: ${mySet.size}`);

    console.log("\nAttempting to add duplicates...");
    mySet.add(42); 
    mySet.add(myObj); 
    mySet.add({ name: "Original Object" }); 
    console.log(`Size after duplicate attempts: ${mySet.size}`);
    console.log("Current Contents:", [...mySet]);

    console.log("\nModifying stored object...");
    myObj.name = "Modified Object";
    console.log("Does Set reflect modification?", [...mySet].find(i => typeof i === 'object' && i.name));

    // Task 1.2 – Map vs Object Comparison
    console.log("\nTask 1.2: Map vs Object Comparison");
    const plainObj = {};
    const myMap = new Map();

    const keyFunc = () => "I am a key";
    const keyObj = { id: 101 };

    console.log("Adding entries with non-string keys...");

    plainObj[keyFunc] = "Function Result";
    plainObj[keyObj] = "Object Result";

    myMap.set(keyFunc, "Function Result");
    myMap.set(keyObj, "Object Result");

    console.log("Object keys:", Object.keys(plainObj));
    console.log("Map keys:", [...myMap.keys()]);

    console.log("\nRetrieving values:");
    console.log(`Object (keyObj): ${plainObj[keyObj]}`);
    console.log(`Map (keyObj): ${myMap.get(keyObj)}`);
    console.log(`Map can retrieve with the EXACT reference? ${myMap.has(keyObj)}`);
}

// SECTION 2: Default Parameters

function section2DefaultParameters() {
    console.log("\n--- SECTION 2: Default Parameters ---");

    // Task 2.1 – Default Value Traps
    console.log("\nTask 2.1: Default Value Traps");
    function greet(name = "Stranger", age = 18) {
        console.log(`Input -> name: ${name}, age: ${age} | Result: Hello ${name}, you are ${age}`);
    }

    greet("Alice", 25);    
    greet(undefined, 30);  
    greet(null, 40);        
    greet();                

    // Task 2.2 – Defaults with Functions & Objects
    console.log("\nTask 2.2: Defaults with Functions & Objects");

    const getDefaultLevel = () => {
        console.log("Generating default level...");
        return Math.floor(Math.random() * 10);
    };

    function createPlayer(name, config = { health: 100, weapon: "Sword" }, level = getDefaultLevel()) {
        console.log(`Creating ${name}: Level ${level}, Health ${config.health}, Weapon ${config.weapon}`);

        config.health -= 10;
        console.log(`Internal Side Effect -> Health reduced to ${config.health}`);
        return config;
    }

    console.log("Call 1 (using defaults):");
    const p1 = createPlayer("Hero");

    console.log("\nCall 2 (providing config):");
    const myConfig = { health: 200, weapon: "Axe" };
    createPlayer("Warrior", myConfig);
    console.log(`Was external object modified? ${myConfig.health === 200 ? "No" : "Yes (Value: " + myConfig.health + ")"}`);
}

section1SetAndMap();
section2DefaultParameters();

// SECTION 3: First-Class & Higher-Order Functions


function section3Functions() {
    console.log("\n--- SECTION 3: First-Class & Higher-Order Functions ---");

    // Task 3.1 – Functions as Data
    console.log("\nTask 3.1: Functions as Data");

    const scream = (msg) => `${msg.toUpperCase()}!!!`;
    console.log(`Stored in variable: ${scream("hello")}`);

    const transformer = (text, fn) => {
        console.log(`Transforming "${text}" using provided function...`);
        return fn(text);
    };
    console.log(`Result of passing as argument: ${transformer("callback", scream)}`);

    const multiplierFactory = (factor) => {
        return (num) => num * factor;
    };
    const double = multiplierFactory(2);
    console.log(`Returned function result: ${double(10)}`);

    // Task 3.2 – Custom Higher-Order Function
    console.log("\nTask 3.2: Custom Higher-Order Function");

    const limitedRunner = (fn, limit) => {
        let count = 0;
        return (...args) => {
            if (count < limit) {
                count++;
                console.log(`[Run #${count}]`);
                return fn(...args);
            } else {
                console.log(`[BLOCKED] Execution limit of ${limit} reached.`);
            }
        };
    };

    const sayHi = (name) => console.log(`Hi, ${name}!`);
    const limitedHi = limitedRunner(sayHi, 2);

    limitedHi("Alice");
    limitedHi("Bob");
    limitedHi("Charlie");
}

// SECTION 4: Callback Functions

function section4Callbacks() {
    console.log("\n--- SECTION 4: Callback Functions ---");

    // Task 4.1 – Synchronous Callback Flow
    console.log("\nTask 4.1: Synchronous Callback Flow");

    const processData = (data, callback) => {
        console.log(`> Step 1: Starting process for ${data}`);
        callback(data);
        console.log(`> Step 3: Cleaning up after ${data}`);
    };

    const step2Log = (d) => console.log(`> Step 2: Logging data -> ${d}`);
    const step2Alert = (d) => console.log(`> Step 2: !!! ALERT: ${d} !!!`);

    console.log("Configuration A:");
    processData("User123", step2Log);

    console.log("\nConfiguration B (rearranged callback):");
    processData("User123", step2Alert);

    // Task 4.2 – Asynchronous Callback Observation
    console.log("\nTask 4.2: Asynchronous Callback Observation");

    const getTime = () => new Date().toLocaleTimeString('en-US', { hour12: false, minute: '2-digit', second: '2-digit' }) + "." + String(new Date().getMilliseconds()).padStart(3, '0');

    console.log(`[${getTime()}] Start of Script`);

    setTimeout(() => {
        console.log(`[${getTime()}] Callback A (Delayed 500ms)`);
    }, 500);

    setTimeout(() => {
        console.log(`[${getTime()}] Callback B (Delayed 0ms)`);
    }, 0);

    console.log(`[${getTime()}] End of script instructions (but script is still alive...)`);
}

// FINAL PROJECT: JavaScript Task Runner App

function finalProjectTaskRunner() {
    console.log("\n--- FINAL PROJECT: JavaScript Task Runner App ---");

    class TaskRunner {
        constructor() {
            this.taskStorage = new Map();
        }

        addTask(name, taskFn, config = { priority: "low", retryCount: 0 }) {
            this.taskStorage.set(name, {
                fn: taskFn, 
                config: config
            });
            console.log(`Added: [${name}] | Priority: ${config.priority}`);
        }

        runAll() {
            console.log("\nExecuting all queued tasks...");
            this.taskStorage.forEach((taskObj, name) => {
                console.log(`--- Running: ${name} ---`);

                taskObj.fn((result) => {
                    console.log(`Result for ${name}: ${result}`);
                });
            });
        }
    }

    const runner = new TaskRunner();

    // Task A: Simple Greeting
    runner.addTask("Greeting", (done) => {
        const msg = "Task Runner initialized successfully!";
        done(msg);
    }, { priority: "high" });

    // Task B: Math Calculation
    runner.addTask("Calc", (done) => {
        const sum = 1 + 2 + 3 + 4 + 5;
        done(`Sum is ${sum}`);
    });

    runner.runAll();
}

// Execute All Sections
section1SetAndMap();
section2DefaultParameters();
section3Functions();
section4Callbacks();
finalProjectTaskRunner();
