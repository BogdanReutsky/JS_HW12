console.log("завдання 1");

const user = {
    hobby: "football",
    premium: true,
}
user.mood = "happy"
user.hobby = "skydiving"
user.premium = false

const k = Object.keys(user)
console.log(k);
for(let i of k){
    console.log(i, user[i]);
    
}
console.log(user);


console.log("завдання 2");


const objA = {
    hobby: "football",
    premium: true,
    mood: "happy",
    age: 35,
}
const countProps = obj => {
let key = Object.keys(obj)
return key.length
}

console.log(countProps(objA));



console.log("завдання 3");

const employees = {
    User1: 25,
    User2: 5,
    User3: 60,
    User4: 64,
}

function findBestEmployee(employees){
let bestName = "";
let maxTask = 0;
const entries = Object.entries(employees);
for(const i of entries){
    if(i[1] > maxTask){
        maxTask = i[1]
        bestName = i[0]
    } 
}
return `${bestName}: ${maxTask}`
}

console.log(findBestEmployee(employees));

console.log("завдання 4");

const employees2 = {
    User1: 5500,
    User2: 6500,
    User3: 7000,
    User4: 8000, 
}

function countTotalSalary(employees){
const values = Object.values(employees)
let total = 0
for(const i of values){
    total += i
}
return total
}

console.log(countTotalSalary(employees2));

console.log("Завдання 5");

const products1 = [
  { name: "Apple", price: 50, category: "Fruits" },
  { name: "Carrot", price: 20, category: "Vegetables" },
  { name: "Banana", price: 30, category: "Fruits" },
  { name: "Potato", price: 15, category: "Vegetables" },
];


function getAllPropValues(arr, prop){
const newArr = []
for(const item of arr){
    if(prop in item){
        newArr.push(item[prop])
    }
}

return newArr
}

console.log(getAllPropValues(products1, "name"));

console.log("Завдання 6");

const products = [
  { name: "Apple", price: 50, quantity: 5 },
  { name: "Carrot", price: 20, quantity: 10 },
  { name: "Banana", price: 30, quantity: 7 },
  { name: "Potato", price: 15, quantity: 20 },
];

function calculateTotalPrice(allProdcuts, productName){
for(const item of allProdcuts){
    if(item.name === productName){
        return item.price * item.quantity
    }
}
}

console.log(calculateTotalPrice(products, "Potato"));
