import type { Day, Part, solveFunction } from "../types";
import { solvePart1 } from "./solvePart1";

export const solve: solveFunction = async (part: Part): Promise<string> => {
    if (part === 1) {
        return await solvePart1();
    }
    return "";
};