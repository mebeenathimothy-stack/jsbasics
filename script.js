document.write("hello world!")
console.log("this is my page")
console.warn("warning")
console.error("error")

//variable declaration
/*
these
are
comments
*/
//let const var

let name1="mebee"
console.log(name1)
let salary=50000
console.log(salary)
console.log(typeof(salary))

salary =90000
console.log(salary)

const pi=3.14
console.log(pi)

// cannot reassign a const value
//pi=3.1418
//console.log(pi)

var isvalid =false
console.log(isvalid)

var isvalid =true
console.log(isvalid)

let myage
console.log(myage)

console.log(100+200)
console.log(100-200)
console.log(100*200)
console.log(100/200)

console.log(10%5) //modulus operator
console.log(5**2) //exponent

let a=10
let b=20
let c

c=a+b
console.log(`sum of ${a} and ${b} is ${c}`)

c=a++
console.log(c)

let d
d =++a
console.log(d)

let x = 5
// x =x+5 
x+=5
console.log(x)

let y = 20
// y =y-20
y-=20
console.log(y)

//logical operators
// OR || AND && NOT!
let flag1=true
let flag2=false
//comparison operator
console.log(flag1==flag2) //value comaprison
console.log(flag1===flag2) //value and type comparison

console.log((flag1!=flag2) || (2<3))
console.log((flag1!=flag2) && (2<3))

//conditional statements

if (5>3){
    console.log("5 is greater than 3")
}
else if(5==3){
    console.log("5 is equal to 3")
}
else{
    console.log("5 is equal to 3")
}
let time = new Date().getHours()
console.log(time)
if(time<12){
    console.log("good morning")
}
else if(time<=18){
     console.log("good evening")
}
else{
    console.log("good night")
}

//loops
let sum=0
for(let i=0;i<=10;i++){
    sum+=i
}
console.log(sum)

let product=0
for(let i=0;i<=10;i++){
    product*=i
}
console.log(product)

//reference type
//object
let student ={
    name:"mebee",
    age:20,
    hobby:"reading"
}

console.log(student)
console.log(student.name)
console.log(student.age)

const exam ={
    subject:"english",
    mark:90,
    grade:"A+"
}
console.log(exam)
console.log(exam.subject)
console.log(exam.mark)
console.log(exam.grade)

//function
function add(){
    let a=10
let b=20
let c

c=a+b
console.log(`sum of ${a} and ${b} is ${c}`)
}

//funtion call
add()
function addnumbers(num1,num2){
    return num1+num2
}

let result =addnumbers(45,34)
console.log(result)
console.log(addnumbers(40,30))

//Arrays
let seasons =["winter","summer","rainy"]
console.log(seasons)
console.log(seasons[0])
console.log(seasons[1])
console.log(seasons[2])

for(let i=0;i<seasons.length;i++){
    console.log(seasons[i])
}