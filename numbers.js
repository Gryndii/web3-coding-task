// 1. Print every number between 20 and 100 (inclusive) that is divisible by 3.
//    Expected: 21, 24, 27 ... 99 (27 numbers)
for (let i = 20; i <= 100; i++) {
  if (i % 3 === 0) {
    console.log(i);
  }
}

// 2. Find the class average of the following test scores, rounded to one decimal place.
//    Expected: 85.4
var scores = [88, 84, 100, 92, 70, 76, 76, 84, 86, 98];

const average =
  scores.reduce((acc, item) => {
    acc += item;

    return acc;
  }, 0) / scores.length;

const roundedAverage = Math.round(average * 10) / 10;

console.log(roundedAverage);
