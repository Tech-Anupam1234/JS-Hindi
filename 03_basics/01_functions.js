function sayMyName() {
  console.log("A");
  console.log("N");
  console.log("U");
  console.log("P");
  console.log("A");
  console.log("M");
}
// sayMyName()

//parameters
function addTwoNumbers(num1, num2) {
  let result = num1 + num2;
  return result;
}
// arguments
const result = addTwoNumbers(5, 10);
// console.log("Result: ", result);

function loginUserMessage(username = "Sam") {
  if (!username) {
    // console.log("Please enter a valid username");
    return;
  }
  return `${username} just logged in`;
}
// console.log(loginUserMessage("Anupam"));
// console.log(loginUserMessage("Anupam"));

//2.functions with objects and arrays
function calculateCartPrice(num1) {
  return num1 * 70;
}

//rest operator
function calculateCartPrice(...num1) {
  return num1;
}
console.log(calculateCartPrice(100, 200, 300, 400, 500));

//handle objects

const user = {
  username: "Anupam",
  price: 1000,
};

function handleObject(anyobject) {
  console.log(
    `Username is ${anyobject.username} and price is ${anyobject.price}`,
  );
}
handleObject(user);



