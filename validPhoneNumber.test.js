const validPhoneNumber = require("./validPhoneNumber");

describe("Valid Phone Number", () => {

    test("Valid phone number", () => {
        expect(validPhoneNumber("(123) 456-7890")).toBe(true);
    });

    test("Valid phone number with different digits", () => {
        expect(validPhoneNumber("(987) 654-3210")).toBe(true);
    });

    test("Missing parentheses", () => {
        expect(validPhoneNumber("123-456-7890")).toBe(false);
    });

    test("Missing space after closing parenthesis", () => {
        expect(validPhoneNumber("(123)456-7890")).toBe(false);
    });

    test("Too few digits at the end", () => {
        expect(validPhoneNumber("(123) 456-789")).toBe(false);
    });

    test("Too many digits at the end", () => {
        expect(validPhoneNumber("(123) 456-78901")).toBe(false);
    });

    test("Contains letters", () => {
        expect(validPhoneNumber("(abc) 456-7890")).toBe(false);
    });

    test("Empty string", () => {
        expect(validPhoneNumber("")).toBe(false);
    });

});