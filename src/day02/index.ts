import type { Part, solveFunction } from "../types";
import { solvePart1, solvePart2 } from "./solvePart1";

export const solve: solveFunction = (part: Part): Promise<string> => {
    if (part === 1) {
        return solvePart1();
    } else {
        return solvePart2();
    }
};
