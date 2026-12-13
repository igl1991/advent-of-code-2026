import { getSolverForDay } from "../src/getSolverForDay";
import { SolverNotFoundError } from "../src/errors";

describe("getSolverForDay", () => {
    it("loads the solver for a supported day", async () => {
        const solver = await getSolverForDay(1);

        expect(typeof solver).toBe("function");
    });

    it("rejects days without a solver", async () => {
        await expect(getSolverForDay(2)).rejects.toBeInstanceOf(SolverNotFoundError);
    });
});
