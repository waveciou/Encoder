import encodeHandler from '@/Function/encodeHandler';
import $config from '@/Test/_configParam';

/**
 * 編碼演算法
 * @param { String } plaintext
 * @param { Object } $config
 * @param { Number } test_public_const
 * @returns { String }
 */

test('測試明文轉換', () => {
  expect(encodeHandler('好', $config, 0)).toBe('106630');
  expect(encodeHandler('👀', $config, 0)).toBe('43011686200');
  expect(encodeHandler(' ', $config, 0)).toBe('987960');
  expect(encodeHandler('我要加密的文字', $config, 0)).toBe(
    '138694754795234975766626813655356290'
  );
});

test('每個字元轉成 5 位數，最後附加 1 位數公用常數', () => {
  const plaintext = '我要加密的文字';
  const ciphertext = encodeHandler(plaintext, $config, 7);

  expect(ciphertext).toMatch(/^\d+$/);
  expect(ciphertext).toHaveLength(plaintext.length * $config.digits + 1);
  expect(ciphertext.slice(-1)).toBe('7');
});

test('未指定公用常數時，使用亂數產生的公用常數', () => {
  for (let i = 0; i < 50; i++) {
    const ciphertext = encodeHandler('好', $config);
    const publicConst = Number(ciphertext.slice(-1));

    expect(publicConst).toBeGreaterThanOrEqual(0);
    expect(publicConst).toBeLessThan($config.prime.length);
  }
});

test('亂數產生的公用常數涵蓋質數表的每一個索引（0–9）', () => {
  const spy = jest.spyOn(Math, 'random');

  // 讓 Math.random() 依序落在每個索引的區間中央
  for (let i = 0; i < $config.prime.length; i++) {
    spy.mockReturnValue((i + 0.5) / $config.prime.length);
    expect(encodeHandler('好', $config).slice(-1)).toBe(`${i}`);
  }

  spy.mockRestore();
});
