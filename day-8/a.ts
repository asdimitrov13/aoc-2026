import { runSolution } from '../utils.ts';

/** provide your solution as the return of this function */
export async function day8a(data: string[]) {
  const seed = data[0].split(" ")[1];
  const start = parseInt(data[1].split(" ")[2]);
  const length = parseInt(data[2].split(" ")[2]);

  let password = seed;

  let step = 1;
  while (password.length < start + length) {
    password = password + password.substring(step - 1, step - 1 + step).split("").reverse().join("");
    step++;
  }
  return password.substring(start - 1, start - 1 + length);
}

await runSolution(day8a);
