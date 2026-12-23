// 서상마을 3D 체험. 좌표는 이야기 순서에 맞춘 모형이며 지도가 아닙니다.
(()=>{
const places=[
 ['공동농장','plant','초록 덩굴 아래에는 무엇이 있을까요?','2026년 서상마을 주민들은 약 1,200평의 밭에서 함께 히카마를 길렀어요. 뿌리는 땅속에서 둥글고 단단하게 자랍니다.','farm','공동농장 이야기',-2.6,1,1.9],
 ['비닐하우스','greenhouse','밭과 하우스의 차이를 찾아보세요','마을 농부가 들려주는 노지와 하우스 재배 이야기를 영상으로 만나 보세요. 지붕을 덮은 하우스 안쪽의 풍경도 살펴봐요.','film-XnGfkZf1EUE','재배 영상 보기',-2.6,1.55,-2.1],
 ['공동작업장','workshop','옛 마을회관의 두 번째 쓰임','이웃이 모이던 회관에 가공 장비가 들어왔어요. 2026년 10월부터 히카마와 죽순, 유자 등 마을 농산물을 손질하기 시작했어요.','tour','농장 일지 읽기',2.4,2.25,-2.3],
 ['마을 장터','hero2','어떤 맛으로 만날까요?','생과는 채 썰어 샐러드로, 말린 히카마는 차로 즐겨요. 서상마을에서는 한 포씩 먹을 수 있는 젤리스틱도 선보였어요.','market','특산물 만나기',2.8,1.7,1.6]]
const area=$('#model'),view=$('#land'),tags=$('#pins'),desc=$('#spot')
const chips=$('#places'),found=new Set(read('stamps',[]))
let active=-1,theta=.28,drag=null,draw=()=>{}
function choose(i){
 active=i;found.add(i);save('stamps',[...found])
 const [n,photo,t,d,k,b]=places[i]
 desc.innerHTML='<div class="spotPic">'+pic(photo,n)+'</div><div><span>'+n+'</span><h3>'+t+'</h3>'+para(d)+actions(go(k,b+icon('arrow-right'),'action'))+'</div>'
 refresh()
}
function refresh(){
 chips.innerHTML=places.map(([name],i)=>'<button data-pin="'+i+'" aria-pressed="'+(active===i)+'">'+(found.has(i)?'✓ ':i+1+'. ')+name+'</button>').join('')
 all('#pins button').forEach((b,i)=>b.classList.toggle('current',active===i))
 $('#progress').innerHTML='<div><strong>히카의 마을 도장 &nbsp; '+found.size+' / 4</strong><p>'+(found.size===4?'한 바퀴 완주! 나만의 기념 엽서를 만들어 보세요.':'장소를 누르면 도장이 하나씩 모여요. 이 기기에만 기록돼요.')+'</p></div>'+(found.size===4?go('card','엽서 만들기','action'):'')+(found.size?'<button id="clearStamps">다시 둘러보기</button>':'')
}
area.addEventListener('click',e=>{
 let b=e.target.closest('[data-pin]')
 if(b)choose(+b.dataset.pin)
 if(e.target.id==='clearStamps'){found.clear();active=-1;save('stamps',[]);desc.innerHTML='';refresh()}
 if(e.target.closest('[data-turn]')){const v=+e.target.closest('[data-turn]').dataset.turn;theta=v?theta+v*.32:.28;draw()}
})
refresh()
try{
 const T=window.THREE,scene=new T.Scene(),cam=new T.OrthographicCamera(-9,9,6,-6,.1,100)
 const r=new T.WebGLRenderer({antialias:true,alpha:true,powerPreference:'low-power'})
 r.setPixelRatio(Math.min(devicePixelRatio,2));view.prepend(r.domElement)
 const hemi=new T.HemisphereLight(0xfffdeb,0xbad4f3,1.85),sun=new T.DirectionalLight(0xffedd3,2.4);sun.position.set(-5,12,7);scene.add(hemi,sun)
 const mats={},cube=new T.BoxGeometry(),ball=new T.IcosahedronGeometry(1,0)
 function make(geo,c,x,y,z,a=1,b=1,d=1){
 const m=mats[c]??=new T.MeshLambertMaterial({color:c,flatShading:true})
 const o=new T.Mesh(geo,m);o.scale.set(a,b,d);o.position.set(x,y,z);scene.add(o);return o}
 const box=(...v)=>make(cube,...v),round=(...v)=>make(ball,...v)
 const disc=(c,y,top,bot,h)=>make(new T.CylinderGeometry(top,bot,h,48),c,0,y,0)
 disc(0x69c3cf,-1.15,6.5,6.2,.28);disc(0xffcd88,-.78,5.93,6.2,.58);disc(0x91c861,-.27,5.77,5.84,.55)
 box(0xffdfa1,0,.025,0,1.48,.09,11.36);box(0xffdfa1,0,.04,0,11.4,.08,1.08)
 function tree(x,z,s){
 box(0x926334,x,.55*s,z,.22*s,1.2*s,.22*s)
 round(0x29774b,x,1.28*s,z,.78*s,1.02*s,.74*s)
 round(0x63ae3d,x-.18*s,1.75*s,z+.08,.64*s,.83*s,.62*s)
 }
 ;[[-4.86,-1,.89],[-4.2,3,.77],[-1.4,-4.4,.8],[4.65,-1,.76],[1.35,4.7,.66],[4.32,2.98,.75],[4,-3,.8],[-2.6,-4.1,.72]].forEach(v=>tree(...v))
 for(let j=0;j<4;j++){
 let x=-3.9+j*.82
 box(0xab673c,x,.16,2.12,.73,.31,2.84)
 for(let l=0;l<6;l++){
 let z=1+l*.445;round(0xffd492,x,.36,z,.23,.2,.21)
 for(let q of [-1,1])round(q===1?0x388841:0x71bb2e,x+.115*q,.54,z,.16,.29,.18).rotation.z=-q*.77
 }}
 for(let i=0;i<2;i++){
 const x=-3.43+i*1.52
 const roof=new T.CylinderGeometry(.71,.71,2.74,16,1,false,-Math.PI/2,Math.PI)
 make(roof,0xe4fbff,x,.42,-2.16).rotation.x=-Math.PI/2
 box(0x82cce0,x,.23,-2.16,1.42,.46,2.74);box(0x386f76,x,.4,-.765,.48,.8,.06)
 for(let k=0;k<5;k++) make(new T.TorusGeometry(.722,.028,5,16,Math.PI),0x78aec5,x,.42,-3.51+.672*k)
 }
 box(0xffefcb,2.56,.8,-2.28,2.56,1.6,2.16)
 for(let q of [-1,1]){
 box(0xc74526,2.56,1.9,-2.28+.69*q,3.04,.23,1.79).rotation.x=q*.54
 box(0x64aac4,2.56+.83*q,.93,-1.184,.54,.6,.06)}
 box(0x925230,2.56,.57,-1.16,.62,1.14,.12)
 box(0xb96635,2.91,2.21,-2.76,.41,1.02,.37)
 for(let k=0;k<4;k++){box(0x975b34,1.59+2.16*(k%2),.68,1.03+Math.floor(k/2)*1.22,.12,1.36,.12)}
 box(0xcb823d,2.67,.45,2.1,2.45,.8,.8)
 for(let j=0;j<9;j++){
 let x=1.47+j*.3;box(j%2?0xfff5c9:0xf65c3d,x,1.65,1.72,.303,.18,1.92).rotation.x=.13
 round(j%2?0xfff4d9:0xfc7044,x,1.48,2.65,.18,.24,.14)
 round(0xffcc70,x,.96,2.13,.17,.17,.17)}
 for(let j=0;j<16;j++){let x=-1.57+j*.19;round(j%2?0xffcf20:0xfffcf1,x,.19,3.85+Math.cos(j)*.18,.135,.17,.13)}
 for(let j=0;j<3;j++)round(0xffffff,-4.5+j*.68,3.14+(j%2)*.25,-3.52,.73,.47,.55)
 const pins=places.map(([n,,,,,,x,y,z],i)=>{
 const el=document.createElement('button');el.textContent=i+1;el.dataset.pin=i;el.ariaLabel=n;tags.append(el);return [el,new T.Vector3(x,y+.5,z)]})
 let w,h
 draw=()=>{
 const b=view.getBoundingClientRect();if(!b.width)return
 if(b.width!==w||b.height!==h){w=b.width;h=b.height;r.setSize(w,h,false)}
 let a=Math.max(6.85,5.57*w/h);cam.left=-a;cam.right=a;cam.top=a*h/w;cam.bottom=-cam.top
 cam.position.set(16*Math.sin(theta),13.4,16*Math.cos(theta));cam.lookAt(0,.92,0);cam.updateProjectionMatrix();r.render(scene,cam)
 for(const [el,v]of pins){const point=v.clone().project(cam);el.style.left=(1+point.x)*50+'%';el.style.top=(1-point.y)*50+'%'}
 }
 const cn=r.domElement;cn.onpointerdown=e=>{drag=e.clientX;cn.setPointerCapture(e.pointerId)}
 cn.onpointermove=e=>{if(drag!==null){theta+=(e.clientX-drag)*.011;drag=e.clientX;draw()}}
 cn.onpointerup=cn.onpointercancel=cn.onlostpointercapture=()=>drag=null
 new ResizeObserver(draw).observe(view);draw()
}catch{
 view.innerHTML=pic('hero1','히카와 마을 농장','fallback')+'<span class="noGL">이 기기에서는 아래 장소 버튼으로 둘러보세요.</span>'
}
})()

