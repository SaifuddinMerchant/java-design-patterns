export const ingredients = [
 {name:'Milk',label:'Milk',price:50,color:'#e8dac1',icon:'◒'},
 {name:'Caramel',label:'Caramel',price:75,color:'#d69b53',icon:'◈'},
 {name:'Chocolate',label:'Chocolate',price:100,color:'#775143',icon:'▦'},
 {name:'WhippedCream',label:'Whipped cream',price:60,color:'#fff8e9',icon:'☁'},
]
export type Ingredient = typeof ingredients[number]
export const money=(n:number)=>`$${(n/100).toFixed(2)}`
export const construction=(layers:Ingredient[])=>layers.reduce((code,x)=>`new ${x.name}Decorator(${code})`,'new Espresso()')
export function execution(layers:Ingredient[]) {
 const objects=[...layers.map((x,i)=>({name:x.name+'Decorator',id:i,price:x.price})).reverse(),{name:'Espresso',id:-1,price:200}]
 let subtotal=0
 return {objects,trace:[...objects.map(x=>({id:x.id,text:`${x.name}.cost() → ${x.id===-1?'base price':'beverage.cost()'}`})),...[...objects].reverse().map(x=>{subtotal+=x.price;return {id:x.id,text:`${x.name} returns ${money(subtotal)}`}})]}
}
export const participants=[['Component','Beverage','The common cost() interface.'],['Concrete component','Espresso','The original object, priced at $2.00.'],['Decorator','BeverageDecorator','Holds a Beverage reference and implements Beverage.'],['Concrete decorators','Milk, Caramel, Chocolate, WhippedCream','Delegate to the wrapped beverage and add a price.'],['Client','CoffeeDemo','Composes the wrappers and calls cost().']]
export const javaSource=(layers:Ingredient[])=>`interface Beverage {\n    double cost();\n}\n\nclass Espresso implements Beverage {\n    public double cost() { return 2.00; }\n}\n\nabstract class BeverageDecorator implements Beverage {\n    protected final Beverage beverage;\n    BeverageDecorator(Beverage beverage) {\n        this.beverage = beverage;\n    }\n}\n\n${ingredients.map(x=>`class ${x.name}Decorator extends BeverageDecorator {\n    ${x.name}Decorator(Beverage beverage) { super(beverage); }\n    public double cost() { return beverage.cost() + ${(x.price/100).toFixed(2)}; }\n}`).join('\n\n')}\n\npublic class CoffeeDemo {\n    public static void main(String[] args) {\n        Beverage coffee = ${construction(layers)};\n        System.out.printf("$%.2f%n", coffee.cost());\n    }\n}`
