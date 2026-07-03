import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { GUI } from 'lil-gui'
import vertexShader from './vertex.glsl'
import fragmentShader from './frag.glsl'
const canvas = document.getElementById('canvas')
const sizes = {
    width: window.innerWidth,
    height: window.innerHeight
}


const scene = new THREE.Scene();


const aspectRatio = sizes.width / sizes.height;
const camera = new THREE.PerspectiveCamera(75, aspectRatio, 0.1, 1000);
camera.position.set(1, 2, 3);

const renderer = new THREE.WebGLRenderer({ canvas: canvas });
renderer.setSize(sizes.width, sizes.height);
const orbitControls = new OrbitControls(camera, canvas);

//parameters
const parameters = {
    count: 100000,
    size: 0.01,
    radius: 5,
    branches: 3,
    spin: 1,
    randomness: .2,
    randomPower: 3,
    insideColor: 0xff6030,
    outsideColor: 0x1b3984
}
let buffer = null;
let particleMaterial = null;
let stars = null;

//galaxy
const galaxies = () => {
    if (stars) {
        buffer.dispose()
        particleMaterial.dispose()
        scene.remove(stars)
    }
    buffer = new THREE.BufferGeometry()
    const positions = new Float32Array(parameters.count * 3)
    const colors = new Float32Array(parameters.count * 3)
    const scales = new Float32Array(parameters.count * 1)
    const randomness = new Float32Array(parameters.count * 3)

    //color instance
    const insideColor = new THREE.Color(parameters.insideColor)
    const outsideColor = new THREE.Color(parameters.outsideColor)

    for (let i = 0; i < parameters.count * 3; i++) {
        const i3 = i * 3
        const radius = parameters.radius * Math.random()
        const branchAngle = (i % parameters.branches) / parameters.branches * 2 * Math.PI
        const spinAngle = parameters.spin * radius
        const randomX = Math.pow(Math.random(), parameters.randomPower) * (Math.random() < .5 ? 1 : -1) 
        const randomY = Math.pow(Math.random(), parameters.randomPower) * (Math.random() < .5 ? 1 : -1) 
        const randomZ = Math.pow(Math.random(), parameters.randomPower) * (Math.random() < .5 ? 1 : -1) 


        positions[i3 + 0] = Math.cos(branchAngle + spinAngle) * radius 
        positions[i3 + 1] = 0
        positions[i3 + 2] = Math.sin(branchAngle + spinAngle) * radius 

        //color
        const mixedColor = insideColor.clone()
        mixedColor.lerp(outsideColor, radius / parameters.radius)
        colors[i3 + 0] = mixedColor.r
        colors[i3 + 1] = mixedColor.g
        colors[i3 + 2] = mixedColor.b

        //scales
        scales[i]=Math.random();

        //randomness
        randomness[i3 + 0]=randomX;
        randomness[i3 + 1]=randomY;
        randomness[i3 + 2]=randomZ;
    }
    const positionAttribute = new THREE.BufferAttribute(positions, 3)
    buffer.setAttribute('position', positionAttribute)

    const colorAttribute = new THREE.BufferAttribute(colors, 3)
    buffer.setAttribute('color', colorAttribute)

    const scaleAttribute = new THREE.BufferAttribute(scales, 1)
    buffer.setAttribute('aScale', scaleAttribute)

    const randomnessAttribute = new THREE.BufferAttribute(randomness, 3)
    buffer.setAttribute('aRandomness', randomnessAttribute)

    particleMaterial = new THREE.ShaderMaterial({
        vertexShader: vertexShader,
        fragmentShader: fragmentShader,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        vertexColors: true,
        uniforms:{
            uSize:{value:parameters.size * renderer.getPixelRatio()},
            uTime:{value:0}
        }
    })
    stars = new THREE.Points(buffer, particleMaterial)
    scene.add(stars)
}



//gui
const gui = new GUI({ width: 360 })
gui.add(parameters, 'count').min(100).max(10000).step(100).onFinishChange(galaxies)
gui.add(parameters, 'size').min(0.01).max(5).step(0.01).onFinishChange(galaxies)
gui.add(parameters, 'radius').min(1).max(20).step(1).onFinishChange(galaxies)
gui.add(parameters, 'branches').min(1).max(10).step(1).onFinishChange(galaxies)
gui.add(parameters, 'spin').min(-5).max(5).step(0.1).onFinishChange(galaxies)
gui.add(parameters, 'randomness').min(0).max(2).step(0.01).onFinishChange(galaxies)
gui.add(parameters, 'randomPower').min(0).max(5).step(0.01).onFinishChange(galaxies)
// gui.addColor(parameters, 'color').onFinishChange(galaxies)
gui.addColor(parameters, 'insideColor').onFinishChange(galaxies)
gui.addColor(parameters, 'outsideColor').onFinishChange(galaxies)

window.addEventListener('resize', () => {
    sizes.width = window.innerWidth;
    sizes.height = window.innerHeight;
    camera.aspect = sizes.width / sizes.height;
    camera.updateProjectionMatrix();

    renderer.setSize(sizes.width, sizes.height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
})

//create the galaxy
galaxies();


const clock = new THREE.Clock()
const nope = () => {
    const elapsedTime = clock.getElapsedTime()
    particleMaterial.uniforms.uTime.value=elapsedTime;
    window.requestAnimationFrame(nope);
    renderer.render(scene, camera);
    orbitControls.update();
}

nope();