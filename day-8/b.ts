import { runSolution } from '../utils.ts';

/** provide your solution as the return of this function */
export async function day8b(data: string[]) {
  const seed = data[0].split(" ")[1];
  const start = parseInt(data[1].split(" ")[2]);
  const length = parseInt(data[2].split(" ")[2]);

  let result = "";
  for (let i = 0; i < length; i++) {
    result += findCharacter(start - 1 + i, seed);
  }

  return result;
}

const findCharacter = (position: number, seed: string): string => {
  if (position < seed.length) {
    return seed[position];
  }

  let length = seed.length;

  let i = 0;
  for (; position > length - 1; i++) {
    length += i;
  }

  const newPosition = (i - 2) + (length - 1) - position;
  return findCharacter(newPosition, seed);
}

await runSolution(day8b);
