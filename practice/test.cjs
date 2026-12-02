"use strict";
const assert=require("node:assert/strict"),M=require("./models.js");
let seed=4401;
function rng(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/2**32;}
let count=0;
for(const id of Object.keys(M.topics)){for(let j=0;j<200;j++){const p=M.problem(id,rng);assert.equal(p.fields.length,p.answers.length);assert.ok(p.answers.every(Number.isFinite));assert.ok(p.steps.length);for(const a of p.answers){assert.ok(M.close(M.numericAnswer(String(a)),a));assert.ok(!M.close(a+Math.max(1,Math.abs(a)),a));}count++;}}
let errors=0;
for(const id of ["newton","bisection","divided","simpson","euler","heun","lte"]){
 const seen=new Set();
 // Exhaust every a, b, step-size and misconception choice.
 for(let a=0;a<4;a++)for(let b=0;b<4;b++)for(let h=0;h<2;h++)for(let fault=0;fault<3;fault++){
  const draws=[(a+.5)/4,(b+.5)/4,(h+.5)/2,(fault+.5)/3];
  const p=M.errorCase(id,()=>draws.shift());
  assert.equal(p.index,id==='euler'?[1,3,6][fault]:id==='heun'?[1,5,9][fault]:fault);
  assert.equal(p.lines.findIndex((x,i)=>x!==p.correct[i]),p.index);
  assert.ok(p.lines.slice(0,p.index).every((line,i)=>line===p.correct[i]));
  assert.ok(p.lines.at(-1)!==p.correct.at(-1));
  assert.ok(Number.isFinite(p.studentAnswer)&&Number.isFinite(p.correctAnswer));
  assert.ok(Math.abs(p.studentAnswer-p.correctAnswer)>1e-10);
  assert.ok(p.lines.some(line=>line.includes("\n")));
  if(p.studentRows){
    assert.equal(p.studentRows.length,4);assert.equal(p.correctRows.length,4);
    assert.ok(p.studentRows.slice(0,fault+1).every((row,i)=>row[2]===p.correctRows[i][2]));
    assert.ok(p.studentRows.slice(fault+1).every((row,i)=>row[2]!==p.correctRows[i+fault+1][2]));
    const A=a+2,B=b+1,H=h===0?.25:.5;
    let w=B;
    for(let i=0;i<3;i++){const k1=A*i*H+w;w=id==="euler"?w+H*k1:w+H*(k1+A*(i+1)*H+w+H*k1)/2;assert.ok(Math.abs(p.correctRows[i+1][2]-w)<1e-10);}
  }
  seen.add(p.index);errors++;
 }
 assert.equal(seen.size,3);
}
// Regression for the screenshot: (0,2),(1,5),(3,20).
const draws=[.375,.375,.25,.85],dd=M.errorCase("divided",()=>draws.shift());
assert.equal(dd.index,2);
assert.equal(dd.studentAnswer,2.25);
assert.equal(dd.correctAnswer,1.5);
assert.ok(dd.lines[2].includes("(7.5 − 3)/2 = 2.25"));
assert.ok(dd.correct[2].includes("(7.5 − 3)/3 = 1.5"));

for(let i=0;i<M.phaseCases.length;i++){const p=M.phase(i);p.roots.forEach((r,j)=>{assert.ok(p.f(r)===0);const l=Math.sign(p.f(r-.01)),u=Math.sign(p.f(r+.01));assert.equal(l,p.signs[j]);assert.equal(u,p.signs[j+1]);assert.equal(p.types[j],l===u?"semistable":l>0?"stable":"unstable");assert.equal(p.sides[j],l!==u?"":l>0?"attracts from below; repels above":"repels below; attracts from above");});}
assert.deepEqual(M.phase(2).types,["unstable","stable","semistable"]);
const near=(x,y,t=1e-10)=>assert.ok(Math.abs(x-y)<=t, x+" vs "+y);
const zero=()=>0;const p=id=>M.problem(id,zero).answers;
assert.deepEqual(p("bisection"),[2.5,2,2.5]);near(p("newton")[0],1.5);assert.deepEqual(p("fixed"),[1,1]);near(p("errors")[0],.1);near(p("errors")[1],.1/11);
assert.deepEqual(p("divided"),[1,5.5,1.5]);near(p("neville")[0],1.125);near(p("least")[0],5/6);near(p("least")[1],1.5);near(p("difference")[0],4.0625);near(p("simpson")[0],14/3);near(p("trap")[0],4.75);
near(p("euler")[0],1.25);near(p("heun")[0],1.3125);near(p("taylor")[0],1.3125);near(p("rk4")[0],1.3180338541666667);assert.deepEqual(p("lte"),[.0625,.25]);
for(const method of Object.keys(M.convergenceMethods)){const c=M.convergence(method);near(c.rows[4].order,c.order,.08);for(let k=0;k<4;k++){const q=M.convergence(method,k);assert.equal(q.rows.length,9);q.rows.forEach((r,i)=>{assert.ok(Number.isFinite(r.error));near(r.error,Math.abs(r.exact-r.approx));if(i&&r.order!==null)near(r.order,Math.log(q.rows[i-1].error/r.error)/Math.log(2));});}}
assert.equal(M.numericAnswer(" 7/12 "),7/12);assert.equal(M.numericAnswer("−3.2e-2"),-.032);for(const bad of ["","1/0","3+4","Infinity","2abc"])assert.ok(Number.isNaN(M.numericAnswer(bad)));
console.log({generatedCalculations:count,generatedErrorCases:errors,phaseEquations:M.phaseCases.length,convergenceWindows:28,knownAnswerChecks:15});
