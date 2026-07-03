
uniform vec3 uColor;
uniform vec2 uResolution;
uniform float uShadowRepetitions;
uniform vec3 uShadowColor;
uniform vec3 uLightColor;
uniform float uLightRepetitions;

varying vec3 vNormal;
varying vec3 vPosition;

#include ./includes/ambientLight.glsl
#include ./includes/directionalLight.glsl
#include ./includes/pointLight.glsl


vec3 halftone(
    vec3 color,
    float repetitions,
    vec3 direction,
    float low,
    float high,
    vec3 pointColor,
    vec3 normal
)
{
    float intensity = dot(normal,direction);
    intensity= smoothstep(low,high,intensity);

    vec2 uv=gl_FragCoord.xy/uResolution.y;
    uv*=repetitions;
    uv=mod(uv,1.0);


    float point=distance(uv,vec2(0.5));
    point=1.0-step(0.5*intensity,point);

    return mix(color,pointColor,point);

}

void main(){
    vec3 viewDirection=normalize(vPosition-cameraPosition);
    vec3 color=uColor;
    vec3 normal=normalize(vNormal);
    vec3 light=vec3(0.0);
    float repetitions=uShadowRepetitions;
    vec3 direction= vec3(0.0,-1.0,0.0);
    float low=-0.8;
    float high=1.5;
    vec3 pointColor=uShadowColor;

    light+=ambientLight(
        vec3(1.0),
        0.5
    );

    light+=directionalLight(
        vec3(1.0),
        1.0,
        vec3(1.0,1.0,0.0),
        normal,
        viewDirection,
        20.0
    );


    color*=light;

    //dark
    color=halftone(
        color,
        repetitions,
        direction,
        low,
        high,
        pointColor,
        normal
    );
    
    //light
    color=halftone(
        color,
        uLightRepetitions,
        vec3(1.0,1.0,0.0),
        0.5,
        1.5,
        uLightColor,
        normal
    );

    

    
    gl_FragColor=vec4(color,1.0);
}