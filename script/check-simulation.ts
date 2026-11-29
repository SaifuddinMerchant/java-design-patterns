import assert from 'node:assert/strict'
import { construction, execution, ingredients, money } from '../src/content.ts'
import { execution as singletonExecution, javaSource } from '../src/singletonContent.ts'
const milk=ingredients[0], chocolate=ingredients[2]
assert.equal(money(200),'$2.00')
assert.equal(construction([milk,chocolate]),'new ChocolateDecorator(new MilkDecorator(new Espresso()))')
assert.deepEqual(execution([milk,chocolate]).trace.map(x=>x.text),['ChocolateDecorator.cost() → beverage.cost()','MilkDecorator.cost() → beverage.cost()','Espresso.cost() → base price','Espresso returns $2.00','MilkDecorator returns $2.50','ChocolateDecorator returns $3.50'])
assert.equal(execution([milk,milk]).trace.at(-1)?.text,'MilkDecorator returns $3.00')
assert.equal(execution([milk,chocolate].slice(0,-1)).trace.at(-1)?.text,'MilkDecorator returns $2.50')
assert.equal(execution([]).trace.at(-1)?.text,'Espresso returns $2.00')

const shared = singletonExecution(['Checkout', 'Billing'], 'lazy', 'eu-west')
assert.equal(shared.created, true)
assert.deepEqual(shared.trace.map(step => step.text), [
  'Checkout calls AppConfig.getInstance()',
  'private AppConfig() → instance #1',
  'Checkout receives instance #1',
  'Billing calls AppConfig.getInstance()',
  'instance #1 already exists — constructor skipped',
  'Billing receives instance #1',
  'every request returned instance #1',
  'setRegion("eu-west") on instance #1',
  'Checkout.getRegion() → eu-west',
  'Billing.getRegion() → eu-west',
])
assert.equal(singletonExecution(['Checkout', 'Checkout'], 'lazy', 'us-east').trace.filter(step => step.focus === 'construct').length, 1)
const eager = singletonExecution([], 'eager', 'us-east')
assert.equal(eager.created, true)
assert.equal(eager.trace[0]?.text, 'class initialization runs new AppConfig() → instance #1')
assert.equal(eager.trace.some(step => step.text.includes('getRegion')), false)
const untouched = singletonExecution([], 'lazy', 'ap-south')
assert.equal(untouched.created, false)
assert.equal(untouched.region, null)
assert.match(untouched.trace[0]?.text ?? '', /has not run/)
const removed = singletonExecution(['Checkout', 'Billing'].slice(0, -1), 'lazy', 'ap-south')
assert.equal(removed.trace.at(-1)?.text, 'Checkout.getRegion() → ap-south')
assert.equal(removed.trace.some(step => step.text.startsWith('Billing')), false)
const enumerated = singletonExecution(['Audit'], 'enum', 'ap-south')
assert.equal(enumerated.trace[0]?.text, 'Audit calls AppConfig.INSTANCE')
assert.equal(enumerated.trace[1]?.text, 'enum constant initializes instance #1')
assert.match(javaSource(['Checkout'], 'lazy', 'eu-west'), /static final AppConfig INSTANCE = new AppConfig\(\)/)
assert.match(javaSource(['Checkout'], 'lazy', 'eu-west'), /private AppConfig\(\) \{\}/)
assert.match(javaSource(['Checkout'], 'lazy', 'eu-west'), /Holder/)
assert.equal(javaSource(['Checkout'], 'enum', 'eu-west').includes('getInstance'), false)
assert.match(javaSource(['Checkout', 'Billing'], 'eager', 'eu-west'), /checkout == billing/)
assert.match(javaSource(['Checkout', 'Checkout'], 'lazy', 'us-east'), /checkout2 = AppConfig.getInstance\(\)/)
assert.match(javaSource([], 'eager', 'us-east'), /nobody has asked yet/)
console.log('Simulation assertions passed.')
