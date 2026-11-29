const isPrime = require("./isPrime");

describe("isPrime", () => {

    test("Basic prime numbers", () => {
        expect(isPrime(2)).toBe(true);
        expect(isPrime(3)).toBe(true);
        expect(isPrime(5)).toBe(true);
        expect(isPrime(7)).toBe(true);
        expect(isPrime(13)).toBe(true);
    });

    test("Basic non-prime numbers", () => {
        expect(isPrime(4)).toBe(false);
        expect(isPrime(6)).toBe(false);
        expect(isPrime(8)).toBe(false);
        expect(isPrime(9)).toBe(false);
        expect(isPrime(12)).toBe(false);
    });

    test("Numbers less than 2", () => {
        expect(isPrime(1)).toBe(false);
        expect(isPrime(0)).toBe(false);
        expect(isPrime(-1)).toBe(false);
        expect(isPrime(-5)).toBe(false);
    });

    test("Large prime numbers", () => {
        expect(isPrime(97)).toBe(true);
        expect(isPrime(997)).toBe(true);
        expect(isPrime(104729)).toBe(true);
    });

    test("Large non-prime numbers", () => {
        expect(isPrime(100)).toBe(false);
        expect(isPrime(1000)).toBe(false);
        expect(isPrime(104730)).toBe(false);
    });

});