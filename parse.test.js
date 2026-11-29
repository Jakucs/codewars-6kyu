const { parse } = require("./parse");

describe("Make the Deadfish Swim", () => {

    test("Codewars example", () => {
        expect(parse("iiisdoso")).toEqual([8, 64]);
    });

    test("Empty string", () => {
        expect(parse("")).toEqual([]);
    });

    test("Only increment", () => {
        expect(parse("iii")).toEqual([]);
    });

    test("Only output", () => {
        expect(parse("o")).toEqual([0]);
    });

    test("Increment and output", () => {
        expect(parse("iiio")).toEqual([3]);
    });

    test("Decrement and output", () => {
        expect(parse("ddo")).toEqual([-2]);
    });

    test("Square the number", () => {
        expect(parse("iiis o".replace(" ", ""))).toEqual([9]);
    });

    test("Multiple outputs", () => {
        expect(parse("ioioio")).toEqual([1, 2, 3]);
    });

    test("Invalid characters should be ignored", () => {
        expect(parse("ixdyzo")).toEqual([0]);
    });

    test("Multiple mathematical operations", () => {
        expect(parse("iiisdo")).toEqual([8]);
    });

});