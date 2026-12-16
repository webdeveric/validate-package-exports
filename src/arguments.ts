import { availableParallelism } from 'node:os';

import type { CustomParseArgsConfig } from '@src/types.js';

export const cliArgsConfig = Object.freeze({
  allowPositionals: true,
  strict: true,
  allowNegative: true,
  tokens: false,
  options: {
    concurrency: {
      type: 'string',
      short: 'c',
      default: availableParallelism().toString(),
      description: 'How many tasks to do at the same time',
    },
    'dev-condition': {
      type: 'string',
      multiple: true,
      default: [],
      description:
        'Specify which custom conditions are used only during development\nRepeat the flag or use a comma-separated list',
    },
    reporter: {
      type: 'string',
      default: 'text' as const,
      options: ['text', 'ndjson', 'json', 'sarif', 'github'] as const,
      description: 'Reporter to use for output',
    },
    'strict-module-type': {
      type: 'boolean',
      default: false,
      showNegative: true,
      description: '"require" condition must use "commonjs" and "import"/"module-sync" conditions must use "module"',
    },
    bail: {
      type: 'boolean',
      short: 'b',
      default: process.env['CI'] === 'true',
      showNegative: true,
      description: 'Stop processing at the first error\nEnabled by default when CI=true',
    },
    check: {
      type: 'boolean',
      short: 's',
      default: false,
      showNegative: true,
      description: 'Check syntax of JS files',
    },
    info: {
      type: 'boolean',
      short: 'i',
      default: process.env['RUNNER_DEBUG'] === '1',
      showNegative: true,
      description: 'Show info messages\nEnabled by default when RUNNER_DEBUG=1',
    },
    verbose: {
      type: 'boolean',
      default: false,
      showNegative: true,
      description: 'Use verbose output',
    },
    debug: {
      type: 'boolean',
      short: 'd',
      default: process.env['RUNNER_DEBUG'] === '1',
      showNegative: true,
      description: 'Show debug messages\nEnabled by default when RUNNER_DEBUG=1',
    },
    version: {
      type: 'boolean',
      default: false,
      short: 'v',
      hideDefault: true,
      description: 'Print the version number',
    },
    help: {
      type: 'boolean',
      default: false,
      short: 'h',
      hideDefault: true,
      description: 'Show this help screen',
    },
  },
} satisfies CustomParseArgsConfig);
