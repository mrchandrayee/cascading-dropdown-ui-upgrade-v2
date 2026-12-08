# Cascading Dropdown UI Upgrade V2

A responsive HTML/CSS/JavaScript recreation of the supplied 14.5-second video.

## Video content recreated
- Heading: **CASCADING DROPDOWN UI UPGRADE V2**
- Basic Cascading Dropdown card with Country, State and City selects.
- Premium Cascading Dropdown card with icon-led, soft-gradient fields for Country, State and City.
- Initial basic example shown in the video: India → Maharashtra → Pune.
- Premium example begins with unselected fields and demonstrates opening the country, state and city menus.
- Code preview panels for HTML, CSS and JavaScript.

## Functionality
- Both dropdown groups work independently.
- Choose a country to enable and populate State.
- Choose a state to enable and populate City.
- Changing Country resets State and City.
- Changing State resets City.
- Empty parent selections disable dependent dropdowns.
- Included location data: India, USA, Canada, Australia and Germany, with multiple states/provinces and cities.

## Run locally
No dependencies or build step required.

```bash
python3 -m http.server 8000
```

Open http://localhost:8000.

## Structure
```text
cascading-dropdown-ui-upgrade-v2/
├── index.html
├── css/
│   └── styles.css
├── js/
│   └── app.js
└── README.md
```

## Source fidelity note
The video clearly shows the title, Basic/Premium dropdown layouts and the India → Maharashtra → Pune example. The code panes are too small to transcribe verbatim with confidence. This project implements the visible design and full cascading behavior as a runnable reconstruction, not a byte-for-byte extraction of the original source. Location options beyond the clearly visible example are included as demo data so the controls can be exercised.
