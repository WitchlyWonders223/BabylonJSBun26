import { Vector3, Quaternion } from "@babylonjs/core";

import type { SceneData } from "./interfaces";

// rotate torus
let torusAngle: number = 0;
let torusSpeed: number = 0.005;

// move light in ellipse and cycle luma
let lightAngle: number = 0;
let lightSpeed: number = 0.005;
const lightXpos: number = 1;
const lightZpos: number = 5;

// vertical oscilation of meshes
let verticalSpeed: number = 0.006;
let verticalAngle: number = 0;
let verticalRangeY: number = 0.3;
let torusPositionY: number = 0.5;
let spherePositionY: number = 0.5;

export  function createRunScene(runScene: SceneData) {
  runScene.myscene.onAfterRenderObservable.add(() => {
    // rotate torus
    const axis: Vector3 = new Vector3(1, 1, 1).normalize();
    const quat1: Quaternion = Quaternion.RotationAxis(
      axis,
      torusAngle * 2 * Math.PI
    );
    const quat2: Quaternion = Quaternion.RotationAxis(
      axis,
      torusAngle * -2 * Math.PI
    );
    const quat3: Quaternion = Quaternion.RotationAxis(
      axis,
      torusAngle * 4 * Math.PI
    );
    const quat4: Quaternion = Quaternion.RotationAxis(
      axis,
      torusAngle * -4 * Math.PI
    );
    runScene.torus1.rotationQuaternion = quat1;
    runScene.torus2.rotationQuaternion = quat2;
    runScene.torus3.rotationQuaternion = quat3;
    runScene.torus4.rotationQuaternion = quat4;
    torusAngle += torusSpeed;
    torusAngle %= 1;
    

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
    runScene.torus1.position.y =
      torusPositionY - verticalRangeY * Math.sin(verticalAngle * 2 * Math.PI);
    runScene.torus2.position.y =
      torusPositionY - verticalRangeY * Math.sin(verticalAngle * 2 * Math.PI);
    runScene.torus3.position.y =
      torusPositionY - verticalRangeY * Math.sin(verticalAngle * 2 * Math.PI);
    runScene.torus4.position.y =
      torusPositionY - verticalRangeY * Math.sin(verticalAngle * 2 * Math.PI);
    runScene.sphere.position.y =
      spherePositionY - verticalRangeY * Math.sin(verticalAngle * 2 * Math.PI);
    verticalAngle += verticalSpeed;
    verticalAngle %= 1;
  });
}