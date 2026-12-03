import { runSolution } from '../utils.ts';

/** provide your solution as the return of this function */
export async function day3b(data: string[]) {
  let result = 0;
  data.forEach((row, i) => {
    [...row].forEach((col, j) => {
      if (col === '#') {
        result += countSquares(data, j, i);
      }
    });
  });
  return result;
}

const countSquares = (grid: string[], x: number, y: number): number => {
  let squares = 0;
  // count easy squares
  for (let i = 1; x + i < grid.length && y + i < grid[0].length; i++) {
    if (grid[y][x + i] + grid[y + i][x] + grid[y + i][x + i] === '###') {
      squares++;
    }
  }

  // count hard squares
  for (let i = 1; y + i < grid.length; i++) {
    for (let j = 1; x - i >= 0 && x + j < grid[0].length && y + i + j < grid.length; j++) {
      if (grid[y + i][x + j] + grid[y + i + j][x + j - i] + grid[y + j][x - i] === '###') {
        squares++;
      }
    }
  }

  return squares;
};

await runSolution(day3b);
