/*
Copyright (C) 2026 Company iGaming - All Rights Reserved.
Unauthorized copying of this file, and/or onward distribution via any medium is strictly prohibited.
Proprietary and confidential
*/
import { PixiDisplayObject, Engine } from "game-core";
("use strict");
/**
 * @module Game
 * @constructs Hyperion
 * @memberOf module:Game
 * @desc
 * Base entry class for the game
 * @extends {Titan.Display.DisplayObject}
 */
export class GameCommon extends PixiDisplayObject {
    loadScreenDelay;
    loadScreenDelayTimer;
    loadScreenDisposed;
    /**
    * @desc
    * This constructor call sets up the Hyperion.
    * @param {string} id
    * Passed in id.
    */
    constructor(id) {
        super(id);
    }
    /**
    * @desc
    * Called by the constructor(id), this acts as a link to the initialize() & format() functions.
    */
    construct() {
        this.loadScreenDelay = 300;
        this.loadScreenDelayTimer = null;
        this.loadScreenDisposed = false;
        // this.addInitializer(Hyperion.prototype.initialize);
        // this.addFormatter(Hyperion.prototype.format);
    }
    /**
    * @desc
    * Loads object based on string.
    * @param {Boolean} loadAudio
    * @param {Object} object
    * @param {Function} oncomplete
    */
    load(loadAudio, object, oncomplete) {
        Engine.loadManager.loadFromJSONObject(object, oncomplete, loadAudio);
    }
}
//# sourceMappingURL=GameCommon.js.map