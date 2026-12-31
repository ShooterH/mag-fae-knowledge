// Subject illustrations. Values and assumptions are explained beside each diagram.
function subjectDiagram(id,v) {
  const blue='#235fbb', orange='#bf481f', green='#00766b', gray='#8197ad', ink='#203951';
  const R=Math.PI/180, c=Math.cos, s=Math.sin;
  let svg='', result='';
  const tag=(name,attrs,body='')=>svg+='<'+name+' '+attrs+'>'+body+'</'+name+'>';
  const text=(x,y,t,k=ink,size=13)=>tag('text',`x="${x}" y="${y}" fill="${k}" font-size="${size}" text-anchor="middle"`,t);
  const path=(d,k=gray,w=1.3,dash='')=>tag('path',`d="${d}" fill="none" stroke="${k}" stroke-width="${w}" stroke-dasharray="${dash}" stroke-linejoin="round" stroke-linecap="round"`);
  const line=(x,y,X,Y,...args)=>path(`M${x} ${y}L${X} ${Y}`,...args);
  const rect=(x,y,w,h,k,r=4)=>tag('rect',`x="${x}" y="${y}" width="${w}" height="${h}" fill="${k}" rx="${r}"`);
  const dot=(x,y,r,k=blue,stroke='none')=>tag('circle',`cx="${x}" cy="${y}" r="${r}" fill="${k}" stroke="${stroke}" stroke-width="2"`);
  function arrow(x,y,a,l,k=blue,w=3){
    if(l<1)return;
    const X=x+l*c(a*R),Y=y-l*s(a*R),h=Math.min(l*.42,8);
    line(x,y,X,Y,k,w);
    for(const b of [a+32,a-32])line(X,Y,X-h*c(b*R),Y+h*s(b*R),k,w);
  }
  function dial(x,y,r,a,k=blue){
    dot(x,y,r,'white','#bdd0df');
    line(x-r,y,x+r,y);line(x,y-r,x,y+r);
    arrow(x,y,a,r-4,k);dot(x,y,3,ink);
  }
  function curve(fn,x,y,w,h,k){
    const points=Array.from({length:161},(_,j)=>(x+j*w/160).toFixed(2)+' '+(y-h*fn(j/160)).toFixed(2));
    path('M'+points.join('L'),k,2.5);
  }
  function axes(x=42,y=166,w=278,h=136){
    for(let i=1;i<=4;i++)line(x,y-i*h/4,x+w,y-i*h/4,'#d7e4ef');
    path('M'+x+' '+(y-h)+'V'+y+'h'+w);
  }
  function bars(a,b,ratio){
    for(const [j,label] of [a,b].entries()){
      const y=41+j*84;
      text(180,y,label);
      rect(30,y+12,300,22,'#dbe6f1');
      rect(30,y+12,300*(j?ratio:1),22,j?green:blue);
    }
  }
  const fmt=(n,d=2)=>Number(n.toFixed(d)).toString();
  switch(id){
    case 1:{
      for(let y=43;y<=163;y+=30)arrow(33,y,0,290,'#93b8df',2);
      line(180-77*s(v*R),102-77*c(v*R),180+77*s(v*R),102+77*c(v*R),green,7);
      arrow(180,102,v,78,orange);dot(180,102,4,ink);
      text(60,19,'B 向右',blue);text(179,19,'截面',green);text(295,19,'法线',orange);
      result='磁通 Φ = '+fmt(.8*c(v*R),3)+' μWb';break;
    }
    case 2:{
      for(let j=0;j<16;j++){
        const x=59+j%4*80,y=53+Math.floor(j/4)*35;
        const a=v===0?[0,90,180,270,45,135,225,315][j%8]:v===1?0:180*(j%2);
        const l=v===3&&j%2?13:28;
        arrow(x-l/2*c(a*R),y+l/2*s(a*R),a,l,a===0?blue:orange);
      }
      text(180,20,['方向分散','平行排列','等长反平行','不等长反平行'][v]);
      result=['示例中恰好抵消','净磁矩向右','两组完全抵消','较强的一组决定方向'][v];break;
    }
    case 3:case 9:{
      const p=id===3?v:[100,85,60,10][v],x=30+3*p;
      rect(30,47,300,102,'#ffe3d6');rect(30,47,3*p,102,'#d7e8ff');
      for(let j=0;j<10;j++)for(let y=67;y<148;y+=31){
        const a=45+30*j,left=a>x;
        arrow(a+(left?9:-9),y,left?180:0,18,left?orange:blue,2.5);
      }
      line(x,42,x,154,ink,2);
      if(id===9){
        dot(210,98,7,ink);text(210,27,'缺陷');line(210,31,210,90,ink,1,'3 4');
        result=['原始状态','反向区域出现','畴壁被阻挡','越过障碍，反向区域扩大'][v];
      }else result='净磁化 / 饱和磁化 = '+(2*p-100)+'%';
      text(94,177,'向右 '+p+'%',blue);text(262,177,'向左 '+(100-p)+'%',orange);break;
    }
    case 4:{
      dial(85,97,58,v);line(14,97,156,97,green,2,'4 4');
      text(85,184,'水平易轴',green);axes(189,151,145,110);
      curve(t=>s(Math.PI*t)**2,189,151,145,110,blue);
      dot(189+145*v/180,151-110*s(v*R)**2,5,orange);
      text(262,22,'相对能量');text(193,174,'0°');text(325,174,'180°');
      result='相对能量 '+fmt(100*s(v*R)**2,1)+'%';break;
    }
    case 5:{
      const g=v*160,r=v/(.1+v);
      path('M'+(180+g/2)+' 46H307V112H53V46H'+(180-g/2),'#58728d',19);
      rect(180-g/2,35,g,22,'#ffd5b5',0);
      for(let j=0;j<5;j++)line(38,62+j*9,68,55+j*9,orange,4);
      text(180,22,'气隙（放大）',orange);text(180,84,'铁芯 100 mm');
      rect(35,141,290,13,blue);rect(35,141,290*r,13,orange);
      text(88,179,'气隙磁阻',orange);text(265,179,'铁芯磁阻',blue);
      result='气隙占总磁阻 '+fmt(100*r,1)+'%';break;
    }
    case 6:{
      const a=[30,66,132][v],b=[76,66,28][v],N=[.08,1/3,.85][v];
      tag('ellipse',`cx="180" cy="98" rx="${a}" ry="${b}" fill="#dbeafe" stroke="#6688b1"`);
      arrow(166,116,90,42,blue);arrow(194,80,270,45*N,orange);
      text(180,94-b,'N',orange);text(180,112+b,'S',blue);
      text(53,24,'磁化 ↑',blue);text(287,24,'退磁场 ↓',orange);
      result=['长棒','球体','薄片'][v]+' · 退磁场约为 M 的 '+fmt(N*100,1)+'%';break;
    }
    case 7:{
      line(31,98,331,98);line(180,15,180,178);text(342,103,'H');text(166,20,'B');
      for(const j of [-1,1]){
        const f=x=>Math.tanh(3*(x+j*.28*(1-x*x))),k=j===1?blue:orange;
        curve(t=>f(2*t-1),37,98,286,68,k);
        dot(180+143*v,98-68*f(v),4.5,k,'white');
      }
      text(72,19,'降场 ←',blue);text(286,183,'升场 →',orange);
      result='两支 B 之差 '+fmt(Math.tanh(3*(v+.28*(1-v*v)))-Math.tanh(3*(v-.28*(1-v*v))))+'（归一化）';break;
    }
    case 8:{
      for(let j=0;j<4;j++)arrow(31,46+34*j,0,291,'#b9cde4',2);
      arrow(136,142,v,112,orange);arrow(136,142,0,112,blue);
      line(248,142,136+112*c(v*R)**2,142-112*c(v*R)*s(v*R),gray,1.5,'3 3');
      arrow(136,142,v,112*c(v*R),green,5);
      text(79,20,'磁场 B',blue);text(180,20,'探头轴',orange);text(284,20,'投影',green);
      result='单轴读数 '+fmt(50*c(v*R))+' mT';break;
    }
    case 10:{
      axes();curve(t=>t/4,42,166,278,136,blue);curve(t=>t*t,42,166,278,136,orange);
      for(const [i,f] of [v/50,(v/50)**2].entries())dot(42+278*v/200,166-136*f/16,4.7,i?orange:blue);
      text(90,21,'磁滞 ∝ f',blue);text(252,21,'涡流 ∝ f²',orange);
      for(let j=0;j<5;j++)text(42+j*69.5,185,j*50);
      text(20,36,'16×');text(20,170,'0');result='磁滞 '+fmt(v/50)+' 倍 · 涡流 '+fmt((v/50)**2)+' 倍';break;
    }
    case 11:{
      const f=m=>m/(1+.002*m);
      axes();curve(t=>f(10000*t)/500,42,166,278,136,green);
      line(42,30,320,30,orange,1.5,'4 4');dot(42+278*v/10000,166-136*f(v)/500,5,blue);
      text(180,18,'有效磁导率上限 500',orange);text(47,185,'0');text(310,185,'10000');text(180,185,'材料磁导率');
      result='有效相对磁导率 ≈ '+fmt(f(v),1);break;
    }
    case 12:{
      const h=130/v;
      for(let j=0;j<v;j++){
        const y=30+j*h;
        rect(45,y,270,h-2,'#cbdff6',2);
        path(`M162 ${y+3}H66V${y+h-5}H294V${y+3}H178`,blue,1.8);
        arrow(201,y+3,180,25,blue,1.8);
      }
      text(180,181,'蓝线为片内涡流回路',blue);
      result='经典涡流损耗约剩 '+fmt(100/v**2,2)+'%';break;
    }
    case 13:bars('原回路电流 100%','提高电阻率后 '+fmt(100/v,1)+'%',1/v);result='焦耳功率约剩 '+fmt(100/v,1)+'%';break;
    case 14:{
      const t=1.05/(1.05+v);
      line(34,164,320,164);line(320,164,320,14);
      line(44,164,320,28,blue,3);
      line(320,164,320-276*Math.min(1,1.05/v),164-136*Math.min(1,v/1.05),orange,3);
      dot(320-276*t,164-136*(1-t),6,green,'white');text(290,18,'1.2 T');text(51,184,'← 反向场');text(131,19,'退磁线',blue);text(132,42,'负载线',orange);
      result='工作点 B ≈ '+fmt(1.2*(1-t),3)+' T';break;
    }
    case 15:bars('以 25 kJ/m³ 为体积基准','当前所需磁体体积',25/v);result='体积约为基准的 '+fmt(2500/v,1)+'%';break;
    case 16:{
      const data=[100,85,96,99];
      for(let i=0;i<4;i++){
        const x=61+i*79,y=153-(data[i]-80)*6;
        if(i)line(x-79,153-(data[i-1]-80)*6,x,y,gray,2);
        dot(x,y,i===v?8:4,i===v?orange:blue);
        text(x,y-14,data[i]);text(x,177,['初始','升温','冷却','再充磁'][i],i===v?orange:ink);
      }
      result='相对初值下降 '+(100-data[v])+' 个百分点';break;
    }
    case 17:{
      line(28,96,332,96);line(28,32,28,160);
      for(let j=1;j<=2;j++){
        const f=t=>c(2*Math.PI*t)**j,k=j===1?orange:blue;
        curve(f,28,96,304,59,k);dot(28+304*v/360,96-59*f(v/360),4.5,k);
      }
      text(89,20,'AMR · cos²',blue);text(253,20,'参考 · cos',orange);
      for(let i=0;i<5;i++)text(28+76*i,182,i*90+'°');
      result='AMR 归一化值 '+fmt(c(v*R)**2);break;
    }
    case 18:{
      const X=120+68*c(v*R),Y=96-68*s(v*R);
      dial(120,96,72,v);line(120,96,X,96,green,3);line(X,96,X,Y,orange,3);dot(X,Y,4,blue);
      text(276,65,'X  '+fmt(50*c(v*R))+' mT',green,15);text(276,105,'Y  '+fmt(50*s(v*R))+' mT',orange,15);
      text(276,146,'θ  '+v+'°',blue,18);result='整圈角度 '+v%360+'°';break;
    }
    case 19:{
      const y=64+40*v;
      rect(73,15,160,42,'#516781');rect(135,39,36,12,'#ffcc73');
      line(33,45,324,45,green,1.5,'4 4');text(282,30,'敏感中心',green);
      rect(73,y,80,40,orange);rect(153,y,80,40,blue);
      text(113,y+25,'N','white');text(193,y+25,'S','white');
      path('M257 45h13M264 45V'+y+'h-7M264 '+y+'h7',ink,1.6);
      text(311,(y+45)/2+5,fmt(v+.3)+' mm');text(153,(y+57)/2+4,'空气隙');
      result='感应距离 '+(v+.3).toFixed(2)+' mm';break;
    }
    case 20:{
      const p=v/100;
      dot(86+57*p,96,57,'none',blue);line(14,96,163,96);line(86,27,86,163);
      line(86+57*p,96,86+57*p,39,green,2);
      line(86,96,86+57*p,39,orange,2);dot(86,96,3,ink);dot(86+57*p,39,4,orange);
      line(192,96,342,96);line(192,37,192,155);
      curve(t=>Math.atan2(-p*s(t*2*Math.PI),1+p*c(t*2*Math.PI))/.21,192,96,150,59,orange);
      text(85,182,'信号轨迹',blue);text(267,182,'一圈角误差',orange);
      result='90° 位置读成 '+fmt(90-Math.atan(p)/R)+'°';break;
    }
    case 21:{
      dial(91,86,64,v);dial(269,86,64,7*v,orange);
      text(91,178,'机械角 '+v+'°',blue);text(269,178,'电角度 '+7*v%360+'°',orange);
      result='已走完 '+Math.floor(v*7/360)+' 个电周期';break;
    }
    case 22:{
      const a=v*.0006;
      axes();line(42,166,320,30,blue,3);line(42,166,320,166-136/7,orange,3);
      for(const p of [1,7])dot(42+278*v/6000,166-136*p*a/25.2,4.5,p===1?orange:blue);
      text(95,18,'电角滞后',blue);text(249,18,'机械滞后',orange);text(24,36,'25°');text(44,185,'0');text(290,185,'6000 rpm');
      result='机械 '+fmt(a)+'° · 电角 '+fmt(a*7)+'°';break;
    }
  }
  return {svg:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 196" width="540" height="294" font-family="system-ui,sans-serif" role="img" aria-label="'+result+'"><rect width="360" height="196" rx="12" fill="#f4f8fc"/>'+svg+'</svg>',result};
}

if (typeof document === 'undefined') module.exports=subjectDiagram;
else for(const panel of document.querySelectorAll('.subject-demo')){
  const slider=panel.querySelector('input');
  const update=()=>{
    const {svg,result}=subjectDiagram(+panel.dataset.id,Number(slider.value));
    panel.querySelector('.subject-frame').innerHTML=svg;
    panel.querySelector('output').textContent=result;
    const value=panel.dataset.steps?panel.dataset.steps.split('|')[slider.value]:slider.value+' '+panel.dataset.unit;
    panel.querySelector('b').textContent=value;
    slider.setAttribute('aria-valuetext',value);
  };
  panel.querySelector('button').onclick=()=>{slider.value=slider.defaultValue;update()};
  panel.querySelector('footer').hidden=false;
  slider.oninput=update;
  update();
}
if (typeof document !== 'undefined') {
  for (const picture of document.querySelectorAll('.kb-figure img[src*="subject-"]')) {
    picture.tabIndex=0;
    picture.setAttribute('role','button');
    picture.title='点击放大';
    picture.onclick=()=>{
      const box=document.createElement('dialog');
      box.className='subject-lightbox';
      const close=document.createElement('button');
      close.textContent='关闭大图 ×';
      const full=new Image();
      full.src=picture.src;
      full.alt=picture.alt;
      box.append(close,full);
      document.body.appendChild(box);
      box.onclose=()=>box.remove();
      box.onclick=e=>{if(e.target!==full)box.close()};
      box.showModal();
    };
    picture.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();picture.click()}};
  }
}
