import { runSolution } from '../utils.ts';

/** provide your solution as the return of this function */
export async function day5a(data: string[]) {
  let result = 0;
  const numbers : Record<number,boolean> = {};
  const buttons = data[0].split(' ');

  const allCombinations = cartesian_power(buttons, 3);

  allCombinations.forEach(combination => {
    let number = cook(0, combination[0]);
    number = cook(number, combination[1]);
    number = cook(number, combination[2]);

    if (!numbers[number]) {
      result += number;
      numbers[number] = true;
    }
  });

  return result;
}

const cook = (value: number, button: string): number => {
  // determine which operation it is and call it
  const buttonVal = button.substring(1, button.length - 1);
  // [bksp]
  if (buttonVal === 'bksp') {

    return Math.floor(value / 10);

  // [oct]
  } else if (buttonVal === 'oct') {

    return parseInt(value.toString(8));
  // [A->B]
  } else if (buttonVal.includes('-')) {

    const target = buttonVal.substring(0, buttonVal.indexOf('-'));
    const newValue = buttonVal.substring(buttonVal.indexOf('>') + 1);
    return parseInt(value.toString().replaceAll(target, newValue));

  // [/A]
  } else if (buttonVal.includes('/')) {

    const divisor = parseInt(buttonVal.substring(buttonVal.indexOf("/") + 1));
    return Math.floor(value / divisor);

  // [*A]
  } else if (buttonVal.includes('*')) {

    const multiplier = parseInt(buttonVal.substring(buttonVal.indexOf("*") + 1));
    return value * multiplier;

  // [A]
  } else {
    return parseInt(value.toString() + buttonVal);
  }
};

const cartesian_product = <T, U>(xs: T[], ys: U[]): (T | U)[][] => {
  const result: (T | U)[][] = [];

  for (let i = 0; i < xs.length; i++) {
    for (let j = 0; j < ys.length; j++) {
      result.push(([] as T[] | U[]).concat(xs[i], ys[j]));
    }
  }

  return result;
};

const cartesian_power = <T>(xs: T[], n: number): T[][] => {
  let result: T[][] = xs.map((x) => [x]);

  for (let i = 1; i < n; i++) {
    result = cartesian_product(result, xs) as T[][];
  }

  return result;
};

await runSolution(day5a);
