import{X as g,U as e,B as N}from"./index-CkJKsYoh.js";import{C as h,c as x,d as u,b as f,a as j}from"./card-BWwM65Zj.js";import{T as v,d as T,e as b,c as d,a as y,b as m}from"./table-CA3HBaUC.js";import{A as $}from"./auto-resize-textarea-DeKi5JV_.js";import{F as w}from"./file-text-CwaInTTb.js";const M=`d -> 一;
d -> 二;
d -> 三;
d -> 四;
d -> 五;
d -> 六;
d -> 七;
d -> 八;
d -> 九;
d -> 两;
w -> 十;
w -> 百;
w -> 千;
w -> 万;
w -> 亿;
z -> 零;
T -> 十
D -> d
L -> N z;
N -> D w;
N -> N d;
N -> N w;
N -> L d;
N -> T d;
S -> N;`;function S(r){const t=E(r),s=z(t),n=B(t),l=Object.keys(n).filter(i=>n[i].leftCount>0).sort(),a=Object.keys(n).filter(i=>n[i].leftCount===0).sort(),o=new Map;for(const i of Object.keys(n))o.set(i,n[i].items.length);const c=l.flatMap(i=>n[i].items.map(C=>({symbol:i,count:o.get(i)??0,...C})));return{rules:t,summary:`共有 ${t.length} 条规则，${s.length>0?`发现 ${s.length} 组重复规则`:"没有重复规则"}`,duplicates:s,terminals:a,nonTerminals:l,environments:c,sameEnvironmentMessages:k(n,l)}}function E(r){return r.split(/\r?\n/).map((t,s)=>L(t,s+1)).filter(t=>!!t)}function L(r,t){const s=r.replace(/[\t\r]+/g," ").trim();if(!s||s.startsWith(";"))return null;const[n,...l]=s.split(";"),a=l.join(";").trim(),o=n.match(/^(.+?)\s*->\s*(.+)$/);if(!o)return null;const c=o[1].trim(),i=o[2].trim().split(/\s+/).filter(Boolean);return!c||i.length===0?null:{left:c,right:i,note:a,line:t,source:`${c} -> ${i.join(" ")}`}}function z(r){const t=new Map;for(const s of r)t.set(s.source,[...t.get(s.source)??[],s.line]);return[...t.entries()].filter(([,s])=>s.length>1).map(([s,n])=>({rule:s,lines:n}))}function B(r){const t={};for(const s of r){t[s.left]??={leftCount:0,items:[]},t[s.left].leftCount+=1;for(let n=0;n<s.right.length;n+=1){const l=s.right[n];t[l]??={leftCount:0,items:[]},t[l].items.push({father:s.left,left:s.right[n-1]??"NULL",right:s.right[n+1]??"NULL",line:s.line})}}return t}function k(r,t){const s=new Map;for(const n of t)for(const l of r[n].items){const a=`${l.father} -> ${l.left} * ${l.right}`;s.set(a,[...s.get(a)??[],n])}return[...s.entries()].filter(([,n])=>new Set(n).size>1).map(([n,l])=>`非终结符 ${[...new Set(l)].sort().join("、")} 存在相同的分布环境：${n}`).sort()}const D="CFG 规则分析",P="分析文法规则、终结符、非终结符和分布环境。";function R(){const[r,t]=g.useState(M),s=g.useMemo(()=>S(r),[r]);return e.jsx(N,{title:D,icon:e.jsx(w,{}),canGoBack:!0,children:e.jsxs("div",{className:"grid gap-3 xl:grid-cols-[minmax(0,22rem)_minmax(0,1fr)]",children:[e.jsxs(h,{children:[e.jsxs(x,{children:[e.jsx(u,{children:"规则输入"}),e.jsx(f,{children:P})]}),e.jsx(j,{children:e.jsx($,{value:r,onChange:n=>t(n.currentTarget.value),className:"font-mono text-xs"})})]}),e.jsxs("div",{className:"space-y-3",children:[e.jsxs(h,{children:[e.jsxs(x,{children:[e.jsx(u,{children:"概览"}),e.jsx(f,{children:s.summary})]}),e.jsxs(j,{className:"grid gap-2 md:grid-cols-3",children:[e.jsx(p,{label:"终结符",value:s.terminals.join(" · ")||"无"}),e.jsx(p,{label:"非终结符",value:s.nonTerminals.join(" · ")||"无"}),e.jsx(p,{label:"重复规则",value:s.duplicates.length.toString()})]})]}),e.jsxs(h,{children:[e.jsxs(x,{children:[e.jsx(u,{children:"分布环境"}),e.jsx(f,{children:"左邻、父节点、右邻和行号。"})]}),e.jsx(j,{children:e.jsxs(v,{children:[e.jsx(T,{children:e.jsxs(b,{children:[e.jsx(d,{children:"符号"}),e.jsx(d,{children:"父节点"}),e.jsx(d,{children:"左邻"}),e.jsx(d,{children:"右邻"}),e.jsx(d,{children:"行号"})]})}),e.jsx(y,{children:s.environments.slice(0,40).map((n,l)=>e.jsxs(b,{children:[e.jsx(m,{children:n.symbol}),e.jsx(m,{children:n.father}),e.jsx(m,{children:n.left}),e.jsx(m,{children:n.right}),e.jsx(m,{children:n.line})]},`${n.symbol}-${n.line}-${l}`))})]})})]}),s.sameEnvironmentMessages.length>0?e.jsxs(h,{children:[e.jsxs(x,{children:[e.jsx(u,{children:"相同分布环境"}),e.jsx(f,{children:"提示可能需要进一步合并或重写的规则。"})]}),e.jsx(j,{className:"space-y-2 text-sm",children:s.sameEnvironmentMessages.map(n=>e.jsx("div",{className:"rounded-md border p-2",children:n},n))})]}):null]})]})})}function p({label:r,value:t}){return e.jsxs("div",{className:"rounded-md border p-3",children:[e.jsx("div",{className:"text-muted-foreground text-xs",children:r}),e.jsx("div",{className:"mt-1 text-sm",children:t})]})}const A=R;export{A as component};
