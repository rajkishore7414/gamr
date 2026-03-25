export default class TopPanel {
  constructor(scene) {
    this.scene = scene;
    this.container = null;
    this.viewSwitchCounter = 0;

    this.playerNameText    = null;
    this.currentAmountText = null;
    this.currencyText      = null;
    this.roundIdTextValue  = null;
    this.userWinAmountText = null;
  }

  create() {
    this.container = this.scene.add.container(621, 2680 / 6);

    this._createBackgrounds();
    this._createPlayerInfo();
    this._createChangeViewButton();
    this._createGameName();
    this._createHomeButton();
    this._createHistoryPanel();
  }

  _createBackgrounds() {
    const headerBg = this.scene.add
      .image(0, -320, "ander_bahar_atlas", "uper-trans-part.png")
      .setOrigin(0.5);

    const headerBottomBg = this.scene.add
      .image(0, -170, "ander_bahar_atlas", "header_down_bg.png")
      .setOrigin(0.5);

    this.container.add(headerBg);
    this.container.add(headerBottomBg);
  }

  _createPlayerInfo() {
    this.playerNameText = this.scene.add
      .text(-504, -350, "Player...", {
        fontFamily: "Roboto-Bold",
        fontSize: "40px",
        fill: "#ffffff",
        fontStyle: "bold",
      })
      .setOrigin(0.5);

    this.userWinAmountText = this.scene.add
      .text(-340, -350, "", {
        fontFamily: "Montserrat-Bold",
        fontSize: "45px",
        fill: "#BEEC6E",
        fontStyle: "bold",
      })
      .setOrigin(0.5)
      .setVisible(false);

    this.currencyText = this.scene.add
      .text(-540, -292, "INR", {
        fontFamily: "Roboto-Bold",
        fontSize: "40px",
        fill: "#ddf542",
        fontStyle: "bold",
      })
      .setOrigin(0.5);

    this.currentAmountText = this.scene.add
      .text(-490, -292, "0.00", {
        fontFamily: "Roboto-Bold",
        fontSize: "40px",
        fill: "#ddf542",
        fontStyle: "bold",
        align: "left",
      })
      .setOrigin(0, 0.5);

    const roundIdLabel = this.scene.add
      .text(-500, -240, "Round ID", {
        fontFamily: "Roboto-Bold",
        fontSize: "35px",
        fill: "#ffffff",
        fontStyle: "bold",
      })
      .setOrigin(0.5);

    this.roundIdTextValue = this.scene.add
      .text(-350, -240, "-------", {
        fontFamily: "Roboto-Bold",
        fontSize: "35px",
        fill: "#ddf542",
        fontStyle: "bold",
      })
      .setOrigin(0.5);

    this.container.add(this.playerNameText);
    this.container.add(this.userWinAmountText);
    this.container.add(this.currencyText);
    this.container.add(this.currentAmountText);
    this.container.add(roundIdLabel);
    this.container.add(this.roundIdTextValue);
  }

  _createChangeViewButton() {
    const changeViewBtn = this.scene.add
      .image(0, -270, "ander_bahar_atlas", "chage_view_bttn.png")
      .setOrigin(0.5)
      .setInteractive({ useHandCursor: true });

    changeViewBtn.on("pointerdown", () => changeViewBtn.setScale(0.95));
    changeViewBtn.on("pointerup", () => {
      changeViewBtn.setScale(1);
      this.viewSwitchCounter += 1;
      console.log("Change view:", this.viewSwitchCounter);
    });

    this.container.add(changeViewBtn);
  }

  _createGameName() {
    const gameName = this.scene.add
      .text(460, -260, "Andar Bahar1", {
        fontFamily: "Roboto-Bold",
        fontSize: "40px",
        fill: "#ffffff",
        fontStyle: "bold",
      })
      .setOrigin(0.5);

    this.container.add(gameName);
  }

  _createHomeButton() {
    const homeBtn = this.scene.add
      .image(529, -356, "homeBtn")
      .setOrigin(0.5)
      .setInteractive({ useHandCursor: true });

    this.container.add(homeBtn);
  }

  _createHistoryPanel() {
    for (let i = 0; i < 10; i++) {
      const x = Math.floor(1242 / 17.74) + i * Math.floor(1242 / 10.143);
      this.scene.add
        .image(x, Math.floor(2680 / 10.3), "ander_bahar_atlas", "R.png")
        .setOrigin(0.5);
    }
  }

  setPlayerData(name, balance, currency) {
    this.playerNameText.setText(name.substring(0, 5) + "...");
    this.currentAmountText.setText(balance);
    this.currencyText.setText(currency);
  }

  setRoundId(roundId) {
    this.roundIdTextValue.setText(roundId);
  }
}