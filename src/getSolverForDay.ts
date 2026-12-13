import type { Day, solveFunction } from "./types";
import { SolverNotFoundError } from "./errors";

const solverLoaders: Partial<Record<Day, () => Promise<{ solve: solveFunction }>>> = {
    1: () => import("./day01"),
    2: () => import("./day02"),
    3: () => import("./day03"),
    4: () => import("./day04"),
    5: () => import("./day05"),
    6: () => import("./day06"),
    7: () => import("./day07"),
    8: () => import("./day08"),
    9: () => import("./day09"),
    10: () => import("./day10"),
    11: () => import("./day11"),
    12: () => import("./day12"),
};

export async function getSolverForDay(day: Day): Promise<solveFunction> {
    const loadSolver = solverLoaders[day];
    if (!loadSolver) {
        throw new SolverNotFoundError(day);
    }

    const { solve } = await loadSolver();
    return solve;
}
