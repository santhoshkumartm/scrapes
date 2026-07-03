#include ./simplexNoise4d.glsl


uniform float uTime;
uniform float uDeltaTime;
uniform sampler2D uParticlesTexture;
uniform sampler2D uBase;
uniform float uFlowFieldInfluence;
uniform float uFlowFieldStrength;

void main(){
    float time=uTime*0.2;
    vec2 uv=gl_FragCoord.xy/resolution.xy;
    vec4 particle=texture(uParticle,uv);
    vec4 base=texture(uBase,uv);


    if(particle.a >=1.0){

        //indha edathula en 0 a vitutu mod use pannom na ella particle kum  alpha value adhigama irukuradhala
        //particles ellam same time fade aagudhu, so naama aplha value areduce pandrom

        // particle.a=0.0;
        particle.a=mod(particle.a,1.0);
        particle.xyz=base.xyz;

    }
    else{


        //strength
        float strength=simplexNoise4d(
            vec4(
            base.xyz,
            time+1.0
            )
        );



        float influence=(uFlowFieldInfluence-0.5)*(-2.0);
        strength=smoothstep(influence,1.0,strength);

        vec3 flowField=vec3(
            simplexNoise4d(vec4(particle.xyz+0.0,time)),
            simplexNoise4d(vec4(particle.xyz+1.0,time)),
            simplexNoise4d(vec4(particle.xyz+2.0,time))
        );

        flowField=normalize(flowField);

        particle.xyz+=flowField*uDeltaTime*strength*uFlowFieldStrength;
        particle.a+=0.3*uDeltaTime;
    }


    gl_FragColor=particle;
}