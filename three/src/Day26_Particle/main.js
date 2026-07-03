import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import {GUI} from 'lil-gui'
import vertexShader from './vertex.glsl'
import fragmentShader from './frag.glsl'
import {TextureLoader} from 'three'

const canvas = document.getElementById('canvas')
const sizes = {
    width: window.innerWidth,
    height: window.innerHeight
}
sizes.pixelRatio=Math.min(window.devicePixelRatio,2)
const scene = new THREE.Scene();
const gui=new GUI()
const displacement={};

//textures
const textureLoader=new TextureLoader()
const texture=textureLoader.load('/particles/picture-1.png')
texture.colorSpace=THREE.SRGBColorSpace;



//displacement

displacement.canvas=document.createElement('canvas');
displacement.canvas.width=128;
displacement.canvas.height=128;
displacement.canvas.style.width='256px';
displacement.canvas.style.height='256px';
displacement.canvas.style.top='0px';
displacement.canvas.style.left='0px';
displacement.canvas.style.position='fixed';
displacement.canvas.style.zIndex=10;

document.body.appendChild(displacement.canvas);

//context
displacement.context=displacement.canvas.getContext('2d');
displacement.context.fillRect(0,0,displacement.canvas.width,displacement.canvas.height);


//image
displacement.interactiveImage=new Image();
displacement.interactiveImage.src='/particles/glow.png';
displacement.interactiveImage.onload=()=>{
    displacement.context.drawImage(displacement.interactiveImage,0,0,displacement.canvas.width,displacement.canvas.height);
}

//Interactive Plane
displacement.interactivePlane=new THREE.Mesh(
    new THREE.PlaneGeometry(10,10),
    new THREE.MeshBasicMaterial({
        color:'red',
        side:THREE.DoubleSide
    })
)
displacement.interactivePlane.visible=false;
scene.add(displacement.interactivePlane)


//raycaster
displacement.raycaster=new THREE.Raycaster()


//coordinates
displacement.screenCursor=new THREE.Vector2(9999,9999);
displacement.canvasCursor=new THREE.Vector2(9999,9999);
displacement.canvasCursorPrevious=new THREE.Vector2(9999,9999);

window.addEventListener('mousemove', (event)=>{
    displacement.screenCursor.x=(event.clientX/sizes.width)*2-1;
    displacement.screenCursor.y=-(event.clientY/sizes.height)*2+1;
})


//canvastexture
displacement.canvasTexture=new THREE.CanvasTexture(displacement.canvas);

const material = new THREE.ShaderMaterial({
    vertexShader: vertexShader,
    fragmentShader: fragmentShader,
    wireframe:false,
    uniforms:{
        uResolution:new THREE.Uniform(new THREE.Vector2(sizes.width*sizes.pixelRatio,sizes.height*sizes.pixelRatio)),
        uTexture:new THREE.Uniform(texture),
        uDisplacementTexture:new THREE.Uniform(displacement.canvasTexture)
    }
});


//meshes
const planeGeometry=new THREE.PlaneGeometry(10,10,128,128)
planeGeometry.setIndex(null);
planeGeometry.deleteAttribute('normal')

//ella particles ku randomness intensity provide pandradhuku 
const count=planeGeometry.attributes.position.count;
const intensityArray=new Float32Array(count)
const anglesArray=new Float32Array(count)
for(let i=0;i<count;i++){
    intensityArray[i]=Math.random()
    anglesArray[i]=Math.random()*Math.PI*2
}
planeGeometry.setAttribute('aIntensity',new THREE.BufferAttribute(intensityArray,1))
planeGeometry.setAttribute('aAngle',new THREE.BufferAttribute(anglesArray,1))

const plane=new THREE.Points(planeGeometry,material)
scene.add(plane)


const aspectRatio = sizes.width / sizes.height;
const camera = new THREE.PerspectiveCamera(75, aspectRatio, 0.1, 1000);
camera.position.set(0, 0, 10);

const renderer = new THREE.WebGLRenderer({ canvas: canvas });
renderer.setSize(sizes.width, sizes.height);
const orbitControls = new OrbitControls(camera, canvas);
orbitControls.enableDamping=true


window.addEventListener('resize', () => {
    sizes.width = window.innerWidth;
    sizes.height = window.innerHeight;
    sizes.pixelRatio=Math.min(window.devicePixelRatio,2)
    material.uniforms.uResolution.value.set(sizes.width*sizes.pixelRatio,sizes.height*sizes.pixelRatio)
    camera.aspect = sizes.width / sizes.height;
    camera.updateProjectionMatrix();

    renderer.toneMapping=THREE.ACESFilmicToneMapping;
    renderer.setSize(sizes.width, sizes.height);
    renderer.setPixelRatio(sizes.pixelRatio)
})

const clock = new THREE.Clock()
const nope = () => {
    const elapsedTime=clock.getElapsedTime()
    sizes.pixelRatio=Math.min(window.devicePixelRatio,2)
    material.uniforms.uResolution.value.set(sizes.width*sizes.pixelRatio,sizes.height*sizes.pixelRatio)
    
    displacement.raycaster.setFromCamera(displacement.screenCursor,camera)

    const intersections=displacement.raycaster.intersectObject(displacement.interactivePlane)
    
    if(intersections.length>0){
        const uv=intersections[0].uv;
        displacement.canvasCursor.x=uv.x*displacement.canvas.width;
        displacement.canvasCursor.y=(1.0-uv.y)*displacement.canvas.height;
        
    }
    //indah edahula cursor oda tail ku fade effect  add pandrom
    //source-over pota cursor oda tail fade aagirum , then canvas oda context draw pandrom
    displacement.context.globalCompositeOperation='source-over';
    displacement.context.globalAlpha=0.1;
    displacement.context.fillRect(0,0,displacement.canvas.width,displacement.canvas.height);

    //speed Alpha
    const cursorDistance=displacement.canvasCursorPrevious.distanceTo(displacement.canvasCursor)
    displacement.canvasCursorPrevious.copy(displacement.canvasCursor)
    const alpha=Math.min(cursorDistance*0.1,1.0);
    

    //glow part
    // ipo cursor ku tail irukadhu . 
    const glowsize= displacement.canvas.width*0.25;
    //lighten edhuku use pandrom na image oda square theriyama iruka.
    displacement.context.globalCompositeOperation='lighten';
    //cursor tail ku thirumba alpha value increase pnadrom.
    displacement.context.globalAlpha=alpha;
    //then image la cursor move aagum podhu secondary canvas la andha image cursor move aagura maathithiri move aagum.
    displacement.context.drawImage(
        displacement.interactiveImage,
        displacement.canvasCursor.x - glowsize*0.5,
        displacement.canvasCursor.y - glowsize*0.5,
        glowsize,
        glowsize
    )

    displacement.canvasTexture.needsUpdate=true;


    orbitControls.update();
    renderer.render(scene, camera);
    window.requestAnimationFrame(nope);
}

nope();