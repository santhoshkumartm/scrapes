import Sizes from './sizes.js'
import Time from './Time.js'
import Camera from './Camera.js'
import Renderer from './Renderer.js'
import World from './World/World.js'
import Resources from './Resources.js'
import sources from './sources.js'

import * as THREE from 'three'
let instance=null
export default class Main{
    constructor(_canvas){
        // Check if instance already exists
        if(instance){
            return instance
        }
        
        // Set up instance first
        instance=this
        this.canvas=_canvas
        this.scene=new THREE.Scene()
        this.time=new Time()
        this.sizes=new Sizes()
        this.sources=sources
        this.resources=new Resources(this.sources)
        
        // Initialize components after instance is set up
        this.camera=new Camera()
        this.renderer=new Renderer()
        this.world=new World()
        
        this.sizes.on('resize',()=>{
            this.resize()
        })
        this.time.on('tick',()=>{
            this.update()
        })
    }
    resize(){
        this.camera.resize()
        this.renderer.resize()
    }
    update(){
        this.camera.update()
        this.renderer.update()
    }

    destroy(){
        this.sizes.off('resize')
        this.time.off('tick')

        this.scene.traverse((child)=>{
            if(child instanceof THREE.Mesh){
                child.geometry.dispose()
                
                for (const key in child.material) {
                    const value=child.material[key]
                    if(value && typeof value.dispose==='function'){
                        value.dispose()
                    }
                }
            }
        })

        this.camera.controls.dispose()
        this.renderer.instance.dispose()
    }
}

// console.log(main.sizes)