// The chat and health panel for BeipMU, which opens this page beside the game (GMCP webview.open) and gives it
// window.chrome.webview.hostObjects.client. The game sends Char.Vitals and Comm.Channel.Text: docs/gmcp-notify.md there.
'use strict';
const KEEP = 300; // lines, also across a reload of the page
const $ = id => document.getElementById(id);
const lines = JSON.parse(sessionStorage.getItem('lines') ?? '[]');
let current = 'all';

const keyOf = channel => channel.toLowerCase().replace(/[^a-z0-9]/g, '');
const titleOf = channel => channel === 'tell' ? 'Tells'
    : channel.length < 4 ? channel.toUpperCase() : channel[0].toUpperCase() + channel.slice(1);

function addTab(key, title) {
    if ($('tab-' + key)) return;
    const tab = document.createElement('button');
    tab.id = 'tab-' + key;
    tab.type = 'button';
    tab.setAttribute('role', 'tab');
    tab.setAttribute('aria-selected', String(key === current));
    tab.textContent = title;
    tab.onclick = () => {
        current = key;
        for (const other of $('tabs').children) other.setAttribute('aria-selected', String(other === tab));
        $('lines').replaceChildren();
        lines.forEach(show);
        $('lines').scrollTop = $('lines').scrollHeight;
    };
    $('tabs').append(tab);
}

function show(line) {
    const key = keyOf(line.channel);
    addTab(key, titleOf(line.channel));
    if (current !== 'all' && current !== key) return;
    const row = document.createElement('div');
    const time = document.createElement('time');
    time.textContent = line.at + ' ';
    row.className = key;
    row.append(time, line.text); // text, never HTML: players type this
    $('lines').append(row);
}

function chat({ channel, text }) {
    if (typeof channel !== 'string' || typeof text !== 'string') return; // saved below, it would stop every reload
    const line = { channel, text, at: new Date().toTimeString().slice(0, 5) };
    const box = $('lines');
    const following = box.scrollHeight - box.scrollTop - box.clientHeight < 30;
    lines.push(line);
    if (lines.length > KEEP) lines.shift();
    sessionStorage.setItem('lines', JSON.stringify(lines));
    show(line);
    while (box.childElementCount > KEEP) box.firstElementChild.remove();
    if (following) box.scrollTop = box.scrollHeight;
}

function vitals(v) {
    const set = (id, now, max, text) => {
        $(id).style.width = Math.min(100, 100 * Math.max(0, now) / Math.max(1, max)) + '%';
        $(id + 'Text').textContent = text;
    };
    set('health', v.hp, v.maxhp, `Health ${v.hp} / ${v.maxhp}`);
    set('moves', v.mv, v.maxmv, `Moves ${v.mv} / ${v.maxmv}`);
    set('level', v.xp, v.maxxp, v.maxxp > 0 ? `Next level: ${v.tnl} xp to go` : '');
    $('bars').hidden = false;
}

// Beip documents (package, json) and passes them through COM, which reverses arguments: take them in either order.
const receive = (name, handle) => (a, b) => {
    const [pack, json] = String(a).startsWith('{') ? [b, a] : [a, b];
    if (String(pack).toLowerCase() === name) handle(JSON.parse(json));
};

const client = window.chrome?.webview?.hostObjects?.client;
addTab('all', 'All');
addTab('tell', 'Tells');
lines.forEach(show);
$('lines').scrollTop = $('lines').scrollHeight;
if (client) {
    // Beip matches the first part of the name only: 'Char.Vitals' here would never fire.
    client.SetOnGMCP('Char', receive('char.vitals', vitals));
    client.SetOnGMCP('Comm', receive('comm.channel.text', chat));
    // Now, and on a reconnect with the page still here. The game answers with the vitals, which it otherwise sends only
    // when they change, and then does not open the page again at its first size.
    const ready = () => client.SendGMCP('Tyme.Panel', '{"open":true}');
    client.SetOnConnect(ready);
    ready();
} else {
    $('tabs').hidden = $('lines').hidden = true;
    $('tabs').style.display = $('lines').style.display = 'none';
    $('outside').hidden = false;
}
