# PolestarPlus Client: the folders PolestarPlus 0.4.3 no longer ships

PolestarPlus 0.4.3 folds the release zip from 45 addon folders to 22 (#3507). The
folders below were their own addons up to 0.4.2.2; from 0.4.3 their files are
inside `PolestarPlus`, `PolestarPlus_Guides_Alliance`, `PolestarPlus_Guides_Horde` and
`PolestarPlus_Skins` (a new folder in the zip). The game loads a folder that is still in `Interface/AddOns`,
so an update must delete them. The same list is `FOLDED_ADDONS` in
`rust/crates/forge-release/src/addons.rs` and `tools/lib/dsl/project.js`, and
`FOLDED` in `addon/PolestarPlus/Core/Data.lua` (PolestarPlus names any left installed at
login; `polestarplus install` deletes them).

| Folder | Now in |
|---|---|
| `PolestarPlus_Looks` | `PolestarPlus/Theme/Looks/` |
| `PolestarPlus_SkinAPI` | `PolestarPlus/Theme/SkinCheck.lua` |
| `PolestarPlus_TabStyles` | `PolestarPlus/UI/TabStyles/` |
| `PolestarPlus_Experimental` | `PolestarPlus/Experimental/` |
| `PolestarPlus_Layout_Atlas` | `PolestarPlus_Skins/Layouts/Atlas/` |
| `PolestarPlus_Skin_Vellum`, `PolestarPlus_Skin_Lumen`, `PolestarPlus_Skin_Beacon`, `PolestarPlus_Skin_Aurora`, `PolestarPlus_Skin_Hairline`, `PolestarPlus_Skin_Umbra`, `PolestarPlus_Skin_Waymark`, `PolestarPlus_Skin_Lanterns`, `PolestarPlus_Skin_Sheen`, `PolestarPlus_Skin_Atlas` | `PolestarPlus_Skins/Skins/<Name>/` |
| `PolestarPlus_Guides_Human`, `PolestarPlus_Guides_Orc`, `PolestarPlus_Guides_Dwarf`, `PolestarPlus_Guides_NightElf`, `PolestarPlus_Guides_Scourge`, `PolestarPlus_Guides_Tauren`, `PolestarPlus_Guides_Gnome`, `PolestarPlus_Guides_Troll`, `PolestarPlus_Guides_Skyborne` | `PolestarPlus_Guides_Alliance/` and `PolestarPlus_Guides_Horde/` (`Guides_<Race>.lua`, `Legs_<Race>.lua`) |

## Never deleted

- `PolestarPlus_Skin_Example`, the Skin API's example: it never ships, a skin author
  copies it in by hand. Its TOC says `## Author: PolestarPlus`.
- Every other `PolestarPlus_Skin_*` (and `PolestarPlus_Layout_*`) folder: skin and layout
  addons by other authors, named so by the Skin API's convention
  (docs/skins/publishing.md).
- `PolestarPlus_Recorder`, which ships in its own zip.

## What the Client does today (0.1.8)

`apps/client/src-tauri/src/addons.rs`: on an update, `installed_folders` takes
every `PolestarPlus` / `PolestarPlus_*` folder (but `PolestarPlus_Recorder`) whose TOC says
`## Author: PolestarPlus` (or a 0.4.2 walking-map region folder) as PolestarPlus's, and
the ones the new zip lacks are swapped out (`obsolete`). 22 of the 24 folders
above carry `## Author: PolestarPlus`, so 0.1.8 already deletes them; it keeps
`PolestarPlus_Skin_Atlas` and `PolestarPlus_Layout_Atlas` (`## Author: TTik3r`), which
no release shipped (only the 0.4.3 previews). It would also delete
`PolestarPlus_Skin_Example`, and any other author's skin whose TOC gave
`## Author: PolestarPlus`.

## The 0.1.9 work item

- Sweep the 24 folders above by name, whatever their TOC's author line (a test
  in `addons.rs` like the `PolestarPlus_Nav_R` one: a 0.4.2.2 install with them and
  a 0.4.3 preview's Atlas folders, a 0.4.3 zip without them, each gone after
  the update; `PolestarPlus_Skins` installed).
- Never take a `PolestarPlus_Skin_*` or `PolestarPlus_Layout_*` folder for PolestarPlus's
  unless it is one of the ten skins or `PolestarPlus_Layout_Atlas` above: the
  example and other authors' skins stay, whatever their TOC's author line (a
  test with `PolestarPlus_Skin_Example` and `PolestarPlus_Skin_Joes`, both
  `## Author: PolestarPlus`, kept).
