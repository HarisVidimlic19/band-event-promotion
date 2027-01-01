import { readFileSync } from 'node:fs';
import test from 'node:test';
import assert from 'node:assert/strict';
import { SITE_CONFIG } from '../dist/data.js';

const read = path => readFileSync(new URL('../dist/' + path, import.meta.url), 'utf8');
const home = read('index.html');
const menu = read('menu/index.html');

test('past event and menu links remain useful without JavaScript', () => {
  for (const id of ['event-venue', 'shows', 'ticket-box-office', 'ticket-questions', 'band', 'contact']) {
    assert.ok(home.includes('id="' + id + '"'), id);
  }
  for (const page of [home, menu]) {
    assert.doesNotMatch(page, /2511058|oakville-nye-buffet|data-event-end|google\.com\/maps/);
    assert.ok(page.includes('Hvala, Oakville!'));
  }
  assert.match(menu, /celebration has ended/);
  assert.match(menu, /href="\.\.\/#shows"/);
  assert.match(menu, /href="\.\.\/#contact"/);
  assert.doesNotMatch(menu, /tickettailor\.com|Buy tickets/i);
});

test('the band contact and order help are separate from future sales', () => {
  const booking = home.match(/<section id="contact"[\s\S]*?<\/section>/)?.[0];
  assert.ok(booking?.includes('href="' + SITE_CONFIG.facebookUrl + '"'));
  assert.match(home, /href="https:\/\/www\.tickettailor\.com\/self-service\/stopostoliveband"/);
  const listing = home.match(/<details id="ticket-box-office">([\s\S]*?)<\/details>/)?.[1];
  const snippet = listing?.match(/<template id="box-office-template">[\s\S]*?<\/template>/)?.[0];
  assert.ok(snippet?.includes('data-type="inline"'));
  assert.match(listing.replace(snippet, ''), /class="box-office-link /);
  assert.doesNotMatch(home.replace(snippet, ''), /cdn\.tickettailor\.com/);
});
