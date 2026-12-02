//! The forge-i18n tests, one binary: the interface translations (keys, format check, sync, reader,
//! glossary, shipped files), the addon in its languages, the AddOns list texts and `i18n leaks`.
mod addon;
mod audit;
mod files;
mod leaks;
mod state;
mod toc;

use std::path::{Path, PathBuf};

/// The checkout.
pub fn root() -> &'static Path {
	forge_addontest::run::root()
}

/// addon/PolestarPlus.
pub fn polestarplus() -> PathBuf {
	root().join("addon/PolestarPlus")
}

/// The locales whose language folder holds PolestarPlus's interface strings (addon/PolestarPlus_<locale>/Interface.lua).
pub fn shipped() -> Vec<String> {
	forge_guide::locales::LOCALE_CODES.iter().filter(|l| forge_guide::i18n_files::locale_file(&polestarplus(), l).exists()).map(|l| l.to_string()).collect()
}

pub fn write(dir: &Path, rel: &str, text: &str) -> PathBuf {
	let p = dir.join(rel);
	std::fs::create_dir_all(p.parent().unwrap()).unwrap();
	std::fs::write(&p, text).unwrap();
	p
}

/// A small addon: its code with keys in two files and one in a comment.
pub fn mini_addon() -> forge_addontest::tmp::TempDir {
	let t = forge_addontest::tmp::TempDir::new("polestarplus-i18n-");
	std::fs::create_dir_all(t.path().join("Locales")).unwrap();
	write(t.path(), "Main.lua", "local L = PolestarPlus.L\nprint(L[\"Hello %s\"], L[\"Bye\"], L[\"New in Main\"], PolestarPlus.LC(\"slot\", \"Back\"))\n-- L[\"In a comment\"]\n");
	write(t.path(), "UI/Window.lua", "local L = PolestarPlus.L\nprint(L[\"Close the window\"])\n");
	t
}
