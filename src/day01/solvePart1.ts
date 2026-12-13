import { readLinesFromFile } from "../readLinesFromFile";
import { getMostCommonIds } from "./getMostCommonIds";

export async function solvePart1(): Promise<string> {
    const input = (await readLinesFromFile('./public/day01.txt')).map(Number);
    const mostCommonIds = getMostCommonIds(input);
    return String(mostCommonIds.reduce((a, b) => a * b));
}