import { runSolution } from '../utils.ts';

import { pathToFileURL } from 'node:url';

/** provide your solution as the return of this function */
export async function day2a(data: string[]) {
  
  return calculateMoves(data[0]);
}

export const calculateMoves = (instructions: string) : number => {
  const colours = "roygbv"
  let position = 0;

  let moves = 0;

  instructions.split("").forEach(instruction => {
    moves += calculateNextMove(position, instruction);
    position = colours.indexOf(instruction);
  });
  return moves;
}

const calculateNextMove = (position: number, instruction: string) : number =>  {
  const colours = "roygbv"

  if (position === colours.indexOf(instruction)) return colours.length;

  return (colours.length - (position - colours.indexOf(instruction))) % colours.length;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href + ".ts") {
  await runSolution(day2a);
}
