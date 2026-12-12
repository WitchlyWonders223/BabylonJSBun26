import type { SceneData } from "./interfaces";

import {
  Scene,
  ArcRotateCamera,
  Vector3,
  MeshBuilder,
  Mesh,
  StandardMaterial,
  HemisphericLight,
  PointLight,
  SpotLight,
  DirectionalLight,
  Color3,
  ShadowGenerator,
  Engine,
  PBRMaterial,
} from "@babylonjs/core";

function createGround(scene: Scene) {
  let ground = MeshBuilder.CreateGround(
    "ground",
    { width: 9, height: 9 },
    scene,
  );
  const groundmaterial = new PBRMaterial("sphereMat", scene);
  groundmaterial.metallic = 0.0;
  groundmaterial.roughness = 0.2;
  groundmaterial.emissiveColor = new Color3(1, 1, 1);
  ground.material = groundmaterial;
  ground.position.y = -0.5;
  return ground;
}


function createBox1(scene: Scene) {
  let box1 = MeshBuilder.CreateBox("box",{}, scene);
  const box1material = new PBRMaterial("sphereMat", scene);
  box1material.metallic = 0.0;
  box1material.roughness = 0.2;
  box1material.emissiveColor = new Color3(0, 0, 1);
  box1.material = box1material;
  box1.position.y = 0;
  box1.position.y = 0;
  return box1;
}
function createBox2(scene: Scene) {
  let box2 = MeshBuilder.CreateBox("box",{}, scene);
  const box2material = new PBRMaterial("sphereMat", scene);
  box2material.metallic = 0.0;
  box2material.roughness = 0.2;
  box2material.emissiveColor = new Color3(0, 1, 0);
  box2.material = box2material;
  box2.position.y = 0;
  box2.position.y = 0;
  return box2;
}
function createBox3(scene: Scene) {
  let box3 = MeshBuilder.CreateBox("box",{}, scene);
 const box3material = new PBRMaterial("sphereMat", scene);
  box3material.metallic = 0.0;
  box3material.roughness = 0.2;
  box3material.emissiveColor = new Color3(1, 0, 0);
  box3.material = box3material;
  box3.position.y = 0;
  box3.position.y = 0;
  return box3;
}

function createPointLight(scene: Scene) {
  const light = new PointLight("light", new Vector3(-1, 1, 0), scene);
  light.position = new Vector3(5, 20, 10);
  light.intensity = 0.3;
  light.diffuse = new Color3(0.5, 1, 1);
  light.specular = new Color3(0.8, 1, 1);
  return light;
}

function createDirectionalLight(scene: Scene) {
  const light = new DirectionalLight("light", new Vector3(0.2, -1, 0.2), scene);
  light.position = new Vector3(20, 40, 20);
  light.intensity = 0.7;
  light.diffuse = new Color3(1, 0, 0);
  light.specular = new Color3(0, 1, 0);
  return light;
}

function createSpotLight(scene: Scene) {
  const light = new SpotLight(
    "light",
    new Vector3(1, 5, -3),
    new Vector3(0, -1, 0),
    Math.PI / 3,
    20,
    scene
  );
  light.intensity = 0.7;
  light.diffuse = new Color3(1, 0, 0);
  light.specular = new Color3(0, 1, 0);
  return light;
}

function createHemisphericLight(scene: Scene) {
  const light: HemisphericLight = new HemisphericLight(
    "light",
    new Vector3(1, 10, 0),
    scene
  );
  light.intensity = 0.3;
  light.diffuse = new Color3(1, 0, 0);
  light.specular = new Color3(0, 1, 0);
  light.groundColor = new Color3(0, 1, 0);
  return light;
}

function createShadows(light: DirectionalLight, box1: Mesh, box2: Mesh, box3: Mesh) {
  const shadower = new ShadowGenerator(1024, light);
  const shadowmap: any = shadower.getShadowMap();
  shadowmap.renderList.push(box1, box2, box3);

  shadower.setDarkness(0.2);
  shadower.useBlurExponentialShadowMap = true;
  shadower.blurScale = 4;
  shadower.blurBoxOffset = 1;
  shadower.useKernelBlur = true;
  shadower.blurKernel = 64;
  shadower.bias = 0;
  return shadower;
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
    scene
  );
  camera.attachControl(true);
  return camera;
}

export function createStartScene(engine: Engine) {
  let myscene: Scene = new Scene(engine);
  let ground = createGround(myscene);
  let box1 = createBox1(myscene);
  let box2 = createBox2(myscene);
  let box3 = createBox3(myscene);
  let lightHemispheric = createHemisphericLight(myscene);
  let lightBulb = createPointLight(myscene);
  let lightSpot = createSpotLight(myscene);
  let lightDirectional =  createDirectionalLight(myscene);
  let camera = createArcRotateCamera(myscene);
  let shadowGenerator = createShadows(lightDirectional,box1,box2,box3);

   let that: SceneData = {
     scene: myscene,
     ground,
     box1,
     box2,
     box3,
     lightBulb,
     lightDirectional,
     lightSpot,
     lightHemispheric,
     camera,
     shadowGenerator,
   };
  return that;
}