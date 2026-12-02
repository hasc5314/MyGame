// Grid codes: '.' water, '#' rock, digit/letter lighthouse placeholder 'L', 'b' boat (water)
function rng(seed){return function(){seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const D=[[-1,0],[0,1],[1,0],[0,-1]];
function make(W,H,seed,rockP,maxArm){
  const R=rng(seed);
  const g=[];for(let r=0;r<H;r++){g.push([]);for(let c=0;c<W;c++)g[r].push(R()<rockP?'#':'.')}
  const cov=g.map(row=>row.map(x=>x==='#'));
  const lights=[];
  let guard=0;
  while(guard++<500){
    const un=[];for(let r=0;r<H;r++)for(let c=0;c<W;c++)if(!cov[r][c])un.push([r,c]);
    if(!un.length)break;
    const [r,c]=un[Math.floor(R()*un.length)];
    g[r][c]='L';cov[r][c]=true;
    const arms=[0,0,0,0];
    const order=[0,1,2,3].sort(()=>R()-.5);
    for(const d of order){
      const lim=1+Math.floor(R()*maxArm);
      let k=0,rr=r+D[d][0],cc=c+D[d][1];
      while(k<lim&&rr>=0&&cc>=0&&rr<H&&cc<W&&!cov[rr][cc]&&g[rr][cc]==='.'){cov[rr][cc]=true;k++;rr+=D[d][0];cc+=D[d][1]}
      arms[d]=k;
    }
    lights.push({r,c,arms,n:arms.reduce((a,b)=>a+b)});
  }
  // lighthouses with n=0 -> rock
  for(const L of lights)if(L.n===0)g[L.r][L.c]='#';
  const ls=lights.filter(L=>L.n>0);
  return {W,H,g,lights:ls};
}
function solve(P,limit=2){
  const {W,H,g,lights}=P;
  const isL=(r,c)=>lights.some(L=>L.r===r&&L.c===c);
  // options per lighthouse
  const opts=lights.map(L=>{
    const reach=D.map(([dr,dc])=>{let k=0,r=L.r+dr,c=L.c+dc;while(r>=0&&c>=0&&r<H&&c<W&&g[r][c]==='.'&&!isL(r,c)){k++;r+=dr;c+=dc}return k});
    const res=[];
    for(let a=0;a<=reach[0];a++)for(let b=0;b<=reach[1];b++)for(let c=0;c<=reach[2];c++){const d=L.n-a-b-c;if(d>=0&&d<=reach[3])res.push([a,b,c,d])}
    return res.map(arms=>{const cells=[];arms.forEach((k,di)=>{for(let i=1;i<=k;i++)cells.push((L.r+D[di][0]*i)*W+L.c+D[di][1]*i)});return {arms,cells}});
  });
  const water=[];for(let r=0;r<H;r++)for(let c=0;c<W;c++)if(g[r][c]==='.'&&!isL(r,c))water.push(r*W+c);
  const used=new Uint8Array(W*H);let count=0,sol=null,nodes=0;
  const done=new Array(lights.length).fill(false);
  function rec(){
    nodes++;
    if(count>=limit)return;
    // pick unassigned light with fewest valid options
    let best=-1,bo=null;
    for(let i=0;i<lights.length;i++)if(!done[i]){const v=opts[i].filter(o=>o.cells.every(x=>!used[x]));if(!v.length)return;if(!bo||v.length<bo.length){best=i;bo=v}}
    if(best<0){if(water.every(x=>used[x])){count++;if(!sol)sol=lights.map((L,i)=>cur[i])}return}
    // pruning: every uncovered water cell must still be reachable by some unassigned light option
    done[best]=true;
    for(const o of bo){o.cells.forEach(x=>used[x]=1);cur[best]=o.arms;
      if(coverable())rec();
      o.cells.forEach(x=>used[x]=0)}
    done[best]=false;
  }
  const cur=[];
  function coverable(){
    const can=new Uint8Array(W*H);
    for(let i=0;i<lights.length;i++)if(!done[i])for(const o of opts[i])if(o.cells.every(x=>!used[x]))o.cells.forEach(x=>can[x]=1);
    return water.every(x=>used[x]||can[x]);
  }
  rec();
  return {count,sol,nodes};
}
module.exports={make,solve};
if(require.main===module){
  const specs=[[4,4,.08,2],[5,5,.1,3],[5,5,.1,3],[6,6,.1,3],[6,6,.12,4],[6,6,.1,4],[7,7,.12,4],[7,7,.1,5],[7,7,.12,5],[8,8,.12,5],[8,8,.1,5],[8,8,.12,6]];
  const out=[];
  let seed=1;
  specs.forEach(([W,H,rp,ma],i)=>{
    let best=null;
    for(let t=0;t<4000;t++){
      const P=make(W,H,seed++,rp,ma);
      const nl=P.lights.length;
      if(nl<2)continue;
      if(P.lights.some(L=>L.n===1)&&W>5&&Math.random()<.5)continue;
      const s=solve(P,2);
      if(s.count!==1)continue;
      const score=s.nodes;
      // prefer harder (more nodes) but with moderate light count
      if(!best||score>best.score)best={P,score};
      if(t>300&&best)break;
    }
    const P=best.P;
    // add boats on some water cells (decor)
    const rows=P.g.map((row,r)=>row.map((x,c)=>{const L=P.lights.find(L=>L.r===r&&L.c===c);return L?String(L.n>9?String.fromCharCode(55+L.n):L.n):x}).join(''));
    out.push({rows,score:best.score});
    console.error(i,W,best.score,P.lights.length);
  });
  console.log(JSON.stringify(out.map(o=>o.rows)));
}
