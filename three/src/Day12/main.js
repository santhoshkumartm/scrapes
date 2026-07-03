import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { GUI } from 'lil-gui'
const canvas = document.getElementById('canvas')
const sizes = {
    width: window.innerWidth,
    height: window.innerHeight
}

//material
const material = new THREE.MeshStandardMaterial({
    roughness: .4,
    metalness: .3,
    color: 0xff0000
});

//geometry
const sphereGeometry = new THREE.SphereGeometry(.5, 16, 16)

//mesh
const object1 = new THREE.Mesh(sphereGeometry, material)
object1.position.set(-2, 0, 0)

const object2 = new THREE.Mesh(sphereGeometry, material)
object2.position.set(2, 0, 0)

const object3 = new THREE.Mesh(sphereGeometry, material)
object3.position.set(0, 0, 0)

//scene
const scene = new THREE.Scene();
scene.add(object1, object2, object3)

//lights
const ambientLight = new THREE.AmbientLight(0xffffff, .5)
const directionalLight = new THREE.DirectionalLight(0xffffff, 1.5)
directionalLight.position.set(1, 2, 0)
scene.add(ambientLight, directionalLight)


//camera
const aspectRatio = sizes.width / sizes.height;
const camera = new THREE.PerspectiveCamera(75, aspectRatio, 0.1, 1000);
camera.position.set(0, 0, 3);

//renderer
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

//mouse
const mouse=new THREE.Vector2({
    x:0,
    y:0
})

window.addEventListener('mousemove',(event)=>{
    mouse.x=(event.clientX/sizes.width*2)-1
    mouse.y=-(event.clientY/sizes.height*2)+1
})

const clock = new THREE.Clock()
const nope = () => {
    const elapsedTime = clock.getElapsedTime()
    object1.position.y = Math.sin(elapsedTime)*2
    object2.position.y = Math.sin(elapsedTime * .25)*2
    object3.position.y = Math.sin(elapsedTime * .5)*2
    
    //raycaster
    const raycaster = new THREE.Raycaster()
    // const rayOrigin = new THREE.Vector3(-3, 0, 0)
    // const rayDirection = new THREE.Vector3(1, 0, 0)
    // rayDirection.normalize()
    raycaster.setFromCamera(mouse,camera)
    // raycaster.set(rayOrigin, rayDirection)   
    const objectToTest=[object1, object2, object3]

    const intersects = raycaster.intersectObjects(objectToTest)
    for(const test of objectToTest){
        test.material.color.set(0x0000ff )
    } 
    for(const interact of intersects){
        interact.object.material.color.set(0xff0000)
    }
    // console.log(intersects)
    window.requestAnimationFrame(nope);
    renderer.render(scene, camera);
    orbitControls.update();
}

nope();