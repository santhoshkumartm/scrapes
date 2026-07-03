import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { GUI } from 'lil-gui'
const canvas = document.getElementById('canvas')
const sizes = {
    width: window.innerWidth,
    height: window.innerHeight
}

// const material = new THREE.MeshStandardMaterial();
const pointsMaterial = new THREE.PointsMaterial({
    size: 0.02,
    sizeAttenuation: true
})
// const cube=new THREE.Mesh(new THREE.BoxGeometry(1,1,1))
const sphere = new THREE.BoxGeometry(1,1,1,20,20,10)
// const particles = new THREE.Points(sphere, pointsMaterial)
const scene = new THREE.Scene();
// scene.add(particles);

//buffers
const buffer=new THREE.BufferGeometry()
const count=5000
const positionsArray=new Float32Array(count*3)
for(let i=0;i<count*3;i++){
    positionsArray[i]=(Math.random() - 0.5)*10
}
const bufferAttribute=new THREE.BufferAttribute(positionsArray,3)
buffer.setAttribute('position',bufferAttribute)
const particles=new THREE.Points(buffer,pointsMaterial)
scene.add(particles)



const ambientLight = new THREE.AmbientLight(0xffffff, 1)
scene.add(ambientLight)

const directionLight = new THREE.DirectionalLight(0xffffff, 1)
directionLight.position.set(1, 1, 1)
scene.add(directionLight)

const aspectRatio = sizes.width / sizes.height;
const camera = new THREE.PerspectiveCamera(75, aspectRatio, 0.1, 1000);
camera.position.set(0, 0, 3);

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
    const elapsedTime = clock.getElapsedTime()
    window.requestAnimationFrame(nope);
    renderer.render(scene, camera);
    orbitControls.update();
}

nope();