const solution = require("./solution");

describe("Split Strings", () => {

    it("Basic tests", () => {

        expect(solution("abcdef")).toEqual(["ab", "cd", "ef"]);

        expect(solution("abcdefg")).toEqual(["ab", "cd", "ef", "g_"]);

        expect(solution("")).toEqual([]);

    });

    it("Additional tests", () => {

        expect(solution("ab")).toEqual(["ab"]);

        expect(solution("abc")).toEqual(["ab", "c_"]);

        expect(solution("Hello")).toEqual(["He", "ll", "o_"]);

        expect(solution("a")).toEqual(["a_"]);

        expect(solution("abcdefghij")).toEqual(["ab", "cd", "ef", "gh", "ij"]);

    });

});