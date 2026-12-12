import { Engine} from "@babylonjs/core";
import "./main.css";


const CanvasName = "renderCanvas";

let canvas = document.createElement("canvas");
canvas.id = CanvasName;
canvas.width = 800;   // Set internal resolution
canvas.height = 400;


let scene;
let scenes: any[] = [];

let eng = new Engine(canvas, true, {}, true);