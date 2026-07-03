

varying vec3 vColor;


void main(){

    // oru oru particles oda uv um get pandrom.
    vec2 uv=gl_PointCoord;


    //1. disatnce kandu pudikuraom particle oda center la irundhu.
    float distanceFromCenter=length(uv-vec2(0.5));

    // 2. particles a round shape la cut pandradhuku 
    // oru distanceFromCenter 0.5 ku mela irukanu check panni cut pandrom
    if(distanceFromCenter>0.5){
        // distanceFromCenter=1.0-step(0.5,distanceFromCenter);
        discard;
    }



    

    gl_FragColor=vec4(vColor,1.0);

    #include <tonemapping_fragment>
    #include <colorspace_fragment>

}