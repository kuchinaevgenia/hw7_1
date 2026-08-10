const num1 = Number(prompt("Введіть перше число"));
const num2 = Number(prompt("Введіть друге число"));

const min = num1 < num2 ? num1 : num2;
const max = num1 > num2 ? num1 : num2;

let sum = 0;
for (let i = min; i <= max; i++) {
  sum += i;
}

console.log(`Сума чисел від ${min} до ${max}: ${sum}`);
