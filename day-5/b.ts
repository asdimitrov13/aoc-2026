import { runSolution } from '../utils.ts';

/** provide your solution as the return of this function */
export async function day5b(data: string[]) {
  let result = 0;
  const numbers: Record<number, boolean> = {};
  const buttons = data[0].split(' ');
  const cache: Record<string, boolean> = {};

  // dfs(0, buttons[0], buttons, numbers, cache);
  const queue: string[] = [`${0},${buttons[0]}`];
  while (queue.length) {
    const next = queue.pop();
    const value = parseInt(next!.split(',')[0]);
    const button = next!.split(',')[1];

    const newValue = cook(value, button);

    for (let i = 0; i < buttons.length; i++) {
      if (!cache[`${newValue},${buttons[i]}`] && newValue < 10000) {
        queue.push(`${newValue},${buttons[i]}`);
        cache[`${value},${button}`] = true;
        numbers[value] = true;
      }
    }
  }

  return Object.keys(numbers)
    .map((n) => parseInt(n))
    .reduce((acc: number, curr: number) => acc + curr, 0);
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
    const divisor = parseInt(buttonVal.substring(buttonVal.indexOf('/') + 1));
    return Math.floor(value / divisor);

    // [*A]
  } else if (buttonVal.includes('*')) {
    const multiplier = parseInt(
      buttonVal.substring(buttonVal.indexOf('*') + 1),
    );
    return value * multiplier;

    // [A]
  } else {
    return parseInt(value.toString() + buttonVal);
  }
};

await runSolution(day5b);

// check if number and button are in cache, if so then abort
// if they aren't, add them in and call dfs with new number and any other button
