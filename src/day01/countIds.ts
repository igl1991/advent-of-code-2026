export function countIds(ids: number[]) {
    const counts = new Map<number, number>();

    for (const id of ids) {
        counts.set(
            id,
            (counts.get(id) ?? 0) + 1
        );
    }
    return counts;
}
