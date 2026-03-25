import Phaser from "phaser";
import GameConfig from "./GameConfig.js";
import PreloadScene from "../scenes/PreloadScene.js";
import GameScene from "../scenes/GameScene.js";

window.onload = function () {
  const config = {
    type: Phaser.AUTO,
    backgroundColor: GameConfig.BG_COLOR,
    width: GameConfig.WIDTH,
    height: GameConfig.HEIGHT,
    scale: {
      mode: Phaser.Scale.FIT,
      autoCenter: Phaser.Scale.CENTER_BOTH,
    },
    parent: "game",
    plugins: {
      scene: [
        { key: "SpinePlugin", plugin: window.SpinePlugin, mapping: "spine" }
      ]
    }
  };

  const game = new Phaser.Game(config);
  game.scene.add(GameConfig.SCENES.PRELOAD, PreloadScene);
  game.scene.add(GameConfig.SCENES.GAME, GameScene);
  game.scene.start(GameConfig.SCENES.PRELOAD);
};