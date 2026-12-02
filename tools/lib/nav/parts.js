'use strict';
const fs = require('node:fs');
const path = require('node:path');

// The walking maps' continent parts beside PolestarPlus_Nav (each region's pages are inside its part).
function navParts(navDir) {
	const root = path.dirname(path.resolve(navDir));
	return ['PolestarPlus_Nav_EK', 'PolestarPlus_Nav_Kalimdor'].filter(name => fs.existsSync(path.join(root, name, `${name}.toc`)));
}

module.exports = { navParts };
