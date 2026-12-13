import { InvalidInputError } from './errors';
import { isDay } from './dayValidator';
import { getSolverForDay } from './getSolverForDay';
import type { Part } from './types';

declare const process: {
    argv: string[];
    exit(code?: number): never;
};

const dayArgument = process.argv[2];
const day = dayArgument === undefined ? undefined : Number(dayArgument);

async function main() {
    try {
        isDay(day);
        const part: Part = 1;
        const solver = await getSolverForDay(day);
        console.log(solver(day, part));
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