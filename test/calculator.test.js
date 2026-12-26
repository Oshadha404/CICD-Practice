const test = require("node:test");
const assert = require("node:assert/strict");
const { add, subtract, multiply, divide, power } = require("../src/calculator");

test("add returns the sum", () => {
  assert.equal(add(2, 3), 5);
});

test("subtract returns the difference", () => {
  assert.equal(subtract(7, 4), 3);
});

test("multiply returns the product", () => {
  assert.equal(multiply(6, 7), 42);
});

test("divide returns the quotient", () => {
  assert.equal(divide(20, 4), 5);
});

test("divide rejects zero", () => {
  assert.throws(() => divide(10, 0), /Cannot divide by zero/);
});

test("power returns exponentiation", () => {
  assert.equal(power(2, 8), 256);
});
