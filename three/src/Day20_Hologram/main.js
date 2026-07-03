import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import {GUI} from 'lil-gui'
import vertexShader from './vertex.glsl'
import fragmentShader from './frag.glsl'
const canvas = document.getElementById('canvas')
const sizes = {
    width: window.innerWidth,
    height: window.innerHeight
}
const gui=new GUI()

const scene = new THREE.Scene();

const material = new THREE.ShaderMaterial({
    vertexShader: vertexShader,
    fragmentShader: fragmentShader,
    uniforms:{
        uTime:{value:0},
        uColor:{value:new THREE.Color('#04ff00')}
    },
    wireframe:false,
    transparent:true,
    side:THREE.DoubleSide,
    depthWrite:false,
    blending:THREE.AdditiveBlending,
});

//meshes
const sphere=new THREE.Mesh(
    new THREE.SphereGeometry(1,32,32),
    material
)
sphere.position.set(0,0,0)


const torusKnot=new THREE.Mesh(
    new THREE.TorusKnotGeometry(0.5,0.2,64,64),
    material
)
torusKnot.position.set(2,0,0)

const torus=new THREE.Mesh(
    new THREE.TorusGeometry(0.5,0.2,64,64),
    material
)
torus.position.set(-2,0,0)
scene.add(sphere,torusKnot,torus);

const aspectRatio = sizes.width / sizes.height;
const camera = new THREE.PerspectiveCamera(75, aspectRatio, 0.1, 1000);
camera.position.set(0, 4, 5);

const renderer = new THREE.WebGLRenderer({ canvas: canvas });
renderer.setSize(sizes.width, sizes.height);
const orbitControls = new OrbitControls(camera, canvas);


//gui
gui.addColor(material.uniforms.uColor,'value').onChange((value)=>{
    material.uniforms.uColor.value.set(value)
})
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
    material.uniforms.uTime.value=elapsedTime;
    // material.uniforms.uColor.value.setHSL(elapsedTime*0.005,1,0.5);
    window.requestAnimationFrame(nope);
    renderer.render(scene, camera);
    orbitControls.update();
}

nope();