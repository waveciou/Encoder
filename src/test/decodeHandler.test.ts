import decodeHandler from '@/Function/decodeHandler';
import encodeHandler from '@/Function/encodeHandler';
import $config from '@/Test/_configParam';

/**
 * 解碼演算法
 * @param { String } ciphertext
 * @param { Object } $config
 * @returns { String }
 */

test('測試密文轉換', () => {
  expect(decodeHandler('106630', $config)).toBe('好');
  expect(decodeHandler('43011686200', $config)).toBe('👀');
  expect(decodeHandler('987960', $config)).toBe('error');
  expect(decodeHandler('138694754795234975766626813655356290', $config)).toBe(
    '我要加密的文字'
  );
});

test('無法轉換成數字的輸入會回傳 error', () => {
  expect(decodeHandler('', $config)).toBe('error');
  expect(decodeHandler('abc', $config)).toBe('error');
});

test('解出的值不是合法 unicode（小於 32 且不是換行）時回傳 error', () => {
  const invalidCiphertext = encodeHandler('\u0000', $config, 0);
  expect(decodeHandler(invalidCiphertext, $config)).toBe('error');
});

test('只要其中一個字元不合法，即使後面的字元合法也回傳 error', () => {
  const ciphertext = encodeHandler('\u0000好', $config, 0);
  expect(decodeHandler(ciphertext, $config)).toBe('error');
});
