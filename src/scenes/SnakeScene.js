import Phaser from 'phaser';
import { GAME_WIDTH } from '../config/gameConfig.js';
import {
  SNAKE_TILE_SIZE,
  SNAKE_GRID_COLS,
  SNAKE_GRID_ROWS,
  SNAKE_HUD_HEIGHT,
  SNAKE_MOVE_INTERVAL,
  SNAKE_COLORS,
} from '../config/snakeConfig.js';

const FONT = 'Arial, sans-serif';
const DIRECTIONS = {
  UP: { x: 0, y: -1 },
  DOWN: { x: 0, y: 1 },
  LEFT: { x: -1, y: 0 },
  RIGHT: { x: 1, y: 0 },
};

export default class SnakeScene extends Phaser.Scene {
  constructor() {
    super('SnakeScene');
  }

  create() {
    this.score = 0;
    this.isGameOver = false;
    this.moveTimer = 0;
    this.direction = DIRECTIONS.RIGHT;
    this.nextDirection = DIRECTIONS.RIGHT;

    this.drawBackground();
    this.createHud();

    const startX = Math.floor(SNAKE_GRID_COLS / 2);
    const startY = Math.floor(SNAKE_GRID_ROWS / 2);
    this.snake = [
      { x: startX, y: startY },
      { x: startX - 1, y: startY },
      { x: startX - 2, y: startY },
    ];

    this.segmentSprites = [];
    this.foodSprite = null;

    this.spawnFood();
    this.renderSnake();
    this.renderFood();

    this.cursors = this.input.keyboard.createCursorKeys();
    this.keyW = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.W);
    this.keyA = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.A);
    this.keyS = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.S);
    this.keyD = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.D);
    this.keyEsc = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.ESC);
  }

  drawBackground() {
    this.add.rectangle(
      GAME_WIDTH / 2,
      SNAKE_HUD_HEIGHT + (SNAKE_GRID_ROWS * SNAKE_TILE_SIZE) / 2,
      SNAKE_GRID_COLS * SNAKE_TILE_SIZE,
      SNAKE_GRID_ROWS * SNAKE_TILE_SIZE,
      SNAKE_COLORS.grid,
    );

    const border = this.add.graphics();
    border.lineStyle(2, SNAKE_COLORS.border, 1);
    border.strokeRect(
      0,
      SNAKE_HUD_HEIGHT,
      SNAKE_GRID_COLS * SNAKE_TILE_SIZE,
      SNAKE_GRID_ROWS * SNAKE_TILE_SIZE,
    );
  }

  createHud() {
    this.add.rectangle(GAME_WIDTH / 2, SNAKE_HUD_HEIGHT / 2, GAME_WIDTH, SNAKE_HUD_HEIGHT, SNAKE_COLORS.background);

    this.scoreText = this.add.text(16, 14, 'Score: 0', {
      fontSize: '22px',
      color: '#ffffff',
      fontFamily: FONT,
    });

    this.add.text(GAME_WIDTH - 16, 14, 'Esc: Menu', {
      fontSize: '16px',
      color: '#888888',
      fontFamily: FONT,
    }).setOrigin(1, 0);
  }

  update(_time, delta) {
    if (this.isGameOver) {
      return;
    }

    if (Phaser.Input.Keyboard.JustDown(this.keyEsc)) {
      this.scene.start('MenuScene');
      return;
    }

    this.handleInput();

    this.moveTimer += delta;
    if (this.moveTimer >= SNAKE_MOVE_INTERVAL) {
      this.moveTimer = 0;
      this.tick();
    }
  }

  handleInput() {
    if (this.cursors.up.isDown || this.keyW.isDown) {
      this.setDirection(DIRECTIONS.UP);
    } else if (this.cursors.down.isDown || this.keyS.isDown) {
      this.setDirection(DIRECTIONS.DOWN);
    } else if (this.cursors.left.isDown || this.keyA.isDown) {
      this.setDirection(DIRECTIONS.LEFT);
    } else if (this.cursors.right.isDown || this.keyD.isDown) {
      this.setDirection(DIRECTIONS.RIGHT);
    }
  }

  setDirection(direction) {
    const isOpposite =
      direction.x + this.direction.x === 0 && direction.y + this.direction.y === 0;
    if (!isOpposite) {
      this.nextDirection = direction;
    }
  }

  tick() {
    this.direction = this.nextDirection;

    const head = this.snake[0];
    const newHead = {
      x: head.x + this.direction.x,
      y: head.y + this.direction.y,
    };

    if (this.isOutOfBounds(newHead) || this.hitsBody(newHead)) {
      this.endGame();
      return;
    }

    const ateFood = newHead.x === this.food.x && newHead.y === this.food.y;

    this.snake.unshift(newHead);

    if (ateFood) {
      this.score += 1;
      this.scoreText.setText(`Score: ${this.score}`);
      this.spawnFood();
    } else {
      this.snake.pop();
    }

    this.renderSnake();
    this.renderFood();
  }

  isOutOfBounds(cell) {
    return cell.x < 0 || cell.x >= SNAKE_GRID_COLS || cell.y < 0 || cell.y >= SNAKE_GRID_ROWS;
  }

  isOnSnake(cell) {
    return this.snake.some((segment) => segment.x === cell.x && segment.y === cell.y);
  }

  hitsBody(cell) {
    const willGrow = cell.x === this.food.x && cell.y === this.food.y;
    const body = willGrow ? this.snake : this.snake.slice(0, -1);
    return body.some((segment) => segment.x === cell.x && segment.y === cell.y);
  }

  spawnFood() {
    let cell;
    do {
      cell = {
        x: Phaser.Math.Between(0, SNAKE_GRID_COLS - 1),
        y: Phaser.Math.Between(0, SNAKE_GRID_ROWS - 1),
      };
    } while (this.isOnSnake(cell));

    this.food = cell;
  }

  gridToWorld(x, y) {
    return {
      x: x * SNAKE_TILE_SIZE + SNAKE_TILE_SIZE / 2,
      y: SNAKE_HUD_HEIGHT + y * SNAKE_TILE_SIZE + SNAKE_TILE_SIZE / 2,
    };
  }

  renderSnake() {
    this.segmentSprites.forEach((sprite) => sprite.destroy());
    this.segmentSprites = [];

    this.snake.forEach((segment, index) => {
      const { x, y } = this.gridToWorld(segment.x, segment.y);
      const isHead = index === 0;
      const size = SNAKE_TILE_SIZE - 2;
      const sprite = this.add.rectangle(
        x,
        y,
        size,
        size,
        isHead ? SNAKE_COLORS.head : SNAKE_COLORS.body,
      );
      this.segmentSprites.push(sprite);

      if (isHead) {
        this.drawEyes(sprite, segment);
      }
    });
  }

  drawEyes(headSprite, segment) {
    const prev = this.snake[1];
    let eyeOffsetX = 0;
    let eyeOffsetY = 0;

    if (prev) {
      const dx = segment.x - prev.x;
      const dy = segment.y - prev.y;
      eyeOffsetX = dx * 4;
      eyeOffsetY = dy * 4;
    }

    const leftEye = this.add.circle(headSprite.x - 3 + eyeOffsetX, headSprite.y - 3 + eyeOffsetY, 2, 0xffffff);
    const rightEye = this.add.circle(headSprite.x + 3 + eyeOffsetX, headSprite.y - 3 + eyeOffsetY, 2, 0xffffff);
    const leftPupil = this.add.circle(leftEye.x, leftEye.y, 1, 0x111111);
    const rightPupil = this.add.circle(rightEye.x, rightEye.y, 1, 0x111111);
    this.segmentSprites.push(leftEye, rightEye, leftPupil, rightPupil);
  }

  renderFood() {
    if (this.foodSprite) {
      this.foodSprite.destroy();
    }

    const { x, y } = this.gridToWorld(this.food.x, this.food.y);
    this.foodSprite = this.add.circle(x, y, SNAKE_TILE_SIZE / 2 - 3, SNAKE_COLORS.food);
  }

  endGame() {
    this.isGameOver = true;
    this.time.delayedCall(300, () => {
      this.scene.start('SnakeGameOverScene', { score: this.score });
    });
  }
}
