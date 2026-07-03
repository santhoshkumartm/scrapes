import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { GUI } from 'lil-gui'
import * as CANNON from "cannon-es";
const canvas = document.getElementById('canvas')
const gui = new GUI()
const sizes = {
    width: window.innerWidth,
    height: window.innerHeight
}

const objectMesh = []
const scene = new THREE.Scene();

//sound
const hitSound = new Audio('/sounds/hit.mp3')
const playAudio = (collision) => {
    const impactStrength = collision.contact.getImpactVelocityAlongNormal()
    if (impactStrength > 1.5) {
        hitSound.volume = Math.random()
        hitSound.currentTime = 0
        hitSound.play()
    }
}



//canon
const world = new CANNON.World();
world.gravity.set(0, -9.81, 0);
world.broadphase = new CANNON.SAPBroadphase(world)
world.allowSleep = true

//a way to apply physics
// const sphereShape = new CANNON.Sphere(0.3);
// const sphere1Material=new CANNON.Material('plastic')
// const body = new CANNON.Body({
//     mass: 1,
//     position: new CANNON.Vec3(0, 1, 0),
//     shape: sphereShape,
//     material:sphere1Material
// });
body.applyForce(new CANNON.Vec3(150,0,0),new CANNON.Vec3(0,0,0))
// world.addBody(body);


//create sphere function
const sphereGeometry = new THREE.SphereGeometry(1, 32, 16)
const spheresMaterial = new THREE.MeshStandardMaterial({
    metalness: 0.3,
    roughness: 0.4
})
const createSphere = (radius, position) => {
    const sphere = new THREE.Mesh(sphereGeometry, spheresMaterial)
    sphere.position.copy(position)
    sphere.scale.set(radius, radius, radius)
    sphere.castShadow = true
    scene.add(sphere)

    const shape = new CANNON.Sphere(radius)
    const defaultMaterial = new CANNON.Material('default');
    const body = new CANNON.Body({
        mass: 1,
        position: new CANNON.Vec3(0, 3, 0),
        shape,
        material: defaultMaterial
    })
    body.position.copy(position)
    //sound
    body.addEventListener('collide', playAudio)

    world.addBody(body)

    //push into the object
    objectMesh.push({
        sphere,
        body
    })
}

createSphere(.5, { x: 0, y: 3, z: 0 })

//debugObject

const debugObject = {}

debugObject.createSphere = () => {
    createSphere(
        Math.random() * .3,
        {
            x: (Math.random() - .5) * 3,
            y: 3,
            z: (Math.random() - .5) * 3
        }
    )
}
gui.add(debugObject, 'createSphere')


//create box function
const boxGeometry = new THREE.BoxGeometry(1, 1, 1)
const boxMaterial = new THREE.MeshStandardMaterial({
    metalness: .3,
    roughness: .4
})

const createBox = (width, height, depth, position) => {
    const box = new THREE.Mesh(boxGeometry, boxMaterial)
    box.position.copy(position)
    box.castShadow = true
    box.scale.set(width, height, depth)
    scene.add(box)

    const shape = new CANNON.Box(new CANNON.Vec3(width / 2, height / 2, depth / 2));
    const defaultMaterial = new CANNON.Material('default')
    const body = new CANNON.Body({
        mass: 1,
        material: defaultMaterial,
        shape,
        position: new CANNON.Vec3(0, 3, 0)
    })
    body.position.copy(position)
    //sound
    body.addEventListener('collide', playAudio)
    world.addBody(body)

    //push into the object
    objectMesh.push({
        box,
        body
    })
}

createBox(.5, .5, .5, { x: 0, y: 3, z: 0 })

//debugObject
debugObject.createBox = () => {
    createBox(
        (Math.random()),
        (Math.random()),
        (Math.random()),
        {
            x: (Math.random() - .5) * 3,
            y: 5,
            z: (Math.random() - .5) * 3
        }
    )
}
gui.add(debugObject, 'createBox')

debugObject.reset = () => {
    for(const object of objectMesh){
        // Remove physics body
        object.body.removeEventListener('collide', playAudio)
        world.removeBody(object.body)
        // Remove mesh from scene
        if (object.sphere) {
            scene.remove(object.sphere)
            if (object.sphere.geometry) object.sphere.geometry.dispose();
            if (object.sphere.material) object.sphere.material.dispose();
        }
        if (object.box) {
            scene.remove(object.box)
            if (object.box.geometry) object.box.geometry.dispose();
            if (object.box.material) object.box.material.dispose();
        }
    }
    // Clear the array
    objectMesh.length = 0
}

gui.add(debugObject,'reset')

//create floor
const floorMaterial = new CANNON.Material('concrete')
const floorShape = new CANNON.Plane(5, 5)
const floorBody = new CANNON.Body({
    mass: 0,
    position: new CANNON.Vec3(0, 0, 0),
    shape: floorShape,
    material: floorMaterial
})
floorBody.quaternion.setFromAxisAngle(new CANNON.Vec3(1, 0, 0), -Math.PI * .5)
world.addBody(floorBody)

// const contactMaterial = new CANNON.ContactMaterial(defaultMaterial, floorMaterial, {
//     friction: 0.1,
//     restitution: 0.7
// })
// world.addContactMaterial(contactMaterial)


// const material = new THREE.MeshBasicMaterial({

// });
const material = new THREE.MeshStandardMaterial({
    metalness: 0.5,
    roughness: 0.5
});
const sphereMaterial = new THREE.MeshStandardMaterial({
    metalness: .3,
    roughness: .4
});

//mesh
const plane = new THREE.Mesh(new THREE.PlaneGeometry(5, 5, 10, 10), material)
// const sphere = new THREE.Mesh(new THREE.SphereGeometry(.3, 32, 16), sphereMaterial)

//positions
plane.rotation.x = -Math.PI * .5
plane.position.set(0, 0, 0)
plane.castShadow = true

plane.receiveShadow = true
// sphere.position.set(0, 1, 0)

//scene

scene.add(plane);

//camera
const aspectRatio = sizes.width / sizes.height;
const camera = new THREE.PerspectiveCamera(75, aspectRatio, 0.1, 1000);
camera.position.set(1, 2, 3);

//renderer
const renderer = new THREE.WebGLRenderer({ canvas: canvas });
renderer.setSize(sizes.width, sizes.height);
const orbitControls = new OrbitControls(camera, canvas);

//lights
const ambientLight = new THREE.AmbientLight(0xffffff, .4)
const directionLight = new THREE.DirectionalLight(0xffffff, 1)
directionLight.position.set(2, 2, 0)
directionLight.castShadow = true
directionLight.shadow.mapSize.set(1024, 1024)
scene.add(ambientLight, directionLight)

//gui

gui.add(ambientLight, 'intensity', 0, 10, 0.01)
gui.add(directionLight, 'intensity', 0, 10, 0.01)
gui.add(sphereMaterial, 'metalness', 0, 1, 0.01)
gui.add(sphereMaterial, 'roughness', 0, 1, 0.01)

//resize
window.addEventListener('resize', () => {
    sizes.width = window.innerWidth;
    sizes.height = window.innerHeight;
    camera.aspect = sizes.width / sizes.height;
    camera.updateProjectionMatrix();

    renderer.setSize(sizes.width, sizes.height);

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
})


//animate
const clock = new THREE.Clock()
let previousTime = 0
const nope = () => {
    const elapsedTime = clock.getElapsedTime()
    const deltaTime = elapsedTime - previousTime

    //update physics world
    world.step(1 / 60, deltaTime, 3)

    for (const objects of objectMesh) {
        if (objects.sphere) {
            objects.sphere.position.copy(objects.body.position)
            objects.sphere.quaternion.copy(objects.body.quaternion)
        }
        if (objects.box) {
            objects.box.position.copy(objects.body.position)
            objects.box.quaternion.copy(objects.body.quaternion)
        }
    }

    //connect physics world positions to the three.js world
    // body.applyForce(new CANNON.Vec3(-.5,0,0),body.position)
    // sphere.position.x=body.position.x
    // sphere.position.y=body.position.y
    // sphere.position.z=body.position.z

    previousTime = elapsedTime
    window.requestAnimationFrame(nope);
    renderer.shadowMap.enabled = true
    renderer.shadowMap.type = THREE.PCFSoftShadowMap
    renderer.render(scene, camera);
    orbitControls.update();
}

nope();