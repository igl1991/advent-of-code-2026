import { MissingDayError, DayWrongFormatError } from "./errors";
import type { Day } from "./types";

export const MAX_SOLUTION = 1

export function isDay(input?: unknown): asserts input is Day {
    if (typeof input !== "number" || Number.isNaN(input)) {
        throw new MissingDayError();
    }
    if (!Number.isInteger(input) || input < 1 || input > MAX_SOLUTION) {
        throw new DayWrongFormatError();
    }
}