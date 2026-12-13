import { readLinesFromFile } from "../readLinesFromFile";
import { countProgrammSteps } from "./countProgrammSteps";
import { rearrangeProgramm } from "./rearrangeProgramm";

async function readInput(): Promise<string> {
    return (await readLinesFromFile('./public/day02.txt')).filter(Boolean)[0];
}

export async function solvePart1() {
    const robotProgramm = await readInput();
    return String(countProgrammSteps(robotProgramm));
}

export async function solvePart2() {
    const robotProgramm = await readInput();
    const newProgamm = rearrangeProgramm(robotProgramm);
    const steps = countProgrammSteps(newProgamm);
    return String(steps);
}