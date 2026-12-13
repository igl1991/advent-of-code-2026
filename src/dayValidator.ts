import { MissingDayError, DayWrongFormatError } from "./errors";
import type { Day } from "./types";

export const MAX_SOLUTION = 1

export function isDay(input?: unknown): input is Day {
    if (input === undefined || input === null || Number.isNaN(input)) {
        throw new MissingDayError();
    }
    const inputAsNumber = Number(input);
    if (!Number.isInteger(inputAsNumber) || inputAsNumber < 1 || inputAsNumber > MAX_SOLUTION) {
        throw new DayWrongFormatError();
    }
    return true;
}