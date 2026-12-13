/* Time evolution of an equal-weight superposition of the two lowest states. */
(function(){
'use strict';
const texts={en:{heading:'Tunnelling in time',intro:'Watch an equal superposition of the two lowest states evolve. Initially its density is concentrated on the left. At t = t* it is concentrated on the right, and at 2t* it returns. For a low or narrow barrier the initial localisation is incomplete.',reason:'This animation needs two wells and at least two bound states.',two:'Use two wells',play:'Start',pause:'Pause',zero:'Back to t = 0',time:'Time',left:'P(left half)',right:'P(right half)',barrier:'P(inner barrier)',current:'Current through the centre',caption:'Ψ(x,t) = [ψ₁(x) + s ψ₂(x) exp(−iΔE t/ℏ)] / √2, apart from a global phase. The sign s sets the initial localisation on the left. One full return cycle (2t*) plays in 8 seconds; the displayed time is physical time in fs. Changing the potential pauses and resets the animation. Half-space probabilities include the exterior tails.',plot:'Time-dependent probability density',weak:'The level splitting is very small; the physical transfer time is sensitive to numerical precision.',direction:'Positive current flows from left to right.'},pl:{heading:'Tunelowanie w czasie',intro:'Obserwuj ewolucję superpozycji dwóch najniższych stanów o równych wagach. Początkowo gęstość jest skupiona po lewej. Po czasie t = t* skupia się po prawej, a po 2t* wraca. Dla niskiej lub wąskiej bariery początkowa lokalizacja jest niepełna.',reason:'Animacja wymaga dwóch studni i co najmniej dwóch stanów związanych.',two:'Wybierz dwie studnie',play:'Start',pause:'Pauza',zero:'Wróć do t = 0',time:'Czas',left:'P(lewa połowa)',right:'P(prawa połowa)',barrier:'P(bariera wewnętrzna)',current:'Prąd przez środek układu',caption:'Ψ(x,t) = [ψ₁(x) + s ψ₂(x) exp(−iΔE t/ℏ)] / √2, z pominięciem wspólnej fazy. Znak s ustala początkową lokalizację po lewej. Pełny cykl powrotu (2t*) trwa na ekranie 8 sekund; wyświetlany czas fizyczny podano w fs. Zmiana potencjału zatrzymuje animację i zeruje czas. Prawdopodobieństwa dla połówek przestrzeni obejmują ogony zewnętrzne.',plot:'Gęstość prawdopodobieństwa zależna od czasu',weak:'Rozszczepienie poziomów jest bardzo małe; fizyczny czas przeniesienia jest wrażliwy na dokładność numeryczną.',direction:'Dodatni prąd płynie z lewej na prawą.'}};
let u=0,playing=false,frame=0,last=0,previous=null,view=null;
const tr=k=>texts[lang][k];
function pause(){playing=false;cancelAnimationFrame(frame);last=0;$('tunnel-play').textContent=tr('play');$('tunnel-play').setAttribute('aria-pressed','false');}
function prepare(){
 const s=result,edge=(2*s.w+s.b)/2+Math.min(s.pad-1,Math.max(3,4*Math.sqrt(Wells.A/s.v)));
 const start=s.x.findIndex(x=>x>=-edge),end=s.x.findLastIndex(x=>x<=edge)+1;
 const sx=x=>58+(x+edge)/(2*edge)*684;
 const a=s.states[0].y,b=s.states[1].y;
 let ymax=0;for(let i=start;i<end;i++)ymax=Math.max(ymax,(Math.abs(a[i])+Math.abs(b[i]))**2/2);ymax*=1.13;
 const sy=y=>255-y/ymax*225;
 let out=`<title id="tunnel-title">${tr('plot')}</title>`;
 let region=-1;
 for(let i=start;i<=end;i++){
  if(i<end&&s.V[i]>0&&region<0)region=i;
  if(region>=0&&(i===end||s.V[i]===0)){
   const l=Math.max(-edge,s.x[region]-s.h/2),r=Math.min(edge,s.x[i-1]+s.h/2);
   out+=`<rect x="${sx(l)}" y="30" width="${sx(r)-sx(l)}" height="225" fill="#e8eef0"/>`;region=-1;
  }
 }
 for(let j=0;j<=4;j++){const v=ymax*j/4;out+=`<line x1="58" x2="742" y1="${sy(v)}" y2="${sy(v)}" stroke="#dde5e6"/><text x="50" y="${sy(v)+4}" text-anchor="end">${fmt(v,2)}</text>`;}
 for(let j=0;j<=6;j++){const x=-edge+2*edge*j/6;out+=`<text x="${sx(x)}" y="276" text-anchor="middle">${fmt(x,1)}</text>`;}
 out+=`<line x1="400" x2="400" y1="30" y2="255" stroke="#718b97" stroke-dasharray="3 4"/><text x="58" y="17">|Ψ(x,t)|² / Å⁻¹</text><text x="400" y="296" text-anchor="middle">x / Å</text><path id="tunnel-fill" fill="#175f8d" fill-opacity=".16"/><path id="tunnel-line" fill="none" stroke="#175f8d" stroke-width="2.5"/>`;
 $('tunnelplot').innerHTML=out;view={start,end,sx,sy};
 const metric=(id,label)=>`<div class="metric"><small>${label}</small><strong id="${id}"></strong></div>`;
 $('tunnel-metrics').innerHTML=metric('tunnel-left',tr('left'))+metric('tunnel-right',tr('right'))+metric('tunnel-barrier',tr('barrier'))+metric('tunnel-current',tr('current'));
}
function draw(){
 if(!view)return;
 const p=Wells.packet(result,u),{start,end,sx,sy}=view;
 let d='';for(let i=start;i<end;i++)d+=(i===start?'M':'L')+sx(result.x[i]).toFixed(2)+','+sy(p.density[i]).toFixed(2);
 $('tunnel-line').setAttribute('d',d);$('tunnel-fill').setAttribute('d',d+`L${sx(result.x[end-1])},255L${sx(result.x[start])},255Z`);
 $('tunnel-time').value=u;$('tunnel-time-value').textContent=`${fmt(u,3)} t* = ${fmt(u*p.transfer,2)} fs (t* = ${fmt(p.transfer,2)} fs)`;
 $('tunnel-time').setAttribute('aria-valuetext',`${fmt(u*p.transfer,2)} fs`);
 for(const [id,value] of [['left',p.left],['right',p.right],['barrier',p.barrier]])$('tunnel-'+id).textContent=fmt(100*value,2)+'%';
 $('tunnel-current').textContent=(Math.abs(p.current)<1e-10?'0':p.current.toExponential(3))+' fs⁻¹';
}
function sync(){
 if(previous!==result){pause();u=0;previous=result;}
 $('tunnel-heading').textContent=tr('heading');$('tunnel-intro').textContent=tr('intro');$('tunnel-reason').textContent=tr('reason');$('tunnel-two').textContent=tr('two');$('tunnel-zero').textContent=tr('zero');$('tunnel-time-label').textContent=tr('time');$('tunnel-play').textContent=tr(playing?'pause':'play');
 const active=result.n===2&&result.states.length>=2;
 $('tunnel-active').hidden=!active;$('tunnel-unavailable').hidden=active;$('tunnel-two').hidden=result.n===2;
 if(!active){pause();view=null;return;}
 $('tunnel-caption').textContent=tr('caption')+' '+tr('direction')+(result.states[1].energy-result.states[0].energy<1e-7?' '+tr('weak'):'');
 prepare();draw();
}
function tick(now){
 if(!playing)return;
 if(last)u=(u+Math.min(now-last,100)/4000)%2;last=now;draw();frame=requestAnimationFrame(tick);
}
$('tunnel-play').addEventListener('click',()=>{if(playing){pause();return;}playing=true;last=0;$('tunnel-play').textContent=tr('pause');$('tunnel-play').setAttribute('aria-pressed','true');frame=requestAnimationFrame(tick);});
$('tunnel-zero').addEventListener('click',()=>{pause();u=0;draw();});
$('tunnel-time').addEventListener('input',()=>{pause();u=+$('tunnel-time').value;draw();});
$('tunnel-two').addEventListener('click',()=>{$('wells').value=2;compute();});
window.addEventListener('wellschange',sync);document.addEventListener('visibilitychange',()=>{if(document.hidden)pause();});sync();
})();
