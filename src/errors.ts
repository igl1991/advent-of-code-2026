import { MAX_SOLUTION } from "./dayValidator";

export class InvalidInputError extends Error {
    constructor(message: string) {
        super(`[InvalidInputError] ${message}`);
        this.name = "InvalidInputError";
    }
}
export class MissingDayError extends InvalidInputError {
    constructor() {
        super('The day argument is missing or not a number');
    }
}
export class DayWrongFormatError extends InvalidInputError {
    constructor() {
        super(`The day paramter must be an integer between 1 and ${MAX_SOLUTION}`);
    }
}

export class SolverNotFoundError extends Error {
    constructor(day: number) {
        super(`No solver is available for day ${day}`);
        this.name = "SolverNotFoundError";
    }
}
