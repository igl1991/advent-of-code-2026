import { MissingDayError, DayWrongFormatError, PartWrongFormatError } from "./errors";
import type { Day, Part } from "./types";

export const MAX_SOLUTION = 1

export function isDay(input?: unknown): asserts input is Day {
    if (typeof input !== "number" || Number.isNaN(input)) {
        throw new MissingDayError();
    }
    if (!Number.isInteger(input) || input < 1 || input > MAX_SOLUTION) {
        throw new DayWrongFormatError();
    }
}

export function isPart(input: unknown): asserts input is Part {
    if (input !== 1 && input !== 2) {
        throw new PartWrongFormatError();
    }
}