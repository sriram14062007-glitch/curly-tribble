/* ==========================================================================
   AURA 2026 // Unit & Validation Tests (Node Built-in Test Runner)
   Run via: npm test
   ========================================================================== */

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { generateFanConciergeResponse, generateOperationalResolution } from '../services/genAiEngine.js';

test('Fan Concierge: Step-free wheelchair ADA query routes correctly with decisionTrace', async () => {
  const response = await generateFanConciergeResponse('I need a step-free route to Section 112', {
    language: 'English',
    stepFreeOnly: true,
    sensoryCalmOnly: false
  });
  assert.equal(response.category, 'Accessibility & Step-Free Navigation');
  assert.ok(response.reply.includes('Elevator') || response.reply.includes('step-free'));
  assert.ok(response.decisionTrace, 'Should include explainable AI decisionTrace');
  assert.ok(Array.isArray(response.decisionTrace.rulesApplied));
});

test('Fan Concierge: Express Concessions query directs to Bay 114 with queue telemetry trace', async () => {
  const response = await generateFanConciergeResponse('Where can I get tacos without waiting in line?', {
    language: 'English'
  });
  assert.equal(response.category, 'Smart Concessions & Queue Bypass');
  assert.ok(response.reply.includes('Bay 114'));
  assert.ok(response.decisionTrace.telemetrySource.includes('Queue'));
});

test('Fan Concierge: Multilingual translation works for Spanish queries', async () => {
  const response = await generateFanConciergeResponse('¿Dónde está la sala sensorial?', {
    language: 'Spanish'
  });
  assert.ok(response.reply.length > 0);
});

test('Operational Decision Copilot: Gate Bottleneck generates multi-department action plan', async () => {
  const mockStadium = { name: 'MetLife Stadium' };
  const res = await generateOperationalResolution('Gate B density at 88%', mockStadium);
  assert.ok(res.actionCode);
  assert.ok(Array.isArray(res.steps));
  assert.ok(res.steps.length >= 3);
});
