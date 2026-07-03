import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import {GUI} from 'lil-gui'
import vertexShader from './shaders/vertex.glsl'
import fragmentShader from './shaders/fragment.glsl'
const canvas = document.getElementById('canvas')
const sizes = {
    width: window.innerWidth,
    height: window.innerHeight
}

const texture=new THREE.TextureLoader();
texture.load(
    '/india-flag.png',
    (texture)=>{
        material.uniforms.uTexture.value=texture;
        console.log('loaded')
    }
)

//material
const material = new THREE.RawShaderMaterial({
    vertexShader: vertexShader,
    fragmentShader: fragmentShader,
    uniforms:{
        uFrequency:{value: new THREE.Vector2(10,5)},
        uTime:{value:0},
        uTexture:{value:null}
    }
});

const gui=new GUI()
gui.add(material.uniforms.uFrequency.value,'x').min(1).max(20).step(0.01).name('frequencyX')
gui.add(material.uniforms.uFrequency.value,'y').min(1).max(20).step(0.01).name('frequencyY')

//mesh
const geometry=new THREE.PlaneGeometry(1,1,32,32)
const plane=new THREE.Mesh(geometry,material)
plane.scale.y=2/3;

const count=geometry.attributes.position.count;
const randoms=new Float32Array(count*1)
for(let i=0;i<count;i++){
    randoms[i]=Math.random()
}
geometry.setAttribute('aRandom',new THREE.BufferAttribute(randoms,1))

// plane.rotation.x=-Math.PI*.5

//scene
const scene = new THREE.Scene();
scene.add(plane);

//camera
const aspectRatio = sizes.width / sizes.height;
const camera = new THREE.PerspectiveCamera(75, aspectRatio, 0.1, 1000);
camera.position.set(1, 0, 2 );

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

//clock
const clock = new THREE.Clock()
const nope = () => {
    const elapsedTime=clock.getElapsedTime()
    material.uniforms.uTime.value=elapsedTime
    window.requestAnimationFrame(nope);
    renderer.render(scene, camera);
    orbitControls.update();
}

nope();