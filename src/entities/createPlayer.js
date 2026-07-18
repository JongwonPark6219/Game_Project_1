import Phaser from 'phaser';
import { PLAYER_WIDTH, PLAYER_HEIGHT } from '../config/gameConfig.js';

const SKIN = 0xffcc99;
const SHIRT = 0x4fc3f7;
const PANTS = 0x2e5090;
const SHOE = 0x333333;
const HAIR = 0x5d4037;

function addLimb(scene, x, y, width, height, color, originY = 0) {
  const limb = scene.add.rectangle(x, y, width, height, color);
  limb.setOrigin(0.5, originY);
  return limb;
}

export function createPlayer(scene, x, y) {
  const container = scene.add.container(x, y);

  const leftLeg = addLimb(scene, -7, 0, 9, 18, PANTS);
  const rightLeg = addLimb(scene, 7, 0, 9, 18, PANTS);
  const leftShoe = scene.add.rectangle(-7, 16, 11, 5, SHOE);
  const rightShoe = scene.add.rectangle(7, 16, 11, 5, SHOE);

  const torso = scene.add.ellipse(0, -22, 24, 28, SHIRT);
  const leftArm = addLimb(scene, -15, -32, 7, 16, SHIRT);
  const rightArm = addLimb(scene, 15, -32, 7, 16, SHIRT);

  const head = scene.add.circle(0, -48, 15, SKIN);
  const hair = scene.add.ellipse(0, -58, 28, 16, HAIR);
  const leftEye = scene.add.circle(-6, -50, 4, 0xffffff);
  const rightEye = scene.add.circle(6, -50, 4, 0xffffff);
  const leftPupil = scene.add.circle(-6, -49, 2, 0x222222);
  const rightPupil = scene.add.circle(6, -49, 2, 0x222222);

  const mouth = scene.add.graphics();
  mouth.lineStyle(2, 0xc97b63, 1);
  mouth.beginPath();
  mouth.arc(0, -44, 5, 0.3, Math.PI - 0.3, false);
  mouth.strokePath();

  container.add([
    leftLeg,
    rightLeg,
    leftShoe,
    rightShoe,
    torso,
    leftArm,
    rightArm,
    head,
    hair,
    leftEye,
    rightEye,
    leftPupil,
    rightPupil,
    mouth,
  ]);

  container.parts = { leftLeg, rightLeg, leftArm, rightArm, leftShoe, rightShoe };
  container.facing = 1;
  container.animTime = 0;

  scene.physics.add.existing(container);
  container.body.setSize(PLAYER_WIDTH, PLAYER_HEIGHT);
  container.body.setOffset(-PLAYER_WIDTH / 2, -PLAYER_HEIGHT);
  container.body.setCollideWorldBounds(true);

  return container;
}

export function updatePlayerAnimation(player, velocityX, onGround, delta) {
  const { leftLeg, rightLeg, leftArm, rightArm } = player.parts;
  player.animTime += delta;

  if (velocityX !== 0) {
    player.facing = velocityX > 0 ? 1 : -1;
    player.setScale(player.facing, 1);
  }

  const moving = Math.abs(velocityX) > 0 && onGround;

  if (moving) {
    const swing = Math.sin(player.animTime * 0.012) * 0.35;
    leftLeg.rotation = swing;
    rightLeg.rotation = -swing;
    leftArm.rotation = -swing * 0.7;
    rightArm.rotation = swing * 0.7;
    leftLeg.y = 0;
    rightLeg.y = 0;
  } else if (!onGround) {
    leftLeg.rotation = -0.25;
    rightLeg.rotation = 0.25;
    leftArm.rotation = -0.55;
    rightArm.rotation = 0.55;
  } else {
    leftLeg.rotation = 0;
    rightLeg.rotation = 0;
    leftArm.rotation = 0;
    rightArm.rotation = 0;
  }
}

export function setPlayerHit(player) {
  player.list.forEach((part) => {
    if (part.fillColor !== undefined) {
      part.setFillStyle(0xff6666);
    }
  });
}
