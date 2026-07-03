import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'
import vertexShader from './vertex.glsl'
import fragmentShader from './frag.glsl'
import {GUI} from 'lil-gui'


const canvas = document.getElementById('canvas')
const gui=new GUI()
const materialObjects={}
const sizes = {
    width: window.innerWidth,
    height: window.innerHeight
}


materialObjects.color=new THREE.Color(0.1,0.1,1.0)
const material = new THREE.ShaderMaterial({
    vertexShader: vertexShader,
    fragmentShader: fragmentShader,
    uniforms: {
        uTime: { value: 0 },
        uColor:{value:materialObjects.color}
    }
});

const scene = new THREE.Scene();


//meshes
const sphere = new THREE.Mesh(
    new THREE.SphereGeometry(1, 32, 32),
    material
)
sphere.position.set(-3, 0, 0)
scene.add(sphere)


const torusKnot = new THREE.Mesh(
    new THREE.TorusKnotGeometry(0.6, 0.25, 128, 32),
    material
)
torusKnot.position.set(3, 0, 0)
scene.add(torusKnot)


//DirectionalLightHelper
const directionalLightHelper=new THREE.Mesh(
    new THREE.PlaneGeometry(1,1),
    new THREE.MeshBasicMaterial({
        color:new THREE.Color(0.1,0.1,1.0),
        side:THREE.DoubleSide,

    })
)
directionalLightHelper.position.set(0,0,3)
scene.add(directionalLightHelper)


//Pointlight Helper
const pointLightHelper=new THREE.Mesh(
    new THREE.IcosahedronGeometry(0.1,2),
    new THREE.MeshBasicMaterial({
        color:materialObjects.color,
        side:THREE.DoubleSide,

    })
)
pointLightHelper.position.set(0,2.5,0)
pointLightHelper.material.color.setRGB(1,0,0)
scene.add(pointLightHelper)


//glb
let suzanne = null
const gltfLoader = new GLTFLoader()
gltfLoader.load(
    '/glb/suzanne.glb',
    (gltf) => {
        suzanne = gltf.scene
        suzanne.traverse((child) => {
            if (child.isMesh)
                child.material = material
        })
        scene.add(suzanne)
    }
)

gui.addColor(materialObjects,'color').onChange(()=>{
    material.uniforms.uColor.value=materialObjects.color
})


const aspectRatio = sizes.width / sizes.height;
const camera = new THREE.PerspectiveCamera(75, aspectRatio, 0.1, 1000);
camera.position.set(5, 5, 5);

const renderer = new THREE.WebGLRenderer({ canvas: canvas });
renderer.setSize(sizes.width, sizes.height);
const orbitControls = new OrbitControls(camera, canvas);
orbitControls.enableDamping=true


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
    const elapsedTime = clock.getElapsedTime()

    //rotation
    torusKnot.rotation.x = -elapsedTime * 0.2
    torusKnot.rotation.y = elapsedTime * 0.2
    sphere.rotation.x = -elapsedTime * 0.2
    sphere.rotation.y = elapsedTime * 0.2
    if (suzanne) {
        suzanne.rotation.x = -elapsedTime * 0.2
        suzanne.rotation.y = elapsedTime * 0.2
    }


    window.requestAnimationFrame(nope);
    renderer.render(scene, camera);
    orbitControls.update();
}

nope();