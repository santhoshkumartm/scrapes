import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { GUI } from 'lil-gui'
const canvas = document.getElementById('canvas')
const sizes = {
    width: window.innerWidth,
    height: window.innerHeight
}

const parameters = {
    color: 0xffeded,
    objectDistance: 4
}

//textures
const textureLoader = new THREE.TextureLoader()
const gradientTexture = textureLoader.load('textures/gradients/3.jpg')
gradientTexture.colorSpace = THREE.SRGBColorSpace
// gradientTexture.minFilter=THREE.NearestFilter
gradientTexture.magFilter = THREE.NearestFilter


//material
const material = new THREE.MeshToonMaterial({
    color: parameters.color,
    gradientMap: gradientTexture
});

//mesh
const mesh1 = new THREE.Mesh(new THREE.TorusGeometry(.8, .4, 16, 60), material)
const mesh2 = new THREE.Mesh(new THREE.ConeGeometry(.8, 2, 32, 32), material)
const mesh3 = new THREE.Mesh(new THREE.TorusKnotGeometry(.8, .4, 100, 16), material)
const meshArray = [mesh1, mesh2, mesh3]
const scene = new THREE.Scene();
scene.add(mesh1, mesh2, mesh3);


//particles
const buffer = new THREE.BufferGeometry()
const count = 200
const positions = new Float32Array(count * 3)
for (let i = 0; i < count * 3; i++) {
    let i3 = i * 3
    positions[i3 + 0] = (Math.random() - 0.5) * 10
    positions[i3 + 1] = parameters.objectDistance * 0.5 - Math.random() * parameters.objectDistance * meshArray.length
    positions[i3 + 2] = (Math.random() - 0.5) * 10
}

const positionsAttribute = new THREE.BufferAttribute(positions, 3)
buffer.setAttribute('position', positionsAttribute)
const particlesMaterial = new THREE.PointsMaterial({
    color: parameters.color,
    size: 0.02,
    sizeAttenuation: true
})
const particles = new THREE.Points(buffer, particlesMaterial)
scene.add(particles)

//positions
mesh1.position.y = parameters.objectDistance * 0
mesh2.position.y = -parameters.objectDistance * 1
mesh3.position.y = -parameters.objectDistance * 2

mesh1.position.x = 1.5
mesh2.position.x = -1.5
mesh3.position.x = 1.5

//scale
// mesh1.scale.set(.5,.5,.5)
// mesh2.scale.set(.5,.5,.5)
// mesh3.scale.set(.5,.5,.5)


//GUI
const gui = new GUI()
gui.addColor(parameters, 'color').onChange(() => {
    material.color.set(parameters.color)
})


//lights
const ambientLight = new THREE.AmbientLight(0xffffff, .25)
const directionalLight = new THREE.DirectionalLight(0xffffff, 1.5)
directionalLight.position.set(1, 1, 0)
scene.add(ambientLight, directionalLight)

//camera
const aspectRatio = sizes.width / sizes.height;
const cameraGroup = new THREE.Group()
const camera = new THREE.PerspectiveCamera(75, aspectRatio, 0.1, 1000);
camera.position.set(0, 0, 3);
cameraGroup.add(camera)
scene.add(cameraGroup)

const renderer = new THREE.WebGLRenderer({ canvas: canvas });
renderer.setSize(sizes.width, sizes.height);
// const orbitControls = new OrbitControls(camera, canvas);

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

//scroll
let scrollY = window.scrollY
window.addEventListener('scroll', () => {
    scrollY = window.scrollY
})

//mouse
const cursor = { x: 0, y: 0 }
window.addEventListener('mousemove', (e) => {
    cursor.x = e.clientX / sizes.width - 0.5;
    cursor.y = e.clientY / sizes.height - 0.5;
})

let previousTime = 0;
const nope = () => {
    const elapsedTime = clock.getElapsedTime()
    const deltaTime = elapsedTime - previousTime
    previousTime = elapsedTime
    camera.position.y = -scrollY / sizes.height * parameters.objectDistance;

    const parallaxX = cursor.x;
    const parallaxY = -cursor.y;

    //easing
    cameraGroup.position.x += (parallaxX - cameraGroup.position.x) * 5 * deltaTime;
    cameraGroup.position.y += (parallaxY - cameraGroup.position.y) * 5 * deltaTime;
    // console.log(cameraGroup.position.x)

    meshArray.forEach(mesh => {
        mesh.rotation.x = elapsedTime * 0.1;
        mesh.rotation.y = elapsedTime * 0.12;
    })
    window.requestAnimationFrame(nope);
    renderer.render(scene, camera);
    // orbitControls.update();
}

nope();