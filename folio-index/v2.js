'use strict';
window.FolioV2={
 $:s=>document.querySelector(s),
 esc:s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])),
 async json(path){const r=await fetch(path);if(!r.ok)throw new Error('资料未能载入：'+path);return r.json();},
 toast(text){const el=document.querySelector('#v2toast');el.textContent=text;el.classList.add('visible');clearTimeout(this.timer);this.timer=setTimeout(()=>el.classList.remove('visible'),2200);},
 svg(diagram,id,active=-1){
  const e=this.esc,nodes=diagram.nodes||[],edges=diagram.edges||[],compact=id.startsWith('WF-'),w=compact?560:Math.max(640,nodes.length*137),h=compact?300:175,nw=compact?142:94,nh=compact?62:56;
  const positions=nodes.map((n,i)=>compact?{x:[25,207,389,389,207][i],y:i<3?60:170}:{x:30+i*(w-60-nw)/Math.max(1,nodes.length-1),y:32});
  const lookup=Object.fromEntries(nodes.map((n,i)=>[n.id,i])),marker='arrow-'+id.replace(/[^a-zA-Z0-9-]/g,'');
  const describe=nodes.map(n=>n.label).join(' → ')+'. '+edges.filter(x=>x.label).map(x=>x.label).join('；');
  let paths=edges.map(edge=>{const a=lookup[edge.from],b=lookup[edge.to];if(a===undefined||b===undefined)return'';const A=positions[a],B=positions[b];let path,label='',isReturn=b<=a;
   if(a===b){path=`M${A.x+nw-15} ${A.y}C${A.x+nw+50} ${A.y-65},${A.x-35} ${A.y-65},${A.x+20} ${A.y}`;label=`<text class="edge-label" x="${A.x+nw/2}" y="${A.y-45}" text-anchor="middle">${e(edge.label||'重试')}</text>`;}
   else if(b<a){const bottom=compact?276:134;path=`M${A.x+nw/2} ${A.y+nh}V${bottom}H${B.x+nw/2}V${B.y+nh+5}`;label=`<text class="edge-label" x="${(A.x+B.x)/2+nw/2}" y="${bottom+17}" text-anchor="middle">${e(edge.label||'返回')}</text>`;}
   else if(A.y===B.y){path=A.x<B.x?`M${A.x+nw} ${A.y+nh/2}H${B.x-7}`:`M${A.x} ${A.y+nh/2}H${B.x+nw+7}`;}
   else{path=`M${A.x+nw/2} ${A.y+nh}V${B.y-7}`;}
   return `<path class="${isReturn?'edge-return':'edge'}" d="${path}" marker-end="url(#${marker})"/>${label}`;
  }).join('');
  const body=nodes.map((n,i)=>{const P=positions[i],lines=String(n.label).match(new RegExp('.{1,'+(compact?14:8)+'}','gu'))||[''];const fs=compact?12:11;const start=P.y+nh/2-(lines.length-1)*7+4;return `<g class="${i===active?'node-current':i<active?'node-done':''}"><rect class="node-box" x="${P.x}" y="${P.y}" width="${nw}" height="${nh}" rx="9"/>${lines.map((s,j)=>`<text style="font-size:${fs}px" x="${P.x+nw/2}" y="${start+j*14}" text-anchor="middle">${e(s)}</text>`).join('')}</g>`;}).join('');
  return `<svg class="mechanism-svg${compact?' compact-svg':''}" viewBox="0 0 ${w} ${h}" role="img" aria-labelledby="title-${marker} desc-${marker}"><title id="title-${marker}">${e(diagram.label||'中文机制示意')}</title><desc id="desc-${marker}">${e(describe)}</desc><defs><marker id="${marker}" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0 8 4 0 8" fill="#aab3c0"/></marker></defs>${paths}${body}</svg>`;
 }
};
