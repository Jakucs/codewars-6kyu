const toPascalCase = require("./pascalCase");

describe("PascalCase Method", () => {

    test("Basic sentence", () => {
        expect(toPascalCase("hello world")).toBe("HelloWorld");
    });

    test("Multiple words", () => {
        expect(toPascalCase("hello world test")).toBe("HelloWorldTest");
    });

    test("Single word", () => {
        expect(toPascalCase("hello")).toBe("Hello");
    });

    test("Already PascalCase", () => {
        expect(toPascalCase("HelloWorld")).toBe("Helloworld");
    });

    test("Empty string", () => {
        expect(toPascalCase("")).toBe("");
    });

    test("Lowercase words", () => {
        expect(toPascalCase("pascal case method")).toBe("PascalCaseMethod");
    });

    test("Mixed uppercase and lowercase", () => {
        expect(toPascalCase("hELLO wORLD")).toBe("HelloWorld");
    });

    test("Multiple spaces", () => {
        expect(toPascalCase("hello   world")).toBe("HelloWorld");
    });

});