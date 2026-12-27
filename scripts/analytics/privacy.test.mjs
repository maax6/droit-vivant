import test from 'node:test';
import assert from 'node:assert/strict';
import {
  CONSENT_MAX_AGE, createAnalyticsController, filterEvent, privacyOptions, readConsent, saveConsent,
} from './privacy.mjs';

const origin = 'https://droit-vivant.maxzer.fr';
const both = { analytics: true, replay: true };
const neither = { analytics: false, replay: false };
const search = origin + '/?q=RECHERCHE#PRIVE';
const page = origin + '/';

test('le replay exclut les textes qui répètent la recherche et les tags saisis', () => {
  const options = privacyOptions(both, origin).session_recording;
  assert.equal(options.maskAllInputs, true);
  const blocked = options.blockSelector.split(/,\s*/);
  for (const selector of ['#empty-q', '#count', '.ph-no-capture', '[data-analytics-private]']) {
    assert.ok(blocked.includes(selector), selector);
  }
  assert.equal(options.maskCapturedNetworkRequestFn({ name: search }).name, page);
});

test('la heatmap regroupe les points de la même page sans conserver la recherche', () => {
  const data = {
    [search]: [{ x: 1, y: 2, type: 'click' }],
    [page]: [{ x: 3, y: 4, type: 'mousemove' }],
    ['/?q=AUTRE']: [{ x: 5, y: 6, type: 'click' }],
    ['/fiches/exemple.html#PRIVE']: [{ x: 7, y: 8, type: 'click' }],
    'mailto:PRIVE@example.test': [{ x: 9 }],
  };
  const event = { event: '$$heatmap', properties: { $heatmap_data: data } };
  const result = filterEvent(event, both, origin);
  assert.deepEqual(result.properties.$heatmap_data, {
    [page]: [...data[search], ...data[page], ...data['/?q=AUTRE']],
    [origin + '/fiches/exemple.html']: data['/fiches/exemple.html#PRIVE'],
  });
  assert.equal(data[search].length, 1);
});

test('les mesures Web Vitals gardent les valeurs et nettoient aussi les URL imbriquées', () => {
  const metric = {
    name: 'LCP', value: 123, navigationURL: search, $current_url: search,
    attribution: { url: '/image.webp?q=PRIVE', entries: [{ name: search, duration: 12 }] },
  };
  const event = { event: '$web_vitals', properties: {
    $web_vitals_LCP_event: metric, $web_vitals_FCP_event: { navigationURL: search },
    $web_vitals_LCP_value: 123, $current_url: search,
  } };
  const { properties } = filterEvent(event, both, origin);
  assert.equal(properties.$web_vitals_LCP_value, 123);
  assert.equal(properties.$web_vitals_FCP_event.navigationURL, page);
  assert.equal(properties.$current_url, page);
  assert.deepEqual(properties.$web_vitals_LCP_event, {
    name: 'LCP', value: 123, navigationURL: page, $current_url: page,
    attribution: { url: origin + '/image.webp', entries: [{ name: page, duration: 12 }] },
  });
  assert.equal(metric.navigationURL, search);
});

test('les statistiques et le replay suivent deux choix indépendants', () => {
  for (const analytics of [false, true]) for (const replay of [false, true]) {
    const consent = { analytics, replay };
    const options = privacyOptions(consent, origin);
    assert.equal(options.disable_session_recording, !replay);
    assert.equal(options.capture_heatmaps, analytics);
    assert.equal(Boolean(options.capture_performance), analytics);
    for (const event of ['$pageview', '$$heatmap', '$web_vitals', '$snapshot']) {
      assert.equal(Boolean(filterEvent({ event, properties: {} }, consent, origin)),
        event === '$snapshot' ? replay : analytics);
    }
  }
});

test('un refus est mémorisé et un choix expiré ou illisible est ignoré', () => {
  let value;
  const storage = { getItem: () => value, setItem: (_, v) => { value = v; } };
  assert.equal(readConsent(storage), null);
  const refusal = saveConsent(storage, neither, 10);
  assert.deepEqual(readConsent(storage, 11), refusal);
  saveConsent(storage, both, 20);
  assert.equal(readConsent(storage, 20 + CONSENT_MAX_AGE), null);
  value = '{';
  assert.equal(readConsent(storage), null);
});

test('aucun chargement sans accord et aucune initialisation si le choix est retiré en cours de chargement', async () => {
  let loads = 0;
  let resolve;
  const tracker = createAnalyticsController({ origin, loadSdk: () => {
    loads++;
    return new Promise(done => { resolve = done; });
  } });
  tracker.capture('$pageview');
  await tracker.apply(neither);
  assert.equal(loads, 0);
  const pending = tracker.apply(both);
  await tracker.apply(neither);
  resolve({ init: () => assert.fail('initialisation après retrait') });
  await pending;
  assert.equal(loads, 1);
});
