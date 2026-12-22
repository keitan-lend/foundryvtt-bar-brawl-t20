/**
 * Registers the settings used by this module.
 */
export const registerSettings = function () {
    game.settings.register("barbrawl", "barTheme", {
        name: "barbrawl.barTheme.name",
        hint: "barbrawl.barTheme.hint",
        scope: "world",
        config: true,
        type: String,
        choices: {
            "classic": "barbrawl.barTheme.classic",
            "roll20": "barbrawl.barTheme.roll20",
            "custom": "barbrawl.barTheme.custom"
        },
        default: "classic",
        onChange: refreshBars
    });

    game.settings.register("barbrawl", "themeAbove", {
        name: "barbrawl.themeAbove.name",
        hint: "barbrawl.themeAbove.hint",
        scope: "world",
        config: true,
        type: Boolean,
        default: true,
        onChange: refreshBars
    });

    game.settings.register("barbrawl", "themeShape", {
        name: "barbrawl.themeShape.name",
        hint: "barbrawl.themeShape.hint",
        scope: "world",
        config: true,
        type: String,
        choices: {
            "pill": "barbrawl.themeShape.pill",
            "rounded": "barbrawl.themeShape.rounded",
            "square": "barbrawl.themeShape.square"
        },
        default: "pill",
        onChange: refreshBars
    });

    game.settings.register("barbrawl", "themeBackground", {
        name: "barbrawl.themeBackground.name",
        hint: "barbrawl.themeBackground.hint",
        scope: "world",
        config: true,
        type: String,
        choices: {
            "none": "barbrawl.themeBackground.none",
            "dark": "barbrawl.themeBackground.dark",
            "light": "barbrawl.themeBackground.light"
        },
        default: "none",
        onChange: refreshBars
    });

    game.settings.register("barbrawl", "themeBorder", {
        name: "barbrawl.themeBorder.name",
        hint: "barbrawl.themeBorder.hint",
        scope: "world",
        config: true,
        type: String,
        choices: {
            "none": "barbrawl.themeBorder.none",
            "thin": "barbrawl.themeBorder.thin",
            "thick": "barbrawl.themeBorder.thick"
        },
        default: "none",
        onChange: refreshBars
    });

    game.settings.register("barbrawl", "themeFill", {
        name: "barbrawl.themeFill.name",
        hint: "barbrawl.themeFill.hint",
        scope: "world",
        config: true,
        type: String,
        choices: {
            "solid": "barbrawl.themeFill.solid",
            "gloss": "barbrawl.themeFill.gloss"
        },
        default: "solid",
        onChange: refreshBars
    });

    game.settings.register("barbrawl", "themePalette", {
        name: "barbrawl.themePalette.name",
        hint: "barbrawl.themePalette.hint",
        scope: "world",
        config: true,
        type: String,
        choices: {
            "roll20": "barbrawl.themePalette.roll20",
            "bar": "barbrawl.themePalette.bar"
        },
        default: "roll20",
        onChange: refreshBars
    });

    game.settings.register("barbrawl", "themeGap", {
        name: "barbrawl.themeGap.name",
        hint: "barbrawl.themeGap.hint",
        scope: "world",
        config: true,
        type: Number,
        range: { min: 0, max: 8, step: 1 },
        default: 1,
        onChange: refreshBars
    });

    game.settings.register("barbrawl", "themeTextSize", {
        name: "barbrawl.themeTextSize.name",
        hint: "barbrawl.themeTextSize.hint",
        scope: "world",
        config: true,
        type: Number,
        range: { min: 60, max: 130, step: 5 },
        default: 100,
        onChange: refreshBars
    });

    game.settings.register("barbrawl", "themeOverflow", {
        name: "barbrawl.themeOverflow.name",
        hint: "barbrawl.themeOverflow.hint",
        scope: "world",
        config: true,
        type: Boolean,
        default: true,
        onChange: refreshBars
    });

    game.settings.register("barbrawl", "barStyle", {
        name: game.i18n.localize("barbrawl.barStyle.name"),
        hint: game.i18n.localize("barbrawl.barStyle.hint"),
        scope: "client",
        config: true,
        type: String,
        choices: {
            "minimal": "barbrawl.barStyle.minimal",
            "default": "barbrawl.barStyle.default",
            "large": "barbrawl.barStyle.large",
            "legacy": "barbrawl.barStyle.legacy"
        },
        default: "default",
        onChange: refreshBars
    });

    game.settings.register("barbrawl", "textStyle", {
        name: game.i18n.localize("barbrawl.textStyle.name"),
        hint: game.i18n.localize("barbrawl.textStyle.hint"),
        scope: "client",
        config: true,
        type: String,
        choices: {
            "none": "barbrawl.textStyle.none",
            "fraction": "barbrawl.textStyle.fraction",
            "percent": "barbrawl.textStyle.percent"
        },
        default: "none",
        onChange: refreshBars
    });

    game.settings.register("barbrawl", "compactHud", {
        name: game.i18n.localize("barbrawl.compactHud.name"),
        hint: game.i18n.localize("barbrawl.compactHud.hint"),
        scope: "client",
        config: true,
        type: Boolean,
        default: true,
        onChange: () => {
            if (canvas.hud.token.rendered) canvas.hud.token.render();
        }
    });

    game.settings.register("barbrawl", "hideHostile", {
        name: game.i18n.localize("barbrawl.hideHostile.name"),
        hint: game.i18n.localize("barbrawl.hideHostile.hint"),
        scope: "world",
        config: true,
        type: Boolean,
        default: false,
        onChange: refreshBars
    });

    game.settings.register("barbrawl", "defaultTypeResources", {
        name: "Default actor type resources",
        hint: "",
        scope: "world",
        config: false,
        type: Object,
        default: {}
    });

    game.settings.register("barbrawl", "heightMultiplier", {
        name: game.i18n.localize("barbrawl.heightMultiplier.name"),
        hint: game.i18n.localize("barbrawl.heightMultiplier.hint"),
        scope: "client",
        config: true,
        type: Number,
        default: 1,
        onChange: refreshBars
    });

    game.settings.register("barbrawl", "cacheBitmaps", {
        name: game.i18n.localize("barbrawl.cacheBitmaps.name"),
        hint: game.i18n.localize("barbrawl.cacheBitmaps.hint"),
        scope: "client",
        config: true,
        type: Boolean,
        default: false,
        onChange: refreshBars
    });
}

/**
 * Refreshes the bars of all tokens to apply the new style.
 */
function refreshBars() {
    for (let token of canvas.tokens.placeables) token.renderFlags.set({ refreshBars: true });
}

/**
 * Fetches the default resource configuration for the given type.
 * @param {string?} type The actor type to fetch the settings for. May be null to get the global defaults.
 * @param {boolean} checkEmpty Indicates whether empty defaults should be returned as null.
 * @returns {object?} An object containing the default resource configuration.
 */
export const getDefaultResources = function (type, checkEmpty = true) {
    type ??= "barbrawl-default";
    const config = game.settings.get("barbrawl", "defaultTypeResources")?.[type] ?? {};
    if (checkEmpty && Object.keys(config).length === 0) return null;
    return config;
}

/**
 * Stores the given resource configuration as the default for the given type.
 * @param {string?} type The actor type to set the configuration for. May be null to set the global defaults.
 * @param {object} resources The resource configuration to store as default.
 * @param {string} label The human readable name of the type setting.
 * @returns {Promise} A promise representing the setting update.
 */
export const setDefaultResources = async function (type, resources, label) {
    if (!type) {
        type = "barbrawl-default";
        label = game.i18n.localize("barbrawl.defaults.defaultToken");
    }

    const barConfig = game.settings.get("barbrawl", "defaultTypeResources") ?? {};
    barConfig[type] = resources;
    await game.settings.set("barbrawl", "defaultTypeResources", barConfig);

    ui.notifications.info("Bar Brawl | " + game.i18n.format("barbrawl.defaults.saveConfirmation", { target: label }));
}