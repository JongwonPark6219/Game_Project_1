import Phaser from 'phaser';
import { GAME_WIDTH, GAME_HEIGHT, COLORS } from '../config/gameConfig.js';
import { GAMES } from '../config/games.js';

const FONT = 'Arial, sans-serif';

export default class MenuScene extends Phaser.Scene {
  constructor() {
    super('MenuScene');
  }

  create() {
    this.add.rectangle(GAME_WIDTH / 2, GAME_HEIGHT / 2, GAME_WIDTH, GAME_HEIGHT, COLORS.background);

    this.add.text(GAME_WIDTH / 2, 70, 'Game Hub', {
      fontSize: '52px',
      color: '#ffffff',
      fontFamily: FONT,
      fontStyle: 'bold',
    }).setOrigin(0.5);

    this.add.text(GAME_WIDTH / 2, 120, 'Choose a game to play', {
      fontSize: '22px',
      color: '#aaaaaa',
      fontFamily: FONT,
    }).setOrigin(0.5);

    const startY = 190;
    const itemHeight = 90;

    GAMES.forEach((game, index) => {
      this.createGameEntry(game, startY + index * itemHeight);
    });
  }

  createGameEntry(game, y) {
    const cardWidth = 520;
    const cardHeight = 72;
    const x = GAME_WIDTH / 2;

    const card = this.add
      .rectangle(x, y, cardWidth, cardHeight, 0x2a2a4a)
      .setStrokeStyle(2, 0x4fc3f7)
      .setInteractive({ useHandCursor: true });

    const title = this.add.text(x - cardWidth / 2 + 24, y - 14, game.title, {
      fontSize: '26px',
      color: '#4fc3f7',
      fontFamily: FONT,
      fontStyle: 'bold',
    }).setOrigin(0, 0.5);

    const description = this.add.text(x - cardWidth / 2 + 24, y + 16, game.description, {
      fontSize: '15px',
      color: '#cccccc',
      fontFamily: FONT,
      wordWrap: { width: cardWidth - 48 },
    }).setOrigin(0, 0.5);

    const playLabel = this.add.text(x + cardWidth / 2 - 24, y, 'Play', {
      fontSize: '20px',
      color: '#ffffff',
      fontFamily: FONT,
    }).setOrigin(1, 0.5);

    const highlight = () => {
      card.setFillStyle(0x3a3a6a);
      title.setColor('#81d4fa');
      playLabel.setColor('#81d4fa');
    };

    const reset = () => {
      card.setFillStyle(0x2a2a4a);
      title.setColor('#4fc3f7');
      playLabel.setColor('#ffffff');
    };

    card.on('pointerover', highlight);
    card.on('pointerout', reset);
    card.on('pointerdown', () => this.startGame(game.sceneKey));
  }

  startGame(sceneKey) {
    this.scene.start(sceneKey);
  }
}
