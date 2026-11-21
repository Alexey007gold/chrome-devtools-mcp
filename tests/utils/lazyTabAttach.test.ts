/**
 * @license
 * Copyright 2026 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */

import assert from 'node:assert';
import {afterEach, beforeEach, describe, it} from 'node:test';

import {isLazyTabAttachEnabled} from '../../src/utils/lazyTabAttach.js';
import {createMockServerConfig} from '../mocks.js';

const ENV_KEY = 'CHROME_DEVTOOLS_MCP_LAZY_TAB_ATTACH';

describe('isLazyTabAttachEnabled', () => {
  let saved: string | undefined;

  beforeEach(() => {
    saved = process.env[ENV_KEY];
  });

  afterEach(() => {
    if (saved === undefined) {
      delete process.env[ENV_KEY];
    } else {
      process.env[ENV_KEY] = saved;
    }
  });

  it('is enabled when the env var is set and the server connects to Chrome', () => {
    process.env[ENV_KEY] = '1';
    assert.strictEqual(
      isLazyTabAttachEnabled(createMockServerConfig({autoConnect: true})),
      true,
    );
    assert.strictEqual(
      isLazyTabAttachEnabled(
        createMockServerConfig({browserUrl: 'http://127.0.0.1:9222'}),
      ),
      true,
    );
    assert.strictEqual(
      isLazyTabAttachEnabled(
        createMockServerConfig({wsEndpoint: 'ws://127.0.0.1:9222/devtools'}),
      ),
      true,
    );
  });

  it('is disabled when the server launches Chrome', () => {
    process.env[ENV_KEY] = '1';
    assert.strictEqual(isLazyTabAttachEnabled(createMockServerConfig()), false);
  });

  it('is disabled when the env var is not set', () => {
    delete process.env[ENV_KEY];
    assert.strictEqual(
      isLazyTabAttachEnabled(createMockServerConfig({autoConnect: true})),
      false,
    );
  });
});
