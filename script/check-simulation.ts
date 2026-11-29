import assert from 'node:assert/strict'
import { construction, execution, ingredients, money } from '../src/content.ts'
const milk=ingredients[0], chocolate=ingredients[2]
assert.equal(money(200),'$2.00')
assert.equal(construction([milk,chocolate]),'new ChocolateDecorator(new MilkDecorator(new Espresso()))')
assert.deepEqual(execution([milk,chocolate]).trace.map(x=>x.text),['ChocolateDecorator.cost() → beverage.cost()','MilkDecorator.cost() → beverage.cost()','Espresso.cost() → base price','Espresso returns $2.00','MilkDecorator returns $2.50','ChocolateDecorator returns $3.50'])
assert.equal(execution([milk,milk]).trace.at(-1)?.text,'MilkDecorator returns $3.00')
assert.equal(execution([milk,chocolate].slice(0,-1)).trace.at(-1)?.text,'MilkDecorator returns $2.50')
assert.equal(execution([]).trace.at(-1)?.text,'Espresso returns $2.00')
console.log('Simulation assertions passed.')
