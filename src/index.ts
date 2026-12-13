import { InvalidInputError } from './errors';
import { isDay } from './dayValidator';

declare const process: {
    argv: string[];
    exit(code?: number): never;
};

const day = process.argv[2];

try {
    isDay(day);
} catch (error) {
    if (error instanceof InvalidInputError) {
        console.error('Wrong parameter passed', error.message);
        process.exit(1);
    }
    throw error;
}