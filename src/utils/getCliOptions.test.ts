import { availableParallelism } from 'node:os';

import { describe, expect, it } from 'vitest';

import type { CliOptions } from '@src/types.js';

import { getCliOptions } from './getCliOptions.js';

describe('getCliOptions()', () => {
  it('Returns CliOptions', () => {
    expect(getCliOptions([])).toEqual({
      bail: process.env['CI'] === 'true',
      check: false,
      concurrency: availableParallelism(),
      devCondition: [],
      strictModuleType: false,
      info: process.env['RUNNER_DEBUG'] === '1',
      reporter: 'text',
      verbose: false,
      debug: false,
      help: false,
      version: false,
      packages: [],
    } satisfies CliOptions);

    expect(getCliOptions(['./some-path/package.json', '--bail', '--info', '--check', '--concurrency=1'])).toEqual({
      bail: true,
      check: true,
      concurrency: 1,
      devCondition: [],
      strictModuleType: false,
      info: true,
      reporter: 'text',
      verbose: false,
      debug: false,
      help: false,
      version: false,
      packages: ['./some-path/package.json'],
    } satisfies CliOptions);

    expect(getCliOptions(['--bail', '--no-bail'])).toEqual(
      expect.objectContaining({
        bail: false,
      }),
    );

    expect(getCliOptions(['--info', '--no-info'])).toEqual(
      expect.objectContaining({
        info: false,
      }),
    );

    expect(getCliOptions(['--debug', '--no-debug'])).toEqual(
      expect.objectContaining({
        debug: false,
      }),
    );

    // The last flag wins.
    expect(getCliOptions(['--no-bail', '--bail'])).toEqual(
      expect.objectContaining({
        bail: true,
      }),
    );
  });

  it('--dev-condition flag', () => {
    // Single value
    expect(getCliOptions(['--dev-condition', '@webdeveric/example'])).toEqual({
      bail: process.env['CI'] === 'true',
      check: false,
      concurrency: availableParallelism(),
      devCondition: ['@webdeveric/example'],
      strictModuleType: false,
      info: process.env['RUNNER_DEBUG'] === '1',
      reporter: 'text',
      verbose: false,
      debug: false,
      help: false,
      version: false,
      packages: [],
    } satisfies CliOptions);

    // Multiple values
    expect(
      getCliOptions(['--dev-condition', '@webdeveric/example1', '--dev-condition', '@webdeveric/example2']),
    ).toEqual({
      bail: process.env['CI'] === 'true',
      check: false,
      concurrency: availableParallelism(),
      devCondition: ['@webdeveric/example1', '@webdeveric/example2'],
      strictModuleType: false,
      info: process.env['RUNNER_DEBUG'] === '1',
      reporter: 'text',
      verbose: false,
      debug: false,
      help: false,
      version: false,
      packages: [],
    } satisfies CliOptions);

    // CSV string
    expect(getCliOptions(['--dev-condition', '@webdeveric/example1,@webdeveric/example2'])).toEqual({
      bail: process.env['CI'] === 'true',
      check: false,
      concurrency: availableParallelism(),
      devCondition: ['@webdeveric/example1', '@webdeveric/example2'],
      strictModuleType: false,
      info: process.env['RUNNER_DEBUG'] === '1',
      reporter: 'text',
      verbose: false,
      debug: false,
      help: false,
      version: false,
      packages: [],
    } satisfies CliOptions);

    // CSV string with whitespace padding
    expect(getCliOptions(['--dev-condition', ' @webdeveric/example1 , @webdeveric/example2 '])).toEqual({
      bail: process.env['CI'] === 'true',
      check: false,
      concurrency: availableParallelism(),
      devCondition: ['@webdeveric/example1', '@webdeveric/example2'],
      strictModuleType: false,
      info: process.env['RUNNER_DEBUG'] === '1',
      reporter: 'text',
      verbose: false,
      debug: false,
      help: false,
      version: false,
      packages: [],
    } satisfies CliOptions);
  });

  it('Throws when given incorrect arguments', () => {
    expect(() => {
      getCliOptions(['--not-a-real-flag']);
    }).toThrow();
  });
});
