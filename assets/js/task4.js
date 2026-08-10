const randNum = Math.floor(Math.random() * 20) + 1;
let guess = null;
do {
  guess = Number(prompt("Введіть ваше припущення"));
  if (guess - randNum >= -3 && guess - randNum <= 3) {
    console.log("Гаряче");
  } else {
    console.log("Холодно");
  }
} while (guess !== randNum);

console.log("Вітаю, ви вгадали число");
