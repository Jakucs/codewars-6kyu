const narcissistic = require("./narcistic");

describe("Narcissistic Number Tests", () => {

    test("Single digit numbers should be narcissistic", () => {
        expect(narcissistic(1)).toBe(true);
        expect(narcissistic(5)).toBe(true);
        expect(narcissistic(7)).toBe(true);
        expect(narcissistic(9)).toBe(true);
    });

    test("Three digit narcissistic numbers", () => {
        expect(narcissistic(153)).toBe(true);
        expect(narcissistic(370)).toBe(true);
        expect(narcissistic(371)).toBe(true);
        expect(narcissistic(407)).toBe(true);
    });

    test("Four digit narcissistic numbers", () => {
        expect(narcissistic(1634)).toBe(true);
        expect(narcissistic(8208)).toBe(true);
        expect(narcissistic(9474)).toBe(true);
    });

    test("Non-narcissistic numbers should return false", () => {
        expect(narcissistic(10)).toBe(false);
        expect(narcissistic(100)).toBe(false);
        expect(narcissistic(165)).toBe(false);
        expect(narcissistic(200)).toBe(false);
        expect(narcissistic(123)).toBe(false);
    });

    test("Larger narcissistic numbers", () => {
        expect(narcissistic(54748)).toBe(true);
        expect(narcissistic(92727)).toBe(true);
        expect(narcissistic(93084)).toBe(true);
        expect(narcissistic(548834)).toBe(true);
    });

});