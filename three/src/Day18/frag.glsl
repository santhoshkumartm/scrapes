varying vec3 vColor;

void main(){

    //diffuse point
    float strength=distance(gl_PointCoord,vec2(0.5));
    strength*=2.0;
    strength=1.0-strength;

    //light point
    // float strength=distance(gl_PointCoord,vec2(0.5));
    // strength=(1.0-strength);
    // strength=pow(strength,10.0);

    //final color
    vec3 color=mix(vColor,vec3(0.0),strength);

    gl_FragColor=vec4(color,1.0);
}
