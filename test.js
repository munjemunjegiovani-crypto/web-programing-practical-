let userName = "MunjeGio"
let age = 22

console.log(userName)
console.log(" My user name is " + userName + " and I am" + age)

function add(num1, num2){
    let sum = num1 + num2
    return sum;

}
console.log(add(4,5))

if(age >= 70){
    console.log("You are an old Man.")
} else if(age >= 18){
    console.log("You'r an Adolt")
}else{
    console.log("You are a child, minor.")
}

let newAge = 16
while(age<20){
    console.log("You are " + age + "Years old")
    newAge++

}

let amount = 10
do{
    console.log("The amount is" + amount)
    amount++
}while(amount < 15)
// for loop
for(let count =0; count < 6; count++) {
    console.log("The value of count is " + count)
}