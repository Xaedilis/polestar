-- !PolestarPlusLocaleTest: a developer's addon, never shipped. On an English
-- client it makes PolestarPlus load as on a client in another language, through
-- the same path a real one takes: Core/Names.lua reads GetLocale() at load,
-- so Core/Locale.lua asks for PolestarPlus_<locale> with C_AddOns.LoadAddOn while
-- PolestarPlus's own files are still loading (#1295), and the folder's files
-- check GetLocale() themselves.
--
-- GetLocale() answers LOCALE only to PolestarPlus's files (Interface/AddOns/
-- PolestarPlus/...) and the language folders (PolestarPlus_xxXX/...); everything
-- else, the Recorder, Blizzard's UI and other addons, gets the client's own.
-- The "!" makes the client load it before PolestarPlus.
--
-- Try it: copy this folder into Interface/AddOns, keep PolestarPlus_deDE
-- installed and enabled, start the game (or /reload) and check:
--   /dump PolestarPlus.Names.PackName()      -> "PolestarPlus_deDE" (the test is on)
--   /dump BINDING_NAME_POLESTARPLUS_NEXT     -> "Nächster Schritt": the early
--      load worked. "Next step" while guide texts are German: the client
--      refused the load during PolestarPlus's own (key bindings and the options'
--      labels stay English); PolestarPlus's debug log has "Locale: PolestarPlus_deDE
--      not loaded: <reason>".
-- Then delete the folder and /reload: it replaces the global GetLocale, which
-- taints it for the session.

local LOCALE = "deDE"

local real = GetLocale
local function polestarpluss(where)
	return where:find("[/\\]PolestarPlus[/\\]") ~= nil or where:find("[/\\]PolestarPlus_%a%a%u%u[/\\]") ~= nil
end

function GetLocale()
	local where = debugstack and debugstack(2, 1, 0) or ""
	if polestarpluss(where) then return LOCALE end
	return real()
end
