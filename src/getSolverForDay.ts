import type { Day, solveFunction } from "./types";
import { SolverNotFoundError } from "./errors";

const solverLoaders: Partial<Record<Day, () => Promise<{ solve: solveFunction }>>> = {
    1: () => import("./day01"),
};

export async function getSolverForDay(day: Day): Promise<solveFunction> {
    const loadSolver = solverLoaders[day];
    if (!loadSolver) {
        throw new SolverNotFoundError(day);
    }

    const { solve } = await loadSolver();
    return solve;
}
