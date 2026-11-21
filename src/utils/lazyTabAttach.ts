/**
 * @license
 * Copyright 2026 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */

import type {ReadonlyServerConfig} from '../config/ServerConfig.js';

export function isLazyTabAttachEnabled(config: ReadonlyServerConfig): boolean {
  const {browserUrl, wsEndpoint, autoConnect} = config.resolved;
  return (
    process.env['CHROME_DEVTOOLS_MCP_LAZY_TAB_ATTACH'] === '1' &&
    Boolean(browserUrl || wsEndpoint || autoConnect)
  );
}
