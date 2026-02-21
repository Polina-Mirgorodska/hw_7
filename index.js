let array = [1,2,3];
array[1]=10;
console.log(array);

const array1 = ["pink", "blue", "green"];
array1.push("red");
console.log(array1);

const number = [12,3,6,17,22];
let sum = 0;
for(let num of number){
    sum += num;
}
console.log(sum);

const numArray = [1,2,3,4,5];
for(let i=0; i < numArray.length; i += 1){
    console.log(numArray[i]);
}

const stringArray = ["Germany", "USA", "Ukraine", "France", "Italy"];
for(let i = 0; i < stringArray.length; i += 1){
    if(stringArray[i].length > 5){
        console.log(stringArray[i]);
    }
}

const array2 = [3,12,1,18,25,8,21,10,5,17];
let max = array2[0];

for (let i = 1; i < array2.length; i++) {
  if (array2[i] > max) {
    max = array2[i];
  }
}

console.log("Максимальне число:", max);


const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

for (let i = 0; i < numbers.length; i++) {
  if (numbers[i] % 2 === 0) {
    console.log(numbers[i]);
  }
}