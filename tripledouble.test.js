const tripledouble = require("./tripledouble");

describe("Triple Trouble", () => {

    test("Triple and double of the same digit", () => {
        expect(tripledouble(451999277, 41177722899)).toBe(0);
    });

    test("Triple and double of the same digit - 9", () => {
        expect(tripledouble(999, 9999)).toBe(1);
    });

    test("Triple exists but double does not", () => {
        expect(tripledouble(1222345, 12345)).toBe(0);
    });

    test("No triple exists", () => {
        expect(tripledouble(12345, 12345)).toBe(0);
    });

    test("Triple and double of digit 6", () => {
        expect(tripledouble(666789, 12345667)).toBe(1);
    });

    test("Triple and double of digit 0", () => {
        expect(tripledouble(1000, 100)).toBe(1);
    });

    test("Different digits", () => {
        expect(tripledouble(1112, 122)).toBe(0);
    });

    test("Triple exists, but second number contains another digit twice", () => {
        expect(tripledouble(777, 999)).toBe(0);
    });

    test("Four consecutive digits also count as triple", () => {
        expect(tripledouble(1111, 111)).toBe(1);
    });

});