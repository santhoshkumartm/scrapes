varying vec2 vUv;
uniform sampler2D uPerlinTexture;
uniform float uTime;

void main(){
    vec2 perlinuv=vUv;
    perlinuv.x*=0.5;
    perlinuv.y*=0.3;
    perlinuv.y-=uTime*0.03;
    float perlinColor=texture(uPerlinTexture,perlinuv).r;
    perlinColor=smoothstep(0.4,1.0,perlinColor);
    

    // perlinColor=1.0;
    perlinColor*=smoothstep(0.0,0.1,vUv.x);
    perlinColor*=smoothstep(1.0,0.9,vUv.x);
    perlinColor*=smoothstep(0.0,0.1,vUv.y);
    perlinColor*=smoothstep(1.0,0.4,vUv.y);


    gl_FragColor=vec4(0.6,0.3,0.2,perlinColor);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>

}