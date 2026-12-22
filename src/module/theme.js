/**
 * Visual themes for the bars (T20 fork). Kept in its own file to reduce merge conflicts with upstream.
 */

/** Fixed colors of the Roll20 palette, applied by the bar's configured order: red, blue, gray. */
const ROLL20_PALETTE = [0xAC2E26, 0x648ED5, 0xD9D9D9];

const ROLL20_THEME = {
    above: true,
    shape: "pill",
    background: "none",
    border: "none",
    fill: "solid",
    palette: "roll20",
    gap: 1,
    textSize: 100,
    overflow: true
};

/**
 * Reads the active theme.
 * @returns {object?} The theme options, or null for the original Bar Brawl look.
 */
export function getTheme() {
    const theme = game.settings.get("barbrawl", "barTheme");
    if (theme === "roll20") return ROLL20_THEME;
    if (theme !== "custom") return null;

    const options = {};
    for (const [key, setting] of Object.entries({
        above: "themeAbove", shape: "themeShape", background: "themeBackground", border: "themeBorder",
        fill: "themeFill", palette: "themePalette", gap: "themeGap", textSize: "themeTextSize",
        overflow: "themeOverflow"
    })) options[key] = game.settings.get("barbrawl", setting);
    return options;
}

/**
 * Determines the order and position in which the bars are drawn. When all bars are moved above the
 *  token, the first configured bar ends up on top. Bars sharing a line stay in their original order.
 * @param {object[]} bars The visible bars.
 * @param {object?} theme The active theme.
 * @returns {object[]} The bars to draw. The stored bar data is never modified.
 */
export function arrangeBars(bars, theme) {
    if (!theme?.above) return bars;

    const lines = [];
    let joinPrevious = false;
    for (const bar of bars) {
        const copy = { ...bar, position: "top-outer" };
        if (joinPrevious) lines.at(-1).push(copy);
        else lines.push([copy]);
        joinPrevious = bar.shareHeight;
    }
    return lines.reverse().flat();
}

/** Height of a themed bar, relative to the grid size. */
export function themedHeight(token) {
    let height = Math.max(canvas.dimensions.size * 0.17, 10);
    if (token.document.height >= 2) height *= 1.3;
    return height * game.settings.get("barbrawl", "heightMultiplier");
}

function radiusFor(theme, width, height) {
    const radius = { pill: height / 2, rounded: height / 4, square: 0 }[theme.shape] ?? height / 2;
    return Math.min(radius, width / 2);
}

/** Draws the track behind the bar, if the theme has one. */
export function drawThemedBackground(gfx, theme, width, height) {
    if (theme.background === "none") return;
    const light = theme.background === "light";
    gfx.beginFill(light ? 0xD9D9D9 : 0x000000, light ? 0.55 : 0.6);
    gfx.drawRoundedRect(0, 0, width, height, radiusFor(theme, width, height));
    gfx.endFill();
}

/**
 * Draws the filled part of a themed bar.
 * @param {PIXI.Graphics} gfx The graphics object to draw onto.
 * @param {object} theme The active theme.
 * @param {number|string} color The fill color.
 * @param {number} width The width of the filled part.
 * @param {number} height The height of the bar.
 * @param {number} segments The amount of segments (used by approximation).
 */
export function drawThemedFill(gfx, theme, color, width, height, segments) {
    const borderWidth = { none: 0, thin: 1, thick: 2 }[theme.border] ?? 0;
    const count = Math.max(1, segments);
    const segmentWidth = width / count;

    for (let i = 0; i < count; i++) {
        const x = segmentWidth * i + (i ? 1 : 0);
        const w = segmentWidth - (i ? 1 : 0);
        const radius = radiusFor(theme, w, height);

        gfx.lineStyle(borderWidth, 0x000000, 1);
        gfx.beginFill(color, 1);
        gfx.drawRoundedRect(x, 0, w, height, radius);
        gfx.endFill();

        if (theme.fill === "gloss") {
            gfx.lineStyle(0);
            gfx.beginFill(0xFFFFFF, 0.25);
            gfx.drawRoundedRect(x + 1, 1, Math.max(0, w - 2), height * 0.4, Math.min(radius, height * 0.2));
            gfx.endFill();
        }
    }
}

/** Fixed palette color for the bar, or null to use the colors configured on the bar. */
export function paletteColor(theme, index) {
    if (theme.palette !== "roll20" || index < 0) return null;
    return ROLL20_PALETTE[index % ROLL20_PALETTE.length];
}

/** Adjusts the label font: bold white text with a dark outline. */
export function styleThemedFont(font, theme, height) {
    font.fontFamily = "Arial";
    font.fontWeight = "bold";
    font.fontSize = height * 0.85 * (theme.textSize / 100);
    font.fill = "#FFFFFF";
    font.stroke = "#111111";
    font.strokeThickness = Math.max(2, height * 0.18);
    font.dropShadow = true;
    font.dropShadowColor = "#000000";
    font.dropShadowBlur = 3;
    font.dropShadowDistance = 0;
}

/** Draws a "+" badge at the end of the bar to signal a value above the maximum. */
export function drawOverflowBadge(bar) {
    const height = bar.contentHeight;
    const badge = bar.addChild(new PIXI.Graphics());
    const x = bar.contentWidth - height / 2;
    const y = height / 2;
    const arm = height * 0.26;

    badge.beginFill(0xFFFFFF, 1);
    badge.drawCircle(x, y, height * 0.42);
    badge.endFill();
    badge.lineStyle(Math.max(1.5, height * 0.14), 0x222222, 1);
    badge.moveTo(x - arm, y).lineTo(x + arm, y);
    badge.moveTo(x, y - arm).lineTo(x, y + arm);
}
