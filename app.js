const TREES = [
["サクラ","浅根型","中間型"],["センベルセコイア","深根型","中間型"],["ジンダイアケボノ","浅根型","中間型"],["ヤマザクラ","浅根型","中間型"],["シラカシ","中間型","集中型"],["ケヤキ","浅根型","分散型"],["ヒメシャラ","浅根型","集中型"],["ソメイヨシノ","中間型","中間型"],["イロハモミジ","浅根型","集中型"],["ヤマモミジ","浅根型","集中型"],["エゴノキ","浅根型","集中型"],["アカガシ","中間型","集中型"],["ソヨゴ","浅根型","集中型"],["クヌギ","深根型","集中型"],["サルスベリ","中間型","中間型"],["カツラ","深根型","集中型"],["ハナモクレン","中間型","分散型"],["クスノキ","浅根型","分散型"],["ハナミズキ","浅根型","分散型"],["ナツツバキ","浅根型","集中型"],["スモークツリー","浅根型","中間型"],["ジャカランダ","浅根型","分散型"],["フェイジョア","浅根型","集中型"],["ギンヨウアカシア","浅根型","分散型"],["アキニレ","浅根型","分散型"],["ハルニレ","浅根型","分散型"],["アカエゾマツ","浅根型","分散型"],["イチイ","深根型","集中型"],["アメリカザイフリボク","浅根型","中間型"]
];
// Standard quantity master: C, assumed height, root circumference, root diameter, pot diameter, pot height, pit diameter, pit height, pot volume, pit volume, US soil volume, canopy area, canopy spread, alternate pot height, root-zone depth, one-side improvement width, pit one-side width, base volume, pit volume, required base volume, radius.
const M = [
[.1,2,.13,.041401273885,.38,.28,.75,.4,.028,.14,null,.9,1.070745915,.160372958,.185,.36,.14,.22,.535372958],
[.15,2.5,.195,.062101911,.47,.33,.87,.46,.061,.27,null,3.4,2.081156,.605578,.2,1.564,.27,1.294,1.040578],
[.2,3,.26,.082802548,.57,.39,.99,.53,.11,.44,2.9,6.5,2.877543,.39,.39,.943772,.21,3.445,.44,3.005,1.438772],
[.25,3.5,.325,.103503185,.66,.45,1.11,.59,.17,.65,4,9.6,3.497042,.45,.45,1.193521,.225,5.664,.65,5.014,1.748521],
[.3,4,.39,.124203822,.71,.48,1.17,.62,.21,.76,5.2,12.7,4.022232,.48,.48,1.426116,.23,7.874,.76,7.114,2.011116],
[.35,4.5,.455,.144904459,.9,.59,1.41,.75,.4,1.34,6.4,15.9,4.500531,.59,.59,1.545265,.255,11.925,1.34,10.585,2.250265],
[.45,5,.585,.186305732,1.13,.74,1.71,.9,.74,2.28,8.8,22.2,5.317918,.74,.74,1.803959,.29,19.98,2.28,17.7,2.658959],
[.6,6,.78,.248407643,1.41,.91,2.07,1.09,1.32,3.7,12.3,31.6,6.344665,.91,.91,2.137333,.33,34.444,3.7,30.744,3.172333],
[.75,8,.975,.310509554,1.7,1.08,2.43,1.28,2.08,5.45,15.9,41,7.226984,1.08,1.08,2.398492,.365,52.48,5.45,47.03,3.613492],
[.9,8,1.17,.372611465,2.02,1.28,2.84,1.5,3.48,9.5,19.4,50.4,8.012729,.931529,1.1,2.586364,.41,55.44,6.964646,48.475354,4.006364],
[1.05,10,1.365,.434713376,2.34,1.47,3.25,1.7,5.37,14.1,23,59.9,8.735315,1.086783,1.1,2.742658,.455,65.89,9.120719,56.769281,4.367658],
[1.2,12,1.56,.496815287,2.65,1.66,3.65,1.91,7.78,19.98,26.5,69.3,9.395757,1.242039,1.2,2.872879,.5,83.16,12.549795,70.610205,4.697879],
[1.35,12,1.755,.558917197,2.96,1.85,4.04,2.12,10.82,27.16,30,78.7,10.012731,1.397293,1.4,2.986365,.54,110.18,17.937438,92.242562,5.006365],
[1.5,12,1.95,.621019108,3.27,2.04,4.44,2.33,14.56,36.06,33.6,88.1,10.593833,1.552547,1.6,3.076917,.585,140.96,24.760282,116.199718,5.296917],
[1.8,15,2.34,.74522293,3.89,2.42,5.23,2.74,24.43,58.83,40.7,107,11.675005,1.863057,1.9,3.222502,.67,203.3,40.79685,162.50315,5.837502],
[2,18,2.6,.828025478,4.31,2.67,5.76,3.01,33.09,78.39,45.5,119.6,12.343286,2.070064,2.1,3.291643,.725,251.16,54.693274,196.466726,6.171643],
[2.5,18,3.25,1.035031847,5.35,3.31,7.09,3.71,63.22,146.4,57.3,151,13.869271,2.587579,2.6,3.389635,.87,392.6,102.597192,290.002808,6.934635],
[3,18,3.9,1.242038217,6.39,3.94,8.41,4.4,107.35,244.29,69,182.4,15.243251,3.105096,3.1,3.416626,1.01,565.44,172.116832,393.323168,7.621625]
];
const $=id=>document.getElementById(id), trees=$("trees");
function addTree(){
 const n=trees.children.length+1,el=document.createElement("article");el.className="tree";
 el.innerHTML=`<div class="tree-head"><strong>樹木 <span class="idx">${n}</span></strong><button class="remove" type="button">削除</button></div>
 <div class="fields">
 <label>樹木名<div class="species-picker"><input class="species" type="text" placeholder="樹木名を入力" autocomplete="off"><button class="species-toggle" type="button" aria-label="樹木一覧を開く">▼</button><div class="species-options" hidden>${TREES.map(t=>'<button type="button" class="species-option">'+t[0]+'</button>').join('')}</div></div><span class="field-hint"></span></label>
 <label>想定樹高（m）<input class="height" type="number" min="0" step=".1" placeholder="想定樹高を入力"><span class="height-status muted">樹高を入力すると対応表から目通りを自動設定します。</span></label>
 <label>目通り（m）<select class="dbh"><option value="">選択してください</option>${M.map(r=>'<option value="'+r[0]+'">'+r[0]+'</option>').join('')}</select><span class="field-hint"></span></label>
 <label>株数<input class="count" type="number" min="1" step="1" value="1"><span class="field-hint"></span></label></div>
 <div class="root-info"><div class="root-status muted">樹木名を入力してください。</div>
 <div class="root-manual" hidden><label>垂直分布<select class="vertical"><option value="">選択してください</option><option>浅根型</option><option>中間型</option><option>深根型</option></select></label>
 <label>水平分布<select class="horizontal"><option value="">選択してください</option><option>集中型</option><option>中間型</option><option>分散型</option></select></label></div></div>
 <div class="cut-fields"><label>改良形状<select class="shape"><option value="full">フル</option><option value="one">1面カット</option><option value="two">2面カット</option><option value="three">3面カット</option><option value="four">4面カット</option></select></label>
 ${[1,2,3,4].map(n=>'<label class="cut-wrap cut'+n+'wrap" hidden>カット面 d'+n+' の方向<select class="dir'+n+'">'+['右','左','上','下'].map((x,i)=>'<option value="'+['right','left','up','down'][i]+'">'+x+'</option>').join('')+'</select>距離（中心から・mm）<input class="d'+n+'" type="number" min="0" step="1" value="0"></label>').join('')}</div>
 <div class="line-result waiting" aria-live="polite">入力待ち：樹木名・目通り・想定樹高・株数</div><div class="error"></div>`;
 const species=el.querySelector(".species"),dbh=el.querySelector(".dbh"),height=el.querySelector(".height"),shape=el.querySelector(".shape");
 const options=el.querySelector(".species-options"),toggle=el.querySelector(".species-toggle");
 const filterSpecies=()=>{const q=species.value.trim();[...options.children].forEach(b=>b.hidden=!!q&&!b.textContent.includes(q))};
 toggle.addEventListener("click",()=>{options.hidden=!options.hidden;if(!options.hidden)filterSpecies()});
 species.addEventListener("input",()=>{filterSpecies();options.hidden=false});
 options.addEventListener("click",e=>{const b=e.target.closest(".species-option");if(b){species.value=b.textContent;options.hidden=true;updateSpecies()}});

 function updateSpecies(){
  const name=species.value.trim(),t=TREES.find(x=>x[0]===name),status=el.querySelector(".root-status"),manual=el.querySelector(".root-manual");
  if(t){el.querySelector(".vertical").value=t[1];el.querySelector(".horizontal").value=t[2];manual.hidden=true;status.textContent=`根の分布性　垂直分布：${t[1]} ／ 水平分布：${t[2]}${t[3]?"（"+t[3]+"）":""}`;status.classList.remove("unknown")}
  else if(name){manual.hidden=false;status.textContent="樹木マスタに登録がありません。根の分布性を手動で入力してください。";status.classList.add("unknown")}
  else{manual.hidden=true;status.textContent="樹木名を入力してください。";status.classList.remove("unknown")}
  calculate();
 }
 species.addEventListener("input",updateSpecies);
 dbh.addEventListener("change",calculate);
 height.addEventListener("input",()=>{
  const hv=Number(height.value),matches=M.filter(r=>r[1]===hv),status=el.querySelector(".height-status");
  if(matches.length===1){dbh.value=String(matches[0][0]);status.textContent="対応表から目通り "+matches[0][0]+"m を自動設定しました。手動変更もできます。"}
  else if(matches.length>1){dbh.value="";status.textContent="対応する目通りが複数あります："+matches.map(r=>r[0]).join("m・")+"m。目通りを選択してください。"}
  else{status.textContent="対応表に一致する樹高はありません。目通りを手動で選択できます。"}
  calculate();
 });
 function updateCutFields(){const n={full:0,one:1,two:2,three:3,four:4}[shape.value]||0;[1,2,3,4].forEach(i=>el.querySelector(".cut"+i+"wrap").hidden=i>n);calculate()}
 shape.addEventListener("change",updateCutFields);
 el.querySelector(".remove").onclick=()=>{el.remove();renumber();calculate()};
 el.querySelectorAll("input,select").forEach(x=>{if(x!==species&&x!==dbh&&x!==shape)x.addEventListener("input",calculate);});
 trees.append(el);renumber();calculate();
}
function renumber(){[...trees.children].forEach((e,i)=>e.querySelector(".idx").textContent=i+1)}
function roundUp2(x){return Math.ceil((x-1e-10)*100)/100}
function calc(el,method){
 const species=el.querySelector(".species").value.trim(),c=+el.querySelector(".dbh").value,h=+el.querySelector(".height").value,count=+el.querySelector(".count").value,shape=el.querySelector(".shape").value,err=el.querySelector(".error");
 const cutCount={full:0,one:1,two:2,three:3,four:4}[shape]||0;
 const cuts=Array.from({length:cutCount},(_,i)=>({d:+el.querySelector(".d"+(i+1)).value/1000,dir:el.querySelector(".dir"+(i+1)).value,index:i+1}));
 err.textContent="";if(!species||!c||!(h>0)||!(count>0))return null;
 const known=TREES.find(x=>x[0]===species),vertical=known?known[1]:el.querySelector(".vertical").value,horizontal=known?known[2]:el.querySelector(".horizontal").value;
 if(!vertical||!horizontal){err.textContent="根の垂直分布・水平分布を入力してください。";return null}
 for(const cut of cuts){if(!Number.isFinite(cut.d)||cut.d<0){err.textContent="d"+cut.index+" は0以上の数値で入力してください。";return null}}
 const t=[species,vertical,horizontal],r=M.find(x=>x[0]===c);if(!r)return null;
 const [,assumedH,rootV,rootD,potD,potH,pitD,pitH]=r;
 const factor=horizontal==="分散型"?.8:horizontal==="中間型"?.65:.5;
 const modHigh=vertical==="深根型"||c<.9?pitH:r[13];
 const maxWidth=r[15],stdWidth=Math.ceil(maxWidth*factor*100)/100,minWidth=Math.ceil(((pitD/2+maxWidth)*factor-pitD/2)*100)/100;
 const width=method==="max"?maxWidth:method==="min"?minWidth:stdWidth,R=pitD/2+width,S=Math.PI*R*R,Su=Math.PI*(pitD/2)**2;
 const segment=d=>d>=R?0:d<=-R?Math.PI*R*R:R*R*(Math.acos(Math.max(-1,Math.min(1,d/R)))-(d/R)*Math.sqrt(Math.max(0,1-(d/R)**2)));
 const retainedArea=cuts=>{
  let xmin=-R,xmax=R,ylo=-Infinity,yhi=Infinity;
  for(const c of cuts){if(c.dir==="right")xmax=Math.min(xmax,c.d);if(c.dir==="left")xmin=Math.max(xmin,-c.d);if(c.dir==="up")yhi=Math.min(yhi,c.d);if(c.dir==="down")ylo=Math.max(ylo,-c.d);}
  if(xmin>=xmax||ylo>=yhi)return 0;
  const n=4096,dx=(xmax-xmin)/n;
  const heightAt=x=>{const root=Math.sqrt(Math.max(0,R*R-x*x));return Math.max(0,Math.min(root,yhi)-Math.max(-root,ylo));};
  let sum=heightAt(xmin)+heightAt(xmax);
  for(let i=1;i<n;i++)sum+=(i%2?4:2)*heightAt(xmin+i*dx);
  return sum*dx/3;
 };
 for(const cut of cuts){if(cut.d>R){err.textContent="d"+cut.index+" は改良範囲の半径以下で入力してください。";return null}}
 const full=roundUp2((S-Su)*modHigh);let base=full,mode=shape==="full"?"フル":shape==="one"?"1面カット":shape==="two"?"2面カット":shape==="three"?"3面カット":"4面カット",cutStatus=["—","—","—","—"],overlap="—";
 if(cutCount){const area=cutCount===1?S-segment(cuts[0].d):retainedArea(cuts);base=roundUp2((area-Su)*modHigh);cuts.forEach((cut,i)=>cutStatus[i]=Math.abs(cut.d-pitD/2)<1e-9?"接":"非");overlap=cuts.map(c=>c.dir).join("・")}
 const per=roundUp2(base*1.135),total=roundUp2(per*count);
 return {species,c,h,count,mode,cuts,vertical,horizontal,potD:potD*1000,potH:potH*1000,pitD:pitD*1000,pitH:pitH*1000,width:width*1000,modHigh:modHigh*1000,full,base,per,total,cutStatus,overlap};
}

function fmtMm(n){return Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g,",")}
function diagram(v,idx){
 const R=v.pitD/2+v.width,pit=v.pitD/2,pot=v.potD/2,scale=220/(R*2),cx=260,cy=155,rr=R*scale,pr=pit*scale,por=pot*scale;
 const cutNames={right:"右",left:"左",up:"上",down:"下"};
 const cutMasks=v.cuts.map(c=>{const p=c.d*scale;return c.dir==="right"?`<rect x="${cx+p}" y="0" width="300" height="310" fill="white"/>`:c.dir==="left"?`<rect x="0" y="0" width="${cx-p}" height="310" fill="white"/>`:c.dir==="up"?`<rect x="0" y="0" width="520" height="${cy-p}" fill="white"/>`:`<rect x="0" y="${cy+p}" width="520" height="310" fill="white"/>`}).join("");
 const cutLines=v.cuts.map((c,i)=>{const p=c.d*scale,x=c.dir==="right"?cx+p:c.dir==="left"?cx-p:cx,y=c.dir==="up"?cy-p:c.dir==="down"?cy+p:cy;const x1=c.dir==="right"||c.dir==="left"?x:0,x2=c.dir==="right"||c.dir==="left"?x:520,y1=c.dir==="up"||c.dir==="down"?y:0,y2=c.dir==="up"||c.dir==="down"?y:310,tx=c.dir==="right"||c.dir==="left"?x:cx,ty=c.dir==="up"?y-8:c.dir==="down"?y+16:cy-10;return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#a33" stroke-width="1.8" stroke-dasharray="4 3"/><text x="${tx}" y="${ty}" text-anchor="middle" font-size="11" fill="#a33">d${i+1}・${cutNames[c.dir]}</text>`}).join("");
 const dim=(x1,y1,x2,y2,label,tx,ty,anchor="middle")=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#222" stroke-width="1" marker-start="url(#arr)" marker-end="url(#arr)"/><text x="${tx}" y="${ty}" text-anchor="${anchor}" font-size="12" fill="#111">${label}</text>`;
 const cutCaption=v.cuts.length?"カット面："+v.cuts.map((c,i)=>"d"+(i+1)+" "+cutNames[c.dir]+"・"+fmtMm(c.d*1000)+"mm（中心から）").join("、"):"カットなし";
 return `<div class="drawing-wrap"><div class="drawing-title">縦断面図・横断面図（入力連動）</div><div class="drawings">
 <svg viewBox="0 0 520 340" role="img" aria-label="縦断面図">
 <defs><marker id="arr" markerWidth="6" markerHeight="6" refX="3" refY="3" orient="auto"><path d="M0 0 L6 3 L0 6" fill="none" stroke="#222"/></marker><marker id="arrRed" markerWidth="6" markerHeight="6" refX="3" refY="3" orient="auto"><path d="M0 0 L6 3 L0 6" fill="none" stroke="#a33"/></marker></defs>
 <text x="260" y="18" text-anchor="middle" font-size="13">${v.species}　H${v.h}m　C${v.c}m</text>
 <rect x="50" y="65" width="420" height="175" fill="#f3e7ad" stroke="#333"/>
 <rect x="115" y="65" width="290" height="175" fill="#c9c9c9" stroke="#333"/>
 <rect x="115" y="65" width="290" height="${Math.max(18,Math.min(175,v.modHigh/Math.max(v.pitH,1)*175))}" fill="#c9c9c9"/>
 <path d="M225 65 L225 35 L295 35 L295 65" fill="#b87955" stroke="#333" stroke-width="1.5"/>
 <path d="M205 65 L315 65 L315 145 L260 178 L205 145 Z" fill="#b87955" stroke="#333" stroke-width="1.5"/>
 <text x="82" y="155" text-anchor="middle" font-size="10" transform="rotate(-90 82 155)">ネオX改良範囲</text>
 ${dim(205,190,315,190,"① 鉢径 "+fmtMm(v.potD)+"mm",260,207)}
 ${dim(326,65,326,145,"② 鉢高 "+fmtMm(v.potH)+"mm",337,105,"start")}
 ${dim(115,260,405,260,"③ 植穴径 "+fmtMm(v.pitD)+"mm",260,278)}
 ${dim(425,65,425,240,"④ 植穴高 "+fmtMm(v.pitH)+"mm",437,155,"start")}
 ${dim(405,295,470,295,"⑤ "+fmtMm(v.width)+"mm",438,314)}
 <text x="260" y="332" text-anchor="middle" font-size="12">⑥ 全幅 ${fmtMm(R*2)}mm</text>
 </svg>
 <svg viewBox="0 0 520 340" role="img" aria-label="横断面図">
 <defs><marker id="arr" markerWidth="6" markerHeight="6" refX="3" refY="3" orient="auto"><path d="M0 0 L6 3 L0 6" fill="none" stroke="#222"/></marker><marker id="arrRed" markerWidth="6" markerHeight="6" refX="3" refY="3" orient="auto"><path d="M0 0 L6 3 L0 6" fill="none" stroke="#a33"/></marker></defs>
 <circle cx="${cx}" cy="${cy}" r="${rr}" fill="#f3e7ad" stroke="#333" stroke-width="1.5"/>
 <circle cx="${cx}" cy="${cy}" r="${pr}" fill="#c9c9c9" stroke="#333" stroke-width="1.5"/>
 <circle cx="${cx}" cy="${cy}" r="${por}" fill="#b87955" stroke="#333" stroke-width="1.5"/>
 ${cutMasks}
 ${cutLines}
 <circle cx="${cx}" cy="${cy}" r="${rr}" fill="none" stroke="#333" stroke-width="1.5"/>
 <line x1="${cx}" y1="${cy-rr-10}" x2="${cx}" y2="${cy+rr+10}" stroke="#777" stroke-dasharray="3 3"/>
 ${dim(cx-por,cy-por-9,cx+por,cy-por-9,"① 鉢径 "+fmtMm(v.potD)+"mm",cx,cy-por-15)}
 ${dim(cx-pr,cy+pr+12,cx+pr,cy+pr+12,"③ 植穴径 "+fmtMm(v.pitD)+"mm",cx,cy+pr+27)}
 <text x="260" y="18" text-anchor="middle" font-size="13">横断面図</text>
 <text x="260" y="330" text-anchor="middle" font-size="13">⑥ 全幅 ${fmtMm(R*2)}mm</text>
 </svg></div><div class="drawing-caption">① 鉢径：${fmtMm(v.potD)}mm　② 鉢高：${fmtMm(v.potH)}mm　③ 植穴径：${fmtMm(v.pitD)}mm　④ 植穴高：${fmtMm(v.pitH)}mm　⑤ 改良幅片側：${fmtMm(v.width)}mm　⑥ 全幅：${fmtMm(R*2)}mm<br/>${cutCaption}</div></div>`;
}

function missingFields(el){
 const missing=[];
 if(!el.querySelector(".species").value.trim())missing.push("樹木名");
 if(!el.querySelector(".dbh").value)missing.push("目通り");
 if(!(Number(el.querySelector(".height").value)>0))missing.push("想定樹高");
 if(!(Number(el.querySelector(".count").value)>0))missing.push("株数");
 const name=el.querySelector(".species").value.trim();
 if(name&&!TREES.some(t=>t[0]===name)){if(!el.querySelector(".vertical").value)missing.push("垂直分布");if(!el.querySelector(".horizontal").value)missing.push("水平分布");}
 return missing;
}
function calculate(){
 const method=$("method").value,rows=[];
 [...trees.children].forEach(el=>{
  const v=calc(el,method),line=el.querySelector(".line-result"),missing=missingFields(el);
  if(v){line.textContent="計算完了：必要改良量/株 "+v.per.toFixed(2)+" ㎥ ／ 合計 "+v.total.toFixed(2)+" ㎥";line.className="line-result complete";rows.push(v)}
  else{line.textContent=missing.length?"入力待ち："+missing.join("・")+" を入力してください。":"入力内容を確認してください。";line.className="line-result waiting"}
 });
 const sum=roundUp2(rows.reduce((a,b)=>a+b.total,0)),site=$("site").value.trim();
 $("summary").innerHTML=rows.length?'<div class="result-site">現場名：<strong>'+(site||"未入力")+'</strong></div><div>計算対象 '+rows.length+'種類　<strong><b>'+sum.toFixed(2)+'</b> ㎥</strong></div>':'<div class="result-site">現場名：<strong>'+(site||"未入力")+'</strong></div><div>計算結果は、樹木ごとの必須項目を入力すると表示されます。</div>';
 $("details").innerHTML=rows.map((v,i)=>'<div class="result-card"><div class="result-row"><div class="result-meta"><strong>'+(i+1)+". "+v.species+'</strong><div class="muted">'+v.mode+"・目通り "+v.c+"m・想定樹高 "+v.h+"m・"+v.count+'株</div><div class="muted">根の分布性　垂直分布：'+v.vertical+" ／ 水平分布："+v.horizontal+"　・カット面 "+v.cutStatus.filter(x=>x!=="—").join("／")+"・重なり "+v.overlap+'</div><div class="muted">改良高 '+fmtMm(v.modHigh)+'mm</div></div><div class="number">'+v.per.toFixed(2)+" × "+v.count+" = "+v.total.toFixed(2)+' ㎥</div></div>'+diagram(v,i)+'</div>').join("");
}
$("add").onclick=addTree;$("method").onchange=calculate;$("site").addEventListener("input",calculate);addTree();