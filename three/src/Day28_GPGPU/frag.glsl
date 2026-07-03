
varying vec3 vColor;

void main(){
    vec3 color=vColor;
    vec2 uv=gl_PointCoord;

    // float distanceFromCenter=length(gl_PointCoord-0.5);
    float distanceFromCenter=distance(uv,vec2(0.5));

    if(distanceFromCenter>0.5){
        discard;
    }

    gl_FragColor=vec4(color,1.0);

    #include <tonemapping_fragment>
    #include <colorspace_fragment>
}