const data=require("fs")
data.writeFileSync("hello.txt","hello Node.js")

data.appendFileSync("hello.txt","practice makes perfect")

const readData=data.readFileSync("hello.txt","utf-8")
console.log(readData)


