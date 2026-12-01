const dup = require("./stringArrayDuplicates");

describe("String array duplicates", () => {

    test("Basic example", () => {
        expect(dup(["ccooddddddewwwaaaaarrrrsssss"]))
            .toEqual(["codewars"]);
    });

    test("Multiple strings", () => {
        expect(dup([
            "abracadabra",
            "allottee",
            "assessee"
        ])).toEqual([
            "abracadabra",
            "alote",
            "asese"
        ]);
    });

    test("Multiple repeated characters", () => {
        expect(dup([
            "kellllly",
            "foooood",
            "heeeelllo"
        ])).toEqual([
            "kely",
            "fod",
            "helo"
        ]);
    });

    test("No consecutive duplicates", () => {
        expect(dup([
            "abc",
            "def",
            "xyz"
        ])).toEqual([
            "abc",
            "def",
            "xyz"
        ]);
    });

    test("All characters are the same", () => {
        expect(dup([
            "aaaa",
            "bbbbbb",
            "ccccc"
        ])).toEqual([
            "a",
            "b",
            "c"
        ]);
    });

    test("Single character strings", () => {
        expect(dup([
            "a",
            "b",
            "c"
        ])).toEqual([
            "a",
            "b",
            "c"
        ]);
    });

    test("Empty array", () => {
        expect(dup([])).toEqual([]);
    });

});