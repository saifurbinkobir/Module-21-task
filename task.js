"use strict";
// Task 1: একটি function বানাও যা একটি user-এর নাম আর বয়স নিয়ে sentence print করবে।
function printUser(name, age) {
    console.log(`${name} is ${age} years old`);
}
printUser("Amina", 22);
// Task 2: একটি product-এর নাম, price, এবং availability store করো primitive types use করে।
let name = "Laptop";
let price = 45000;
let isAvailable = true;
console.log(`${name} cost ${price} and is available: ${isAvailable}`);
// Task 3: একটি array বানাও যেখানে student-এর নাম থাকবে এবং কতজন আছে সেটা কনসোল করবে।
let student = ["Amina", "Rahim", "Karim", "Salma", "Rafi"];
console.log(`Total student: ${student.length}`);
// Task 4:একটি tuple বানাও যেখানে একজন মানুষের নাম আর বয়স থাকবে।
let tupleArray = ["Amina", 22];
console.log(`${tupleArray[0]} is ${tupleArray[1]} years old.`);
// Task 5: একটি user object বানাও যেখানে name required, কিন্তু email optional।
let user = {
    name: 'Amina',
};
console.log(`Name: ${user.name}, Email: ${user.email ?? 'Not Provided'}`);
// Task 6: একটি function লেখো যা একটি number নিয়ে check করবে সেটা even কি না।
let isEven = (value) => value % 2 === 0;
console.log(isEven(8));
// Task 7: একটি function বানাও যা যেকোনো সংখ্যক number নিয়ে তাদের sum করবে।
let sumAll = (...value) => {
    let total = 0;
    for (let item of value) {
        total += item;
    }
    return total;
};
console.log(sumAll(1, 2, 3, 4));
// Task 8: দুইটি array merge করো spread operator ব্যবহার করে।
let firstArray = [1, 2, 3];
let secondArray = [4, 5, 6];
let mergeArray = [...firstArray, ...secondArray];
console.log(mergeArray);
// Task 9: একটি number positive না negative তা ternary operator দিয়ে বের করো।
let numberType = (num) => num > 0 ? 'Positive' : "Negative";
console.log(numberType(5));
// Task 10: একটি variable undefined হলে default value print করো।
let userName = undefined;
console.log(userName ?? "Guest");
// Task 11: একটি unknown type variable declare করো এবং পরে type check করে string হলে print করো।
let unknownType = (inputText) => typeof inputText === "string" ? inputText : undefined;
console.log(unknownType("Hello"));
// Task 12: একটি TypeScript program বানাও যেখানে একজন user-এর নাম, বয়স, email, skills, আর active status থাকবে। এরপর সব তথ্য print করবে।
let userData = {
    name: "Amina",
    age: 22,
    email: "amina@email.com",
    skills: ["HTML", "CSS", "TypeScript"],
    active: true
};
console.log(`Name: ${userData.name}\nAge: ${userData.age}\nEmail: ${userData.email}\nSkills: ${userData.skills.join(', ')}\nActive: ${userData.active}`);
