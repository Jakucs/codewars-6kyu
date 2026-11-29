const matrixAddition = require("./matrix");

describe("Matrix Addition", () => {

    test("should add two 2x2 matrices", () => {
        expect(matrixAddition(
            [[1, 2], [1, 2]],
            [[2, 3], [2, 3]]
        )).toEqual(
            [[3, 5], [3, 5]]
        );
    });

    test("should add two 2x2 matrices with negative numbers", () => {
        expect(matrixAddition(
            [[1, 2], [1, 2]],
            [[-2, -3], [-2, -3]]
        )).toEqual(
            [[-1, -1], [-1, -1]]
        );
    });

    test("should add two 3x3 matrices", () => {
        expect(matrixAddition(
            [[1, 2, 3], [3, 2, 1], [1, 1, 1]],
            [[2, 2, 1], [3, 2, 3], [1, 1, 3]]
        )).toEqual(
            [[3, 4, 4], [6, 4, 4], [2, 2, 4]]
        );
    });

    test("should add matrices containing zeros", () => {
        expect(matrixAddition(
            [[0, 0], [0, 0]],
            [[1, 2], [3, 4]]
        )).toEqual(
            [[1, 2], [3, 4]]
        );
    });

});