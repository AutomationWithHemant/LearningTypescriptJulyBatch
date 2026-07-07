//Premitive data types - string, number, boolean - true/false, bigNumber,null and undefined,ignore this Symbol
//variables
let TextMessage: string = "Hello Hemant" //dynamic
const baseUrl: string = "https://www.journeytoautomation.org" //static
var names: string = "We are learning typescript"

let isSuccess: boolean = true
let studentContactNumber: number = 342342342
let bigNumber: bigint = 34242423424234234324234234n
let empty:null = null
let missing: undefined = undefined

console.log(TextMessage)
console.log(baseUrl)
console.log(missing)
console.log(bigNumber)

TextMessage = "Lets connect in the session"

console.log("--------")
console.log(TextMessage)
//baseUrl = "testhemant.com" //
console.log(baseUrl)

let flexible: any = 43
flexible = "now i am a string"
flexible = true
flexible.fakeMethod()


