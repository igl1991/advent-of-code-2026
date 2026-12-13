import { countIds } from "./countIds";

export function getLeastCommonIds(ids: number[]): number[] {
    const counts = countIds(ids);
    return Array.from(counts).sort((a, b) => a[1] - b[1]).slice(0, 3).map(i => i[0]).sort((a, b) => a - b);
}


