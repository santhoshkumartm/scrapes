

varying vec3 vPosition;
varying vec3 vNormal;
varying vec2 vUv;

void main(){
    vec4 modelPosition=modelMatrix*vec4(position,1.0);
    vec4 viewPosition=viewMatrix*modelPosition;
    
    gl_Position=projectionMatrix*viewPosition;
    
    vec3 modelNormal=(modelMatrix*vec4(normal,0.0)).xyz;

    vPosition=modelPosition.xyz;
    vNormal=modelNormal;
    vUv=uv;
}