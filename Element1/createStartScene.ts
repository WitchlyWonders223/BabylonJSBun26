import type { SceneData } from "./interfaces";

import {
  Engine,
  Scene,
  ArcRotateCamera,
  Vector3,
  Color3,
  HemisphericLight,
  DirectionalLight,
  PointLight,
  SpotLight,
  MeshBuilder,
  Mesh,
  Texture,
  CubeTexture,
  PBRMaterial,
  RectAreaLight,
  StandardMaterial,
  ShadowGenerator,
  TransformNode
} from "@babylonjs/core";

function createTorus1(scene: Scene) {
  let torus1 = MeshBuilder.CreateTorus(
    "torus1",
    { diameter: 4, thickness: 0.3, tessellation: 40 },
    scene,
  );
  torus1.position.y = 0.3;
  torus1.position.y = 0.501
  return torus1;
}

function createTorus2(scene: Scene) {
  let torus2 = MeshBuilder.CreateTorus(
    "torus2",
    { diameter: 3.5, thickness: 0.3, tessellation: 40 },
    scene,
  );
  torus2.position.y = 0.3;
  torus2.position.y = 0.501
  return torus2;
}

function createTorus3(scene: Scene) {
  let torus3 = MeshBuilder.CreateTorus(
    "torus3",
    { diameter: 3, thickness: 0.3, tessellation: 40 },
    scene,
  );
  torus3.position.y = 0.3;
  torus3.position.y = 0.501
  return torus3;
}

function createTorus4(scene: Scene) {
  let torus4 = MeshBuilder.CreateTorus(
    "torus4",
    { diameter: 2.5, thickness: 0.3, tessellation: 40 },
    scene,
  );
  torus4.position.y = 0.3;
  torus4.position.y = 0.501
  return torus4;
}

function createHemisphericLight(scene: Scene) {
  const light: HemisphericLight = new HemisphericLight(
    "light",
    new Vector3(0, 0, 1),
    scene,
  );
  light.intensity = 0.3;
  light.diffuse = new Color3(0, 0, 0);
  light.specular = new Color3(0, 0, 1);
  light.groundColor = new Color3(0.5, 1, 0.5);
  return light;
}

function createDirectionalLight(scene: Scene) {
  const light = new DirectionalLight("light", new Vector3(0.5, -0.5, 0.2), scene);
  light.position = new Vector3(20, 40, 10);
  light.intensity = 0.7;
  light.diffuse = new Color3(0.6, 0, 1);
  light.specular = new Color3(0.3, 0, 0.7);
  return light;
}

function createPointLight(scene: Scene ){
    const light = new PointLight("light", new Vector3(-2.5, 0.2, 0.5),scene);
    light.intensity = 0.5;
    light.diffuse = new Color3(0, 0, 1);
    light.specular = new Color3(0.8, 0, 1);
    return light;
}

function createSpotLight(scene: Scene ){
    const light = new SpotLight("light", new Vector3(2, 1, -3), 
        new Vector3(0, -2, 3), Math.PI / 3, 20, scene);
    light.intensity = 1.0;
    light.diffuse = new Color3(0, 0, 1);
    light.specular = new Color3(1, 0, 1);
    return light;
}




function createShadows(light: DirectionalLight, sphere: Mesh, torus1: Mesh, torus2: Mesh, torus3: Mesh, torus4: Mesh){
    const shadower = new ShadowGenerator(1024, light);
    const sm : any = shadower.getShadowMap();
  sm.renderList.push(sphere, torus1, torus2, torus3, torus4);

    shadower.setDarkness(0.2);
    shadower.useBlurExponentialShadowMap = true;
    shadower.blurScale = 4;
    shadower.blurBoxOffset = 1;
    shadower.useKernelBlur = true;
    shadower.blurKernel = 64;
    shadower.bias = 0;
    return shadower;
}

function createSphere(scene: Scene) {
  
  let sphere = MeshBuilder.CreateSphere(
    "sphere",
    { diameter: 2, segments: 32 },
    scene,
  );
  sphere.position.y = 1.5;

  const sphereMat = new PBRMaterial("sphereMat", scene);
  sphereMat.metallic = 0.0;
  sphereMat.roughness = 0.2;
  sphereMat.emissiveColor = new Color3(0.2, 0.8, 0.2);

  sphere.material = sphereMat;
  return sphere;
}

function createSky(scene: Scene) {
  const skybox = MeshBuilder.CreateBox("skyBox", { size: 150 }, scene);
  const skyboxMaterial = new StandardMaterial("skyBox", scene);
  skyboxMaterial.backFaceCulling = false;
  skyboxMaterial.reflectionTexture = new CubeTexture(
    "./assets/textures/skybox/skybox",
    scene
  );
  skyboxMaterial.reflectionTexture.coordinatesMode = Texture.SKYBOX_MODE;
  skyboxMaterial.diffuseColor = new Color3(0, 0, 0);
  skyboxMaterial.specularColor = new Color3(0, 0, 0);
  skybox.material = skyboxMaterial;
  return skybox;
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

export function createStartScene(engine: Engine) {
  let myscene: Scene = new Scene(engine);
  let torus1 = createTorus1(myscene);
  let torus2 = createTorus2(myscene);
  let torus3 = createTorus3(myscene);
  let torus4 = createTorus4(myscene);
  let lightHemispheric = createHemisphericLight(myscene);
  let lightBulb = createPointLight(myscene);
  let lightSpot = createSpotLight(myscene);
  let lightDirectional =  createDirectionalLight(myscene);
  let sphere = createSphere(myscene);
  let camera = createArcRotateCamera(myscene);
  let sky = createSky(myscene);
  let shadowGenerator = createShadows(lightDirectional,sphere,torus1,torus2,torus3,torus4)

   let that: SceneData = {
    myscene,
    torus1,
    torus2,
    torus3,
    torus4,
    lightBulb,
    lightDirectional,
    lightSpot,
    lightHemispheric,
    sphere,
    sky,
    camera,
    shadowGenerator,
  };
  return that;
}