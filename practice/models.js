"use strict";
// Pure numerical models; also loadable from Node for regression tests.
const PracticeModels=(()=>{
const pick=(a,r)=>a[Math.min(a.length-1,Math.floor(r()*a.length))];
const integer=(a,b,r)=>a+Math.floor(r()*(b-a+1));
const fmt=x=>Number.isFinite(x)?Number(x.toPrecision(10)).toString():"undefined";
const signed=x=>x<0?"−"+fmt(-x):"+"+fmt(x);
const poly=(x,p)=>p.reduce((s,c,i)=>s+c*x**i,0);
const rk=(f,t,y,h,method)=>{const k1=f(t,y);if(method==="Euler")return y+h*k1;if(method==="Heun")return y+h*(k1+f(t+h,y+h*k1))/2;const k2=f(t+h/2,y+h*k1/2),k3=f(t+h/2,y+h*k2/2),k4=f(t+h,y+h*k3);return y+h*(k1+2*k2+2*k3+k4)/6;};
const phaseCases=[
 {roots:[-1,0,1],powers:[1,1,1],sign:-1},
 {roots:[-2,0,2],powers:[1,2,1],sign:1},
 {roots:[-1,1,2],powers:[1,1,2],sign:-1},
 {roots:[-2,-1,1],powers:[2,1,1],sign:1},
 {roots:[-1,1],powers:[2,2],sign:-1},
 {roots:[-2,0,2],powers:[1,1,1],sign:1},
 {roots:[-1,0,2],powers:[2,2,1],sign:-1},
 {roots:[0],powers:[3],sign:-1},
 {roots:[0],powers:[2],sign:1}
];
function phase(i){const c=phaseCases[i],f=y=>c.sign*c.roots.reduce((p,a,j)=>p*(y-a)**c.powers[j],1);
 const samples=[c.roots[0]-1,...c.roots.slice(1).map((x,j)=>(x+c.roots[j])/2),c.roots.at(-1)+1];
 const signs=samples.map(x=>Math.sign(f(x)));
 const types=c.roots.map((x,j)=>signs[j]===1&&signs[j+1]===-1?"stable":signs[j]===-1&&signs[j+1]===1?"unstable":"semistable");
 const sides=c.roots.map((x,j)=>types[j]!=="semistable"?"":signs[j]===1?"attracts from below; repels above":"repels below; attracts from above");
 const formula="y′ = "+(c.sign<0?"−":"")+c.roots.map((x,j)=>"("+(x===0?"y":"y "+(x<0?"+ "+(-x):"− "+x))+")"+(["","", "²","³"][c.powers[j]])).join("");
 return {...c,samples,signs,types,sides,formula,f};}
const topics={
 bisection:["1","Bisection","bisection"],newton:["1","Newton iteration","newton"],fixed:["1","Fixed-point iteration","fixed"],errors:["1","Absolute and relative error","float"],
 divided:["2","Divided differences","tables"],neville:["2","Neville evaluation","tables"],least:["2","Least squares","least"],difference:["2","Centered difference","diff"],simpson:["2","Simpson's rule","quad"],trap:["2","Trapezoidal rule","quad"],
 euler:["3","Euler method","euler"],heun:["3","Improved Euler","stages"],taylor:["3","Taylor method of order 2","stages"],rk4:["3","Classical RK4","stages"],lte:["3","Normalized local truncation error","euler"]
};
function problem(id,r=Math.random){const I=(a,b)=>integer(a,b,r),a=I(1,4),b=I(1,4),h=pick([.25,.5,1],r);
 switch(id){
 case "bisection":{const k=I(2,5),c=k*k+k,x=k,m=x+.5,f=t=>t*t-c;return {prompt:"For f(x)=x²−"+c+" on ["+x+", "+(x+1)+"], compute the first midpoint p₁ and the retained interval [a₂,b₂].",fields:["p₁","a₂","b₂"],answers:[m,x,m],hint:"Evaluate f at both endpoints and the midpoint; retain the sign change.",steps:["p₁=("+x+"+"+(x+1)+")/2="+fmt(m),"f(p₁)="+fmt(f(m))+" > 0, while f("+x+")="+fmt(f(x))+" < 0.","Retain ["+x+", "+fmt(m)+"]."]};}
 case "newton":{const c=a*a+b,p=a+1,f=p*p-c,d=2*p,ans=p-f/d;return {prompt:"Apply one Newton step to f(x)=x²−"+c+" with p₀="+p+".",fields:["p₁"],answers:[ans],hint:"Use p₁=p₀−f(p₀)/f′(p₀).",steps:["f(p₀)="+f+", f′(p₀)="+d,"p₁="+p+"−("+f+")/"+d+"="+fmt(ans)]};}
 case "fixed":{const x=a,g=t=>(t+b)/2,p=g(x),q=g(p);return {prompt:"For g(x)=(x+"+b+")/2 and p₀="+x+", compute p₁ and p₂.",fields:["p₁","p₂"],answers:[p,q],hint:"Use the new iterate as the input to the next step.",steps:["p₁=("+x+"+"+b+")/2="+fmt(p),"p₂=("+fmt(p)+"+"+b+")/2="+fmt(q)]};}
 case "errors":{const exact=10+a,approx=exact+b/10,e=Math.abs(approx-exact);return {prompt:"Exact value p="+exact+" and approximation p*="+fmt(approx)+". Compute absolute error and relative error (not percent).",fields:["Absolute error","Relative error"],answers:[e,e/Math.abs(exact)],hint:"Divide absolute error by the magnitude of the exact value.",steps:["Absolute error=|"+exact+"−"+fmt(approx)+"|="+fmt(e),"Relative error="+fmt(e)+"/"+exact+"="+fmt(e/exact)]};}
 case "divided":{const xs=[0,1,3],ys=[b,a+b,9+a*3+b],d0=ys[1]-ys[0],d1=(ys[2]-ys[1])/2,d2=(d1-d0)/3;return {prompt:"Data: (0,"+ys[0]+"), (1,"+ys[1]+"), (3,"+ys[2]+"). Find f[0,1], f[1,3], f[0,1,3].",fields:["f[0,1]","f[1,3]","f[0,1,3]"],answers:[d0,d1,d2],hint:"Second divided difference uses the outer-node distance 3−0.",steps:["f[0,1]=("+ys[1]+"−"+ys[0]+")/1="+fmt(d0),"f[1,3]=("+ys[2]+"−"+ys[1]+")/2="+fmt(d1),"f[0,1,3]=("+fmt(d1)+"−"+fmt(d0)+")/3="+fmt(d2)]};}
 case "neville":{const x=h,y0=a,y1=a+b,ans=((x-0)*y1-(x-2)*y0)/2;return {prompt:"With (x₀,y₀)=(0,"+y0+"), (x₁,y₁)=(2,"+y1+"), use Neville's recursion to evaluate Q₁,₁ at x="+h+".",fields:["Q₁,₁"],answers:[ans],hint:"Q₁,₁=((x−x₀)y₁−(x−x₁)y₀)/(x₁−x₀).",steps:["Q₁,₁=("+h+"·"+y1+"−("+h+"−2)·"+y0+")/2="+fmt(ans)]};}
 case "least":{const ys=[a,a+b,a+2*b+1],m=(ys[2]-ys[0])/2,c=(ys.reduce((s,z)=>s+z,0)/3)-m;return {prompt:"Fit y=α+βx by least squares to (0,"+ys[0]+"), (1,"+ys[1]+"), (2,"+ys[2]+"). Find α and β.",fields:["α","β"],answers:[c,m],hint:"Use x̄=1, β=Σ(xᵢ−x̄)yᵢ / Σ(xᵢ−x̄)² and α=ȳ−βx̄.",steps:["β=("+ys[2]+"−"+ys[0]+")/2="+fmt(m),"ȳ=("+ys.join("+")+")/3","α=ȳ−β="+fmt(c)]};}
 case "difference":{const f=x=>a*x**3+b*x,x=1,ans=(f(x+h)-f(x-h))/(2*h);return {prompt:"Approximate f′(1) for f(x)="+a+"x³+"+b+"x with the centered difference, h="+h+".",fields:["Centered difference"],answers:[ans],hint:"Evaluate at both 1+h and 1−h and divide by 2h.",steps:["f(1+h)="+fmt(f(x+h))+", f(1−h)="+fmt(f(x-h)),"D₀=("+fmt(f(x+h))+"−"+fmt(f(x-h))+")/"+fmt(2*h)+"="+fmt(ans)]};}
 case "simpson":case "trap":{const f=x=>a*x*x+b,n=id==="simpson"?2:4,H=2/n,vals=Array.from({length:n+1},(_,i)=>f(i*H)),weights=vals.map((_,i)=>i===0||i===n?1:id==="simpson"?(i%2?4:2):2),ans=H/(id==="simpson"?3:2)*vals.reduce((s,z,i)=>s+z*weights[i],0);return {prompt:"Approximate ∫₀² ("+a+"x²+"+b+") dx by composite "+(id==="simpson"?"Simpson's":"trapezoidal")+" rule with n="+n+" subintervals.",fields:["Integral approximation"],answers:[ans],hint:"Use h=(b−a)/n and the correct weights.",steps:["h="+fmt(H)+"; function values: "+vals.map(fmt).join(", "),"Weights: "+weights.join(", "), "Approximation="+fmt(ans)]};}
 case "euler":case "heun":case "taylor":case "rk4":{const f=(t,y)=>a*t+y,y0=b,t0=0,k1=f(0,y0),method=id==="euler"?"Euler":id==="heun"?"Heun":"RK4";let ans,steps,fields,answers;
 if(id==="taylor"){ans=y0+h*k1+h*h*(a+k1)/2;steps=["y′(0)="+k1+", y″= "+a+"+y′, so y″(0)="+(a+k1),"w₁="+b+"+"+h+"·"+k1+"+"+fmt(h*h/2)+"·"+(a+k1)+"="+fmt(ans)];}
 else if(id==="rk4"){const k2=f(h/2,y0+h*k1/2),k3=f(h/2,y0+h*k2/2),k4=f(h,y0+h*k3);ans=rk(f,0,y0,h,method);steps=["k₁="+fmt(k1)+", k₂="+fmt(k2),"k₃="+fmt(k3)+", k₄="+fmt(k4),"w₁="+b+"+h(k₁+2k₂+2k₃+k₄)/6="+fmt(ans)];}
 else{ans=rk(f,0,y0,h,method);steps=["k₁=f(0,"+b+")="+k1];if(id==="heun")steps.push("Predicted endpoint="+fmt(y0+h*k1)+", endpoint slope="+fmt(f(h,y0+h*k1)));steps.push("w₁="+fmt(ans));}
 return {prompt:"For y′="+a+"t+y, y(0)="+b+", use "+topics[id][1]+" with h="+h+" to approximate y("+h+").",fields:["w₁"],answers:[ans],hint:id==="taylor"?"Differentiate the ODE: y″=a+y′.":id==="rk4"?"Use slope stages (not h-scaled increments) and weights 1,2,2,1.":id==="heun"?"Average the initial slope and the predicted endpoint slope.":"Use the slope at the current numerical point.",steps};}
 case "lte":{const H=pick([.25,.5],r),exact=a*(1+H+H*H),w=a*(1+H),def=exact-w;return {prompt:"For y′=a(1+2t) with a="+a+", y(0)="+a+", h="+H+", the exact solution is y(t)=a(1+t+t²). Find the signed one-step LTE (exact minus Euler) and normalized LTE.",fields:["One-step LTE","Normalized LTE"],answers:[def,def/H],hint:"Start at the exact initial value; normalize by dividing the one-step defect by h.",steps:["Euler w₁="+fmt(w)+", exact y(h)="+fmt(exact),"One-step LTE="+fmt(def),"Normalized LTE="+fmt(def/H)]};}
 default:throw Error("unknown topic "+id);
 }}
function errorCase(id,r=Math.random){const a=integer(2,5,r),b=integer(1,4,r),h=pick([.25,.5],r),mk=(prompt,correct,bad,index,why)=>{
 const alternatives=[[index,bad,why]];
 // Inject a different incorrect numerical statement when possible.
 // The unaffected lines remain independent correct checks.
 for(let i=0;i<correct.length;i++){if(i===index)continue;const match=correct[i].match(/=([-+]?(?:\d+(?:\.\d+)?|\.\d+)(?:e[+-]?\d+)?)$/i);
  if(match){const value=Number(match[1]);if(Number.isFinite(value)){const wrong=correct[i].slice(0,-match[1].length)+fmt(value+1);alternatives.push([i,wrong,"Recompute this quantity using the stated data and method. The correct line is: "+correct[i]+"."]);}}}
 const [j,replacement,explanation]=pick(alternatives,r);return{prompt,lines:correct.map((x,i)=>i===j?replacement:x),correct,index:j,why:explanation};
 };
 switch(id){
 case "newton":{const p=a,c=b,pf=p*p-c,d=2*p;return mk("One Newton step for f(x)=x²−"+c+", p₀="+p+".",["f(p₀)="+pf,"f′(p₀)="+d,"p₁=p₀−f(p₀)/f′(p₀)","p₁="+p+"−"+pf+"/"+d+"="+fmt(p-pf/d)],pick(["f′(p₀)="+p,"f′(p₀)="+(d+1)],r),1,"Differentiate x² to get 2x. The correct derivative is "+d+". Later lines are independent checks using correct values.");}
 case "bisection":{const k=a,c=k*k+k,m=k+.5;return mk("One bisection step for x²−"+c+" on ["+k+","+(k+1)+"].",["f(a)="+(-k)+", f(b)="+(k+1),"p₁="+m,"f(p₁)=0.25 > 0","Retain ["+k+","+m+"]"],"Retain ["+m+","+(k+1)+"]",3,"The left endpoint has negative function value and the midpoint has positive value. Retain the sign-changing left half.");}
 case "divided":{const ys=[b,a+b,9+3*a+b],d0=a,d1=a+4.5,d2=(d1-d0)/3;return mk("Construct divided differences for data (0,"+ys[0]+"), (1,"+ys[1]+"), (3,"+ys[2]+").",["f[0,1]="+fmt(d0),"f[1,3]="+fmt(d1),"f[0,1,3]=(f[1,3]−f[0,1])/(3−0)","f[0,1,3]="+fmt(d2)],"f[0,1,3]=(f[1,3]−f[0,1])/(3−1)",2,"The denominator is the distance between the outermost nodes, not the final adjacent pair.");}
 case "simpson":{const f=x=>a*x*x+b;return mk("Composite Simpson on [0,2] with n=2 for f(x)="+a+"x²+"+b+".",["h=1","f₀="+f(0)+", f₁="+f(1)+", f₂="+f(2),"S=(h/3)(f₀+4f₁+f₂)","S="+fmt((f(0)+4*f(1)+f(2))/3)],"S=(h/3)(f₀+2f₁+f₂)",2,"For one Simpson panel, the center receives weight 4. The weights are 1,4,1.");}
 case "euler":{const y=b,ans=y+h*y;return mk("Euler for y′="+a+"t+y, y(0)="+y+", h="+h+".",["t₀=0, w₀="+y,"f(t₀,w₀)="+y,"w₁=w₀+h f(t₀,w₀)","w₁="+fmt(ans)],"f(t₀,w₀)="+fmt(a*h+y),1,"Euler uses the current time t₀=0, not t₁=h. Evaluating at the future time changes the method.");}
 case "heun":{const k1=b,p=b+h*k1,k2=a*h+p,ans=b+h*(k1+k2)/2;return mk("Improved Euler for y′="+a+"t+y, y(0)="+b+", h="+h+".",["k₁="+b,"Predicted endpoint="+fmt(p),"k₂=f(h,predicted endpoint)="+fmt(k2),"w₁="+fmt(ans)],"k₂=f(h,w₀)="+fmt(a*h+b),2,"Heun evaluates the second slope at the Euler-predicted endpoint, not at the original height.");}
 case "lte":{const def=a*h*h;return mk("Euler on y′="+a+"(1+2t), y(0)="+a+", h="+h+".",["Exact endpoint="+fmt(a*(1+h+h*h)),"Euler endpoint="+fmt(a*(1+h)),"One-step LTE="+fmt(def),"Normalized LTE="+fmt(def/h)],"Normalized LTE="+fmt(def*h),3,"Normalized LTE is the exact-start defect divided by h, not multiplied by h.");}
 default:throw Error("unknown error case");
 }}
const convergenceMethods={
 Euler:{family:"ODE",order:1},Heun:{family:"ODE",order:2},RK4:{family:"ODE",order:4},Trapezoid:{family:"quadrature",order:2},Simpson:{family:"quadrature",order:4},Forward:{family:"differentiation",order:1},Centered:{family:"differentiation",order:2}
};
function convergence(method,level=0){const spec=convergenceMethods[method],rows=[];
 for(let j=0;j<9;j++){let h,n,approx,exact;if(spec.family==="ODE"){n=2**(j+1+level);h=1/n;let y=1;for(let i=0;i<n;i++)y=rk((t,y)=>y,i*h,y,h,method);approx=y;exact=Math.E;}
 else if(spec.family==="quadrature"){n=2**(j+1+level);h=1/n;let sum=0;for(let i=0;i<=n;i++)sum+=(i===0||i===n?1:method==="Simpson"?(i%2?4:2):2)*Math.exp(i*h);approx=h*sum/(method==="Simpson"?3:2);exact=Math.E-1;}
 else{h=2**(-(j+1+level*4));n=null;approx=method==="Forward"?(Math.exp(1+h)-Math.E)/h:(Math.exp(1+h)-Math.exp(1-h))/(2*h);exact=Math.E;}
 const error=Math.abs(exact-approx),prev=rows.at(-1),order=prev&&prev.error>0&&error>0?Math.log(prev.error/error)/Math.log(prev.h/h):null;
 rows.push({n,h,approx,exact,error,order});}
 return {method,...spec,rows};}
function numericAnswer(raw){const s=String(raw).trim().replace(/−/g,"-");if(!s)return NaN;const num=/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i;if(num.test(s))return Number(s);const parts=s.split("/").map(x=>x.trim());if(parts.length===2&&parts.every(x=>num.test(x))&&Number(parts[1])!==0)return Number(parts[0])/Number(parts[1]);return NaN;}
const close=(x,y)=>Number.isFinite(x)&&Math.abs(x-y)<=Math.max(5e-7,5e-5*Math.abs(y));
return{phase,phaseCases,topics,problem,errorCase,convergence,convergenceMethods,numericAnswer,close,fmt};
})();
if(typeof module!=="undefined")module.exports=PracticeModels;
