import decodeSubstitutionCipher from '@/Function/decodeSubstitutionCipher';
import encodeSubstitutionCipher from '@/Function/encodeSubstitutionCipher';
import $config from '@/Test/_configParam';

/**
 * 替換式密碼轉換（編碼）
 * @param { String } payload
 * @param { Number } tableIndex
 * @param { Object } $config
 * @returns { String }
 */

test('測試替換式密碼轉換', () => {
  expect(
    encodeSubstitutionCipher('138694754795234975766626813655356290', 0, $config)
  ).toBe('l86gv47R2349v7666Eei55FB90A');
});

test('長度為奇數時，最後一個落單的數字原樣保留', () => {
  const evenResult = encodeSubstitutionCipher('1386', 0, $config);
  const oddResult = encodeSubstitutionCipher('13869', 0, $config);

  // 去掉結尾的替換表代號後比較
  expect(oddResult.slice(0, -1)).toBe(`${evenResult.slice(0, -1)}9`);
});

test('解碼後可以還原', () => {
  const payload = '13869475479';
  for (let tableIndex = 0; tableIndex < $config.table.length; tableIndex++) {
    const ciphertext = encodeSubstitutionCipher(payload, tableIndex, $config);
    expect(decodeSubstitutionCipher(ciphertext, $config)).toBe(payload);
  }
});
