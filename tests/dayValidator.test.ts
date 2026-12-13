import { DayWrongFormatError, InvalidInputError } from '../src/errors';
import { isDay } from '../src/dayValidator';

describe('isDay', () => {
    it.each([1])('is valid for %s', (input) => {
        expect(() => isDay(input)).not.toThrow();
    });

    it('should throw without input', () => {
        expect(() => isDay()).toThrow(InvalidInputError);
    })

    it('should throw with non integer input', () => {
        expect(() => isDay(1.2)).toThrow(DayWrongFormatError);
    })

    it('should throw with number under 1 error', () => {
        expect(() => isDay(0)).toThrow(DayWrongFormatError);
    })

    it('should throw with too big number', () => {
        expect(() => isDay(13)).toThrow(DayWrongFormatError);
    })
});
