## What is the difference between null and undefined?
Ans: 
--Undefined means if a variable has been declared but has not been assigned a value or an object missing properties or a function with no return
--Null means intentionally value of a variable is set it to nothing 

## What is the use of the map() function in JavaScript? How is it different from forEach()?
Ans:
-- Map is used when we need a new array
-- ForEach performs action but it returns nothing

## What is the difference between == and ===?
Ans:
-- "==" compares values only, and it converts types automatically if needed.
-- "===" compares both values and types. It's a strict checking.

## What is the significance of async/await in fetching API data?
Ans:
-- async() marks a function as asynchronous

await () pauses execution until a Promise resolves
During multiple API calls, code execution becomes messy so it waits until one api call finishes. It also handles errors properly

## Explain the concept of Scope in JavaScript (Global, Function, Block).
Ans:
-- Global Scope : A variable declared outside any function or block is in the global scope.

It can be accessed anywhere in the file.

-- Function Scope : Variables declared inside a function are only accessible inside that function.

-- Block Scope : Block scope means variables declared inside { } are only accessible inside that block.