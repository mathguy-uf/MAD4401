// Run from the repository root: node labs/test.cjs
const fs = require("node:fs");
const vm = require("node:vm");
const source = fs.readFileSync(__dirname + "/labs.js", "utf8");
const assertions = `
let combos=0;
for (const [id,lab] of Object.entries(labs)) {
  const sets=lab.controls.map(c=>c.options?c.options.map(q=>q[0]):c.check?[false,true]:[...new Set([c.min,c.value,c.max])]);
  function test(i,v) {
    if(i<sets.length){for(const x of sets[i])test(i+1,{...v,[lab.controls[i].id]:x});return;}
    const r=lab.run(v);
    if(!r.bounds.every(Number.isFinite)||r.bounds[0]>=r.bounds[1]||r.bounds[2]>=r.bounds[3]||(!r.rows.length&&id!=="newton"))throw Error(id+" "+JSON.stringify(v));
    combos++;
  }
  test(0,{});
}
const p=odeCases[0];
const assertNear=(x,y,t=1e-10)=>{if(!Number.isFinite(x)||Math.abs(x-y)>t)throw Error("assertion "+x+" vs "+y);};
assertNear(odePath(p,2,"euler")[1][1],0);
assertNear(odePath(p,2,"euler")[2][1],.25*Math.exp(1.5));
assertNear(step("rk4",(t,y)=>y,0,1,1),65/24);
assertNear(labs.tables.run({method:"newton",x:1.5,n:3}).ss.at(-1).points[0][1],labs.tables.run({method:"neville",x:1.5,n:3}).ss.at(-1).points[0][1]);
assertNear(labs.quad.run({eq:"1",method:"simp",n:2}).rows[0][3],5/24);
assertNear(labs.stages.run({method:"taylor4",h:.5}).rows.at(-1)[3],.5**2/2+4*.5**3/6+19*.5**4/24);
for(const m of ["euler","midpoint","heun","rk4"]){const row=labs.stages.run({method:m,h:.5}).rows;assertNear(row.reduce((s,q)=>s+.5*q[3]*q[4],0),step(m,p.f,0,0,.5));}
({labs:Object.keys(labs).length,combinations:combos,assertions:10});
`;
console.log(vm.runInNewContext(source+"\n"+assertions));
