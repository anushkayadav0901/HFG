import test from 'node:test';
import assert from 'node:assert/strict';
import { classifyVoiceCommand } from '../src/data/voiceCommands.ts';
import { detectCrash } from '../src/features/sos/crashRules.ts';

const normal = { lat: 0, lon: 0, speedKmh: 40, accelerationG: 0.2, orientation: 'normal', vibration: 10 };

test('normal movement and isolated vibration do not raise crash', () => {
  assert.equal(detectCrash(normal, { ...normal, speedKmh: 38 }).crashed, false);
  assert.equal(detectCrash(normal, { ...normal, vibration: 75 }).crashed, false);
});

test('sudden stop with impact and tilt is a critical crash', () => {
  const result = detectCrash(normal, { ...normal, speedKmh: 0, accelerationG: 4.2, orientation: 'flipped', vibration: 95 });
  assert.equal(result.crashed, true);
  assert.equal(result.severity, 'critical');
});

test('voice commands route to actual application workflows', () => {
  assert.equal(classifyVoiceCommand('SOS, send help'), 'sos');
  assert.equal(classifyVoiceCommand('मदद चाहिए'), 'sos');
  assert.equal(classifyVoiceCommand('Find nearby hospital'), 'hospitals');
  assert.equal(classifyVoiceCommand('Book an appointment'), 'appointments');
  assert.equal(classifyVoiceCommand('Show my medical record'), 'vault');
  assert.equal(classifyVoiceCommand('What is this medicine for?'), 'chat');
});

test('negative emergency phrase does not initiate SOS', () => {
  assert.equal(classifyVoiceCommand('No SOS, false alarm'), 'chat');
});
