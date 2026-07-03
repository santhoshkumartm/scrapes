import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import {GUI} from 'lil-gui'
const canvas = document.getElementById('canvas')
const sizes = {
    width: window.innerWidth,
    height: window.innerHeight
}

const material = new THREE.MeshStandardMaterial();
const plane=new THREE.Mesh(new THREE.PlaneGeometry(5,5),material)
const cube=new THREE.Mesh(new THREE.BoxGeometry(1,1,1),material)
const sphere=new THREE.Mesh(new THREE.SphereGeometry(.7,32,16),material)
const torus=new THREE.Mesh(new THREE.TorusGeometry(.5,.2,20,20),material)
const scene = new THREE.Scene();
scene.add(plane,cube,sphere,torus);

// material.roughness=.4

//positions
plane.position.set(0,-2,0)
cube.position.set(0,0,0)
sphere.position.set(2,0,0)
torus.position.set(-2,0,0)

//rotations
plane.rotation.x=-Math.PI/2

//lights
const ambientLight=new THREE.AmbientLight(0xffffff,1)
const directionLight=new THREE.DirectionalLight(0x00fffc,1)
const hemisphereLight = new THREE.HemisphereLight(0xff0000, 0x0000ff, 0.9)
const pointLight = new THREE.PointLight(0xff9000, 1.5,10,2)
const rectangleLight = new THREE.RectAreaLight(0x4e00ff, 10, 1, 1)
const spotLight = new THREE.SpotLight(0x78ff00, 4.5, 6, Math.PI * 0.1, 0.25, 1)
spotLight.position.set(0,1,3)
pointLight.position.set(1,-1,1)
rectangleLight.position.set(-1.5,0,1.5)
rectangleLight.lookAt(new THREE.Vector3(0,0,0))
scene.add(ambientLight,directionLight,hemisphereLight,pointLight,rectangleLight,spotLight)

//gui
const gui=new GUI()
// gui.add(directionLight,'intensity',0,5,0.01)
// gui.add(hemisphereLight,'intensity',0,5,0.01)
// gui.add(pointLight,'intensity',0,5,0.01)
// gui.add(pointLight,'distance',0,5,0.01)
// gui.add(pointLight,'decay',0,5,0.01)
// gui.add(rectangleLight,'intensity',0,5,0.01)
// gui.add(spotLight,'intensity',0,10,0.01)
// gui.add(spotLight,'angle',0,5,0.01)
// gui.add(spotLight,'penumbra',0,5,0.01)
const aspectRatio = sizes.width / sizes.height;
const camera = new THREE.PerspectiveCamera(75, aspectRatio, 0.1, 1000);
camera.position.set(0, 0, 4);

const renderer = new THREE.WebGLRenderer({ canvas: canvas });
renderer.setSize(sizes.width, sizes.height);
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
    cube.rotation.y+=.005
    sphere.rotation.y+=.005
    torus.rotation.y+=.005
    cube.rotation.x+=.005
    sphere.rotation.x+=.005
    torus.rotation.x+=.005
    const elapsedTime=clock.getElapsedTime()
    window.requestAnimationFrame(nope);
    renderer.render(scene, camera);
    orbitControls.update();
}

nope();