// Shared script for the text pages (thank-you, privacy, terms): fonts, styles, support email.
import '@fontsource-variable/hanken-grotesk/wght.css';
import '@fontsource-variable/hanken-grotesk/wght-italic.css';
import './garbh.css';
import { fillSupportEmail } from './garbh-config.js';

fillSupportEmail();

// Thank-you page: Dodo returns with ?status=...; anything other than "succeeded" shows the retry note.
const status = new URLSearchParams(location.search).get('status');
const failed = document.querySelector('[data-pay-failed]');
if (failed && status && status !== 'succeeded') {
  failed.hidden = false;
  document.querySelector('[data-pay-ok]')?.setAttribute('hidden', '');
}
