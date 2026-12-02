-- Atlas: the colours of PolestarPlus's Atlas look, through the Skin API (docs/skins
-- in the PolestarPlus repository). Tokens only: a warm gold accent and no section
-- lines in the guide window. The shape of the
-- look (the step on a rail, the cards above the window) is the Atlas layout
-- (PolestarPlus_Skins/Layouts/Atlas), which any skin colours; this skin keeps the
-- look's own colours pickable, and wears any layout.

local ADDON = "PolestarPlus" -- one of PolestarPlus's own skins: PolestarPlus_Skins/Skins/Atlas/ (#3507)

local Theme = PolestarPlus and PolestarPlus.Theme
if not (Theme and Theme.RegisterSkin and Theme.SkinBuilder and (Theme.API_VERSION or 0) >= 2) then return end

-- Built the first time this skin is wanted (Theme.SkinBuilder, #3881):
-- loading the folder builds none of its ten skins.
Theme.SkinBuilder("atlas", function()

local function check(what, ok, message)
	if not ok then
		print(("|cffff8040%s|r: %s refused: %s"):format(ADDON, what, tostring(message)))
	elseif message then
		print(("%s: %s: %s"):format(ADDON, what, message))
	end
end

local CLEAR = "#00000000"

check("skin atlas", Theme.RegisterSkin("atlas", {
	api = 2,
	name = "Atlas",
	addon = ADDON,
	author = "TTik3r",
	desc = "One calm surface: a warm gold accent, no section lines.",
	base = "polestarplus",
	tokens = {
		accent = "#e6ba66",
		-- One surface from the title to the foot: no section lines.
		divider = CLEAR, separator = CLEAR, rowLine = CLEAR,
	},
}))
end)
