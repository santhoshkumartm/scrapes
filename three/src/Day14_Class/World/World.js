import Main from "../main.js";
import Environment from "./Environment.js";
import * as THREE from 'three'
export default class World{
    constructor(){
        this.experience=new Main()
        this.scene=this.experience.scene
        this.resources=this.experience.resources

        const testMesh=new THREE.Mesh(
            new THREE.BoxGeometry(1,1,1),
            new THREE.MeshStandardMaterial({color:0xffffff})
        )

        this.scene.add(testMesh)

        //waiting for resources to be loaded
        this.resources.on('ready',()=>{
            console.log('ready')

            //after resources are loaded the environment created
            this.environment=new Environment()
        })

    }
}