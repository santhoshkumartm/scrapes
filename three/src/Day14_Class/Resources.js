import Main from "./main.js";
import * as THREE from 'three'
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import EventEmitter from "./EventEmitter.js";

export default class Resources extends EventEmitter{
    constructor(_sources){
        super()
        this.experience=new Main()
        this.sources=_sources
        // console.log(this.sources)

        this.items={}
        this.toLoad=this.sources.length
        this.loaded=0

        this.setLoaders()
        this.startLoading()
    }

    setLoaders(){
        this.loaders={}
        this.loaders.cubeTextureLoader=new THREE.CubeTextureLoader()
        this.loaders.textureLoader=new THREE.TextureLoader()
        this.loaders.gltfLoader=new GLTFLoader()
    }
    startLoading(){
        for(const source of this.sources){
            if( source.type==='glTF'){
                this.loaders.gltfLoader.load(
                    source.path,
                    (gltf)=>{
                        this.sourceLoaded(source,gltf)
                    }
                )
            }
            else if( source.type==='cubeMapTexture'){
                this.loaders.cubeTextureLoader.load(
                    source.path,
                    (cubeMap)=>{
                        this.sourceLoaded(source,cubeMap)
                    }
                )
            }
            else if( source.type==='texture'){
                this.loaders.textureLoader.load(
                    source.path,
                    (texture)=>{
                        this.sourceLoaded(source,texture)
                    }
                )
            }
        }
    }

    sourceLoaded(source,file){
        this.items[source.name]=file
        this.loaded++
        if(this.loaded===this.toLoad){
            this.trigger('ready')
        }
    }


}