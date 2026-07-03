import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import {GUI} from 'lil-gui'
import vertexShader from './vertex.glsl'
import fragmentShader from './frag.glsl'
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js'
const canvas = document.getElementById('canvas')
const sizes = {
    width: window.innerWidth,
    height: window.innerHeight,
}
sizes.pixelRatio=Math.min(window.devicePixelRatio,2)

const scene = new THREE.Scene();
const gui=new GUI()
const materialObjects={}

materialObjects.color = new THREE.Color('orange');
materialObjects.shadowColor=new THREE.Color('#8e19b8');
materialObjects.lightColor=new THREE.Color('#e5ffe0');
materialObjects.shadowRepetitions=100;
materialObjects.lightRepetitions=130;

const material = new THREE.ShaderMaterial({
    vertexShader: vertexShader,
    fragmentShader: fragmentShader,
    uniforms: {
        uTime: { value: 0 },
        uColor:{value:materialObjects.color},
        uResolution:new THREE.Uniform(new THREE.Vector2(sizes.width*sizes.pixelRatio,sizes.height*sizes.pixelRatio)),
        uShadowRepetitions:new THREE.Uniform(materialObjects.shadowRepetitions),
        uShadowColor:new THREE.Uniform(materialObjects.shadowColor),
        uLightColor:new THREE.Uniform(materialObjects.lightColor),
        uLightRepetitions:new THREE.Uniform(materialObjects.lightRepetitions),
    }
});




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
    material.uniforms.uColor.value.set(materialObjects.color)
})
gui.addColor(materialObjects,'shadowColor').onChange(()=>{
    material.uniforms.uShadowColor.value.set(materialObjects.shadowColor)
})
gui.add(materialObjects,'shadowRepetitions').min(1).max(100).step(1).onChange(()=>{
    material.uniforms.uShadowRepetitions.value=materialObjects.shadowRepetitions
})
gui.addColor(materialObjects,'lightColor').onChange(()=>{
    material.uniforms.uLightColor.value.set(materialObjects.lightColor)
})
gui.add(materialObjects,'lightRepetitions').min(1).max(100).step(1).onChange(()=>{
    material.uniforms.uLightRepetitions.value=materialObjects.lightRepetitions
})






const aspectRatio = sizes.width / sizes.height;
const camera = new THREE.PerspectiveCamera(75, aspectRatio, 0.1, 1000);
camera.position.set(3, 4, 5);

const renderer = new THREE.WebGLRenderer({ canvas: canvas });
renderer.setSize(sizes.width, sizes.height);
const orbitControls = new OrbitControls(camera, canvas);
orbitControls.enableDamping=true


window.addEventListener('resize', () => {
    sizes.width = window.innerWidth;
    sizes.height = window.innerHeight;
    sizes.pixelRatio=Math.min(window.devicePixelRatio,2)

    material.uniforms.uResolution.value.set(sizes.width*sizes.pixelRatio,sizes.height*sizes.pixelRatio)


    camera.aspect = sizes.width / sizes.height;
    camera.updateProjectionMatrix();

    renderer.setSize(sizes.width, sizes.height);
    renderer.setPixelRatio(sizes.pixelRatio)
})

const clock = new THREE.Clock()
const nope = () => {
    const elapsedTime=clock.getElapsedTime()
    window.requestAnimationFrame(nope);
    renderer.render(scene, camera);
    orbitControls.update();
}

nope();