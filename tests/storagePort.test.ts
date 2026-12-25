import type { StorageResult, StorageUploadInput } from '@ankhorage/contracts/storage';
import { describe, expect, test } from 'bun:test';

import type { StoragePort } from '../src/index.js';

/*** Build an in-memory StoragePort from the published Contracts storage values. */
const createMemoryStoragePort = (): StoragePort => {
  const success: StorageResult = { ok: true };

  return {
    upload: ({ body: _body, ...asset }: StorageUploadInput) =>
      Promise.resolve({ ok: true, data: { asset } }),
    remove: () => Promise.resolve(success),
    list: () => Promise.resolve({ ok: true, data: { objects: [] } }),
    resolve: ({ access = 'public', bucket, path }) =>
      Promise.resolve({
        ok: true,
        data: { asset: { access, bucket, path, url: `memory://${bucket}/${path}` } },
      }),
  };
};

describe('StoragePort', () => {
  test('is implementable with the released Contracts storage values', async () => {
    const port = createMemoryStoragePort();
    const location = { bucket: 'media', path: 'a.png' };

    expect(await port.upload({ ...location, body: new Uint8Array([1]) })).toEqual({
      ok: true,
      data: { asset: location },
    });
    expect(await port.list({ bucket: 'media' })).toEqual({ ok: true, data: { objects: [] } });
    expect(await port.resolve(location)).toEqual({
      ok: true,
      data: { asset: { ...location, access: 'public', url: 'memory://media/a.png' } },
    });
    expect(await port.remove(location)).toEqual({ ok: true });
  });
});
