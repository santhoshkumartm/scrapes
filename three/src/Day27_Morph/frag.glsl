
varying vec3 vColor;
void main(){
    vec3 color=vColor;
    vec2 uv=gl_PointCoord;
    float distanceFromcenter=distance(uv,vec2(0.5));
    float alpha=0.05/distanceFromcenter-0.1;

    color*=alpha;

    gl_FragColor=vec4(color,1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
}