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
  torus1.position.y = 1;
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
  torus2.position.y = 1.5;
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
  torus3.position.y = 2;
  torus3.position.z = 0;

  var texture = new StandardMaterial("reflective", scene);
  texture.ambientTexture = new Texture("./assets/reflectivity.png", scene);
  texture.diffuseColor = new Color3(1, 1, 1);
  torus3.material = texture;

  return torus3;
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
  sphere.position.y = 1.5;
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
  sceneData.light = createLight(sceneData.scene);
  sceneData.sphere = createSphere(sceneData.scene);
  sceneData.ground = createGround(sceneData.scene);
  sceneData.camera = createArcRotateCamera(sceneData.scene);
  return sceneData;
}
