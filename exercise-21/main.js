// reduce multiply

const numbers = [1,2,3,4,5,6];
const multi = numbers.reduce((total, num)=> total * num, 1);
console.log("Numbers is : " + multi);