uniform vec2 uResolution;
uniform sampler2D uTexture;
uniform sampler2D uDisplacementTexture;

varying vec3 vColor;

attribute float aIntensity;
attribute float aAngle;

void main(){

    vec3 newPosition=position;

    //canvas la white aa thriyura part r channela la varum andha edathula irukura particles a move pandrom.
    float displacementIntensity=texture(uDisplacementTexture,uv).r;
    displacementIntensity=smoothstep(0.1,0.3,displacementIntensity);

    //idhu new effect uh
    // newPosition.x+=displacementIntensity*0.3;

    vec3 displacement=vec3(
        cos(aAngle)*0.2,
        sin(aAngle)*0.2 ,
        1.0
    );

    //idhum same effect maathiri than
    // newPosition+=displacement*displacementIntensity;
    displacement=normalize(displacement);
    displacement*=displacementIntensity;
    displacement*=3.0;
    displacement*=aIntensity;
    newPosition+=displacement;
     

    vec4 modelPosition=modelMatrix*vec4(newPosition,1.0);
    vec4 viewPosition= viewMatrix*modelPosition;
    gl_Position=projectionMatrix*viewPosition;


    float textureIntensity=texture(uTexture,uv).r;

    gl_PointSize= 0.15 *uResolution.y * textureIntensity;
    gl_PointSize*=(1.0 / -viewPosition.z);

    vColor=vec3(pow(textureIntensity,2.0));  
    
}