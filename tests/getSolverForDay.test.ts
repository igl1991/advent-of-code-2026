import { getSolverForDay } from "../src/getSolverForDay";
import type { Day } from "../src/types";

describe("getSolverForDay", () => {
    it.each<Day>([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12])(
        "loads the solver for day %s",
        async (day) => {
            const solver = await getSolverForDay(day);
            expect(typeof solver).toBe("function");
        },
    );
});
