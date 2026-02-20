const fs = require('fs');
const topojson = require('topojson-client');
const world = require('world-atlas/countries-110m.json');
const d3Geo = require('d3-geo');

const width = 1000;
const height = 500;

const projection = d3Geo.geoEquirectangular().scale(width / (2 * Math.PI)).translate([width / 2, height / 2]);
const countries = topojson.feature(world, world.objects.countries);

// Generate Dot Matrix
const dots = [];
const step = 6;
for (let x = 0; x < width; x += step) {
    for (let y = 0; y < height; y += step) {
        const coords = projection.invert([x, y]);
        if (coords && d3Geo.geoContains(countries, coords)) {
            dots.push(`<circle cx="${x}" cy="${y}" r="1.5" fill="currentColor" />`);
        }
    }
}

const svg = `<svg viewBox="0 0 ${width / 2} ${height / 2}" xmlns="http://www.w3.org/2000/svg">
    <style>
        :root {
            --accent: #00FFCC;
            --accent-2: #38bdf8;
        }
        .globe-container {
            width: 100%;
            height: 100%;
        }
        .map-dots {
            color: var(--accent);
            opacity: 0.6;
            animation: scrollMap 20s linear infinite;
        }
        .overlay-ring {
            fill: none;
            stroke: var(--accent-2);
            stroke-width: 0.5;
            stroke-dasharray: 4 2;
            animation: spin 60s linear infinite;
        }
        @keyframes scrollMap {
            from { transform: translateX(0); }
            to { transform: translateX(-500px); }
        }
        @keyframes spin {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
        }
    </style>
    <defs>
        <clipPath id="globeClip">
            <circle cx="${width / 4}" cy="${height / 4}" r="120" />
        </clipPath>
        <radialGradient id="globeShine" cx="30%" cy="30%" r="70%">
            <stop offset="0%" stop-color="white" stop-opacity="0.1" />
            <stop offset="100%" stop-color="black" stop-opacity="0.3" />
        </radialGradient>
    </defs>
    
    <!-- Shadow -->
    <circle cx="${width / 4}" cy="${height / 4 + 5}" r="120" fill="black" opacity="0.4" />
    
    <!-- Globe Base -->
    <circle cx="${width / 4}" cy="${height / 4}" r="120" fill="#0a1120" stroke="rgba(0, 255, 204, 0.3)" stroke-width="1" />
    
    <!-- Moving Map -->
    <g clip-path="url(#globeClip)">
        <g class="map-dots">
            <g transform="scale(0.5)">
                ${dots.join('')}
                <g transform="translate(1000, 0)">
                    ${dots.join('')}
                </g>
            </g>
        </g>
    </g>
    
    <!-- Shine Overlay -->
    <circle cx="${width / 4}" cy="${height / 4}" r="120" fill="url(#globeShine)" pointer-events="none" />
    
    <!-- Decorative Ring -->
    <circle cx="${width / 4}" cy="${height / 4}" r="135" class="overlay-ring" />
</svg>`;

if (!fs.existsSync('img')) {
    fs.mkdirSync('img');
}
fs.writeFileSync('img/tech-world.svg', svg);
console.log('SVG generated successfully');
