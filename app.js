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
function addTree(){const n=trees.children.length+1,el=document.createElement("article");el.className="tree";el.innerHTML=`<div class="tree-head"><strong>樹木 <span class="idx">${n}</span></strong><button class="remove" type="button">削除</button></div><div class="fields"><label>樹木名<select class="species"><option value="">選択してください</option>${TREES.map(t=>`<option>${t[0]}</option>`).join("")}</select></label><label>目通り（m）<select class="dbh"><option value="">選択</option>${M.map(r=>`<option value="${r[0]}">${r[0]}</option>`).join("")}</select></label><label>高さ（m）<input class="height" type="number" min="0" step=".1" placeholder="例：8"></label><label>株数<input class="count" type="number" min="1" step="1" value="1"></label></div><div class="cut-fields"><label>改良形状<select class="shape"><option value="full">フル</option><option value="one">1面カット</option><option value="two">2面カット</option></select></label><label>カット面 d1（mm）<input class="d1" type="number" min="0" step="1" value="0"></label><label class="d2wrap" hidden>カット面 d2（mm）<input class="d2" type="number" min="0" step="1" value="0"></label></div><div class="line-result muted">入力待ち</div><div class="error"></div>`;
el.querySelector(".remove").onclick=()=>{el.remove();renumber();calculate()};el.querySelector(".shape").onchange=()=>{el.querySelector(".d2wrap").hidden=el.querySelector(".shape").value!=="two";calculate()};el.querySelectorAll("input,select").forEach(x=>x.addEventListener("input",calculate));trees.append(el);renumber();calculate()}
function renumber(){[...trees.children].forEach((e,i)=>e.querySelector(".idx").textContent=i+1)}
function roundUp2(x){return Math.ceil((x-1e-10)*100)/100}
function calc(el,method){const species=el.querySelector(".species").value,c=+el.querySelector(".dbh").value,h=+el.querySelector(".height").value,count=+el.querySelector(".count").value,shape=el.querySelector(".shape").value,d1=+el.querySelector(".d1").value/1000,d2=+el.querySelector(".d2").value/1000;const err=el.querySelector(".error");err.textContent="";if(!species||!c||!(h>0)||!(count>0))return null;if(shape!=="full"&&(!Number.isFinite(d1)||d1<0)){err.textContent="d1 は0以上の数値で入力してください。";return null}if(shape==="two"&&(!Number.isFinite(d2)||d2<0)){err.textContent="d2 は0以上の数値で入力してください。";return null}
const t=TREES.find(x=>x[0]===species),r=M.find(x=>x[0]===c);if(!t||!r)return null;const [,,rootV,rootD,potD,potH,pitD,pitH]=r;
const factor=t[2]==="分散型"?.8:t[2]==="中間型"?.65:.5;
const modHigh=t[1]==="深根型"||c<.9?pitH:potH;
const maxWidth=r[15],stdWidth=Math.ceil((maxWidth*factor)*100)/100,minWidth=Math.ceil(((pitD/2+maxWidth)*factor-pitD/2)*100)/100;
const width=method==="max"?maxWidth:method==="min"?minWidth:stdWidth;
const R=pitD/2+width,S=Math.PI*R*R,Su=Math.PI*(pitD/2)**2;
const segment=d=>d===0?0:.5*R*R*(2*Math.acos(Math.max(-1,Math.min(1,d/R)))-Math.sin(2*Math.acos(Math.max(-1,Math.min(1,d/R)))));
if(shape!=="full"&&d1>R){err.textContent="d1 は改良範囲の半径以下で入力してください。";return null}
if(shape==="two"&&d2>R){err.textContent="d2 は改良範囲の半径以下で入力してください。";return null}
const full=roundUp2((S-Su)*modHigh);let base=full,mode="フル",cutStatus=["—","—"],overlap="—";
if(shape==="one"){mode="1面カット";const s1=segment(d1);base=roundUp2((S-Su-s1)*modHigh);cutStatus[0]=Math.abs(d1-pitD/2)<1e-9?"接":"非"}
if(shape==="two"){mode="2面カット";const s1=segment(d1),s2=segment(d2),D=Math.sqrt(Math.max(0,R*R-d1*d1)),sum=s1+s2;cutStatus=[Math.abs(d1-pitD/2)<1e-9?"接":"非",Math.abs(d2-pitD/2)<1e-9?"接":"非"];if(D>d2){overlap="重";const intersection=(S-4*d1*d2)/2,removed=(sum+intersection)*.5;base=roundUp2((S-Su-removed)*modHigh)}else{overlap=Math.abs(D-d2)<1e-9?"突":"離";base=roundUp2((S-Su-sum)*modHigh)}}
const per=roundUp2(base*1.135),total=roundUp2(per*count);return {species,c,h,count,mode,d1:d1*1000,d2:d2*1000,rootV:t[1],rootH:t[2],potD:potD*1000,potH:potH*1000,pitD:pitD*1000,pitH:pitH*1000,width:width*1000,modHigh:modHigh*1000,full,base,per,total,cutStatus,overlap}}

function diagram(v,idx){
 const R=v.pitD/2+v.width, pit=v.pitD/2, pot=v.potD/2, scale=220/(R*2), cx=250,cy=150,rr=R*scale,pr=pit*scale,por=pot*scale;
 const cutLines=v.mode==="1面カット"?[v.d1]:v.mode==="2面カット"?[v.d1,v.d2]:[];
 const cuts=cutLines.map((d,i)=>{const x=cx+(i===0?1:-1)*d*scale;return `<line x1="${x}" y1="${cy-rr-8}" x2="${x}" y2="${cy+rr+8}" stroke="#9a5b42" stroke-width="2" stroke-dasharray="5 4"/>`}).join("");
 const masks=cutLines.map((d,i)=>{const x=cx+(i===0?1:-1)*d*scale;return i===0?`<rect x="${x}" y="0" width="300" height="300" fill="white"/>`:`<rect x="0" y="0" width="${x}" height="300" fill="white"/>`}).join("");
 const cutsCaption=cutLines.length?`カット位置：${cutLines.map(x=>Math.round(x)).join(" / ")} mm`:"カットなし";
 return `<div class="drawing-wrap"><div class="drawing-title">断面図・平面図（入力連動）</div><div class="drawings">
 <svg viewBox="0 0 520 300" role="img" aria-label="植栽基盤断面図">
 <rect x="18" y="55" width="484" height="190" fill="#f3e7ad" stroke="#333" stroke-width="1.5"/>
 <rect x="105" y="55" width="310" height="190" fill="#c9c9c9" stroke="#333" stroke-width="1.5"/>
 <rect x="105" y="55" width="310" height="${Math.max(20,Math.min(190,v.modHigh/Math.max(v.pitH,1)*190))}" fill="#c9c9c9" stroke="none"/>
 <path d="M230 55 L230 20 L290 20 L290 55" fill="#b87955" stroke="#333" stroke-width="1.5"/>
 <path d="M210 55 L310 55 L310 145 L260 175 L210 145 Z" fill="#b87955" stroke="#333" stroke-width="1.5"/>
 <line x1="18" y1="245" x2="502" y2="245" stroke="#333"/>
 <line x1="105" y1="260" x2="415" y2="260" stroke="#333"/><text x="260" y="280" text-anchor="middle" font-size="13">③ 植穴径 ${v.pitD.toFixed(0)} mm</text>
 <line x1="425" y1="55" x2="425" y2="245" stroke="#333"/><text x="438" y="153" font-size="13">④ ${v.pitH.toFixed(0)} mm</text>
 <text x="260" y="15" text-anchor="middle" font-size="13">${v.species}　H${v.h}　C${v.c}</text>
 <text x="260" y="225" text-anchor="middle" font-size="12">ネオX 改良範囲</text>
 <text x="18" y="38" font-size="12">断面模式図</text></svg>
 <svg viewBox="0 0 500 300" role="img" aria-label="植栽基盤平面図">
 <circle cx="${cx}" cy="${cy}" r="${rr}" fill="#f3e7ad" stroke="#333" stroke-width="1.5"/>
 ${masks}
 <circle cx="${cx}" cy="${cy}" r="${pr}" fill="#c9c9c9" stroke="#333" stroke-width="1.5"/>
 <circle cx="${cx}" cy="${cy}" r="${por}" fill="#b87955" stroke="#333" stroke-width="1.5"/>
 <circle cx="${cx}" cy="${cy}" r="${rr}" fill="none" stroke="#333" stroke-width="1.5"/>
 ${cuts}
 <text x="250" y="290" text-anchor="middle" font-size="13">⑥ 全幅 ${(R*2*1000).toFixed(0)} mm</text>
 <text x="250" y="18" text-anchor="middle" font-size="13">平面図</text>
 <text x="250" y="155" text-anchor="middle" font-size="11">鉢</text>
 </svg></div><div class="drawing-caption">① 鉢径 ${v.potD.toFixed(0)} mm　② 鉢高 ${v.potH.toFixed(0)} mm　③ 植穴径 ${v.pitD.toFixed(0)} mm　④ 植穴高 ${v.pitH.toFixed(0)} mm　⑤ 改良幅片側 ${v.width.toFixed(0)} mm　⑥ 全幅 ${(R*2*1000).toFixed(0)} mm<br/>${cutsCaption}</div></div>`;
}
\nfunction calculate(){const method=$("method").value,rows=[];[...trees.children].forEach(el=>{const v=calc(el,method);el.querySelector(".line-result").textContent=v?`必要改良量/株 ${v.per.toFixed(2)} ㎥　／　合計 ${v.total.toFixed(2)} ㎥`:"入力待ち";if(v)rows.push(v)});const sum=roundUp2(rows.reduce((a,b)=>a+b.total,0));$("summary").innerHTML=rows.length?`計算対象 ${rows.length}種類　<strong><b>${sum.toFixed(2)}</b> ㎥</strong>`:"入力すると計算結果が表示されます。";$("details").innerHTML=rows.map((v,i)=>`<div class="result-card"><div class="result-row"><div><strong>${i+1}. ${v.species}</strong><div class="muted">${v.mode}・目通り ${v.c}m・${v.count}株・カット面 ${v.cutStatus.join("／")}・重なり ${v.overlap}</div><div class="muted">鉢径 ${v.potD.toFixed(0)}mm／鉢高 ${v.potH.toFixed(0)}mm／植穴径 ${v.pitD.toFixed(0)}mm／植穴高 ${v.pitH.toFixed(0)}mm／改良高 ${v.modHigh.toFixed(0)}mm／改良幅片側 ${v.width.toFixed(0)}mm</div></div><div class="number">${v.per.toFixed(2)} × ${v.count} = ${v.total.toFixed(2)} ㎥</div></div>${diagram(v,i)}</div>`).join("")}
$("add").onclick=addTree;$("method").onchange=calculate;addTree();