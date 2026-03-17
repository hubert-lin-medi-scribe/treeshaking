//#region src/utils-named.ts
var add = (a, b) => {
	console.log("MARKER_ADD");
	return a + b;
};
//#endregion
//#region src/entry-named.ts
console.log(add(1, 2));
//#endregion
