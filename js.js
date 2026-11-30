'use strict';

const clock = document.querySelector('.clock');
const powerButton = document.querySelector('.button');
const status = document.getElementById('clock-status');
const soundOn = document.getElementById('sound-on');
const soundOff = document.getElementById('sound-off');
const characters = Array.from({ length: 12 }, (_, index) => [
    document.getElementById(`char${index}1`),
    document.getElementById(`char${index}2`),
]);

let updateTimer;

function playSound(sound) {
    sound.currentTime = 0;
    // Browsers may block audio or a device may not support the codec. The clock
    // must remain functional in either case.
    sound.play().catch(() => {});
}

function setPower(isOn, { playClick = false, announce = false } = {}) {
    clock.classList.toggle('off', !isOn);
    powerButton.setAttribute('aria-pressed', String(isOn));
    powerButton.setAttribute('aria-label', isOn ? 'Turn off the clock' : 'Turn on the clock');
    powerButton.title = isOn ? 'Turn off the clock' : 'Turn on the clock';
    if (announce) {
        status.textContent = `Clock turned ${isOn ? 'on' : 'off'}.`;
    }

    if (playClick) {
        playSound(isOn ? soundOn : soundOff);
    }
}

function formatDisplay(date) {
    const hours24 = date.getHours();
    const meridiem = hours24 >= 12 ? 'PM' : 'AM';
    const hours12 = hours24 % 12 || 12;
    const time = `${String(hours12).padStart(2, '0')}${String(date.getMinutes()).padStart(2, '0')}`;
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    const year = String(date.getFullYear()).slice(-2);

    return `${time.replace(/^0/, ' ')}${meridiem}${month.replace(/^0/, ' ')}${day.replace(/^0/, ' ')}${year}`;
}

function updateTimeAndDate() {
    const now = new Date();
    const display = formatDisplay(now);

    characters.forEach(([foreground, glow], index) => {
        foreground.textContent = display[index];
        glow.textContent = display[index];
    });

    clock.setAttribute('aria-label', `NixieTime clock: ${now.toLocaleString()}`);
}

function scheduleNextUpdate() {
    window.clearTimeout(updateTimer);
    const millisecondsUntilNextMinute = 60_000 - (Date.now() % 60_000) + 50;
    updateTimer = window.setTimeout(() => {
        updateTimeAndDate();
        scheduleNextUpdate();
    }, millisecondsUntilNextMinute);
}

powerButton.addEventListener('click', () => {
    setPower(clock.classList.contains('off'), { playClick: true, announce: true });
});

powerButton.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        powerButton.click();
    }
});

document.addEventListener('visibilitychange', () => {
    if (!document.hidden) {
        updateTimeAndDate();
        scheduleNextUpdate();
    }
});

setPower(false);
updateTimeAndDate();
scheduleNextUpdate();
