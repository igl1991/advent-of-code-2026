import { countIds } from "./countIds";

export function getMostCommonIds(ids: number[]): number[] {
    const counts = countIds(ids);
    return Array.from(counts).sort((a, b) => b[1] - a[1]).slice(0, 3).map(i => i[0]).sort((a, b) => a - b);
}


