import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import {GUI} from 'lil-gui'
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import {DRACOLoader} from 'three/examples/jsm/loaders/DRACOLoader.js'

const canvas = document.getElementById('canvas')
const sizes = {
    width: window.innerWidth,
    height: window.innerHeight
}

//dracoLoader
const dracoLoader = new DRACOLoader();
dracoLoader.setDecoderPath('/draco/');

//gltfLoader
const gltfLoader = new GLTFLoader();
gltfLoader.setDRACOLoader(dracoLoader);

//mixer
let mixer=null
gltfLoader.load(
    '/models/Fox/glTF/Fox.gltf',
    (gltf)=>{
        mixer=new THREE.AnimationMixer(gltf.scene)
        const action=mixer.clipAction(gltf.animations[0])
        action.play()

        gltf.scene.scale.set(.025,.025,.025)
        scene.add(gltf.scene)
    }
)

//material
const material = new THREE.MeshStandardMaterial();

//plane
const planeGeometry = new THREE.PlaneGeometry(10,10);
const plane = new THREE.Mesh(planeGeometry,material);
plane.rotation.x = -Math.PI * .5;
const scene = new THREE.Scene();
scene.add(plane);

//camera
const aspectRatio = sizes.width / sizes.height;
const camera = new THREE.PerspectiveCamera(75, aspectRatio, 0.1, 1000);
camera.position.set(1, 2, 3);

//lights
const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
const directionalLight = new THREE.DirectionalLight(0xffffff, 0.5);
directionalLight.position.set(0, 1, 0);
scene.add(ambientLight, directionalLight);

//renderer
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

//clock
const clock = new THREE.Clock()
let previousTime=0
const nope = () => {
    const elapsedTime=clock.getElapsedTime()
    const deltaTime=elapsedTime-previousTime
    previousTime=elapsedTime

    //update mixer
    if(mixer!=null){
        mixer.update(deltaTime)
    }

    //update controls
    orbitControls.update();

    //render
    window.requestAnimationFrame(nope);
    renderer.render(scene, camera);
}

nope();