export function getMostCommonIds(ids: number[]): number[] {
    const counts = new Map<number, number>();

    for (const id of ids) {
        counts.set(
            id,
            (counts.get(id) ?? 0) + 1,
        );
    }
    return Array.from(counts).sort((a, b) => b[1] - a[1]).slice(0, 3).map(i => i[0]).sort((a, b) => a - b);
}