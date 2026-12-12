import decodeHandler from '@/Function/decodeHandler';
import decodeSubstitutionCipher from '@/Function/decodeSubstitutionCipher';
import encodeHandler from '@/Function/encodeHandler';
import encodeSubstitutionCipher from '@/Function/encodeSubstitutionCipher';
import getRandomNumber from '@/Function/getRandomNumber';
import $config from '@/Test/_configParam';

/**
 * 完整流程測試：明文 → 凱薩密碼 → 替換式密碼 → 解回明文
 * 流程與 app.tsx 的 computedCode() 相同
 */

const encode = (
  plaintext: string,
  publicConst?: number,
  tableIndex?: number
): string => {
  const code: string = encodeHandler(plaintext, $config, publicConst);
  const tableKey: number =
    tableIndex ?? getRandomNumber(0, $config.tableKeyword.length);
  return encodeSubstitutionCipher(code, tableKey, $config);
};

const decode = (ciphertext: string): string => {
  const code: string = decodeSubstitutionCipher(ciphertext, $config);
  return decodeHandler(code, $config);
};

const samples: [string, string][] = [
  ['單一英文字母', 'x'],
  ['英文句子與標點', 'Hello, World!'],
  ['全部小寫字母', 'abcdefghijklmnopqrstuvwxyz'],
  ['數字', '1234567890'],
  ['中文', '我要加密的文字'],
  ['日文半形片假名', 'ｶﾀｶﾅ'],
  ['emoji（surrogate pair）', '👀🎉'],
  ['換行（\\n）', '第一行\n第二行'],
  ['中英混合長字串（超過 10 個字元，私用常數會循環）', '這是 a long 測試 string，含 12345！'],
];

describe('完整流程：所有公用常數 × 所有替換表都能還原明文', () => {
  test.each(samples)('%s', (_label, plaintext) => {
    const failures: string[] = [];

    for (let publicConst = 0; publicConst < $config.prime.length; publicConst++) {
      for (let table = 0; table < $config.table.length; table++) {
        const result = decode(encode(plaintext, publicConst, table));
        if (result !== plaintext) {
          failures.push(`公用常數 ${publicConst}、替換表 ${table} → ${JSON.stringify(result)}`);
        }
      }
    }

    expect(failures).toEqual([]);
  });
});

describe('完整流程：使用真正的亂數（與 app 實際執行相同）', () => {
  test.each(samples)('%s', (_label, plaintext) => {
    for (let i = 0; i < 50; i++) {
      expect(decode(encode(plaintext))).toBe(plaintext);
    }
  });
});

describe('密文特性', () => {
  const plaintext = '我要加密的文字';

  test('同一段明文用不同的公用常數，會產生不同的密文', () => {
    const ciphertexts = new Set(
      $config.prime.map((_prime, publicConst) => encode(plaintext, publicConst, 0))
    );
    expect(ciphertexts.size).toBe($config.prime.length);
  });

  test('同一段明文用不同的替換表，會產生不同的密文', () => {
    const ciphertexts = new Set(
      $config.table.map((_table, tableIndex) => encode(plaintext, 0, tableIndex))
    );
    expect(ciphertexts.size).toBe($config.table.length);
  });

  test('密文最後一個字元是替換表代號', () => {
    for (let tableIndex = 0; tableIndex < $config.table.length; tableIndex++) {
      const ciphertext = encode(plaintext, 0, tableIndex);
      expect(ciphertext.slice(-1)).toBe($config.tableKeyword[tableIndex]);
    }
  });
});
