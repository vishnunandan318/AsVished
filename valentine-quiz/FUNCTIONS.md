# Valentine quiz function guide

All local behavior is in `js/quiz.js`.

- `play()` prepares the fireworks sound; `playbg()` starts the background track.
- `showIntro()` displays the welcome screen and starts the background music.
- `loadQ()` renders the current question and its answer buttons, then moves to the Valentine prompt when the questions are complete.
- `answer(ans)` checks the selected answer, displays a reaction, and advances to the next question.
- `valentineQ()` renders the final Yes/No prompt.
- `yesClick()` grows the Yes button and, after repeated clicks, triggers fireworks and the gift screen.
- `noClick()` shrinks the No button and displays a playful response.
- `burstConfetti()` emits a sequence of confetti bursts.
- `confettiGifts()` shows the two gift choices.
- `letter()` displays the letter gift.
- `wordcloud()` displays the word-cloud gift.
- `backToGifts()` restores the gift choices after viewing a gift.

The `roses()` implementation is commented out and inactive.
