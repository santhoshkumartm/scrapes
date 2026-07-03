import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import {GUI} from 'lil-gui'
const canvas = document.getElementById('canvas')
const sizes = {
    width: window.innerWidth,
    height: window.innerHeight
}

//material and mesh
const material = new THREE.MeshStandardMaterial();
const plane=new THREE.Mesh(new THREE.PlaneGeometry(5,5),material)
const sphere = new THREE.Mesh(new THREE.SphereGeometry(.5,32,32),material)
const gui=new GUI()
//positions
sphere.position.set(0,.5,0.5)
plane.rotation.x=-Math.PI/2

plane.receiveShadow=true
sphere.castShadow=true


//lights
const ambientLight=new THREE.AmbientLight(0xffffff,.5)
const directionLight=new THREE.DirectionalLight(0xffffff,.5)
directionLight.position.set(0,1.5,2)
directionLight.castShadow=true
directionLight.shadow.mapSize.set(1024,1024)
directionLight.shadow.camera.near=1
directionLight.shadow.camera.far=6
directionLight.shadow.camera.top=2
directionLight.shadow.camera.bottom=-2
directionLight.shadow.camera.left=-2
directionLight.shadow.camera.right=2
const directionalCamera=new THREE.CameraHelper(directionLight.shadow.camera)
directionalCamera.visible=false
directionLight.shadow.radius=10


//spotlight
const spotLight = new THREE.SpotLight(0xffffff, 4, 10, Math.PI * 0.25)
// gui.add(spotLight,'intensity',0,5,0.01)
// gui.add(spotLight,'distance',0,10,0.01)
// gui.add(spotLight,'angle',0,Math.PI,0.01)
// gui.add(spotLight,'penumbra',0,1,0.01)
// gui.add(spotLight,'decay',0,1,0.01)
spotLight.position.set(1,2,3)
spotLight.castShadow=true
spotLight.shadow.mapSize.set(1024,1024)
spotLight.shadow.camera.near=1
spotLight.shadow.camera.far=6
spotLight.shadow.camera.fov=30
spotLight.shadow.camera.top=2
spotLight.shadow.camera.bottom=-2
spotLight.shadow.camera.left=-2
spotLight.shadow.camera.right=2
const spotCamera=new THREE.CameraHelper(spotLight.shadow.camera)
spotCamera.visible=false


const pointLight = new THREE.PointLight(0xffffff, 2)
pointLight.position.set(-2,2,2)
pointLight.shadow.mapSize.set(1024,1024)
// gui.add(pointLight,'intensity',0,5,0.01)
pointLight.shadow.camera.near=1
pointLight.shadow.camera.far=6
pointLight.castShadow=true
const pointCamera=new THREE.CameraHelper(pointLight.shadow.camera)
pointCamera.visible=false
//scene
const scene = new THREE.Scene();
scene.add(plane,sphere,directionalCamera,spotLight,spotCamera,pointLight,pointCamera)

//gui

gui.add(directionLight,'intensity',0,5,0.01)

scene.add(ambientLight,directionLight)


//camera
const aspectRatio = sizes.width / sizes.height;
const camera = new THREE.PerspectiveCamera(75, aspectRatio, 0.1, 1000);
camera.position.set(0, 0, 3);

//renderer
const renderer = new THREE.WebGLRenderer({ canvas: canvas });
renderer.setSize(sizes.width, sizes.height);
const orbitControls = new OrbitControls(camera, canvas);

//resize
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
    window.requestAnimationFrame(nope);
    renderer.shadowMap.enabled=true
    renderer.shadowMap.type=THREE.PCFSoftShadowMap 
    renderer.render(scene, camera);
    orbitControls.update();
}

nope();