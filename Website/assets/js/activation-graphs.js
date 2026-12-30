
const activationFunctions = {
  relu: {fn: x => Math.max(0,x), lo:0, hi:5, ticks:[0,2.5,5], color:'#c2410c'},
  sigmoid: {fn: x => 1/(1+Math.exp(-x)), lo:0, hi:1, ticks:[0,0.5,1], color:'#0f766e'},
  tanh: {fn: x => Math.tanh(x), lo:-1, hi:1, ticks:[-1,0,1], color:'#7c3aed'}
};
document.querySelectorAll('.activation').forEach(svg => {
  const cfg = activationFunctions[svg.dataset.fn];
  const X = x => 42 + (x+5)*26;
  const Y = y => 162 - (y-cfg.lo)/(cfg.hi-cfg.lo)*146;
  let drawing = '';
  cfg.ticks.forEach(y => {
    const py = Y(y);
    drawing += '<path d="M42 '+py+' H302" stroke="#d9e2ec"/>';
    drawing += '<text x="35" y="'+(py+6)+'" text-anchor="end" font-size="18">'+y+'</text>';
  });
  drawing += '<path d="M42 12 V162 H304 M'+X(0)+' 12 V162" fill="none" stroke="#64748b" stroke-width="1.5"/>';
  [-5,0,5].forEach(x => {
    drawing += '<text x="'+X(x)+'" y="190" text-anchor="middle" font-size="18">'+x+'</text>';
  });
  let points = '';
  for (let i=0;i<=200;i++) {
    const x=-5+i/20, y=cfg.fn(x);
    points += (i ? ' L' : 'M')+X(x).toFixed(2)+' '+Y(y).toFixed(2);
  }
  drawing += '<path d="'+points+'" fill="none" stroke="'+cfg.color+'" stroke-width="3" stroke-linejoin="round"/>';
  svg.innerHTML = drawing;
});

