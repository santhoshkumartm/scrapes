#include ./simplexNoise4d.glsl

attribute vec4 tangent;

float getWobble(vec3 position){
    return simplexNoise4d(
        vec4(
            position, //xyz
            0.0 //w
        )
    );
}

void main(){

    vec3 bitangent=cross(normal,tangent.xyz);

    //neighbours
    float shift=0.01;
    vec3 positionA= csm_Position+tangent.xyz*shift;
    vec3 positionB= csm_Position+bitangent*shift;

    float wobble=getWobble(csm_Position);
    csm_Position+=normal*wobble;

    positionA+=getWobble(positionA)*normal;
    positionB+=getWobble(positionB)*normal;

    vec3 toA=normalize(positionA-csm_Position);
    vec3 toB=normalize(positionB-csm_Position);
    csm_Normal=cross(toA,toB);
    csm_Normal=normalize(csm_Normal);
}