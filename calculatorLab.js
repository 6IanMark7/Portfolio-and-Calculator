
//CALCULATOR MENU PAGE
function calculatorMenuPage() {
    console.log(`\n Hello and Welcome to my Calculator app.
     \n**********Below are Options to choose from to access the Calculator Operations**********
            \n\t\t 1. Addition (Press '+').
            \n\t\t 2. Subtraction (Press '-').
            \n\t\t 3. Multiplication (Press '*').
            \n\t\t 4. Division (Press '/').
            \n\t\t 4. View your previous operations (Press 'V').
            \n\t\t 4. Exit Menu (Press 'Q').

    `)
}
//CALCULATOR FUNCTIONS 
    
function addNums(x, y) {     
     return x+y;
}      
function subtractNums(x, y) {    
    return x-y;
}    
function multiplyNums(x, y) {
    return x*y;
}    
function divideNums(x, y) {      
    return x / y;
} 

let operand_1; let isOperation; let operand_2;
    let symbol = '=';  let result; 

//OPERATORS AND VALUES ARRAYS
let op_1Arr = []; let isOpArr = []; let op_2Arr = []; let resultArr = [];

function consoleMath() {

    resultArr.push(result);
        console.log(`${operand_1} ${isOperation} ${operand_2} = ${result}`);
}

function historyArray() {

    for (let i = 0; i < isOpArr.length; i++){

        console.log(`${op_1Arr[i]} ${isOpArr[i]} ${op_2Arr[i]} ${symbol} ${resultArr[i]}`);  
    }    
}
//BEGINNING A DO-WHILE LOOP  
    do {
        calculatorMenuPage();
            isOperation = prompt("What operation would you like to perform?"); 

        if (isOperation === 'V'||isOperation === 'v') {
            console.log(`Your Operation history is: `);
                historyArray();

            continue;
        }
        if (isOperation === 'Q' ||isOperation === 'q') {
            console.log(` Happy Coding! `);

            break;
        }
        if (!['+', '-', '*', '/'].includes(isOperation)) {
            console.log(`Invalid Input`);
                holdThisArrays.push(`Invalid Input`);

            continue;       
        }
        //VALUES' PROMPTS
        operand_1 = parseFloat(prompt("Input First Value"));
        operand_2 = parseFloat(prompt("Input Second Value"));

        //PUSH OPERATORS AND VALUES TO THEIR SPECIFIC ARRAYS
        op_1Arr.push(operand_1);    isOpArr.push(isOperation);  op_2Arr.push(operand_2);

        if (isOperation === null || isOperation === "") {
            console.log(`You\'ve not input a Value`);
                holdThisArrays.push(`No Input`);

            continue;
        }
        else if (isOperation === '+') {
            result = addNums(operand_1, operand_2);
                consoleMath();
        
            continue;
        }
        else if (isOperation === '-') {
            result = subtractNums(operand_1, operand_2);
                consoleMath();
            
            continue;
        }
        else if (isOperation === '*') {
            result = multiplyNums(operand_1, operand_2);
                consoleMath();
            
            continue;
        }
        else if (isOperation === '/') {
            result = divideNums(operand_1, operand_2);
                consoleMath();

            continue;
        }
    } while (true); 
