# Wordfall function guide

All game logic is in `js/game.js`.

## Interface and feedback

- `setStatus()` updates the live game status.
- `updateScore()` changes the score and displayed score value.
- `updateModeInstructions()` refreshes the mode-specific instructions and controls.
- `setOptionsDisabled()` locks or unlocks mode and category controls during play.
- `setCorrection()` and `clearCorrection()` show or remove spelling feedback.

## Sound and speech

- `playSuccessSound()` and `playWrongSound()` trigger answer effects.
- `playEffect()` safely starts an audio effect; `pauseTrack()` pauses and resets a track.
- `updateBackgroundMusic()` selects the idle or in-game music based on game state and the sound setting.
- `speakWord()` uses browser speech synthesis for Listen & type mode.
- `toggleSound()` turns background music and effects on or off.

## Word and round lifecycle

- `createWord()` selects a category word, chooses a lane, creates a falling tile, and speaks it in listen mode.
- `removeWord()` removes a resolved tile from the page and active-word list.
- `updateTargets()` highlights visible words that match the current input prefix.
- `recordMistake()` applies the requested penalty, updates mistake feedback, and reports whether the mistake limit was reached.
- `continueAfterListenCorrection()` waits for correction feedback before removing the word and continuing or ending the round.
- `animate()` advances falling words, updates the timer, and handles missed words.
- `startGame()` initializes a round and starts word spawning/animation.
- `endGame()` stops timers and animation and displays the final score and summary.
- `restartGame()` resets score, counters, controls, and round state.

## Input behavior

The input listeners accept an exact word match, score a correct answer, process incorrect submissions as mistakes, and handle mode/category changes. The Start, Restart, Replay word, and Sound controls call the corresponding functions above.
