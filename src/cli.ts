import { readFileSync } from 'node:fs'
import { parseArgs } from 'node:util'

const usage = `Usage: my-project [options] NAME

Options:
  --loud         Greet in capital letters
  -h, --help     Show this help
  -v, --version  Show the version`

type Write = (line: string) => void

/** Returns the exit status: 0 for success and 2 for wrong usage. */
export function run(args: string[], out: Write, err: Write): number {
  let parsed: ReturnType<typeof parse>
  try {
    parsed = parse(args)
  } catch (error) {
    err(`${(error as Error).message}\n\n${usage}`)
    return 2
  }
  const { values, positionals } = parsed
  if (values.help) {
    out(usage)
    return 0
  }
  if (values.version) {
    out(`my-project ${version()}`)
    return 0
  }
  const [name, ...rest] = positionals
  if (!name || rest.length) {
    err(usage)
    return 2
  }
  const greeting = `Hello, ${name}!`
  out(values.loud ? greeting.toUpperCase() : greeting)
  return 0
}

function parse(args: string[]) {
  return parseArgs({
    args,
    allowPositionals: true,
    options: {
      loud: { type: 'boolean' },
      help: { type: 'boolean', short: 'h' },
      version: { type: 'boolean', short: 'v' },
    },
  })
}

// `src` and `dist` are both one level below package.json.
function version(): string {
  return JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8')).version
}
