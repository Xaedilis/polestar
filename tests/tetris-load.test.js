'use strict';
// Tetris by beemerwt, one of the flight games in PolestarPlus_Arcade (games/tetris; Maps/Arcade.lua opens it): loaded
// with the folder on the first /polestarplus tetris, as the client does, its window in PolestarPlus's language, and put away
// with its run saved by a fight.
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { runAddon } = require('./helpers/lua');

const login = { addons: ['PolestarPlus'], stubs: ['stub_world.lua'], login: true };
// PolestarPlus_Arcade in the AddOns list, loadable on demand, as the client gives it.
const ARCADE = 'stub.addons[#stub.addons + 1] = { name = "PolestarPlus_Arcade", reason = "DEMAND_LOADED" }';

test('Tetris loads with PolestarPlus_Arcade on the first /polestarplus tetris and opens its window', () => {
	const { emitted } = runAddon({
		...login,
		script: `${ARCADE}
local before = PolestarPlusTetrisAPI == nil and not C_AddOns.IsAddOnLoaded("PolestarPlus_Arcade")
PolestarPlus.RunCommand("tetris")
emit({ before = before, loaded = C_AddOns.IsAddOnLoaded("PolestarPlus_Arcade"), active = PolestarPlus.Arcade.Active(),
  shown = PolestarPlusTetrisAPI.IsOpen(), run = PolestarPlusTetris.Run() ~= nil })`,
	});
	assert.deepEqual(emitted, [{ before: true, loaded: true, active: 'tetris', shown: true, run: true }]);
});

test('Tetris window uses translated labels and falls back to English', () => {
	const { emitted } = runAddon({
		...login,
		script: `${ARCADE}
PolestarPlus.L.Next = "Suivant"
PolestarPlus.RunCommand("tetris")
local labels = {}
for _, region in ipairs(PolestarPlusTetrisFrame.regions) do
  if region.kind == "FontString" then labels[region:GetText()] = true end
end
emit({ translated = labels.Suivant == true, fallback = labels.Hold == true,
  englishNext = labels.Next == true })`,
	});
	assert.deepEqual(emitted, [{ translated: true, fallback: true, englishNext: false }]);
});

test('a fight on the ground saves, pauses and closes Tetris, and it opens again after', () => {
	const { emitted } = runAddon({
		...login,
		script: `${ARCADE}
PolestarPlus.RunCommand("tetris")
local open = PolestarPlusTetrisAPI.IsOpen()
stub.inCombat = true
stub.fire("PLAYER_REGEN_DISABLED")
local fight = { open = PolestarPlusTetrisAPI.IsOpen(), paused = PolestarPlusTetris.Run().paused }
local said = 0
for _, line in ipairs(stub.messages) do
  if line:find("Tetris is saved and paused for the fight: type /polestarplus tetris to continue.", 1, true) then said = said + 1 end
end
stub.inCombat = false
stub.fire("PLAYER_REGEN_ENABLED")
PolestarPlus.RunCommand("tetris")
emit({ open = open, fight = fight, said = said, again = PolestarPlusTetrisAPI.IsOpen() })`,
	});
	assert.deepEqual(emitted, [{ open: true, fight: { open: false, paused: true }, said: 1, again: true }]);
});
