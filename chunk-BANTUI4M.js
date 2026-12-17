import{a}from"./chunk-Z4VM6G2G.js";var d=[239,187,191],g=new Set(["csv","tsv"]);function m(t,e){try{return new TextDecoder(t,{fatal:!0}).decode(e),!0}catch{return!1}}function T(t){let e,n;if(t[0]===255&&t[1]===254?e="utf-16le":t[0]===254&&t[1]===255&&(e="utf-16be"),e)n=a(t);else try{n=new TextDecoder("utf-8",{fatal:!0}).decode(t),e="utf-8"}catch{n=a(t),e=n===new TextDecoder("utf-8").decode(t)?"utf-8":"euc-kr"}let o=n.includes("�")&&!m(e,t),f=e==="utf-8"&&t[0]===d[0]&&t[1]===d[1]&&t[2]===d[2],r=n.match(/\r\n|\r|\n/g)??[];return{text:n.replace(/\r\n?/g,`
`),eol:p(r),ends:r,bom:f,encoding:e,broken:o}}function p(t){let e={"\n":0,"\r\n":0,"\r":0};for(let n of t)e[n]++;return e[`\r
`]>e[`
`]&&e[`\r
`]>=e["\r"]?`\r
`:e["\r"]>e[`
`]&&e["\r"]>e[`\r
`]?"\r":`
`}function w(t,e){let{ends:n,eol:o}=e;if(n.every(c=>c===o))return o===`
`?t:t.replace(/\n/g,o);let f=e.text.split(`
`),r=t.split(`
`),l=Math.min(f.length,r.length),i=0;for(;i<l&&f[i]===r[i];)i++;let s=0;for(;s<l-i&&f[f.length-1-s]===r[r.length-1-s];)s++;let h=f.length-r.length,x=r[0];for(let c=0;c<r.length-1;c++){let u=o;c<i&&c<n.length?u=n[c]:c+1>=r.length-s&&c+h>=0&&(u=n[c+h]),x+=u+r[c+1]}return x}function $(t,e,n){let o=e.encoding!=="utf-8",f=o?g.has(n):e.bom,r=new TextEncoder().encode(w(t,e));if(!f)return{data:r,converted:o};let l=new Uint8Array(r.length+d.length);return l.set(d),l.set(r,d.length),{data:l,converted:o}}function k(t,e="편집"){let n=String(t??"").split(/[\\/]/).pop().trim()||"문서",o=n.lastIndexOf(".");return o>0?`${n.slice(0,o)}_${e}${n.slice(o)}`:`${n}_${e}`}function S(t){return{md:"text/markdown",csv:"text/csv",tsv:"text/tab-separated-values"}[t]??"text/plain"}export{T as a,$ as b,k as c,S as d};
