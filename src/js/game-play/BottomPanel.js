// // import { GameOptions } from "../config/game-options";

// // export default class BottomPanel {
// //   constructor(scene) {
// //     this.scene = scene;
// //     this.andarList = [];
// //     this.baharList = [];
// //   }

// //   create() {
// //     this._createAndarArea();
// //     this._createBaharArea();
// //   }

// //   _createAndarArea() {
// //     this.scene.add
// //       .image(621, 1368, "ander_bahar_atlas", "Andar.png")
// //       .setOrigin(0.5);

// //     this._createCardGrid(1580, 1850, this.andarList, "Andar");
// //   }

// //   _createBaharArea() {
// //     this.scene.add
// //       .image(621, 2067, "ander_bahar_atlas", "Bahar.png")
// //       .setOrigin(0.5);

// //     this._createCardGrid(2260, 2535, this.baharList, "Bahar");
// //   }

// //   _createCardGrid(row1Y, row2Y, targetList, side) {
// //     const labels = [
// //       "A",
// //       "2",
// //       "3",
// //       "4",
// //       "5",
// //       "6",
// //       "7",
// //       "8",
// //       "9",
// //       "10",
// //       "J",
// //       "Q",
// //       "K",
// //     ];

// //     for (let i = 0; i <= 12; i++) {
// //       const isRow1 = i < 7;
// //       const x = isRow1 ? 110 + i * 170 : -995 + i * 170;
// //       const y = isRow1 ? row1Y : row2Y;

// //       const marketImg = this.scene.add
// //         .image(x, y, "ander_bahar_atlas", "card-box.png")
// //         .setOrigin(0.5)
// //         .setInteractive({ useHandCursor: true });

// //       const payoutText = this.scene.add
// //         .text(x, y - 100, "...", {
// //           fontFamily: "Roboto-Bold",
// //           fontSize: "30px",
// //           fill: "#ffffff",
// //           fontStyle: "bold",
// //           align: "center",
// //         })
// //         .setOrigin(0.5);

// //       const marketText = this.scene.add
// //         .text(x, y, labels[i], {
// //           fontFamily: "Americana Extra Bold",
// //           fontSize: "45px",
// //           fill: "#edd064",
// //           fontStyle: "bold",
// //           align: "center",
// //         })
// //         .setOrigin(0.5);

// //       const betText = this.scene.add
// //         .text(x, y + 100, "0", {
// //           fontFamily: "Roboto-Bold",
// //           fontSize: "28px",
// //           fill: "#C2CF70",
// //           fontStyle: "bold",
// //           align: "center",
// //         })
// //         .setOrigin(1, 0.5);

// //       const oppText = this.scene.add
// //         .text(x, y + 100, "/0", {
// //           fontFamily: "Roboto-Bold",
// //           fontSize: "28px",
// //           fill: "#C2CF70",
// //           fontStyle: "bold",
// //           align: "center",
// //         })
// //         .setOrigin(0, 0.5);

// //       marketImg.on("pointerup", () => {
// //         console.log(`${side} clicked:`, marketImg.mDetails.betAmount);
// //         marketImg.mDetails.betAmount += GameOptions.SELECTED_BET;
// //         betText.setText(marketImg.mDetails.betAmount);
// //         oppText.setText("/" + marketImg.mDetails.betAmount);
// //       });

// //       targetList.push({
// //         market: marketImg,
// //         name: marketText,
// //         payout: payoutText,
// //         bet: betText,
// //         opponent: oppText,
// //       });
// //     }
// //   }

// //   updateMarketDetails(runners) {
// //     runners.forEach((runner) => {
// //       const scode = runner.scode;
// //       const prefix = scode.split("_")[0];
// //       const slotIndex = parseInt(scode.split("_")[1]) - 1;
// //       const mDetails = runner;
// //       mDetails["betAmount"] = 0; // Initialize bet amount
// //       mDetails["playerId"] = null; // Initialize player ID
// //       if (prefix === "aplayer") {
// //         this.andarList[slotIndex].market.mDetails = mDetails;
// //         this.andarList[slotIndex].payout.setText(runner.Payout);
// //       } else if (prefix === "bplayer") {
// //         this.baharList[slotIndex].market.mDetails = mDetails;
// //         this.baharList[slotIndex].payout.setText(runner.Payout);
// //       }
// //     });
// //   }
// // }
























// import { GameOptions } from "../config/game-options";

// export default class BottomPanel {
//   constructor(scene) {
//     this.scene = scene;
//     this.andarList = [];
//     this.baharList = [];
//   }

//   create() {
//     this._createAndarArea();
//     this._createBaharArea();
//   }

//   _createAndarArea() {
//     this.scene.add
//       .image(621, 1368, "ander_bahar_atlas", "Andar.png")
//       .setOrigin(0.5);

//     this._createCardGrid(1580, 1850, this.andarList, "Andar");
//   }

//   _createBaharArea() {
//     this.scene.add
//       .image(621, 2067, "ander_bahar_atlas", "Bahar.png")
//       .setOrigin(0.5);

//     this._createCardGrid(2260, 2535, this.baharList, "Bahar");
//   }

//   _createCardGrid(row1Y, row2Y, targetList, side) {
//     const labels = [
//       "A",
//       "2",
//       "3",
//       "4",
//       "5",
//       "6",
//       "7",
//       "8",
//       "9",
//       "10",
//       "J",
//       "Q",
//       "K",
//     ];

//     for (let i = 0; i <= 12; i++) {
//       const isRow1 = i < 7;
//       const x = isRow1 ? 110 + i * 170 : -995 + i * 170;
//       const y = isRow1 ? row1Y : row2Y;

//       const marketImg = this.scene.add
//         .image(x, y, "ander_bahar_atlas", "card-box.png")
//         .setOrigin(0.5)
//         .setInteractive({ useHandCursor: true });

//       const payoutText = this.scene.add
//         .text(x, y - 100, "...", {
//           fontFamily: "Roboto-Bold",
//           fontSize: "30px",
//           fill: "#ffffff",
//           fontStyle: "bold",
//           align: "center",
//         })
//         .setOrigin(0.5);

//       const marketText = this.scene.add
//         .text(x, y, labels[i], {
//           fontFamily: "Americana Extra Bold",
//           fontSize: "45px",
//           fill: "#edd064",
//           fontStyle: "bold",
//           align: "center",
//         })
//         .setOrigin(0.5);

//       const betText = this.scene.add
//         .text(x, y + 100, "0", {
//           fontFamily: "Roboto-Bold",
//           fontSize: "28px",
//           fill: "#C2CF70",
//           fontStyle: "bold",
//           align: "center",
//         })
//         .setOrigin(1, 0.5);

//       const oppText = this.scene.add
//         .text(x, y + 100, "/0", {
//           fontFamily: "Roboto-Bold",
//           fontSize: "28px",
//           fill: "#C2CF70",
//           fontStyle: "bold",
//           align: "center",
//         })
//         .setOrigin(0, 0.5);

//       marketImg.on("pointerup", () => {
//         console.log(`${side} clicked:`, marketImg.mDetails.betAmount);
//         marketImg.mDetails.betAmount += GameOptions.SELECTED_BET;
//         betText.setText(marketImg.mDetails.betAmount);
//         oppText.setText("/" + marketImg.mDetails.betAmount);
//       });

//       targetList.push({
//         market: marketImg,
//         name: marketText,
//         payout: payoutText,
//         bet: betText,
//         opponent: oppText,
//       });
//     }
//   }

//   // Called on every Method 6 push — updates the right-side total-bets counter
//   updateTotalBets(runners) {
//     runners.forEach((runner) => {
//       const scode = runner.scode;
//       const prefix = scode.split("_")[0];
//       const slotIndex = parseInt(scode.split("_")[1]) - 1;

//       let slot = null;
//       if (prefix === "aplayer") {
//         slot = this.andarList[slotIndex];
//       } else if (prefix === "bplayer") {
//         slot = this.baharList[slotIndex];
//       }

//       if (slot) {
//         slot.opponent.setText("/" + runner.TotalBets);
//       }
//     });
//   }

//   updateMarketDetails(runners) {
//     runners.forEach((runner) => {
//       const scode = runner.scode;
//       const prefix = scode.split("_")[0];
//       const slotIndex = parseInt(scode.split("_")[1]) - 1;
//       const mDetails = runner;
//       mDetails["betAmount"] = 0; // Initialize bet amount
//       mDetails["playerId"] = null; // Initialize player ID
//       if (prefix === "aplayer") {
//         this.andarList[slotIndex].market.mDetails = mDetails;
//         this.andarList[slotIndex].payout.setText(runner.Payout);
//       } else if (prefix === "bplayer") {
//         this.baharList[slotIndex].market.mDetails = mDetails;
//         this.baharList[slotIndex].payout.setText(runner.Payout);
//       }
//     });
//   }
// }






















import { GameOptions } from "../config/game-options";
import { convertToK } from "../math/helper.js";

export default class BottomPanel {
  constructor(scene) {
    this.scene = scene;
    this.andarList = [];
    this.baharList = [];
  }

  create() {
    this._createAndarArea();
    this._createBaharArea();
  }

  _createAndarArea() {
    this.scene.add
      .image(621, 1368, "ander_bahar_atlas", "Andar.png")
      .setOrigin(0.5);

    this._createCardGrid(1580, 1850, this.andarList, "Andar");
  }

  _createBaharArea() {
    this.scene.add
      .image(621, 2067, "ander_bahar_atlas", "Bahar.png")
      .setOrigin(0.5);

    this._createCardGrid(2260, 2535, this.baharList, "Bahar");
  }

  _createCardGrid(row1Y, row2Y, targetList, side) {
    const labels = [
      "A",
      "2",
      "3",
      "4",
      "5",
      "6",
      "7",
      "8",
      "9",
      "10",
      "J",
      "Q",
      "K",
    ];

    for (let i = 0; i <= 12; i++) {
      const isRow1 = i < 7;
      const x = isRow1 ? 110 + i * 170 : -995 + i * 170;
      const y = isRow1 ? row1Y : row2Y;

      const marketImg = this.scene.add
        .image(x, y, "ander_bahar_atlas", "card-box.png")
        .setOrigin(0.5)
        .setInteractive({ useHandCursor: true });

      const payoutText = this.scene.add
        .text(x, y - 100, "...", {
          fontFamily: "Roboto-Bold",
          fontSize: "30px",
          fill: "#ffffff",
          fontStyle: "bold",
          align: "center",
        })
        .setOrigin(0.5);

      const marketText = this.scene.add
        .text(x, y, labels[i], {
          fontFamily: "Americana Extra Bold",
          fontSize: "45px",
          fill: "#edd064",
          fontStyle: "bold",
          align: "center",
        })
        .setOrigin(0.5);

      const betText = this.scene.add
        .text(x, y + 100, "0", {
          fontFamily: "Roboto-Bold",
          fontSize: "28px",
          fill: "#C2CF70",
          fontStyle: "bold",
          align: "center",
        })
        .setOrigin(1, 0.5);

      const oppText = this.scene.add
        .text(x, y + 100, "/0", {
          fontFamily: "Roboto-Bold",
          fontSize: "28px",
          fill: "#C2CF70",
          fontStyle: "bold",
          align: "center",
        })
        .setOrigin(0, 0.5);

      marketImg.on("pointerup", () => {
        console.log(`${side} clicked:`, marketImg.mDetails.betAmount);
        marketImg.mDetails.betAmount += GameOptions.SELECTED_BET;
        betText.setText(convertToK(marketImg.mDetails.betAmount));
        oppText.setText("/" + convertToK(marketImg.mDetails.betAmount));
      });

      targetList.push({
        market: marketImg,
        name: marketText,
        payout: payoutText,
        bet: betText,
        opponent: oppText,
      });
    }
  }

  // Called on every Method 6 push — updates the right-side total-bets counter
  updateTotalBets(runners) {
    runners.forEach((runner) => {
      const scode = runner.scode;
      const prefix = scode.split("_")[0];
      const slotIndex = parseInt(scode.split("_")[1]) - 1;

      let slot = null;
      if (prefix === "aplayer") {
        slot = this.andarList[slotIndex];
      } else if (prefix === "bplayer") {
        slot = this.baharList[slotIndex];
      }

      if (slot) {
        slot.opponent.setText("/" + convertToK(runner.TotalBets));
      }
    });
  }

  updateMarketDetails(runners) {
    runners.forEach((runner) => {
      const scode = runner.scode;
      const prefix = scode.split("_")[0];
      const slotIndex = parseInt(scode.split("_")[1]) - 1;
      const mDetails = runner;
      mDetails["betAmount"] = 0; // Initialize bet amount
      mDetails["playerId"] = null; // Initialize player ID
      if (prefix === "aplayer") {
        this.andarList[slotIndex].market.mDetails = mDetails;
        this.andarList[slotIndex].payout.setText(convertToK(runner.Payout));
      } else if (prefix === "bplayer") {
        this.baharList[slotIndex].market.mDetails = mDetails;
        this.baharList[slotIndex].payout.setText(convertToK(runner.Payout));
      }
    });
  }
}