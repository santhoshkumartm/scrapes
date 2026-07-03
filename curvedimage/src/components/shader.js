export const vertex = `
    varying vec2 vUv;
    uniform vec2 uDelta;
    float Pi=3.1415926535897932384626433832795;
    void main(){
        vUv=uv;
        vec3 newPosition=position;
        newPosition.x+=sin(uv.y*Pi) * uDelta.x * .0005;
        newPosition.y+=sin(uv.x*Pi) * uDelta.y * .0005;
        gl_Position=projectionMatrix * modelViewMatrix * vec4(newPosition,1.0);
    }
`;

export const fragment = `
    uniform sampler2D uTexture;
    uniform float uOpacity;
    varying vec2 vUv;
    void main(){
        vec3 texture=texture2D(uTexture,vUv).rgb;
        gl_FragColor=vec4(texture,uOpacity);
    }
`

