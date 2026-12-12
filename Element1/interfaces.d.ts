import {
  Scene,
  Mesh,
  HemisphericLight,
  PointLight,
  SpotLight,
  DirectionalLight,
  Camera,
  ShadowGenerator,
} from "@babylonjs/core";

export interface SceneData {
  myscene: Scene;
  torus1: Mesh;
  torus2: Mesh;
  torus3: Mesh;
  torus4: Mesh;
  lightBulb: PointLight;
  lightDirectional?: DirectionalLight;
  lightSpot: SpotLight;
  lightHemispheric: HemisphericLight;
  sphere: Mesh;
  sky: Mesh;
  camera: Camera;
  shadowGenerator: ShadowGenerator;
}