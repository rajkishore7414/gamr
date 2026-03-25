export default class MiddlePanel {
  constructor(scene) {
    this.scene = scene;
  }

  create() {
    
    this.scene.add
      .image(621, 1031, "ander_bahar_atlas", "Table.png")
      .setOrigin(0.5);

    this.dealerspine = this.scene.add.spine(621, 1370, "dealerLady", "Card_Suffle", false);
    this.dealerspine.on("complete", (event) => {
        this.dealerspine.play("Andar", false);
    });
  }
}