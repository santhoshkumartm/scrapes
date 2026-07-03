import GUI from "lil-gui";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import gsap from "gsap";
import imageTexture from "../../doors/bolder/img1.jpg"

const canvas = document.getElementById("canvas");
const loadingManager=new THREE.LoadingManager()
loadingManager.onStart=()=>{
    console.log("started")
}
loadingManager.onLoad=()=>{
    console.log("loaded")
}
loadingManager.onProgress=()=>{
    console.log("progress")
}
const textureLoader=new THREE.TextureLoader(loadingManager)
const colorTexture=textureLoader.load(imageTexture)
colorTexture.repeat.set(2,3)
colorTexture.offset.set(0.5,0.5)
colorTexture.wrapS=THREE.RepeatWrapping
colorTexture.wrapT=THREE.RepeatWrapping

// console.log(imageTexture)
// const image= new Image()
// image.src=imageTexture
// const texture=new THREE.Texture(image)
// image.onload=()=>{
//     texture.needsUpdate=true
// }
const scene = new THREE.Scene();
const geometry = new THREE.BoxGeometry(1, 1, 1,2,2,2);
const material = new THREE.MeshBasicMaterial({ map:colorTexture, wireframe: true });
const mesh = new THREE.Mesh(geometry, material);
const sizes = {
    width: window.innerWidth,
    height: window.innerHeight
}
const debugObject={};

const gui = new GUI({
    title: 'Controls',
    width: 400,
    height: 400,
    closeFolders: false
});
// gui.close()
window.addEventListener('keydown', (e) => {
    if (e.key === 'g') {
        gui.show()
    }else{
        gui.hide()
    }
})
const Debug=gui.addFolder('Debug')
debugObject.color='red'
Debug.add(mesh.position,'y',-3,3,0.1)
Debug.add(mesh,'visible')
Debug.add(material,'wireframe')
Debug.addColor(debugObject,'color').onChange(()=>{
    material.color.set(debugObject.color)
})
debugObject.spin=()=>{
    gsap.to(mesh.rotation,{duration:1,y:mesh.rotation.y+Math.PI*2})
}

Debug.add(debugObject,'spin')
debugObject.subdivisions=2
Debug.add(debugObject,'subdivisions',0,10,1).onFinishChange(()=>{
    mesh.geometry.dispose()
    mesh.geometry=new THREE.BoxGeometry(1,1,1,debugObject.subdivisions,debugObject.subdivisions,debugObject.subdivisions)
})
scene.add(mesh);
window.addEventListener('resize', () => {
    sizes.width = window.innerWidth;
    sizes.height = window.innerHeight;
    camera.aspect = sizes.width / sizes.height;
    camera.updateProjectionMatrix()
    renderer.setSize(sizes.width, sizes.height)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
})

window.addEventListener('dblclick', () => {
    if (!document.fullscreenElement) {
        canvas.requestFullscreen()
    } else {
        document.exitFullscreen()
    }
})


const aspectRatio = sizes.width / sizes.height;
const camera = new THREE.PerspectiveCamera(75, aspectRatio, .01, 100)
camera.position.set(1, 1, 3);
const controls = new OrbitControls(camera, canvas)
controls.enabled = true;
controls.enableDamping = true;

const renderer = new THREE.WebGLRenderer({ canvas: canvas })

const clock = new THREE.Clock()



const nope = () => {

    camera.lookAt(mesh.position)
    controls.update()

    renderer.render(scene, camera)
    window.requestAnimationFrame(nope)
}
nope();

