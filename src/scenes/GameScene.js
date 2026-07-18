import Phaser from 'phaser';
import {
  GAME_WIDTH,
  GAME_HEIGHT,
  PLAYER_SPEED,
  JUMP_VELOCITY,
  OBSTACLE_SPEED,
  OBSTACLE_WIDTH,
  SPAWN_MIN_DELAY,
  SPAWN_MAX_DELAY,
  GROUND_HEIGHT,
  PLAYER_WIDTH,
  PLAYER_HEIGHT,
  SCREEN_MARGIN,
  COLORS,
} from '../config/gameConfig.js';
import { createPlayer, updatePlayerAnimation, setPlayerHit } from '../entities/createPlayer.js';
import { createObstacle, updateObstacleAnimation } from '../entities/createObstacle.js';

export default class GameScene extends Phaser.Scene {
  constructor() {
    super('GameScene');
  }

  create() {
    this.score = 0;
    this.isGameOver = false;

    this.add.rectangle(GAME_WIDTH / 2, GAME_HEIGHT / 2, GAME_WIDTH, GAME_HEIGHT, COLORS.background);

    const groundY = GAME_HEIGHT - GROUND_HEIGHT / 2;
    this.ground = this.add.rectangle(GAME_WIDTH / 2, groundY, GAME_WIDTH, GROUND_HEIGHT, COLORS.ground);
    this.physics.add.existing(this.ground, true);

    const playerFeetY = GAME_HEIGHT - GROUND_HEIGHT;
    this.player = createPlayer(this, SCREEN_MARGIN + PLAYER_WIDTH / 2, playerFeetY);

    this.physics.add.collider(this.player, this.ground);

    this.obstacles = this.physics.add.group({
      allowGravity: false,
      immovable: true,
    });

    this.cursors = this.input.keyboard.createCursorKeys();
    this.keyA = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.A);
    this.keyD = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.D);
    this.keySpace = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.SPACE);
    this.keyEsc = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.ESC);

    this.scoreText = this.add.text(16, 16, 'Score: 0', {
      fontSize: '24px',
      color: '#ffffff',
      fontFamily: 'Arial, sans-serif',
    });

    this.add.text(GAME_WIDTH - 16, 16, 'Esc: Menu', {
      fontSize: '16px',
      color: '#888888',
      fontFamily: 'Arial, sans-serif',
    }).setOrigin(1, 0);

    this.scheduleNextSpawn();

    this.scoreTimer = this.time.addEvent({
      delay: 1000,
      callback: () => {
        if (!this.isGameOver) {
          this.score += 1;
          this.scoreText.setText(`Score: ${this.score}`);
        }
      },
      loop: true,
    });

    this.physics.add.overlap(this.player, this.obstacles, this.handleHit, null, this);
  }

  update(_time, delta) {
    if (this.isGameOver) {
      return;
    }

    if (Phaser.Input.Keyboard.JustDown(this.keyEsc)) {
      this.scene.start('MenuScene');
      return;
    }

    const body = this.player.body;
    let velocityX = 0;

    if (this.cursors.left.isDown || this.keyA.isDown) {
      velocityX = -PLAYER_SPEED;
    } else if (this.cursors.right.isDown || this.keyD.isDown) {
      velocityX = PLAYER_SPEED;
    }

    body.setVelocityX(velocityX);

    const minX = SCREEN_MARGIN + PLAYER_WIDTH / 2;
    const maxX = GAME_WIDTH - SCREEN_MARGIN - PLAYER_WIDTH / 2;
    this.player.x = Phaser.Math.Clamp(this.player.x, minX, maxX);

    const jumpPressed =
      Phaser.Input.Keyboard.JustDown(this.cursors.up) ||
      Phaser.Input.Keyboard.JustDown(this.keySpace);

    if (jumpPressed && body.blocked.down) {
      body.setVelocityY(JUMP_VELOCITY);
    }

    updatePlayerAnimation(this.player, velocityX, body.blocked.down, delta);

    this.obstacles.getChildren().forEach((obstacle) => {
      updateObstacleAnimation(obstacle, delta);
      if (obstacle.x < -OBSTACLE_WIDTH) {
        obstacle.destroy();
      }
    });
  }

  scheduleNextSpawn() {
    const delay = Phaser.Math.Between(SPAWN_MIN_DELAY, SPAWN_MAX_DELAY);
    this.spawnTimer = this.time.delayedCall(delay, () => {
      if (!this.isGameOver) {
        this.spawnObstacle();
        this.scheduleNextSpawn();
      }
    });
  }

  spawnObstacle() {
    const x = GAME_WIDTH + OBSTACLE_WIDTH / 2;
    const y = GAME_HEIGHT - GROUND_HEIGHT;
    const obstacle = createObstacle(this, x, y);
    this.obstacles.add(obstacle);
    obstacle.body.setVelocityX(-OBSTACLE_SPEED);
    obstacle.body.setAllowGravity(false);
    obstacle.body.setImmovable(true);
  }

  handleHit() {
    if (this.isGameOver) {
      return;
    }

    this.isGameOver = true;
    this.physics.pause();
    setPlayerHit(this.player);

    this.time.delayedCall(300, () => {
      this.scene.start('GameOverScene', { score: this.score });
    });
  }
}
