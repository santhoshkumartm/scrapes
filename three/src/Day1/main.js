import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";

const canvas = document.getElementById("canvas");

const scene = new THREE.Scene();
// const geometry = new THREE.BoxGeometry(1, 1, 1);
const geometry=new THREE.BufferGeometry();
const count=1000;
const positionsArray= new Float32Array(count*3*3);
for(let i=0;i<count*3*3;i++){
    positionsArray[i]=Math.random() - 0.5
}
const positionsAttribute=new THREE.BufferAttribute(positionsArray,3);
geometry.setAttribute('position',positionsAttribute);
const material = new THREE.MeshBasicMaterial({ color: 'red',wireframe:true });
const mesh = new THREE.Mesh(geometry, material);
const mouse = { x: 0, y: 0 }
const sizes={
    width:window.innerWidth,
    height:window.innerHeight
}
mesh.position.set(0, 0, 0);
// mesh.scale.set(1,1,1);
// mesh.rotation.set(1,1,1)
scene.add(mesh);
window.addEventListener('resize', () => {
    sizes.width = window.innerWidth;
    sizes.height = window.innerHeight;
    renderer.setSize(sizes.width, sizes.height)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    camera.aspect = sizes.width / sizes.height;
    camera.updateProjectionMatrix()
})

window.addEventListener('dblclick', () => {
    if(!document.fullscreenElement){
        canvas.requestFullscreen()
    }else{
        document.exitFullscreen()
    }
})
    

const aspectRatio = sizes.width / sizes.height;
const camera = new THREE.PerspectiveCamera(75, aspectRatio, .01, 100)
// const camera=new THREE.OrthographicCamera(-1*aspectRatio,1*aspectRatio,1,-1,0.1,100)
camera.position.set(0, 0, 3);
const controls = new OrbitControls(camera, canvas)
controls.enabled = true;
// controls.enableDamping = true
// controls.enablePan = false
// controls.minAzimuthAngle = -Math.PI / 4; 
// controls.maxAzimuthAngle = Math.PI / 4;  
// controls.minPolarAngle = -Math.PI / 4; 
// controls.maxPolarAngle = Math.PI / 4;
// controls.autoRotate=true
// controls.autoRotateSpeed=10
// controls.dampingFactor=0.05
const renderer = new THREE.WebGLRenderer({ canvas: canvas })

const clock = new THREE.Clock()

window.addEventListener('mousemove', (event) => {
    mouse.x = (event.clientX / sizes.width) - 0.5;
    mouse.y = (event.clientY / sizes.height) - 0.5
})


const nope = () => {
    // const elapsedTime=clock.getElapsedTime()
    // camera.position.z =Math.sin(mouse.x*(Math.PI*2))*3;
    // camera.position.x =Math.cos(mouse.x*(Math.PI*2))*3;
    // camera.position.y =mouse.y*10;
    camera.lookAt(mesh.position)
    controls.update()
    // mesh.position.x =mouse.x;
    // mesh.rotation.y =elapsedTime;
    // mesh.rotation.y += 0.01;
    requestAnimationFrame(nope)
    renderer.render(scene, camera)
}
nope();

