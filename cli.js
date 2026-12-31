#!/usr/bin/env node
import { readFileSync } from 'node:fs'
import { evaluate } from './index.js'
try {
  const result = evaluate(JSON.parse(readFileSync(0,'utf8')))
  console.log(JSON.stringify(result))
  process.exitCode = result.pass ? 0 : 1
} catch {
  console.error('Invalid input')
  process.exitCode = 2
}
