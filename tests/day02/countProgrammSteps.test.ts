import { countProgrammSteps } from "../../src/day02/countProgrammSteps"

describe('countProgrammSteps', () => {
    it('should work for example input', () => {
        expect(countProgrammSteps('obbvb')).toEqual(16);
        expect(countProgrammSteps('roygbv')).toEqual(11);
        expect(countProgrammSteps('vbgyor')).toEqual(30);
        expect(countProgrammSteps('vvvvvv')).toEqual(35);
    })
})