import { runSolution } from '../utils.ts';

/** provide your solution as the return of this function */
export async function day7a(data: string[]) {
  const locations: Record<string, [number, number]> = {};
  return findLocation("SHOVEL", locations, data);
}

const findLocation = (name: string, locations: Record<string, [number, number]>, data: string[]): [number, number] => {
  if (locations[name]) {
    return locations[name];
  }
  
  for (let i = 0; i < data.length; i++) {
    const tokens = data[i].split(" ");
    if (tokens[0] === name) {

      // is at x,y
      if (tokens.length === 4) {
        const [x, y] = [parseInt(tokens[3].split(",")[0]), parseInt(tokens[3].split(",")[1])]
        locations[tokens[i]] = [x, y];
        return [x, y];
      }

      //A is x,y from B
      if (tokens.length === 5) {
        const targetCoords = findLocation(tokens[4], locations, data);
        const dX = parseInt(tokens[2].split(",")[0]);
        const dY = parseInt(tokens[2].split(",")[1]);
        locations[name] = [targetCoords[0] + dX, targetCoords[1] + dY];
        return [targetCoords[0] + dX, targetCoords[1] + dY];
      }

      //A is between B and C
      if (tokens.length === 6) {
        const targetCoords1 = findLocation(tokens[3], locations, data);
        const targetCoords2 = findLocation(tokens[5], locations, data);

        const x = (targetCoords1[0] + targetCoords2[0]) / 2;
        const y = (targetCoords1[1] + targetCoords2[1]) / 2;

        locations[name] = [x, y];
        return [x, y];
      }


    }
  }

  
  return [0, 0];
}

await runSolution(day7a);
