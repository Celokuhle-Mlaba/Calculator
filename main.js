// ...existing code...
function appendToDisplay(char) {
    const d = document.getElementById('display');
    d.value = (d.value || '') + char;
}

function clearDisplay() {
    document.getElementById('display').value = '';
}

function calculate() {
    const d = document.getElementById('display');
    try {
        // simple eval — ok for local demo but not for untrusted input
        const result = Function('"use strict";return (' + (d.value || '0') + ')')();
        d.value = String(result);
    } catch (e) {
        d.value = 'Error';
        setTimeout(() => (d.value = ''), 1000);
    }
}
// ...existing code... 