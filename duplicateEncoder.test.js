const duplicateEncode = require("./duplicateEncoder");

describe("Duplicate Encoder", () => {

    test("Basic tests", () => {
        expect(duplicateEncode("din")).toBe("(((");
        expect(duplicateEncode("recede")).toBe("()()()");
        expect(duplicateEncode("Success")).toBe(")())())");
        expect(duplicateEncode("(( @")).toBe("))((");
    });

    test("Case insensitive", () => {
        expect(duplicateEncode("Success")).toBe(")())())");
        expect(duplicateEncode("SuCcEsS")).toBe(")())())");
    });

    test("Repeated characters", () => {
        expect(duplicateEncode("aabbcc")).toBe("))))))");
        expect(duplicateEncode("aaaa")).toBe("))))");
    });

    test("Unique characters", () => {
        expect(duplicateEncode("abcdef")).toBe("((((((");
    });

    test("Special characters", () => {
        expect(duplicateEncode("!!")).toBe("))");
        expect(duplicateEncode("a!b!")).toBe("()()");
    });

    test("Empty string", () => {
        expect(duplicateEncode("")).toBe("");
    });

});