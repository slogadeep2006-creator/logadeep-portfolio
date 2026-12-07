:root{
  --ink:#0b0b0c; --ink2:#151517; --line:#2a2a2d;
  --red:#ffffff; --cream:#f2f2f0; --cream2:#e4e4e1; --lime:#ffffff; --mute:#8d8d8d;
  --display:'Anton','Impact','Arial Narrow Bold',sans-serif;
  --body:'Space Grotesk','Helvetica Neue',Arial,sans-serif;
  --mono:'JetBrains Mono',ui-monospace,Menlo,monospace;
}
*{box-sizing:border-box;margin:0;padding:0}
html{scroll-behavior:smooth}
body{background:var(--ink);color:var(--cream);font-family:var(--body);line-height:1.55;overflow-x:hidden;-webkit-font-smoothing:antialiased}
img{display:block;max-width:100%}
a{color:inherit;text-decoration:none}
::selection{background:var(--red);color:var(--ink)}
.wrap{width:min(1280px,100% - 48px);margin-inline:auto}
.d{font-family:var(--display);font-weight:400;text-transform:uppercase;line-height:.92;letter-spacing:.005em}
.mono{font-family:var(--mono);font-size:.74rem;letter-spacing:.08em;text-transform:uppercase}
.red{color:var(--red)} .lime{color:var(--lime)}

/* hazard stripe, borrowed from the Shadowcon slides */
.hazard{height:18px;background:repeating-linear-gradient(-60deg,var(--cream) 0 14px,transparent 14px 34px)}
.hazard.red{background:repeating-linear-gradient(-60deg,#0b0b0c 0 14px,transparent 14px 34px)}

/* nav */
nav{position:fixed;inset:0 0 auto 0;z-index:50;background:rgba(11,11,12,.82);backdrop-filter:blur(8px);color:var(--cream)}
nav .wrap{display:flex;justify-content:space-between;align-items:center;height:68px}
.logo{font-family:var(--display);font-size:1.5rem;letter-spacing:.02em}
.logo sup{font-size:.55rem;vertical-align:top;margin-left:2px}
nav ul{display:flex;gap:30px;list-style:none}
nav li a{font-family:var(--mono);font-size:.74rem;text-transform:uppercase;letter-spacing:.1em;position:relative;padding:4px 0}
nav li a::after{content:"";position:absolute;left:0;bottom:0;height:1px;width:0;background:currentColor;transition:width .3s}
nav li a:hover::after{width:100%}
.burger{display:none;background:none;border:0;color:inherit;font-family:var(--mono);font-size:.78rem;cursor:pointer;text-transform:uppercase;letter-spacing:.1em}
.burger{display:none}
@media(max-width:760px){
  nav .wrap{height:auto;min-height:60px;gap:10px;flex-wrap:nowrap;width:calc(100% - 24px)}
  .logo{font-size:1.2rem}
  nav ul{gap:12px}
  nav li a{font-size:.6rem;letter-spacing:.04em}
  nav li a.pill{padding:6px 10px}
}
@media(max-width:360px){nav ul{gap:8px}nav li a{font-size:.54rem}}

/* hero */
.hero{min-height:100svh;padding-top:68px;position:relative;display:flex;flex-direction:column;justify-content:flex-end;background:var(--cream);color:var(--ink);overflow:hidden}
.hero .grid{display:grid;grid-template-columns:1.25fr 1fr;gap:0;align-items:end;flex:1}
.hero-left{padding:6vh 0 4vh;display:flex;flex-direction:column;justify-content:space-between;gap:30px}
.hero-top{display:flex;gap:18px;flex-wrap:wrap}
.tag{border:1.5px solid var(--ink);padding:5px 12px;border-radius:99px}
.hero h1{font-size:clamp(4.6rem,15.5vw,15rem);line-height:.84;margin-left:-.04em}
.hero h1 span{display:block;overflow:hidden}
.hero h1 span i{display:block;font-style:normal;transform:translateY(105%);animation:rise 1s cubic-bezier(.2,.8,.2,1) forwards}
.hero h1 span:nth-child(2) i{animation-delay:.12s;color:transparent;-webkit-text-stroke:3px var(--ink)}
@keyframes rise{to{transform:none}}
.hero p.lead{max-width:34ch;font-size:clamp(1rem,1.5vw,1.25rem);font-weight:500}
.hero-right{position:relative;align-self:stretch;display:flex;align-items:flex-end;justify-content:center}
.hero-right .block{position:absolute;inset:8% 0 0 8%;background:var(--ink)}
.hero-right img{position:relative;height:min(82vh,820px);width:auto;max-width:100%;object-fit:cover;object-position:top;filter:grayscale(1) contrast(1.1);mix-blend-mode:normal}
.hero-right .stamp{position:absolute;left:0;top:14%;background:var(--ink);color:var(--cream);padding:14px 16px;transform:rotate(-6deg);font-family:var(--display);font-size:1.3rem;line-height:1;text-align:center;box-shadow:6px 6px 0 #9a9a9a}
.hero-foot{background:var(--ink);color:var(--cream);overflow:hidden;border-top:3px solid var(--ink)}
.marquee{display:flex;white-space:nowrap;animation:slide 38s linear infinite;padding:16px 0}
.marquee span{font-family:var(--display);font-size:1.6rem;text-transform:uppercase;padding-right:36px;display:inline-flex;align-items:center;gap:36px}
.marquee span::after{content:"✕";color:var(--red);font-size:1rem}
@keyframes slide{to{transform:translateX(-50%)}}
@media(max-width:860px){
  .hero .grid{grid-template-columns:1fr}
  .hero-right{order:-1;height:42vh;justify-content:flex-end}
  .hero-right img{height:42vh}
  .hero-right .stamp{left:auto;right:0;top:auto;bottom:12px}
}

/* sections */
section{position:relative}
.sec-label{display:flex;justify-content:space-between;align-items:center;padding:28px 0 18px;border-bottom:1px solid currentColor;margin-bottom:56px;opacity:.9}

/* about */
#about{padding:110px 0 90px}
.about-grid{display:grid;grid-template-columns:5fr 7fr;gap:70px}
.about-grid h2{font-size:clamp(3rem,7vw,6.5rem)}
.about-grid p{font-size:1.18rem;max-width:56ch;color:#cfc8b8}
.about-grid p+p{margin-top:18px}
.quote{margin-top:40px;font-family:var(--display);font-size:clamp(1.6rem,3vw,2.6rem);text-transform:uppercase;line-height:1;color:var(--red)}
.stats{display:grid;grid-template-columns:repeat(4,1fr);margin-top:80px;border-top:1px solid var(--line)}
.stat{padding:30px 22px 10px 0;border-right:1px solid var(--line)}
.stat:last-child{border:0}
.stat b{font-family:var(--display);font-weight:400;font-size:clamp(3rem,6vw,5.4rem);line-height:1;display:block}
.stat span{color:var(--mute)}
.skills{display:grid;grid-template-columns:repeat(3,1fr);gap:1px;background:var(--line);border:1px solid var(--line);margin-top:70px}
.skill{background:var(--ink);padding:26px;transition:background .3s,color .3s}
.skill:hover{background:var(--red);color:var(--ink)}
.skill:hover .mono{color:var(--ink)}
.skill .mono{color:var(--red);display:block;margin-bottom:34px}
.skill h4{font-family:var(--display);font-weight:400;font-size:1.55rem;text-transform:uppercase;line-height:1}
.exp{display:flex;gap:14px;flex-wrap:wrap;margin-top:50px;align-items:center}
.exp .mono{color:var(--mute);margin-right:10px}
.chip{border:1px solid var(--cream);padding:8px 16px;border-radius:99px;font-weight:500}
@media(max-width:860px){.about-grid{grid-template-columns:1fr;gap:30px}.stats{grid-template-columns:1fr 1fr}.stat:nth-child(2){border-right:0}.skills{grid-template-columns:1fr}}

/* work index */
#work{padding:20px 0 120px;background:var(--cream);color:var(--ink)}
.index{border-top:2px solid var(--ink)}
.row{display:grid;grid-template-columns:80px 1fr auto 60px;gap:20px;align-items:center;padding:26px 0;border-bottom:2px solid var(--ink);position:relative;cursor:pointer;transition:padding .35s,color .3s}
.row:hover{padding-left:24px;color:var(--red)}
.row .n{font-family:var(--mono);font-size:.85rem}
.row h3{font-size:clamp(2rem,5.4vw,4.8rem)}
.row .cat{font-family:var(--mono);font-size:.72rem;text-transform:uppercase;letter-spacing:.1em;text-align:right}
.row .arr{font-size:2rem;text-align:right;transition:transform .3s}
.row:hover .arr{transform:translate(6px,-6px)}
.peek{position:fixed;width:260px;height:330px;pointer-events:none;z-index:40;opacity:0;transform:translate(-50%,-50%) rotate(-4deg) scale(.8);transition:opacity .25s,transform .25s;border:4px solid var(--ink);background:var(--ink) center/cover}
.peek.on{opacity:1;transform:translate(-50%,-50%) rotate(-4deg) scale(1)}
@media(max-width:760px),(hover:none){.peek{display:none}.row{grid-template-columns:40px 1fr 30px}.row .cat{display:none}}

/* case studies */
.case{padding:110px 0}
.case-head{display:grid;grid-template-columns:auto 1fr;gap:28px;align-items:end;margin-bottom:50px}
.case-no{font-family:var(--display);font-size:clamp(5rem,14vw,12rem);line-height:.8;opacity:.18;-webkit-text-stroke:0}
.case-head h2{font-size:clamp(3rem,8vw,7.5rem)}
.meta{display:grid;grid-template-columns:repeat(4,1fr);gap:20px;border-top:1px solid currentColor;padding-top:18px;margin-bottom:56px}
.meta div span{display:block;opacity:.6;margin-bottom:4px}
.meta div b{font-weight:500}
.cols{display:grid;grid-template-columns:1fr 1fr;gap:50px}
.lede{font-size:1.25rem;max-width:58ch}
h3.sub{font-family:var(--display);font-weight:400;text-transform:uppercase;font-size:1.9rem;margin:0 0 16px;line-height:1}
ul.tick{list-style:none}
ul.tick li{padding:10px 0 10px 28px;border-bottom:1px solid rgba(128,128,128,.3);position:relative}
ul.tick li::before{content:"→";position:absolute;left:0;color:var(--red)}
@media(max-width:860px){.cols{grid-template-columns:1fr;gap:30px}.meta{grid-template-columns:1fr 1fr}.case-head{grid-template-columns:1fr}}

/* shadowcon */
#shadowcon{background:var(--ink)}
#shadowcon .wordmark{background:#fff;padding:10px 18px;display:inline-block;width:min(360px,70%)}
.sc-hero{display:grid;grid-template-columns:repeat(3,1fr);gap:14px;margin:56px 0}
.sc-hero figure{overflow:hidden;position:relative;aspect-ratio:3/4;background:#111}
.sc-hero figure:nth-child(2){margin-top:60px}
.sc-hero img{width:100%;height:100%;object-fit:cover;transition:transform .8s}
.sc-hero figure:hover img{transform:scale(1.06)}
.palette{display:flex;height:70px;margin:20px 0 0}
.palette i{flex:1;display:flex;align-items:flex-end;padding:8px;font-style:normal}
.fact{display:grid;grid-template-columns:200px 1fr;border-top:1px solid var(--line)}
.fact dt,.fact dd{padding:12px 0;border-bottom:1px solid var(--line)}
.fact dt{color:var(--lime);font-family:var(--mono);font-size:.72rem;text-transform:uppercase;letter-spacing:.08em;padding-top:15px}
.cats{display:grid;grid-template-columns:repeat(4,1fr);gap:14px;margin-top:70px}
.prod{background:var(--ink2);border:1px solid var(--line);display:flex;flex-direction:column;transition:border-color .3s,transform .3s}
.prod:hover{border-color:var(--lime);transform:translateY(-4px)}
.prod .im{aspect-ratio:1/1.1;background:#000;overflow:hidden}
.prod .im img{width:100%;height:100%;object-fit:contain}
.prod .im.cover img{object-fit:cover}
.prod .tx{padding:16px;flex:1;display:flex;flex-direction:column;gap:8px}
.prod h4{font-family:var(--display);font-weight:400;text-transform:uppercase;font-size:1.25rem;line-height:1.05}
.prod p{font-size:.88rem;color:#aaa69c;flex:1}
.price{color:var(--lime);font-family:var(--mono);font-size:.8rem}
.divhead{display:flex;align-items:baseline;justify-content:space-between;margin:90px 0 24px;border-bottom:2px solid var(--lime);padding-bottom:10px}
.divhead h3{font-size:clamp(2rem,4vw,3.4rem);color:var(--lime)}
.audience{display:grid;grid-template-columns:repeat(3,1fr);gap:30px;margin-top:60px}
.audience h4{font-family:var(--display);font-weight:400;text-transform:uppercase;font-size:1.6rem;margin-bottom:10px;color:var(--red)}
.audience li{list-style:none;padding:5px 0;border-bottom:1px dashed var(--line);color:#cfc8b8}
@media(max-width:960px){.cats{grid-template-columns:1fr 1fr}.sc-hero{grid-template-columns:1fr 1fr}.sc-hero figure:nth-child(2){margin-top:0}.audience{grid-template-columns:1fr}}
@media(max-width:520px){.cats{grid-template-columns:1fr}.fact{grid-template-columns:120px 1fr}}

/* minor project */
#minor{background:var(--cream);color:var(--ink)}
#minor .meta b{font-weight:500}
.kpis{display:grid;grid-template-columns:repeat(4,1fr);gap:0;border:2px solid var(--ink);margin:50px 0}
.kpi{padding:24px;border-right:2px solid var(--ink)}
.kpi:last-child{border:0}
.kpi b{font-family:var(--display);font-weight:400;font-size:clamp(2.6rem,5vw,4.6rem);line-height:1;display:block}
.kpi:nth-child(3){background:var(--red)}
.kpi:nth-child(4){background:var(--ink);color:var(--cream)}
@media(max-width:860px){.kpis{grid-template-columns:1fr 1fr}.kpi:nth-child(2){border-right:0}.kpi:nth-child(-n+2){border-bottom:2px solid var(--ink)}}
.panel{background:#fff;border:2px solid var(--ink);padding:28px;margin-top:30px}
.panel-head{display:flex;justify-content:space-between;align-items:flex-start;gap:20px;flex-wrap:wrap;margin-bottom:18px}
.panel-head h3{font-family:var(--display);font-weight:400;text-transform:uppercase;font-size:1.8rem;line-height:1}
.toggle{display:inline-flex;border:2px solid var(--ink)}
.toggle button{font-family:var(--mono);font-size:.72rem;text-transform:uppercase;letter-spacing:.06em;padding:9px 14px;border:0;background:transparent;cursor:pointer;color:var(--ink)}
.toggle button.on{background:var(--ink);color:var(--cream)}
svg text{font-family:var(--mono);font-size:11px;fill:var(--ink)}
.tip{position:absolute;pointer-events:none;background:var(--ink);color:var(--cream);padding:8px 11px;font-family:var(--mono);font-size:.72rem;opacity:0;transform:translateY(6px);transition:opacity .15s,transform .15s;z-index:5;white-space:nowrap}
.tip.on{opacity:1;transform:none}
.chartbox{position:relative}
.legend{display:flex;gap:20px;flex-wrap:wrap;margin-top:10px}
.legend i{display:inline-block;width:12px;height:12px;margin-right:6px;vertical-align:-1px}
.callout{margin-top:18px;padding:14px 18px;background:var(--ink);color:var(--cream);font-weight:500}
.callout b{color:var(--lime)}
.hbar{display:grid;grid-template-columns:230px 1fr 90px;gap:12px;align-items:center;padding:9px 0;border-bottom:1px solid #ddd}
.hbar .track{height:20px;background:#eee;position:relative}
.hbar .fill{height:100%;background:var(--ink);width:0;transition:width 1.1s cubic-bezier(.2,.8,.2,1)}
.hbar .fill.r{background:var(--red)}
.hbar .v{font-family:var(--mono);font-size:.78rem;text-align:right}
@media(max-width:700px){.hbar{grid-template-columns:1fr 70px}.hbar .track{grid-column:1/-1;order:3}}
.steps{display:grid;grid-template-columns:repeat(5,1fr);gap:10px;margin-top:30px}
.step{border:2px solid var(--ink);padding:16px;background:var(--cream)}
.step b{font-family:var(--display);font-weight:400;font-size:2rem;color:var(--red);display:block;line-height:1}
.step p{font-size:.86rem;margin-top:8px}
@media(max-width:900px){.steps{grid-template-columns:1fr 1fr}}
.sol{display:grid;grid-template-columns:1fr 1fr;gap:20px;margin-top:30px}
.sol>div{background:var(--ink);color:var(--cream);padding:26px}
.sol h4{font-family:var(--display);font-weight:400;text-transform:uppercase;font-size:1.6rem;color:var(--lime);margin-bottom:10px}
.sol li{list-style:none;padding:7px 0;border-bottom:1px solid #333;font-size:.95rem}
@media(max-width:760px){.sol{grid-template-columns:1fr}}

/* iot */
#iot{background:var(--ink2)}
.iot-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:12px;margin:50px 0}
.iot-grid figure{position:relative;aspect-ratio:1/1;overflow:hidden;background:#000}
.iot-grid img{width:100%;height:100%;object-fit:cover}
.iot-grid figcaption{position:absolute;left:0;bottom:0;background:var(--red);color:var(--ink);padding:5px 10px}
.bom{display:flex;flex-wrap:wrap;gap:10px;margin:18px 0 0}
.bom span{border:1px solid var(--cream);padding:8px 14px;font-family:var(--mono);font-size:.76rem;text-transform:uppercase}
.circuit{background:#fff;padding:20px;margin-top:26px}
.circuit img{margin:auto;max-height:300px}
.flow{display:flex;align-items:stretch;gap:0;margin:40px 0;flex-wrap:wrap}
.flow div{flex:1;min-width:150px;border:1px solid var(--cream);padding:18px;position:relative;margin-right:-1px}
.flow div b{display:block;font-family:var(--display);font-weight:400;font-size:1.4rem;text-transform:uppercase;color:var(--lime);line-height:1}
@media(max-width:860px){.iot-grid{grid-template-columns:1fr 1fr}}

/* reverse engineering */
#reverse{background:var(--cream);color:var(--ink)}
.re-top{display:grid;grid-template-columns:1fr 1fr;gap:18px}
.re-top figure,.sheet{background:#fff;border:2px solid var(--ink);padding:14px}
.sheet figcaption,.re-top figcaption{margin-top:8px}
.re-two{display:grid;grid-template-columns:1fr 1fr 1fr;gap:18px;margin-top:18px}
.swatch{position:relative}
.swatch .tagc{position:absolute;right:14px;bottom:14px;background:var(--ink);color:var(--cream);padding:5px 10px}
.spec{display:grid;grid-template-columns:repeat(4,1fr);gap:0;border:2px solid var(--ink);margin:50px 0 0}
.spec div{padding:18px;border-right:2px solid var(--ink)}
.spec div:last-child{border:0}
.spec span{display:block;opacity:.6}
.spec b{font-family:var(--display);font-weight:400;font-size:1.7rem;text-transform:uppercase;line-height:1.05}
@media(max-width:860px){.re-top,.re-two{grid-template-columns:1fr}.spec{grid-template-columns:1fr 1fr}.spec div:nth-child(2){border-right:0}.spec div:nth-child(-n+2){border-bottom:2px solid var(--ink)}}
.cost{display:grid;grid-template-columns:auto 1fr;gap:40px;align-items:center;margin-top:50px}
.cost .big{font-family:var(--display);font-size:clamp(4rem,10vw,9rem);line-height:.85;color:var(--red)}
.cost table{width:100%;border-collapse:collapse}
.cost td{padding:9px 0;border-bottom:1px solid rgba(0,0,0,.25)}
.cost td:last-child{text-align:right;font-family:var(--mono)}
@media(max-width:760px){.cost{grid-template-columns:1fr}}

/* cad */
#cad{background:var(--ink)}
.cad-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:12px;margin:46px 0}
.cad-grid figure{background:#0a0a2a;position:relative;overflow:hidden}
.cad-grid img{width:100%;height:100%;object-fit:contain;aspect-ratio:1/1.05;transition:transform .6s}
.cad-grid figure:hover img{transform:scale(1.06)}
.cad-grid figcaption{position:absolute;left:0;top:0;background:var(--lime);color:var(--ink);padding:5px 10px}
.marker{background:#0a0a2a;padding:18px;margin-top:12px}
.marker img{width:100%;height:60px;object-fit:fill;image-rendering:auto}
.marker .mono{margin-top:10px;display:flex;justify-content:space-between;flex-wrap:wrap;gap:10px}
.eff{font-family:var(--display);font-size:2.2rem;color:var(--lime)}
@media(max-width:860px){.cad-grid{grid-template-columns:1fr 1fr}}

/* academic */
#academic{padding:100px 0;background:var(--red);color:var(--ink)}
.ac-list{columns:2;column-gap:60px;margin-top:10px}
.ac-list li{list-style:none;break-inside:avoid;display:flex;gap:16px;align-items:baseline;border-bottom:2px solid var(--ink);padding:14px 0;font-family:var(--display);text-transform:uppercase;font-size:clamp(1.3rem,2.4vw,2rem);line-height:1}
.ac-list li .mono{min-width:30px}
.ac-list li.star::after{content:"★ selected";margin-left:auto;font-family:var(--mono);font-size:.65rem;background:var(--ink);color:var(--cream);padding:3px 8px;white-space:nowrap}
@media(max-width:760px){.ac-list{columns:1}}

/* contact */
#contact{padding:120px 0 40px;background:var(--cream);color:var(--ink);overflow:hidden}
#contact h2{font-size:clamp(4rem,17vw,17rem);line-height:.82}
#contact h2 em{font-style:normal;color:var(--red)}
.links{display:grid;grid-template-columns:repeat(3,1fr);gap:0;border-top:2px solid var(--ink);margin-top:70px}
.links a{padding:26px 18px 26px 0;border-bottom:2px solid var(--ink);display:flex;justify-content:space-between;align-items:center;font-family:var(--display);font-size:1.4rem;text-transform:uppercase;transition:padding .3s,color .3s}
.links a:hover{padding-left:14px;color:var(--red)}
footer{display:flex;justify-content:space-between;flex-wrap:wrap;gap:10px;padding:50px 0 10px}
@media(max-width:760px){.links{grid-template-columns:1fr}}

/* reveal */
.rv{opacity:0;transform:translateY(34px);transition:opacity .9s cubic-bezier(.2,.8,.2,1),transform .9s cubic-bezier(.2,.8,.2,1)}
.rv.in{opacity:1;transform:none}
@media(prefers-reduced-motion:reduce){.rv{opacity:1;transform:none;transition:none}.marquee{animation:none}.hero h1 span i{animation:none;transform:none}}


/* ---------- multi-page shell ---------- */
.view{display:none;min-height:100svh}
.view.active{display:block;animation:vin .7s cubic-bezier(.2,.8,.2,1)}
@keyframes vin{from{opacity:0;transform:translateY(18px)}to{opacity:1;transform:none}}
nav li a.on{color:var(--red)}
nav li a.on::after{width:100%}
nav li a.pill{background:var(--red);color:var(--ink);padding:7px 14px;border-radius:99px}
nav li a.pill::after{display:none}
nav li a.pill.on{background:var(--cream);color:var(--ink)}
.btn{display:inline-flex;align-items:center;gap:10px;padding:14px 22px;border:2px solid var(--ink);font-family:var(--mono);font-size:.78rem;text-transform:uppercase;letter-spacing:.08em;background:var(--ink);color:var(--cream);transition:transform .25s,background .25s,color .25s}
.btn:hover{transform:translate(-3px,-3px);box-shadow:5px 5px 0 var(--ink)}
.btn.ghost{background:transparent;color:var(--ink)}
.btn.ghost:hover{background:var(--ink);color:var(--cream)}
.hero-cta{display:flex;gap:12px;flex-wrap:wrap}
.pagehead{padding:150px 0 40px}
.pagehead h1{font-size:clamp(4rem,13vw,12rem);line-height:.85}
.pagehead p{max-width:52ch;font-size:1.2rem;margin-top:22px}
.page-light{background:var(--cream);color:var(--ink)}
.page-red{background:var(--red);color:var(--ink)}

/* home featured */
.feat{background:var(--cream);color:var(--ink);padding:90px 0 100px}
.feat-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:18px}
.pc{display:block;border:2px solid var(--ink);background:var(--ink);color:var(--cream);position:relative;overflow:hidden;transition:transform .3s,box-shadow .3s}
.pc:hover{transform:translate(-4px,-4px);box-shadow:8px 8px 0 var(--red)}
.pc .vis{aspect-ratio:4/3.2;overflow:hidden;position:relative;background:#111}
.pc .vis img{width:100%;height:100%;object-fit:cover;transition:transform .7s}
.pc:hover .vis img{transform:scale(1.07)}
.pc .vis.stat{display:flex;flex-direction:column;justify-content:flex-end;padding:22px;background:var(--red);color:var(--ink)}
.pc .vis.stat .mono{color:var(--ink);opacity:.8;margin:0}
.pc .vis.stat b{font-family:var(--display);font-weight:400;font-size:7rem;line-height:.85}
.pc .vis.cad{background:#0a0a2a}.pc .vis.cad img{object-fit:contain}
.pc .no{position:absolute;left:12px;top:12px;background:var(--lime);color:var(--ink);padding:4px 9px;z-index:2}
.pc .info{padding:16px 18px 20px;display:flex;justify-content:space-between;gap:12px;align-items:flex-start}
.pc h3{font-family:var(--display);font-weight:400;text-transform:uppercase;font-size:1.7rem;line-height:1}
.pc .mono{color:var(--mute);display:block;margin-top:6px}
.pc .go{font-size:1.5rem;color:var(--red)}
.band{background:var(--ink);padding:70px 0;overflow:hidden}
.band .d{font-size:clamp(2.4rem,6vw,5.5rem);max-width:18ch}
.band-grid{display:grid;grid-template-columns:1fr auto;gap:40px;align-items:end}
@media(max-width:900px){.feat-grid{grid-template-columns:1fr}.band-grid{grid-template-columns:1fr}}

/* works */
.filters{display:flex;gap:10px;flex-wrap:wrap;margin:36px 0 30px}
.filters button{font-family:var(--mono);font-size:.74rem;text-transform:uppercase;letter-spacing:.08em;padding:9px 16px;border:2px solid var(--ink);background:transparent;color:var(--ink);cursor:pointer;transition:all .2s}
.filters button.on,.filters button:hover{background:var(--ink);color:var(--cream)}
.works-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:22px;padding-bottom:70px}
.works-grid .pc.hide{display:none}
@media(max-width:760px){.works-grid{grid-template-columns:1fr}}

/* project chrome */
.pbar{position:relative;z-index:2}
.pbar .wrap{display:flex;justify-content:space-between;padding-top:96px;gap:10px;flex-wrap:wrap}
.pbar a{font-family:var(--mono);font-size:.76rem;text-transform:uppercase;letter-spacing:.08em;border:1.5px solid currentColor;padding:8px 14px;border-radius:99px;transition:background .25s,color .25s}
#v-minor .pbar a,#v-reverse .pbar a{color:var(--ink)}
.pbar a:hover{background:var(--red);border-color:var(--red);color:var(--ink)}
.case{padding-top:50px}
.nextp{display:block;padding:70px 0;background:var(--red);color:var(--ink);transition:background .3s}
.nextp:hover{background:var(--lime)}
.nextp .wrap{display:flex;justify-content:space-between;align-items:center;gap:20px}
.nextp h3{font-size:clamp(2.4rem,7vw,6.5rem)}

/* about */
#about{padding-top:150px}

/* resume */
.res-wrap{padding:130px 0 90px}
.res-top{display:flex;justify-content:space-between;align-items:flex-end;gap:20px;flex-wrap:wrap;margin-bottom:26px}
.res-top h1{font-size:clamp(3.4rem,9vw,8rem)}
.sheetr{background:#fff;color:var(--ink);border:2px solid var(--ink);box-shadow:10px 10px 0 var(--red);display:grid;grid-template-columns:300px 1fr}
.sheetr aside{background:var(--ink);color:var(--cream);padding:34px 28px}
.sheetr aside img{width:100%;aspect-ratio:1/1.1;object-fit:cover;object-position:top;filter:grayscale(1);margin-bottom:26px}
.sheetr aside h4,.sheetr main h4{font-family:var(--mono);font-size:.74rem;text-transform:uppercase;letter-spacing:.12em;color:var(--red);margin:26px 0 10px;font-weight:700}
.sheetr aside li{list-style:none;padding:7px 0;border-bottom:1px solid #333;font-size:.92rem}
.sheetr main{padding:38px 40px}
.sheetr main h2{font-family:var(--display);font-weight:400;font-size:2.6rem;text-transform:uppercase;line-height:1}
.sheetr .role{font-family:var(--mono);font-size:.78rem;text-transform:uppercase;letter-spacing:.08em;margin:6px 0 18px}
.job{display:grid;grid-template-columns:130px 1fr;gap:16px;padding:14px 0;border-bottom:1px solid #ddd}
.job .mono{color:#777;padding-top:3px}
.job b{display:block;font-size:1.05rem}
.job p{font-size:.93rem;color:#444;margin-top:3px}
.job ul{margin:6px 0 0 18px;font-size:.92rem;color:#444}
.res-note{margin-top:22px;opacity:.7}
@media(max-width:860px){.sheetr{grid-template-columns:1fr}.job{grid-template-columns:1fr;gap:4px}.sheetr main{padding:26px 22px}}

/* contact page */
#contact{padding-top:150px}
.mail{font-family:var(--display);font-size:clamp(1.6rem,5vw,4rem);text-transform:uppercase;border-bottom:4px solid var(--ink);display:inline-block;margin-top:44px;word-break:break-all}
.mail:hover{color:var(--red);border-color:var(--red)}

footer.site{background:var(--ink);color:var(--cream);padding:34px 0}
footer.site .wrap{display:flex;justify-content:space-between;flex-wrap:wrap;gap:10px}

/* ---------- monochrome theme ---------- */
.page-light,#minor,#reverse,.feat,#contact{--red:#0b0b0c;--lime:#0b0b0c}
.pc,.callout,.sol>div,.res-aside-fix{--red:#fff;--lime:#fff}
.d .red,.d .lime,.d em,#contact h2 em{color:transparent;-webkit-text-stroke:2px currentColor}
.d .red,.d .lime{color:transparent}
.page-light .d .red,#minor .d .red,#reverse .d .red,.feat .d .red,#contact .d em{-webkit-text-stroke-color:#0b0b0c}
.band .d .red,.band .d .lime,#about .d .red,#shadowcon .d .lime,#iot .d .lime,#cad .d .lime{-webkit-text-stroke-color:#fff}
.pc .vis img,.sc-hero img{filter:grayscale(1) contrast(1.05);transition:transform .7s,filter .5s}
.pc:hover .vis img,.sc-hero figure:hover img{filter:none}
.pc .vis.stat{background:#e4e4e1;color:var(--ink)}
.pc .vis.stat .mono{color:var(--ink);opacity:.8}
.pc .no{background:#fff;color:#0b0b0c}
.kpi:nth-child(3){background:var(--ink);color:var(--cream)}
.kpi:nth-child(4){background:#d4d4d0;color:var(--ink)}
.hbar .fill{background:#b5b5b0}.hbar .fill.r{background:#0b0b0c}
.nextp:hover{background:#d4d4d0}
.page-red{background:#e4e4e1;--red:#0b0b0c;--lime:#0b0b0c}
.sheetr aside h4{color:#fff}
.sheetr{box-shadow:10px 10px 0 #0b0b0c}
.res-top h1{color:var(--ink)}

/* ---------- centred nav + new home ---------- */
nav .wrap{display:grid;grid-template-columns:1fr auto 1fr}
nav ul{justify-content:center}
.navsp{display:block}
@media(max-width:760px){nav .wrap{display:flex;justify-content:center}.navsp,.logo{display:none}}
.h2{position:relative;min-height:100svh;background:#0b0b0c;color:#f2f2f0;overflow:hidden;display:flex;flex-direction:column}
.h2 .stage{position:relative;flex:1;display:flex;justify-content:center;align-items:flex-end;padding-top:68px;min-height:560px}
.h2 .big{position:absolute;inset:68px 0 auto;padding-top:27vh;display:flex;flex-direction:row;gap:.18em;align-items:flex-start;justify-content:center;font-size:clamp(3rem,14.6vw,15.5rem);line-height:.9;white-space:nowrap;z-index:3;mix-blend-mode:difference;pointer-events:none;transition:transform .25s ease-out}
.h2 .big span{display:block;overflow:hidden;padding:.02em .04em .08em}
.h2 .big span i{display:block;font-style:normal;transform:translateY(110%);animation:rise 1.1s cubic-bezier(.2,.8,.2,1) .1s forwards}
.h2 .big span.ks i{animation-delay:.25s;color:transparent;-webkit-text-stroke:2px #f2f2f0}
.h2 .person{position:relative;z-index:2;height:min(84vh,860px);width:auto;max-width:92vw;object-fit:contain;filter:grayscale(1) contrast(1.08);transition:transform .25s ease-out;opacity:0;animation:fadeup 1.1s cubic-bezier(.2,.8,.2,1) .35s forwards}
@keyframes fadeup{from{opacity:0;transform:translateY(40px)}to{opacity:1;transform:none}}
.h2 .side{position:absolute;z-index:3;bottom:9%;display:flex;flex-direction:column;gap:12px}
.h2 .sl{left:max(24px,4vw);max-width:290px}
.h2 .sl p{font-size:1.15rem;line-height:1.3;font-weight:500}
.h2 .sr{right:max(24px,4vw);text-align:right;align-items:flex-end}
.h2 .sr b{font-size:clamp(4rem,9vw,8rem);line-height:.85;font-weight:400}
.btn.inv{background:#f2f2f0;color:#0b0b0c;border-color:#f2f2f0}
.btn.inv:hover{box-shadow:5px 5px 0 #8d8d8d}
.btn.ghost.inv{background:transparent;color:#f2f2f0}
.btn.ghost.inv:hover{background:#f2f2f0;color:#0b0b0c}
.badge{position:absolute;z-index:3;right:max(24px,22vw);bottom:12%;width:clamp(90px,9vw,130px);animation:spin 18s linear infinite}
.badge text{font-family:var(--mono);font-size:15.5px;letter-spacing:.14em;fill:#f2f2f0;animation:none}
@keyframes spin{to{transform:rotate(360deg)}}
.h2 .hero-foot{background:#f2f2f0;color:#0b0b0c;border:0}
.h2 .marquee span::after{color:#0b0b0c}
@media(max-width:900px){
  .h2 .side{position:static;align-items:center;text-align:center;margin:0 auto 18px}
  .h2 .stage{flex-direction:column;align-items:center;justify-content:flex-end;gap:0}
  .h2 .sr{display:none}.badge{display:none}
  .h2 .person{height:56vh}
  .h2 .sl{order:3;max-width:none;padding:0 24px}
  .h2 .sl .hero-cta{justify-content:center}
  .h2 .big{padding-top:21vh}
  .h2 .big span.ks i{-webkit-text-stroke:1.5px #f2f2f0}
}
.swap{background:#f2f2f0;color:#0b0b0c;text-align:center;padding:130px 0 120px}
.swap .d{font-size:clamp(3rem,9.5vw,9rem);margin:20px 0 34px;line-height:1}
.ws{display:inline-block;height:1em;overflow:hidden;vertical-align:bottom;line-height:1}
.ws b{display:block;font-weight:400;animation:wsl 12s cubic-bezier(.7,0,.2,1) infinite}
.ws b span{display:block;height:1em;line-height:1;color:transparent;-webkit-text-stroke:2px #0b0b0c}
@keyframes wsl{0%,20%{transform:translateY(0)}25%,45%{transform:translateY(-1em)}50%,70%{transform:translateY(-2em)}75%,95%{transform:translateY(-3em)}100%{transform:translateY(-4em)}}
.sub2{max-width:54ch;margin:0 auto;font-size:1.2rem}
.hl-sec{background:#0b0b0c;color:#f2f2f0;padding:30px 0 110px}
.hl{border-top:1px solid #f2f2f0}
.hl a{display:grid;grid-template-columns:70px 1fr 260px;align-items:center;gap:20px;padding:26px 0;border-bottom:1px solid #f2f2f0;text-align:center;transition:background .3s,color .3s,padding .3s}
.hl a h3{font-size:clamp(2rem,6vw,5.6rem)}
.hl a .c{text-align:right}
.hl a .mono:first-child{text-align:left}
.hl a:hover{background:#f2f2f0;color:#0b0b0c;padding-left:18px;padding-right:18px}
.peek{border-color:#f2f2f0}
@media(max-width:760px),(hover:none){.peek{display:none}.hl a{grid-template-columns:36px 1fr}.hl a .c{display:none}}
.nums{background:#f2f2f0;color:#0b0b0c;text-align:center;padding:100px 0}
.nums-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:0;border:2px solid #0b0b0c;margin-top:30px}
.nums-grid>div{padding:36px 14px;border-right:2px solid #0b0b0c}
.nums-grid>div:last-child{border:0}
.nums-grid b{display:block;font-family:var(--display);font-weight:400;font-size:clamp(3rem,6.5vw,6rem);line-height:1}
.nums-grid i{font-style:normal}
.nums-grid span{display:block;margin-top:8px;opacity:.7}
@media(max-width:760px){.nums-grid{grid-template-columns:1fr 1fr}.nums-grid>div:nth-child(2){border-right:0}.nums-grid>div:nth-child(-n+2){border-bottom:2px solid #0b0b0c}}
.cta{background:#0b0b0c;color:#f2f2f0;text-align:center;padding:130px 0 140px}
.cta h2{font-size:clamp(3.6rem,13vw,12rem);line-height:.86}
.cta .btn{background:#f2f2f0;color:#0b0b0c;border-color:#f2f2f0}
.cta .btn.ghost{background:transparent;color:#f2f2f0}

/* ---------- typographic hero ---------- */
.h2 .stage{display:block;padding:68px 0 0;min-height:0;flex:1;display:flex;align-items:center}
.nm{width:100%;font-weight:400;font-size:clamp(4rem,25.6vw,27rem);line-height:.84;padding:3vh 2vw 2vh;margin:0;display:block;text-align:center}
.nm .ln{display:flex;justify-content:center;white-space:nowrap}
.nm .l{display:inline-block;overflow:visible;transform:translateY(110%);opacity:0;animation:lin .9s cubic-bezier(.2,.8,.2,1) forwards;animation-delay:calc(var(--i)*.06s + .1s);transition:color .25s,-webkit-text-stroke-color .25s;cursor:default;-webkit-text-stroke:2px transparent}
@keyframes lin{to{transform:none;opacity:1}}
.nm .l:hover{color:transparent;-webkit-text-stroke:2px #f2f2f0}
.nm .row2{margin-top:.05em;align-items:center;justify-content:space-between;gap:4vw;padding:0 1vw;position:relative}
.nm .ks{display:flex}
.nm .ks .l{color:transparent;-webkit-text-stroke:2px #f2f2f0}
.nm .ks .l:hover{color:#f2f2f0}
.nm .info{display:flex;flex-direction:column;gap:14px;align-items:flex-start;text-align:left;font-family:var(--body);text-transform:none;white-space:normal;max-width:34rem;flex:1}
.nm .info p{font-size:clamp(1.05rem,1.9vw,1.6rem);font-weight:500;line-height:1.25;margin:0}
.nm .info .mono{opacity:.8;font-size:.7rem;line-height:1.5}
.nm .badge{position:static;width:clamp(90px,9vw,140px);flex:none;animation:spin 18s linear infinite}
@media(max-width:900px){
  .nm .row2{flex-direction:column;gap:20px;padding:0}
  .nm .info{align-items:center;text-align:center;max-width:none}
  .nm .info .hero-cta{justify-content:center}
  .nm .badge{display:none}
  .nm{font-size:25.6vw}
  .h2 .stage{flex-direction:row;align-items:center;justify-content:center;padding-top:80px}
}
.about-pic{margin-top:34px;position:relative;max-width:360px}
.about-pic::before{content:"";position:absolute;inset:14px -14px -14px 14px;border:2px solid #f2f2f0}
.about-pic img{position:relative;width:100%;aspect-ratio:3/4;object-fit:cover;object-position:top;filter:grayscale(1) contrast(1.05);background:#000}
@media(max-width:860px){.about-pic{margin-inline:auto;max-width:280px}}

/* resume pill top-right */
nav a.navr{justify-self:end;font-family:var(--mono);font-size:.74rem;text-transform:uppercase;letter-spacing:.1em;background:#fff;color:#0b0b0c;padding:8px 16px;border-radius:99px;transition:background .25s,color .25s}
nav a.navr:hover,nav a.navr.on{background:var(--red);color:#0b0b0c;background:#d4d4d0}
nav a.navr.on{background:#fff;box-shadow:0 0 0 2px #fff,0 0 0 4px #0b0b0c}
@media(max-width:760px){
  nav .wrap{display:grid;grid-template-columns:1fr auto 1fr;width:calc(100% - 20px)}
  .logo{display:block!important;font-size:1.05rem}
  nav ul{gap:10px}
  nav a.navr{font-size:.58rem;letter-spacing:.04em;padding:6px 10px}
}
@media(max-width:400px){.logo{visibility:hidden}nav ul{gap:8px}nav li a{font-size:.54rem}}
