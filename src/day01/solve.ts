import { readLinesFromFile } from "../readLinesFromFile";
import { Part } from "../types";
import { getLeastCommonIds } from "./getLeastCommonIds";
import { getMostCommonIds } from "./getMostCommonIds";

export async function solve(part: Part): Promise<string> {
    const input: number[] = (await readLinesFromFile('./public/day01.txt'))
        .filter(line => line.length && Number(line) > 0)
        .map(Number);
    let extractedIds;
    if (part === 1) {
        extractedIds = getMostCommonIds(input);
    } else {
        extractedIds = getLeastCommonIds(input);
    }
    return String(extractedIds.reduce((a, b) => a * b));
}