const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const read = (file) => fs.readFileSync(path.join(root, file), 'utf8');

const index = read('index.html');
const scripts = read('static/js/scripts.js');
const mainCss = read('static/css/main.css');

assert.equal(index.includes('polyfill.io'), false, 'polyfill.io must not be loaded');
assert.equal(index.includes('github.com/senli1073'), false, 'template author URL should not remain');
assert.equal(index.includes('Sen Li'), false, 'template copyright should not remain');
assert.match(index, /<img\b[^>]*\balt="Yi Qiu"/, 'profile image should name Yi Qiu');
assert.match(index, /mailto:yq\.yiqiu@gmail\.com/, 'email should be a mailto link');
assert.match(index, /https:\/\/github\.com\/qiuytop/, 'GitHub profile should be linked');
assert.match(index, /10\.1109\/CIEEC60922\.2024\.10583031/, 'CIEEC paper should link its DOI');
assert.match(index, /10\.1109\/iSPEC53008\.2021\.9736038/, 'iSPEC paper should link its DOI');
assert.equal(index.includes('javascript:'), false, 'disclosure toggles should not use javascript URLs');
assert.match(index, /id="cieec-bib"[^>]*hidden/, 'BibTeX should start collapsed');
assert.match(index, /2021\.09 – 2024\.06/, 'master dates should follow the resume');
assert.match(index, /2013\.09 – 2017\.06/, 'bachelor dates should follow the resume');
assert.doesNotMatch(index, /Master's student|currently a Master's/i, 'page should not describe a completed degree as in progress');
assert.match(index, /id="publications"/, 'publications section should be present');
assert.match(index, /id="research"/, 'research section should be present');
assert.match(index, /id="education"/, 'education section should be present');
assert.match(scripts, /function bindDisclosure/, 'BibTeX disclosure should be wired in script');
assert.match(scripts, /aria-expanded/, 'disclosure buttons should expose expanded state');
assert.match(mainCss, /prefers-color-scheme:\s*dark/, 'page should follow the system color scheme');
assert.match(mainCss, /prefers-reduced-motion:\s*reduce/, 'motion preferences should be respected');
assert.match(mainCss, /max-width:\s*900px/, 'reading measure should stay near the reference width');
assert.match(mainCss, /@media \(max-width:\s*760px\)/, 'layout should adapt on narrow screens');

console.log('template quality checks passed');
