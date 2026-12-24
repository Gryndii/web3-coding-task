// 1. Change every lowercase i that refers to yourself in the sentence below to an uppercase I.
//    Careful not to change the i inside other words (like pair).
//    Expected: When I went to the mall I bought a pair of shoes.
var sentence = "When i went to the mall i bought a pair of shoes.";

const replaceToI = (str) => {
  const result = str.split("");

  for (let i = 0; i < result.length; i++) {
    if (
      result[i] === "i" &&
      (i === 0 || result[i - 1] === " ") &&
      (i === result.length - 1 || result[i + 1] === " ")
    ) {
      result[i] = "I";
    }
  }

  return result.join("");
};

console.log(replaceToI(sentence));

// 2. Count how many times the letter a appears in the text below. Count both upper and lower case A's.
//    Expected: 13
var text = "A lazy cat sat on a warm mat and Anna ate an apple.";

const countA = (str) => {
  let count = 0;

  for (let char of str) {
    if (char === "a" || char === "A") {
      count++;
    }
  }

  return count;
};

console.log(countA(text));
