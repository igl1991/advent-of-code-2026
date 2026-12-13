import { countItems } from "../countItems";
import { getInitialData } from "./getInitialData";

export function rearrangeProgramm(programm: string) {
    const initialData = getInitialData();
    const { order } = initialData;

    let bestOrder: string[] = [order.shift() ?? '', ...order.toReversed()].filter(Boolean);

    const countedItems = countItems(programm.split(''));

    const newProgramm: string[] = [];
    for (const char of bestOrder) {
        const counts = countedItems.get(char) ?? 0;

        const nextSteps = char.repeat(counts).split('');
        newProgramm.push(...nextSteps);
    }

    return newProgramm.join('');
}