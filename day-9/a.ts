import { runSolution } from '../utils.ts';

/** provide your solution as the return of this function */
export async function day9a(data: string[]) {
  const grid: string[][] = [];

  data.forEach(line => {
    grid.push(line.split(""));
  });

  // F J L 7 - |
  let changed = true;
  while(changed) {
    changed = false;
    for (let i = 0; i < grid.length; i++) {
      for (let j = 0; j < grid[i].length; j++) {
        if (grid[i][j] === ".") {
          let left, right, up, down;

          if (j > 0 && [".", "F", "L", "-"].includes(grid[i][j - 1])) {
            left = grid[i][j - 1];
          }
          if (j < grid[i].length - 1 && [".", "7", "J", "-"].includes(grid[i][j + 1])) {
            right = grid[i][j + 1];
          }
          if (i > 0 && [".", "F", "7", "|"].includes(grid[i - 1][j])) {
            up = grid[i - 1][j];
          }
          if (i < grid.length - 1 && [".", "J", "L", "|"].includes(grid[i + 1][j])) {
            down = grid[i + 1][j];
          }


          if ((left && right && !up && !down) || (left && ["F", "L", "-"].includes(left) && right && ["J", "7", "-"].includes(right))) {
            grid[i][j] = "-";
            changed = true;
          } else if ((left && up && !right && !down) || (left && ["F", "L", "-"].includes(left) && up && ["F", "7", "|"].includes(up))) {
            grid[i][j] = "J";
            changed = true;
          } else if ((left && down && !right && !up) || (left && ["F", "L", "-"].includes(left) && down && ["L", "J", "|"].includes(down))) {
            grid[i][j] = "7";
            changed = true;
          } else if ((right && up && !left && !down) || (right && ["J", "7", "-"].includes(right) && up && ["F", "7", "|"].includes(up))) {
            grid[i][j] = "L";
            changed = true;
          } else if ((right && down && !left && !up) || (right && ["J", "7", "-"].includes(right) && down && ["L", "J", "|"].includes(down))) {
            grid[i][j] = "F";
            changed = true;
          } else if ((up && down && !left && !right) || (up && ["F", "7", "|"].includes(up) && down && ["L", "J", "|"].includes(down))) {
            grid[i][j] = "|";
            changed = true;
          }
        }
      }
    }
  }

  return calculateCost(grid);
}

const calculateCost = (grid: string[][]): number => {
  let cost = 0;
  const costs: Record<string, number> = {
    "|": 2,
    "-": 3,
    "F": 5,
    "7": 7,
    "L": 11,
    "J": 13
  }
  for (let i = 0; i < grid.length; i++) {
    for (let j = 0; j < grid[i].length; j++) {
      
      if (!["#", "."].includes(grid[i][j])) {
        const positionFactor = 1 + i + j * 1000;
        cost += positionFactor * costs[grid[i][j]];
      }
    }
  }

  return cost;
}



await runSolution(day9a);
