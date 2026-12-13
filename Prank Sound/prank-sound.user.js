// ==UserScript==
// @name         Prank Sound URL Bridge
// @namespace    https://tretiy1337.github.io/
// @version      1.0.0
// @description  Sends the current MyInstants sound page URL to the embedded Prank Sound page.
// @match        https://www.myinstants.com/*
// @run-at       document-start
// @grant        none
// ==/UserScript==

(function () {
  'use strict';

  const TARGET_ORIGIN = 'https://tretiy1337.github.io';
  const MESSAGE_TYPE = 'PRANK_SOUND_MYINSTANTS_URL';

  function sendCurrentUrl() {
    if (window.parent === window) return;
    window.parent.postMessage({
      type: MESSAGE_TYPE,
      url: window.location.href
    }, TARGET_ORIGIN);
  }

  const originalPushState = history.pushState;
  history.pushState = function () {
    const result = originalPushState.apply(this, arguments);
    setTimeout(sendCurrentUrl, 0);
    return result;
  };

  const originalReplaceState = history.replaceState;
  history.replaceState = function () {
    const result = originalReplaceState.apply(this, arguments);
    setTimeout(sendCurrentUrl, 0);
    return result;
  };

  window.addEventListener('popstate', sendCurrentUrl);
  window.addEventListener('hashchange', sendCurrentUrl);
  window.addEventListener('pageshow', sendCurrentUrl);
  setTimeout(sendCurrentUrl, 0);
})();
