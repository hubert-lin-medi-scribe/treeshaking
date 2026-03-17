//#region src/utils-default.ts
var add = (a, b) => {
	console.log("MARKER_ADD");
	return a + b;
};
var subtract = (a, b) => {
	console.log("MARKER_SUBTRACT");
	return a - b;
};
var multiply = (a, b) => {
	console.log("MARKER_MULTIPLY");
	return a * b;
};
var divide = (a, b) => {
	console.log("MARKER_DIVIDE");
	return a / b;
};
var utils = {
	add,
	subtract,
	multiply,
	divide
};
//#endregion
//#region src/entry-default.ts
console.log(utils.add(1, 2));
//#endregion
