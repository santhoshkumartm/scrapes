import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { GUI } from 'lil-gui'
const canvas = document.getElementById('canvas')
const sizes = {
    width: window.innerWidth,
    height: window.innerHeight
}
const scene = new THREE.Scene();
const gui = new GUI()

const gltfLoader = new GLTFLoader()
gltfLoader.load(
    '/models/FlightHelmet/glTF/FlightHelmet.gltf',
    (gltf) => {
        gltf.scene.scale.set(5, 5, 5)
        gltf.scene.position.set(0, -2, 0)
        scene.add(gltf.scene)
    }
)

//enviroinmentMap
const cubeTextureLoader = new THREE.CubeTextureLoader()
const environmentMap = cubeTextureLoader.load([
    '/envMap/environmentMaps/0/px.png',
    '/envMap/environmentMaps/0/nx.png',
    '/envMap/environmentMaps/0/py.png',
    '/envMap/environmentMaps/0/ny.png',
    '/envMap/environmentMaps/0/pz.png',
    '/envMap/environmentMaps/0/nz.png'
])


scene.environment = environmentMap
scene.environmentIntensity=2
scene.background = environmentMap

gui.add(scene,'environmentIntensity').min(0).max(10).step(.001)

const material = new THREE.MeshStandardMaterial({
    environmentMap: environmentMap,
    roughness: .3,
    metalness: 1,
    color: 0xaaaaaa

});

//torusknot
const torusKnotGeometry = new THREE.TorusKnotGeometry(1, .4, 100, 16)
const torusKnot = new THREE.Mesh(torusKnotGeometry, material)
torusKnot.position.set(-4, 0, 0)
scene.add(torusKnot)

const aspectRatio = sizes.width / sizes.height;
const camera = new THREE.PerspectiveCamera(75, aspectRatio, 0.1, 1000);
camera.position.set(0, 0, 5);

//lights
// const ambientLight=new THREE.AmbientLight(0xffffff,3)
// scene.add(ambientLight)

const renderer = new THREE.WebGLRenderer({ canvas: canvas });
renderer.setSize(sizes.width, sizes.height);
const orbitControls = new OrbitControls(camera, canvas);

//tone mapping
renderer.toneMapping = THREE.ReinhardToneMapping
renderer.toneMappingExposure = 3

//gui
gui.add(renderer,'toneMapping',{
    'ACESFilmic':THREE.ACESFilmicToneMapping,
    'Linear':THREE.LinearToneMapping,
    'Cineon':THREE.CineonToneMapping,
    'Uncharted2':THREE.Uncharted2ToneMapping,
    'Reinhard':THREE.ReinhardToneMapping,
    'AcesF':THREE.ACESFilmicToneMapping
})
  
gui.add(renderer,'toneMappingExposure').min(.1).max(10).step(.001)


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