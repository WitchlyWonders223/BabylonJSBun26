import { Vector3, Quaternion } from "@babylonjs/core";

import type { SceneData } from "./interfaces.ts";

import { createxSlide, createzSlide, createySlide, frameRate } from "./animations";

// rotate box
let boxAngle: number = 0.3;
let boxSpeed: number = 0.01;

// move light in ellipse and cycle luma
let lightAngle: number = 0;
let lightSpeed: number = 0.005;
const lightXpos: number = 1;
const lightZpos: number = 5;

// vertical oscilation of meshes
let verticalSpeed: number = 0.006;
let verticalAngle: number = 0;
let verticalRangeY: number = 0.3;
let horizontalSpeed: number = 0.006;
let horizontalAngle: number = 0;
let horizontalRangeX: number = 0.3;
let boxPositionY: number = 0;

export function createRunScene(runScene: SceneData) { 
  runScene.box1.animations.push(createxSlide(frameRate));
  runScene.box2.animations.push(createzSlide(frameRate));
  runScene.box3.animations.push(createySlide(frameRate));
  runScene.scene.beginAnimation(runScene.box1, 0, 2 * frameRate, true);
  runScene.scene.beginAnimation(runScene.box2, 0, 2 * frameRate, true);
  runScene.scene.beginAnimation(runScene.box3, 0, 2 * frameRate, true);
  runScene.scene.onAfterRenderObservable.add(() => {
    // rotate box
    const axis: Vector3 = new Vector3(0, 0, 1).normalize();
    const quat: Quaternion = Quaternion.RotationAxis(
      axis,
      boxAngle * 2 * Math.PI
    );

      // move light in ellipse  and cycle luma
    runScene.lightSpot.position = new Vector3(
      lightXpos + 8 * Math.sin(lightAngle * 2 * Math.PI),
      20,
      lightZpos + 10 * Math.cos(lightAngle * 2 * Math.PI)
    );
    runScene.lightSpot.intensity = 0.7 * Math.sin(lightAngle * 2 * Math.PI);
    lightAngle += lightSpeed;
    lightAngle %= 1;

        // vertical oscilation of meshes
    runScene.box1.position.y =
      boxPositionY
    runScene.box2.position.y =
      boxPositionY
    runScene.box3.position.y =
      boxPositionY
    horizontalAngle += horizontalSpeed;
    horizontalAngle %= 1;
    verticalAngle += verticalSpeed;
    verticalAngle %= 1;
  });
}