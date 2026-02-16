let arr = [1, 2, 4, 5, 6];

let sum = 0;
for (let i = 0; i < arr.length; i++) {
    sum += arr[i];
}

let n = arr.length + 1; 
let expectedSum = n * (n + 1) / 2;

console.log(expectedSum - sum); // 3









