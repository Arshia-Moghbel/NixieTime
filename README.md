# NixieTime

A lightweight, Nixie tube-inspired clock built with HTML, CSS, and vanilla JavaScript. It runs entirely in the browser and shows the local time and date.

![NixieTime clock preview](preview.jpg)

## Features

- 12-hour clock with AM/PM, month, day, and two-digit year
- Nixie-style glow, tube, and ambient-noise effects
- Power control with keyboard support, visible focus state, and optional click sounds
- Responsive layout and reduced-motion support
- No build step or JavaScript packages

## Run locally

Clone the repository and open `index.html` in a modern browser:

```bash
git clone https://github.com/Arshia-Moghbel/NixieTime.git
cd NixieTime
open index.html
```

The browser must allow JavaScript for the clock to update. Sound playback may be blocked until the first interaction, depending on the browser's autoplay policy. The visual uses a font stylesheet hosted by cdnfonts.com; a sans-serif fallback is used if it is unavailable.

## Controls

Select the illuminated power button beneath the tube to turn the clock on or off. The control can also be reached with <kbd>Tab</kbd> and activated with <kbd>Enter</kbd> or <kbd>Space</kbd>.

## Project structure

```text
NixieTime/
├── index.html       # Page structure and accessible controls
├── style.css        # Nixie tube illustration and responsive styles
├── js.js            # Clock rendering, power control, and audio handling
├── click-on.m4a     # Power-on sound
├── click-off.m4a    # Power-off sound
├── favicon.png
├── preview.jpg
└── LICENSE
```

## Browser support

The project targets current evergreen desktop and mobile browsers. It uses standard CSS, SVG filters, and the AAC/M4A audio files included in this repository.

## License

Distributed under the [MIT License](LICENSE).
