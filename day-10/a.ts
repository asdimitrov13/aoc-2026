import { runSolution } from '../utils.ts';

/** provide your solution as the return of this function */
export async function day10a(data: string[]) {
  const grids = data.join("\n").split("\n\n");

  let result = 1;

  grids.forEach(gridS => {
    const grid = gridS.split("\n");
    const robots = find(grid, "@");
    const shelters = find(grid, "S");

    let instructions = 0;
    robots.forEach(([startX, startY], i) => {
      const visited: Record<string, boolean> = {}
      const openList: [number, number, number][] = [[startX, startY, 0]];

      let distance = 0;
      while(openList.length) {
        const [currentX, currentY, distance] = openList.shift()!;

        if (grid[currentY][currentX] === "S") {
          instructions += distance;
          break;
        }

        visited[`${currentX},${currentY}`] = true;

        // up
        if (grid[currentY - 1][currentX] !== "#" && !visited[`${currentX},${currentY - 1}`]) {
          openList.push([currentX, currentY - 1, distance + 1]);
        }
        // right
        if (grid[currentY][currentX + 1] !== "#" && !visited[`${currentX + 1},${currentY}`]) {
          openList.push([currentX + 1, currentY, distance + 1]);
        }
        // down
        if (grid[currentY + 1][currentX] !== "#" && !visited[`${currentX},${currentY + 1}`]) {
          openList.push([currentX, currentY + 1, distance + 1]);
        }
        // left
        if (grid[currentY][currentX - 1] !== "#" && !visited[`${currentX - 1},${currentY}`]) {
          openList.push([currentX - 1, currentY, distance + 1]);
        }
      }
    });
    result *= instructions;
  });

  return result;
}

const find = (grid: string[], searchSymbol: string): [number, number][] => {
  const robots: [number, number][] = [];
  for (let i = 1; i < grid.length - 1; i++) {
    for (let j = 1; j < grid[i].length - 1; j++) {
      if (grid[i][j] === searchSymbol) {
        robots.push([j, i]);
      }
    }
  }

  return robots;
}

await runSolution(day10a);
