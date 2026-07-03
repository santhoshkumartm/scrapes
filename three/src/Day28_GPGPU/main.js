import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import {GUI} from 'lil-gui'
import vertexShader from './vertex.glsl'
import fragmentShader from './frag.glsl'
import { GPUComputationRenderer } from "three/examples/jsm/misc/GPUComputationRenderer.js";
import gpgpuParticlesShader from './particles.glsl'
import { DRACOLoader } from 'three/examples/jsm/loaders/DRACOLoader.js'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'

const canvas = document.getElementById('canvas')
const sizes = {
    width: window.innerWidth,
    height: window.innerHeight,
    pixelRatio: Math.min(window.devicePixelRatio, 2)
}
const scene = new THREE.Scene();
const debugObject={};

debugObject.uSize=0.02;


//loaders
const dracoLoader = new DRACOLoader();
dracoLoader.setDecoderPath('/draco/');
const gltfLoader = new GLTFLoader();
gltfLoader.setDRACOLoader(dracoLoader);



//camera
const aspectRatio = sizes.width / sizes.height;
const camera = new THREE.PerspectiveCamera(75, aspectRatio, 0.1, 1000);
camera.position.set(0, 0, 8*2);

//renderer
const renderer = new THREE.WebGLRenderer({ canvas: canvas });
renderer.setSize(sizes.width, sizes.height);
const orbitControls = new OrbitControls(camera, canvas);
orbitControls.enableDamping=true



//models
const model=await gltfLoader.loadAsync(
    '/gpgpu/model.glb',
)



//base geometry
const baseGeometry={};
baseGeometry.instance=model.scene.children[0].geometry;
baseGeometry.count=baseGeometry.instance.attributes.position.count;


//gpgpu
const gpgpu={};
gpgpu.size=Math.ceil(Math.sqrt(baseGeometry.count));
gpgpu.computationRenderer=new GPUComputationRenderer(gpgpu.size,gpgpu.size,renderer);


//particles
const particles={};

const particlesUvArray=new Float32Array(baseGeometry.count*2);
const sizesArray=new Float32Array(baseGeometry.count*1);

//indha loop oru vertices oda center find pandradhuku, fbo la
for(let y=0;y<gpgpu.size;y++){
    for(let x=0;x<gpgpu.size;x++){

        const i=(y*gpgpu.size)+x;
        const i2=i*2;

        const uvX=(x+0.5)/gpgpu.size;
        const uvY=(y+0.5)/gpgpu.size;

        particlesUvArray[i2+0]=uvX;
        particlesUvArray[i2+1]=uvY;

        sizesArray[i]=Math.random()
    }
}


particles.geometry=new THREE.BufferGeometry()
particles.geometry.setDrawRange(0,baseGeometry.count)
particles.geometry.setAttribute('aParticlesUv',new THREE.Float32BufferAttribute(particlesUvArray,2))
particles.geometry.setAttribute('aColor',baseGeometry.instance.attributes.color,3);
particles.geometry.setAttribute('aSize',new THREE.Float32BufferAttribute(sizesArray,1));

particles.material=new THREE.ShaderMaterial({
    vertexShader:vertexShader,
    fragmentShader:fragmentShader,
    uniforms:{
        uSize:new THREE.Uniform(debugObject.uSize),
        uResolution:new THREE.Uniform(new THREE.Vector2(sizes.width*sizes.pixelRatio,sizes.height*sizes.pixelRatio)),
        uParticlesTexture:new THREE.Uniform()
    }
})
particles.points=new THREE.Points(particles.geometry,particles.material)
scene.add(particles.points)

//gui
const gui=new GUI()
gui.add(debugObject,'uSize').min(0.1).max(1).step(.1).name('size').onChange(() => {
    particles.material.uniforms.uSize.value=debugObject.uSize
})



//GPU compute




const baseParticleTexture=gpgpu.computationRenderer.createTexture();

for(let i=0;i<baseGeometry.count;i++){
    const i3=i*3;
    const i4=i*4;
    

    //position based on geomatry
    //taking x value from geometry and put it in the r channel in the texture
    //and respective y and z to the g and b channel
    baseParticleTexture.image.data[i4+0]=baseGeometry.instance.attributes.position.array[i3+0];
    baseParticleTexture.image.data[i4+1]=baseGeometry.instance.attributes.position.array[i3+1];
    baseParticleTexture.image.data[i4+2]=baseGeometry.instance.attributes.position.array[i3+2];
    baseParticleTexture.image.data[i4+3]=Math.random();
}


//create variable
gpgpu.particleVariable=gpgpu.computationRenderer.addVariable('uParticle',gpgpuParticlesShader,baseParticleTexture);
gpgpu.computationRenderer.setVariableDependencies(gpgpu.particleVariable,[gpgpu.particleVariable]);

gpgpu.particleVariable.material.uniforms.uTime=new THREE.Uniform(0);
gpgpu.particleVariable.material.uniforms.uDeltaTime=new THREE.Uniform(0);
gpgpu.particleVariable.material.uniforms.uBase=new THREE.Uniform(baseParticleTexture);
gpgpu.particleVariable.material.uniforms.uFlowFieldInfluence=new THREE.Uniform(0.5);
gpgpu.particleVariable.material.uniforms.uFlowFieldStrength=new THREE.Uniform(2);

//init
gpgpu.computationRenderer.init();


//debug
gpgpu.debug=new THREE.Mesh(
    new THREE.PlaneGeometry(3,3),
    new THREE.MeshBasicMaterial({
        map:gpgpu.computationRenderer.getCurrentRenderTarget(gpgpu.particleVariable).texture,
        // side:THREE.DoubleSide
    })
)
gpgpu.debug.position.set(3,0,0)
// scene.add(gpgpu.debug)

gui.add(gpgpu.particleVariable.material.uniforms.uFlowFieldInfluence,'value').min(-1).max(1).step(0.01).name('flowFieldInfluence')
gui.add(gpgpu.particleVariable.material.uniforms.uFlowFieldStrength,'value').min(0).max(10).step(0.1).name('flowFieldStrength')








window.addEventListener('resize', () => {
    sizes.width = window.innerWidth;
    sizes.height = window.innerHeight;
    sizes.pixelRatio = Math.min(window.devicePixelRatio, 2)

    particles.material.uniforms.uResolution.value.set(sizes.width*sizes.pixelRatio,sizes.height*sizes.pixelRatio)

    camera.aspect = sizes.width / sizes.height;
    camera.updateProjectionMatrix();

    renderer.toneMapping=THREE.ACESFilmicToneMapping;
    renderer.setSize(sizes.width, sizes.height);
    renderer.setPixelRatio(sizes.pixelRatio)
})

const clock = new THREE.Clock()
let previousTime=0;
const nope = () => {
    const elapsedTime=clock.getElapsedTime()
    const delta=elapsedTime-previousTime;
    previousTime=elapsedTime;

    //update time uniform
    gpgpu.particleVariable.material.uniforms.uTime.value=elapsedTime;
    gpgpu.particleVariable.material.uniforms.uDeltaTime.value=delta;

    //gpgpu compute
    gpgpu.computationRenderer.compute();

    particles.material.uniforms.uParticlesTexture.value=gpgpu.computationRenderer.getCurrentRenderTarget(gpgpu.particleVariable).texture;

    window.requestAnimationFrame(nope);
    renderer.render(scene, camera);
    orbitControls.update();
}

nope();