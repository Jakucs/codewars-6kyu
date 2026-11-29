const tribonacci = require("./tribonacci");

describe("Tribonacci Sequence", () => {

    test("Basic tests", () => {

        const expected = [1, 1, 1, 3, 5, 9, 17, 31, 57, 105];
        const received = tribonacci([1, 1, 1], 10);

        console.log("Expected:", expected);
        console.log("Received:", received);

        expect(received).toEqual(expected);

    });

});