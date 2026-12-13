import type { Day, Part, solveFunction } from "../types";
import { solve as solvePart } from "./solve";

export const solve: solveFunction = async (part: Part): Promise<string> => {
    return await solvePart(part);
};