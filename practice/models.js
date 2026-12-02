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

const subs=n=>String(n).replace(/[0-9]/g,c=>"₀₁₂₃₄₅₆₇₈₉"[Number(c)]);
function odeErrorCase(id,a,b,h,fault){
 const F=fmt, isEuler=id==="euler",f=(t,y)=>a*t+y;
 const prompt="Use "+(isEuler?"Euler’s method":"Improved Euler (Heun)")+" to approximate y("+F(h)+"), y("+F(2*h)+"), and y("+F(3*h)+") for y′="+a+"t+y, y(0)="+b+", h="+h+".";
 function build(bad){
  const lines=["t₀ = 0, w₀ = "+b+", h = "+h+"\n"+(isEuler?"wₙ₊₁ = wₙ + h f(tₙ,wₙ)":"k₁ = f(tₙ,wₙ), k₂ = f(tₙ+h,wₙ+hk₁)\nwₙ₊₁ = wₙ + (h/2)(k₁+k₂)")],rows=[[0,0,b]];
  let w=b,older=b,index=-1,why="";
  for(let n=0;n<3;n++){
   const i=subs(n),j=subs(n+1),t=n*h,next=(n+1)*h,inject=bad&&n===fault;
   if(isEuler){
    const ts=inject&&fault===0?next:t,ys=inject&&fault===1?older:w,k=f(ts,ys),scale=inject&&fault===2?h*h:h;
    if(inject&&fault<2){index=lines.length;why=fault===0?"The slope must be evaluated at the current time t₀=0, not the next time t₁="+F(h)+".":"The second iteration must use the current approximation w₁="+F(w)+", not the initial value w₀="+b+".";}
    lines.push("f(t"+i+",w"+i+") = "+a+"("+F(ts)+") + "+F(ys)+" = "+F(k));
    if(inject&&fault===2){index=lines.length;why="Euler’s recurrence multiplies the slope by h, not h². The previous two iterations are correct.";}
    const wn=w+scale*k;
    lines.push("w"+j+" = w"+i+" + "+(inject&&fault===2?"h²":"h")+" f(t"+i+",w"+i+")\n= "+F(w)+" + "+F(scale)+"("+F(k)+")\n= "+F(wn));
    older=w;w=wn;
   }else{
    const k1=f(t,w),H=inject&&fault===0?h/2:h,p=w+H*k1,ys=inject&&fault===1?w:p,k2=f(next,ys),factor=inject&&fault===2?h:h/2;
    if(inject&&fault===0){index=lines.length;why="Heun’s predictor advances a full step h, not h/2. A midpoint predictor belongs to a different RK2 method.";}
    lines.push("k₁ = f("+F(t)+","+F(w)+") = "+F(k1)+"\nw* = "+F(w)+" + "+F(H)+"("+F(k1)+") = "+F(p));
    if(inject&&fault===1){index=lines.length;why="Evaluate k₂ at the predicted endpoint w*, not the current value w₁. The first iteration is correct.";}
    lines.push("k₂ = f("+F(next)+","+F(ys)+")\n= "+a+"("+F(next)+") + "+F(ys)+" = "+F(k2));
    if(inject&&fault===2){index=lines.length;why="The two slopes must be averaged: use h/2, not h, multiplying k₁+k₂.";}
    const wn=w+factor*(k1+k2);
    lines.push("w"+j+" = w"+i+" + "+(inject&&fault===2?"h":"(h/2)")+"(k₁+k₂)\n= "+F(w)+" + "+F(factor)+"("+F(k1)+" + "+F(k2)+")\n= "+F(wn));
    older=w;w=wn;
   }
   rows.push([n+1,next,w]);
  }
  lines.push("Final approximations:\n"+rows.slice(1).map(([n,t,y])=>"y("+F(t)+") ≈ w"+subs(n)+" = "+F(y)).join("\n"));
  return{lines,rows,index,why,answer:w};
 }
 const c=build(false),s=build(true);
 return{prompt,lines:s.lines,correct:c.lines,index:s.index,why:s.why,studentAnswer:s.answer,correctAnswer:c.answer,studentRows:s.rows,correctRows:c.rows};
}

function errorCase(id,r=Math.random){
 const a=integer(2,5,r),b=integer(1,4,r),h=pick([.25,.5],r),fault=integer(0,2,r),F=fmt;
 if(id==='euler'||id==='heun')return odeErrorCase(id,a,b,h,fault);
 // The erroneous calculation carries its own intermediate values forward.
 function generate(bad){
 const e=bad?fault:-1;let prompt,lines,why,answer;
 switch(id){
 case "divided":{
 const y0=b,y1=a+b,y2=9+3*a+b,D0=e===0?2:1,D1=e===1?3:2,D2=e===2?2:3,d0=(y1-y0)/D0,d1=(y2-y1)/D1,d2=(d1-d0)/D2;
 prompt="Construct divided differences for data (0,"+y0+"), (1,"+y1+"), (3,"+y2+").";
 lines=["f[0,1] = (f(1) − f(0))/(1 − 0)\n= ("+y1+" − "+y0+")/"+D0+" = "+F(d0),
 "f[1,3] = (f(3) − f(1))/(3 − 1)\n= ("+y2+" − "+y1+")/"+D1+" = "+F(d1),
 "f[0,1,3] = (f[1,3] − f[0,1])/(3 − "+(e===2?1:0)+")\n= ("+F(d1)+" − "+F(d0)+")/"+D2+" = "+F(d2),
 "P₂(x) = f(0) + f[0,1]x + f[0,1,3]x(x−1)\n= "+F(y0)+" + "+F(d0)+"x "+(d2<0?"− ":"+ ")+F(Math.abs(d2))+"x(x−1)."];
 why=["The first denominator is 1−0=1, not 2.","The second denominator is 3−1=2, not 3.","For the second divided difference, divide by the distance between the outermost nodes, 3−0=3."][fault];answer=d2;break;}
 case "newton":{
 const p=a,c=b===a*a?3:b,fp=p*p+(e===0?c:-c),d=e===1?p:2*p,sign=e===2?"+":"−",next=p+(e===2?1:-1)*fp/d;
 prompt="Apply one Newton step to f(x)=x²−"+c+" with p₀="+p+".";
 lines=["f(p₀) = "+p+"² "+(e===0?"+":"−")+" "+c+" = "+F(fp),"f′(x) = "+(e===1?"x":"2x")+"\nf′("+p+") = "+F(d),
 "p₁ = p₀ "+sign+" f(p₀)/f′(p₀)\n= "+p+" "+sign+" "+F(fp)+"/"+F(d)+" = "+F(next),"The next approximation is p₁ = "+F(next)+"."];
 why=["The constant is subtracted, not added.","The derivative of x² is 2x, not x.","Newton subtracts f(p₀)/f′(p₀)."][fault];answer=next;break;}
 case "bisection":{
 const k=a,c=k*k+k,lo=k,hi=k+1,f=x=>x*x-c,fl=f(lo),fu=f(hi),mid=lo+(e===0?.25:.5),fm=(e===1?-1:1)*f(mid),keep=(fl*fm<0)!==(e===2),l=keep?lo:mid,u=keep?mid:hi;
 prompt="Perform one bisection iteration on f(x)=x²−"+c+" with ["+lo+", "+hi+"].";
 lines=["p₁ = "+(e===0?"a₁+(b₁−a₁)/4":"(a₁+b₁)/2")+"\n= "+(e===0?lo+" + ("+hi+"−"+lo+")/4":"("+lo+"+"+hi+")/2")+" = "+F(mid),
 "f(a₁) = "+lo+"²−"+c+" = "+F(fl)+"; f(b₁) = "+hi+"²−"+c+" = "+F(fu)+"\nf(p₁) = "+(e===1?"−(":"")+F(mid)+"²−"+c+(e===1?")":"")+" = "+F(fm),
 "Retain the "+(keep?"left":"right")+" half as the sign-changing interval.\n[a₂,b₂] = ["+F(l)+", "+F(u)+"]",
 "Next midpoint = ("+F(l)+"+"+F(u)+")/2 = "+F((l+u)/2)+"."];
 why=["Bisection uses the midpoint, not the first quarter point.","Evaluate f(p₁)=p₁²−c without reversing the sign.","Keep the half with opposite signs at its endpoints."][fault];answer=(l+u)/2;break;}
 case "simpson":{
 const f=x=>a*x*x+b,H=e===0?2:1,y0=f(0),y1=f(H),y2=f(2*H),weight=e===1?2:4,D=e===2?2:3,S=H/D*(y0+weight*y1+y2);
 prompt="Use composite Simpson’s rule with n=2 subintervals to approximate the integral of "+a+"x²+"+b+" on [0,2].";
 lines=["h = (2−0)/"+(e===0?1:2)+" = "+F(H)+"\nx₀=0, x₁="+F(H)+", x₂="+F(2*H),
 "f₀ = "+b+", f₁ = "+a+"("+F(H)+")²+"+b+" = "+F(y1)+", f₂ = "+a+"("+F(2*H)+")²+"+b+" = "+F(y2)+"\nWeighted sum = f₀ + "+weight+"f₁ + f₂\n= "+F(y0)+" + "+weight+"("+F(y1)+") + "+F(y2)+" = "+F(y0+weight*y1+y2),
 "S = (h/"+D+") × weighted sum\n= ("+F(H)+"/"+D+")("+F(y0+weight*y1+y2)+") = "+F(S),"Integral approximation = "+F(S)+"."];
 why=["Divide the interval length by n=2, not 1.","The Simpson weights are 1,4,1.","The prefactor is h/3, not h/2."][fault];answer=S;break;}
 case "lte":{
 const exact=a*(1+h+h*h),H=e===0?h*h:h,w=a+H*a,def=(e===1?-1:1)*(exact-w),tau=e===2?def*h:def/h;
 prompt="For y′="+a+"(1+2t), y(0)="+a+", h="+h+", exact y(t)="+a+"(1+t+t²), compute signed one-step LTE (exact minus Euler) and normalized LTE.";
 lines=["y(h) = "+a+"(1 + "+h+" + "+h+"²) = "+F(exact)+"\nw₁ = "+a+" + "+(e===0?"h²":"h")+"f(0,"+a+")\n= "+a+" + "+F(H)+"("+a+") = "+F(w),
 "One-step LTE = "+(e===1?"w₁ − y(h)":"y(h) − w₁")+"\n= "+(e===1?F(w)+" − "+F(exact):F(exact)+" − "+F(w))+" = "+F(def),
 "Normalized LTE = (one-step LTE) "+(e===2?"× h":"/ h")+"\n= "+F(def)+(e===2?" × ":" / ")+h+" = "+F(tau),"One-step LTE = "+F(def)+"; normalized LTE = "+F(tau)+"."];
 why=["Euler uses h times the initial slope, not h².","The question defines the signed defect as exact minus numerical.","Normalize by dividing the exact-start defect by h."][fault];answer=tau;break;}
 default:throw Error("unknown error case");
 }
 return {prompt,lines,why,answer};
 }
 const correct=generate(false),student=generate(true);
 return {prompt:student.prompt,lines:student.lines,correct:correct.lines,index:fault,why:student.why,studentAnswer:student.answer,correctAnswer:correct.answer};
}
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
