const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const script = fs.readFileSync(path.resolve(__dirname, '../static/js/scripts.js'), 'utf8');

assert.equal(script.includes('initBackgroundSlideshow'), false, 'hero slideshow should not remain');

const listeners = {};
const context = {
    console,
    document: {
        addEventListener(type, handler) {
            listeners[type] = handler;
        },
        querySelectorAll() {
            return [];
        },
        querySelector() {
            return null;
        },
        getElementById() {
            return null;
        },
    },
};

vm.createContext(context);
vm.runInContext(script, context);
assert.equal(typeof listeners.DOMContentLoaded, 'function', 'page script should wait for DOMContentLoaded');
listeners.DOMContentLoaded();

console.log('page script checks passed');
