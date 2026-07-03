varying vec2 vUv;
uniform float uTime;
varying vec3 vPosition;
varying vec3 vNormal;

float random (vec2 st) {
    return fract(sin(dot(st.xy,
                         vec2(12.9898,78.233)))*
        43758.5453123);
}

void main()
{
    vec4 newPosition=modelMatrix*vec4(position,1.0);

    //glitch
    float glitchTime=uTime-newPosition.y;
    float glitchStrength=sin(glitchTime)+sin(glitchTime*3.45)+sin(glitchTime*8.76);
    glitchStrength/=3.0;
    glitchStrength=smoothstep(0.3,1.0,glitchStrength);
    glitchStrength*=0.2;
    newPosition.x+=(random(newPosition.xz+uTime)-0.5)*glitchStrength;
    newPosition.z+=(random(newPosition.zx+uTime)-0.5)*glitchStrength;
    
    vec4 modelNormal=modelMatrix*vec4(normal,0.0);
    modelNormal=normalize(modelNormal);
    gl_Position=projectionMatrix*modelViewMatrix*newPosition;
    vUv=uv;
    vPosition=newPosition.xyz;
    vNormal=modelNormal.xyz;
}