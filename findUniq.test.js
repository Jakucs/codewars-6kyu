const findUniq = require("./findUniq");

describe("Find the unique number", () => {

    test("Basic tests", () => {
        expect(findUniq([1, 1, 1, 2, 1, 1])).toBe(2);
        expect(findUniq([0, 0, 0.55, 0, 0])).toBe(0.55);
        expect(findUniq([3, 10, 3, 3, 3])).toBe(10);
    });

    test("Unique number at the beginning", () => {
        expect(findUniq([7, 2, 2, 2, 2])).toBe(7);
    });

    test("Unique number at the end", () => {
        expect(findUniq([4, 4, 4, 4, 9])).toBe(9);
    });

    test("Negative numbers", () => {
        expect(findUniq([-5, -5, -5, 8, -5])).toBe(8);
    });

    test("Decimal numbers", () => {
        expect(findUniq([1.5, 1.5, 2.7, 1.5, 1.5])).toBe(2.7);
    });

    test("Large numbers", () => {
        expect(findUniq([1000000, 1000000, 9999999, 1000000])).toBe(9999999);
    });

});