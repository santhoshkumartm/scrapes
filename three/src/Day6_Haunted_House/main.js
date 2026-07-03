import * as THREE from "three";
import { Timer } from "three/examples/jsm/misc/Timer.js";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import {GUI} from 'lil-gui'
import {Sky} from 'three/examples/jsm/objects/Sky.js'
const canvas = document.getElementById('canvas')
const sizes = {
    width: window.innerWidth,
    height: window.innerHeight
}


//textures
const textureLoader=new THREE.TextureLoader()
const floorAlphaTexture=textureLoader.load('medias/floor/alpha.jpg')
const floorColorTexture=textureLoader.load('medias/floor/coast_sand_rocks_02_1k/coast_sand_rocks_02_diff_1k.jpg')
const floorNormalTexture=textureLoader.load('medias/floor/coast_sand_rocks_02_1k/coast_sand_rocks_02_nor_gl_1k.jpg')
const floorDisplacementTexture=textureLoader.load('medias/floor/coast_sand_rocks_02_1k/coast_sand_rocks_02_disp_1k.jpg')
const floorARMTexture=textureLoader.load('medias/floor/coast_sand_rocks_02_1k/coast_sand_rocks_02_arm_1k.jpg')


floorColorTexture.colorSpace=THREE.SRGBColorSpace
floorColorTexture.repeat.set(8,8)
floorColorTexture.wrapS= THREE.RepeatWrapping
floorColorTexture.wrapT= THREE.RepeatWrapping

floorNormalTexture.repeat.set(8,8)
floorNormalTexture.wrapS= THREE.RepeatWrapping
floorNormalTexture.wrapT= THREE.RepeatWrapping

floorDisplacementTexture.repeat.set(8,8)
floorDisplacementTexture.wrapS= THREE.RepeatWrapping
floorDisplacementTexture.wrapT= THREE.RepeatWrapping

floorARMTexture.repeat.set(8,8)
floorARMTexture.wrapS= THREE.RepeatWrapping
floorARMTexture.wrapT= THREE.RepeatWrapping

// const material = new THREE.MeshStandardMaterial();
const plane=new THREE.Mesh(new THREE.PlaneGeometry(20,20,100,100),new THREE.MeshStandardMaterial({
    alphaMap:floorAlphaTexture,
    transparent:true,
    map:floorColorTexture,
    aoMap:floorARMTexture,
    roughnessMap:floorARMTexture,
    metalnessMap:floorARMTexture,
    normalMap:floorNormalTexture,
    displacementMap:floorDisplacementTexture,
    displacementScale:0.3,
    displacementBias:-0.18

}))

const gui=new GUI()
gui.add(plane.material,'displacementScale',0,1,0.001).name('displacementScale') 
gui.add(plane.material,'displacementBias',-1,1,0.001).name('displacementBias') 

plane.rotation.x=-Math.PI*.5
plane.receiveShadow=true
//house
const house=new THREE.Group()

const wallColorTexture=textureLoader.load('medias/wall/castle_brick_broken_06_1k/castle_brick_broken_06_diff_1k.jpg')
const wallNormalTexture=textureLoader.load('medias/wall/castle_brick_broken_06_1k/castle_brick_broken_06_nor_gl_1k.jpg')
const wallARMTexture=textureLoader.load('medias/wall/castle_brick_broken_06_1k/castle_brick_broken_06_arm_1k.jpg')
wallColorTexture.colorSpace=THREE.SRGBColorSpace




//walls
const walls=new THREE.Mesh(new THREE.BoxGeometry(4,2.5,4),new THREE.MeshStandardMaterial({
    map:wallColorTexture,
    normalMap:wallNormalTexture,
    metalnessMap:wallARMTexture,
    roughnessMap:wallARMTexture,
    aoMap:wallARMTexture
}))
walls.position.y=2.5/2
walls.castShadow=true
walls.receiveShadow=true



house.add(walls)


const roofColorTexture=textureLoader.load('medias/roof/roof_slates_02_1k/roof_slates_02_diff_1k.jpg')
const roofNormalTexture=textureLoader.load('medias/roof/roof_slates_02_1k/roof_slates_02_nor_gl_1k.jpg')
const roofARMTexture=textureLoader.load('medias/roof/roof_slates_02_1k/roof_slates_02_arm_1k.jpg')
roofColorTexture.colorSpace=THREE.SRGBColorSpace

roofColorTexture.repeat.set(3,1)
roofColorTexture.wrapS=THREE.RepeatWrapping
roofColorTexture.wrapT=THREE.RepeatWrapping

roofNormalTexture.repeat.set(3,1)
roofNormalTexture.wrapS=THREE.RepeatWrapping
roofNormalTexture.wrapT=THREE.RepeatWrapping

roofARMTexture.repeat.set(3,1)
roofARMTexture.wrapS=THREE.RepeatWrapping
roofARMTexture.wrapT=THREE.RepeatWrapping

//roof
const roof=new THREE.Mesh(new THREE.ConeGeometry(3.5,1.5,4),new THREE.MeshStandardMaterial({
    map:roofColorTexture,
    aoMap:roofARMTexture,
    roughnessMap:roofARMTexture,
    metalnessMap:roofARMTexture,
    normalMap:roofNormalTexture
}))
roof.position.y=3.25
roof.rotation.y=Math.PI*0.25
roof.castShadow=true
house.add(roof)

const doorColorTexture=textureLoader.load('medias/door/color.jpg')
const doorNormalTexture=textureLoader.load('medias/door/normal.jpg')
const doorAlphaTexture=textureLoader.load('medias/door/alpha.jpg')
const doorAOTexture=textureLoader.load('medias/door/ambientOcclusion.jpg')
const doorDisplacementTexture=textureLoader.load('medias/door/height.jpg')
const doorRoughnessTexture=textureLoader.load('medias/door/metalness.jpg')
const doorMetalnessTexture=textureLoader.load('medias/door/roughness.jpg')

doorColorTexture.colorSpace=THREE.SRGBColorSpace

//door
const door=new THREE.Mesh(new THREE.PlaneGeometry(2,2,100,100),new THREE.MeshStandardMaterial({
    map:doorColorTexture,
    aoMap:doorAOTexture,
    roughnessMap:doorRoughnessTexture,
    metalnessMap:doorMetalnessTexture,
    normalMap:doorNormalTexture,
    displacementMap:doorDisplacementTexture,
    displacementScale:0.15,
    displacementBias:-0.04,
    transparent:true,
    alphaMap:doorAlphaTexture
}))
door.position.y=1
door.position.z=2+0.01
house.add(door)


const bushColorTexture=textureLoader.load('medias/bush/leaves_forest_ground_1k/leaves_forest_ground_diff_1k.jpg')
const bushNormalTexture=textureLoader.load('medias/roof/roof_slates_02_1k/roof_slates_02_nor_gl_1k.jpg')
const bushARMTexture=textureLoader.load('medias/bush/leaves_forest_ground_1k/leaves_forest_ground_arm_1k.jpg')
bushColorTexture.colorSpace=THREE.SRGBColorSpace

bushNormalTexture.repeat.set(2,1)
bushNormalTexture.wrapS=THREE.RepeatWrapping
bushNormalTexture.wrapT=THREE.RepeatWrapping

bushARMTexture.repeat.set(2,1)
bushARMTexture.wrapS=THREE.RepeatWrapping
bushARMTexture.wrapT=THREE.RepeatWrapping

bushColorTexture.repeat.set(2,1)    
bushColorTexture.wrapS=THREE.RepeatWrapping
bushColorTexture.wrapT=THREE.RepeatWrapping

//bushes
const bushGeometry=new THREE.SphereGeometry(1,32,32)
const bushMaterial=new THREE.MeshStandardMaterial({
    color:'#ccffcc',
    map:bushColorTexture,
    aoMap:bushARMTexture,
    roughnessMap:bushARMTexture,
    metalnessMap:bushARMTexture,
    normalMap:bushNormalTexture
})

const bush1=new THREE.Mesh(bushGeometry,bushMaterial)
bush1.scale.set(0.5,0.5,0.5)
bush1.position.set(0.8,0.2,2.2)
bush1.rotation.x=-0.75

const bush2=new THREE.Mesh(bushGeometry,bushMaterial)
bush2.scale.set(0.25,0.25,0.25)
bush2.position.set(1.4,0.2,2.1)
bush2.rotation.x=-0.75

const bush3=new THREE.Mesh(bushGeometry,bushMaterial)
bush3.scale.set(0.4,0.4,0.4)
bush3.position.set(-0.8,0.1,2.2)
bush3.rotation.x=-0.75

const bush4=new THREE.Mesh(bushGeometry,bushMaterial)
bush4.scale.set(0.15,0.15,0.15)
bush4.position.set(-1,0.05,2.6)
bush4.rotation.x=-0.75
house.add(bush1,bush2,bush3,bush4)


const graveColorTexture=textureLoader.load('medias/grave/plastered_stone_wall_1k/plastered_stone_wall_diff_1k.jpg')
const graveNormalTexture=textureLoader.load('medias/grave/plastered_stone_wall_1k/plastered_stone_wall_nor_gl_1k.jpg')
const graveARMTexture=textureLoader.load('medias/grave/plastered_stone_wall_1k/plastered_stone_wall_arm_1k.jpg')

graveColorTexture.colorSpace=THREE.SRGBColorSpace
//graves
const graveGeometry=new THREE.BoxGeometry(.8,.6,.2)
const graveMaterial=new THREE.MeshStandardMaterial({
    map:graveColorTexture,
    aoMap:graveARMTexture,
    roughnessMap:graveARMTexture,
    metalnessMap:graveARMTexture,
    normalMap:graveNormalTexture
})
const graves=new THREE.Group()

for(let i=0;i<50;i++){
    const grave=new THREE.Mesh(graveGeometry,graveMaterial)
    const angle=Math.random() * Math.PI * 2
    const radius=3+Math.random() * 4
    const x=Math.sin(angle)*radius
    const z=Math.cos(angle)*radius
    grave.castShadow=true
    grave.receiveShadow=true
    grave.position.set(x,0.2,z)
    grave.rotation.x=(Math.random() -.5)*.5
    grave.rotation.y=(Math.random()-.5)*.5
    grave.rotation.z=(Math.random()-.5)*.5
    graves.add(grave)
}

const ghost1=new THREE.PointLight(0x8800ff,6)
const ghost2=new THREE.PointLight(0x8800ff,6)
const ghost3=new THREE.PointLight(0xff0088,6)
ghost1.castShadow=true
ghost2.castShadow=true
ghost3.castShadow=true

ghost1.shadow.mapSize.set(256,256)
ghost1.shadow.camera.far=10

ghost2.shadow.mapSize.set(256,256)
ghost2.shadow.camera.far=10

ghost3.shadow.mapSize.set(256,256)
ghost3.shadow.camera.far=10

const scene = new THREE.Scene();
const ambientLight=new THREE.AmbientLight(0x86cdff,.2)
const directionLight=new THREE.DirectionalLight(0x86cdff,1.5)
directionLight.position.set(3,2,-8)
directionLight.castShadow=true
directionLight.shadow.mapSize.set(256,256)
directionLight.shadow.camera.far=20
directionLight.shadow.camera.near=1
directionLight.shadow.camera.left=-8
directionLight.shadow.camera.right=8
directionLight.shadow.camera.top=8
directionLight.shadow.camera.bottom=-8

const sky=new Sky()
sky.scale.setScalar(100)
sky.material.uniforms['turbidity'].value=10
sky.material.uniforms['rayleigh'].value=3
sky.material.uniforms['mieCoefficient'].value=0.1
sky.material.uniforms['mieDirectionalG'].value=0.95
sky.material.uniforms['sunPosition'].value.set(.3,-.038,-.95)
scene.add(sky)

// scene.fog=new THREE.FogExp2(0x04343f,0.1)
scene.fog=new THREE.Fog(0x04343f,1,10)

const doorLight=new THREE.PointLight(0xff7d46,5)
doorLight.position.set(0,2.2,2.5)
scene.add(graves,ghost1,ghost2,ghost3,house,plane,ambientLight,directionLight,doorLight);

const aspectRatio = sizes.width / sizes.height;
const camera = new THREE.PerspectiveCamera(75, aspectRatio, 0.1, 1000);
camera.position.set(2, 4, 8);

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
const timer=new Timer()
const nope = () => {
    const elapsedTime = clock.getElapsedTime()*.5
    
    const ghost1Time=clock.getElapsedTime()*.5
    ghost1.position.x=Math.sin(ghost1Time)*4
    ghost1.position.z=Math.cos(ghost1Time)*4
    ghost1.position.y=Math.sin(ghost1Time)* Math.sin(ghost1Time*2.34)* Math.sin(ghost1Time*3.45)
    
    const ghost2Time=-clock.getElapsedTime()*.38
    ghost2.position.x=Math.sin(ghost2Time)*5
    ghost2.position.z=Math.cos(ghost2Time)*5
    ghost2.position.y=Math.sin(ghost2Time)* Math.sin(ghost2Time*2.34)* Math.sin(ghost2Time*3.45)

    const ghost3Time=clock.getElapsedTime()*.2
    ghost3.position.x=Math.sin(ghost3Time)*6
    ghost3.position.z=Math.cos(ghost3Time)*6
    ghost3.position.y=Math.sin(ghost3Time)* Math.sin(ghost3Time*2.34)* Math.sin(ghost3Time*3.45)

    window.requestAnimationFrame(nope);
    renderer.shadowMap.enabled=true
    renderer.shadowMap.type=THREE.PCFSoftShadowMap
    renderer.render(scene, camera);

    orbitControls.update();
}

nope();