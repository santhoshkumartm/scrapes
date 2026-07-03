import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import {GUI} from 'lil-gui'
import vertexShader from './vertex.glsl'
import fragmentShader from './frag.glsl'
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js'
// import {TextureLoader} from 'three'

const canvas = document.getElementById('canvas')
const sizes = {
    width: window.innerWidth,
    height: window.innerHeight
}
const scene = new THREE.Scene();
//loader
const loader=new GLTFLoader();
loader.load('coffee/bakedModel.glb', (gltf)=>{
    gltf.scene.getObjectByName('baked').material.map.anisotropy=8;
    scene.add(gltf.scene)
})

//texture Loader
const perlintexture=new THREE.TextureLoader().load('coffee/perlin.png')
perlintexture.wrapS = THREE.RepeatWrapping
perlintexture.wrapT = THREE.RepeatWrapping

console.log(perlintexture)
const material = new THREE.ShaderMaterial({
    vertexShader: vertexShader,
    fragmentShader: fragmentShader,
    uniforms:{
        uPerlinTexture:new THREE.Uniform(perlintexture),
        uTime:{value:0}
    },
    side:THREE.DoubleSide,
    transparent:true,
    depthWrite:false
});

//meshes 
const planeGeometry=new THREE.PlaneGeometry(1,1,16,64)
const plane= new THREE.Mesh(
    planeGeometry,
    material
)
planeGeometry.translate(0,0.5,0)
plane.scale.set(1.5,6,1.5)
plane.position.set(0,1.83,0)
scene.add(plane)

const aspectRatio = sizes.width / sizes.height;
const camera = new THREE.PerspectiveCamera(75, aspectRatio, 0.1, 1000);
camera.position.set(5, 5, 5);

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
    const elapsedTime=clock.getElapsedTime()
    material.uniforms.uTime.value=elapsedTime
    window.requestAnimationFrame(nope);
    renderer.render(scene, camera);
    orbitControls.update();
}

nope();