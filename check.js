const fs = require('fs');
const path = require('path');

const gamesJsonPath = path.join(__dirname, '360CordTitles.json');
const gamesJson = JSON.parse(fs.readFileSync(gamesJsonPath, 'utf-8'));
console.log(gamesJson.length, "games found");

const iconsPath = path.join(__dirname, 'Icons');
const ogIconsPath = path.join(iconsPath, 'OG');
const icons = new Map();
for (const dir of [iconsPath, ogIconsPath]) {
    for (const icon of fs.readdirSync(dir)) {
        if (!icon.includes('.')) continue;
        icons.set(icon.slice(0, icon.lastIndexOf('.')), icon);
    }
}
console.log(icons.size, "icons found");

const hardcodedIds = new Set(['00000166', '00000167', 'FFFE07D1', '4D5307E7']);

const notFound = gamesJson.filter(game => {
    if (hardcodedIds.has(game.titleId)) {
        return false;
    }

    const hasSecondary = game.secondaryId !== '00000000' && icons.has(game.secondaryId);
    return !icons.has(game.titleId) && !hasSecondary;
});
console.log(notFound.length, "icons not found");

const outputPath = path.join(__dirname, 'NotFound.json');
fs.writeFileSync(outputPath, JSON.stringify(notFound, null, 4));
console.log(`Saved to ${outputPath}`);