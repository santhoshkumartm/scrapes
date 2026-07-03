

varying vec2 vUv;
uniform float uTime;
varying vec3 vPosition;
varying vec3 vNormal;
uniform vec3 uColor;

void main()
{
    vec3 normal=normalize(vNormal);

    if(!gl_FrontFacing)
        normal*=-1.0;

    float color=mod(vPosition.y*20.0 - uTime,1.0);
    color=pow(color,3.0);
    vec3 viewDirection=normalize(vPosition-cameraPosition);

    float fresnel=dot(viewDirection,normal)+1.0;
    fresnel=pow(fresnel,2.0);

    //falloff - fading out the outer edge of the element
    float falloff=smoothstep(0.8,0.0,fresnel);

    float holographic=color*fresnel;
    holographic+=fresnel*1.25;
    holographic*=falloff;
    
    gl_FragColor=vec4(uColor,holographic);
    // gl_FragColor=vec4(vNormal,1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
}
