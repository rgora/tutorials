'use strict';
const $=id=>document.getElementById(id);
const strings={en:{title:'Free particle and potential wells',intro:'How does a confined electron penetrate a barrier? Change the well width, the separation between wells and the potential height. Follow the bound states of an electron in one, two or three identical wells.',download:'Download notebook',colab:'Open in Google Colab',full:'Read the full tutorial',controls:'Change the potential',number:'Number of wells',width:'Well width',barrier:'Barrier width',height:'Potential height',reset:'Reset parameters',levels:'Potential and bound states',levelnote:'Each wavefunction is drawn about its own energy, Eₙ. The vertical amplitude is scaled for visibility; it is not an energy. Dotted lines mark the energies.',potential:'Potential V(x)',wave:'Wavefunctions ψₙ(x)',density:'Probability density',state:'State',densitynote:'The density |ψₙ(x)|² is normalised: its integral over x is 1. Shaded regions have V = V₀. A stationary state has no net probability current, even where its density inside a barrier is nonzero.',energies:'Bound-state energies',outside:'P(outside wells)',internal:'P(inner barriers)',understand:'From confinement to coupled wells',method:'Numerical method and accuracy',notes:'Lecture notes and teaching materials',source:'Source and notebooks',parameter:'All wells have V = 0. Between and outside them, V = V₀. The electron mass is fixed. Widths are in Å and energies in eV.',single:'For one well, the barrier-width slider is inactive: there is no inner barrier.',energy:'Selected energy',pout:'Probability outside the wells',pinner:'Probability in inner barriers',gap:'E₂ − E₁',transfer:'Two-state transfer time h / (2ΔE)',none:'No bound state was resolved for these parameters.',displayed:'shown',bound:'Bound states resolved',grid:'grid spacing',tail:'The highest displayed state has a long decay length; its energy and density are more sensitive to the finite simulation box.',compare:'Single well: exact ground-state energy',box:'infinite-box ground-state energy',difference:'grid − exact',nocompare:'Select a state above to inspect its probability density. Only energies below V₀ are included.',waveTitle:'Potential and bound-state wavefunctions',densityTitle:'Probability density of the selected state',theory:`<p>A free particle has travelling-wave solutions. An infinite box restricts the allowed wavelengths: fitting an integer number of half-waves across a width L gives</p><div class="equation">ψₙ(x) = √(2/L) sin(nπx/L), &nbsp; Eₙ = ℏ²π²n²/(2mL²).</div><p>A finite wall changes the boundary condition. The wavefunction and its first derivative remain continuous at the edge, so a bound state extends into the barrier. Its tail decays as exp(−κx), with κ = √[2m(V₀ − E)]/ℏ. Lower the potential height and watch the probability outside the wells grow.</p><p>For a centred single well of half-width a, matching at the edges gives k tan(ka) = κ for even states and −k cot(ka) = κ for odd states. Here k = √(2mE)/ℏ. Bound states satisfy 0 &lt; E &lt; V₀.</p><p>In two identical wells, the lowest even and odd states have different energies. Increase the barrier width and observe their splitting decrease. An equal superposition of these two states transfers its density from one side to the other in t* = h/(2ΔE). This time refers to that two-state superposition, rather than to a stationary eigenstate. When the states are strongly localised, it describes transfer between the two wells.</p><p>Try three wells, then select the second state. A node at one point does not force the probability to vanish throughout a barrier: compare the plotted density with its integrated barrier probability.</p>`,methodText:`<p>The page solves the one-dimensional Schrödinger equation directly in your browser, using a three-point finite-difference Hamiltonian with a uniform spacing of 0.05 Å. Its diagonal elements are Vᵢ + 2A/Δx² and its neighbouring elements are −A/Δx², with A = ℏ²/(2mₑ) = 3.809982116 eV Å². Potential boundaries lie halfway between grid points.</p><p>Sturm bisection gives the lowest eigenvalues; inverse iteration gives normalised eigenvectors. The exterior barrier extends at least 12 Å on each side (or 8√(A/V₀), if larger), with zero wavefunction at the box boundaries. Up to six states below V₀ are plotted. Probabilities are sums of |ψᵢ|²Δx over the indicated grid regions.</p><p>The grid and finite box introduce numerical errors, especially for states close to V₀. For a single well the page compares the lowest grid energy with the exact matching solution. Use the notebooks to check convergence with grid spacing and box size. The plots show stationary bound states; scattering states above V₀ are not included.</p>`},pl:{title:'Cząstka swobodna i studnie potencjału',intro:'Jak elektron uwięziony w studni penetruje barierę? Zmieniaj szerokość studni, odległość między studniami i wysokość potencjału. Obserwuj stany związane elektronu w jednej, dwóch lub trzech identycznych studniach.',download:'Pobierz notebook',colab:'Uruchom w Google Colab',full:'Czytaj pełny samouczek',controls:'Zmieniaj potencjał',number:'Liczba studni',width:'Szerokość studni',barrier:'Szerokość bariery',height:'Wysokość potencjału',reset:'Przywróć ustawienia',levels:'Potencjał i stany związane',levelnote:'Każdą funkcję falową narysowano wokół jej energii Eₙ. Amplitudę w pionie przeskalowano dla czytelności; nie jest ona energią. Linie kropkowane oznaczają energie.',potential:'Potencjał V(x)',wave:'Funkcje falowe ψₙ(x)',density:'Gęstość prawdopodobieństwa',state:'Stan',densitynote:'Gęstość |ψₙ(x)|² jest unormowana: jej całka po x wynosi 1. Zacieniowane obszary mają V = V₀. W stanie stacjonarnym prąd prawdopodobieństwa jest zerowy również wtedy, gdy gęstość wewnątrz bariery jest niezerowa.',energies:'Energie stanów związanych',outside:'P(poza studniami)',internal:'P(w barierach wewn.)',understand:'Od uwięzienia do sprzężonych studni',method:'Metoda numeryczna i dokładność',notes:'Notatki z wykładu i materiały dydaktyczne',source:'Kod źródłowy i notebooki',parameter:'We wszystkich studniach V = 0. Między nimi i na zewnątrz V = V₀. Masa elektronu jest stała. Długości podano w Å, a energie w eV.',single:'Dla jednej studni suwak szerokości bariery jest nieaktywny: nie ma bariery wewnętrznej.',energy:'Energia wybranego stanu',pout:'Prawdopodobieństwo poza studniami',pinner:'Prawdopodobieństwo w barierach wewnętrznych',gap:'E₂ − E₁',transfer:'Czas przeniesienia w modelu dwustanowym h / (2ΔE)',none:'Dla tych parametrów nie znaleziono stanu związanego.',displayed:'pokazano',bound:'Znalezione stany związane',grid:'krok siatki',tail:'Najwyższy pokazany stan ma długi zasięg zaniku; jego energia i gęstość są bardziej wrażliwe na skończony rozmiar obszaru obliczeń.',compare:'Jedna studnia: ścisła energia stanu podstawowego',box:'energia podstawowa nieskończonego pudła',difference:'siatka − wynik ścisły',nocompare:'Wybierz stan powyżej, aby obejrzeć jego gęstość prawdopodobieństwa. Uwzględniono tylko energie poniżej V₀.',waveTitle:'Potencjał i funkcje falowe stanów związanych',densityTitle:'Gęstość prawdopodobieństwa wybranego stanu',theory:`<p>Rozwiązaniami dla cząstki swobodnej są fale biegnące. Nieskończone pudło ogranicza dozwolone długości fal: w szerokości L musi zmieścić się całkowita liczba połówek fali, zatem</p><div class="equation">ψₙ(x) = √(2/L) sin(nπx/L), &nbsp; Eₙ = ℏ²π²n²/(2mL²).</div><p>Skończona ściana zmienia warunek brzegowy. Funkcja falowa i jej pierwsza pochodna są ciągłe na granicy, więc stan związany wnika w barierę. Jego ogon zanika jak exp(−κx), gdzie κ = √[2m(V₀ − E)]/ℏ. Obniż wysokość potencjału i obserwuj wzrost prawdopodobieństwa poza studniami.</p><p>Dla pojedynczej studni o środku w x = 0 i połowie szerokości a dopasowanie na granicach daje k tan(ka) = κ dla stanów parzystych i −k cot(ka) = κ dla nieparzystych. Tutaj k = √(2mE)/ℏ. Stany związane spełniają 0 &lt; E &lt; V₀.</p><p>W dwóch identycznych studniach najniższe stany parzysty i nieparzysty mają różne energie. Zwiększ szerokość bariery i obserwuj spadek rozszczepienia. Superpozycja tych dwóch stanów o równych wagach przenosi gęstość z jednej strony na drugą po czasie t* = h/(2ΔE). Czas ten dotyczy superpozycji dwustanowej. Gdy stany są silnie zlokalizowane, opisuje przeniesienie między studniami.</p><p>Wybierz trzy studnie, a następnie drugi stan. Węzeł w jednym punkcie nie wymusza zerowego prawdopodobieństwa w całej barierze: porównaj wykres gęstości z prawdopodobieństwem scałkowanym po barierach.</p>`,methodText:`<p>Strona rozwiązuje jednowymiarowe równanie Schrödingera w przeglądarce, stosując trzypunktowy hamiltonian różnic skończonych na jednorodnej siatce o kroku 0,05 Å. Elementy diagonalne wynoszą Vᵢ + 2A/Δx², a sąsiednie −A/Δx², gdzie A = ℏ²/(2mₑ) = 3,809982116 eV Å². Granice potencjału leżą w połowie odległości między punktami siatki.</p><p>Bisekcja z ciągiem Sturma wyznacza najniższe wartości własne; iteracja odwrotna daje unormowane wektory własne. Bariera zewnętrzna sięga co najmniej 12 Å z każdej strony (lub 8√(A/V₀), jeśli ta wartość jest większa). Na brzegach obszaru funkcja falowa jest zerowa. Rysowanych jest do sześciu stanów poniżej V₀. Prawdopodobieństwa są sumami |ψᵢ|²Δx po wskazanych obszarach siatki.</p><p>Siatka i skończony obszar wprowadzają błędy numeryczne, zwłaszcza dla stanów blisko V₀. Dla jednej studni strona porównuje najniższą energię z rozwiązaniem ścisłym uzyskanym przez dopasowanie funkcji. W notebookach można zbadać zbieżność względem kroku siatki i rozmiaru obszaru. Wykresy przedstawiają stacjonarne stany związane; nie uwzględniają stanów rozproszeniowych powyżej V₀.</p>`}};
let lang=new URLSearchParams(location.search).get('lang')==='pl'?'pl':'en',result=null,selected=0,pending=0;
const colors=['#175f8d','#bb5923','#3d7c48','#8156a3','#b6345b','#386f75'];
const t=k=>strings[lang][k],fmt=(x,n=3)=>Number(x).toLocaleString(lang==='pl'?'pl-PL':'en-GB',{minimumFractionDigits:n,maximumFractionDigits:n});
function translate(){
 document.documentElement.lang=lang;document.title=t('title');
 document.querySelectorAll('[data-i18n]').forEach(e=>e.textContent=t(e.dataset.i18n));
 $('language').textContent=lang==='en'?'Polski':'English';$('language').setAttribute('aria-label',lang==='en'?'Switch to Polish':'Przełącz na angielski');
 const filename=lang==='pl'?'Czastka_i_studnie':'Free_particle_and_potential_wells';
 $('notebook').href=filename+'.ipynb';$('full').href='https://huckel.pl/wp-content/uploads/teaching/'+filename+'.html';
 $('colab').href='https://colab.research.google.com/github/rgora/tutorials/blob/main/potential-wells/'+filename+'.ipynb';
 $('theory').innerHTML=t('theory');$('method').innerHTML=t('methodText');
 if(result)render();
}
function path(x,y,sx,sy){let p='';for(let i=0;i<x.length;i++)p+=(i?'L':'M')+sx(x[i]).toFixed(2)+','+sy(y[i]).toFixed(2);return p;}
function plot(id,density){
 const {x,V,v,w,b,n,states}=result,svg=$(id),H=density?290:380,margin={l:58,r:18,t:22,b:45};
 const edge=(n*w+(n-1)*b)/2+Math.min(result.pad-1,Math.max(3,4*Math.sqrt(Wells.A/v)));
 const start=x.findIndex(z=>z>=-edge),end=x.findLastIndex(z=>z<=edge)+1;
 const xx=x.slice(start,end),sx=z=>margin.l+(z+edge)/(2*edge)*(760-margin.l-margin.r);
 const ss=states[selected];let ymax=v*1.12,ymin=-v*.12;
 if(density){ymax=ss?Math.max(...ss.y.map(z=>z*z))*1.18:1;ymin=0;}
 const sy=z=>H-margin.b-(z-ymin)/(ymax-ymin)*(H-margin.t-margin.b);
 let out=`<title id="${density?'density-title':'wave-title'}">${t(density?'densityTitle':'waveTitle')}</title>`;
 let region=-1;
 for(let i=start;i<=end;i++){
  if(i<end&&V[i]>0&&region<0)region=i;
  if(region>=0&&(i===end||V[i]===0)){
   const left=Math.max(-edge,x[region]-result.h/2),right=Math.min(edge,x[i-1]+result.h/2);
   out+=`<rect x="${sx(left)}" y="${margin.t}" width="${sx(right)-sx(left)}" height="${H-margin.t-margin.b}" fill="#e8eef0"/>`;region=-1;
  }
 }
 for(let j=0;j<=4;j++){
  const val=density?ymax*j/4:v*j/4,y=sy(val);
  out+=`<line x1="58" x2="742" y1="${y}" y2="${y}" stroke="#dde5e6"/><text x="50" y="${y+4}" text-anchor="end">${fmt(val,density?2:1)}</text>`;
 }
 for(let j=0;j<=6;j++){
  const val=-edge+2*edge*j/6;
  out+=`<text x="${sx(val)}" y="${H-22}" text-anchor="middle">${fmt(val,1)}</text>`;
 }
 out+=`<text x="400" y="${H-3}" text-anchor="middle">x / Å</text><text x="58" y="14">${density?'|ψ|² / Å⁻¹':'E, V / eV'}</text>`;
 if(density&&ss){
  const yy=ss.y.slice(start,end).map(z=>z*z),p=path(xx,yy,sx,sy);
  out+=`<path d="${p}L${sx(xx[xx.length-1])},${sy(0)}L${sx(xx[0])},${sy(0)}Z" fill="${colors[selected]}" fill-opacity=".15"/><path d="${p}" fill="none" stroke="${colors[selected]}" stroke-width="2.5"/>`;
 }else if(!density){
  // Piecewise-constant potential, with boundaries midway between points.
  let p=`M${sx(xx[0])},${sy(V[start])}`;
  for(let i=start+1;i<end;i++)if(V[i]!==V[i-1])p+=`H${sx((x[i]+x[i-1])/2)}V${sy(V[i])}`;
  p+=`H${sx(xx[xx.length-1])}`;out+=`<path d="${p}" fill="none" stroke="#718b97" stroke-width="2"/>`;
  const maxamp=Math.max(...states.map(s=>Math.max(...s.y.map(Math.abs)))),scale=maxamp?v*.055/maxamp:1;
  states.forEach((s,j)=>{
   out+=`<line x1="58" x2="742" y1="${sy(s.energy)}" y2="${sy(s.energy)}" stroke="${colors[j]}" stroke-opacity=".55" stroke-dasharray="3 4"/>`;
   out+=`<path d="${path(xx,s.y.slice(start,end).map(z=>s.energy+scale*z),sx,sy)}" fill="none" stroke="${colors[j]}" stroke-width="${j===selected?3:1.6}" opacity="${j===selected?1:.7}"/>`;
  });
 }
 svg.innerHTML=out;
}
function render(){
 const {states,n,w,b,v,totalBound,h}=result;
 selected=Math.min(selected,states.length-1);if(selected<0)selected=0;
 $('barrier').disabled=n===1;$('parameter-note').textContent=t('parameter')+(n===1?' '+t('single'):'');
 for(const [id,val,unit] of [['width',w,'Å'],['barrier',b,'Å'],['height',v,'eV']])$(id+'-value').textContent=fmt(val,2)+' '+unit;
 $('state').innerHTML=states.map((s,j)=>`<option value="${j}" ${j===selected?'selected':''}>n = ${j+1} · ${fmt(s.energy,5)} eV</option>`).join('');
 $('state').disabled=!states.length;
 $('states').innerHTML=states.map((s,j)=>`<tr class="${j===selected?'selected':''}"><td><button data-state="${j}" aria-pressed="${j===selected}">n = ${j+1}</button></td><td>${fmt(s.energy,6)}</td><td>${fmt(100*s.outside,3)}%</td><td>${n>1?fmt(100*s.barrier,3)+'%':'—'}</td></tr>`).join('');
 let status=states.length?`${t('bound')}: ${totalBound}; ${t('displayed')}: ${states.length} · ${t('grid')}: ${fmt(h,2)} Å.`:t('none');
 if(states.length&&result.pad*Math.sqrt((v-states[states.length-1].energy)/Wells.A)<6)status+=' '+t('tail');
 $('model-status').textContent=status;
 const s=states[selected],metric=(label,value)=>`<div class="metric"><small>${label}</small><strong>${value}</strong></div>`;
 let metrics=s?metric(t('energy'),fmt(s.energy,5)+' eV')+metric(t('pout'),fmt(100*s.outside,3)+'%'):'';
 if(s&&n>1)metrics+=metric(t('pinner'),fmt(100*s.barrier,3)+'%');
 if(n===2&&states.length>1){const gap=states[1].energy-states[0].energy;metrics+=metric(t('gap'),(gap<1e-6?(gap*1000).toExponential(2):fmt(gap*1000,4))+' meV')+metric(t('transfer'),fmt(4.135667696/(2*gap),1)+' fs');}
 $('metrics').innerHTML=metrics;
 if(n===1&&states.length){const exact=Wells.singleExact(w,v);$('comparison').textContent=`${t('compare')}: ${fmt(exact,6)} eV; ${t('difference')}: ${fmt((states[0].energy-exact)*1000,3)} meV; ${t('box')}: ${fmt(Wells.A*Math.PI**2/w**2,5)} eV.`;}
 else $('comparison').textContent=t('nocompare');
 plot('waveplot',false);plot('densityplot',true);
 window.dispatchEvent(new Event('wellschange'));
}
function compute(){
 const w=+$('width').value,b=+$('barrier').value,v=+$('height').value,n=+$('wells').value;
 result=Wells.solve(w,b,v,n);render();
}
for(const id of ['width','barrier','height','wells'])$(id).addEventListener('input',()=>{cancelAnimationFrame(pending);pending=requestAnimationFrame(compute);});
$('state').addEventListener('change',()=>{selected=+$('state').value;render();});
$('states').addEventListener('click',e=>{const el=e.target.closest('button[data-state]');if(el){selected=+el.dataset.state;render();}});
$('reset').addEventListener('click',()=>{$('width').value=5;$('barrier').value=1;$('height').value=12;$('wells').value=2;selected=0;compute();});
$('language').addEventListener('click',()=>{lang=lang==='en'?'pl':'en';const url=new URL(location);url.searchParams.set('lang',lang);history.replaceState(null,'',url);translate();});
translate();compute();
