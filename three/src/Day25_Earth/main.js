import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import {GUI} from 'lil-gui'
import vertexShader from './earth/vertex.glsl'
import fragmentShader from './earth/frag.glsl'
import atmosphereVertexShader from './atmosphere/vertex.glsl'
import atmosphereFragmentShader from './atmosphere/frag.glsl'



const canvas = document.getElementById('canvas')
const sizes = {
    width: window.innerWidth,
    height: window.innerHeight
}
const scene = new THREE.Scene();
const gui=new GUI();
const textureLoader=new THREE.TextureLoader();

//Earth parameters
const earthParameters={}
earthParameters.dayLightColor='#00aaff'
earthParameters.twiLightColor='#ff6600'


//Sun parameters
const sunParameters={}
sunParameters.radius=1
sunParameters.phi=Math.PI*0.5
sunParameters.theta=0.5

//sun
const sunSpherical=new THREE.Spherical(1,sunParameters.phi,sunParameters.theta)
const sunDirection=new THREE.Vector3();

//textures
const earthDayTexture=textureLoader.load(
    'earth/earth/day.jpg',
)
const earthNightTexture=textureLoader.load(
    'earth/earth/night.jpg',
)
const earthSpecularCloudsTexture=textureLoader.load(
    'earth/earth/specularClouds.jpg',
)

//color space
earthDayTexture.colorSpace=THREE.SRGBColorSpace;
earthNightTexture.colorSpace=THREE.SRGBColorSpace;

//anisotropy
earthDayTexture.anisotropy=4;
earthNightTexture.anisotropy=4;
earthSpecularCloudsTexture.anisotropy=4;


//material
const material = new THREE.ShaderMaterial({
    vertexShader: vertexShader,
    fragmentShader: fragmentShader,
    uniforms:{
        uEarthDayTexture:new THREE.Uniform(earthDayTexture),
        uEarthNightTexture:new THREE.Uniform(earthNightTexture),
        uEarthSpecularCloudsTexture:new THREE.Uniform(earthSpecularCloudsTexture),
        uSunDirection:new THREE.Uniform(sunDirection),
        uDayLightColor:new THREE.Uniform(new THREE.Color(earthParameters.dayLightColor)),
        uTwilightLightColor:new THREE.Uniform(new THREE.Color(earthParameters.twiLightColor)),
    },
});

//meshes
const earthGeometry=new THREE.SphereGeometry(1,32,32);
const earth=new THREE.Mesh(
    earthGeometry,
    material
)
scene.add(earth);

//atmosphere
const atmosphere=new THREE.Mesh(
    earthGeometry,
    new THREE.ShaderMaterial({
        side: THREE.BackSide,
        transparent:true,
        vertexShader: atmosphereVertexShader,
        fragmentShader: atmosphereFragmentShader,
        uniforms:{
            uSunDirection:new THREE.Uniform(sunDirection),
            uDayLightColor:new THREE.Uniform(new THREE.Color(earthParameters.dayLightColor)),
            uTwilightLightColor:new THREE.Uniform(new THREE.Color(earthParameters.twiLightColor)),
        },
    })
)
atmosphere.scale.set(1.04,1.04,1.04);
scene.add(atmosphere);


//Debug sun
const debugSun=new THREE.Mesh(
    new THREE.IcosahedronGeometry(0.1,2),
    new THREE.MeshBasicMaterial({
        color:'yellow',
    })
)
scene.add(debugSun)



const updateSun=()=>{
    sunDirection.setFromSpherical(sunSpherical)
    debugSun.position.copy(sunDirection).multiplyScalar(2)
    material.uniforms.uSunDirection.value.copy(sunDirection)
    // .uniforms.uSunDirection.value.copy(sunDirection)
}
updateSun();


//gui
const sunFolder=gui.addFolder('Sun',sunParameters);
sunFolder.add(sunParameters,'phi').min(0).max(Math.PI*2).step(0.01).name('phi').onChange(updateSun);
sunFolder.add(sunParameters,'theta').min(-Math.PI).max(Math.PI).step(0.01).name('theta').onChange(updateSun);
sunFolder.close();

const earthFolder=gui.addFolder('Earth',earthParameters);
earthFolder.addColor(earthParameters,'dayLightColor').onChange(updateSun);
earthFolder.addColor(earthParameters,'twiLightColor').onChange(updateSun);
earthFolder.open();

const aspectRatio = sizes.width / sizes.height;
const camera = new THREE.PerspectiveCamera(75, aspectRatio, 0.1, 1000);
camera.position.set(0, 0, 3);

const renderer = new THREE.WebGLRenderer({ canvas: canvas });
renderer.setSize(sizes.width, sizes.height);
const orbitControls = new OrbitControls(camera, canvas);
orbitControls.enableDamping=true


window.addEventListener('resize', () => {
    sizes.width = window.innerWidth;
    sizes.height = window.innerHeight;
    camera.aspect = sizes.width / sizes.height;
    camera.updateProjectionMatrix();

    renderer.toneMapping=THREE.ACESFilmicToneMapping;
    renderer.setSize(sizes.width, sizes.height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setClearColor('#000011')
})

const clock = new THREE.Clock()
const nope = () => {
    const elapsedTime=clock.getElapsedTime()
    earth.rotation.y=elapsedTime*0.1;
    window.requestAnimationFrame(nope);
    renderer.render(scene, camera);
    orbitControls.update();
}

nope();