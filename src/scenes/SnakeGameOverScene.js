import Phaser from 'phaser';
import { GAME_WIDTH, GAME_HEIGHT } from '../config/gameConfig.js';

const FONT = 'Arial, sans-serif';

export default class SnakeGameOverScene extends Phaser.Scene {
  constructor() {
    super('SnakeGameOverScene');
  }

  init(data) {
    this.finalScore = data.score ?? 0;
  }

  create() {
    this.add.rectangle(GAME_WIDTH / 2, GAME_HEIGHT / 2, GAME_WIDTH, GAME_HEIGHT, 0x1a1a2e);

    this.add.text(GAME_WIDTH / 2, GAME_HEIGHT / 2 - 90, 'Game Over', {
      fontSize: '48px',
      color: '#e53935',
      fontFamily: FONT,
    }).setOrigin(0.5);

    this.add.text(GAME_WIDTH / 2, GAME_HEIGHT / 2 - 20, `Score: ${this.finalScore}`, {
      fontSize: '32px',
      color: '#ffffff',
      fontFamily: FONT,
    }).setOrigin(0.5);

    this.createButton(GAME_WIDTH / 2, GAME_HEIGHT / 2 + 50, 'Play Again', () => {
      this.scene.start('SnakeScene');
    });

    this.createButton(GAME_WIDTH / 2, GAME_HEIGHT / 2 + 110, 'Main Menu', () => {
      this.scene.start('MenuScene');
    });

    this.add.text(GAME_WIDTH / 2, GAME_HEIGHT / 2 + 170, 'Press R to replay, M for menu', {
      fontSize: '16px',
      color: '#888888',
      fontFamily: FONT,
    }).setOrigin(0.5);

    this.input.keyboard.on('keydown-R', () => this.scene.start('SnakeScene'));
    this.input.keyboard.on('keydown-M', () => this.scene.start('MenuScene'));
  }

  createButton(x, y, label, onClick) {
    const button = this.add
      .text(x, y, label, {
        fontSize: '26px',
        color: '#4fc3f7',
        fontFamily: FONT,
        backgroundColor: '#2a2a4a',
        padding: { x: 20, y: 10 },
      })
      .setOrigin(0.5)
      .setInteractive({ useHandCursor: true });

    button.on('pointerover', () => button.setColor('#81d4fa'));
    button.on('pointerout', () => button.setColor('#4fc3f7'));
    button.on('pointerdown', onClick);
  }
}
