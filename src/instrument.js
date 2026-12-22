import { execFileSync } from 'node:child_process';
import * as Sentry from '@sentry/node';

/** The release is the full commit SHA, so an event can be traced back to the exact code. */
function currentRelease() {
  if (process.env.SENTRY_RELEASE) return process.env.SENTRY_RELEASE;
  try {
    return execFileSync('git', ['rev-parse', '--verify', 'HEAD'], {
      cwd: import.meta.dirname,
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
    }).trim();
  } catch {
    return undefined;
  }
}

const dsn = process.env.SENTRY_DSN;
const release = currentRelease();

if (!dsn) console.warn('SENTRY_DSN is not set: errors will not be sent to Sentry');
if (!release) console.warn('No commit found: events will have no release');

Sentry.init({
  dsn,
  release,
  environment: process.env.SENTRY_ENVIRONMENT ?? 'production',
  tracesSampleRate: 1,
});
