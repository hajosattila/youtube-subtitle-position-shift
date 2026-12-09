// ==UserScript==
// @name         YouTube Subtitle Position Shift
// @namespace    youtube-subtitle-shift
// @version      1.0.0
// @description  Shifts YouTube subtitles 12% higher to prevent them from being covered by player controls or docked too low.
// @author       Archttila
// @license      MIT
// @match        https://www.youtube.com/*
// @grant        none
// ==/UserScript==

(function () {
    'use strict';

    const applyShift = () => {
        const captionWindow = document.querySelector('.ytp-caption-window-bottom, .caption-window');
        if (captionWindow) {
            captionWindow.style.setProperty('bottom', '12%', 'important');
            captionWindow.style.setProperty('margin-bottom', '0px', 'important');
        }
    };

    const observer = new MutationObserver(applyShift);

    observer.observe(document.body, {
        childList: true,
        subtree: true
    });
})();