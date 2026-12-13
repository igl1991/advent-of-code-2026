import { getMostCommonIds } from "../../src/day01/getMostCommonIds";

describe('getMostCommonIds', () => {
    it('should work for example', () => {
        expect(getMostCommonIds([57,
            57,
            55,
            57,
            76,
            78,
            57,
            45,
            43,
            78,
            43,
            76,
            43,
            78,
            57,
            45,
            57,
            76,
            43,
            43,
            76])).toEqual([43, 57, 76]);
    })
})