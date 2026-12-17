import { PixiDisplayObject } from "game-core";
/**
 * @module Game
 * @constructs Hyperion
 * @memberOf module:Game
 * @desc
 * Base entry class for the game
 * @extends {Titan.Display.DisplayObject}
 */
export declare class GameCommon extends PixiDisplayObject {
    private loadScreenDelay;
    private loadScreenDelayTimer;
    private loadScreenDisposed;
    /**
    * @desc
    * This constructor call sets up the Hyperion.
    * @param {string} id
    * Passed in id.
    */
    constructor(id: any);
    /**
    * @desc
    * Called by the constructor(id), this acts as a link to the initialize() & format() functions.
    */
    construct(): void;
    /**
    * @desc
    * Loads object based on string.
    * @param {Boolean} loadAudio
    * @param {Object} object
    * @param {Function} oncomplete
    */
    load(loadAudio: any, object: any, oncomplete: any): void;
}
//# sourceMappingURL=GameCommon.d.ts.map