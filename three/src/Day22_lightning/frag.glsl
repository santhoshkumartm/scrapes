uniform vec3 uColor;

varying vec3 vNormal;
varying vec3 vPosition;



//Ambient Light
vec3 ambientLight(vec3 lightColor,float lightIntensity){
    return lightColor*lightIntensity;
}


//Directional Light
vec3 directionalLight(vec3 lightColor,float lightIntensity,vec3 lightPosition,vec3 normal,vec3 viewDirection,float specularPower){
    vec3 lightDirection=normalize(lightPosition);
    vec3 lightReflection=reflect(-lightDirection,normal);


    float shading=dot(normal,lightDirection);
    shading=max(0.0,shading);

    //specular
    float specular= -dot(lightReflection,viewDirection);
    specular=max(0.0,specular);
    specular=pow(specular,specularPower);
    // return vec3(specular);
    return lightColor*lightIntensity*(shading+specular);

    // return lightColor*lightIntensity*max(dot(vNormal,lightDirection),0.0);
}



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


void main(){
    vec3 color=uColor;
    vec3 normal=normalize(vNormal);
    vec3 viewDirection=normalize(vPosition-cameraPosition);
    vec3 light=vec3(0.0);
    float specularPower=20.0;
    float lightDecay=0.25;


    light+=ambientLight(
        vec3(1.0),  //lightColor
        0.03         //lightIntensity
    );


    light+=directionalLight(
        vec3(1.0,1.0,1.0),      //lightColor
        1.0,                   //lightIntensity
        vec3(0.0,0.0,3.0),       //lightPosition
        normal ,            //normal
        viewDirection ,   //viewDirection
        specularPower
    );


    light+=pointLight(
        vec3(1.0,0.1,0.1),      //lightColor
        3.0,                    //lightIntensity
        vec3(0.0,2.5,0.0),      //lightPosition
        normal ,                //normal
        viewDirection ,         //viewDirection
        specularPower,          //specularPower
        vPosition,              //position
        lightDecay              //lightDecay
    );
   
    light+=pointLight(
        vec3(0.1,1.0,0.5),      //lightColor
        3.0,                    //lightIntensity
        vec3(2.0,2.0,2.0),      //lightPosition
        normal ,                //normal
        viewDirection ,         //viewDirection
        specularPower,          //specularPower
        vPosition,              //position
        lightDecay              //lightDecay
    );


    color*=light;
    gl_FragColor=vec4(color,1.0);

    #include <tonemapping_fragment>
    #include <colorspace_fragment>

}