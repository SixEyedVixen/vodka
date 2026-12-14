import assert from 'node:assert/strict'
import test from 'node:test'
import { dualsenseFields, launchFields } from '../src/controls.ts'

test('Native gyro exposes driving mode, gravity space, sensitivity, and stabilization options', () => {
  const keys = dualsenseFields.filter(key => key.startsWith('dsGyro'))
  assert.deepEqual(keys, [
    'dsGyro', 'dsGyroDriving', 'dsGyroSpace', 'dsGyroX', 'dsGyroY',
    'dsGyroInvertY', 'dsGyroSmoothing', 'dsGyroTightening', 'dsGyroDeadzone',
  ])
  const fields = keys.map(key => launchFields.find(field => field.key === key))
  assert.deepEqual(
    fields.map(field => field.control),
    ['toggle', 'select', 'select', 'integer', 'integer', 'toggle', 'integer', 'decimal', 'decimal'],
  )
  assert.match(fields[0].label, /Hold L2/)
  assert.deepEqual(fields[1].choices.map(([value]) => value), ['r3_toggle', 'l2_hold', 'off'])
  assert.deepEqual(fields[2].choices.map(([value]) => value), ['player', 'world', 'local'])
  for (const axis of fields.slice(3, 5)) {
    assert.deepEqual([axis.min, axis.max, axis.unit], [1, 300, '%'])
  }
  assert.deepEqual([fields[6].min, fields[6].max, fields[6].unit], [0, 50, 'ms'])
  assert.deepEqual([fields[7].min, fields[7].max, fields[7].unit], [0, 20, '°/s'])
  assert.deepEqual([fields[8].min, fields[8].max, fields[8].unit], [0, 5, '°/s'])
})
