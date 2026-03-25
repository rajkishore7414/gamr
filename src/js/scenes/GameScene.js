// import GameConfig from "../config/GameConfig.js";
// import Background from "../game-play/Background.js";
// import TopPanel from "../game-play/TopPanel.js";
// import MiddlePanel from "../game-play/MiddlePanel.js";
// import GameStatus from "../game-play/GameStatus.js";
// import BottomPanel from "../game-play/BottomPanel.js";
// import SocketConnection from "../network/Socket.js";
// import { GameOptions } from "../config/game-options.js";

// export default class GameScene extends Phaser.Scene {
//   constructor() {
//     super(GameConfig.SCENES.GAME);
//     this.background = null;
//     this.topPanel = null;
//     this.middlePanel = null;
//     this.gameStatus = null;
//     this.bottomPanel = null;
//     this.socket = null;
//   }

//   preload() {
//     this.background = new Background(this);
//     this.topPanel = new TopPanel(this);
//     this.middlePanel = new MiddlePanel(this);
//     this.gameStatus = new GameStatus(this);
//     this.bottomPanel = new BottomPanel(this);
//     this.socket = new SocketConnection();
//   }

//   create() {
//     this.background.create();
//     this.middlePanel.create();
//     this.gameStatus.create();
//     this.bottomPanel.create();
//     this.topPanel.create();

//     this.socket.init(this);
//   }

//   onMethod2(data) {
//     this.topPanel.setPlayerData(
//       data.player.Name,
//       data.player.Balance,
//       data.player.currency,
//     );

//     const runners = data.gameMarkets[0].Runners;
//     this.bottomPanel.updateMarketDetails(runners);

//     const stack = data.stack.map((v) => Number(v));
//     const min = stack[0];
//     const max = stack[stack.length - 1];
//     GameOptions.SELECTED_BET = 1000;
//     this.gameStatus.setMinMax(min, max);

//     console.log("Method 2 wired — player:", data.player.Name);
//   }

//   update() {}
// }


























































import GameConfig from "../config/GameConfig.js";
import Background from "../game-play/Background.js";
import TopPanel from "../game-play/TopPanel.js";
import MiddlePanel from "../game-play/MiddlePanel.js";
import GameStatus from "../game-play/GameStatus.js";
import BottomPanel from "../game-play/BottomPanel.js";
import SocketConnection from "../network/Socket.js";
import { GameOptions } from "../config/game-options.js";

export default class GameScene extends Phaser.Scene {
  constructor() {
    super(GameConfig.SCENES.GAME);
    this.background = null;
    this.topPanel = null;
    this.middlePanel = null;
    this.gameStatus = null;
    this.bottomPanel = null;
    this.socket = null;
  }

  preload() {
    this.background = new Background(this);
    this.topPanel = new TopPanel(this);
    this.middlePanel = new MiddlePanel(this);
    this.gameStatus = new GameStatus(this);
    this.bottomPanel = new BottomPanel(this);
    this.socket = new SocketConnection();
  }

  create() {
    this.background.create();
    this.middlePanel.create();
    this.gameStatus.create();
    this.bottomPanel.create();
    this.topPanel.create();

    this.socket.init(this);
  }

  onMethod2(data) {
    this.topPanel.setPlayerData(
      data.player.Name,
      data.player.Balance,
      data.player.currency,
    );

    const runners = data.gameMarkets[0].Runners;
    this.bottomPanel.updateMarketDetails(runners);

    const stack = data.stack.map((v) => Number(v));
    const min = stack[0];
    const max = stack[stack.length - 1];
    GameOptions.SELECTED_BET = 1000;
    this.gameStatus.setMinMax(min, max);

    console.log("Method 2 wired — player:", data.player.Name);
  }

  onMethod6(data) {
    const runners = data[0]?.Runners;
    if (!runners) return;
    this.bottomPanel.updateTotalBets(runners);
    console.log("Method 6 — total bets updated");
  }

  update() {}
}