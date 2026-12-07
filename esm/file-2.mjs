import a from "./file-1.mjs";
import {b as value} from "./file-3.mjs";
import {sum} from "../Utils/utility.mjs"

console.log("The number is", a + value);
console.log("The sum is : ",sum (a, value));