const myFirstInterpreter = require("./myFirstInterpreter");

describe("MiniStringFuck Interpreter", () => {

    test("Empty input", () => {
        expect(myFirstInterpreter("")).toBe("");
    });

    test("Single increment and output", () => {
        expect(myFirstInterpreter("+.")).toBe("\x01");
    });

    test("Multiple increments and output", () => {
        expect(myFirstInterpreter("+++." )).toBe("\x03");
    });

    test("Output multiple characters", () => {
        expect(myFirstInterpreter("+++++++++++++++++++++++++++++++++.+.+."))
            .toBe("!\"#");
    });

    test("Increment without output", () => {
        expect(myFirstInterpreter("+++++")).toBe("");
    });

    test("Ignore non-command characters", () => {
        expect(myFirstInterpreter("abc+++xyz.")).toBe("\x03");
    });

    test("Wrap around at 256", () => {
        expect(myFirstInterpreter("+".repeat(256) + ".")).toBe("\x00");
    });

    test("Wrap around and continue incrementing", () => {
        expect(myFirstInterpreter("+".repeat(257) + ".")).toBe("\x01");
    });

    test("Multiple outputs with wrap around", () => {
        expect(myFirstInterpreter("+++++++++++++++++++++++++++++++++." + "+."))
            .toBe("!\"");
    });

});