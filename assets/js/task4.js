const randNum = Math.floor(Math.random() * 20) + 1;
let guess = null;
do {
  guess = Number(prompt("Введіть ваше припущення"));
} while (guess !== randNum);

console.log("Вітаю, ви вгадали число");
