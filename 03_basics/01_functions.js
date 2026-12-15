function sayMyName(){
    console.log("A");
    console.log("N");
    console.log("U");
    console.log("P");
    console.log("A");
    console.log("M");

}
sayMyName()

//parameters 
function addTwoNumbers(num1, num2){
    let result = num1 + num2;
    return result;
}
// arguments
const result = addTwoNumbers(5, 10);
console.log("Result: ", result);

function loginUserMessage(username="Sam"){
    if(!username){
        console.log("Please enter a valid username");
        return;
    }
    return `${username} just logged in`;
}
// console.log(loginUserMessage("Anupam"));
console.log(loginUserMessage("Anupam"));