//point Light
vec3 pointLight(vec3 lightColor,float lightIntensity,vec3 lightPosition,vec3 normal,vec3 viewDirection,float specularPower,vec3 position,float lightDecay){
    vec3 lightDelta=lightPosition-position;
    float lightDistance=length(lightDelta);
    vec3 lightDirection=normalize(lightDelta);
    vec3 lightReflection=reflect(-lightDirection,normal);


    float shading=dot(normal,lightDirection);
    shading=max(0.0,shading);

    //specular
    float specular= -dot(lightReflection,viewDirection);
    specular=max(0.0,specular);
    specular=pow(specular,specularPower);

    //decay
    float decay=1.0-lightDistance*lightDecay;
    
    // return vec3(specular);
    return lightColor*lightIntensity*decay*(shading+specular);

    // return lightColor*lightIntensity*max(dot(vNormal,lightDirection),0.0);
}
