const { createPhoneNumber } = require('./createPhoneNumber');

describe('Create Phone Number', () => {

  test('should format a phone number correctly', () => {
    expect(createPhoneNumber([1, 2, 3, 4, 5, 6, 7, 8, 9, 0]))
      .toBe('(123) 456-7890');
  });

  test('should handle zeros', () => {
    expect(createPhoneNumber([0, 0, 0, 0, 0, 0, 0, 0, 0, 0]))
      .toBe('(000) 000-0000');
  });

  test('should handle repeated digits', () => {
    expect(createPhoneNumber([1, 1, 1, 1, 1, 1, 1, 1, 1, 1]))
      .toBe('(111) 111-1111');
  });

  test('should handle different digits', () => {
    expect(createPhoneNumber([9, 8, 7, 6, 5, 4, 3, 2, 1, 0]))
      .toBe('(987) 654-3210');
  });

  test('should return a string', () => {
    const result = createPhoneNumber([1, 2, 3, 4, 5, 6, 7, 8, 9, 0]);
    expect(typeof result).toBe('string');
  });

});