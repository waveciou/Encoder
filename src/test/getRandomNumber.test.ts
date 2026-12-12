import getRandomNumber from '@/Function/getRandomNumber';

/**
 * 回傳亂數
 * @param { Number } min
 * @param { Number } max
 * @returns { Number }
 */

test('亂數數值測試', () => {
  const min = 0;
  const max = 9;
  const randomNumber = getRandomNumber(min, max);

  expect(randomNumber).toBeGreaterThanOrEqual(min);
  expect(randomNumber).toBeLessThanOrEqual(max);
});

test('回傳整數，範圍包含 min、不包含 max', () => {
  const min = 0;
  const max = 62;

  for (let i = 0; i < 1000; i++) {
    const randomNumber = getRandomNumber(min, max);

    expect(Number.isInteger(randomNumber)).toBe(true);
    expect(randomNumber).toBeGreaterThanOrEqual(min);
    expect(randomNumber).toBeLessThan(max);
  }
});

test('邊界值：Math.random() 回傳 0 與接近 1 時', () => {
  const spy = jest.spyOn(Math, 'random');

  spy.mockReturnValue(0);
  expect(getRandomNumber(0, 62)).toBe(0);

  spy.mockReturnValue(0.9999999);
  expect(getRandomNumber(0, 62)).toBe(61);

  spy.mockRestore();
});
