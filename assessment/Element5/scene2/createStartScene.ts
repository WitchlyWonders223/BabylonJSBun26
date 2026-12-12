import {
  Scene,
  ArcRotateCamera,
  Vector3,
  HemisphericLight,
  MeshBuilder,
  Engine,
  StandardMaterial,
  Texture,
  Color3,
} from "@babylonjs/core";

import { type SceneData } from "../interfaces";

function createCylinder1(scene: Scene) {
  let cylinder1 = MeshBuilder.CreateCylinder(
    "cylinder1",
    { height: 2, diameter: 0.7 },
    scene,
  );
  cylinder1.position.x = 1;
  cylinder1.position.y = 0.5;
  cylinder1.position.z = 1;

  var texture = new StandardMaterial("reflective", scene);
  texture.ambientTexture = new Texture("./assets/reflectivity.png", scene);
  texture.diffuseColor = new Color3(1, 1, 1);
  cylinder1.material = texture;
  return cylinder1;
}

function createCylinder2(scene: Scene) {
  let cylinder2 = MeshBuilder.CreateCylinder(
    "cylinder",
    { height: 2, diameter: 0.7 },
    scene,
  );
  cylinder2.position.x = -1;
  cylinder2.position.y = 0.5;
  cylinder2.position.z = -1;

  var texture = new StandardMaterial("reflective", scene);
  texture.ambientTexture = new Texture("./assets/reflectivity.png", scene);
  texture.diffuseColor = new Color3(1, 1, 1);
  cylinder2.material = texture;
  return cylinder2;
}

function createCylinder3(scene: Scene) {
  let cylinder3 = MeshBuilder.CreateCylinder(
    "cylinder3",
    { height: 2, diameter: 0.7 },
    scene,
  );
  cylinder3.position.x = 1;
  cylinder3.position.y = 0.5;
  cylinder3.position.z = -1;

  var texture = new StandardMaterial("reflective", scene);
  texture.ambientTexture = new Texture("./assets/reflectivity.png", scene);
  texture.diffuseColor = new Color3(1, 1, 1);
  cylinder3.material = texture;
  return cylinder3;
}

function createCylinder4(scene: Scene) {
  let cylinder4 = MeshBuilder.CreateCylinder(
    "cylinder4",
    { height: 2, diameter: 0.7 },
    scene,
  );
  cylinder4.position.x = -1;
  cylinder4.position.y = 0.5;
  cylinder4.position.z = 1;

  var texture = new StandardMaterial("reflective", scene);
  texture.ambientTexture = new Texture("./assets/reflectivity.png", scene);
  texture.diffuseColor = new Color3(1, 1, 1);
  cylinder4.material = texture;
  return cylinder4;
}

function createRoof(scene: Scene) {
  let roof = MeshBuilder.CreateCylinder("roof", {
    diameter: 1.3,
    height: 1.2,
    tessellation: 3,
  });
  roof.scaling.x = 1;
  roof.scaling.y = 2.25;
  roof.scaling.z = 2.5;
  roof.rotation.z = Math.PI / 2;
  roof.position.y = 1.8;
  var texture = new StandardMaterial("reflective", scene);
  texture.ambientTexture = new Texture("./assets/reflectivity.png", scene);
  texture.diffuseColor = new Color3(1, 1, 1);
  roof.material = texture;
  return roof;
}

function createLight(scene: Scene) {
  const light = new HemisphericLight("light", new Vector3(0, 1, 0), scene);
  light.intensity = 0.7;
  return light;
}

function createBox1(scene: Scene) {
  let box = MeshBuilder.CreateBox("box", { size: 1.9 }, scene);
  box.position.y = 0.5;
  return box;
}

function createBox2(scene: Scene) {
  let box1 = MeshBuilder.CreateBox("box", { size: 2.25, height: 0.8 }, scene);
  box1.position.y = -0.2;
  var texture = new StandardMaterial("reflective", scene);
  texture.ambientTexture = new Texture("./assets/reflectivity.png", scene);
  texture.diffuseColor = new Color3(1, 1, 1);
  box1.material = texture;
  return box1;
}

function createBox3(scene: Scene) {
  let box3 = MeshBuilder.CreateBox("box", { size: 2.5, height: 0.2 }, scene);
  box3.position.y = -0.2;
  return box3;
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

  sceneData.cylinder1 = createCylinder1(sceneData.scene);
  sceneData.cylinder2 = createCylinder2(sceneData.scene);
  sceneData.cylinder3 = createCylinder3(sceneData.scene);
  sceneData.cylinder4 = createCylinder4(sceneData.scene);
  sceneData.roof = createRoof(sceneData.scene);
  sceneData.light = createLight(sceneData.scene);
  sceneData.box = createBox1(sceneData.scene);
  sceneData.box2 = createBox2(sceneData.scene);
  sceneData.box3 = createBox3(sceneData.scene);
  sceneData.ground = createGround(sceneData.scene);
  sceneData.camera = createArcRotateCamera(sceneData.scene);
  return sceneData;
}
