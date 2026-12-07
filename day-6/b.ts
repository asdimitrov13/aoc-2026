import { start } from 'node:repl';
import { runSolution } from '../utils.ts';

/** provide your solution as the return of this function */
export async function day6b(data: string[]) {
  const connections: Record<string, string[]> = {};
  const lights: string[] = [];
  data.forEach(line => {
    const [id, ids] = line.split("-");
    if (!lights.includes(id)) {
      lights.push(id);
    }

    if (!connections[id]) {
      connections[id] = [];
    }

    ids.split(",").forEach(light => {

      addConnection(id, light, connections);
    });
  });

  // const diamond1 = getDiamond(47, 30, 25);
  // const diamond2 = getDiamond(29, 59, 22);
  // const diamond3 = getDiamond(56, 35, 29);

  // diamond1.forEach(point => {
  //   if (diamond2.includes(point) && diamond3.includes(point)) {
  //     console.log(point);
  //   }
  // });

  const knownLights = ["1", "2", "3"];
  const knownCoords: [number, number][] = [[47, 30], [29, 59], [56, 35]];

  
  let coordinates = "";
  for (let i = 0; i < lights.length; i++) {
    const light = lights[i];
    const coords = findLight(light, knownLights, knownCoords, connections);

    if (coords.length === 1) {
      knownLights.push(light);
      knownCoords.push([parseInt(coords[0].split(",")[0]), parseInt(coords[0].split(",")[1])]);
      if (findLight("2026", knownLights, knownCoords, connections).length === 1) {
        coordinates = findLight("2026", knownLights, knownCoords, connections)[0];
        break;
      }
    }
  };

  return coordinates;
}

const findLight = (light: string, knownLights: string[], knowCoords: [number, number][], connections: Record<string, string[]>): string[] => {
  // const distance1 = getDistance("1", light, connections);
  // const distance2 = getDistance("2", light, connections);
  // const distance3 = getDistance("3", light, connections);
  const distances: number[] = [];
  knownLights.forEach(l => {
    distances.push(getDistance(l, light, connections));
  });

  // const diamond1 = getDiamond(47, 30, distance1);
  // const diamond2 = getDiamond(29, 59, distance2);
  // const diamond3 = getDiamond(56, 35, distance3);
  const diamonds: string[][] = [];
  knowCoords.forEach(([x, y], i) => {
    diamonds.push(getDiamond(x, y, distances[i]))
  })

  let candidates: string[] = diamonds[0];
  // diamond1.forEach(point => {
  //   if (diamond2.includes(point) && diamond3.includes(point)) {
  //     candidates.push(point);
  //   }
  // });
  for (let i = 1; i < diamonds.length; i++) {
    candidates = diamonds[i].filter(d => candidates.includes(d));
  };

  return candidates;
}

const getDistance = (light1: string, light2: string, connections: Record<string, string[]>): number => {
  const openList: [string, number][] = [[light1, 0]];
  const visited: Record<string, number> = {};
  while (openList.length) {
    const [light, distance] = openList.shift()!;
    if (light === light2) {
      return distance;
    } else if (!visited[light]) {
      visited[light] = distance;
      connections[light].forEach(neighbour => {
        if (visited[neighbour] === undefined) {
          openList.push([neighbour, distance + 1]);
        }
      });
    }
  }

  return -1;
}

const getDiamond = (startX: number, startY: number, distance: number): string[] => {
  const diamond = [];

  let x = startX + distance;
  let y = startY;
  for (; x > startX; x--, y++) {
    diamond.push(`${x},${y}`);
  }

  for (; y > startY; x--, y--) {
    diamond.push(`${x},${y}`);
  }

  for (; x < startX; x++, y--) {
    diamond.push(`${x},${y}`);
  }

  for (; y < startY; x++, y++) {
    diamond.push(`${x},${y}`);
  }

  return diamond;
}

const addConnection = (left: string, right: string, connections: Record<string, string[]>) => {
    if (!connections[left]) {
      connections[left] = [right];
    } else {
      connections[left].push(right);
    }

    if (!connections[right]) {
      connections[right] = [left];
    } else {
      connections[right].push(left);
    }
  } 

await runSolution(day6b);
