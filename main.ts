/**
 * @author: Zachary Fowler
 * @version: 1.0.0
 * @date: 2025-11-17
 * @fileoverview: This file calculates certain costs of a meal at a restaurant
 */

// assign variables and constants
let cost: number = 315.99
let people: number = 5
const HST: number = 0.13
const TIP: number = 0.15

// INPUT - no input

// PROCESS
// calculate the cost of tax alone
let taxCost: number = cost * HST

// calculate the cost of tip alone
let tipCost: number = cost * TIP

// calculate total cost
let totalCost: number = cost + tipCost + taxCost

// calculate cost per person
let personCost: number = totalCost / people

// OUTPUT
console.log("The subtotal of the meal is: " + cost)
console.log("The tax amount of the meal is: " + taxCost)
console.log("The tip amount of the meal is: " + tipCost)
console.log("The total cost of the meal is: " + totalCost)
console.log("The total cost per person is: " + personCost)

console.log("\nDone.")