uniform float uSize;
uniform vec2 uResolution;
uniform float uProgress;

attribute float aSize;
attribute float aSizeTwinkling;


float remap(float value,float originalMin,float originalMax,float targetMin,float targetMax){
    return (value-originalMin)/(originalMax-originalMin)*(targetMax-targetMin)+targetMin;
}

void main() {
    float progress=uProgress*aSizeTwinkling;

    vec3 newPosition=position;

    //explosion
    float explotion=remap(progress,0.0,0.1,0.0,1.0);
    explotion=clamp(explotion,0.0,1.0);
    explotion=1.0-pow(1.0-explotion,3.0);
    newPosition*=explotion;
    
    //falling
    float falling=remap(progress,0.0,1.0,0.0,1.0);
    falling=clamp(falling,0.0,1.0);
    falling=1.0-pow(1.0-falling,3.0);
    newPosition.y-=falling*0.2;

    //sizings
    float openingSize=remap(progress,0.0,0.125,0.0,1.0);
    float closingSize=remap(progress,0.125,1.0,1.0,0.0);
    float sizings=min(openingSize,closingSize);
    sizings=clamp(sizings,0.0,1.0);

    //twinkling
    float twinkling=remap(progress,0.2,0.8,0.0,1.0);
    twinkling=clamp(twinkling,0.0,1.0);
    float sizeTwinkling=sin(progress*30.0)*0.5+0.5;
    sizeTwinkling=1.0-twinkling * sizeTwinkling;
    
    vec4 modelPosition=modelMatrix*vec4(newPosition,1.0);
    vec4 viewPosition=viewMatrix*modelPosition;
    gl_Position = projectionMatrix*viewPosition;
    gl_PointSize = uSize*uResolution.y*aSize * sizings*sizeTwinkling;
    gl_PointSize*=1.0/ - viewPosition.z;

    if(gl_PointSize<1.0){
        gl_Position=vec4(9999.9);
    }
}
