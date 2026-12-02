const solution = require("./splitStrings");

describe("Split Strings", () => {

    test("Basic test 1 - even number of characters", () => {
        expect(solution("abcdef")).toEqual(["ab", "cd", "ef"]);
    });

    test("Basic test 2 - odd number of characters", () => {
        expect(solution("abcdefg")).toEqual(["ab", "cd", "ef", "g_"]);
    });

    test("Empty string", () => {
        expect(solution("")).toEqual([]);
    });

    test("One character", () => {
        expect(solution("a")).toEqual(["a_"]);
    });

    test("Two characters", () => {
        expect(solution("ab")).toEqual(["ab"]);
    });

    test("Three characters", () => {
        expect(solution("abc")).toEqual(["ab", "c_"]);
    });

    test("Hello", () => {
        expect(solution("Hello")).toEqual(["He", "ll", "o_"]);
    });

});