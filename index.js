// Program to remove all falsy values from an array

function removeFalsy(arr) {
    return arr.filter(Boolean);
}

const values = [10, "", false, 23, null, 0, "JavaScript", undefined, NaN, 45];

const cleanedArray = removeFalsy(values);

console.log("Original array:", values);
console.log("Cleaned array (no falsy values):", cleanedArray);
