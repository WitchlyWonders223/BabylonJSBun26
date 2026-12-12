import {
  Scene,
  ArcRotateCamera,
  Vector3,
  StandardMaterial,
  Texture,
  Color3,
  HemisphericLight,
  MeshBuilder,
  Mesh,
  Engine,
} from "@babylonjs/core";

import { type SceneData } from "../interfaces";

function createBox1(scene: Scene) {
  let box1 = MeshBuilder.CreateBox("box", { size: 1.25, height: 0.8 }, scene);
  box1.position.y = -0.12;
  var texture = new StandardMaterial("reflective", scene);
  texture.ambientTexture = new Texture("./assets/reflectivity.png", scene);
  texture.diffuseColor = new Color3(1, 1, 1);
  box1.material = texture;
  return box1;
}

function createBox2(scene: Scene) {
  let box2 = MeshBuilder.CreateBox("box", { size: 1.5, height: 0.2 }, scene);
  box2.position.y = -0.12;
  return box2;
}

function createLight(scene: Scene) {
  const light = new HemisphericLight("light", new Vector3(0, 1, 0), scene);
  light.intensity = 0.7;
  return light;
}

function createCapsule(scene: Scene) {
  let capsule = MeshBuilder.CreateCapsule(
    "capsule",
    { radius: 0.8, height: 3, radiusTop: 0.1 },
    scene
  );
  capsule.position.x = 0;
  capsule.position.y = 2;
  capsule.position.z = 0;

  return capsule;
}

function createGround(scene: Scene) {
  let ground = MeshBuilder.CreateGround(
    "ground",
    { width: 6, height: 6 },
    scene,
  );
  var texture = new StandardMaterial("reflective", scene);
  texture.ambientTexture = new Texture("./assets/reflectivity.png", scene);
  texture.diffuseColor = new Color3(1, 1, 1);
  ground.material = texture;
  ground.position.y = -0.5;
  return ground;
}
function createArcRotateCamera(scene: Scene) {
  let camAlpha = -Math.PI / 2,
    camBeta = Math.PI / 2.5,
    camDist = 10,
    camTarget = new Vector3(0, 0, 0);
  let camera = new ArcRotateCamera(
    "camera1",
    camAlpha,
    camBeta,
    camDist,
    camTarget,
    scene,
  );
  camera.attachControl(true);
  return camera;
}

export default function createStartScene(engine: Engine) {
  let sceneData: SceneData = { scene: new Scene(engine) };

  sceneData.box = createBox1(sceneData.scene);
  sceneData.box2 = createBox2(sceneData.scene);
  sceneData.light = createLight(sceneData.scene);
  sceneData.capsule = createCapsule(sceneData.scene);
  sceneData.ground = createGround(sceneData.scene);
  sceneData.camera = createArcRotateCamera(sceneData.scene);
  return sceneData;
}
