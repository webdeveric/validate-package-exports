import { parseArgs, type ParseArgsConfig } from 'node:util';

import { deepFreeze } from '@webdeveric/utils/deepFreeze';
import { is } from '@webdeveric/utils/predicate/factory/is';
import { isStringWithLength } from '@webdeveric/utils/predicate/isStringWithLength';

import { cliArgsConfig } from '@src/arguments.js';
import type { CliOptions } from '@src/types.js';

import { parseConcurrency } from './parseConcurrency.js';

/**
 * Process the raw CLI arguments (`argv`) into a readonly `CliOptions` object.
 *
 * @example
 * ```ts
 * const options = getCliOptions(process.argv);
 * ```
 */
export function getCliOptions(args?: NodeJS.Process['argv']): Readonly<CliOptions> {
  const config = {
    // Allow passing in `args` for testing.
    args,
    ...cliArgsConfig,
  } satisfies ParseArgsConfig;

  const { values, positionals } = parseArgs(config);

  const isReporter = is(...config.options.reporter.options);

  return deepFreeze({
    bail: values.bail,
    check: values.check,
    concurrency: parseConcurrency(values.concurrency),
    reporter: isReporter(values.reporter) ? values.reporter : config.options.reporter.default,
    devCondition: values['dev-condition']
      .flatMap((item) => item.split(',').map((singleDevCondition) => singleDevCondition.trim()))
      .filter(isStringWithLength),
    strictModuleType: values['strict-module-type'],
    info: values.info,
    verbose: values.verbose,
    debug: values.debug,
    help: values.help,
    version: values.version,
    packages: positionals.filter((positional) => positional.trim().length),
  });
}
