
document.addEventListener('DOMContentLoaded', function(){
  const quoteForm = document.getElementById('quote-form');
  if(quoteForm){
    quoteForm.addEventListener('submit', function(e){
      e.preventDefault();
      const name = document.getElementById('q-name').value || '—';
      alert('Thank you, ' + name + '\nYour quote request has been recorded (demo).');
      this.reset();
    });
  }
  function createHeroStage(){
    const el = document.getElementById('hero-visual');
    if(!el || typeof THREE === 'undefined') return;
    const scene = new THREE.Scene();
    const renderer = new THREE.WebGLRenderer({antialias:true, alpha:true});
    renderer.setPixelRatio(window.devicePixelRatio);
    renderer.setSize(el.clientWidth, el.clientHeight);
    el.appendChild(renderer.domElement);
    const camera = new THREE.PerspectiveCamera(45, el.clientWidth/el.clientHeight, 0.1, 100);
    camera.position.set(2.6, 1.6, 4);
    scene.add(new THREE.AmbientLight(0xffffff, 0.28));
    const key = new THREE.DirectionalLight(0xE63315, 0.9); key.position.set(5,6,2); scene.add(key);
    const group = new THREE.Group(); scene.add(group);
    const matGrey = new THREE.MeshStandardMaterial({color:0x6f7071, metalness:0.95, roughness:0.2});
    const matRed = new THREE.MeshStandardMaterial({color:0xE63315, metalness:0.6, roughness:0.18, emissive:0xE63315, emissiveIntensity:0.04});
    for(let i=0;i<4;i++){
      const w = 1.6 - i*0.18; const h = 0.9 - i*0.08; const d = 0.6 - i*0.06;
      const geo = new THREE.BoxGeometry(w,h,d); const mesh = new THREE.Mesh(geo, i===0? matGrey: matRed);
      mesh.position.set((i-1.5)*0.9, -0.05 + i*0.03, -i*0.03); mesh.rotation.set(0.05*i, 0.15*i, -0.03*i); group.add(mesh);
    }
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(8,6), new THREE.MeshStandardMaterial({color:0x030303, metalness:0.95, roughness:0.9}));
    floor.rotation.x = -Math.PI/2; floor.position.y = -0.7; scene.add(floor);
    function animate(){ requestAnimationFrame(animate); const t = Date.now()*0.0004; group.rotation.y = t*0.6; renderer.render(scene, camera); }
    animate();
    window.addEventListener('resize', ()=>{ renderer.setSize(el.clientWidth, el.clientHeight); camera.aspect = el.clientWidth/el.clientHeight; camera.updateProjectionMatrix(); });
  }
  function createMiniStage(){
    const el = document.getElementById('mini-stage');
    if(!el || typeof THREE === 'undefined') return;
    const scene = new THREE.Scene();
    const renderer = new THREE.WebGLRenderer({antialias:true, alpha:true});
    renderer.setPixelRatio(window.devicePixelRatio);
    renderer.setSize(el.clientWidth, el.clientHeight);
    el.appendChild(renderer.domElement);
    const camera = new THREE.PerspectiveCamera(45, el.clientWidth/el.clientHeight, 0.1, 100);
    camera.position.set(1.6, 1.0, 3);
    scene.add(new THREE.AmbientLight(0xffffff, 0.35));
    const geo = new THREE.BoxGeometry(1.2,0.7,0.6);
    const mat = new THREE.MeshStandardMaterial({color:0x6f7071, metalness:0.95, roughness:0.28});
    const mesh = new THREE.Mesh(geo, mat); scene.add(mesh);
    function loop(){ requestAnimationFrame(loop); mesh.rotation.y += 0.01; renderer.render(scene, camera); }
    loop();
    window.addEventListener('resize', ()=>{ renderer.setSize(el.clientWidth, el.clientHeight); camera.aspect = el.clientWidth/el.clientHeight; camera.updateProjectionMatrix(); });
  }
  createHeroStage();
  createMiniStage();
});
