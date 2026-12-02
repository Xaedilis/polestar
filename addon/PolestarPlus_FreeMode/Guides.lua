-- Free mode's Quest guides page: search every quest in the Codex, then copy
-- its Wowhead page or open PolestarPlus's own guide to it. The client cannot
-- open a browser, so Wowhead goes through UI.ShowCopy.
--
--   Free.GuideLookup.Lay(c) -> y   -- c: body, x, y, width, shown
--   Free.GuideLookup.Hide()
--   Free.GuideLookup.Search(text) -> rows
--   Free.GuideLookup.Shown() -> what the page shows (tests)

local ns = PolestarPlus
local UI, Theme, W, L = ns.UI, ns.Theme, ns.Widgets, ns.L
local Free = ns.Free
if not (UI and Theme and W and W.SHELL and Free) then return end

local G = {}
Free.GuideLookup = G

local ROW_H = 46
local MAX_ROWS = 12
local SEARCH_DELAY = 0.2

local root, search, empty, status
local rows = {}
local results = {}
local shown = {}
local query = ""
local pending

local function codex()
	return ns.Codex
end

local function questInfo(id)
	local C = codex()
	local rec = C and C.Quest and C.Quest(id) or nil
	local K = ns.Compat
	local title = K and K.GetQuestTitle and K.GetQuestTitle(id) or nil
	title = title or (rec and rec.title) or (L["Quest"] .. " " .. tostring(id))
	local level = rec and rec.level or nil
	local zone = rec and rec.zone and K and K.MapName and K.MapName(rec.zone) or nil
	return title, level, zone
end

local function addResult(out, seen, id)
	id = tonumber(id)
	if not id or id <= 0 or seen[id] then return end
	seen[id] = true
	local title, level, zone = questInfo(id)
	out[#out + 1] = { quest = id, title = title, level = level, zone = zone }
end

function G.Search(text)
	query = text or ""
	local out, seen = {}, {}
	local q = query:match("^%s*(.-)%s*$") or ""
	if q ~= "" then
		local C = codex()
		if C and C.Load and C.IsLoaded and not C.IsLoaded() then C.Load() end
		local S = ns.Search
		if S and S.Query then
			local found = S.Query(q, { kinds = { quest = true }, limit = 20, perKind = 20, subtitles = false })
			for _, r in ipairs(found) do
				if r.kind == "quest" then addResult(out, seen, r.id) end
			end
		end
		-- A numeric search also opens that exact quest, even when its title does
		-- not contain the number.
		addResult(out, seen, tonumber(q))
	end
	results = out
	return out
end

local function rowAt(i)
	local r = rows[i]
	if r then return r end
	r = CreateFrame("Button", nil, root)
	r:SetHeight(ROW_H)
	W.Hover(r)
	r.Title = W.Text(r, "body", "quest")
	r.Title:SetPoint("TOPLEFT", r, "TOPLEFT", 8, -6)
	r.Title:SetJustifyH("LEFT")
	r.Sub = W.Text(r, "small", "textDim")
	r.Sub:SetPoint("TOPLEFT", r.Title, "BOTTOMLEFT", 0, -4)
	r.Sub:SetJustifyH("LEFT")
	r.Wowhead = W.Button(r, L["Wowhead"], function() Free.OpenWowhead(r.quest) end, { height = 24 })
	r.Wowhead:SetPoint("RIGHT", r, "RIGHT", -8, 0)
	r.Guide = W.Button(r, L["Guide me"], function()
		if ns.Lookup and ns.Lookup.Guide then ns.Lookup.Guide("quest", r.quest) end
	end, { height = 24 })
	r.Guide:SetPoint("RIGHT", r.Wowhead, "LEFT", -8, 0)
	rows[i] = r
	return r
end

local function build(parent)
	root = CreateFrame("Frame", nil, parent)
	root:SetHeight(1)
	search = W.SearchBox(root, L["Search quests by name or ID"], function(text)
		if text == query then return end
		if pending then
			pending:Cancel()
			pending = nil
		end
		if ns.NewTimer then
			pending = ns.NewTimer(SEARCH_DELAY, function()
				pending = nil
				G.Search(text)
				G.Draw()
			end)
		else
			G.Search(text)
			G.Draw()
		end
	end)
	search:SetPoint("TOPLEFT", root, "TOPLEFT", 0, 0)
	search:SetPoint("TOPRIGHT", root, "TOPRIGHT", 0, 0)
	empty = W.Text(root, "note", "textDim")
	empty:SetWordWrap(true)
	empty:SetJustifyH("LEFT")
	empty:SetJustifyV("TOP")
	status = W.Text(root, "small", "warning")
	status:SetWordWrap(true)
	status:SetJustifyH("LEFT")
	status:SetJustifyV("TOP")
end

function G.Draw()
	if not root then return end
	local width = root:GetWidth()
	local y = 42
	local C = codex()
	local loaded = C and C.IsLoaded and C.IsLoaded()
	local S = ns.Search
	local reason
	if S and S.Status then loaded, reason = S.Status() end
	if not loaded and reason and reason ~= "notloaded" then
		status:SetText(L["The Codex is needed to search quests."])
		status:SetWidth(width)
		status:ClearAllPoints()
		status:SetPoint("TOPLEFT", root, "TOPLEFT", 0, -y)
		status:Show()
		y = y + status:GetStringHeight() + 10
	else
		status:Hide()
	end
	local n = #results
	if n == 0 then
		empty:SetText(query == "" and L["Search by quest name or quest ID. Then copy its Wowhead link or open its guide."] or L["No quests found."])
		empty:SetWidth(width)
		empty:ClearAllPoints()
		empty:SetPoint("TOPLEFT", root, "TOPLEFT", 0, -y)
		empty:Show()
		y = y + empty:GetStringHeight() + 12
	else
		empty:Hide()
	end
	for i = 1, MAX_ROWS do
		local r = rows[i]
		local e = results[i]
		if r then r:Hide() end
		if e then
			r = rowAt(i)
			r.quest = e.quest
			r.Title:SetText(e.title)
			local sub = {}
			if e.level then sub[#sub + 1] = format(L["Level %d"], e.level) end
			if e.zone then sub[#sub + 1] = e.zone end
			sub[#sub + 1] = "#" .. e.quest
			r.Sub:SetText(table.concat(sub, " \194\183 "))
			r.Title:SetWidth(math.max(80, width - 230))
			r.Sub:SetWidth(math.max(80, width - 230))
			r:ClearAllPoints()
			r:SetPoint("TOPLEFT", root, "TOPLEFT", 0, -y)
			r:SetPoint("TOPRIGHT", root, "TOPRIGHT", 0, -y)
			r:Show()
			y = y + ROW_H
		end
	end
	for k in pairs(shown) do shown[k] = nil end
	shown.query = query
	shown.count = n
	shown.results = results
	root:SetHeight(y)
	return y
end

function G.Lay(c)
	if not root then build(c.body) end
	root:ClearAllPoints()
	root:SetPoint("TOPLEFT", c.body, "TOPLEFT", c.x, -c.y)
	root:SetWidth(c.width)
	root:Show()
	local y = G.Draw()
	if c.shown then c.shown.lookup = G.Shown() end
	return c.y + y
end

function G.Hide()
	if root then root:Hide() end
end

function G.Shown()
	return shown
end