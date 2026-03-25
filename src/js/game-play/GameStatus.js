
export default class GameStatus {
  constructor(scene) {
    this.scene = scene;

    // Texts we need to update later
    this.timerText = null;
    this.minValue = null;
    this.maxValue = null;
    this.totalPlayerText = null;
    this.coinText = null;
  }

  create() {

    this.container = this.scene.add.container(0, 0);

    this._createPlayerCount();
    this._createCoinArea();
    this._createTimerArea();
    this._createMinMaxTable();
    this._createMenuButton();
  }


  _createPlayerCount() {
    const bg = this.scene.add
      .image(160, 1210, "ander_bahar_atlas", "player.png")
      .setOrigin(0.5);

    this.totalPlayerText = this.scene.add
      .text(200, 1190, "0", {
        fontFamily: "Roboto-Bold",
        fontSize: "40px",
        fill: "#FDED73",
        fontStyle: "bold",
      })
      .setOrigin(0.5);

    const playersLabel = this.scene.add
      .text(210, 1230, "Players", {
        fontFamily: "Roboto-Medium",
        fontSize: "30px",
        fill: "#FDED73",
      })
      .setOrigin(0.5);

    this.container.add([bg, this.totalPlayerText, playersLabel]);
  }


  _createCoinArea() {
    const coinGlow = this.scene.add
      .image(370, 1220, "ander_bahar_atlas", "coin_round.png")
      .setOrigin(0.5);

    this.coin = this.scene.add
      .image(370, 1220, "ander_bahar_atlas", "B_C1.png")
      .setOrigin(0.5)
      .setInteractive({ useHandCursor: true });

    this.coinText = this.scene.add
      .text(370, 1220, "", {
        fontFamily: "Montserrat-Bold",
        fontSize: "24px",
        fill: "#1EBFAF",
        fontStyle: "bold",
      })
      .setOrigin(0.5);

    this.coin.on("pointerup", () => {
      console.log("Coin tapped — open coin popup");
    });

    this.container.add([coinGlow, this.coin, this.coinText]);
  }


  _createTimerArea() {
    const timerBg = this.scene.add
      .image(621, 1230, "ander_bahar_atlas", "bet-place.png")
      .setOrigin(0.5);

    this.placeBetText = this.scene.add
      .text(621, 1190, "Place Your Bet", {
        fontFamily: "Roboto-Bold",
        fontSize: "35px",
        fill: "#FEFEFF",
        fontStyle: "bold",
      })
      .setOrigin(0.5);

    const timerShadow = this.scene.add
      .image(621, 1240, "ander_bahar_atlas", "timer_black_bg.png")
      .setOrigin(0.5);

    this.timerText = this.scene.add
      .text(621, 1240, "0", {
        fontFamily: "Roboto-Bold",
        fontSize: "35px",
        fill: "#FFF728",
        fontStyle: "bold",
      })
      .setOrigin(0.5);

    this.container.add([timerBg, this.placeBetText, timerShadow, this.timerText]);
  }


  _createMinMaxTable() {
    const bg = this.scene.add
      .image(980, 1215, "ander_bahar_atlas", "min-and-max-box.png")
      .setOrigin(0.5);

    const style = {
      fontFamily: "Roboto-Bold",
      fontSize: "35px",
      fill: "#FEEF72",
      fontStyle: "bold",
    };

    const minLabel = this.scene.add.text(880, 1215, "Min", style);
    const maxLabel = this.scene.add.text(1000, 1215, "Max", style);

    this.minValue = this.scene.add.text(880, 1170, "--", style);
    this.maxValue = this.scene.add.text(1000, 1170, "--", style);

    this.container.add([bg, minLabel, maxLabel, this.minValue, this.maxValue]);
  }


  _createMenuButton() {
    this.menuButton = this.scene.add
      .image(1165, 1215, "ander_bahar_atlas", "menu.png")
      .setOrigin(0.5)
      .setInteractive({ useHandCursor: true });

    this.menuButton.on("pointerup", () => {
      console.log("Menu tapped — open menu popup");
    });

    this.container.add(this.menuButton);
  }


  setMinMax(min, max) {
    this.minValue.setText(min);
    this.maxValue.setText(max);
  }

  setTimer(value) {
    this.timerText.setText(value);
  }

  setPlayerCount(count) {
    this.totalPlayerText.setText(count);
  }
}