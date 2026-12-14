const easyWords = [
            "bright", "morning", "garden", "curious", "steady", "gentle", "rhythm",
            "little", "wonder", "create", "simple", "people", "breeze", "journey",
            "moment", "dream", "focus", "kind", "explore", "happy", "wonderful",
            "learn", "puzzle", "flower", "planet", "silver", "coffee", "sunshine",
            "adventure", "music", "clever", "future", "window", "orange", "magic",
            "forest", "pencil", "camera", "rocket", "bubble", "friend", "summer"
        ];
        const trickyWords = [
            "consider", "evaluate", "necessary", "definitely", "separate", "receive",
            "accommodate", "occurrence", "recommend", "privilege", "conscience",
            "believe", "tomorrow", "restaurant", "February", "embarrassment",
            "maintenance", "successful", "calendar", "argument", "independent",
            "weird", "beginning", "business", "environment", "pronunciation",
            "convenient", "occasionally", "achievement", "government"
        ];
        const wordCategories = {
            mixed: [...easyWords, ...trickyWords],
            everyday: easyWords,
            nature: [
                "forest", "river", "mountain", "ocean", "meadow", "flower", "sunrise",
                "rainbow", "thunder", "breeze", "valley", "island", "desert", "garden",
                "leaves", "waterfall", "starlight", "wildflower", "autumn", "winter",
                "spring", "summer", "cloud", "stream", "sunshine"
            ],
            food: [
                "avocado", "sandwich", "pancake", "noodle", "spaghetti", "chocolate",
                "strawberry", "blueberry", "pineapple", "coconut", "popcorn", "cupcake",
                "breakfast", "lunch", "dinner", "cookie", "lemonade", "pretzel",
                "caramel", "cinnamon", "broccoli", "potato", "tomato", "cucumber",
                "omelette"
            ],
            animals: [
                "dolphin", "elephant", "penguin", "giraffe", "kangaroo", "butterfly",
                "squirrel", "turtle", "hedgehog", "octopus", "rabbit", "cheetah",
                "flamingo", "whale", "sparrow", "leopard", "hamster", "parrot",
                "tiger", "monkey", "buffalo", "seahorse", "raccoon", "lizard"
            ],
            travel: [
                "airport", "passport", "suitcase", "journey", "station", "ticket",
                "luggage", "beach", "hotel", "map", "compass", "highway",
                "destination", "vacation", "tourist", "airplane", "bicycle", "subway",
                "museum", "souvenir", "departure", "arrival", "backpack", "weekend"
            ],
            technology: [
                "keyboard", "computer", "browser", "website", "internet", "pixel",
                "digital", "screen", "download", "upload", "wireless", "battery",
                "camera", "robot", "software", "program", "password", "message",
                "device", "server", "network", "laptop", "headphones", "microphone",
                "database"
            ],
            tricky: trickyWords
        };
        const lanePositions = [5, 22, 39, 56, 70];
        const gameLength = 60;
        const correctPoints = 100;
        const wrongPenalty = 25;
        const missedPenalty = 50;
        const maxMistakes = 5;
        const arena = document.getElementById("arena");
        const input = document.getElementById("typing-input");
        const startPrompt = document.getElementById("start-prompt");
        const promptTitle = document.getElementById("prompt-title");
        const promptCopy = document.getElementById("prompt-copy");
        const endOverlay = document.getElementById("end-overlay");
        const correctionMessage = document.getElementById("correction-message");
        const status = document.getElementById("status");
        const statusText = document.getElementById("status-text");
        const scoreValue = document.getElementById("score-value");
        const timeValue = document.getElementById("time-value");
        const clearedValue = document.getElementById("cleared-value");
        const missedValue = document.getElementById("missed-value");
        const mistakesValue = document.getElementById("mistakes-value");
        const startButton = document.getElementById("start-button");
        const replayWordButton = document.getElementById("replay-word-button");
        const soundToggle = document.getElementById("sound-toggle");
        const pageMusic = document.getElementById("page-music");
        const gameMusic = document.getElementById("game-music");
        const successSound = document.getElementById("success-sound");
        const wrongSound = document.getElementById("wrong-sound");
        const modeButtons = document.querySelectorAll("[data-mode]");
        const categorySelect = document.getElementById("word-category");
        let activeWords = [];
        let score = 0;
        let cleared = 0;
        let missed = 0;
        let mistakes = 0;
        let gameMode = "visible";
        let wordCategory = categorySelect.value;
        let running = false;
        let startedAt = 0;
        let lastFrameAt = 0;
        let animationFrame = 0;
        let spawnTimer = 0;
        let nextWordTimer = 0;
        let correctionTimer = 0;
        let previousWord = "";
        let gameOver = false;
        let soundEnabled = true;

        function setStatus(message, kind = "") {
            status.classList.remove("is-running", "is-warning");
            if (kind) {
                status.classList.add(kind);
            }
            statusText.textContent = message;
        }

        function updateScore(points) {
            score += points;
            scoreValue.textContent = String(score);
        }

        function updateModeInstructions() {
            const listenMode = gameMode === "listen";
            promptTitle.textContent = listenMode ? "Listen carefully" : "Ready to play?";
            promptCopy.textContent = listenMode
                ? "Listen to each falling word, then type its spelling. Wrong answers reveal the word; five mistakes end the game."
                : "Type a visible falling word to clear it for +100 points. Wrong guesses cost −25; five mistakes end the game.";
            replayWordButton.hidden = !listenMode;
            input.placeholder = listenMode
                ? "Listen to the word, then type it..."
                : "Start the game to begin...";
            arena.setAttribute(
                "aria-label",
                listenMode ? "Listen and type falling word play area" : "See and type falling word play area"
            );
        }

        function setOptionsDisabled(disabled) {
            modeButtons.forEach((button) => {
                button.disabled = disabled;
            });
            categorySelect.disabled = disabled;
        }

        function setCorrection(message) {
            window.clearTimeout(correctionTimer);
            correctionMessage.textContent = message;
            correctionMessage.hidden = false;
        }

        function clearCorrection() {
            window.clearTimeout(correctionTimer);
            correctionMessage.textContent = "";
            correctionMessage.hidden = true;
        }

        function playSuccessSound() {
            if (!soundEnabled) {
                return;
            }
            playEffect(successSound, "success");
        }

        function playWrongSound() {
            if (!soundEnabled) {
                return;
            }
            playEffect(wrongSound, "mistake");
        }

        function playEffect(audio, name) {
            audio.currentTime = 0;
            const playback = audio.play();
            if (playback) {
                playback.catch(() => {
                    if (soundEnabled) {
                        setStatus(`The ${name} sound couldn't play. Check your browser's audio settings.`, "is-warning");
                    }
                });
            }
        }

        function pauseTrack(audio) {
            audio.pause();
            audio.currentTime = 0;
        }

        function updateBackgroundMusic() {
            if (!soundEnabled) {
                pauseTrack(pageMusic);
                pauseTrack(gameMusic);
                return;
            }

            const activeTrack = running ? gameMusic : pageMusic;
            const inactiveTrack = running ? pageMusic : gameMusic;
            pauseTrack(inactiveTrack);
            if (!activeTrack.paused) {
                return;
            }

            activeTrack.volume = 0.45;
            const playback = activeTrack.play();
            if (playback) {
                playback.catch(() => {
                    if (soundEnabled) {
                        soundEnabled = false;
                        soundToggle.textContent = "Enable sound";
                        soundToggle.setAttribute("aria-pressed", "false");
                        pauseTrack(pageMusic);
                        pauseTrack(gameMusic);
                        setStatus("Autoplay was blocked. Click Enable sound to start music and effects.", "is-warning");
                    }
                });
            }
        }

        function speakWord(word) {
            if (!("speechSynthesis" in window) || !("SpeechSynthesisUtterance" in window)) {
                setStatus("Listen mode isn't supported in this browser. Try See & type instead.", "is-warning");
                return;
            }

            window.speechSynthesis.cancel();
            const utterance = new SpeechSynthesisUtterance(word);
            utterance.rate = 0.82;
            utterance.onend = () => {
                if (running && gameMode === "listen") {
                    input.focus();
                }
            };
            utterance.onerror = () => {
                if (running && gameMode === "listen") {
                    setStatus("Couldn't play the spoken word. Try Replay word or check audio settings.", "is-warning");
                }
            };
            window.speechSynthesis.speak(utterance);
        }

        function toggleSound() {
            soundEnabled = !soundEnabled;
            soundToggle.textContent = soundEnabled ? "Sound on" : "Sound off";
            soundToggle.setAttribute("aria-pressed", String(soundEnabled));

            if (soundEnabled) {
                updateBackgroundMusic();
                setStatus("Sound on — music and game effects are enabled.", running ? "is-running" : "");
                return;
            }

            pauseTrack(pageMusic);
            pauseTrack(gameMusic);
            pauseTrack(successSound);
            pauseTrack(wrongSound);
            setStatus("Sound off — click Sound on to enable music and game effects.");
        }

        function createWord() {
            if (!running || (gameMode === "listen" && activeWords.length > 0)) {
                return;
            }

            const wordBank = wordCategories[wordCategory];
            let text;
            do {
                text = wordBank[Math.floor(Math.random() * wordBank.length)];
            } while (text === previousWord);
            previousWord = text;

            const lane = Math.floor(Math.random() * lanePositions.length);
            const element = document.createElement("span");
            element.className = "word-tile";
            const hidden = gameMode === "listen";
            element.textContent = hidden ? "••••••" : text;
            element.style.left = `${lanePositions[lane]}%`;
            if (hidden) {
                element.classList.add("is-hidden-word");
                element.setAttribute("aria-label", "A spoken word is falling");
            } else {
                element.setAttribute("aria-label", `Falling word: ${text}`);
            }
            arena.append(element);
            activeWords.push({ text, y: 8, element, resolving: false });
            if (hidden) {
                speakWord(text);
            }
        }

        function removeWord(word) {
            word.element.remove();
            activeWords = activeWords.filter((activeWord) => activeWord !== word);
        }

        function updateTargets() {
            const guess = input.value.toLowerCase();
            activeWords.forEach((word) => {
                word.element.classList.toggle(
                    "is-target",
                    guess.length > 0 && word.text.startsWith(guess)
                );
            });
        }

        function endGame() {
            running = false;
            gameOver = true;
            window.clearInterval(spawnTimer);
            window.cancelAnimationFrame(animationFrame);
            window.clearTimeout(nextWordTimer);
            window.clearTimeout(correctionTimer);
            if ("speechSynthesis" in window) {
                window.speechSynthesis.cancel();
            }
            updateBackgroundMusic();
            activeWords.forEach((word) => word.element.remove());
            activeWords = [];
            input.disabled = true;
            input.placeholder = "Round over — press Play again to restart.";
            startButton.disabled = false;
            startButton.textContent = "Play again";
            replayWordButton.hidden = true;
            setOptionsDisabled(false);
            timeValue.textContent = "0";
            endOverlay.hidden = false;
            document.getElementById("end-summary").textContent =
                `${cleared} words cleared · ${mistakes}/${maxMistakes} mistakes · ${missed} missed`;
            document.getElementById("final-score").textContent = `${score} points`;
            setStatus("Game over. Ready for another round?");
        }

        function recordMistake({ penalty, message, correction = "", word = null }) {
            mistakes += 1;
            mistakesValue.textContent = String(mistakes);
            updateScore(-penalty);
            if (word) {
                word.element.classList.add("is-revealed");
                word.element.classList.remove("is-hidden-word");
                word.element.textContent = word.text;
                word.element.setAttribute("aria-label", `Correct spelling: ${word.text}`);
            }
            if (correction) {
                setCorrection(correction);
            }
            playWrongSound();
            setStatus(`${message} −${penalty} points. Mistake ${mistakes}/${maxMistakes}.`, "is-warning");
            return mistakes >= maxMistakes;
        }

        function continueAfterListenCorrection(word, gameEnded) {
            window.clearTimeout(nextWordTimer);
            nextWordTimer = window.setTimeout(() => {
                removeWord(word);
                clearCorrection();
                if (running && !gameEnded) {
                    input.disabled = false;
                    createWord();
                    input.focus();
                } else if (running) {
                    endGame();
                }
            }, 1100);
        }

        function animate(now) {
            if (!running) {
                return;
            }

            const deltaSeconds = Math.min((now - lastFrameAt) / 1000, 0.05);
            lastFrameAt = now;
            const elapsedSeconds = (Date.now() - startedAt) / 1000;
            const secondsRemaining = Math.max(0, gameLength - Math.floor(elapsedSeconds));
            timeValue.textContent = String(secondsRemaining);

            if (secondsRemaining === 0) {
                endGame();
                return;
            }

            const fallSpeed = 25 + Math.min(elapsedSeconds * 0.45, 28);
            const floor = arena.clientHeight - 42;
            const wordsToRemove = [];
            activeWords.forEach((word) => {
                if (word.resolving) {
                    return;
                }
                word.y += fallSpeed * deltaSeconds;
                word.element.style.top = `${word.y}px`;
                if (word.y >= floor) {
                    word.resolving = true;
                    wordsToRemove.push(word);
                }
            });

            for (const word of wordsToRemove) {
                if (!running) {
                    break;
                }
                missed += 1;
                missedValue.textContent = String(missed);
                const listenMode = gameMode === "listen";
                const gameEnded = recordMistake({
                    penalty: missedPenalty,
                    message: listenMode ? `Missed word: ${word.text}.` : "A word got away.",
                    correction: listenMode ? `Missed word — correct spelling: ${word.text}` : "",
                    word: listenMode ? word : null
                });
                if (listenMode) {
                    input.disabled = true;
                    continueAfterListenCorrection(word, gameEnded);
                } else {
                    removeWord(word);
                    if (gameEnded) {
                        endGame();
                    }
                }
            }

            animationFrame = window.requestAnimationFrame(animate);
        }

        function startGame() {
            if (running) {
                return;
            }
            if (gameOver) {
                restartGame();
            }
            if (gameMode === "listen" && !("speechSynthesis" in window)) {
                setStatus("Listen mode isn't supported in this browser. Try See & type instead.", "is-warning");
                return;
            }
            running = true;
            updateBackgroundMusic();
            startedAt = Date.now();
            lastFrameAt = performance.now();
            startPrompt.hidden = true;
            endOverlay.hidden = true;
            startButton.disabled = true;
            startButton.textContent = "In progress";
            input.disabled = false;
            input.value = "";
            input.placeholder = gameMode === "listen" ? "Listen to the word, then type it..." : "Type a falling word...";
            input.focus();
            createWord();
            clearCorrection();
            setOptionsDisabled(true);
            setStatus(
                gameMode === "listen" ? "Listen carefully, then type the word you heard." : "Game on! Type a falling word to catch it.",
                "is-running"
            );
            if (gameMode === "visible") {
                spawnTimer = window.setInterval(createWord, 1900);
            }
            animationFrame = window.requestAnimationFrame(animate);
        }

        function restartGame() {
            running = false;
            gameOver = false;
            window.clearInterval(spawnTimer);
            window.cancelAnimationFrame(animationFrame);
            window.clearTimeout(nextWordTimer);
            window.clearTimeout(correctionTimer);
            if ("speechSynthesis" in window) {
                window.speechSynthesis.cancel();
            }
            updateBackgroundMusic();
            activeWords.forEach((word) => word.element.remove());
            activeWords = [];
            score = 0;
            cleared = 0;
            missed = 0;
            mistakes = 0;
            scoreValue.textContent = "0";
            timeValue.textContent = String(gameLength);
            clearedValue.textContent = "0";
            missedValue.textContent = "0";
            mistakesValue.textContent = "0";
            input.value = "";
            input.disabled = true;
            updateModeInstructions();
            clearCorrection();
            startButton.disabled = false;
            startButton.textContent = "Start game";
            setOptionsDisabled(false);
            startPrompt.hidden = false;
            endOverlay.hidden = true;
            setStatus("Press Start game when you're ready.");
        }

        input.addEventListener("input", () => {
            if (!running) {
                return;
            }
            const guess = input.value.trim().toLowerCase();
            updateTargets();
            const match = activeWords.find((word) => word.text === guess);
            if (match) {
                match.resolving = true;
                match.element.classList.add("is-cleared");
                cleared += 1;
                clearedValue.textContent = String(cleared);
                updateScore(correctPoints);
                input.value = "";
                playSuccessSound();
                if (gameMode === "listen") {
                    input.disabled = true;
                    window.speechSynthesis.cancel();
                    setStatus(`Correct spelling! +${correctPoints} points.`, "is-running");
                    nextWordTimer = window.setTimeout(() => {
                        removeWord(match);
                        if (running) {
                            input.disabled = false;
                            createWord();
                            input.focus();
                        }
                    }, 350);
                } else {
                    window.setTimeout(() => removeWord(match), 140);
                    updateTargets();
                    setStatus(`Word caught! +${correctPoints} points.`, "is-running");
                }
            }
        });

        document.getElementById("guess-form").addEventListener("submit", (event) => {
            event.preventDefault();
            if (!running || input.value.trim() === "") {
                return;
            }
            const listenMode = gameMode === "listen";
            const word = listenMode ? activeWords[0] : null;
            if (word) {
                word.resolving = true;
            }
            const gameEnded = recordMistake({
                penalty: wrongPenalty,
                message: listenMode ? "Not quite." : "That doesn't match a falling word.",
                correction: listenMode
                    ? (word ? `Correct spelling: ${word.text}` : "")
                    : "Check the spelling against the visible falling words.",
                word
            });
            input.value = "";
            updateTargets();
            if (listenMode) {
                input.disabled = true;
                if (word) {
                    window.speechSynthesis.cancel();
                    continueAfterListenCorrection(word, gameEnded);
                } else if (gameEnded) {
                    endGame();
                }
            } else if (gameEnded) {
                endGame();
            }
        });

        modeButtons.forEach((button) => {
            button.addEventListener("click", () => {
                gameMode = button.dataset.mode;
                modeButtons.forEach((option) => {
                    option.setAttribute("aria-pressed", String(option === button));
                });
                restartGame();
            });
        });

        categorySelect.addEventListener("change", () => {
            wordCategory = categorySelect.value;
            restartGame();
        });

        startButton.addEventListener("click", startGame);
        replayWordButton.addEventListener("click", () => {
            const currentWord = activeWords[0];
            if (running && gameMode === "listen" && currentWord) {
                speakWord(currentWord.text);
            }
        });
        soundToggle.addEventListener("click", toggleSound);
        document.getElementById("restart-button").addEventListener("click", restartGame);
        updateModeInstructions();
        updateBackgroundMusic();
