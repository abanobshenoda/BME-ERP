import { describe, expect, it } from 'vitest';
import { parseServerConfig } from './index.js';

describe('parseServerConfig', () => {
  it('applies defaults when no values are supplied', () => {
    expect(parseServerConfig({})).toEqual({
      NODE_ENV: 'development',
      PORT: 3000,
    });
  });

  it('parses valid environment values', () => {
    expect(parseServerConfig({ NODE_ENV: 'test', PORT: '4000' })).toEqual({
      NODE_ENV: 'test',
      PORT: 4000,
    });
  });

  it('rejects invalid environment names and ports', () => {
    expect(() => parseServerConfig({ NODE_ENV: 'local', PORT: '70000' })).toThrow();
  });
});
