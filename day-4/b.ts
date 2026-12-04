import { runSolution } from '../utils.ts';

/** provide your solution as the return of this function */
export async function day4b(data: string[]) {
  let result = 0;
  let barcode = data.join("");
  let found = false;
  for (let i = 1; i < barcode.length && !found; i++) {
    for (let j = 0; j < barcode.length - (i - 1); j++) {
      let candidate = barcode.substring(j, j + i);
      if (checkCandidate(candidate, barcode)) {
        result += candidate.length;
        found = true;
        break;
      }
    }
  }
  if (!found) {
    result += barcode.length;
  }
  return result;
}

const checkCandidate = (instruction: string, barcode: string): boolean => {
  
  let instructionIndex = 0;
  for (let i = 0; i < barcode.length; i++) {
    if (barcode[i] === "?") {
      instructionIndex = (instructionIndex + 1) % instruction.length;
      continue;
    }

    if (instruction[instructionIndex] === "?") {
      instruction = instruction.substring(0, instructionIndex) + barcode[i] + instruction.substring(instructionIndex + 1);
      instructionIndex = (instructionIndex + 1) % instruction.length;
      continue;
    }

    if (instruction[instructionIndex] !== barcode[i]) {
      return false;
    }

    instructionIndex = (instructionIndex + 1) % instruction.length;
  }


  return true;
};


await runSolution(day4b);
