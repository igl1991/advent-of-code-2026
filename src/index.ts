import { InvalidInputError } from './errors';
import { isDay, isPart } from './validators';
import { getSolverForDay } from './getSolverForDay';
import type { Part } from './types';

declare const process: {
    argv: string[];
    exit(code?: number): never;
};

const dayArgument = process.argv[2];
const day = dayArgument === undefined ? undefined : Number(dayArgument);
const partArgument = process.argv[3];
const requestedPart = partArgument === undefined ? undefined : Number(partArgument);

async function main() {
    try {
        isDay(day);
        if (requestedPart !== undefined) {
            isPart(requestedPart);
        }
        const parts: Part[] = requestedPart === undefined ? [1, 2] : [requestedPart];
        const solver = await getSolverForDay(day);
        for (const part of parts) {
            const result = await solver(day, part);
            console.log("Result for day " + day + ", part " + part + ": " + result);
        }
    } catch (error) {
        if (error instanceof InvalidInputError) {
            console.error('Wrong parameter passed!');
            console.error(error.message);
            process.exit(1);
        }
        throw error;
    }
}

void main();