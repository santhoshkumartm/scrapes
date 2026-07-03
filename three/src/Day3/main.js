import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import {GUI} from 'lil-gui'
const canvas = document.getElementById('canvas')
const sizes = {
    width: window.innerWidth,
    height: window.innerHeight
}

const gui=new GUI()
const textureLoader=new THREE.TextureLoader()
const colorTexture=textureLoader.load('/doors/bolder/colored.jpg')
const doorColorTexture=textureLoader.load('/doors/bolder/color.jpg')
const ambientTexture=textureLoader.load('/doors/bolder/ambient.jpg')
const metalicTexture=textureLoader.load('/doors/bolder/metalic.jpg')
const normalTexture=textureLoader.load('/doors/bolder/normal.jpg')
const roughnessTexture=textureLoader.load('/doors/bolder/roughness.jpg')
const opacityTexture=textureLoader.load('/doors/bolder/opacity.jpg')

doorColorTexture.colorSpace=THREE.SRGBColorSpace

const material = new THREE.MeshPhysicalMaterial();
const boxGeometry = new THREE.BoxGeometry(1, 1, 1);
const boxMesh = new THREE.Mesh(boxGeometry, material);
material.transmission=.5
material.transparent=true
gui.add(material,'transmission',0,1,0.01)
material.roughness=0
gui.add(material,'roughness',0,1,0.01)
material.metalness=1
gui.add(material,'metalness',0,1,0.01)


const torusGeometry=new THREE.TorusGeometry(.5,0.2,32,32);
const torusMesh=new THREE.Mesh(torusGeometry,material);
torusMesh.position.set(-1.5,0,0);

const sphereGeometry=new THREE.SphereGeometry(.7,32,32);
const sphereMesh=new THREE.Mesh(sphereGeometry,material);
sphereMesh.position.set(1.5,0,0);


const scene = new THREE.Scene();
scene.add(boxMesh,torusMesh,sphereMesh);


const aspectRatio = sizes.width / sizes.height;
const camera = new THREE.PerspectiveCamera(75, aspectRatio, 0.1, 1000);
camera.position.set(0, 0, 3);

const renderer = new THREE.WebGLRenderer({ canvas: canvas });
renderer.setSize(sizes.width, sizes.height);
const ambientLight=new THREE.AmbientLight(0xffffff,3)
scene.add(ambientLight)
const orbitControls = new OrbitControls(camera, canvas);

window.addEventListener('resize', () => {
    sizes.width = window.innerWidth;
    sizes.height = window.innerHeight;
    camera.aspect = sizes.width / sizes.height;
    camera.updateProjectionMatrix();

    renderer.setSize(sizes.width, sizes.height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
})

const clock = new THREE.Clock()
const nope = () => {
    const elapsedTime=clock.getElapsedTime()
    boxMesh.rotation.y=0.1*elapsedTime
    torusMesh.rotation.y=.1*elapsedTime
    sphereMesh.rotation.y=.1*elapsedTime
    boxMesh.rotation.x=-0.15*elapsedTime
    torusMesh.rotation.x=-.15*elapsedTime
    sphereMesh.rotation.x=-.15*elapsedTime
    window.requestAnimationFrame(nope);
    renderer.render(scene, camera);
    orbitControls.update();
}

nope();