import { getInitialData } from "./getInitialData";

export function countProgrammSteps(programm: string) {
    const initialData = getInitialData();
    const { order, totalLength } = initialData;
    let { currentPosition } = initialData;
    let steps = 0;

    for (const char of programm) {
        const nextPosition = order.findIndex((value) => value === char);
        let stepsAdding: number = 0;
        if (nextPosition > currentPosition) {
            stepsAdding = nextPosition - currentPosition;
        } else {
            stepsAdding = totalLength - currentPosition + nextPosition;
        }

        steps += stepsAdding;
        currentPosition = nextPosition;
    }

    return steps;
}