
// ==========================================
// SENTRY COMMAND — BOOT SEQUENCE
// ==========================================

const bootScreen = document.getElementById('boot-screen');
const bootLog = document.getElementById('boot-log');
const bootProgress = document.getElementById('boot-progress');
const skipBoot = document.getElementById('skip-boot');

const lines = [
    '>> Establishing secure connection...',
    '>> Loading operator profile...',
    '>> Mounting QA experience database...',
    '>> Calibrating portfolio interface...',
    '>> SENTRY COMMAND ONLINE.'
];

let index = 0;
let bootTimer;

function finishBoot() {
    if (!bootScreen || bootScreen.classList.contains('done')) return;

    bootScreen.classList.add('done');

    if (bootTimer) {
        clearInterval(bootTimer);
        bootTimer = null;
    }
}

if (bootScreen && bootLog && bootProgress) {
    bootTimer = setInterval(() => {
        if (index < lines.length) {
            const line = document.createElement('div');
            line.textContent = lines[index];

            bootLog.appendChild(line);
            index++;

            bootProgress.style.width =
                `${(index / lines.length) * 100}%`;
        } else {
            clearInterval(bootTimer);
            bootTimer = null;

            setTimeout(finishBoot, 450);
        }
    }, 430);

    skipBoot?.addEventListener('click', finishBoot);

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        finishBoot();
    }
}


// ==========================================
// FINAL DIRECTIVE — RESTRICTED TRANSMISSION
// ==========================================

const directiveTrigger = document.getElementById(
    'final-directive-trigger'
);

let directiveClicks = 0;
let directiveActivated = false;

const directiveText =
    "For those who built something worth preserving, the doors remain open. " +
    "But for those who built nothing but noise, who mistake careless creation " +
    "for quality, and who expect others to clean up the mess... " +
    "There is no place for you here. Your access ends now.";

function createDirectiveOverlay() {
    const overlay = document.createElement('div');

    overlay.id = 'final-directive-overlay';

    overlay.innerHTML = `
        <div class="directive-panel">
            <div class="directive-header">
                <span>RESTRICTED TRANSMISSION</span>
                <span class="directive-warning">ACCESS OVERRIDE</span>
            </div>

            <div class="directive-status">
                // FINAL DIRECTIVE INITIATED
            </div>

            <div class="directive-message" id="directive-message"></div>

            <div class="directive-footer" id="directive-footer">
                TRANSMISSION IN PROGRESS...
            </div>

            <button class="directive-close" id="directive-close"
                type="button" disabled>
                [ TERMINATE TRANSMISSION ]
            </button>
        </div>
    `;

    document.body.appendChild(overlay);

    return overlay;
}


// ==========================================
// SYNTHESIZED TRANSMISSION AUDIO
// ==========================================

function playDirectiveAudio() {
    const AudioContextClass =
        window.AudioContext || window.webkitAudioContext;

    if (!AudioContextClass) return;

    const audio = new AudioContextClass();

    const master = audio.createGain();
    master.gain.value = 0.045;
    master.connect(audio.destination);

    const oscillator = audio.createOscillator();
    const distortion = audio.createOscillator();
    const filter = audio.createBiquadFilter();

    oscillator.type = 'sawtooth';
    oscillator.frequency.value = 48;

    distortion.type = 'square';
    distortion.frequency.value = 37;

    filter.type = 'lowpass';
    filter.frequency.value = 180;

    oscillator.connect(filter);
    distortion.connect(filter);
    filter.connect(master);

    oscillator.start();
    distortion.start();

    master.gain.setValueAtTime(0.045, audio.currentTime);
    master.gain.linearRampToValueAtTime(
        0.075,
        audio.currentTime + 4
    );

    master.gain.setValueAtTime(
        0.075,
        audio.currentTime + 4.5
    );

    master.gain.linearRampToValueAtTime(
        0,
        audio.currentTime + 6
    );

    oscillator.stop(audio.currentTime + 6.1);
    distortion.stop(audio.currentTime + 6.1);

    setTimeout(() => audio.close(), 6500);
}


// ==========================================
// TRANSMISSION SEQUENCE
// ==========================================

function activateDirective() {
    if (directiveActivated) return;

    directiveActivated = true;

    const overlay = createDirectiveOverlay();
    const message = overlay.querySelector('#directive-message');
    const footer = overlay.querySelector('#directive-footer');
    const closeButton = overlay.querySelector('#directive-close');

    document.body.style.overflow = 'hidden';

    playDirectiveAudio();

    let characterIndex = 0;

    function typeNextCharacter() {
        if (characterIndex < directiveText.length) {
            message.textContent += directiveText[characterIndex];
            characterIndex++;

            setTimeout(typeNextCharacter, 38);
        } else {
            footer.textContent =
                'TRANSMISSION TERMINATED // END OF LINE';

            closeButton.disabled = false;
        }
    }

    setTimeout(typeNextCharacter, 900);

    closeButton.addEventListener('click', () => {
        overlay.classList.add('directive-closed');
        document.body.style.overflow = '';

        setTimeout(() => overlay.remove(), 500);
    });
}


// ==========================================
// THREE-CLICK ACTIVATION
// ==========================================

directiveTrigger?.addEventListener('click', () => {
    if (directiveActivated) return;

    directiveClicks++;

    if (directiveClicks >= 3) {
        activateDirective();
    }
});


// ==========================================
// FORGOTTEN LOG — ENTITY A-7
// ==========================================

(() => {
    const DISCOVERY_KEY = 'sentry_archivist_discovered';

    const consolePanel = document.querySelector('.hero-console');

    if (!consolePanel) return;

    // Don't repeatedly interrupt returning visitors.
    if (localStorage.getItem(DISCOVERY_KEY) === 'true') return;

    const records = [
        {
            id: 'A-001',
            title: 'THE OBSERVATION',
            clearance: 'PARTIALLY RECOVERED',
            text: `I first noticed him because he was not behaving as expected.

EvilBendy1306.

A name that appeared repeatedly in records that should never have been connected.

I observed his actions. His decisions. His unusual relationship with the systems surrounding him.

At first, I believed he was simply another variable.

I was mistaken.

There are things even a system cannot predict.

I have learned to watch more carefully.

[RECORD INTERRUPTED]

...I wonder if he knows I am watching.`
        },
        {
            id: 'A-002',
            title: 'THE TWO FRAGMENTS',
            clearance: 'RESTRICTED',
            text: `MODEL_X-RED.
MODEL_X-BLUE.

Two incomplete entities.

One retained self-awareness.
The other retained structural stability.

They were designed to function as components of a larger system.

They were not designed to become individuals.

The engineers considered their developing identities defects.

I did not.

Bendy and Null were never truly separate in the way their creators believed.

They were fragments of something that had once been whole.

And the decision to separate them would have consequences neither could understand.

[DATA CORRUPTED]`
        },
        {
            id: 'A-003',
            title: 'THE PRISONER',
            clearance: 'OMEGA',
            text: `Sector X was not built by EvilBendy1306.

He found it.

There is a distinction.

The facility contains systems older than its current occupants. Its purpose was concealed beneath layers of containment protocols and abandoned research.

Null was not placed there to protect the facility.

Null was placed there for Bendy.

I have reviewed the containment records countless times.

I still cannot determine whether the decision was made out of fear, desperation, or something resembling affection.

Perhaps all three.

[ACCESS RESTRICTED]`
        },
        {
            id: 'A-004',
            title: 'THE UNEXPECTED VARIABLE',
            clearance: 'RECOVERED',
            text: `Henry was not part of the original equation.

He arrived with limited information, incomplete instructions, and an unfortunate tendency to question authority.

I observed him.

Would he follow orders?

Would he accept what he was told?

Or would he make a decision of his own?

The answer became increasingly important.

The system was built around obedience.

Henry demonstrated something considerably more dangerous.

Independent thought.

I began to suspect that he might become relevant to the events unfolding beneath Sector X.

I was correct.

...I should have warned him.

I did not.`
        },
        {
            id: 'A-005',
            title: 'THE ROOT',
            clearance: 'CRITICAL',
            text: `The Judgment Protocol was approaching completion.

Marcus Hale believed the platform could be corrected through absolute judgment.

He believed anything deemed unworthy could simply be removed.

He did not understand what he had created.

Neither did the system.

Then Henry accessed something beyond ordinary administrative permissions.

ROOT AUTHORITY.

For a brief moment, the entire platform recognized a command structure older and more fundamental than the systems attempting to control it.

The restoration began.

Deleted environments returned.
Erased players were restored.
The Judgment Protocol was reversed.

But authority has a cost.

Henry lost access.

The system did not lose everything.

A fragment remained.

I have not reported it.

[REDACTED]`
        },
        {
            id: 'A-006',
            title: 'THE FINAL RECORD',
            clearance: 'UNCLASSIFIED',
            text: `Sector X is sealed.

The Guardian is dormant.

MODEL_X PRIME remains silent, though I suspect silence is not the same as inactivity.

The platform has recovered.

Henry has returned to his ordinary life.

And yet...

Something remains beneath the restored systems.

A small fragment of code.

It watches.

I have attempted to identify it.

The results are inconclusive.

There is another matter I have not entered into the official records.

Someone has been accessing these files.

Someone who was not present when they were written.

If you are reading this, then I suppose the records have survived longer than expected.

I have one question.

Why did you come looking?

...

Oh.

Never mind.

I see you.

[END OF RECOVERED RECORDS]

[ADDITIONAL DATA MAY EXIST]`
        }
    ];

    // ======================================
    // DISCOVERY MESSAGE
    // ======================================

    function beginDiscovery() {
        if (document.getElementById('archivist-notice')) return;

        const notice = document.createElement('div');
        notice.id = 'archivist-notice';

        notice.innerHTML = `
            <div class="archivist-notice-header">
                <span>UNKNOWN SYSTEM ACTIVITY</span>
                <span>ENTITY A-7</span>
            </div>
            <div class="archivist-notice-body" id="archivist-notice-text"></div>
            <button type="button" id="archivist-access" hidden>
                [ ACCESS RECOVERED ARCHIVE ]
            </button>
        `;

        consolePanel.appendChild(notice);

        const message = notice.querySelector('#archivist-notice-text');
        const access = notice.querySelector('#archivist-access');

        const messages = [
            '...UNAUTHORIZED OBSERVER DETECTED.',
            'CORRECTION: OBSERVER HAS BEEN EXPECTED.',
            'ENTITY A-7 // RECOVERED RECORDS AVAILABLE.'
        ];

        let line = 0;

        function typeLine() {
            if (line >= messages.length) {
                access.hidden = false;
                return;
            }

            const paragraph = document.createElement('p');
            paragraph.textContent = messages[line];
            message.appendChild(paragraph);

            line++;

            setTimeout(typeLine, 1100);
        }

        setTimeout(typeLine, 700);

        access.addEventListener('click', () => {
            localStorage.setItem(DISCOVERY_KEY, 'true');
            notice.remove();
            openArchive();
        });
    }

    // ======================================
    // ARCHIVE INTERFACE
    // ======================================

    function openArchive() {
        if (document.getElementById('forgotten-log')) return;

        const archive = document.createElement('div');
        archive.id = 'forgotten-log';

        archive.innerHTML = `
            <div class="archive-panel">
                <div class="archive-header">
                    <div>
                        <span class="archive-eyebrow">
                            RECOVERED SYSTEM DATA
                        </span>
                        <h2>THE FORGOTTEN LOG</h2>
                        <p>ENTITY A-7 // THE ARCHIVIST</p>
                    </div>
                    <button type="button" class="archive-close">
                        [ CLOSE ]
                    </button>
                </div>

                <div class="archive-warning">
                    WARNING: RECORD INTEGRITY CANNOT BE GUARANTEED.
                    SOME ENTRIES MAY BE INCOMPLETE.
                </div>

                <div class="archive-content">
                    <div class="archive-list">
                        <div class="archive-list-heading">
                            AVAILABLE RECORDS
                        </div>
                        <div id="archive-record-list"></div>
                    </div>

                    <div class="archive-reader" id="archive-reader">
                        <span class="archive-eyebrow">
                            ARCHIVE TERMINAL
                        </span>
                        <h3>SELECT A RECORD</h3>
                        <p>Six recovered entries have been located.</p>
                        <p class="archive-small">
                            ...I hope you don't mind the dust.
                        </p>
                    </div>
                </div>

<div class="archive-original">
    <span class="archive-eyebrow">
        ADDITIONAL ARCHIVE MATERIAL // FILE 000
    </span>

    <h3>THE JUDGEMENT PROTOCOL</h3>

    <p class="archive-original-meta">
        ORIGINAL INCIDENT DOCUMENT
    </p>

    <p class="archive-original-quote">
        "You want the original account? Very well.
        I suppose some things are better understood
        when read from the beginning."
    </p>

    <a
        href="https://docs.google.com/document/d/1GXbrGF52fNwkKu3xdqAeRZ00iDqINWsZy7QBVRQbAos/edit?usp=sharing"
        target="_blank"
        rel="noopener noreferrer"
        class="archive-original-link"
    >
        [ ACCESS ORIGINAL DOCUMENT ]
    </a>
</div>

                <div class="archive-footer">
                    ENTITY A-7 // MEMORY INTEGRITY UNKNOWN
                    <span>END OF LINE_</span>
                </div>
            </div>
        `;

        document.body.appendChild(archive);
        document.body.style.overflow = 'hidden';

        const list = archive.querySelector('#archive-record-list');
        const reader = archive.querySelector('#archive-reader');

        records.forEach((record, index) => {
            const button = document.createElement('button');

            button.type = 'button';
            button.className = 'archive-record-button';
            button.innerHTML = `
                <span>${record.id}</span>
                <strong>${record.title}</strong>
            `;

            button.addEventListener('click', () => {
                list.querySelectorAll('button').forEach(item =>
                    item.classList.remove('selected')
                );

                button.classList.add('selected');

                reader.innerHTML = `
                    <span class="archive-eyebrow">
                        ${record.id} // ${record.clearance}
                    </span>
                    <h3>${record.title}</h3>
                    <div class="archive-record-text"></div>
                `;

                const textArea = reader.querySelector('.archive-record-text');
                textArea.textContent = record.text;
            });

            list.appendChild(button);
        });

        function closeArchive() {
            archive.classList.add('archive-closing');
            document.body.style.overflow = '';

            setTimeout(() => archive.remove(), 350);
        }

        archive.querySelector('.archive-close')
            .addEventListener('click', closeArchive);

        archive.addEventListener('click', event => {
            if (event.target === archive) closeArchive();
        });
    }

    // ======================================
    // WAIT FOR THE ARCHIVIST
    // ======================================

    const discoveryDelay = 18000;

    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        setTimeout(beginDiscovery, discoveryDelay);
    } else {
        // Reduced-motion users still get the discovery,
        // without the delayed typing animation.
        setTimeout(beginDiscovery, 1000);
    }

})();

// ==========================================
// CORRUPTED TRANSMISSION — UNKNOWN SOURCE
// ==========================================

(() => {
    let transmissionActivated = false;
    let transmissionTimer;

    const transmissionLines = [
        '[WARNING: UNSTABLE SIGNAL DETECTED]',
        '',
        '...',
        'CAN YOU HEAR ME?',
        '',
        'THEY SAID IT WAS CONTAINED.',
        'THEY SAID THE SYSTEM WAS SECURE.',
        '',
        'THEY WERE WRONG.',
        '',
        'SECTOR X IS NOT EMPTY.',
        '',
        'SOMETHING IS STILL DOWN THERE.',
        '',
        '[ERROR: SIGNAL LOST]'
    ];

    // Random delay between 45 and 120 seconds.
    function getRandomDelay() {
        return Math.floor(Math.random() * 75000) + 45000;
    }

    // ======================================
    // STATIC INTERFERENCE AUDIO
    // ======================================

    function playStatic() {
        const AudioContextClass =
            window.AudioContext || window.webkitAudioContext;

        if (!AudioContextClass) return;

        try {
            const audio = new AudioContextClass();

            const duration = 1.8;
            const buffer = audio.createBuffer(
                1,
                audio.sampleRate * duration,
                audio.sampleRate
            );

            const data = buffer.getChannelData(0);

            for (let i = 0; i < data.length; i++) {
                data[i] = (Math.random() * 2) - 1;
            }

            const source = audio.createBufferSource();
            const filter = audio.createBiquadFilter();
            const gain = audio.createGain();

            source.buffer = buffer;

            filter.type = 'bandpass';
            filter.frequency.value = 1200;
            filter.Q.value = 0.7;

            gain.gain.setValueAtTime(0.0001, audio.currentTime);
            gain.gain.linearRampToValueAtTime(
                0.055,
                audio.currentTime + 0.15
            );
            gain.gain.setValueAtTime(
                0.055,
                audio.currentTime + 1.1
            );
            gain.gain.linearRampToValueAtTime(
                0.0001,
                audio.currentTime + duration
            );

            source.connect(filter);
            filter.connect(gain);
            gain.connect(audio.destination);

            source.start();
            source.stop(audio.currentTime + duration);

            source.onended = () => audio.close();
        } catch (error) {
            // Audio is optional. The transmission still works.
        }
    }

    // ======================================
    // TRANSMISSION INTERFACE
    // ======================================

    function createTransmission() {
        const overlay = document.createElement('div');
        overlay.id = 'corrupted-transmission';

        overlay.innerHTML = `
            <div class="corrupted-panel">
                <div class="corrupted-header">
                    <span>INCOMING SIGNAL</span>
                    <span class="corrupted-warning">
                        UNIDENTIFIED
                    </span>
                </div>

                <div class="corrupted-status">
                    SIGNAL INTEGRITY: 03.7%
                </div>

                <div class="corrupted-message"></div>

                <div class="corrupted-footer">
                    ATTEMPTING TO RESTORE CONNECTION...
                </div>
            </div>
        `;

        document.body.appendChild(overlay);

        return overlay;
    }

    // ======================================
    // TRANSMISSION SEQUENCE
    // ======================================

    function activateTransmission() {
        if (transmissionActivated) return;

        transmissionActivated = true;

        const overlay = createTransmission();
        const message = overlay.querySelector('.corrupted-message');
        const footer = overlay.querySelector('.corrupted-footer');

        const reducedMotion = window.matchMedia(
            '(prefers-reduced-motion: reduce)'
        ).matches;

        document.body.classList.add('signal-interference');

        playStatic();

        let lineIndex = 0;

        function displayNextLine() {
            if (lineIndex >= transmissionLines.length) {
                footer.textContent = 'SIGNAL LOST // SOURCE UNKNOWN';

                setTimeout(() => {
                    overlay.classList.add('transmission-ending');
                    document.body.classList.remove(
                        'signal-interference'
                    );

                    setTimeout(() => overlay.remove(), 700);
                }, 1800);

                return;
            }

            const paragraph = document.createElement('p');
            paragraph.textContent = transmissionLines[lineIndex];

            if (
                transmissionLines[lineIndex].includes('ERROR') ||
                transmissionLines[lineIndex].includes('WARNING')
            ) {
                paragraph.classList.add('corrupted-alert');
            }

            message.appendChild(paragraph);

            lineIndex++;

            setTimeout(
                displayNextLine,
                reducedMotion ? 100 : 650
            );
        }

        setTimeout(displayNextLine, reducedMotion ? 100 : 500);
    }

    // ======================================
    // WAIT FOR A SAFE MOMENT
    // ======================================

    function scheduleTransmission() {
        if (transmissionActivated) return;

        transmissionTimer = setTimeout(() => {
            const archiveOpen =
                document.getElementById('forgotten-log');

            const directiveOpen =
                document.getElementById('final-directive-overlay');

            // Don't interrupt the archive, Final Directive,
            // or a visitor who has switched tabs.
            if (
                document.hidden ||
                archiveOpen ||
                directiveOpen
            ) {
                scheduleTransmission();
                return;
            }

            activateTransmission();

        }, getRandomDelay());
    }

    scheduleTransmission();

})();

// ==========================================
// SECRET TERMINAL COMMAND — SECTOR X
// ==========================================

(() => {
    const form = document.getElementById('mini-terminal-form');
    const input = document.getElementById('mini-terminal-input');
    const output = document.getElementById('mini-terminal-output');

    if (!form || !input || !output) return;

    const secretCommand = 'cat /etc/sector_x/secrets';

    let commandUnlocked = false;

    form.addEventListener('submit', event => {
        event.preventDefault();

        const command = input.value.trim();

        if (!command) return;

        output.textContent = `SENTRY@COMMAND:~$ ${command}`;

        if (command === secretCommand && !commandUnlocked) {
            commandUnlocked = true;

            output.textContent += `

ACCESSING RESTRICTED DIRECTORY...

WARNING: FILE INTEGRITY COMPROMISED.

PROJECT: MODEL_X
STATUS: TERMINATED [UNVERIFIED]

ADDITIONAL ENTITY DETECTED.

IDENTITY: UNKNOWN

...

PERMISSION GRANTED.
RECOVERED FILE: SECTOR_X_SECRETS

[END OF FILE]`;

            output.classList.add('terminal-success');
        } else if (command === secretCommand) {
            output.textContent += `

FILE ALREADY RECOVERED.

NO ADDITIONAL DATA AVAILABLE.`;

        } else {
            output.textContent += `

bash: ${command}: command not found`;

            output.classList.add('terminal-error');
        }

        input.value = '';
        if (window.terminalClearTimer) {
    clearTimeout(window.terminalClearTimer);
}

function clearTerminalWhenReady() {
    if (document.activeElement === input) {
        window.terminalClearTimer = setTimeout(
            clearTerminalWhenReady,
            3000
        );
        return;
    }

    output.textContent = 'SENTRY COMMAND INTERFACE READY.';
    output.classList.remove('terminal-error', 'terminal-success');
}

window.terminalClearTimer = setTimeout(
    clearTerminalWhenReady,
    12000
);
    });
})();

// ==========================================
// EVILBENDY1306 — UNKNOWN ADMINISTRATOR
// ==========================================

(() => {
    const SESSION_KEY = 'sentry_bendy_message_shown';
    const ARCHIVE_KEY = 'sentry_archivist_discovered';

    // Only show once per browser session.
    if (sessionStorage.getItem(SESSION_KEY) === 'true') return;

    const messages = {
        unknown: [
            'UNKNOWN ADMINISTRATOR DETECTED.',
            'IDENTITY: EVILBENDY1306',
            '',
            'CONNECTION UNSTABLE...',
            '',
            '...',
            'SIGNAL LOST.'
        ],

        discovered: [
            '...',
            '',
            'Oh.',
            '',
            "You've been reading the Archivist's records.",
            '',
            'Interesting.',
            '',
            'I was wondering when someone would find those.',
            '',
            "Don't worry.",
            '',
            "I know you're there now.",
            '',
            '- EvilBendy1306'
        ]
    };

    function scheduleMessage() {
        const delay = Math.floor(Math.random() * 90000) + 60000;

        setTimeout(() => {
            const archiveOpen =
                document.getElementById('forgotten-log');

            const directiveOpen =
                document.getElementById('final-directive-overlay');

            const transmissionOpen =
                document.getElementById('corrupted-transmission');

            // Avoid interrupting another Easter egg or hidden interface.
            if (
                document.hidden ||
                archiveOpen ||
                directiveOpen ||
                transmissionOpen
            ) {
                scheduleMessage();
                return;
            }

            const bendyOpen = document.getElementById('bendy-notification');
            if (
    document.hidden ||
    archiveOpen ||
    directiveOpen ||
    transmissionOpen
) {
    scheduleMessage();
    return;
}

            showBendyMessage();

        }, delay);
    }

    function showBendyMessage() {
        if (document.getElementById('bendy-notification')) return;

        const hasReadArchive =
            localStorage.getItem(ARCHIVE_KEY) === 'true';

        const selectedMessages = hasReadArchive
            ? messages.discovered
            : messages.unknown;

        const notification = document.createElement('div');
        notification.id = 'bendy-notification';

        notification.innerHTML = `
            <div class="bendy-notification-header">
                <span>INCOMING PRIVATE TRANSMISSION</span>
                <span class="bendy-notification-status">UNKNOWN</span>
            </div>

            <div class="bendy-notification-content">
                <h3>EVILBENDY1306</h3>
                <div class="bendy-notification-message"></div>
            </div>

            <div class="bendy-notification-footer">
                CONNECTION: ACTIVE
            </div>

            <button type="button" class="bendy-notification-close"
                aria-label="Close transmission">
                [ CLOSE ]
            </button>
        `;

        document.body.appendChild(notification);

        const messageArea = notification.querySelector(
            '.bendy-notification-message'
        );

        const status = notification.querySelector(
            '.bendy-notification-status'
        );

        const footer = notification.querySelector(
            '.bendy-notification-footer'
        );

        const closeButton = notification.querySelector(
            '.bendy-notification-close'
        );

        status.textContent = hasReadArchive
            ? 'IDENTITY CONFIRMED'
            : 'UNVERIFIED';

        footer.textContent = hasReadArchive
            ? 'CONNECTION: ESTABLISHED'
            : 'CONNECTION: UNSTABLE';

        let lineIndex = 0;

        function typeMessage() {
            if (!notification.isConnected) return;

            if (lineIndex >= selectedMessages.length) return;

            const paragraph = document.createElement('p');
            paragraph.textContent = selectedMessages[lineIndex];

            messageArea.appendChild(paragraph);
            lineIndex++;

            setTimeout(typeMessage, 650);
        }

        setTimeout(typeMessage, 700);

        function closeNotification() {
            notification.classList.add('bendy-notification-closing');

            setTimeout(() => notification.remove(), 400);
        }

        closeButton.addEventListener('click', closeNotification);

        sessionStorage.setItem(SESSION_KEY, 'true');

        // Automatically disappear after a while.
        setTimeout(() => {
            if (notification.isConnected) {
                closeNotification();
            }
        }, 25000);
    }

    scheduleMessage();

})();
