// ==UserScript==
// @name         Make complaint form marker
// @namespace    local-openclaw
// @version      1.0.0
// @description  Highlights forms and adds a Norwegian complaint-template copy button.
// @match        *://*/*
// @grant        none
// ==UserScript==

(function () {
  'use strict';

  const template = 'Til klagebehandler\n\nJeg klager på behandlingen av min henvendelse. Skjemaet eller prosessen har ikke gitt meg en tydelig, rimelig eller forutsigbar oppfølging. Jeg ber om en konkret tilbakemelding, retting av feilen og informasjon om videre klageadgang.\n\nVennlig hilsen\n[Navn]';

  function copyTemplate(button) {
    const done = () => {
      button.textContent = 'Kopiert';
      setTimeout(() => { button.textContent = 'Make complaint'; }, 1200);
    };
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(template).then(done).catch(() => fallbackCopy(done));
    } else {
      fallbackCopy(done);
    }
  }

  function fallbackCopy(done) {
    const area = document.createElement('textarea');
    area.value = template;
    area.style.position = 'fixed';
    area.style.opacity = '0';
    document.body.appendChild(area);
    area.select();
    document.execCommand('copy');
    area.remove();
    done();
  }

  function markForms() {
    document.querySelectorAll('form').forEach((form, index) => {
      if (form.dataset.complaintMarked) return;
      form.dataset.complaintMarked = 'true';
      form.style.outline = '3px solid #ff4d6d';
      form.style.outlineOffset = '4px';
      form.style.background = 'rgba(255, 77, 109, 0.08)';

      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = 'Make complaint';
      button.dataset.complaintButton = 'true';
      button.style.cssText = 'position:relative;z-index:2147483647;margin:6px 0;padding:6px 10px;border:1px solid #ff4d6d;border-radius:999px;background:#1b1020;color:#fff;font:12px system-ui;cursor:pointer;';
      button.addEventListener('click', () => copyTemplate(button));
      form.insertAdjacentElement('beforebegin', button);
    });
  }

  markForms();
  new MutationObserver(markForms).observe(document.documentElement, { childList: true, subtree: true });
})();
