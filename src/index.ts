import { formatRunLabel } from './run-label';

export function greet(name: string): string {
  return `hello, ${name}`;
}

console.log(`${greet('public-pr-page')} (${formatRunLabel('sample-pr')})`);
