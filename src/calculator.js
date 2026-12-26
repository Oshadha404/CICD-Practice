function toNumber(value) {
  if (typeof value === "number") {
    return value;
  }

  if (typeof value === "string" && value.trim() !== "") {
    const number = Number(value);
    if (!Number.isNaN(number)) {
      return number;
    }
  }

  throw new TypeError("All arguments must be numbers");
}

function add(a, b) {
  return toNumber(a) + toNumber(b);
}

function subtract(a, b) {
  return toNumber(a) - toNumber(b);
}

function multiply(a, b) {
  return toNumber(a) * toNumber(b);
}

function divide(a, b) {
  const dividend = toNumber(a);
  const divisor = toNumber(b);

  if (divisor === 0) {
    throw new RangeError("Cannot divide by zero");
  }

  return dividend / divisor;
}

function power(a, b) {
  return toNumber(a) ** toNumber(b);
}

module.exports = { add, subtract, multiply, divide, power };
