import Phaser from 'phaser';
import { OBSTACLE_WIDTH, OBSTACLE_HEIGHT } from '../config/gameConfig.js';

const BODY = 0x7cb342;
const BELLY = 0xaed581;
const EAR = 0x558b2f;
const EYE_WHITE = 0xffffff;
const EYE_RED = 0xd32f2f;
const TOOTH = 0xf5f5f5;

export function createObstacle(scene, x, y) {
  const container = scene.add.container(x, y);

  const leftLeg = scene.add.rectangle(-8, 0, 10, 14, 0x33691e);
  leftLeg.setOrigin(0.5, 0);
  const rightLeg = scene.add.rectangle(8, 0, 10, 14, 0x33691e);
  rightLeg.setOrigin(0.5, 0);
  const leftFoot = scene.add.ellipse(-8, 12, 14, 7, 0x1b5e20);
  const rightFoot = scene.add.ellipse(8, 12, 14, 7, 0x1b5e20);

  const body = scene.add.ellipse(0, -18, 30, 26, BODY);
  const belly = scene.add.ellipse(0, -16, 18, 16, BELLY);

  const leftArm = scene.add.rectangle(-16, -22, 8, 14, BODY);
  leftArm.setOrigin(0.5, 0);
  const rightArm = scene.add.rectangle(16, -22, 8, 14, BODY);
  rightArm.setOrigin(0.5, 0);
  const leftClaw = scene.add.triangle(-16, -10, 0, 0, 8, 4, 0, 8, 0x33691e);
  const rightClaw = scene.add.triangle(16, -10, 0, 0, -8, 4, 0, 8, 0x33691e);

  const head = scene.add.ellipse(0, -38, 28, 24, BODY);
  const leftEar = scene.add.triangle(-14, -48, 0, 10, 8, -6, -4, -6, EAR);
  const rightEar = scene.add.triangle(14, -48, 0, 10, -8, -6, 4, -6, EAR);

  const leftEye = scene.add.circle(-8, -40, 5, EYE_WHITE);
  const rightEye = scene.add.circle(8, -40, 5, EYE_WHITE);
  const leftPupil = scene.add.circle(-8, -40, 3, EYE_RED);
  const rightPupil = scene.add.circle(8, -40, 3, EYE_RED);
  const brow = scene.add.rectangle(0, -46, 22, 3, 0x33691e);

  const mouth = scene.add.graphics();
  mouth.fillStyle(0x4a148c, 1);
  mouth.fillEllipse(0, -32, 14, 8);
  const toothLeft = scene.add.rectangle(-3, -34, 4, 5, TOOTH);
  const toothRight = scene.add.rectangle(3, -34, 4, 5, TOOTH);

  container.add([
    leftLeg,
    rightLeg,
    leftFoot,
    rightFoot,
    body,
    belly,
    leftArm,
    rightArm,
    leftClaw,
    rightClaw,
    head,
    leftEar,
    rightEar,
    leftEye,
    rightEye,
    leftPupil,
    rightPupil,
    brow,
    mouth,
    toothLeft,
    toothRight,
  ]);

  container.parts = { leftLeg, rightLeg, leftArm, rightArm };
  container.animTime = Phaser.Math.Between(0, 1000);

  scene.physics.add.existing(container);
  container.body.setSize(OBSTACLE_WIDTH, OBSTACLE_HEIGHT);
  container.body.setOffset(-OBSTACLE_WIDTH / 2, -OBSTACLE_HEIGHT);
  container.body.setAllowGravity(false);
  container.body.setImmovable(true);

  return container;
}

export function updateObstacleAnimation(obstacle, delta) {
  const { leftLeg, rightLeg, leftArm, rightArm } = obstacle.parts;
  obstacle.animTime += delta;
  const waddle = Math.sin(obstacle.animTime * 0.01) * 0.4;

  leftLeg.rotation = waddle;
  rightLeg.rotation = -waddle;
  leftArm.rotation = -waddle * 0.8;
  rightArm.rotation = waddle * 0.8;
}
