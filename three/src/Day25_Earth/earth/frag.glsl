

varying vec3 vPosition;
varying vec3 vNormal;
varying vec2 vUv;

uniform sampler2D uEarthDayTexture;
uniform sampler2D uEarthNightTexture;
uniform sampler2D uEarthSpecularCloudsTexture;
uniform vec3 uSunDirection;
uniform vec3 uDayLightColor;
uniform vec3 uTwilightLightColor;

void main(){
    vec3 viewDirection=normalize(vPosition-cameraPosition);
    vec3 normal=normalize(vNormal);
    vec3 color=vec3(vUv,1.0);

    float sunOrientation=dot(normal,uSunDirection);

    //textures
    vec3 dayTexture=texture2D(uEarthDayTexture,vUv).rgb;
    vec3 nightTexture=texture2D(uEarthNightTexture,vUv).rgb;
    vec3 specularCloudsTexture=texture2D(uEarthSpecularCloudsTexture,vUv).rgb;
    
    //fresnel
    float fresnel=dot(viewDirection,normal)+1.0;
    fresnel=pow(fresnel,2.0);

    //mix
    float dayMix=smoothstep(-0.25,0.5,sunOrientation);
    float cloudMix= smoothstep(0.5,1.0,specularCloudsTexture.g);
    float atmosphereDayMix=smoothstep(-0.5,1.0,sunOrientation);
    vec3 atmosphereColor=mix(uTwilightLightColor,uDayLightColor,atmosphereDayMix);

    //specular
    vec3 reflection=reflect(-uSunDirection,normal);
    float specular=-dot(reflection,viewDirection);
    specular=max(0.0,specular);
    specular=pow(specular,32.0);

    color=mix(nightTexture,dayTexture,dayMix);
    cloudMix*=dayMix;
    
    color=mix(color,vec3(1.0),cloudMix);

    color=mix(color,atmosphereColor,fresnel*atmosphereDayMix);

    //specular color
    vec3 specularColor=mix(vec3(1.0),atmosphereColor,fresnel);
    specular*=specularCloudsTexture.r;

    color+=specular*specularColor;

    gl_FragColor=vec4(color,1.0);

    #include <colorspace_fragment>
    #include <tonemapping_fragment>
}
