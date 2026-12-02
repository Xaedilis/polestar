'use strict';
// Sky Jewels by RikyZ90, one of the flight games in PolestarPlus_Arcade (games/skyjewels; Maps/Arcade.lua
// opens it): loaded with the folder on the first Play, the board kept through fights, a rejected save
// rebuilt, put away on landing, and the generated levels all winnable.

const { test } = require('node:test');
const assert = require('node:assert/strict');
const { runAddon } = require('./helpers/lua');
const { findLua } = require('../tools/lib/lua');

const skip = (() => {
	try {
		findLua();
		return false;
	} catch {
		return 'no Lua 5.1';
	}
})();
const login = { addons: ['PolestarPlus'], stubs: ['stub_world.lua'], login: true };
// PolestarPlus_Arcade in the AddOns list, loadable on demand, as the client gives it.
const ARCADE = 'stub.addons[#stub.addons + 1] = { name = "PolestarPlus_Arcade", reason = "DEMAND_LOADED" }';

test('the guide menu offers the chosen game, Sky Jewels, only while PolestarPlus_Arcade can load', { skip }, () => {
	runAddon({
		...login,
		script: `
PolestarPlus.Set("arcade.game", "skyjewels")
local menu = PolestarPlus.Theme.GuideParts().nav.Menu
local entry
PolestarPlus.Widgets.ShowMenu = function(_, items)
	entry = nil
	for _, item in ipairs(items) do
		if item.icon == "gamepad" then entry = item end
	end
end
local function openMenu()
	PolestarPlus.UI.GuideFrame.OpenMenu(menu)
	return entry
end
assert(not openMenu(), "no PolestarPlus_Arcade: no game in the menu")
local addon = { name = "PolestarPlus_Arcade", reason = "DISABLED" }
stub.addons[#stub.addons + 1] = addon
assert(not openMenu(), "PolestarPlus_Arcade turned off: no game in the menu")
addon.reason = "DEP_DEMAND_LOADED"
assert(openMenu(), "loadable through a dependency that loads on demand: the game is offered")
addon.reason = "DEMAND_LOADED"
local play = assert(openMenu(), "loadable on demand: the game is offered")
assert(play.text == "Play Sky Jewels", "the menu offers the chosen game: " .. tostring(play.text))
assert(not C_AddOns.IsAddOnLoaded("PolestarPlus_Arcade"), "opening the menu loaded the games")
play.onClick()
assert(C_AddOns.IsAddOnLoaded("PolestarPlus_Arcade") and PolestarPlus.Arcade.IsOpen("skyjewels"), "the menu entry did not open Sky Jewels")
assert(openMenu(), "the loaded folder keeps its menu entry")`,
	});
});

test('Sky Jewels loads with PolestarPlus_Arcade only when first opened with /polestarplus jewels', { skip }, () => {
	runAddon({
		...login,
		script: `
${ARCADE}
assert(not C_AddOns.IsAddOnLoaded("PolestarPlus_Arcade"), "PolestarPlus_Arcade was loaded at login")
assert(not PolestarPlusSkyJewels, "Sky Jewels made a window at login")
SlashCmdList.POLESTARPLUS("jewels")
assert(C_AddOns.IsAddOnLoaded("PolestarPlus_Arcade"), "the command did not load PolestarPlus_Arcade")
assert(PolestarPlus.Arcade.IsOpen("skyjewels"), "the command did not open Sky Jewels")
assert(PolestarPlus.Arcade.Active() == "skyjewels", "Sky Jewels is not the game open")`,
	});
});

test('Sky Jewels keeps its board when a fight on the ground puts it away', { skip }, () => {
	runAddon({
		...login,
		script: `
${ARCADE}
local A = PolestarPlus.Arcade
stub.inCombat = true
stub.fire("PLAYER_REGEN_DISABLED")
PolestarPlus.RunCommand("jewels")
assert(not C_AddOns.IsAddOnLoaded("PolestarPlus_Arcade"), "PolestarPlus_Arcade loaded in combat")

stub.inCombat = false
stub.fire("PLAYER_REGEN_ENABLED")
PolestarPlus.RunCommand("jewels")
assert(A.IsOpen("skyjewels"), "Sky Jewels did not open out of combat")
local saved = PolestarPlus.CharState().skyJewels
local moves, tiles = saved.moves, table.concat(saved.tiles, ",")

stub.inCombat = true
stub.fire("PLAYER_REGEN_DISABLED")
assert(not A.IsOpen("skyjewels"), "Sky Jewels stayed open in ground combat")
PolestarPlus.RunCommand("jewels")
assert(not A.IsOpen("skyjewels"), "Sky Jewels reopened in combat")

stub.inCombat = false
stub.fire("PLAYER_REGEN_ENABLED")
PolestarPlus.RunCommand("jewels")
assert(A.IsOpen("skyjewels"), "Sky Jewels did not reopen after combat")
local resumed = PolestarPlus.CharState().skyJewels
assert(resumed.moves == moves and table.concat(resumed.tiles, ",") == tiles, "the fight discarded the current board")`,
	});
});

test('Sky Jewels restarts the saved level when its board is rejected', { skip }, () => {
	runAddon({
		...login,
		saved: { PolestarPlus: 'PolestarPlusCharDB = { skyJewels = { version = 1, level = 27, tiles = {} } }' },
		script: `
${ARCADE}
PolestarPlus.RunCommand("jewels")
assert(PolestarPlus.Arcade.IsOpen("skyjewels"), "Sky Jewels could not open with a rejected save")
local saved = PolestarPlus.CharState().skyJewels
assert(saved.level == 27, "a rejected board should restart level 27")
assert(#saved.tiles == 49 and saved.moves > 0 and saved.score == 0, "the saved board was not rebuilt")`,
	});
});

test('Sky Jewels opened on a flight without the flight timer is put away on landing', { skip }, () => {
	runAddon({
		...login,
		script: `
${ARCADE}
PolestarPlus.Set("maps.flightTimer", false)
stub.world.onTaxi = true
stub.fire("PLAYER_CONTROL_LOST")
stub.advance(0.6)
PolestarPlus.RunCommand("jewels")
stub.advance(0.6)
assert(PolestarPlus.Arcade.IsOpen("skyjewels"), "Sky Jewels did not stay open on a flight without an ETA")
assert(not PolestarPlusFlightTimer:IsShown(), "opening Sky Jewels showed the flight timer")

stub.world.onTaxi = false
stub.fire("PLAYER_CONTROL_GAINED")
stub.advance(0.6)
assert(not PolestarPlus.Arcade.IsOpen("skyjewels"), "Sky Jewels stayed open after landing")
local said = false
for _, line in ipairs(stub.messages) do
	if line:find("Landed. Sky Jewels is saved and paused: type /polestarplus jewels to continue.", 1, true) then said = true end
end
assert(said, "the landing did not say how to go on")`,
	});
});

test('the solver can win and replay every generated Sky Jewels level', { skip }, () => {
	const { stderr } = runAddon({
		script: 'arg = { [0] = "tools/sky-jewels.lua", "--verify" }; dofile(arg[0])',
	});
	assert.equal((stderr.match(/^Level \d+: .* solved in /gm) || []).length, 52);
});
