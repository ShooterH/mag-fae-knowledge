(() => {
  const mu = Math.PI * 4e-7, rad = Math.PI / 180;
  const colors = ['#2876cc','#cc532e','#078373'];
  const materials = [1,10,100,1000], magnets = [1.03,1.13,1.20];
  const specs = {
    phase: [['两场夹角','°',0,360,1,90],['主场','mT',10,100,1,50],['干扰场','mT',0,5,.1,1]],
    cup: [['单侧径向间隙 g','mm',0,1,.05,.2],['侧面露出高度 h','mm',0,2,.05,.5]],
    timing: [['最快轴转速','rpm',100,3000,100,3000],['每步转角','°',.1,3,.1,1]],

    rotation: [['磁场角度','°',0,360,1,45]],
    error: [['主磁场','mT',10,100,5,50],['垂直干扰','mT',0,5,.05,1]],
    local: [['局部 H','A/m',0,2000,50,1000],materials],
    sphere: [materials],
    flux: [['磁场与法线夹角','°',0,180,1,60]],
    area: [['软磁材料厚度','mm',.2,1.5,.05,.5]],
    recoil: [['磁钢内部 H','kA/m',-300,0,10,-150],magnets]
  };
  function line(x,y,X,Y,color='#9baaba',w=1) {
    return `<line x1="${x}" y1="${y}" x2="${X}" y2="${Y}" stroke="${color}" stroke-width="${w}"/>`;
  }
  function label(x,y,s) {
    return `<text x="${x}" y="${y}" fill="currentColor" font-size="12" text-anchor="middle">${s}</text>`;
  }
  function graph(fns,min,max,ticks,t,series) {
    const X = v=>43+306*v, Y = v=>149-125*(v-min)/(max-min);
    let g = '';
    for (const v of [min,(min+max)/2,max])
      g += line(43,Y(v),349,Y(v))+label(21,Y(v)+4,+v.toFixed(3));
    ticks.forEach((v,i)=>g+=label(X(i/(ticks.length-1)),168,v));
    fns.forEach((fn,i)=>{
      const points = Array.from({length:181},(_,j)=>X(j/180)+','+Y(fn(j/180)));
      g += `<polyline points="${points.join(' ')}" stroke="${colors[i]}" stroke-width="2.3" fill="none"/>`;
    });
    g += line(X(t),20,X(t),149,'currentColor');
    fns.forEach((fn,i)=>{
      if (series == null || i===series)
        g += `<circle cx="${X(t)}" cy="${Y(fn(t))}" r="4.5" stroke="white" fill="${colors[i]}"/>`;
    });
    return g;
  }
  for (const el of document.querySelectorAll('.mag-lab')) {
    const kind = el.dataset.lab;
    const controls = specs[kind].map(([name,unit,min,max,step,v],i)=>{
      if (typeof name === 'number') {
        const options = specs[kind][i];
        return '<fieldset><legend>相对'+(kind==='recoil'?'回复':'')+'磁导率 μr</legend>'+
          options.map((n,j)=>`<label><input type="radio" name="mu-${kind}" value="${n}" ${j===0?'checked':''}>${kind==='recoil'?n.toFixed(2):n}</label>`).join('')+'</fieldset>';
      }
      return `<label>${name} <strong></strong><input type="range" aria-label="${name}" min="${min}" max="${max}" step="${step}" value="${v}"><small>${min} ${unit}<span>${max} ${unit}</span></small></label>`;
    });
    el.innerHTML = '<form>'+controls.join('')+'<div class="readings" aria-live="polite"></div><div class="plot"></div><button type="reset">恢复初值 ↺</button></form>';
    const form = el.querySelector('form');
    function render(){
      const [a,b,c] = Array.from(form.querySelectorAll('input[type=range],input:checked'),(input,i)=>{
        if(input.type==='range') input.previousElementSibling.textContent = input.value+' '+specs[kind][i][1];
        return +input.value;
      });
      let g='', results=[], legend=[];
      if(kind==='phase'){
        const angle=t=>Math.atan2(c*Math.sin(t*2*Math.PI),b+c*Math.cos(t*2*Math.PI))/rad;
        const limit=Math.max(.1,Math.ceil(Math.asin(c/b)/rad*10)/10);
        results=[['角度误差',angle(a/360),'°',3],['合成场',Math.hypot(b+c*Math.cos(a*rad),c*Math.sin(a*rad)),'mT',3]];
        legend=['角度误差 (°)'];
        g=graph([angle],-limit,limit,['0°','90°','180°','270°','360°'],a/360);
      } else if(kind==='timing'){
        results=[['单圈时间',60000/a,'ms'],['时间步',6e7*b/(360*a),'μs'],['每圈步数（向上取整）',Math.ceil(360/b),'步',0]];
      } else if(kind==='cup'){
        const left=104-55*a, right=370-left, top=58+34*b;
        results=[['磁钢厚度',2,'mm'],['侧壁覆盖高度',2-b,'mm']];
        g='<path d="M'+(left-9)+' '+top+' V146 H'+(right+9)+' V'+top+'" fill="none" stroke="#75889d" stroke-width="18"/>'+
          '<path d="M104 58h81v68h-81Z" fill="#ce493e"/><path d="M185 58h81v68h-81Z" fill="#286cc4"/>'+
          '<g style="color:white">'+label(138,96,'N')+label(232,96,'S')+'</g>'+
          label(185,18,'固定芯片')+line(146,30,224,30,'#168578',8)+label(185,174,'软磁杯')+
          line(left,top,104,top,colors[2],3)+label((left+104)/2,top-8,'g')+
          line(332,58,332,top,colors[1],3)+line(323,58,341,58)+line(323,top,341,top)+label(352,(top+58)/2+4,'h');
      } else if(kind==='rotation'){
        const x=50*Math.cos(a*rad), y=50*Math.sin(a*rad);
        results=[['Bx',x,'mT'],['By',y,'mT'],['Bxy',50,'mT']];
        legend=['Bx','By','Bxy'];
        g=graph([t=>50*Math.cos(t*2*Math.PI),t=>50*Math.sin(t*2*Math.PI),()=>50],-50,50,['0°','90°','180°','270°','360°'],a/360);
      } else if(kind==='error'){
        results=[['角度误差',Math.atan2(b,a)/rad,'°',3],['合成磁场',Math.hypot(a,b),'mT',3]];
      } else if(kind==='local'){
        results=[['真空 B',mu*a*1000,'mT',3],['线性材料 B',mu*a*b*1000,'mT',3]];
      } else if(kind==='sphere'){
        const B=r=>3*r/(r+2)*mu*1e6;
        results=[['球心 H',3000/(a+2),'A/m'],['球心 B',B(a),'mT',3]];
        legend=['B (mT) · 横轴 μr（对数刻度）'];
        g=graph([t=>B(10**(3*t))],0,4,materials,Math.log10(a)/3);
      } else if(kind==='flux'){
        results=[['磁通密度',50,'mT'],['磁通量',.8*Math.cos(a*rad),'μWb',3]];
        legend=['Φ (μWb)'];
        g=graph([t=>.8*Math.cos(t*Math.PI)],-.8,.8,['0°','45°','90°','135°','180°'],a/180);
      } else if(kind==='area'){
        results=[['有效截面积',4*a,'mm²'],['平均 B',.5/a,'T',3]];
        g=line(18,85,342,85,'#99abba',12)+line(18,85,18+324*.2/a,85,a<.4?colors[1]:colors[2],12)+label(35,116,'0 T')+label(324,116,'2.5 T');
      } else if(kind==='recoil'){
        const B=(r,h)=>.55+mu*r*h*1000;
        results=[['磁钢内部 B',B(b,a),'T',4]];
        legend=magnets.map(n=>'μr '+n.toFixed(2));
        g=graph(magnets.map(r=>t=>B(r,300*t-300)),0,.6,[-300,-200,-100,0],1+a/300,magnets.indexOf(b));
      }
      form.querySelector('.readings').innerHTML=results.map(([key,v,u,n=2])=>
        `<div>${key}<b>${Number(v.toFixed(n)).toFixed(n)} ${u}</b></div>`).join('');
      form.querySelector('.plot').innerHTML=g?legend.map((l,i)=>`<span style="border-color:${colors[i]}">${l}</span>`).join('')+
        `<svg viewBox="0 0 370 180" aria-hidden="true">${g}</svg>`:'';
    }
    form.addEventListener('input',render);
    form.addEventListener('reset',()=>requestAnimationFrame(render));
    render();
  }
})();
