function rng(s){return()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function perm(N,R){for(let g=0;g<10000;g++){const p=[];const used=new Set();let ok=true;
  for(let r=0;r<N;r++){const c=[...Array(N).keys()].filter(c=>!used.has(c)&&(r===0||Math.abs(c-p[r-1])>1));if(!c.length){ok=false;break}const x=c[Math.floor(R()*c.length)];p.push(x);used.add(x)}
  if(ok)return p}}
function grow(N,p,R){const reg=Array.from({length:N},()=>Array(N).fill(-1));p.forEach((c,r)=>reg[r][c]=r);
  let left=N*N-N;const D=[[1,0],[-1,0],[0,1],[0,-1]];
  while(left){const r=Math.floor(R()*N),c=Math.floor(R()*N);if(reg[r][c]<0)continue;const [dr,dc]=D[Math.floor(R()*4)];const rr=r+dr,cc=c+dc;
    if(rr>=0&&cc>=0&&rr<N&&cc<N&&reg[rr][cc]<0){reg[rr][cc]=reg[r][c];left--}}
  return reg}
function sols(N,reg,limit=2){const out=[];const p=[];
  (function rec(r,cm,rm){if(out.length>=limit)return;if(r===N){out.push(p.slice());return}
    for(let c=0;c<N;c++){if(cm>>c&1)continue;const g=reg[r][c];if(rm>>g&1)continue;if(r&&Math.abs(c-p[r-1])<=1)continue;p[r]=c;rec(r+1,cm|1<<c,rm|1<<g)}})(0,0,0);return out}
function connected(N,reg,g){let cells=[];for(let r=0;r<N;r++)for(let c=0;c<N;c++)if(reg[r][c]===g)cells.push([r,c]);if(!cells.length)return false;
  const seen=new Set([cells[0].join()]);const st=[cells[0]];while(st.length){const [r,c]=st.pop();for(const [dr,dc] of [[1,0],[-1,0],[0,1],[0,-1]]){const rr=r+dr,cc=c+dc;const k=rr+','+cc;if(rr>=0&&cc>=0&&rr<N&&cc<N&&reg[rr][cc]===g&&!seen.has(k)){seen.add(k);st.push([rr,cc])}}}return seen.size===cells.length}
function repair(N,reg,p,R){for(let it=0;it<300;it++){const S=sols(N,reg,2);if(S.length===1)return true;const alt=S.find(s=>s.join()!==p.join());
  const rows=[...Array(N).keys()].filter(r=>alt[r]!==p[r]).sort(()=>R()-.5);let moved=false;
  for(const r of rows){const c=alt[r];const g=reg[r][c];const nb=[[1,0],[-1,0],[0,1],[0,-1]].map(([dr,dc])=>[r+dr,c+dc]).filter(([a,b])=>a>=0&&b>=0&&a<N&&b<N&&reg[a][b]!==g).sort(()=>R()-.5);
    for(const [a,b] of nb){reg[r][c]=reg[a][b];if(connected(N,reg,g)){moved=true;break}reg[r][c]=g}if(moved)break}
  if(!moved)return false}return false}
function count(N,reg,limit=2){let n=0;const p=[];
  (function rec(r,cm,rm){if(n>=limit)return;if(r===N){n++;return}
    for(let c=0;c<N;c++){if(cm>>c&1)continue;const g=reg[r][c];if(rm>>g&1)continue;if(r&&Math.abs(c-p[r-1])<=1)continue;p[r]=c;rec(r+1,cm|1<<c,rm|1<<g)}})(0,0,0);
  return n}
// difficulty: count solver nodes with simple propagation? use plain backtrack nodes
function nodes(N,reg){let k=0;const p=[];(function rec(r,cm,rm){k++;if(r===N)return;for(let c=0;c<N;c++){if(cm>>c&1)continue;const g=reg[r][c];if(rm>>g&1)continue;if(r&&Math.abs(c-p[r-1])<=1)continue;p[r]=c;rec(r+1,cm|1<<c,rm|1<<g)}})(0,0,0);return k}
const sizes=[5,5,6,6,7,7,7,8,8,8,9,9,9,10,10];
const out=[];let seed=7;
for(const N of sizes){let best=null,tries=0;
  while(tries<4000){tries++;const R=rng(seed++);const p=perm(N,R);const reg=grow(N,p,R);if(!repair(N,reg,p,R))continue;
    const sc=nodes(N,reg);if(!best||sc>best.sc)best={reg,sc,p};if(best&&tries>200)break}
  // relabel regions in reading order
  const map={};let k=0;const rows=best.reg.map(row=>row.map(g=>{if(map[g]==null)map[g]=k++;return map[g].toString(36)}).join(''));
  out.push(rows);console.error(N,best.sc,tries)}
console.log(JSON.stringify(out));
