import { getLeastCommonIds } from "../../src/day01/getLeastCommonIds";

describe('getLeastCommonIds', () => {
    it('should work for example', () => {
        expect(getLeastCommonIds([57,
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
            76])).toEqual([45, 55, 78]);
    })
})