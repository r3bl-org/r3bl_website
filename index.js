// Footer copyright year.
var footer = document.querySelector('#footer');
var newNode = document.createElement('p');
newNode.appendChild(document.createTextNode(`Copyright ©R3BL ${new Date().getFullYear()}`));
footer.appendChild(newNode);

// Values ticker animation:
//   Phase 1 — Centered word-by-word cycle (15 s total, 76 WPM avg).
//   Phase 2 — Left-aligned "> " prompt typing finalSentence char-by-char.
//   Phase 3 — Hover tooltip enabled once typing finishes (.ticker-box--complete).
//
// HTML/CSS contract:
//   - index.html starts with .ticker-box--typing and .ticker-box--complete set so
//     no-JS visitors and prefers-reduced-motion users immediately see the final
//     left-aligned text and working hover tooltip.
//   - This script strips those classes before Phase 1 and restores them as each
//     phase begins/completes.
//   - When editing `words` or `finalSentence`, keep .sr-only, fallback #ticker-typed,
//     and #ticker-tooltip in index.html in sync.
var tickerBoxEl = document.querySelector('.ticker-box');
var tickerEl = document.querySelector('#ticker-typed');
var prefersReducedMotion =
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (tickerEl && !prefersReducedMotion) {
    var words = [
        'Agency',
        'over',
        'AI.',
        'Assistance',
        'over',
        'automation.',
        'Choice',
        'over',
        'social algorithms.',
        'Meaning',
        'over',
        'metrics.',
        'Autonomy',
        'over',
        'autocracy.',
        'Democracy',
        'over',
        'oligarchy.',
    ];
    var finalSentence = 'Preserve your agency. Stay empowered.';
    var startDelayMs = 1000;
    var wordIndex = 0;

    // Reset from the static fallback state before Phase 1 begins.
    tickerEl.textContent = '';
    if (tickerBoxEl) {
        tickerBoxEl.classList.remove('ticker-box--typing', 'ticker-box--complete');
    }

    // Per-word cadence: fast connector ("over"), steady opening noun, longer beat
    // on sentence-ending words (".") so each statement lands.
    function getWordDelayMs(word) {
        if (word === 'over') {
            return 500;
        }
        if (word.endsWith('.')) {
            return 1100;
        }
        return 900;
    }

    // Phase 2: append characters with recursive setTimeout (no external library).
    // Holds on "> " for 200 ms, types at 65 ms/char, pauses 400 ms after ".".
    function startFinalTyping() {
        if (tickerBoxEl) {
            tickerBoxEl.classList.add('ticker-box--typing');
        }

        var promptPrefix = '> ';
        var charIndex = 0;
        tickerEl.textContent = promptPrefix;

        function typeNextChar() {
            charIndex += 1;
            tickerEl.textContent = promptPrefix + finalSentence.slice(0, charIndex);
            if (charIndex < finalSentence.length) {
                var lastChar = finalSentence.charAt(charIndex - 1);
                var delay = lastChar === '.' ? 400 : 65;
                setTimeout(typeNextChar, delay);
            } else if (tickerBoxEl) {
                // Phase 3: unlock hover tooltip in css/styles.css.
                tickerBoxEl.classList.add('ticker-box--complete');
            }
        }
        setTimeout(typeNextChar, 200);
    }

    // Phase 1: step through `words` with variable delays via recursive setTimeout.
    function showNextWord() {
        if (wordIndex >= words.length) {
            startFinalTyping();
            return;
        }
        var currentWord = words[wordIndex];
        tickerEl.textContent = currentWord;
        wordIndex += 1;
        setTimeout(showNextWord, getWordDelayMs(currentWord));
    }

    setTimeout(showNextWord, startDelayMs);
}
