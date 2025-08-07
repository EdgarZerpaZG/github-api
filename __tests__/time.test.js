const { hoursToMinutes } = require('../utils/time');

describe('hoursToMinutes()', () => {
  it('convert "2h" to 120 minutes', () => {
    expect(hoursToMinutes("2h")).toBe(120);
  });

  it('convert "1h 30m" to 90 minutes', () => {
    expect(hoursToMinutes("1h 30m")).toBe(90);
  });

  it('convert "45m" to 45 minutes', () => {
    expect(hoursToMinutes("45m")).toBe(45);
  });

  it('returns 0 if there are no hours or minutes', () => {
    expect(hoursToMinutes("")).toBe(0);
  });
});