import {
  Scene,
  Mesh,
  HemisphericLight,
  Camera,
} from "@babylonjs/core";

import {
  AdvancedDynamicTexture,
  Button,
} from "@babylonjs/gui";

export interface SceneData {
      scene:     Scene;
      light?:    HemisphericLight;
      ground?:   Mesh;
      cylinder1?: Mesh;
      cylinder2?: Mesh;
      cylinder3?: Mesh;
      cylinder4?: Mesh;
      roof?:     Mesh;
      capsule?:  Mesh;
      sphere?:   Mesh;
      box?:      Mesh
      box2?:     Mesh;
      box3?:     Mesh;
      torus1?:    Mesh;
      torus2?:    Mesh;
      torus3?:    Mesh;
      torus4?:    Mesh;
      torus5?:    Mesh;
      tube?:     Mesh; 
      camera?:   Camera;
}

export interface GuiData {
      scene: Scene;
      advancedTexture?: AdvancedDynamicTexture;
      button1?: Button;
      button2?: Button;
      button3?: Button;
      button4?: Button;
      camera?: Camera;
}
