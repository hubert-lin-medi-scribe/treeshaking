const add = (a: number, b: number): number => {
  console.log("MARKER_ADD");
  return a + b;
};

const subtract = (a: number, b: number): number => {
  console.log("MARKER_SUBTRACT");
  return a - b;
};

const multiply = (a: number, b: number): number => {
  console.log("MARKER_MULTIPLY");
  return a * b;
};

const divide = (a: number, b: number): number => {
  console.log("MARKER_DIVIDE");
  return a / b;
};

const utils = { add, subtract, multiply, divide };

export default utils;
