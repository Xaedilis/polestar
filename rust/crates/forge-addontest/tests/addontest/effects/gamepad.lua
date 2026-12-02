-- env: ui stub_gamepad.lua
-- The Gamepad page (UI/Gamepad.lua, UI/GamepadGuide.lua): the game's gamepad on and plugged in, the keyboard and
-- mouse interface (gamepad.rs). The settings window opened and closed again, read as the gamepad sees it: who
-- holds the buttons, the hint bar, the B chip by its close button; each key binding's row binds a key, which the
-- game then runs the action for and the addon names.
local G, UI
local function options(read)
	UI.ShowOptions("gamepad")
	stub.advance(0.3)
	local out = read()
	PolestarPlusOptions:Hide()
	stub.advance(0.1)
	return out
end
local function holds() return options(function() return { owner = G.owner == PolestarPlusOptions, overrides = stub.overrideCount() } end) end
local function hints() return options(function() return PolestarPlusPadHints ~= nil and PolestarPlusPadHints:IsVisible() or false end) end
-- The B chip by the window's close button: a letter, or the PlayStation's circle.
local function chip()
	return options(function()
		local p = PolestarPlusPadBadge and PolestarPlusPadBadge:IsVisible() and PolestarPlusPadBadge.parts[1]
		return p and { text = p.text:IsShown() and p.text:GetText() or false, tex = p.tex:IsShown() and p.tex:GetTexture() or false } or false
	end)
end
local MOUSE = { ["gamepad.withMouse"] = true }
-- A bound key pressed: the action the game runs for it, and the key the addon shows for the action.
local function bound(action)
	return { bind = "F9", probe = function()
		stub.press("F9")
		local ran = stub.pad.ran[#stub.pad.ran] or false
		for i = #stub.pad.ran, 1, -1 do stub.pad.ran[i] = nil end
		return { ran = ran, shown = G.KeyText(action) or false }
	end }
end
return {
	setup = function()
		G, UI = PolestarPlus.Gamepad, PolestarPlus.UI
		uistub.setGuide(uistub.elwynn, 3)
	end,
	probes = {
		["gamepad.withMouse"] = function() return { active = G.IsActive(), holds = holds(), hints = hints() } end,
		["gamepad.navigate"] = { with = MOUSE, probe = holds },
		["gamepad.hints"] = { with = MOUSE, probe = hints },
		["gamepad.glyphs"] = { with = MOUSE, value = "playstation", probe = chip },
		["action:POLESTARPLUS_NEXT"] = bound("POLESTARPLUS_NEXT"),
		["action:POLESTARPLUS_PREV"] = bound("POLESTARPLUS_PREV"),
		["action:POLESTARPLUS_NEXT_WAYPOINT"] = bound("POLESTARPLUS_NEXT_WAYPOINT"),
		["action:POLESTARPLUS_PREV_WAYPOINT"] = bound("POLESTARPLUS_PREV_WAYPOINT"),
		["action:POLESTARPLUS_FOCUS"] = bound("POLESTARPLUS_FOCUS"),
		["action:POLESTARPLUS_TOGGLE"] = bound("POLESTARPLUS_TOGGLE"),
		["action:POLESTARPLUS_HIDE"] = bound("POLESTARPLUS_HIDE"),
		["action:POLESTARPLUS_REOPEN_TAB"] = bound("POLESTARPLUS_REOPEN_TAB"),
		-- Run a command (UI/CommandBox.lua): the button opens the command box.
		["Gamepad:Run a command"] = { press = true, probe = function() local f = UI.CommandBox.Frame() return f ~= nil and f:IsShown() end },
		["action:POLESTARPLUS_MENU"] = bound("POLESTARPLUS_MENU"),
		["action:POLESTARPLUS_OPTIONS"] = bound("POLESTARPLUS_OPTIONS"),
		["action:POLESTARPLUS_REPORT"] = bound("POLESTARPLUS_REPORT"),
		-- Pause's key binding, on Guide > Window beside its switch (#1937).
		["action:POLESTARPLUS_PAUSE"] = bound("POLESTARPLUS_PAUSE"),
		["action:CLICK PolestarPlusQuestItemButton:LeftButton"] = bound("CLICK PolestarPlusQuestItemButton:LeftButton"),
		["action:CLICK PolestarPlusTargetButton:LeftButton"] = bound("CLICK PolestarPlusTargetButton:LeftButton"),
		["action:CLICK PolestarPlusRareButton:LeftButton"] = bound("CLICK PolestarPlusRareButton:LeftButton"),
		["action:CLICK PolestarPlusHearthButton:LeftButton"] = bound("CLICK PolestarPlusHearthButton:LeftButton"),
		["action:CLICK PolestarPlusStepButton:LeftButton"] = bound("CLICK PolestarPlusStepButton:LeftButton"),
		["action:CLICK PolestarPlusTravelButton:LeftButton"] = bound("CLICK PolestarPlusTravelButton:LeftButton"),
	},
}
