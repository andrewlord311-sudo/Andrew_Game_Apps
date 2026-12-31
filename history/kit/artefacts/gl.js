/* Artefact room: draws one object with light and shade (WebGL 2, no libraries).
   An object is {parts:[{mesh, colour (canvas), data (canvas: red = height, green = shine, grey 128 = flat),
   grain, mottle, speck, bump, rough, metal, planar}]}. HD.gl(canvas).show(object, view) */
(function () {
  var HD = window.HD;
  var VS = '#version 300 es\nlayout(location=0) in vec3 p; layout(location=1) in vec3 n; layout(location=2) in vec2 t; layout(location=3) in vec4 c;\nuniform mat4 uProj; uniform mat3 uRot; uniform vec3 uMove;\nout vec3 vP, vN, vO, vON; out vec2 vT; out vec4 vC;\nvoid main(){ vO=p; vON=n; vP=uRot*p+uMove; vN=uRot*n; vT=t; vC=c; gl_Position=uProj*vec4(vP,1.0); }';
  var FS = `#version 300 es
precision highp float; precision highp sampler3D;
in vec3 vP, vN, vO, vON; in vec2 vT; in vec4 vC; out vec4 o;
uniform sampler2D uCol, uDat; uniform sampler3D uNoise; uniform mat3 uRot;
uniform float uGrain, uMottle, uSpeck, uBump, uNoiseBump, uRough, uMetal, uPlanar, uAxis, uWood;
float nz(vec3 q){ return texture(uNoise, q/64.0).r*2.0-1.0; }
float fbm(vec3 q){ return nz(q)*.55 + nz(q*2.13+7.1)*.3 + nz(q*4.41+3.7)*.15; }
float grainH(vec3 q){ return fbm(q*uGrain) + max(0.0, nz(q*uGrain*2.7+11.0)-.45)*uSpeck*2.0 - max(0.0, nz(q*uGrain*1.9+31.0)-.5)*uSpeck*2.4; }
void main(){
  vec2 uv = vT;
  if (uPlanar > 0.0) {
    float side = uAxis < .5 ? vON.y : uAxis < 1.5 ? vON.z : vON.x;
    float back = side < -.15 ? 1.0 : 0.0;
    vec2 pl = uAxis < .5 ? vec2(vO.x, vO.z) : uAxis < 1.5 ? vec2(back > .5 ? -vO.x : vO.x, -vO.y) : vec2(back > .5 ? vO.z : -vO.z, -vO.y);
    uv = vec2((pl.x/uPlanar+.5)*.5 + back*.5, pl.y/uPlanar+.5);
  }
  vec3 N = normalize(vN); if (!gl_FrontFacing) N = -N;
  // bumps painted in the height picture
  vec3 dp1 = dFdx(vP), dp2 = dFdy(vP); vec2 du1 = dFdx(uv), du2 = dFdy(uv);
  vec3 d2 = cross(dp2, N), d1 = cross(N, dp1); vec3 T = d2*du1.x + d1*du2.x, B = d2*du1.y + d1*du2.y;
  float m = max(dot(T,T), dot(B,B));
  vec2 ts = 1.0/vec2(textureSize(uDat,0));
  float hx = texture(uDat, uv+vec2(ts.x,0)).r - texture(uDat, uv-vec2(ts.x,0)).r;
  float hy = texture(uDat, uv+vec2(0,ts.y)).r - texture(uDat, uv-vec2(0,ts.y)).r;
  if (m > 1e-16) { float s = inversesqrt(m); N = normalize(N - uBump*(hx*T + hy*B)*s); }
  // fine grain of the material, solid all the way through, so it never stretches or joins badly
  vec3 q = vO; float e = .25/uGrain; float h0 = grainH(q);
  vec3 g = vec3(grainH(q+vec3(e,0,0))-h0, grainH(q+vec3(0,e,0))-h0, grainH(q+vec3(0,0,e))-h0);
  vec3 gw = uRot*g; N = normalize(N - uNoiseBump*(gw - N*dot(gw,N)));
  vec4 dat = texture(uDat, uv);
  vec3 alb = pow(texture(uCol, uv).rgb * vC.rgb, vec3(2.2));
  float mot = fbm(q*2.3+19.0)*.65 + fbm(q*7.0)*.35;
  alb *= 1.0 + mot*uMottle;
  alb *= mix(vec3(1.0), vec3(1.08,.97,.86), clamp(fbm(q*1.4+40.0)*1.5,0.0,1.0)*uMottle);
  alb *= 1.0 + (max(0.0,nz(q*uGrain*2.7+11.0)-.45)*1.6 - max(0.0,nz(q*uGrain*1.9+31.0)-.5)*2.2)*uSpeck*.9;
  if (uWood > 0.0) { float rg = fract(length(q.yz + vec2(nz(q*1.1+5.0), nz(q*1.1+9.0))*.14)*13.0 + nz(vec3(q.x*.8, q.y*7.0, q.z*7.0))*.7); alb *= 1.0 - uWood*smoothstep(.45,.85,rg)*(1.0-smoothstep(.85,1.0,rg)); }
  float rough = clamp(uRough - (dat.g-.5) + fbm(q*9.0)*.1, .12, 1.0);
  float ao = vC.a;
  vec3 V = normalize(-vP);
  vec3 F0 = mix(vec3(.04), alb, uMetal);
  vec3 dif = alb*(1.0-uMetal*.82);
  vec3 sum = vec3(0.0);
  vec3 L[3] = vec3[3](normalize(vec3(-.55,.65,.55)), normalize(vec3(.85,.1,.45)), normalize(vec3(.35,.55,-.75)));
  vec3 C[3] = vec3[3](vec3(2.5,2.3,2.0), vec3(.45,.55,.75), vec3(1.3,1.1,.9));
  for (int i=0;i<3;i++){
    float nl = max(dot(N,L[i]),0.0), wrap = max((dot(N,L[i])+.25)/1.25, 0.0);
    vec3 H = normalize(L[i]+V); float a = rough*rough, nh = max(dot(N,H),0.0), dd = nh*nh*(a*a-1.0)+1.0;
    float D = a*a/(3.1416*dd*dd); vec3 F = F0 + (1.0-F0)*pow(1.0-max(dot(V,H),0.0),5.0);
    sum += C[i]*(dif*wrap*mix(1.0,ao,.5) + F*min(D,30.0)*nl*.28*ao);
  }
  // the room around it: soft light from above, a warm table below, a window for shiny things
  vec3 R = reflect(-V,N);
  vec3 amb = mix(vec3(.13,.09,.07), vec3(.34,.36,.42), N.y*.5+.5);
  vec3 env = mix(vec3(.10,.07,.05), vec3(.55,.56,.62), smoothstep(-.6,.8,R.y)) + vec3(1.5,1.4,1.25)*pow(max(dot(R,normalize(vec3(-.5,.55,.65))),0.0), mix(40.0,4.0,rough)) + vec3(.6,.65,.8)*pow(max(dot(R,normalize(vec3(.9,.1,.3))),0.0),8.0);
  sum += (dif*amb*1.5 + F0*env*(1.0-rough*.6)*(.35+uMetal*.65))*ao;
  sum = sum/(1.0+sum*.22);
  vec3 col = pow(sum, vec3(1.0/2.2)) + (fract(sin(dot(gl_FragCoord.xy, vec2(12.99,78.23)))*43758.5)-.5)/255.0;
  o = vec4(col, 1.0);
}`;
  HD.gl = function (canvas) {
    var gl = canvas.getContext('webgl2', { alpha: true, antialias: true, premultipliedAlpha: true }); if (!gl) return null;
    function shader(type, src) { var s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(s)); return s; }
    var U = {}, prog;
    function start() {
      prog = gl.createProgram(); gl.attachShader(prog, shader(gl.VERTEX_SHADER, VS)); gl.attachShader(prog, shader(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(prog); if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) console.error(gl.getProgramInfoLog(prog)); gl.useProgram(prog);
      ['uProj', 'uRot', 'uMove', 'uCol', 'uDat', 'uNoise', 'uGrain', 'uMottle', 'uSpeck', 'uBump', 'uNoiseBump', 'uRough', 'uMetal', 'uPlanar', 'uAxis', 'uWood'].forEach(function (n) { U[n] = gl.getUniformLocation(prog, n); });
      var n = 64, data = new Uint8Array(n * n * n), r = HD.make.rnd(9); for (var i = 0; i < data.length; i++) data[i] = r() * 256;
      gl.activeTexture(gl.TEXTURE2); var t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_3D, t); gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1); gl.texImage3D(gl.TEXTURE_3D, 0, gl.R8, n, n, n, 0, gl.RED, gl.UNSIGNED_BYTE, data); gl.texParameteri(gl.TEXTURE_3D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_3D, gl.TEXTURE_MAG_FILTER, gl.LINEAR); ['S', 'T', 'R'].forEach(function (a) { gl.texParameteri(gl.TEXTURE_3D, gl['TEXTURE_WRAP_' + a], gl.REPEAT); });
      gl.uniform1i(U.uCol, 0); gl.uniform1i(U.uDat, 1); gl.uniform1i(U.uNoise, 2); gl.enable(gl.DEPTH_TEST);
    }
    start();
    var gen = 0;
    function tex(unit, cv) { gl.activeTexture(gl.TEXTURE0 + unit); var t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, cv); gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE); var an = gl.getExtension('EXT_texture_filter_anisotropic'); if (an) gl.texParameterf(gl.TEXTURE_2D, an.TEXTURE_MAX_ANISOTROPY_EXT, 4); return t; }
    function upload(part) {
      if (part.gen === gen) return; var m = part.mesh; part.vao = gl.createVertexArray(); gl.bindVertexArray(part.vao);
      [['pos', 3], ['nor', 3], ['uv', 2], ['tint', 4]].forEach(function (a, i) { var b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, m[a[0]], gl.STATIC_DRAW); gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, a[1], gl.FLOAT, false, 0, 0); });
      var ib = gl.createBuffer(); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ib); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, m.idx, gl.STATIC_DRAW); part.colT = tex(0, part.colour); part.datT = tex(1, part.data); part.gen = gen;
    }
    canvas.addEventListener('webglcontextlost', function (e) { e.preventDefault(); });
    var api = { gl: gl };
    canvas.addEventListener('webglcontextrestored', function () { gen++; start(); if (api.restored) api.restored(); });
    // view: {rot (3x3, column order), dist, shiftX, shiftY (in picture halves), zoom, fov}
    api.show = function (obj, v) {
      var w = canvas.width, h = canvas.height; gl.viewport(0, 0, w, h); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      var f = v.zoom / Math.tan(v.fov / 2), a = w / h, near = .1, far = 60;
      gl.uniformMatrix4fv(U.uProj, false, [f / a, 0, 0, 0, 0, f, 0, 0, -v.shiftX, -v.shiftY, (far + near) / (near - far), -1, 0, 0, 2 * far * near / (near - far), 0]);
      gl.uniformMatrix3fv(U.uRot, false, v.rot); gl.uniform3f(U.uMove, 0, 0, -v.dist);
      obj.parts.forEach(function (p) {
        upload(p); gl.bindVertexArray(p.vao); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, p.colT); gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, p.datT);
        gl.uniform1f(U.uGrain, p.grain); gl.uniform1f(U.uMottle, p.mottle); gl.uniform1f(U.uSpeck, p.speck); gl.uniform1f(U.uBump, p.bump); gl.uniform1f(U.uNoiseBump, p.noiseBump); gl.uniform1f(U.uRough, p.rough); gl.uniform1f(U.uMetal, p.metal || 0); gl.uniform1f(U.uPlanar, p.planar || 0); gl.uniform1f(U.uAxis, p.axis || 0); gl.uniform1f(U.uWood, p.wood || 0);
        gl.drawElements(gl.TRIANGLES, p.mesh.idx.length, gl.UNSIGNED_INT, 0);
      });
    };
    return api;
  };
})();
