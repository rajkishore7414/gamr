export default class Background {
  constructor(scene) {
    this.scene = scene;
  }

  create() {
    
    this.scene.add
      .image(621, 515, "ander_bahar_atlas", "uper bg.png")
      .setOrigin(0.5);

    
    this.scene.add
      .image(621, 1907, "ander_bahar_atlas", "bg-box1.png")
      .setOrigin(0.5);
  }
}
