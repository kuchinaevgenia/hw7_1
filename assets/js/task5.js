let steps = 0;
let sum = 0;

while (steps !== "стоп" && steps !== null) {
  sum += Number(steps);
  steps = prompt('Введіть кількість кроків або "стоп" для виходу');
}

console.log('Загальна сума кроків: ', sum)
