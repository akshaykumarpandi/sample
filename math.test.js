

// const {addition} = require('./math')
const add=require('./math');


test('checking the addition function',()=>{
    expect(add(10,20)).toBe(30);
})