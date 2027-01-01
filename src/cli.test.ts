import assert from 'node:assert/strict'
import { test } from 'node:test'
import { run } from './cli.ts'

function cli(...args: string[]) {
  const out: string[] = []
  const err: string[] = []
  const status = run(
    args,
    (line) => out.push(line),
    (line) => err.push(line),
  )
  return { status, out: out.join('\n'), err: err.join('\n') }
}

test('greets', () => {
  assert.deepEqual(cli('Ada'), { status: 0, out: 'Hello, Ada!', err: '' })
  assert.equal(cli('--loud', 'Ada').out, 'HELLO, ADA!')
})

test('prints help and version', () => {
  assert.match(cli('--help').out, /^Usage: my-project/)
  assert.match(cli('--version').out, /^my-project \d+\.\d+\.\d+/)
})

test('explains wrong usage on stderr', () => {
  for (const args of [[], ['a', 'b'], ['--nope']]) {
    const result = cli(...args)
    assert.equal(result.status, 2)
    assert.equal(result.out, '')
    assert.match(result.err, /Usage: my-project/)
  }
})
