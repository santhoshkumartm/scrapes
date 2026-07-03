import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import {GUI} from 'lil-gui'
import vertexShader from './vertex.glsl'
import fragmentShader from './frag.glsl'
import gsap from "gsap";
import { Sky } from "three/examples/jsm/objects/Sky.js";



const canvas = document.getElementById('canvas')
const sizes = {
    width: window.innerWidth,
    height: window.innerHeight,
}
sizes.resolution=new THREE.Vector2(sizes.width,sizes.height)
const scene = new THREE.Scene();
const textureLoader=new THREE.TextureLoader()

const textures=[
    textureLoader.load('/fireworks/1.png'),
    textureLoader.load('/fireworks/2.png'),
    textureLoader.load('/fireworks/3.png'),
    textureLoader.load('/fireworks/4.png'),
    textureLoader.load('/fireworks/5.png'),
    textureLoader.load('/fireworks/6.png'),
    textureLoader.load('/fireworks/7.png'),
    textureLoader.load('/fireworks/8.png'),
]

console.log(textures[7])




const count=100

const gui=new GUI()


//create fireworks
const createFireworks=(count,position,texture,radius,color)=>{
    const pointsArray=new Float32Array(count*3);
    const sizeArray=new Float32Array(count*1);
    const sizeTwinklingArray=new Float32Array(count*1);
    for(let i=0;i<count;i++){
        let i3=i*3

        const spherical=new THREE.Spherical(
            radius*(0.75+Math.random()*0.25),
            Math.random()*Math.PI,
            Math.random()*Math.PI*2
        )

        const position=new THREE.Vector3()
        position.setFromSpherical(spherical)

        pointsArray[i3]=position.x
        pointsArray[i3+1]=position.y
        pointsArray[i3+2]=position.z
        sizeArray[i]=Math.random()
        sizeTwinklingArray[i]=1.0+Math.random()
    }
    const geometry=new THREE.BufferGeometry();
    texture.flipY=false
    geometry.setAttribute('position',new THREE.Float32BufferAttribute(pointsArray,3))
    geometry.setAttribute('aSize',new THREE.Float32BufferAttribute(sizeArray,1))
    geometry.setAttribute('aSizeTwinkling',new THREE.Float32BufferAttribute(sizeTwinklingArray,1))
    const material=new THREE.ShaderMaterial({
        vertexShader:vertexShader,
        fragmentShader:fragmentShader,
        uniforms:{
            uSize:new THREE.Uniform(0.3),
            uResolution:new THREE.Uniform(sizes.resolution),
            uTexture:new THREE.Uniform(texture),
            uColor:new THREE.Uniform(color),
            uProgress:new THREE.Uniform(0),
        },
        transparent:true,
        depthWrite:false,
        blending:THREE.AdditiveBlending,
    })
    
    gui.add(material.uniforms.uSize,'value').min(0.1).max(10).step(0.1).name('size')
    gui.addColor(material.uniforms.uColor,'value').name('color')

    
    const fireworks=new THREE.Points(geometry,material)
    fireworks.position.copy(position)
    scene.add(fireworks)


    //dispose
    const destroy=()=>{
        console.log('destroyed')
        scene.remove(fireworks)
        geometry.dispose()
        material.dispose()
    }

    //animation
    gsap.to(material.uniforms.uProgress,{value:1,duration:3,ease:'linear',onComplete:destroy})
}



//createRandomFirework
const createRandomFirework=()=>{
    const randomCount=Math.round(200+Math.random()*400)
    const randomPosition=new THREE.Vector3(
        (Math.random()-.5)*2,
        Math.random(),
        (Math.random()-.5)*2
    )
    const randomRadius=0.5+Math.random()
    const randomTexture=textures[Math.floor(Math.random()*textures.length)]
    const randomColor=new THREE.Color()
    randomColor.setHSL(Math.random(),1,0.7)
    createFireworks(randomCount,randomPosition,randomTexture,randomRadius,randomColor)
}

//click
window.addEventListener('click',()=>{
    createRandomFirework()
})


const aspectRatio = sizes.width / sizes.height;
const camera = new THREE.PerspectiveCamera(75, aspectRatio, 0.1, 1000);
camera.position.set(0, 0, 5);

const renderer = new THREE.WebGLRenderer({ canvas: canvas });
renderer.setSize(sizes.width, sizes.height);
const orbitControls = new OrbitControls(camera, canvas);


window.addEventListener('resize', () => {
    sizes.width = window.innerWidth;
    sizes.height = window.innerHeight;
    sizes.resolution.set(sizes.width,sizes.height)

    camera.aspect = sizes.width / sizes.height;
    camera.updateProjectionMatrix();

    renderer.setSize(sizes.width, sizes.height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
})

const clock = new THREE.Clock()
const nope = () => {
    const elapsedTime=clock.getElapsedTime()
    window.requestAnimationFrame(nope);
    renderer.render(scene, camera);
    orbitControls.update();
}

nope();




//sky
const sky=new Sky()
sky.scale.setScalar(100)
sky.material.uniforms['turbidity'].value=10
sky.material.uniforms['rayleigh'].value=3
sky.material.uniforms['mieCoefficient'].value=0.1
sky.material.uniforms['mieDirectionalG'].value=0.95
sky.material.uniforms['sunPosition'].value.set(.3,-.038,-.95)
scene.add(sky)




sky.scale.setScalar( 450000 );
const sun = new THREE.Vector3();

const effectController = {
    turbidity: 10,
    rayleigh: 3,
    mieCoefficient: 0.005,
    mieDirectionalG: 0.7,
    elevation: 2,
    azimuth: 180,
    exposure: renderer.toneMappingExposure
};

function guiChanged() {

    const uniforms = sky.material.uniforms;
    uniforms[ 'turbidity' ].value = effectController.turbidity;
    uniforms[ 'rayleigh' ].value = effectController.rayleigh;
    uniforms[ 'mieCoefficient' ].value = effectController.mieCoefficient;
    uniforms[ 'mieDirectionalG' ].value = effectController.mieDirectionalG;

    const phi = THREE.MathUtils.degToRad( 90 - effectController.elevation );
    const theta = THREE.MathUtils.degToRad( effectController.azimuth );

    sun.setFromSphericalCoords( 1, phi, theta );

    uniforms[ 'sunPosition' ].value.copy( sun );

    renderer.toneMappingExposure = effectController.exposure;
    renderer.render( scene, camera );

}


gui.add( effectController, 'turbidity', 0.0, 20.0, 0.1 ).onChange( guiChanged );
gui.add( effectController, 'rayleigh', 0.0, 4, 0.001 ).onChange( guiChanged );
gui.add( effectController, 'mieCoefficient', 0.0, 0.1, 0.001 ).onChange( guiChanged );
gui.add( effectController, 'mieDirectionalG', 0.0, 1, 0.001 ).onChange( guiChanged );
gui.add( effectController, 'elevation', 0, 90, 0.1 ).onChange( guiChanged );
gui.add( effectController, 'azimuth', - 180, 180, 0.1 ).onChange( guiChanged );
gui.add( effectController, 'exposure', 0, 1, 0.0001 ).onChange( guiChanged );

guiChanged();



