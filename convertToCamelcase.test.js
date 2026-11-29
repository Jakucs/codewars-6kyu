const toCamelCase = require('./convertToCamelcase');
describe("Tests", () => {
  it("Sample Tests", () => {
expect(toCamelCase("")).toBe("");
expect(toCamelCase("the_stealth_warrior")).toBe("theStealthWarrior");
expect(toCamelCase("The-Stealth-Warrior")).toBe("TheStealthWarrior");
expect(toCamelCase("A-B-C")).toBe("ABC");
  });
});