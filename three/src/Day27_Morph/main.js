import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { DRACOLoader } from 'three/examples/jsm/loaders/DRACOLoader.js'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'
import { GUI } from 'lil-gui'
import particlesVertexShader from './vertex.glsl'
import particlesFragmentShader from './frag.glsl'
import gsap from 'gsap'

const canvas = document.getElementById('canvas')
const sizes = {
    width: window.innerWidth,
    height: window.innerHeight,
    pixelRatio: Math.min(window.devicePixelRatio, 2)
}
const gui = new GUI();
const scene = new THREE.Scene();
const debugObject = {}
let particles = null;


//loaders
const dracoLoader = new DRACOLoader();
dracoLoader.setDecoderPath('/draco/');
const gltfLoader = new GLTFLoader();
gltfLoader.setDRACOLoader(dracoLoader);


gltfLoader.load('/morph/models.glb', (gltf) => {

    //particles
    particles = {};
    particles.maxCount=0;
    
    
    //positions
    const positions = gltf.scene.children.map(child => child.geometry.attributes.position);
    
    for(const position of positions){
        if(position.count>particles.maxCount){
            particles.maxCount=position.count;
        }
    }

    particles.positions=[];
    for(const position of positions){
        const originalArray=position.array;
        const newArray=new Float32Array(particles.maxCount*3);
        for(let i=0;i<particles.maxCount;i++){
            const i3=i*3;
            if(i3<originalArray.length){
                newArray[i3+0]=originalArray[i3+0];
                newArray[i3+1]=originalArray[i3+1];
                newArray[i3+2]=originalArray[i3+2];
            }
            else{
                const randomIndex=Math.floor(position.count*Math.random())*3;
                newArray[i3+0]=originalArray[randomIndex+0];
                newArray[i3+1]=originalArray[randomIndex+1];
                newArray[i3+2]=originalArray[randomIndex+2];
            }
           
        }
        particles.positions.push(new THREE.Float32BufferAttribute(newArray,3));
    }

    const sizesArray=new Float32Array(particles.maxCount)
    for(let i=0;i<particles.maxCount;i++){
        sizesArray[i]=Math.random()
    }
    particles.sizesArray=new THREE.Float32BufferAttribute(sizesArray,1)

    particles.geometry = new THREE.BufferGeometry();
    particles.geometry.setAttribute('position',particles.positions[1]);
    particles.geometry.setAttribute('aPosition',particles.positions[3]);
    particles.geometry.setAttribute('aSize',particles.sizesArray);
    particles.geometry.setIndex(null);

    //colors
    particles.colorA='#ff7300'
    particles.colorB='#0091ff'

    particles.material = new THREE.ShaderMaterial({
        vertexShader: particlesVertexShader,
        fragmentShader: particlesFragmentShader,
        uniforms: {
            uSize: new THREE.Uniform(0.08),
            uProgress: new THREE.Uniform(0),
            uResolution: new THREE.Uniform(new THREE.Vector2(sizes.width * sizes.pixelRatio, sizes.height * sizes.pixelRatio)),
            uColorA:new THREE.Uniform(new THREE.Color(particles.colorA)),
            uColorB:new THREE.Uniform(new THREE.Color(particles.colorB)),
        },
        blending: THREE.AdditiveBlending,
        depthWrite: false,
    })
    particles.points = new THREE.Points(particles.geometry, particles.material)
    particles.points.frustumCulled=false;
    scene.add(particles.points)
    
    
    //morph
    particles.morph=(index)=>{

        //update attributes
        particles.geometry.attributes.position=particles.positions[particles.index];
        particles.geometry.attributes.aPosition=particles.positions[index];

        //animate
        gsap.fromTo(
            particles.material.uniforms.uProgress,
            {value:0},
            {value:1,duration:3,ease:'power2.out'}
        )

        //save index
        particles.index=index;
    }

    particles.morph0=()=>particles.morph(0);
    particles.morph1=()=>particles.morph(1);
    particles.morph2=()=>particles.morph(2);
    particles.morph3=()=>particles.morph(3);
    
    //tweaks
    gui.add(particles.material.uniforms.uProgress,'value').min(0).max(1).step(.01).name('progress').listen()

    gui.add(particles,'morph0')
    gui.add(particles,'morph1')
    gui.add(particles,'morph2')
    gui.add(particles,'morph3')

    gui.addColor(particles,'colorA').name('colorA').onChange(()=>{
        particles.material.uniforms.uColorA.value.set(particles.colorA)
    })
    gui.addColor(particles,'colorB').name('colorB').onChange(()=>{
        particles.material.uniforms.uColorB.value.set(particles.colorB)
    })
})


//gui



const aspectRatio = sizes.width / sizes.height;
const camera = new THREE.PerspectiveCamera(75, aspectRatio, 0.1, 1000);
camera.position.set(0, 0, 8 * 2);

const renderer = new THREE.WebGLRenderer({ canvas: canvas });
renderer.setSize(sizes.width, sizes.height);
const orbitControls = new OrbitControls(camera, canvas);
orbitControls.enableDamping = true


window.addEventListener('resize', () => {
    sizes.width = window.innerWidth;
    sizes.height = window.innerHeight;
    sizes.pixelRatio = Math.min(window.devicePixelRatio, 2)

    if (particles) {
        particles.material.uniforms.uResolution.value.set(sizes.width * sizes.pixelRatio, sizes.height * sizes.pixelRatio)
    }

    camera.aspect = sizes.width / sizes.height;
    camera.updateProjectionMatrix();

    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.setSize(sizes.width, sizes.height);
    renderer.setPixelRatio(sizes.pixelRatio)
})

const clock = new THREE.Clock()
const nope = () => {
    const elapsedTime = clock.getElapsedTime()


    window.requestAnimationFrame(nope);
    renderer.render(scene, camera);
    orbitControls.update();
}

nope();