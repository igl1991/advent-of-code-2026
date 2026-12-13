export function countItems<T>(items: T[]) {
    const counts = new Map<T, number>();

    for (const item of items) {
        counts.set(
            item,
            (counts.get(item) ?? 0) + 1
        );
    }
    return counts;
}
