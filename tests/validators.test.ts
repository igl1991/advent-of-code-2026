import { DayWrongFormatError, InvalidInputError, PartWrongFormatError } from '../src/errors';
import { isDay, isPart } from '../src/validators';

describe('isDay', () => {
    it.each([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12])('is valid for %s', (input) => {
        expect(() => isDay(input)).not.toThrow();
    });

    describe('isPart', () => {
        it.each([1, 2])('is valid for %s', (input) => {
            expect(() => isPart(input)).not.toThrow();
        });

        it.each([undefined, 0, 1.5, 3, '1'])('rejects invalid part %s', (input) => {
            expect(() => isPart(input)).toThrow(PartWrongFormatError);
        });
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
