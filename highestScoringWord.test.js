const high = require("./highestScoringWord");

describe("Highest Scoring Word", () => {

    test("Basic test 1", () => {
        expect(high("man i need a taxi")).toBe("taxi");
    });

    test("Basic test 2", () => {
        expect(high("what time are we climbing up the volcano")).toBe("volcano");
    });

    test("Basic test 3", () => {
        expect(high("take me to semynak")).toBe("semynak");
    });

    test("Basic test 4", () => {
        expect(high("aa b")).toBe("aa");
    });

    test("Basic test 5", () => {
        expect(high("b aa")).toBe("b");
    });

    test("Single word", () => {
        expect(high("javascript")).toBe("javascript");
    });

    test("Short words", () => {
        expect(high("a b c d")).toBe("d");
    });

    test("Highest scoring word at the beginning", () => {
        expect(high("zoo abc def")).toBe("zoo");
    });

});