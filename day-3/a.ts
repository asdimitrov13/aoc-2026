import { runSolution } from '../utils.ts';

/** provide your solution as the return of this function */
export async function day3a(data: string[]) {
  let result = 0;
  data.forEach((row, i) => {
    [...row].forEach((col, j) => {
      if (col === "#") {
        result += countSquares(data, j, i);
      }
    })
  });
  return result;
}

const countSquares = (grid: string[], x: number, y: number) : number => {
  let squares = 0;
  for (let i = 1; x + i < grid.length && y + i < grid[0].length; i++) {
    if (grid[y][x + i] + grid[y + i][x] + grid[y + i][x + i] === "###") {
      squares++;
    }
  }

  return squares;
}

await runSolution(day3a);
