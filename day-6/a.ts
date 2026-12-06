import { runSolution } from '../utils.ts';

/** provide your solution as the return of this function */
export async function day6a(data: string[]) {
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

  const corners = lights.filter(light => connections[light].length === 2);
  console.log(corners);

  const corner1 = corners[0];

  const openList1: [string, number][] = [[corner1, 0]];
  const visited1: Record<string, number> = {}
  while(openList1.length) {
    const [light, distance] = openList1.shift()!;
    if (!visited1[light]) {
      visited1[light] = distance;
      
      connections[light].forEach(neighbour => {
        if (visited1[neighbour] === undefined) {
          openList1.push([neighbour, distance + 1]);
        }
      });
    }
  }
  const corner2 = corners[1];
  const openList2: [string, number][] = [[corner2, 0]];
  const visited2: Record<string, number> = {}
  while(openList2.length) {
    const [light, distance] = openList2.shift()!;
    if (!visited2[light]) {
      visited2[light] = distance;
      
      connections[light].forEach(neighbour => {
        if (visited2[neighbour] === undefined) {
          openList2.push([neighbour, distance + 1]);
        }
      });
    }
  }

  const corner3 = corners[2];
  const openList3: [string, number][] = [[corner3, 0]];
  const visited3: Record<string, number> = {}
  while(openList3.length) {
    const [light, distance] = openList3.shift()!;
    if (!visited3[light]) {
      visited3[light] = distance;
      
      connections[light].forEach(neighbour => {
        if (visited3[neighbour] === undefined) {
          openList3.push([neighbour, distance + 1]);
        }
      });
    }
  }

  const corner4 = corners[3];
  const openList4: [string, number][] = [[corner4, 0]];
  const visited4: Record<string, number> = {}
  while(openList4.length) {
    const [light, distance] = openList4.shift()!;
    if (!visited4[light]) {
      visited4[light] = distance;
      
      connections[light].forEach(neighbour => {
        if (visited4[neighbour] === undefined) {
          openList4.push([neighbour, distance + 1]);
        }
      });
    }
  }

  let result = "";
  Object.keys(visited1).forEach(light => {
    if (visited1[light] === visited2[light] && visited1[light] === visited3[light] && visited1[light] === visited4[light]) {
      result = light;
    }
  });

  


  return result;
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

await runSolution(day6a);
