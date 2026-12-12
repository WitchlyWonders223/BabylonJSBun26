import {
  Scene,
  ArcRotateCamera,
  Vector3,
  HemisphericLight,
  MeshBuilder,
  Engine,
  Texture,
  StandardMaterial,
  Color3,
} from "@babylonjs/core";

import { type SceneData } from "../interfaces";

function createTorus1(scene: Scene) {
  let torus1 = MeshBuilder.CreateTorus(
    "torus11",
    { diameter: 2.5, thickness: 0.3, tessellation: 10 },
    scene,
  );
  torus1.position.x = 0;
  torus1.position.y = 0.8;
  torus1.position.z = 0;

  var texture = new StandardMaterial("reflective", scene);
  texture.ambientTexture = new Texture("./assets/reflectivity.png", scene);
  texture.diffuseColor = new Color3(1, 1, 1);
  torus1.material = texture;

  return torus1;
}

function createTorus2(scene: Scene) {
  let torus2 = MeshBuilder.CreateTorus(
    "torus",
    { diameter: 3, thickness: 0.3, tessellation: 10 },
    scene,
  );
  torus2.position.x = 0;
  torus2.position.y = 1.3;
  torus2.position.z = 0;

  var texture = new StandardMaterial("reflective", scene);
  texture.ambientTexture = new Texture("./assets/reflectivity.png", scene);
  texture.diffuseColor = new Color3(1, 1, 1);
  torus2.material = texture;

  return torus2;
}

function createTorus3(scene: Scene) {
  let torus3 = MeshBuilder.CreateTorus(
    "torus3",
    { diameter: 2.5, thickness: 0.3, tessellation: 10 },
    scene,
  );
  torus3.position.x = 0;
  torus3.position.y = 1.8;
  torus3.position.z = 0;

  var texture = new StandardMaterial("reflective", scene);
  texture.ambientTexture = new Texture("./assets/reflectivity.png", scene);
  texture.diffuseColor = new Color3(1, 1, 1);
  torus3.material = texture;

  return torus3;
}

function createTorus4(scene: Scene) {
  let torus4 = MeshBuilder.CreateTorus(
    "torus4",
    { diameter: 2.5, thickness: 0.3, tessellation: 10 },
    scene,
  );
  torus4.position.x = 0;
  torus4.position.y = 1.3;
  torus4.position.z = 0;
  torus4.rotation.x = Math.PI / 2;

  var texture = new StandardMaterial("reflective", scene);
  texture.ambientTexture = new Texture("./assets/reflectivity.png", scene);
  texture.diffuseColor = new Color3(1, 1, 1);
  torus4.material = texture;

  return torus4;
}

function createTorus5(scene: Scene) {
  let torus5 = MeshBuilder.CreateTorus(
    "torus5",
    { diameter: 2.5, thickness: 0.3, tessellation: 10 },
    scene,
  );
  torus5.position.x = 0;
  torus5.position.y = 1.3;
  torus5.position.z = 0;
  torus5.rotation.x = Math.PI / 2;
  torus5.rotation.y = Math.PI / 2;

  var texture = new StandardMaterial("reflective", scene);
  texture.ambientTexture = new Texture("./assets/reflectivity.png", scene);
  texture.diffuseColor = new Color3(1, 1, 1);
  torus5.material = texture;

  return torus5;
}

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

function createSphere(scene: Scene) {
  let sphere = MeshBuilder.CreateSphere(
    "sphere",
    { diameter: 2, segments: 32 },
    scene,
  );
  sphere.position.y = 1.3;
  return sphere;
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

  sceneData.torus1 = createTorus1(sceneData.scene);
  sceneData.torus2 = createTorus2(sceneData.scene);
  sceneData.torus3 = createTorus3(sceneData.scene);
  sceneData.torus4 = createTorus4(sceneData.scene);
  sceneData.torus5 = createTorus5(sceneData.scene);
  sceneData.box = createBox1(sceneData.scene);
  sceneData.box2 = createBox2(sceneData.scene);
  sceneData.light = createLight(sceneData.scene);
  sceneData.sphere = createSphere(sceneData.scene);
  sceneData.ground = createGround(sceneData.scene);
  sceneData.camera = createArcRotateCamera(sceneData.scene);
  return sceneData;
}
