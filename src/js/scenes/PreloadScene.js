import GameConfig from "../config/GameConfig.js";

export default class PreloadScene extends Phaser.Scene {
  constructor() {
    super(GameConfig.SCENES.PRELOAD);
  }

  preload() {
    const cx = GameConfig.WIDTH / 2;
    const cy = GameConfig.HEIGHT / 2;

    this.load.image("loaderBg", "assets/images/loading/loader.jpg");

    this.load.once("filecomplete-image-loaderBg", () => {
      this.add
        .image(cx, cy, "loaderBg")
        .setOrigin(0.5)
        .setDisplaySize(GameConfig.WIDTH, GameConfig.HEIGHT);
    });

    this.load.font("Roboto-Bold", "assets/fonts/roboto/Roboto-Bold.ttf");
    this.load.font("Roboto-Medium", "assets/fonts/roboto/Roboto-Medium.ttf");
    this.load.font("RobotoCondensed-Regular", "assets/fonts/roboto/RobotoCondensed-Regular.ttf");
    this.load.font("Montserrat-Bold", "assets/fonts/fonts/Montserrat-Bold.otf");
    this.load.font("Americana Extra Bold", "assets/fonts/Americana Extra Bold/Americana Extra Bold.otf");
    this.load.font("TiroDevanagari", "assets/fonts/font_family/TiroDevanagariHindi-Regular.ttf");
    this.load.font("Noto Sans Thai", "assets/fonts/font_family/Noto Sans Thai/NotoSansThai-Regular.ttf");
    this.load.font("Noto Sans Arabic", "assets/fonts/font_family/Noto Sans Arabic/NotoSansArabic-Regular.ttf");

    this.load.multiatlas(
      "ander_bahar_atlas",
      "assets/images/_Vir_Andar_Bahr_1.0_Sprite_Sheet/Vir_Andar_Bahr_1.0_Sprite_Sheet.json"
    );
    this.load.multiatlas("cards", "assets/images/cards/Card_Sprite.json");

    this.load.multiatlas("topPlayer", "assets/images/home/Avtar/Avtar.json");

    this.load.image("homeBtn", "assets/images/home/home_icon.png");

    if (window.SpinePlugin) {
      this.load.spine(
        "dealerLady",
        "assets/images/spine/Andar_Bahr_1.0/Andar_Bahr_1.0.json",
        "assets/images/spine/Andar_Bahr_1.0/Andar_Bahr_1.0.atlas"
      );
    }
  }

  create() {
    document.getElementById("loading_img").style.display = "none";
    this.scene.start(GameConfig.SCENES.GAME);
  }
}