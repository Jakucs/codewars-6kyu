const findOutlier = require("./findTheParityOutlier");

describe("Find The Parity Outlier", () => {

    test("Should find the only odd number", () => {
        expect(findOutlier([2, 4, 0, 100, 4, 11, 2602, 36])).toBe(11);
    });

    test("Should find the only even number", () => {
        expect(findOutlier([160, 3, 1719, 19, 11, 13, -21])).toBe(160);
    });

    test("Should work with negative numbers", () => {
        expect(findOutlier([2, 6, 8, -10, 3])).toBe(3);
    });

    test("Should find negative odd number", () => {
        expect(findOutlier([1, 3, 5, 7, 10, 11, 13])).toBe(10);
    });

    test("Should find negative even number", () => {
        expect(findOutlier([1, 3, 5, 7, -10, 11, 13])).toBe(-10);
    });

    test("Should work with zero", () => {
        expect(findOutlier([2, 4, 6, 8, 0, 11])).toBe(11);
    });

});