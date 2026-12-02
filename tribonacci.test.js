const tribonacci = require("./tribonacci");

describe("Tribonacci Sequence", () => {

    test("Basic test 1", () => {
        expect(tribonacci([1, 1, 1], 10)).toEqual(
            [1, 1, 1, 3, 5, 9, 17, 31, 57, 105]
        );
    });

    test("Basic test 2", () => {
        expect(tribonacci([0, 0, 1], 10)).toEqual(
            [0, 0, 1, 1, 2, 4, 7, 13, 24, 44]
        );
    });

    test("Basic test 3", () => {
        expect(tribonacci([0, 1, 1], 10)).toEqual(
            [0, 1, 1, 2, 4, 7, 13, 24, 44, 81]
        );
    });

    test("Basic test 4", () => {
        expect(tribonacci([1, 0, 0], 10)).toEqual(
            [1, 0, 0, 1, 1, 2, 4, 7, 13, 24]
        );
    });

    test("All zeros", () => {
        expect(tribonacci([0, 0, 0], 10)).toEqual(
            [0, 0, 0, 0, 0, 0, 0, 0, 0, 0]
        );
    });

    test("Different starting numbers", () => {
        expect(tribonacci([1, 2, 3], 10)).toEqual(
            [1, 2, 3, 6, 11, 20, 37, 68, 125, 230]
        );
    });

    test("Only one element", () => {
        expect(tribonacci([1, 1, 1], 1)).toEqual([1]);
    });

    test("Zero elements", () => {
        expect(tribonacci([300, 200, 100], 0)).toEqual([]);
    });

    test("Decimal numbers", () => {
        expect(tribonacci([0.5, 0.5, 0.5], 5)).toEqual(
            [0.5, 0.5, 0.5, 1.5, 2.5]
        );
    });

});