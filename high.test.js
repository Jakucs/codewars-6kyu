const high = require("./high");

describe("Highest Scoring Word", () => {

    test("Basic tests", () => {
        expect(high("man i need a taxi up to ubud")).toBe("taxi");
        expect(high("what time are we climbing up the volcano")).toBe("volcano");
        expect(high("take me to semynak")).toBe("semynak");
        expect(high("aa b")).toBe("aa");
        expect(high("b aa")).toBe("b");
    });

});