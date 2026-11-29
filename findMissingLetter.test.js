const findMissingLetter = require("./findMissingLetter");

describe("Find the missing letter", () => {

    // Codewars eredeti példatesztjei

    test("Lowercase letters", () => {
        expect(findMissingLetter(["a", "b", "c", "d", "f"])).toBe("e");
    });

    test("Uppercase letters", () => {
        expect(findMissingLetter(["O", "Q", "R", "S"])).toBe("P");
    });


    // További gyakorló tesztek

    test("Missing letter in the beginning", () => {
        expect(findMissingLetter(["a", "c", "d", "e"])).toBe("b");
    });

    test("Missing letter in the middle", () => {
        expect(findMissingLetter(["f", "g", "i", "j"])).toBe("h");
    });

    test("Missing letter at the end", () => {
        expect(findMissingLetter(["x", "y", "z"])).toBe("z");
    });

    test("Two lowercase letters", () => {
        expect(findMissingLetter(["b", "d"])).toBe("c");
    });

    test("Two uppercase letters", () => {
        expect(findMissingLetter(["B", "D"])).toBe("C");
    });

    test("Long sequence", () => {
        expect(findMissingLetter(["a", "b", "c", "d", "e", "f", "h", "i", "j"])).toBe("g");
    });

});