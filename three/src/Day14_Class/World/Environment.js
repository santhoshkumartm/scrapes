import Main from "../main.js";
import * as THREE from 'three'
export default class Environment {
    constructor() {
        this.experience = new Main()
        this.scene = this.experience.scene
        this.resources=this.experience.resources

        this.setSunLight()
        this.setEnvironment()

    }
    setSunLight() {
        // const ambientLight = new THREE.AmbientLight(0xffffff, .5)
        this.sunLight = new THREE.DirectionalLight(0xffffff, 1.5)
        this.sunLight.castShadow=true
        this.sunLight.shadow.mapSize.set(1024,1024)
        this.sunLight.shadow.camera.far=15
        this.sunLight.shadow.normalBias=0.05
        this.sunLight.position.set(1, 2, 3)
        this.scene.add(this.sunLight)

    }

    setEnvironment(){
        this.environmentMap={}
        this.environmentMap.intensity=.4
        this.environmentMap.texture=this.resources.items.environmentMap
        this.environmentMap.texture.colorSpace=THREE.SRGBColorSpace
        this.scene.background=this.environmentMap.texture
        this.scene.environment=this.environmentMap.texture
    }
}