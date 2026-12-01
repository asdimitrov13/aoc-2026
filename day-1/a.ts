import { runSolution } from '../utils.ts';

/** provide your solution as the return of this function */
export async function day1a(data: string[]) {
  console.log(data);
  const frequency: Record<string, number> = {};

  data.forEach(line => {
    if (!frequency[line]) {
      frequency[line] = 1;
    } else {
      frequency[line]++;
    }

  });
  const frequencyList: [id: string, freq: number][] = Object.keys(frequency).map(id => [id, frequency[id]]);

  frequencyList.sort((a, b) => b[1] - a[1]);
  console.log(parseInt(frequencyList[0][0]) * parseInt(frequencyList[1][0]) * parseInt(frequencyList[2][0]));
  return 0;
}

await runSolution(day1a);