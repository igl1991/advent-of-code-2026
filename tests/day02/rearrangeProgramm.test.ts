import { rearrangeProgramm } from "../../src/day02/rearrangeProgramm"

describe('rearrangeProgramm', () => {
    it('should work with exaples', () => {
        expect(rearrangeProgramm('rybryb')).toBe('rrbbyy')
        expect(rearrangeProgramm('vrvbvg')).toBe('rvvvbg')
    })
})