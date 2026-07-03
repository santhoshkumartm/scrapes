import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { GUI } from 'lil-gui'
import vertexShader from './vertexShader.glsl'
import fragmentShader from './fragShader.glsl'


const canvas = document.getElementById('canvas')
const sizes = {
    width: window.innerWidth,
    height: window.innerHeight
}
const gui=new GUI()
const debugObject={}

//colors
debugObject.depthColor='#ff4000'
debugObject.surfaceColor='#151c37'

//scene
const scene = new THREE.Scene();

//materials
const material=new THREE.ShaderMaterial({
    vertexShader:vertexShader,
    fragmentShader:fragmentShader,
    uniforms:{
        uAmplitude:{value:0.2},
        uElevation:{value: new THREE.Vector2(4.0,1.5)},
        uTime:{value:0},
        uSpeed:{value:0.5},

        uDepthColor:{value:new THREE.Color(debugObject.depthColor)},
        uSurfaceColor:{value:new THREE.Color(debugObject.surfaceColor)},
        uColorOffset:{value:0.925},
        uColorBlending:{value:1}
    }
})
gui.add(material.uniforms.uAmplitude,'value').min(0).max(1).step(.001).name('amplitude')
gui.add(material.uniforms.uElevation.value,'x').min(0).max(10).step(.001).name('elevationX')
gui.add(material.uniforms.uElevation.value,'y').min(0).max(10).step(.001).name('elevationY')
gui.add(material.uniforms.uSpeed,'value').min(0).max(10).step(.01).name('speed')
gui.addColor(debugObject,'depthColor').onChange(()=>{
    material.uniforms.uDepthColor.value.set(debugObject.depthColor)
})
gui.addColor(debugObject,'surfaceColor').onChange(()=>{
    material.uniforms.uSurfaceColor.value.set(debugObject.surfaceColor)
})
gui.add(material.uniforms.uColorOffset,'value').min(0).max(1).step(.01).name('colorOffset')
gui.add(material.uniforms.uColorBlending,'value').min(1).max(10).step(.01).name('colorBlending')
//mesh
const waterGeometry=new THREE.PlaneGeometry(2,2,128,128)
const plane = new THREE.Mesh(
    waterGeometry,
    material
)

waterGeometry.deleteAttribute('uv');
waterGeometry.deleteAttribute('normal');


plane.rotation.x = -Math.PI / 2
scene.add(plane);

//camera
const aspectRatio = sizes.width / sizes.height;
const camera = new THREE.PerspectiveCamera(75, aspectRatio, 0.1, 1000);
camera.position.set(1, 2, 3);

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

    renderer.toneMapping=THREE.ACESFilmicToneMapping;
    renderer.setSize(sizes.width, sizes.height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
})

//clock
const clock = new THREE.Clock()
const nope = () => {
    const elapsedTime = clock.getElapsedTime()
    material.uniforms.uTime.value=elapsedTime
    window.requestAnimationFrame(nope);
    renderer.render(scene, camera);
    orbitControls.update();
}

nope();