/* Investment Portfolio Planner v1.0.4 — six-page interactive learning project */
'use strict';
(function(){
var K=window.DP, $=K.$, esc=K.esc;
var INVESTORS={
 rohit:{id:'rohit',name:'Rohit',age:28,income:75000,monthly:15000,risk:'Moderate',horizon:'7 years',goal:'Save for a first-home down payment',ask:'I want my money to grow better than a savings account, but I need a sizeable down payment in about seven years.',need:'Growth potential, a clear savings target and enough lower-risk investments as the goal gets closer.',allocation:[0,0,0,0,0],accent:'#4B9B76',symbol:'R'},
 chavan:{id:'chavan',name:'Chavan',age:48,income:120000,monthly:25000,risk:'Low',horizon:'6–10 years',goal:'Fund a child’s higher education and prepare for retirement',ask:'I need to fund my child’s education in six years and also keep retirement savings on track. I do not want large ups and downs.',need:'Capital stability, a defined education bucket, income-oriented options and measured long-term growth.',allocation:[0,0,0,0,0],accent:'#D89A42',symbol:'C'},
 geetha:{id:'geetha',name:'Geetha',age:35,income:65000,monthly:10000,risk:'Low',horizon:'2–5 years',goal:'Build an emergency reserve and save for further studies',ask:'I want to build a safety net and save for studies. I may need some of this money at short notice.',need:'Liquidity, lower volatility and a dependable emergency reserve before taking higher market risk.',allocation:[0,0,0,0,0],accent:'#7C83C7',symbol:'G'}
};
var ASSETS=[
 {id:'fd',name:'Fixed Deposit (FD)',short:'FD',risk:'Low',liquidity:'Short/medium-term; premature withdrawal may have conditions',role:'Safety and planned savings'},
 {id:'gold',name:'Gold',short:'Gold',risk:'Low',liquidity:'Depends on the form of gold held',role:'Long-term hedge and value'},
 {id:'stocks',name:'Stocks',short:'Stocks',risk:'High',liquidity:'Market-traded during exchange hours',role:'Long-term growth'},
 {id:'bonds',name:'Bonds',short:'Bonds',risk:'Low–Medium',liquidity:'Depends on issuer, maturity and market',role:'Safer medium-term returns'},
 {id:'nifty',name:'NIFTY Index',short:'NIFTY',risk:'Medium-high',liquidity:'Fund redemption rules apply',role:'Medium to long-term growth'}
];
var scenes=[];
var introStarted=false,introNarrationFinished=false;
function money(n){return '₹'+Math.round(n).toLocaleString('en-IN');}
function investor(){return INVESTORS[K.S().x.investorId]||null;}
function allocation(){var x=K.S().x.allocation;var a=Array.isArray(x)?x.slice(0,5):[];while(a.length<5)a.push(0);return a;}
function setFoot(main,en,st,go){K.setFoot({main:main,en:en,st:st||'',go:go});}
function panelTitle(kicker,title,sub){return '<div class="page-heading"><span>'+kicker+'</span><h1>'+title+'</h1>'+(sub?'<p>'+sub+'</p>':'')+'</div>';}
function introScene(){return {id:'intro',step:1,name:'Project introduction',render:function(el){
 if(!introStarted){el.innerHTML='<section class="intro-start paper"><div class="eyebrow">YOUR FINANCIAL CHALLENGE</div><h1>Investment Portfolio Planner</h1><button type="button" class="btn pri intro-start-button">Start</button></section>';el.querySelector('.intro-start-button').addEventListener('click',function(){introStarted=true;introNarrationFinished=false;scenes[0].render(el);});setFoot('Start',false,'',function(){});$('#b-main').hidden=true;return;}
 el.innerHTML='<div class="invest-intro"><section class="intro-copy paper"><div class="eyebrow">YOUR FINANCIAL CHALLENGE</div><h1>Investment Portfolio Planner</h1><p class="intro-lead">Hello, young strategists!</p><p>Your mission is to create an investment plan that perfectly matches a real-life investor\'s needs.</p><p>You will analyse someone’s income, goals, and risk level and use that to build a portfolio of different investment options.</p><p class="intro-lead">Let’s get into it!</p><div class="mission-chip">Think carefully. Balance risk and reward. Build with purpose.</div></section><section class="intro-visual"><div class="visual-orbit orbit-one"></div><div class="visual-orbit orbit-two"></div><div class="portfolio-hero"><div class="hero-top"><span>PORTFOLIO MIX</span><b>100%</b></div><div class="hero-donut"><div><strong>₹</strong><small>INVEST</small></div></div><div class="hero-legend"><span><i class="eq"></i>Growth</span><span><i class="db"></i>Stability</span><span><i class="gd"></i>Diversify</span><span><i class="li"></i>Liquidity</span></div></div><div class="floating-coin coin-a">₹</div><div class="floating-coin coin-b">↗</div></section></div>';
 setFoot('Start planning',introNarrationFinished,'Your mission has six pages. Listen to the introduction first.',function(){K.next();});if(!introNarrationFinished)$('#b-main').hidden=true;
}};}
scenes.push(introScene());
scenes.push({id:'options',step:1,name:'Understand investment options',render:function(el){
 var rows=[
 ['Fixed Deposit (FD)','6%','Low','Short/Medium-term safety'],
 ['Gold','7-8%','Low','Long-term hedge and value'],
 ['Stocks','12-15%','High','Long-term growth'],
 ['Bonds','6-8%','Low-Medium','Safe medium-term returns'],
 ['NIFTY Index','10-12%','Medium-high','Medium to long-term growth']
 ];
 el.innerHTML='<div class="options-page">'+panelTitle('PAGE 2 · LEARN THE BUILDING BLOCKS','Understand the investment options','Compare the average annual return rate, risk level and time horizon of each investment type.')+'<div class="table-wrap paper"><table class="investment-table"><thead><tr><th>Investment Type</th><th>Average Annual Return Rate</th><th>Risk Level</th><th>Time Horizon</th></tr></thead><tbody>'+rows.map(function(r){return '<tr><td><b>'+r[0]+'</b></td><td><span class="risk-pill">'+r[1]+'</span></td><td>'+r[2]+'</td><td>'+r[3]+'</td></tr>';}).join('')+'</tbody></table></div><p class="table-note">The return rates shown are indicative learning figures only. Actual returns vary, are not guaranteed, and investments may lose value.</p></div>';
 setFoot('Next',true,'Think about how each option can support a different goal.',function(){K.next();});
}});
scenes.push({id:'investor',step:1,name:'Meet the investors',render:function(el){
 var chosen=investor();
 el.innerHTML='<div class="investor-page">'+panelTitle('PAGE 3 · UNDERSTAND THE PERSON','Meet the investors','Select one investor card. It will flip to reveal the person’s situation, ask and needs.')+'<div class="investor-cards">'+Object.keys(INVESTORS).map(function(id){var p=INVESTORS[id],sel=chosen&&chosen.id===id;return '<button class="investor-flip '+(sel?'is-flipped selected':'')+'" data-investor="'+id+'" aria-pressed="'+(sel?'true':'false')+'"><span class="flip-inner"><span class="flip-face flip-front"><span class="avatar '+id+'">'+p.symbol+'</span><b>'+p.name+'</b><small>Tap to reveal profile</small><i>VIEW INVESTOR ↗</i></span><span class="flip-face flip-back"><span class="profile-top"><span class="avatar mini '+id+'">'+p.symbol+'</span><b>'+p.name+'</b><small>'+p.age+' years · '+p.risk+' risk</small></span><span class="profile-facts"><span><small>Monthly income</small><b>'+money(p.income)+'</b></span><span><small>Can invest / month</small><b>'+money(p.monthly)+'</b></span><span><small>Goal horizon</small><b>'+p.horizon+'</b></span></span><span class="profile-ask"><small>THEIR ASK</small>'+p.ask+'</span><span class="profile-need"><small>WHAT THEY NEED</small>'+p.need+'</span><i class="selected-tag">SELECTED ✓</i></span></span></button>';}).join('')+'</div><div class="investor-selection">'+(chosen?'<b>'+chosen.name+' selected</b><span>'+chosen.goal+'</span>':'<b>No investor selected yet</b><span>Choose one card to view their details.</span>')+'</div></div>';
 el.querySelectorAll('[data-investor]').forEach(function(b){b.addEventListener('click',function(){var id=b.dataset.investor;K.S().x.investorId=id;K.S().x.allocation=[0,0,0,0,0];K.save();scenes[2].render(el);});});
 setFoot('Next',!!chosen,chosen?'Investor profile selected.':'Select one investor card to continue.',function(){K.next();});
}});
scenes.push({id:'builder',step:1,name:'Build the portfolio',render:function(el){
 var p=investor();if(!p){setFoot('Next',false,'Select an investor first.',function(){});return;}
 if(!Array.isArray(K.S().x.allocation)||K.S().x.allocation.length!==5)K.S().x.allocation=allocation();
 var a=allocation(),total=a.reduce(function(x,y){return x+y;},0);
 el.innerHTML='<div class="builder-page">'+panelTitle('PAGE 4 · PORTFOLIO WORKSHOP','Build '+p.name+'’s portfolio','Start from zero. Analyse the investor’s risk level, goal and time horizon, then allocate the full 100% across the five investment options.')+'<div class="builder-grid"><section class="allocation-panel paper"><div class="selected-investor-line"><span class="avatar mini '+p.id+'">'+p.symbol+'</span><div><b>'+p.name+'</b><small>'+p.risk+' risk · '+p.horizon+'</small></div><strong>'+money(p.monthly)+' / month</strong></div><div class="slider-list">'+ASSETS.map(function(asset,i){return '<div class="slider-row"><div class="slider-label"><b>'+asset.name+'</b><output id="alloc-val-'+i+'">'+a[i]+'%</output></div><input type="range" min="0" max="100" step="5" value="'+a[i]+'" data-alloc="'+i+'" aria-label="'+asset.name+' allocation"><div class="slider-meta"><span>'+asset.role+'</span><span>'+money(p.monthly*a[i]/100)+' / month</span></div></div>';}).join('')+'</div><div class="allocation-total"><span>Total allocation</span><b id="alloc-total">'+total+'%</b><small id="alloc-status">'+(total===100?'Balanced portfolio ✓':'Start at 0%. Decide how to distribute the investment based on the investor’s risk level.')+'</small></div></section><section class="mix-panel paper"><div class="mix-title"><b>Live portfolio mix</b><span>Monthly investment</span></div><div class="mix-donut" id="mix-donut" style="background:'+donut(a)+'"><div><b>'+total+'%</b><small>ALLOCATED</small></div></div><div class="mix-legend" id="mix-legend">'+ASSETS.map(function(as,i){return '<div><i class="mix-color c'+i+'"></i><span>'+as.short+'</span><b>'+a[i]+'%</b></div>';}).join('')+'</div><div class="risk-summary"><span>Investor risk profile</span><b>'+p.risk+'</b></div></section></div></div>';
 function refresh(){var vals=Array.prototype.map.call(el.querySelectorAll('[data-alloc]'),function(inp){return Number(inp.value);}),sum=vals.reduce(function(x,y){return x+y;},0);vals.forEach(function(v,i){$('#alloc-val-'+i,el).textContent=v+'%';var meta=el.querySelectorAll('.slider-meta')[i];meta.lastElementChild.textContent=money(p.monthly*v/100)+' / month';});$('#alloc-total',el).textContent=sum+'%';$('#alloc-status',el).textContent=sum===100?'Balanced portfolio ✓':(sum<100?'Add '+(100-sum)+'% to complete the portfolio.':'Reduce by '+(sum-100)+'% to reach 100%.');$('#alloc-status',el).className=sum===100?'good':'needs-fix';$('#mix-donut',el).style.background=donut(vals);$('#mix-donut b',el).textContent=sum+'%';$('#mix-legend',el).innerHTML=ASSETS.map(function(as,i){return '<div><i class="mix-color c'+i+'"></i><span>'+as.short+'</span><b>'+vals[i]+'%</b></div>';}).join('');K.S().x.allocation=vals;K.save();setFoot('Next',sum===100,sum===100?'Your allocation totals 100%.':'Begin at zero and build an allocation that totals exactly 100%.',function(){K.next();});}
 el.querySelectorAll('[data-alloc]').forEach(function(inp){inp.addEventListener('input',refresh);});
 setFoot('Next',total===100,total===100?'Your allocation totals 100%.':'Begin at zero and build an allocation that totals exactly 100%.',function(){K.next();});
}});
function donut(a){var c=['#3D9B75','#5A8FC7','#E7B24F','#8C83C8','#D47C91'],start=0,parts=[];a.forEach(function(v,i){var end=start+v*3.6;parts.push(c[i]+' '+start+'deg '+end+'deg');start=end;});if(start<360)parts.push('#E7EAF0 '+start+'deg 360deg');return 'conic-gradient('+parts.join(',')+')';}
scenes.push({id:'rationale',step:1,name:'Explain the portfolio',render:function(el){
 var p=investor(),a=allocation(),sum=a.reduce(function(x,y){return x+y;},0);if(!p){setFoot('Next',false,'Select an investor first.',function(){});return;}
 var rationale=[
 'Fixed Deposits receive '+a[0]+'% to provide stability and support planned savings.',
 'Gold receives '+a[1]+'% as a long-term hedge and store of value; its price can still change.',
 'Stocks receive '+a[2]+'% to provide exposure to long-term growth, with higher market risk.',
 'Bonds receive '+a[3]+'% to support comparatively safer medium-term returns, subject to issuer and interest-rate risks.',
 'NIFTY Index receives '+a[4]+'% to provide medium- to long-term exposure to the index; market values can fluctuate.'
 ];
 el.innerHTML='<div class="rationale-page">'+panelTitle('PAGE 5 · EXPLAIN YOUR THINKING','Why this portfolio?','A good portfolio connects the investor’s goal, time horizon, comfort with risk and need for access to money.')+'<div class="rationale-layout"><section class="rationale-profile paper"><div class="profile-topline"><span class="avatar '+p.id+'">'+p.symbol+'</span><div><b>'+p.name+'</b><small>'+p.goal+'</small></div></div><div class="rationale-metrics"><span><small>Risk comfort</small><b>'+p.risk+'</b></span><span><small>Time horizon</small><b>'+p.horizon+'</b></span><span><small>Monthly investment</small><b>'+money(p.monthly)+'</b></span></div><h3>Portfolio rationale</h3><ul>'+rationale.map(function(t){return '<li>'+t+'</li>';}).join('')+'</ul></section><section class="rationale-visual paper"><h3>How the money is divided</h3><div class="rationale-bars">'+ASSETS.map(function(as,i){return '<div class="rbar"><div><b>'+as.short+'</b><strong>'+a[i]+'%</strong></div><span><i class="c'+i+'" style="width:'+a[i]+'%"></i></span></div>';}).join('')+'</div><div class="risk-note"><b>Remember</b><p>'+p.name+'’s portfolio is a learning example. Investments carry different risks; actual choices should also consider expenses, existing savings, debt, taxes and personal circumstances.</p></div></section></div><p class="education-disclaimer">This is a classroom simulation, not personal investment advice. I am not a financial advisor. Returns are not guaranteed.</p></div>';
 setFoot('View portfolio report',sum===100,sum===100?'Your portfolio is ready to review.':'Return to the portfolio builder and make the total 100%.',function(){K.next();});
}});
scenes.push({id:'report',step:1,name:'Portfolio report',render:function(el){
 var p=investor(),a=allocation();if(!p){setFoot('Next',false,'Select an investor first.',function(){});return;}
 if(!K.done('portfolio'))K.attempt('portfolio',true,{investor:p.id,allocation:a});
 el.innerHTML='<div class="report-page">'+panelTitle('PAGE 6 · YOUR FINAL PLAN','Portfolio report','Your investment plan is ready. Review the summary and export a PDF copy.')+'<div class="report-sheet paper"><div class="report-head"><div><span>INVESTMENT PLAN</span><h2>'+p.name+'’s portfolio</h2><p>'+p.goal+'</p></div><div class="report-stamp">100%<small>ALLOCATED</small></div></div><div class="report-facts"><span><small>Monthly income</small><b>'+money(p.income)+'</b></span><span><small>Monthly investment</small><b>'+money(p.monthly)+'</b></span><span><small>Risk profile</small><b>'+p.risk+'</b></span><span><small>Goal horizon</small><b>'+p.horizon+'</b></span></div><table class="report-table"><thead><tr><th>Investment category</th><th>Share</th><th>Monthly amount</th></tr></thead><tbody>'+ASSETS.map(function(as,i){return '<tr><td>'+as.name+'</td><td>'+a[i]+'%</td><td>'+money(p.monthly*a[i]/100)+'</td></tr>';}).join('')+'</tbody><tfoot><tr><th>Total</th><th>'+a.reduce(function(x,y){return x+y;},0)+'%</th><th>'+money(p.monthly)+'</th></tr></tfoot></table><div class="report-footnote"><b>Why this mix?</b> It balances '+p.risk.toLowerCase()+' risk comfort with '+p.goal.toLowerCase()+'. The allocation is an educational example and is not a guaranteed return or recommendation.</div></div><div class="pdf-callout"><span class="pdf-icon">PDF</span><div><b>Take your plan with you</b><small>Download a one-page portfolio report to review or print.</small></div></div></div>';
 setFoot('Download PDF & continue',true,'Your report is ready.',function(){downloadReport(p,a);K.next();});
}});
function downloadReport(p,a){
 var pdf=window.MiniPDF(842,595),ink='#24405F',muted='#556E8C',green='#2E8B65',pale='#F3FAF2';
 pdf.page();pdf.rect(0,0,842,595,'#FFF8E5');pdf.rect(24,24,794,547,'#FFFFFF','#BFE3F7',2);
 pdf.rect(42,42,758,92,pale,null);pdf.text(62,70,'INVESTMENT PORTFOLIO PLANNER',12,'bold',green);pdf.text(62,105,p.name+"'s portfolio",28,'serifb',ink);
 pdf.text(780,72,'PORTFOLIO REPORT',10,'bold',muted,'r');pdf.text(780,100,'100% ALLOCATED',12,'bold',green,'r');
 pdf.text(62,166,'INVESTOR SNAPSHOT',12,'bold',green);
 pdf.text(62,194,'Monthly income: '+money(p.income),12,'bold',ink);pdf.text(300,194,'Monthly investment: '+money(p.monthly),12,'bold',ink);
 pdf.text(560,194,'Risk: '+p.risk,12,'bold',ink);pdf.para(62,224,'Goal: '+p.goal,12,700,17,'sans',muted);
 pdf.text(62,270,'PORTFOLIO ALLOCATION',13,'bold',green);
 pdf.rect(62,290,718,28,'#E9EEF2',null);
 var colors=['#3D9B75','#5A8FC7','#E7B24F','#8C83C8','#D47C91'],x=62;
 a.forEach(function(v,i){var w=718*v/100;if(w>0)pdf.rect(x,290,w,28,colors[i],null);x+=w;});
 var y=350;
 ASSETS.forEach(function(as,i){pdf.circle(72,y-4,5,colors[i]);pdf.text(88,y,as.name,12,'bold',ink);pdf.text(520,y,a[i]+'%',12,'bold',ink);pdf.text(620,y,money(p.monthly*a[i]/100),12,'bold',ink);y+=34;});
 pdf.line(62,492,780,492,'#D6E3E8',1);
 pdf.para(62,520,'Rationale: The mix reflects the investor’s stated goal, time horizon and risk comfort. It is an educational illustration only; investment values can fall and returns are not guaranteed.',10,710,14,'sans',muted);
 pdf.text(62,552,'Classroom simulation · Not personal investment advice',9,'bold',green);
 var blob=pdf.blob(),url=URL.createObjectURL(blob),aEl=document.createElement('a');aEl.href=url;aEl.download=p.name+'_Investment_Portfolio_Report.pdf';document.body.appendChild(aEl);aEl.click();aEl.remove();setTimeout(function(){URL.revokeObjectURL(url);},1500);
}
// Automatic narration: attempt audible playback 500 ms after page render.
// Browsers can block audible autoplay until the learner interacts with the page.
var narrationFiles={intro:'assets/audio/page-01-introduction.mp3',options:'assets/audio/page-02-investment-options.mp3',investor:'assets/audio/page-03-select-investor.mp3',builder:'assets/audio/page-04-build-portfolio.mp3'};
var activeNarration=null,narrationTimer=null,narrationPlayed={},narrationScene=null;
scenes.forEach(function(scene){
 var audioSrc=narrationFiles[scene.id]; if(!audioSrc)return;
 var originalRender=scene.render;
 scene.render=function(el){
  var keepSceneNarration=narrationScene===scene.id&&activeNarration&&!activeNarration.ended&&(!!narrationTimer||!activeNarration.paused);
  originalRender(el);
  if(keepSceneNarration)return;
  if(narrationTimer)clearTimeout(narrationTimer);
  if(activeNarration){activeNarration.pause();activeNarration.currentTime=0;}
  if(scene.id==='intro'&&!introStarted)return;
  if(narrationPlayed[scene.id])return;
  var audio=new Audio(new URL(audioSrc,document.baseURI).href);
  audio.preload='auto'; audio.setAttribute('playsinline',''); activeNarration=audio;narrationScene=scene.id;
  if(scene.id==='intro')audio.addEventListener('ended',function(){if(activeNarration===audio&&introStarted){introNarrationFinished=true;setFoot('Start planning',true,'Your mission has six pages. Let’s begin.',function(){K.next();});}});
  narrationTimer=setTimeout(function(){
   if(activeNarration!==audio)return;
   narrationPlayed[scene.id]=true;
   var attempt=audio.play();
   if(attempt&&attempt.catch)attempt.catch(function(){
    var retry=function(){
     if(activeNarration===audio)audio.play().catch(function(){});
     document.removeEventListener('pointerdown',retry);
     document.removeEventListener('keydown',retry);
    };
    document.addEventListener('pointerdown',retry,{once:true});
    document.addEventListener('keydown',retry,{once:true});
   });
  },500);
 };
});
function data(S){return {investor:INVESTORS[S.x.investorId]||null,allocation:S.x.allocation||[]};}
function chain(S,D){var p=D.investor,a=D.allocation;return p?[{choice:'Investor selected',consequence:p.name+' · '+p.goal+'.'},{choice:'Risk and time horizon',consequence:p.risk+' risk comfort · '+p.horizon+'.'},{choice:'Portfolio created',consequence:ASSETS.map(function(as,i){return as.short+' '+a[i]+'%';}).join(', ')+'.'},{choice:'Portfolio review',consequence:'The allocation was explained against the investor’s stated needs.'}]:[];}
function pdfCert(pdf,x,y,w,h,t,S,D){pdf.rect(x,y,w,h,'#F2FAF2','#2E8B65',2);pdf.text(x+20,y+45,'Investment Portfolio Planner',20,'bold',t.ink);if(D.investor)pdf.text(x+20,y+90,D.investor.name+' · '+D.investor.goal,13,'sans',t.ink);}
function certPage(S,D,fin,K){return function(){return '<div class="paper"><h2>Portfolio planning complete</h2><p>Your PDF report is ready. You can use Back to review your choices.</p></div>';};}
K.run({C:window.CONTENT,scenes:scenes,dataKey:function(S){return (S.x.investorId||'none')+'|'+(S.x.allocation||[]).join(',');},data:data,chain:chain,reviewHtml:function(S,D){return '<div class="paper completion-review"><h1>Review your portfolio plan</h1><p>Investor: '+(D.investor?D.investor.name:'Not selected')+'</p><p>Your report has been created. Review the choices before submitting.</p></div>';},certPages:[certPage()],pdf:function(pdf,S,D,info){pdf.page();pdf.text(80,100,'Investment Portfolio Planner',24,'bold','#24405F');pdf.para(80,150,'Your portfolio report is available from Page 6.',14,650,20,'sans','#556E8C');},reportHtml:function(S,D){return '<h1>Investment Portfolio Planner</h1><p>Portfolio report generated for '+(D.investor?D.investor.name:'learner')+'.</p>';},guideSvg:function(){return '<svg viewBox="0 0 120 150"><circle cx="60" cy="75" r="40" fill="#7BD88F"/><path d="M60 105V65M60 78Q25 40 25 72Q42 95 60 78M60 88Q94 42 98 74Q78 100 60 88" fill="#3BAA6A" stroke="#1F5A3A" stroke-width="4"/></svg>';}});
})();
