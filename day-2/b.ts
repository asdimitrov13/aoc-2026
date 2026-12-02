import { runSolution } from '../utils.ts';
import { calculateMoves } from './a.ts';

/** provide your solution as the return of this function */
export async function day2b(data: string[]) {

  let rearranged = "";

  const red = [...data[0]].filter(colour => colour === "r");
  rearranged += "r".repeat(red.length);
  const violet = [...data[0]].filter(colour => colour === "v");
  rearranged += "v".repeat(violet.length);
  const blue = [...data[0]].filter(colour => colour === "b");
  rearranged += "b".repeat(blue.length);
  const green = [...data[0]].filter(colour => colour === "g");
  rearranged += "g".repeat(green.length);
  const yellow = [...data[0]].filter(colour => colour === "y");
  rearranged += "y".repeat(yellow.length);
  const orange = [...data[0]].filter(colour => colour === "o");
  rearranged += "o".repeat(orange.length);

  
  let result = calculateMoves(rearranged);

  return result;
}

await runSolution(day2b);
