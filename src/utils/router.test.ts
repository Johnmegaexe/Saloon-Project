import test from 'node:test';
import assert from 'node:assert/strict';
import { buildBookingHash, buildRouteHash, parseRoute } from './router';

test('parseRoute resolves home and unknown routes cleanly', () => {
  assert.deepEqual(parseRoute(''), { page: 'home' });
  assert.deepEqual(parseRoute('#/'), { page: 'home' });
  assert.deepEqual(parseRoute('#/unknown-page'), { page: 'home' });
});

test('parseRoute resolves all service pages', () => {
  assert.equal(parseRoute('#/hair-styling').page, 'hair-styling');
  assert.equal(parseRoute('#/shaving').page, 'shaving');
  assert.equal(parseRoute('#/beauty').page, 'beauty');
  assert.equal(parseRoute('#/nails-brows').page, 'nails-brows');
});

test('parseRoute extracts valid preselected service and treatment on contact route', () => {
  const hash = buildBookingHash('beauty', 'hydra-glow-facial');
  assert.equal(hash, '#/contact?service=beauty&treatment=hydra-glow-facial');

  assert.deepEqual(parseRoute(hash), {
    page: 'contact',
    preselectedService: 'beauty',
    preselectedTreatment: 'hydra-glow-facial',
  });
});

test('parseRoute drops mismatched treatment IDs safely', () => {
  const parsed = parseRoute('#/contact?service=shaving&treatment=knotless-braids');
  assert.deepEqual(parsed, {
    page: 'contact',
    preselectedService: 'shaving',
    preselectedTreatment: undefined,
  });
});

test('buildRouteHash produces expected hashes', () => {
  assert.equal(buildRouteHash('home'), '#/');
  assert.equal(buildRouteHash('hair-styling'), '#/hair-styling');
  assert.equal(buildRouteHash('contact'), '#/contact');
});
