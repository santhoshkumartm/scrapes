import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { FontLoader } from "three/examples/jsm/loaders/FontLoader.js";
import { GUI } from 'lil-gui'
import { TextGeometry } from "three/examples/jsm/geometries/TextGeometry.js";
import { AxesHelper } from "three";
const canvas = document.getElementById('canvas')
const sizes = {
    width: window.innerWidth,
    height: window.innerHeight
}
const fontLoader = new FontLoader()
const gui = new GUI();
const axesHelper = new AxesHelper(1)
const scene = new THREE.Scene();
scene.add(axesHelper)



fontLoader.load('/Helvetica_Regular.json', (font) => {
    const textGeometry = new TextGeometry('Hello', {
        font: font,
        size: .5,
        depth: 0.2,
        curveSegments: 5,
        bevelEnabled: true,
        bevelThickness: 0.03,
        bevelSize: 0.02,
        bevelOffset: 0,
        bevelSegments: 4
    })
    textGeometry.computeBoundingBox()
    console.log(textGeometry.boundingBox)
    textGeometry.center()
    // const material = new THREE.MeshMatcapMaterial({matcap:});
    const material = new THREE.MeshBasicMaterial({wireframe:true})
    const mesh = new THREE.Mesh(textGeometry, material)
    scene.add(mesh);

    for(let i=0;i<100;i++){
        const donutGeometry = new THREE.TorusGeometry(.3,.2,20,45);
        const donutMaterial = new THREE.MeshBasicMaterial({wireframe:false})
        const donutMesh = new THREE.Mesh(donutGeometry,donutMaterial)
        donutMesh.position.x=(Math.random()-.5)*10
        donutMesh.position.y=(Math.random()-.5)*10
        donutMesh.position.z=(Math.random()-.5)*10
        scene.add(donutMesh)
    }

})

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