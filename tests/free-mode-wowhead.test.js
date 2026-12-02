'use strict';
// Free mode's Wowhead links: the quest page URL, the copy window (the client
// cannot open a browser), and the Quest guides search over the Codex.

const { test, after } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { runAddon } = require('./helpers/lua');
const { writeCodexPack } = require('./helpers/codex');

const codex = JSON.parse(fs.readFileSync(path.join(__dirname, 'fixtures', 'codex', 'free-mode.json'), 'utf8'));
const pack = writeCodexPack(codex);
after(() => pack.cleanup());

function loadFree(extra) {
	return runAddon({
		stubs: ['stub_world.lua'],
		before: `${pack.stubLua}
local w = stub.world
w.level, w.race, w.raceName, w.faction = 20, "Human", "Human", "Alliance"
w.class, w.className = "WARRIOR", "Warrior"`,
		addons: ['PolestarPlus'],
		login: true,
		script: `local F = PolestarPlus.Free
assert(F.Load())
${extra}`,
	}).emitted;
}

test('a quest id makes its Wowhead Forever URL and the copy window carries it', () => {
	const [out] = loadFree(`
local got
PolestarPlus.UI.ShowCopy = function(title, text, opts) got = { title = title, text = text, hint = opts and opts.hint } end
local opened = F.OpenWowhead(78150)
emit({ url = F.WowheadURL(78150), bad = F.WowheadURL('nope'), opened = opened, copy = got and got.text, title = got and got.title })
`);
	assert.equal(out.url, 'https://www.wowhead.com/forever/quest=78150');
	assert.equal(out.bad, undefined);
	assert.equal(out.opened, true);
	assert.equal(out.copy, out.url);
	assert.match(out.title, /Wowhead/);
});

test('Quest guides finds Codex quests by name and gives each a Wowhead link', () => {
	const [out] = loadFree(`
local rows = F.GuideLookup.Search("Gnoll")
local first = rows[1]
emit({ count = #rows, first = first and first.title, quest = first and first.quest, url = first and F.WowheadURL(first.quest) })
`);
	assert.ok(out.count > 0, 'the Codex search finds quests');
	assert.equal(typeof out.quest, 'number');
	assert.equal(out.url, `https://www.wowhead.com/forever/quest=${out.quest}`);
});