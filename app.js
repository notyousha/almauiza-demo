(()=>{var Zr=(o=Date.now())=>new Date(o+108e5).toISOString().slice(0,10),lr=["fajr","dhuhr","asr","maghrib","isha"],Qr={mk:[21.4225,39.8262],md:[24.4672,39.6111]},ea={mk:[.3,1,-.15,1,0],md:[.3,.9,-.15,.95,-.05]},Pt=o=>o*Math.PI/180,bo=o=>o*180/Math.PI,oo=(o,a)=>o-a*Math.floor(o/a);function Do(o){let a=o-2451545,n=oo(357.529+.98560028*a,360),t=oo(280.459+.98564736*a,360),d=oo(t+1.915*Math.sin(Pt(n))+.02*Math.sin(Pt(2*n)),360),f=23.439-36e-8*a,h=bo(Math.atan2(Math.cos(Pt(f))*Math.sin(Pt(d)),Math.cos(Pt(d))))/15;return[bo(Math.asin(Math.sin(Pt(f))*Math.sin(Pt(d)))),t/15-oo(h,24)]}function ta(o){let a=new Intl.DateTimeFormat("en-u-ca-islamic-umalqura-nu-latn",{day:"numeric",month:"numeric",year:"numeric",timeZone:"UTC"}).formatToParts(new Date(`${o}T12:00:00Z`)),n=t=>Number(a.find(d=>d.type===t)?.value);return[n("year"),n("month"),n("day")]}var ir=new Map;function ur(o,a){let n=a+o,t=ir.get(n);if(t)return t;let[d,f]=Qr[a],[h,g]=o.split("-").map(Number),y=Number(o.slice(8));g<=2&&(h-=1,g+=12);let S=Math.floor(h/100),m=Math.floor(365.25*(h+4716))+Math.floor(30.6001*(g+1))+y+(2-S+Math.floor(S/4))-1524.5-f/360,p=x=>oo(12-Do(m+x)[1],24),v=(x,E,V)=>{let P=Do(m+E)[0],J=(-Math.sin(Pt(x))-Math.sin(Pt(P))*Math.sin(Pt(d)))/(Math.cos(Pt(P))*Math.cos(Pt(d))),j=bo(Math.acos(Math.max(-1,Math.min(1,J))))/15;return p(E)+(V?-j:j)},T=x=>v(-bo(Math.atan(1/(1+Math.tan(Pt(Math.abs(d-Do(m+x)[0])))))),x,!1),F={fajr:5,sunrise:6,dhuhr:12,asr:13,sunset:18};for(let x=0;x<2;x++)F={fajr:v(18.5,F.fajr/24,!0),sunrise:v(.833,F.sunrise/24,!0),dhuhr:p(F.dhuhr/24),asr:T(F.asr/24),sunset:v(.833,F.sunset/24,!1)};let _=x=>(x+3-f/15)*60,Q=ea[a],ee=ta(o)[1]===9?120:90,N={fajr:Math.ceil(_(F.fajr)+Q[0]),sunrise:Math.floor(_(F.sunrise)),dhuhr:Math.ceil(_(F.dhuhr)+Q[1]),asr:Math.ceil(_(F.asr)+Q[2]),maghrib:Math.ceil(_(F.sunset)+Q[3]),isha:Math.ceil(_(F.sunset)+ee+Q[4])};return ir.set(n,N),N}function cr(o=Date.now()){let a=new Date(o+108e5);return{date:Zr(o),minute:a.getUTCHours()*60+a.getUTCMinutes()+a.getUTCSeconds()/60}}var fe=(o,a,n)=>o+(a-o)*n;var{PI:Fe,sin:ve,cos:Be,tan:xr,asin:dr,atan2:rn,hypot:Dt,min:Oe,max:at,abs:yo,round:zt,floor:wo,ceil:hr}=Math,it=Fe*2,an=Fe/180,Ft=o=>(o=Oe(1,at(0,o)),o*o*o*(o*(o*6-15)+10)),jt=(o,a,n)=>(n=Oe(1,at(0,(n-o)/(a-o))),n*n*(3-2*n)),Gn=o=>(o=Oe(1,at(0,o)),1+2.2*(o-1)**3+1.2*(o-1)**2),ne=(o,a,n)=>[fe(o[0],a[0],n),fe(o[1],a[1],n),fe(o[2],a[2],n)],q=(o,a=1)=>`rgba(${o.map(n=>zt(Oe(255,at(0,n)))).join()},${a})`;function Wo(o,a,n){let t=o/864e5-10957.5,d=(357.529+.98560028*t)*an,f=(280.459+.98564736*t+1.915*ve(d)+.02*ve(2*d))*an,h=23.439*an,g=dr(ve(h)*ve(f)),y=((18.697374558+24.06570982441908*t)*15+n)*an-rn(Be(h)*ve(f),Be(f)),S=a*an;return{el:dr(ve(S)*ve(g)+Be(S)*Be(g)*Be(y))/an,az:(rn(-ve(y),xr(g)*Be(S)-ve(S)*Be(y))/an+360)%360}}function yr(o){let{date:a,minute:n}=cr(o),t=ur(a,"mk");return at(...lr.map(d=>jt(-6,9,n-t[d])*(1-jt(24,31,n-t[d]))))}var na={top:[[13,15,24],[31,35,64],[24,36,58]],ground:[[13,15,21],[62,45,70],[21,25,33]],ink:[[232,222,200],[244,220,206],[238,230,212]],gold:[[226,178,96],[242,178,116],[230,186,104]],cloth:[[52,56,70],[176,146,176],[212,207,196]],lit:[[86,82,84],[255,204,164],[250,246,236]],dim:[[26,29,40],[92,70,116],[126,125,130]],blue:[[54,78,138],[62,52,120],[66,94,152]],shade:[[4,5,9],[24,14,40],[2,3,6]],marble:[[150,143,130],[206,176,172],[204,196,182]],low:[[44,46,62],[122,94,132],[118,117,124]],rib:[[150,128,92],[240,190,140],[150,118,68]],white:[[64,66,80],[214,184,190],[198,195,190]],sand:[[92,74,62],[214,150,120],[186,156,124]],stone:[[72,70,78],[206,170,176],[204,199,189]],brick:[[112,72,58],[196,116,98],[156,90,68]],pave:[[58,62,80],[96,82,112],[70,76,92]],cream:[[104,96,90],[232,186,164],[226,216,198]],shady:[[50,46,58],[122,82,116],[118,106,98]],band:[[84,66,60],[176,112,96],[176,140,108]],leaf:[[22,78,58],[40,100,78],[32,114,82]],leafDim:[[8,34,28],[30,52,62],[10,52,40]],dome:[[34,104,76],[62,128,92],[52,146,104]],domeDim:[[6,28,22],[16,44,44],[8,44,32]]},oa={top:[[216,221,238],[232,212,226],[243,239,231]],ground:[[233,235,243],[247,232,226],[243,239,231]],ink:[[52,54,74],[84,54,62],[44,39,34]],gold:[[178,132,54],[192,124,62],[190,142,58]],cloth:[[222,226,239],[250,231,224],[252,249,242]],lit:[[238,238,242],[255,219,190],[255,255,252]],dim:[[182,188,211],[206,176,192],[206,201,192]],blue:[[72,92,150],[92,78,150],[70,100,158]],shade:[[60,62,90],[96,52,70],[70,46,34]],marble:[[196,196,202],[222,196,186],[214,205,190]],low:[[170,175,196],[198,160,170],[198,193,184]],rib:[[160,134,92],[186,134,98],[182,152,98]],white:[[244,245,250],[255,243,237],[255,254,250]],sand:[[222,206,194],[242,200,172],[232,200,164]],stone:[[230,229,233],[250,230,220],[247,242,232]],brick:[[178,120,104],[204,124,98],[186,104,78]],pave:[[138,144,168],[168,144,156],[150,156,162]],cream:[[238,231,222],[252,230,210],[250,241,222]],shady:[[156,148,160],[184,146,148],[176,160,146]],band:[[196,166,142],[210,152,122],[206,168,132]],leaf:[[40,114,86],[46,118,86],[34,124,88]],leafDim:[[14,62,52],[26,64,58],[10,62,46]],dome:[[52,138,102],[64,146,104],[58,158,112]],domeDim:[[12,52,44],[18,54,48],[8,50,36]]};function ra(o,a){let n=(1-jt(4.5,9,o))*jt(-15,-6,o),t=jt(4.5,9,o),d=a?oa:na;return{c:Object.fromEntries(Object.keys(d).map(h=>[h,ne(ne(d[h][0],d[h][1],n),d[h][2],t)])),dusk:n,day:t}}var Vt=37,fr=.24,Go=1.5,[Ke,Sn,Nn,Je]=[-190,-72,70,58],Ot=-290,No=[-121,-226],Tn={x:-93,y:21,r:19},mr=[[-102,122],[-18,122],[66,122],[-186,122]],pr=[[Nn+5,Je+5,!1],[Ke-5,Je+5,!0]],aa=[[-27,0],[-18,-9],[-9,-18],[0,-9],[9,0],[18,9],[27,18],[-18,9],[-9,18],[0,9],[18,-9],[27,-18]],Io=[224,138,90],gr=[255,255,255],xo=[255,208,132];function Oo(o){let a=[...o].sort((t,d)=>t[0]-d[0]||t[1]-d[1]),n=t=>{let d=[];for(let f of t){for(;d.length>1;){let[h,g]=[d[d.length-2],d[d.length-1]];if((g[0]-h[0])*(f[1]-h[1])-(g[1]-h[1])*(f[0]-h[0])>0)break;d.pop()}d.push(f)}return d.pop(),d};return[...n(a),...n([...a].reverse())]}var ao=(o,a)=>{let n=(o%2?Vt*1.27:Vt)*a;return[Be(o*Fe/4)*n,ve(o*Fe/4)*n]},zo=(o,a,n,t)=>{let[d,f]=[ao(a,n),ao(a+1,n)];o.quadraticCurveTo((d[0]+f[0])/2*t,(d[1]+f[1])/2*t,f[0],f[1])};function br(o,a,n,t){let d=.97-.3*(1-a);for(let h=0;h<8;h++){let g=Be((h+.5)*Fe/4-n.from)*n.side;o.fillStyle=o.strokeStyle=q(ne(n.c.cloth,g>0?n.c.lit:n.c.dim,yo(g))),o.lineWidth=.6,o.beginPath(),o.moveTo(0,0),o.lineTo(...ao(h,a)),zo(o,h,a,d),o.closePath(),o.fill(),o.stroke()}if(t<=0)return;o.globalAlpha*=t;let f=(h,g,y,S)=>{let m=h*a;o.beginPath();for(let p=0;p<8;p++){let v=Be((p+S)*Fe/4),T=ve((p+S)*Fe/4);o.moveTo(v*(m-y),T*(m-y)),o.lineTo(v*m-T*g,T*m+v*g),o.lineTo(v*(m+y),T*(m+y)),o.lineTo(v*m+T*g,T*m-v*g),o.closePath()}o.fill()};o.fillStyle=q(n.c.blue),f(16.5,2.5,4.6,0),f(12,1.7,3.2,.5),o.fillStyle=q(n.c.gold),f(24,1.05,2.1,.5),o.strokeStyle=q(n.c.gold,.8),o.lineWidth=.8,o.beginPath(),o.moveTo(...ao(0,a*.9));for(let h=0;h<8;h++)zo(o,h,a*.9,.97);o.stroke()}var sa=o=>Oe(1.1,o/402),ro=(o,a)=>(1-o**fe(2,2.15,a))**fe(.5,.62,a),wr=(o,a,n,t)=>{let[d,f]=[at(0,o-.01),Oe(.999,o+.01)],h=(ro(f,t)-ro(d,t))*a,g=(f-d)*n*9.7,y=Dt(h,g);return[g/y,-h/y]};function vr(o){let a=k=>k.getContext("2d",{willReadFrequently:!/Apple/.test(navigator.vendor)}),n=a(o),t=n,d=[],f=[],h=[],g=(k,X,Y)=>d.push({x:k,y:X,court:Y,d:Dt(k,X)/88-1.3,n:yo(k*7+X*13)%10/10,open:fr,speed:0,on:0,voice:0,size:0,full:1}),y=(k,X)=>({x:k,y:X,full:1,open:1,still:!0});for(let k of No)for(let X of[-144,-60,24])g(X,k,!0);for(let k of[-238,118,202]){for(let X of[-57,27,111])g(k,X,!1);for(let X of[-141,-226])f.push(y(k,X))}for(let k of[-144,-60,24])h.push(y(k,126));let S=[];for(let k=0;k<7;k++)for(let X=0;X<14;X++){let[Y,K,Te]=[-180+X*18.4,-61+k*18.2,(X+k)%2===0],te=Dt(Y,K);te<=(Te?64:60)||Dt(Y-Tn.x,K-Tn.y)<=(Te?30:27)||K>30&&(Y>52||Y<-170)||S.push({x:Y,y:K,r:Te?7.9:4.9,big:Te,d:te})}let m=[];for(let k of d){let X=(Y,K,Te,te)=>m.push({x:k.x+Y,y:k.y+K,a:Te,l:te,u:k});for(let Y=0;Y<8;Y++){let K=Y*Fe/4,Te=Y%2?Vt*1.29:Vt-1;for(let te=0;te<5;te++){let re=7+(Te-9)*(te+.5)/5;X(Be(K)*re,ve(K)*re,K,(Te-9)/5+.6)}}for(let Y=0;Y<4;Y++)for(let K=0;K<6;K++){let Te=-Vt+7+(2*Vt-14)*(K+.5)/6,[te,re]=[Be(Y*Fe/2),ve(Y*Fe/2)];X(te*Vt-re*Te,re*Vt+te*Te,Y*Fe/2+Fe/2,(2*Vt-14)/6+.6)}}for(let k of f)for(let X=0;X<16;X++){let Y=X*Fe/8;for(let Te of[11,17,23])m.push({x:k.x+Be(Y)*Te,y:k.y+ve(Y)*Te,a:Y,l:4.6,u:k,z:1.2*Math.sqrt(1-(Te/30)**2)});let K=Y+Fe/16;m.push({x:k.x+Be(K)*29,y:k.y+ve(K)*29,a:K+Fe/2,l:9.5,u:k})}for(let k of h){let X=(Y,K,Te,te,re)=>{let Qe=Dt(Te-Y,te-K)/re;for(let se=0;se<re;se++)m.push({x:k.x+fe(Y,Te,(se+.5)/re),y:k.y+fe(K,te,(se+.5)/re),a:rn(te-K,Te-Y),l:Qe*.78,u:k})};X(-36,-31,36,-31,8),X(36,-31,36,31,8),X(36,31,-36,31,8),X(-36,31,-36,-31,8);for(let Y of[18,-18])X(-27,0,-9,-Y,4),X(-9,-Y,9,0,4),X(-9,Y,9,0,4),X(9,0,27,Y,4)}let p=[];for(let k=0;p.length<m.length;k++){let X=86+k*14.5,Y=zt(it*X/10.6);for(let K=0;K<Y&&p.length<m.length;K++)p.push({r:X,a:(K+k%2/2)/Y*it,i:k})}let v=(k,X,Y)=>{let K=[...k].sort((Te,te)=>X(Te)-X(te));return Array.from({length:12},(Te,te)=>K.slice(wo(K.length*te/12),wo(K.length*(te+1)/12)).sort((re,Qe)=>Y(re)-Y(Qe))).flat()},T=k=>(rn(k.y,k.x)+it)%it,F=p[p.length-1],_=F.i+1,Q=F.r,ee=v(p,k=>k.r,k=>k.a),N=v(m,k=>Dt(k.x,k.y),T),x=new Float64Array(_),E=null,V=k=>{let X=(te,re)=>Dt(te[re]-te[re-2],te[re+1]-te[re-1]),Y=k.map(te=>{let re=0;for(let Qe=2;Qe<te.length;Qe+=2)re+=X(te,Qe);return re}),K=Y.reduce((te,re)=>te+re,0),Te=[];return k.forEach((te,re)=>{let Qe=re===k.length-1?ee.length-Te.length:zt(ee.length*Y[re]/K),[se,ke]=[2,0];for(let xt=0;xt<Qe;xt++){let yt=(xt+.5)/Qe*Y[re];for(;ke+X(te,se)<yt&&se<te.length-2;)ke+=X(te,se),se+=2;let Gt=(yt-ke)/(X(te,se)||1),[Ie,Ye]=[fe(te[se-2],te[se],Gt)/10,fe(te[se-1],te[se+1],Gt)/10];Te.push({x:Ie,y:Ye,a:rn(te[se+1]-te[se-1],te[se]-te[se-2]),u:(Ye/100+.73)/1.46})}}),v(Te,te=>Dt(te.x,te.y),T)},P=k=>{t.beginPath(),k.forEach((X,Y)=>Y?t.lineTo(...X):t.moveTo(...X)),t.closePath()},J=(k,X,Y)=>{t.beginPath(),t.arc(k,X,at(0,Y),0,it)},j=(k,X,Y,K)=>{t.beginPath(),t.moveTo(k,X),t.lineTo(Y,K),t.stroke()},pe=()=>document.createElement("canvas"),xe=pe(),be=pe();be.width=be.height=128;{let k=a(be),X=k.createRadialGradient(64,64,0,64,64,64);X.addColorStop(0,"rgba(255,214,140,1)"),X.addColorStop(.25,"rgba(255,196,110,.38)"),X.addColorStop(1,"rgba(255,180,90,0)"),k.fillStyle=X,k.fillRect(0,0,128,128)}let de=[pe(),pe()],Se=[pe(),pe(),pe(),pe()].map(k=>({c:k,key:""})),Le="",ie="",le=null,Ae=[0,0],Pe=-9,ge=!1,Me="",$e={top:"",ground:""},mt=0,pt=()=>{Le=ie=Me="";for(let k of Se)k.key=""};return o.addEventListener("contextrestored",pt),k=>{let{t:X,still:Y,light:K,pray:Te,hear:te,intro:re}=k,Qe=performance.now();Qe-mt>1500&&pt(),mt=Qe;let se=k.p>.9995?1:k.p,[ke,xt]=[zt(k.w*k.dpr),zt(k.h*k.dpr)],yt=le===null?0:Oe(.05,at(0,X-le));le=X;let Gt=fe(1,.8,Ft((se-.08)/.84)),Ie=(k.mid?.k??sa(k.w))*Gt,{x:Ye,y:Et}=k.mid??{x:k.w/2,y:246*Ie/Gt},B=k.dpr*Ie,Jt=B/Gt*.8,Wt=k.open&&se>.6;ge!==Wt&&(ge=Wt,Pe=X);let Zt=[(k.touch.x-Ye)/Ie,(k.touch.y-Et)/Ie],ot=se>=1;for(let e of d){let r=!Y&&X-Pe<(Wt?.35:.1)+e.d*.34+e.n*.25,s=k.touch.on*(1-jt(40,95,Dt(e.x-Zt[0],e.y-Zt[1]))),l=Wt!==r?1:at(fr,s);if(Y)e.open=l;else{let c=l>e.open?2.7:3.2;e.speed+=((l-e.open)*c*c-1.62*c*e.speed)*yt,e.open=at(.2,e.open+e.speed*yt),yo(e.speed)<.003&&yo(l-e.open)<.003?e.open=l:ot=!1}let u=Ft((se-.55-e.d*.045)/.31);e.on=u,e.voice=se>.5?te(.03+e.d*.11,wo(e.n*15)):0,e.full=e.open*(1+.055*e.voice),e.size=Gn(u)*u**.3*(.15+.85*u)*e.full}let un=Y?1:Oe(1,yt*7);Ae=[fe(Ae[0],k.tilt[0],un),fe(Ae[1],k.tilt[1],un)];let[Nt,Xt]=Ae.map(e=>zt(e*40)/40),Qt=[-1.6+Nt*8,-6.5+Xt*8],he=[-.16+Nt*1.5,-.52+Xt*1.5],{el:vt}=k.sun,kn=[K,zt(vt*2),zt(k.sun.az/3),B],C=[K,zt(vt*2),zt(k.sun.az/3),Jt,Nt,Xt,Ye,Et,ke,xt].join(),O=ot&&k.live<=.01&&!re?`${C},${d.map(e=>e.open)}`:"";if(O&&O===Me)return $e;Me=O,(o.width!==ke||o.height!==xt)&&(o.width=ke,o.height=xt);let z=(e=B)=>t.setTransform(e,0,0,e,Ye*k.dpr,Et*k.dpr),oe=(e,r,s)=>{if(se<1&&s===void 0)return r();let l=Se[e];l.key!==C&&(l.key=C,l.c.width=ke,l.c.height=xt,t=a(l.c),z(Jt),r(),t=n),t.save();let u=B/Jt;t.setTransform(u,0,0,u,Ye*k.dpr*(1-u),Et*k.dpr*(1-u)),t.globalAlpha=s??1,t.drawImage(l.c,0,0),t.restore()};t.setTransform(1,0,0,1,0,0),t.globalAlpha=1,t.clearRect(0,0,ke,xt),z();let{c:w,dusk:et,day:De}=ra(vt,K),Ue=k.sun.az*an,Ge=jt(-8,2.5,vt),qe=1-Ge,we=[ve(Ue),-Be(Ue)],st=Oe(1/xr(at(vt,1)*an),2.5),He=e=>[-we[0]*e*st,-we[1]*e*st],$t=.23*jt(0,3.2,vt),dt=$t>.004,Ve=et*jt(-7,1,vt),Mt=at(qe,.8*et),Bt={c:w,side:fe(fe(.3,.8,Ve),.95,De),from:rn(we[1],we[0])},lt=q(w.shade,$t*(1+.9*et)*(K?1:2.2)),Rt=q(w.gold),Ee=Ft((se-.18)/.56),On=1-Ft((se-.02)/.3),en=re?Ft(re.e):1,cn=re&&en<1?at(.001,Gn((re.e-.2)/.7)):1,Kn=(e,r,s,l)=>{t.globalAlpha=l,K||(t.globalCompositeOperation="lighter"),t.drawImage(be,e-s,r-s,2*s,2*s),t.globalCompositeOperation="source-over",t.globalAlpha=1};if(Ve>.01){let[e,r]=[we[0]*235,we[1]*235],s=t.createRadialGradient(e,r,0,e,r,330);s.addColorStop(0,q(Io,(K?.5:.78)*Ve)),s.addColorStop(.45,q(Io,(K?.17:.26)*Ve)),s.addColorStop(1,q(Io,0)),t.fillStyle=s,t.fillRect(-Ye/Ie,-Et/Ie,k.w/Ie,k.h/Ie)}if(qe>.02){let e=t.createRadialGradient(0,0,30,0,0,215);e.addColorStop(0,K?`rgba(255,208,136,${.5*qe*(1-.55*Ee)})`:`rgba(255,232,196,${.24*qe*(1-.55*Ee)})`),e.addColorStop(1,K?"rgba(255,208,136,0)":"rgba(255,226,180,0)"),t.fillStyle=e,t.fillRect(-215,-260,430,480)}let Yt=(e,r,s,l,u,c,i,M,R=0)=>{for(let A=0;A<=M;A++){let W=A/M*.995,D=s*ro(W,R),[b,I]=wr(W,s,l,R),[$,G]=[e+he[0]*l*W,r+he[1]*l*W],ye=U=>q(ne(c,u,Oe(1,at(0,.1+.95*(U*b*.78+I*fe(.45,.7,Ge)))))),Ce=t.createLinearGradient($-we[0]*D,G-we[1]*D,$+we[0]*D,G+we[1]*D);Ce.addColorStop(0,ye(-1)),Ce.addColorStop(.5,ye(0)),Ce.addColorStop(1,ye(1)),t.fillStyle=Ce,J($,G,D),t.fill()}i&&zn(e,r,s,l,i,R)},zn=(e,r,s,l,u,c)=>{let i=Array.from({length:13},(M,R)=>R/12*.97).map(M=>[s*ro(M,c),e+he[0]*l*M,r+he[1]*l*M]);t.beginPath();for(let M=0;M<u;M++){let[R,A]=[Be((M+.5)*it/u),ve((M+.5)*it/u)];i.forEach(([W,D,b],I)=>I?t.lineTo(D+R*W,b+A*W):t.moveTo(D+R*W,b+A*W))}t.stroke()},Wn=(e,r,s)=>{let[l,u]=[e+he[0]*1.6*s,r+he[1]*1.6*s];t.strokeStyle=Rt,t.lineCap="round",t.lineWidth=1.3*s,J(e,r,3.1*s),t.stroke(),t.lineWidth=2*s,j(e,r,l,u),t.fillStyle=q(ne(w.gold,[255,246,214],.35)),J(l,u,1.7*s),t.fill()};if(dt&&Ee<1){let e=He(40*cn),[r,s]=[Be(-.61)*cn,ve(-.61)*cn],l=[[-40,-45],[40,-45],[40,45],[-40,45]].map(([u,c])=>[r*u-s*c,s*u+r*c]);t.globalAlpha=1-Ee,t.fillStyle=lt,P(Oo([...l,...l.map(([u,c])=>[u+e[0],c+e[1]])])),t.fill(),t.globalAlpha=1}let tt=Ft((se-.44)/.34),ht=Nn-Ke,dn=ne(w.white,gr,K?.6:.15);if(tt>0&&oe(0,()=>{let e=ne(w.ground,w.pave,.13),r=t.createLinearGradient(0,Je+110,0,Je+230);r.addColorStop(0,q(e)),r.addColorStop(1,q(e,0)),t.fillStyle=r,t.fillRect(-300,Je+17.5,600,214.5);for(let[u,c]of[[-300,Ke-5],[Nn+5,300]])t.fillStyle=q(ne(w.sand,w.white,.55)),t.fillRect(u,Ot,c-u,Sn-26-Ot),t.fillStyle=q(w.sand),t.fillRect(u,Sn-26,c-u,4);for(let u of f){if(t.fillStyle=q(ne(w.white,w.low,.3)),t.fillRect(u.x-36,u.y-36,72,72),dt){let c=He(6);t.fillStyle=lt,J(u.x+c[0],u.y+c[1],30),t.fill()}Yt(u.x,u.y,30,1.2,ne(w.stone,gr,(K?.5:.2)*Ge),ne(w.stone,w.low,.9),0,8),t.fillStyle=q(w.blue,.75);for(let c=0;c<16;c++){let i=(c+.5)*Fe/8;J(u.x+Be(i)*18+he[0]*.96,u.y+ve(i)*18+he[1]*.96,1.5),t.fill()}Wn(u.x+he[0]*1.2,u.y+he[1]*1.2,.7)}for(let u of h){t.fillStyle=q(ne(w.ground,w.pave,.2)),t.fillRect(u.x-36,u.y-31,72,62),t.fillStyle=q(w.brick,.85);for(let[c,i]of aa)t.fillRect(u.x+c-1.9,u.y+i-1.9,3.8,3.8);t.strokeStyle=q(ne(w.ink,w.ground,.25),.8),t.lineWidth=1.3,t.strokeRect(u.x-13,u.y-4,8,8)}if(dt){let u=He(9);t.fillStyle=lt,P(Oo([[Ke,Ot],[Nn,Ot],[Nn,Je],[Ke,Je]].flatMap(c=>[c,[c[0]+u[0],c[1]+u[1]]]))),t.fill();for(let[c,i]of[[Nn+3,Je+4],[Ke-3,Je+4]]){let M=(R,A)=>[c-we[1]*R+He(A)[0],i+we[0]*R+He(A)[1]];for(let[R,A,W]of[[8.5,0,22],[5.5,22,42]])P([M(-R,A),M(R,A),M(R,W),M(-R,W)]),t.fill();P([M(-3.5,42),M(3.5,42),M(0,66)]),t.fill()}}t.fillStyle=q(w.sand),t.fillRect(Ke+6,Je+3,ht-12,13),t.fillStyle=q(ne(w.sand,w.stone,.5)),t.fillRect(Ke+6,Je+14.5,ht-12,3),t.strokeStyle=q(w.gold,.7),t.lineWidth=.7,t.strokeRect(Ke+6,Je+3,ht-12,14.5);let s=(ht-16)/17;t.strokeStyle=q(ne(w.sand,w.low,.55),.7),t.beginPath();for(let u=1;u<17;u++)t.moveTo(Ke+8+s*u,Je+4),t.lineTo(Ke+8+s*u,Je+14);if(t.stroke(),Mt>.03)for(let u=0;u<17;u++){let c=Ke+8+s*(u+.5),i=t.createRadialGradient(c,Je+18,0,c,Je+18,13);i.addColorStop(0,q(xo,.55*Mt)),i.addColorStop(1,q(xo,0)),t.fillStyle=i,t.beginPath(),t.arc(c,Je+17.8,13,0,Fe),t.fill()}let l=(u,c)=>{t.fillStyle=q(c),t.fillRect(Ke-u,Ot-u,ht+2*u,Je-Ot+2*u)};l(3.5,ne(w.white,w.low,.18)),t.strokeStyle=q(w.gold,.8),t.lineWidth=.8,t.strokeRect(Ke-3.5,Ot-3.5,ht+7,Je-Ot+7),t.setLineDash([2.4,2.4]),t.strokeStyle=q(ne(w.white,w.low,.75)),t.lineWidth=1.6,t.strokeRect(Ke-1.2,Ot-1.2,ht+2.4,Je-Ot+2.4),t.setLineDash([]),l(-1.5,ne(w.white,w.low,.34)),t.fillStyle=q(ne(w.white,w.low,.1)),t.fillRect(Ke+1.5,Ot,ht-3,Sn-Ot),t.fillStyle=q(ne(w.white,w.low,.5)),t.fillRect(Ke+1.5,Sn-1,ht-3,1.6);for(let u of No)t.fillStyle=q(ne(ne(w.ground,w.low,.55),w.ink,.06)),t.fillRect(Ke+4,u-41,ht-8,82),t.strokeStyle=q(w.gold,.75),t.lineWidth=.9,t.strokeRect(Ke+4,u-41,ht-8,82);t.strokeStyle=q(w.white,.55),t.lineWidth=1;for(let u=Sn+2;u<Je;u+=18.2)j(Ke+2,u,Nn-2,u)},tt),dt&&se>.5)for(let e of[!0,!1]){if(t.save(),t.beginPath(),e)for(let s of No)t.rect(Ke+4.5,s-40.5,ht-9,81);else t.rect(-900,Sn-22,1800,900),t.rect(Ke-4,Sn-22,ht+8,Je+17.5-Sn+22);t.clip("evenodd");let r=He(8.5);t.fillStyle=lt;for(let s of d)if(!(s.court!==e||s.on<=.01)){t.save(),t.globalAlpha=s.on,t.translate(s.x+r[0],s.y+r[1]),t.beginPath(),t.moveTo(...ao(0,s.size));for(let l=0;l<8;l++)zo(t,l,s.size,.97-.3*(1-Oe(1,s.size)));t.fill(),t.restore()}t.restore()}if(tt>0){let e=[...kn,Nt,Xt].join();if(e!==ie){ie=e;let r=4*B;de.forEach((s,l)=>{s.width=s.height=hr(40*r),t=a(s),t.setTransform(r,0,0,r,s.width/2,s.height*.6),dt&&(t.strokeStyle=lt,t.lineCap="round",t.lineWidth=20,j(0,0,...He(2.1))),t.fillStyle=q(ne(w.white,w.low,.55)),J(0,0,11.4),t.fill(),t.strokeStyle=q(ne(w.low,w.shade,.25),.4),t.lineWidth=.42,Yt(0,0,10,1.05,dn,ne(w.low,w.shade,.12),l?0:24,14,.5),l||(t.fillStyle=Rt,J(he[0]*1.05,he[1]*1.05-.6,1.1),t.fill())}),t=n}S.forEach((r,s)=>{let l=Gn((se-.6-r.d*.0011)/.2);if(l<=0)return;let u=r.r*l*(1+.1*te(.04+r.d*.0022,s%16));t.drawImage(de[r.big?0:1],r.x-2*u,r.y-2.4*u,4*u,4*u)}),oe(1,()=>{let r=(l,u,c,i)=>{for(let M=0;M<16;M++){let R=(M+.5)*it/16,A=R+it/32;if(ve(A)<-.1)continue;let W=.5+.5*(Be(A)*we[0]+ve(A)*we[1]),D=(b,I)=>[l+Be(b)*c+he[0]*I,u+ve(b)*c+he[1]*I];t.fillStyle=t.strokeStyle=q(ne(ne(w.low,w.shade,.08),dn,.2+.8*W)),t.lineWidth=.4,P([D(R,0),D(R+it/16,0),D(R+it/16,i),D(R,i)]),t.fill(),t.stroke(),t.fillStyle=q(ne(ne(w.low,[50,40,46],.6),xo,.92*Mt)),P([D(A-.055,i*.2),D(A+.055,i*.2),D(A+.055,i*.6),D(A,i*.82),D(A-.055,i*.6)]),t.fill()}P(Array.from({length:16},(M,R)=>[l+Be((R+.5)*it/16)*c+he[0]*i,u+ve((R+.5)*it/16)*c+he[1]*i])),t.fillStyle=q(ne(w.white,w.low,.15)),t.fill(),t.strokeStyle=q(w.gold,.85),t.lineWidth=1,t.stroke()},s=Gn((se-.66)/.24);if(s>0){r(Tn.x,Tn.y,Tn.r*1.12*s,s);let[l,u]=[Tn.x+he[0]*s,Tn.y+he[1]*s];t.strokeStyle=q(ne(w.low,w.shade,.3),.5),t.lineWidth=.5,Yt(l,u,Tn.r*s,2.3*s,dn,ne(w.low,w.shade,.14),28,18,.7),Wn(l+he[0]*2.3*s,u+he[1]*2.3*s,.7*s)}t.globalAlpha=tt,r(0,0,50*tt,1.7*tt),t.globalAlpha=1})}let fo=Vt*2.7,Jn=kn.join();if(se>.5&&Jn!==Le){Le=Jn,xe.width=xe.height=hr(fo*B);let e=a(xe);e.setTransform(B,0,0,B,xe.width/2,xe.height/2),br(e,1,Bt,1)}for(let e of d){if(e.on<.01)continue;let r=Oe(1,e.on*2.5),[s,l]=[e.x+he[0]*Go*e.on,e.y+he[1]*Go*e.on];if(t.save(),t.globalAlpha=r,t.strokeStyle=q(ne(w.gold,w.dim,.5)),t.lineWidth=2,j(e.x,e.y,s,l),t.translate(s,l),e.on>.999&&e.open>.98){let u=fo*e.size;t.drawImage(xe,-u/2,-u/2,u,u)}else br(t,e.size,Bt,Ft((Oe(e.on,e.open)-.5)/.5));qe>.05&&Kn(0,0,24+6*e.voice,qe*e.on*(.62+.3*e.voice)),t.globalAlpha=1,t.fillStyle=Rt,J(0,0,2.7*e.on),t.fill(),t.restore()}let Lo=(1-.55*k.live)*(1-Te),Zn=[];for(let e=0;e<_;e++)x[e]+=yt*.935/Math.sqrt(86+e*14.5)*Lo,Zn.push(se<.5?te(e*.055,Oe(15,e*2+1)):0);let Xn=()=>Array.from({length:10},()=>new Path2D),[mo,po]=[Xn(),Xn()],hn=Array(_).fill(null),tn=re&&en<1?E??=V(re.lines):null,Un=e=>e-it*zt(e/it),fn=e=>e-Fe*zt(e/Fe);for(let e=0;e<ee.length;e++){let r=ee[e],s=N[e],l=Ft((se-.06-r.r/Q*.16)/.62),u=r.a-x[r.i],c=Zn[r.i],i=r.r+4.5*c*(1-l);if(l<=0&&!tn){let H=(5.2+2.2*Te+2.4*c)/2,[ae,me,ue,Z]=[Be(u)*i,ve(u)*i,-ve(u)*H,Be(u)*H],We=hn[r.i]??=new Path2D;We.moveTo(ae-ue,me-Z),We.lineTo(ae+ue,me+Z);continue}let M=fe(1,s.u.full,l),R=(s.z??(s.u.still?0:Go))*l,A=s.u.x+(s.x-s.u.x)*M+he[0]*R,W=s.u.y+(s.y-s.u.y)*M+he[1]*R,D=u+Un(rn(W,A)-u)*l,b=fe(i,Dt(A,W),l),[I,$]=[Be(D)*b,ve(D)*b],G=D+Fe/2+fn(s.a-(D+Fe/2))*l,ye=fe(5.2,s.l*M,l)*(1-.82*ve(Fe*Oe(1,l))),Ce=fe(1-.55*Oe(1,(r.r-86)/170),s.u.open<.6?.4:1,l);if(tn){let H=tn[e];if(1-H.u>re.trace*1.02)continue;let ae=Ft(re.e*1.4-.4*r.r/Q),me=rn(H.y,H.x),ue=me+Un(rn($,I)-me)*ae-.55*ve(Fe*ae),Z=fe(Dt(H.x,H.y),Dt(I,$),ae);I=fe(H.x,Be(ue)*Z,Oe(1,ae*6)),$=fe(H.y,ve(ue)*Z,Oe(1,ae*6)),G=H.a+fn(G-H.a)*ae,ye=fe(1.8,ye,ae),Ce=fe(.98,Ce,ae)}let U=(l>.5&&!tn?po:mo)[Oe(9,wo(Ce*10))];U.moveTo(I-Be(G)*ye/2,$-ve(G)*ye/2),U.lineTo(I+Be(G)*ye/2,$+ve(G)*ye/2)}t.lineCap="round";let Cn=Ft((se-.25)/.5);if(hn.forEach((e,r)=>{if(!e)return;let s=Zn[r];t.globalAlpha=Oe(1,(1-.55*Oe(1,r*14.5/170))*.74*(1+.45*s)),t.strokeStyle=q(ne(w.ink,w.gold,.85*s)),t.lineWidth=2.5+1.1*s,t.stroke(e)}),t.strokeStyle=q(ne(w.gold,ne(w.ink,w.rib,Cn),tn?Ft((re.e-.3)/.6):1)),t.lineWidth=tn?fe(fe(1.5,2.5,en),1.05,Cn*en):fe(2.5,1.05,Cn),se>.06||tn)for(let e of[mo,po])e.forEach((r,s)=>{t.globalAlpha=(s+.6)/10*fe(.74,.9,Cn),t.stroke(r)});t.globalAlpha=1,se>.7&&oe(2,()=>{let e=Gn((se-.7)/.24);for(let[s,l]of mr){let[u,c]=[s+he[0]*2.6*e,l+he[1]*2.6*e];if(t.lineCap="round",dt){let i=He(17*e);t.strokeStyle=lt,t.lineWidth=2.6,j(s,l,s+i[0],l+i[1])}t.strokeStyle=q(ne(w.cream,w.low,.62)),t.lineWidth=2.2,j(s,l,u,c),t.fillStyle=Rt,J(u,c,3.1),t.fill(),t.fillStyle=q(ne(w.gold,[255,246,214],.6)),J(u,c,1.3),t.fill()}let r=Gn((se-.72)/.24);if(r>0)for(let[s,l,u]of pr)Hn(s,l,r,u)});function Hn(e,r,s,l){let u=ne(w.cream,[255,250,236],(K?.5:.2)*Ge),{shady:c,band:i}=w,M=U=>[e+he[0]*U*s,r+he[1]*U*s],R=Dt(he[0],he[1]),[A,W]=[-he[0]/R,-he[1]/R],D=(U,H,ae,me,ue)=>{let Z=M(ae),We=(me+ue)*it/U;return[Z[0]+Be(We)*H,Z[1]+ve(We)*H]},b=(U,H,ae,me)=>Array.from({length:U},(ue,Z)=>D(U,H,ae,Z,me)),I=(U,H,ae,me,ue)=>{t.fillStyle=q(ue),P(b(U,H,ae,me)),t.fill()},$=(U,H,ae,me,ue,Z=u,We=c,kt=.3)=>{let rt=U<=8?.5:0;for(let At=0;At<U;At++){let ze=(At+.5+rt)*it/U;if(Be(ze)*A+ve(ze)*W<=-.02)continue;let yn=.5+.5*(Be(ze)*we[0]+ve(ze)*we[1]),vn=jt(.08,.92,yn)*fe(.55,1,at(Ge,.75))+.06*ve(ze);t.fillStyle=t.strokeStyle=q(ne(We,Z,Oe(1,at(0,vn)))),t.lineWidth=.35,P([D(U,H,me,At,rt),D(U,H,me,At+1,rt),D(U,ae,ue,At+1,rt),D(U,ae,ue,At,rt)]),t.fill(),t.stroke()}let[St,ut]=[M(me),M(ue)],Ct=t.createLinearGradient(ut[0],ut[1]+ae,St[0],St[1]+H);Ct.addColorStop(0,`rgba(30,18,26,${kt})`),Ct.addColorStop(Oe(.9,3.4/at(1,(ue-me)*R*s)),"rgba(30,18,26,0)"),Ct.addColorStop(1,Mt>.03?`rgba(255,196,110,${.42*Mt})`:"rgba(30,18,26,0)"),t.fillStyle=Ct,P(Oo([...b(U,H,me,rt),...b(U,ae,ue,rt)])),t.fill()},G=(U,H,ae)=>{let me=M(U);t.fillStyle="rgba(40,24,30,.25)",J(me[0]-we[0]*ae,me[1]-we[1]*ae,H),t.fill()},ye=(U,H,ae,me)=>{$(16,U,H,ae-.62,ae,ne(u,i,.35),ne(c,[60,40,40],.3),.45),$(16,H,H,ae,ae+.42,u,c,0),I(16,H,ae+.42,0,ne(u,c,.12)),G(ae+.42,me*1.18,1.5),t.strokeStyle=q(w.gold,.95),t.lineWidth=.75,J(...M(ae+.42),H),t.stroke(),t.strokeStyle=q(ne(w.gold,c,.45),.8),t.lineWidth=.4;for(let ue=0;ue<24;ue++)ve(ue*it/24)>-.1&&j(...D(24,H,ae,ue,0),...D(24,H,ae+.42,ue,0))},Ce=(U,H,ae,me)=>{let ue=M(H),Z=(We,kt)=>[ue[0]-We-A*kt,ue[1]+U-W*kt];for(let[We,kt]of[[1.35,ne(u,w.gold,.5)],[1,ne(ne(c,[40,28,34],.55),xo,.92*Mt)]]){let[rt,St]=[ae*We,me*We*R/8.8];t.fillStyle=q(kt),P([Z(-rt,-St),Z(-rt,St*.35),Z(-rt*.6,St*.85),Z(0,St*1.2),Z(rt*.6,St*.85),Z(rt,St*.35),Z(rt,-St)]),t.fill()}};$(4,14.6,14.2,-2.4,-1.8,ne(u,i,.4),c,0),$(4,13,12.4,-1.8,5.2),Ce(9,1.9,1.7,3.6),Ce(8.9,4,1.5,2.6),$(4,12.4,14.4,5.2,5.6,u,c,.4),$(4,14.4,14.4,5.6,6),I(4,14.4,6,.5,ne(u,c,.14)),G(6,9.4,2),t.strokeStyle=q(w.gold,.95),t.lineWidth=.8,P(b(4,14.4,6,.5)),t.stroke();for(let U=0;U<9;U++)$(8,8.3-U*.06,8.24-U*.06,6+U*.36,6.36+U*.36,U%2?ne(u,i,.8):u,U%2?ne(c,i,.3):c,U===8?.4:0);if(Ce(7.7,7.2,1.2,2.3),ye(7.8,11,9.8,6.2),$(20,6.1,5.7,10.22,12.6),Ce(5.9,11.1,.95,2),ye(5.7,8.4,13.2,4.2),l)$(20,4.2,4,13.62,14.8),$(20,4,5.2,14.8,15),$(24,5.2,.25,15,19.4,w.leaf,w.leafDim,0);else{t.lineWidth=1.2;for(let H=0;H<8;H++)t.strokeStyle=q(H<4?u:c),j(...D(8,3.7,13.62,H,.5),...D(8,3.7,15,H,.5));$(20,3.6,5,15,15.25,u,c,.2);let U=[4.4,4.9,4.7,3.9,2.6,1.3,.5,.2];for(let H=1;H<U.length;H++)$(20,U[H-1],U[H],15.25+(H-1)*.38,15.25+H*.38,u,c,0)}Wn(...M(l?19.4:17.9),.85)}if(qe>.05&&se>.72){let e=Oe(1,Gn((se-.72)/.24));for(let[r,s]of mr)Kn(r+he[0]*2.6*e,s+he[1]*2.6*e,20,.8*qe*e);for(let[r,s]of pr)for(let l of[6.3,10.4,13.8])Kn(r+he[0]*l*e,s+he[1]*l*e,20,.17*qe*e)}t.save(),t.scale(cn,cn);let mn=fe(-.61,0,Ee);t.rotate(mn);let Qn=q(w.marble);if(On>0){t.globalAlpha=On;let e=-52+8*(1-On),r=(l,u)=>{t.strokeStyle=l,t.lineWidth=u,t.lineCap="butt",t.beginPath(),t.ellipse(0,e,33,27,0,Fe*1.04,Fe*1.96),t.stroke()};r(Qn,5),r(q(w.gold,.7),.7),t.fillStyle=Rt;for(let l of[1.1,1.5,1.9])J(Be(l*Fe)*33,e+ve(l*Fe)*27,1.9),t.fill();t.fillStyle=q(w.ground),J(113,14,9.5),t.fill();let s=t.createRadialGradient(112,12,0,113,14,5.5);s.addColorStop(0,"#fff0c0"),s.addColorStop(1,Rt),t.fillStyle=s,J(113,14,5.2),t.fill(),t.strokeStyle=q(w.gold,.6),t.lineWidth=.8,J(113,14,7.4),t.stroke(),t.globalAlpha=1}let[eo,Ln]=[Be(-mn),ve(-mn)],pn=([e,r])=>[eo*e-Ln*r,Ln*e+eo*r],gn=pn(we),[Ne,bn]=pn(Qt).map(e=>e*(1-.5*Ee)),[wn,je,Ut]=[46,5.3,1.7],[_n,Bn]=pn(he),xn=fe(40,wn,Ee),An=fe(45,wn,Ee),Pn=(e,r,s,l=0)=>{t.beginPath(),t.roundRect(-xn*e+r+l,-An*e+s+l,2*(xn*e-l),2*(An*e-l),at(0,Oe(fe(2,wn,Ee),xn-l)))};if(oe(3,()=>{Ee>0&&dt&&(t.globalAlpha=Ee,t.strokeStyle=lt,t.lineCap="round",t.lineWidth=92,j(0,0,-gn[0]*11*st,-gn[1]*11*st)),Ee<1&&(t.globalAlpha=1-Ee,t.fillStyle=Qn,Pn(1.055,0,0),t.fill()),t.globalAlpha=1;let e=Ee>0?34:12;for(let r=0;r<=e;r++){let s=r/e,l=s>.55&&s<.7,u=ne([6,6,7],[22,20,19],s*Ge),c=s*.995,i=fe(1,ro(c,1),Ee);if(Ee>0){let[M,R]=wr(c,wn,je,1),A=$=>q(ne(l?ne(w.gold,u,Ee):u,ne(w.domeDim,w.dome,Oe(1,at(0,.08+.95*($*M*.78+R*fe(.45,.7,Ge))))),Ee)),[W,D,b]=[_n*(Ut+je*c),Bn*(Ut+je*c),xn*i],I=t.createLinearGradient(W-gn[0]*b,D-gn[1]*b,W+gn[0]*b,D+gn[1]*b);I.addColorStop(0,A(-1)),I.addColorStop(.5,A(0)),I.addColorStop(1,A(1)),t.fillStyle=I}else t.fillStyle=l?Rt:q(u);Pn(i,fe(Ne*s,_n*(Ut+je*c),Ee),fe(bn*s,Bn*(Ut+je*c),Ee)),t.fill()}}),Ee>.55&&(t.globalAlpha=Ft((Ee-.55)/.45),t.strokeStyle=`rgba(255,255,255,${.16+.3*(se>.5?te(0,4):0)})`,t.lineWidth=.7,zn(he[0]*Ut,he[1]*Ut,wn,je,36,1),t.globalAlpha=1),t.translate(fe(Ne,_n*(Ut+je),Ee),fe(bn,Bn*(Ut+je),Ee)),Ee<1){t.globalAlpha=1-Ee,t.fillStyle=q(ne([12,12,14],[27,25,24],Ge)),Pn(fe(1,.06,Ee),0,0),t.fill(),t.strokeStyle=q(ne([60,58,60],[58,54,50],Ge)),t.lineWidth=1,Pn(1,0,0,1),t.stroke(),t.fillStyle=Rt,t.fillRect(-2.2,-An-7,4.4,13);let[e,r]=[xn-Ne*.55+.6,An-bn*.55+.6],s=(M,R)=>q(ne(M,R,at(Ge,.45))),l=t.createLinearGradient(e-5,r-5,e+5,r+5);l.addColorStop(0,s([120,126,138],[250,251,253])),l.addColorStop(.5,s([84,90,102],[176,182,192])),l.addColorStop(1,s([110,116,128],[232,235,240]));let u=(M,R,A=0,W=it)=>{t.beginPath(),t.ellipse(e,r,M,R,-Fe/4,A,W)};t.fillStyle=l,t.strokeStyle="rgba(40,42,50,.55)",t.lineWidth=.5,u(6.6,5.2),t.fill(),t.stroke(),t.fillStyle="#0d0b0c",u(3.7,2.7),t.fill(),t.strokeStyle="rgba(255,255,255,.7)",u(5.2,3.9,Fe*.95,Fe*1.6),t.stroke();let[c,i]=[fe(32,2,Ee),fe(37,2,Ee)];t.globalAlpha=1,t.strokeStyle=Rt,t.lineWidth=1.6,t.beginPath(),t.roundRect(-c,-i,2*c,2*i,fe(1.5,c,Ee)),t.stroke()}Ee>.6&&Wn(0,0,1.35*Ft((Ee-.6)/.4)),t.restore();let Fn=300*Ie;if(tt>0&&(Ye>Fn||k.w-Ye>Fn)){t.setTransform(k.dpr,0,0,k.dpr,0,0);let e=t.createLinearGradient(Ye-Fn,0,Ye+Fn,0);for(let[r,s]of[[0,1-tt],[.16,1],[.84,1],[1,1-tt]])e.addColorStop(r,`rgba(0,0,0,${s})`);t.globalCompositeOperation="destination-in",t.fillStyle=e,t.fillRect(0,0,k.w,k.h),t.globalCompositeOperation="source-over"}return $e={top:q(w.top),ground:q(w.ground)},$e}}var En=[[21.4225,39.8262],[24.4672,39.6111]];function Mr(o,a){let n=o.appendChild(document.createElement("canvas")),t=n.getContext("2d",{willReadFrequently:!/Apple/.test(navigator.vendor)}),d=document.createElement("canvas"),f=vr(d),h=a.world==="md"?1:0,g=h,y=0,S=0,m=0,p=0,v=0,T=!1,F={at:0,p:-1,sun:Wo(Date.now(),En[0][0],En[0][1]),pray:0},_=()=>{let N=o.clientWidth,x=o.clientHeight;if(!N||!x)return;let E=Math.min(devicePixelRatio||1,2,Math.sqrt(13e5/(N*x))),V=Date.now();(V-F.at>1e3||g!==F.p)&&(F={at:V,p:g,sun:Wo(V,En[0][0]+(En[1][0]-En[0][0])*g,En[0][1]+(En[1][1]-En[0][1])*g),pray:yr(V)});let{ground:P}=f({w:N,h:x,dpr:E,p:g,t:y,light:!1,sun:F.sun,pray:F.pray,live:S,open:!0,touch:{x:0,y:0,on:0},tilt:[0,0],still:a.still,hear:()=>0,mid:{x:N/2,y:x*.52,k:x/350}}),J=d.width,j=d.height;n.width!==J||n.height!==j?(n.width=J,n.height=j):t.clearRect(0,0,J,j),t.fillStyle=P,t.fillRect(0,0,J,j),t.drawImage(d,0,0),t.globalCompositeOperation="destination-in";let pe=Math.min(J/2,j*.82),xe=t.createRadialGradient(0,0,0,0,0,1);for(let be=0;be<=8;be++){let de=be/8;xe.addColorStop(.45+.55*de,`rgba(0,0,0,${1-de*de*(3-2*de)})`)}t.setTransform(pe,0,0,j/2,J/2,j/2),t.fillStyle=xe,t.fillRect(-9,-9,18,18),t.setTransform(1,0,0,1,0,0),t.globalCompositeOperation="source-over"},Q=N=>{m=0;let x=Math.min(.05,(N-p)/1e3);p=N,y+=x,g=Math.abs(h-g)<8e-4?h:g+(h-g)*(1-Math.exp(-x*3.4)),S+=((a.playing()?1:0)-S)*(1-Math.exp(-x*3)),S<.01&&(S=0),(g!==h||N-v>30)&&(v=N,_()),T&&!document.hidden&&(m=requestAnimationFrame(Q))},ee=()=>{T&&!m&&!a.still&&(p=performance.now(),m=requestAnimationFrame(Q))};return _(),new IntersectionObserver(([N])=>{T=N.isIntersecting,ee()}).observe(o),new ResizeObserver(_).observe(o),document.addEventListener("visibilitychange",ee),{setWorld(N){h=N==="md"?1:0,a.still&&(g=h,_())}}}/*! Liquid Glass UI, (c) 2026 Bilal Abdullah Gürşen, MIT: github.com/bilalgursen/liquid-glass at eb79ea7. Licence: public/licences/liquid-glass.txt */function wt(o,a,{omega:n,zeta:t},d){let f=o.x-a;if(t>.9995){let y=o.v+n*f,S=Math.exp(-n*d);o.x=a+(f+y*d)*S,o.v=(o.v-n*y*d)*S}else{let y=n*Math.sqrt(1-t*t),S=(o.v+t*n*f)/y,m=Math.exp(-t*n*d),p=Math.cos(y*d),v=Math.sin(y*d),T=(f*p+S*v)*m;o.x=a+T,o.v=m*y*(S*p-f*v)-t*n*T}let h=Math.max(1,Math.abs(a)),g=Math.abs(o.x-a)<5e-4*h&&Math.abs(o.v)<.005*h;return g&&(o.x=a,o.v=0),!g}var so={amount:3.55,stack:3,select:.45,selectReach:1.6,selectSpread:1.2,selectLeave:.5,reach:1.65,spread:3,hold:.2,riseSpeed:60,fadeSpeed:5.5,spreadSpeed:5,cover:.9,coverUntil:.1,coverFadeSpeed:10,halo:.35},Re={line:1,band:.7,depth:.58,fall:1,soft:1,gain:1.8,dim:.65,under:.08,underFull:.24,reach:.55,reachMin:24,reachMax:96,near:.25,mid:.35,far:.4,bounce:.6,tint:1,fade:600},Uo={...so,reach:.7,spread:.7,riseSpeed:24,coverUntil:.5},ia={hold:.05,riseSpeed:90,fadeSpeed:11,spreadSpeed:10},Sr={...so,stack:3.5,hold:.5},$a={...Uo,stack:Sr.stack,hold:Sr.hold},bt={on:!0,strength:.3,strengthDark:.16,press:1,size:.9,sizeMin:36,sizeMax:180,rise:.24,riseBounce:.2,fade:.42},Rn={press:{omega:16,zeta:.6},hoverX:{omega:17,zeta:.42},hoverY:{omega:12,zeta:.34},dropletOut:{omega:5,zeta:.72},dropletIn:{omega:13,zeta:.7},budBody:{omega:9,zeta:.6},budOut:{omega:10.8,zeta:.75},budIn:{omega:31.46,zeta:1},slide:{omega:14,zeta:.75},drag:{omega:40,zeta:.999}},_e={on:!0,smallUntil:72,smallReach:4,smallReachPerPx:.15,reach:3,reachPerPx:.04,reachMax:10,resistance:.55,follow:.18,followPerPx:5e-4,release:.5,releaseBounce:.42,stretch:.5,stretchPerSpeed:7e-5,stretchPerDrift:5e-5,smallStretchMax:.2,stretchMax:.12,driftIn:12,driftOut:10},Kt={on:!0,reach:1.2,reachMin:2,reachMax:6,light:.07,lightFade:1};function la(o){return Kt.on?Math.min(Math.max(Kt.reach*o,Kt.reachMin),Math.max(Kt.reachMin,Kt.reachMax)):0}var Xo=new WeakSet;function Tr(o,a,n=.55){return a>0?Math.sign(o)*a*(1-1/(Math.abs(o)*n/a+1)):0}var Ze=(o,a,n)=>o+(a-o)*n,ce=(o,a=0,n=1)=>Math.max(a,Math.min(n,o)),vo=(o,a,n)=>{let t=ce((n-o)/(a-o));return t*t*(3-2*t)};var ua=120,Er=["uDrops[0]","uDrops[1]","uDrops[2]","uDrops[3]"],ca=`#version 300 es
in vec2 a;
void main() { gl_Position = vec4(a, 0.0, 1.0); }
`,da=`#version 300 es
precision highp float;
uniform sampler2D uWas, uNext;
uniform vec4 uMix;
out vec4 o;
void main() {
  vec2 st = gl_FragCoord.xy / vec2(textureSize(uNext, 0)) + uMix.xy;
  o = mix(textureLod(uWas, st, 0.0), texelFetch(uNext, ivec2(gl_FragCoord.xy), 0), uMix.z);
}
`,ha=`#version 300 es
precision highp float;
uniform vec2 uSize, uCenter, uHalf, uLightDir, uRoom;
uniform float uUnit, uDevicePx, uRadius, uBevel, uBodyX, uBand, uFieldRadius;
// The body's four corners, where they differ (GlassLens.corners): top left, top right, bottom
// right, bottom left. uCorners is their radius, uFieldCorners the radius the bend follows at each
// (as uRadius and uFieldRadius, which all four equal on every other glass).
uniform vec4 uCorners, uFieldCorners;
uniform vec3 uDrop;
// More droplets (GlassLens.droplets), four at most: centre, radius, bridge softness.
uniform vec4 uDrops[4];
uniform float uDropCount;
uniform vec4 uBlob;
uniform vec2 uBlobShape, uBlobNeck, uBlobFade;
uniform float uRim, uCaustic, uInner, uTopRefl, uTopBase, uRimWidth, uFresnel;
uniform float uShadow, uShadowSoft, uShadowOffset, uShadowFlush;
uniform float uLightMix, uEdgeClear;
uniform vec3 uSurface, uColor, uBorder;
uniform float uBorderWidth, uBorderAlpha;
// An outline (GlassLens.outline): its colour and opacity, and its width.
uniform vec4 uOutline;
uniform float uOutlineWidth;
uniform sampler2D uBack, uFront;
uniform float uTextured, uRefract, uMag, uDisp, uBlurCenter, uBlurEdge, uBlurShift, uFrost, uFrostBlur, uFrostMix;
uniform float uFrostEdge, uSaturation, uBendCurve, uEdgeBand;
uniform vec2 uRadial;
uniform vec4 uBezel;
uniform float uBezelShine;
uniform vec4 uGlow;
uniform vec2 uGlowHalo;
uniform float uGlowBlob;
uniform vec4 uLight;
uniform vec4 uBlobMat;
uniform vec4 uBlobLine;
uniform vec4 uBlobLook;
// The frost of large glass, worked out beforehand at a fraction of the size (FROST_PASS in the
// engine). uFrostPass.x: 0 = no such picture, the frost is worked out here as ever; 1 = this draw
// is that picture; 2 = this draw reads it. Then how many pixels one of its texels covers each
// way, and 1 / (that x the picture's size), to find a pixel in it.
uniform sampler2D uFrostPic;
uniform vec4 uFrostPass;
// How many halvings smaller the picture of the page was painted (BACK_SKIP in the engine): its
// mip levels are read that many lower.
uniform float uBackSkip;
uniform float uCssPx;
uniform sampler2D uAround;
uniform vec4 uAroundBox;
uniform float uAroundScale, uReach;
uniform vec4 uMirror, uSeen;
uniform vec2 uBounce;
uniform float uFall, uSoft;
uniform vec2 uUnder;
// The glass this one melts into (COHESION), up to four, in this glass's design units. uNear: centre
// (from the lens centre) and half size. uNearShape: corner radius, the radius its bend follows (as
// uFieldRadius), the bridge's softness, bevel. What the two share across the bridge: uNearTint
// (tint colour and how much of it covers clear glass, or the colour of tinted glass), uNearLine
// (rim line colour and opacity), uNearLook (bend, 1 = clear, rim line width, cursor light angle),
// uNearShade (shadow, its softness and offset, its design unit in this glass's), uNearMirror (as
// uMirror.z, uReach and uSoft, and how much it mirrors, \xD7 this glass's) and the light of a press,
// uNearGlow and uNearLight (as uGlow and uLight).
// uNearPair: 1 = that glass's canvas lies over this one's; how joined the two are (0 = apart, 1 =
// the bridge between them has some body: the light of a press on either fills both).
uniform float uNearCount;
uniform vec4 uNear[4], uNearShape[4], uNearTint[4], uNearLine[4], uNearLook[4], uNearShade[4], uNearMirror[4], uNearGlow[4], uNearLight[4];
uniform vec2 uNearPair[4];
// How far the light of a press runs into the glass it reaches before it has faded (\xD7 its half height).
uniform float uNearFade;
out vec4 outColor;

// design units -> texture uv (textures are uploaded flipped: top row at v = 1)
vec2 toUv(vec2 d) {
  vec2 q = d * uUnit;
  return clamp(vec2(q.x / uSize.x, 1.0 - q.y / uSize.y), vec2(0.0005), vec2(0.9995));
}
vec3 backdrop(vec2 st, float lod) {
  vec4 c = textureLod(uBack, st, max(lod - uBackSkip, 0.0));
  return c.rgb + (1.0 - c.a) * uSurface;
}
// What surrounds the glass (GlassLens.reflection), at a point of the canvas in design units and
// blurred over spread. Where the picture is empty, or there is none, it is the surface colour.
vec3 around(vec2 d, float spread) {
  vec2 st = clamp((d - uAroundBox.xy) / uAroundBox.zw, vec2(0.002), vec2(0.998));
  vec4 c = textureLod(uAround, vec2(st.x, 1.0 - st.y), log2(max(spread * uAroundScale, 1.0)));
  return c.rgb + (1.0 - c.a) * uSurface;
}
// Frosted glass: the backdrop under a gaussian blur of deviation sigma (design units),
// gathered from 32 taps on a golden-angle spiral out to 2.5 deviations. Each tap reads a
// mip about as wide as the gap between taps, so the frost stays smooth while the backdrop moves.
vec3 frosted(vec2 p, float sigma) {
  float lod = max(log2(sigma * 0.8 * uUnit) - 0.5, 0.0);
  vec3 sum = vec3(0.0);
  float total = 0.0;
  for (int i = 0; i < 32; i++) {
    float f = float(i) + 0.5;
    float r = sqrt(f / 32.0) * 2.5 * sigma;
    float a = f * 2.39996323;
    float w = exp(-0.5 * r * r / (sigma * sigma));
    sum += backdrop(toUv(p + r * vec2(cos(a), sin(a))), lod) * w;
    total += w;
  }
  return sum / total;
}
// The sharp bend: the backdrop at p pushed by bend, its colours split slightly.
vec3 bent(vec2 p, vec2 bend, float split, float lod) {
  return vec3(
    backdrop(toUv(p + bend * (1.0 + split)), lod).r,
    backdrop(toUv(p + bend), lod).g,
    backdrop(toUv(p + bend * (1.0 - split)), lod).b);
}
float roundRect(vec2 p, vec2 b, float r) {
  vec2 q = abs(p) - b + r;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}
// The body: a rounded box with a radius of its own in each corner. (The four distances agree
// where the quadrants meet: away from a corner, a rounded box does not depend on its radius.)
float bodyRect(vec2 p, vec4 r) {
  return roundRect(p, uHalf, p.x < 0.0 ? (p.y < 0.0 ? r.x : r.w) : (p.y < 0.0 ? r.y : r.z));
}
float melt(float a, float b, float k) {
  float h = clamp(0.5 + 0.5 * (a - b) / k, 0.0, 1.0);
  return mix(a, b, h) - k * h * (1.0 - h);
}
// The glass shape: a pill body, smoothly unioned with a separating droplet.
float bodyShape(vec2 p) {
  float body = bodyRect(p - vec2(uBodyX, 0.0), uCorners);
  if (uDrop.y > 0.0) {
    float d = length(p - vec2(uDrop.x, 0.0)) - uDrop.y;
    float k = max(uDrop.z, 1e-3);
    float h = clamp(0.5 + 0.5 * (d - body) / k, 0.0, 1.0);
    body = mix(d, body, h) - k * h * (1.0 - h);
  }
  // A row of droplets: each melts into the body and the droplets before it, so they leave as a chain.
  for (int i = 0; i < 4; i++) {
    if (float(i) >= uDropCount) break;
    body = melt(length(p - uDrops[i].xy) - uDrops[i].z, body, max(uDrops[i].w, 1e-3));
  }
  return body;
}
// ...and with the optional second box (uBlobShape.y = its bridge softness, 0 = none).
float blobSoft(vec2 p) {
  float k = uBlobShape.y;
  if (uBlobNeck.y > 0.0) {
    float n = (p.x - uBlobNeck.x) / uBlobNeck.y;
    // A peaked falloff: as the softness drops, the bridge thins into a thread before it breaks.
    k *= exp(0.2 - sqrt(n * n + 0.04));
  }
  // On a small body the bridge belongs to the side that faces the second box: towards the far
  // edge the softness fades out (uBlobFade: how much, and how far in), or it raises a ridge there.
  if (uBlobFade.x > 0.0) {
    float back = smoothstep(-uHalf.y, -uHalf.y + 2.0 * uHalf.y * max(uBlobFade.y, 0.01), p.y * sign(uBlob.y));
    k *= mix(1.0, back, uBlobFade.x);
  }
  return max(k, 1e-3);
}
// The glass's own shape: the body, its droplet and its blob.
float selfShape(vec2 p) {
  float s = bodyShape(p);
  if (uBlobShape.y <= 0.0) return s;
  return melt(roundRect(p - uBlob.xy, uBlob.zw, uBlobShape.x), s, blobSoft(p));
}
// A glass this one melts into (COHESION): a rounded box.
float nearBox(int i, vec2 p) {
  return roundRect(p - uNear[i].xy, uNear[i].zw, uNearShape[i].x);
}
// The shape: its own, melted into every glass within reach.
float shape(vec2 p) {
  float s = selfShape(p);
  for (int i = 0; i < 4; i++) {
    if (float(i) >= uNearCount) break;
    s = melt(nearBox(i, p), s, max(uNearShape[i].z, 1e-3));
  }
  return s;
}
// What casts the drop shadow: the body alone once a blob has a glass of its own.
float caster(vec2 p) {
  return uBlobShape.y > 0.0 && uBlobLine.z > 0.5 ? bodyShape(p) : shape(p);
}
// The body with corners at least as round as the bend is deep (see uBand in main).
float field(vec2 p) {
  float f = bodyRect(p - vec2(uBodyX, 0.0), uFieldCorners);
  if (uBlobShape.y > 0.0) f = melt(roundRect(p - uBlob.xy, uBlob.zw, uBlobShape.x), f, blobSoft(p));
  for (int i = 0; i < 4; i++) {
    if (float(i) >= uNearCount) break;
    f = melt(roundRect(p - uNear[i].xy, uNear[i].zw, uNearShape[i].y), f, max(uNearShape[i].z, 1e-3));
  }
  return f;
}
// The reference darkens linear colour; on sRGB values the same factor is k^(1/2.2).
float dim(float k) { return pow(clamp(k, 0.0, 1.0), 1.0 / 2.2); }
vec3 dim(vec3 k) { return pow(clamp(k, 0.0, 1.0), vec3(1.0 / 2.2)); }
float height(vec2 p, float bevel) {
  float t = pow(clamp(-shape(p) / bevel, 0.0, 1.0), 1.0 / 1.4);
  return sqrt(1.0 - (1.0 - t) * (1.0 - t));
}
// Radial bend (the SVG card's): towards the centre, strongest at the rim, fading over the
// half size. uRadial is the full bend per axis (design units); uEdgeBand / 0.35 = bendDepth.
float radialRatio(float d) {
  return clamp(1.0 - abs(d) / (min(uHalf.x, uHalf.y) * uEdgeBand / 0.35), 0.0, 1.0);
}
// d = shape(q): the caller has it already.
vec2 radialBend(vec2 q, float d) {
  vec2 c = q - vec2(uBodyX, 0.0);
  float k = pow(radialRatio(d), uBendCurve) * smoothstep(1.5 * uCssPx, -0.5 * uCssPx, d);
  return -c / max(length(c), 1e-4) * k * uRadial;
}
// Frost after the bend: every tap is bent on its own, and taps outside the glass are left
// out (the SVG filter saw nothing beyond the card), so the rim keeps its colour.
vec3 frostedRadial(vec2 q, float dq, float sigma) {
  float lod = max(log2(sigma * 0.8 * uUnit) - 0.5, 0.0);
  vec3 sum = vec3(0.0);
  float total = 0.0;
  for (int i = 0; i < 32; i++) {
    float f = float(i) + 0.5;
    float r = sqrt(f / 32.0) * 2.5 * sigma;
    float a = f * 2.39996323;
    vec2 t = q + r * vec2(cos(a), sin(a));
    // One shape per tap: it masks the tap and bends it.
    float dt = shape(t);
    float w = exp(-0.5 * r * r / (sigma * sigma)) * step(dt, 0.0);
    sum += backdrop(toUv(uCenter + t + radialBend(t, dt)), lod) * w;
    total += w;
  }
  return total > 1e-4 ? sum / total : backdrop(toUv(uCenter + q + radialBend(q, dq)), lod);
}
// How much of the frost this deep in the glass is read from the picture (0 = worked out here).
// Within four of the picture's texels of the rim it is worked out in full: it changes too fast
// there for a smaller picture. The picture fades in over the inner half of that band.
float frostDeep(float d) {
  if (uFrostPass.x < 1.5) return 0.0;
  float band = 4.0 * uFrostPass.y * uDevicePx;
  return 1.0 - smoothstep(-band, -0.5 * band, d);
}
vec3 frostPicture() {
  return texture(uFrostPic, gl_FragCoord.xy * uFrostPass.zw).rgb;
}

void main() {
  // The frost's own pass draws one texel for every uFrostPass.y pixels each way, and a little
  // past the rim, so that a pixel on the rim finds its neighbours in the picture.
  bool pre = uFrostPass.x > 0.5 && uFrostPass.x < 1.5;
  vec2 fc = pre ? gl_FragCoord.xy * uFrostPass.y : gl_FragCoord.xy;
  float frostReach = pre ? 1.0 + 2.0 * uFrostPass.y * uDevicePx : 1.0;
  vec2 px = vec2(fc.x, uSize.y - fc.y);
  vec2 local = px / uUnit - uCenter;
  float dist = shape(local);

  // Melted into other glass (COHESION), both canvases draw one body: each its own side of the line
  // where the two glasses are as near (side: how much nearer the nearest neighbour is here). What
  // the look depends on is shared across the bridge: a neighbour takes r / (1 + \u03A3 r) of it, none
  // deep in this glass, half on that line, all of it deep in its own glass. Both canvases work out
  // the same values on the line, so it does not show. Without neighbours, each is this glass's own.
  float side = -1.0;
  float share = 1.0;
  float mine = dist;
  float nearTotal = 1.0;
  float nearT[4] = float[4](0.0, 0.0, 0.0, 0.0);
  float nearD[4] = float[4](0.0, 0.0, 0.0, 0.0);
  float scale = 1.0;
  float bevel = uBevel;
  float refract = uRefract;
  float blurShift = uBlurShift;
  float shadowAmount = uShadow;
  float shadowSoft = uShadowSoft;
  float shadowOffset = uShadowOffset;
  float ny = local.y / uHalf.y;
  float nx = (local.x - uBodyX) / uHalf.x;
  float ly = local.y;
  vec2 lightDir = uLightDir;
  vec3 lineColor = uBorder;
  float lineAlpha = step(1e-4, uBorderWidth) * uBorderAlpha;
  float lineWidth = uBorderWidth;
  vec3 mirrorShape = vec3(uMirror.z, uReach, uSoft);
  float glowNear = 0.0;
  float lightNear = 0.0;
  float ownLight = 1.0;
  if (uNearCount > 0.0) {
    mine = selfShape(local);
    float nearest = 1e9;
    float sumScale = 1.0;
    float sumBevel = uBevel;
    float sumRefract = uRefract;
    vec3 sumShadow = vec3(uShadow, uShadowSoft, uShadowOffset);
    vec3 sumPlace = vec3(ny, nx, ly);
    vec2 sumDir = uLightDir;
    vec3 sumLine = uBorder * lineAlpha;
    float sumAlpha = lineAlpha;
    float sumWidth = uBorderWidth * lineAlpha;
    vec3 sumMirror = mirrorShape;
    float apartAll = 0.0;
    float glowJoined = 0.0;
    float lightJoined = 0.0;
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      float d = nearBox(i, local);
      nearD[i] = d;
      nearest = min(nearest, d);
      // How far this point has gone over to the neighbour: 0 to 1 across the bridge's softness.
      float t = clamp(0.5 + (mine - d) / max(uNearShape[i].z, 1e-3), 0.0, 1.0);
      nearT[i] = t;
      float r = t / max(1.0 - t, 1e-4);
      nearTotal += r;
      vec4 n = uNear[i];
      sumScale += r * uNearShade[i].w;
      sumBevel += r * uNearShape[i].w;
      sumRefract += r * uNearLook[i].x;
      sumShadow += r * uNearShade[i].xyz;
      sumPlace += r * vec3((local.y - n.y) / n.w, (local.x - n.x) / n.z, local.y - n.y);
      sumDir += r * vec2(cos(uNearLook[i].w), sin(uNearLook[i].w));
      float a = uNearLine[i].w;
      sumLine += r * a * uNearLine[i].rgb;
      sumAlpha += r * a;
      sumWidth += r * a * uNearLook[i].z;
      sumMirror += r * uNearMirror[i].xyz;
      // The light of a press on either glass: shared like the rest while they are apart, and all of
      // it everywhere once they are joined, so it runs on through the whole body.
      // ...fading as it goes deeper into this glass from the line between them, as a reflection would.
      float join = uNearPair[i].y * exp(-max(d - mine, 0.0) / max(uHalf.y * uNearFade, 0.5));
      float apart = r * (1.0 - join);
      apartAll += apart;
      vec2 gd = (local - uNearGlow[i].xy) / max(uNearGlow[i].z, 1.0);
      float glow = uNearGlow[i].w * exp(-dot(gd, gd));
      float light = uNearLight[i].w * max(1.0 - length(local - uNearLight[i].xy) / max(uNearLight[i].z, 1e-3), 0.0);
      glowNear += apart * glow;
      lightNear += apart * light;
      glowJoined += join * glow;
      lightJoined += join * light;
    }
    side = mine - nearest;
    share = clamp(0.5 - side / (4.0 * uDevicePx), 0.0, 1.0);
    // Lengths built into the look (in design units) follow the shared design unit.
    scale = sumScale / nearTotal;
    bevel = sumBevel / nearTotal;
    refract = sumRefract / nearTotal;
    blurShift = uBlurShift + log2(max(scale, 1e-3));
    shadowAmount = sumShadow.x / nearTotal;
    shadowSoft = sumShadow.y / nearTotal;
    shadowOffset = sumShadow.z / nearTotal;
    ny = sumPlace.x / nearTotal;
    nx = sumPlace.y / nearTotal;
    ly = sumPlace.z / nearTotal;
    if (dot(sumDir, sumDir) > 1e-6) lightDir = normalize(sumDir);
    lineAlpha = sumAlpha / nearTotal;
    if (sumAlpha > 1e-4) {
      lineColor = sumLine / sumAlpha;
      lineWidth = sumWidth / sumAlpha;
    }
    mirrorShape = sumMirror / nearTotal;
    glowNear = glowNear / nearTotal + glowJoined;
    lightNear = lightNear / nearTotal + lightJoined;
    ownLight = 1.0 - apartAll / nearTotal;
  }

  // Drop shadow: tight + ambient, kept near the glass, faded before the canvas edge.
  float vFade = smoothstep(-0.1, 0.9, ny) * 0.92 + 0.08;
  // (uShadowFlush: the shadow is whole from the edge on, with no lighter band between it and the glass.)
  float outside = mix(smoothstep(-4.0 * scale, 14.0 * scale, dist), 1.0, uShadowFlush);
  float near = 1.0 - smoothstep(-6.0 * scale, shadowSoft, caster(local - vec2(0.0, shadowOffset)));
  float far = 1.0 - smoothstep(-10.0 * scale, shadowSoft * 1.5, caster(local - vec2(0.0, shadowOffset * 1.6)));
  // (uRoom: what the canvas keeps at its sides and top for the glass alone. The shadow ends before it.)
  float border = min(min(px.x - uRoom.x, px.y - uRoom.y), min(uSize.x - px.x - uRoom.x, uSize.y - px.y));
  float sh = clamp((near + far) * shadowAmount * vFade * outside, 0.0, 0.85) * smoothstep(0.0, 14.0, border);
  // One glass over the other, the upper one's shadow falls across the line between the two, onto
  // the lower one's side, and the shared place (ny) there says "above my middle: no shadow": the
  // shadow would stop at the line. So stacked glasses each cast their own shadow whole, on both
  // sides of the line, as two that have not melted do (see share below). stacked: 0 for glasses
  // side by side, where nothing of this is done, to 1 for one right over the other.
  float stacked = 0.0;
  if (uNearCount > 0.0) {
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      vec4 n = uNear[i];
      float gapX = abs(n.x - uBodyX) - uHalf.x - n.z;
      float gapY = abs(n.y) - uHalf.y - n.w;
      stacked = max(stacked, smoothstep(0.0, 1.0, (gapY - gapX) / max(min(uHalf.y, n.w), 1e-3)));
    }
    if (stacked > 0.0) {
      bool alone = uBlobShape.y > 0.0 && uBlobLine.z > 0.5;
      vec2 nearAt = local - vec2(0.0, uShadowOffset);
      vec2 farAt = local - vec2(0.0, uShadowOffset * 1.6);
      float ownNear = 1.0 - smoothstep(-6.0, uShadowSoft, alone ? bodyShape(nearAt) : selfShape(nearAt));
      float ownFar = 1.0 - smoothstep(-10.0, uShadowSoft * 1.5, alone ? bodyShape(farAt) : selfShape(farAt));
      float ownFade = smoothstep(-0.1, 0.9, local.y / uHalf.y) * 0.92 + 0.08;
      float ownOutside = mix(smoothstep(-4.0, 14.0, mine), 1.0, uShadowFlush);
      float own = clamp((ownNear + ownFar) * uShadow * ownFade * ownOutside, 0.0, 0.85) * smoothstep(0.0, 14.0, border);
      sh = mix(sh, own, stacked);
    }
  }
  vec4 outsideCol = vec4(0.0, 0.0, 0.0, 1.0 - dim(1.0 - sh));

  // Glow (see below): its strength here. It stays inside the glass unless a halo is asked for
  // (uGlowHalo: 1 = around the body, 2 = around the blob; and how much).
  float glowAt = 0.0;
  if (uGlow.w > 0.0) {
    vec2 gd = (local - uGlow.xy) / max(uGlow.z, 1.0);
    glowAt = uGlow.w * exp(-dot(gd, gd));
    if (uGlowHalo.x > 0.5) {
      // Past that edge it brightens the page the same way: the page's own colour at its
      // brightest, laid over just thick enough to lift the surface colour to L^(1 / (1 + halo)).
      float edgeDist = uGlowHalo.x > 1.5 ? roundRect(local - uBlob.xy, uBlob.zw, uBlobShape.x) : bodyRect(local - vec2(uBodyX, 0.0), uCorners);
      float halo = glowAt * uGlowHalo.y * exp(-max(edgeDist, 0.0) / 28.0) * smoothstep(0.0, 14.0, border);
      float pageL = max(dot(uSurface, vec3(0.2126, 0.7152, 0.0722)), 1e-4);
      float pageMax = max(max(uSurface.r, uSurface.g), uSurface.b);
      float cover = clamp((pow(pageL, 1.0 / (1.0 + halo)) / pageL - 1.0) * pageMax / max(1.0 - pageMax, 1e-3), 0.0, 1.0);
      outsideCol = vec4(uSurface / max(pageMax, 1e-3) * cover, cover + outsideCol.a * (1.0 - cover));
    }
  }

  // Outside the glass the shadow (and the halo) is the whole pixel: about half of every canvas
  // stops here, before the bevel, the bend and the light are worked out.
  float aa = max(fwidth(dist), 1e-4);
  float mask = 1.0 - smoothstep(-aa, aa, dist);
  // Past the line, the neighbour's own canvas draws the body: here only this glass's share of the
  // shadow the two cast together. Along the line the two canvases cross-fade over a few px: the
  // one beneath draws its glass a little past the line, and the one above fades in over it, so
  // what little the two pictures differ by (each blurs its own picture of the page) does not show
  // as a line. cover: how much of the glass this canvas draws here.
  float cover = 1.0;
  if (uNearCount > 0.0) {
    // (Stacked, each casts its own shadow on both sides: see stacked above.)
    outsideCol *= stacked > 0.0 ? mix(share, 1.0, stacked) : share;
    float fade = 4.0 * uCssPx;
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      float s = mine - nearD[i];
      if (uNearPair[i].x > 0.5) cover *= step(s, fade + 2.0 * uDevicePx);
      else cover *= smoothstep(fade, -fade, s);
    }
    if (cover <= 0.0 && !pre) {
      outColor = outsideCol * (1.0 - mask);
      return;
    }
  }
  if (mask <= 0.0 && !pre) {
    outColor = outsideCol;
    return;
  }

  // The lighting belongs to the body. A melted blob takes none of it (no reflection, inner
  // shading, rim light or caustic): its face stays flat, and the light fades out where it begins.
  float lit = 1.0;
  if (uBlobShape.y > 0.0) lit = 1.0 - smoothstep(-2.0, 8.0, bodyRect(local - vec2(uBodyX, 0.0), uCorners));
  // A blob with a glass of its own: its tint, frost and bend take over where the light leaves.
  float own = (1.0 - lit) * uBlobLine.z;
  float frostCover = mix(uFrost, uBlobMat.x, own);
  float frostBlur = mix(uFrostBlur, uBlobMat.y, own);
  float bendCurve = mix(uBendCurve, uBlobMat.z, own);
  float edgeBand = mix(uEdgeBand, uBlobMat.w, own);

  // Surface normal from the bevel height field.
  float e = 1.25 * scale;
  float h = height(local, bevel);
  vec2 grad = vec2(height(local + vec2(e, 0.0), bevel) - h, height(local + vec2(0.0, e), bevel) - h) / e;
  vec3 normal = normalize(vec3(-grad * 42.0 * scale, 1.0));
  float depth = clamp(1.0 - h, 0.0, 1.0);
  float edge = 1.0 - smoothstep(0.0, bevel * edgeBand, -dist);
  vec2 dir = normalize(vec2(shape(local + vec2(e, 0.0)) - dist, shape(local + vec2(0.0, e)) - dist) + 1e-6);

  vec3 glass;
  if (uTextured > 0.5 && uBezel.x > 0.0) {
    // Bezel bend (Glisse's optics, MIT). uBezel: the bevel's width, the pull at the very edge
    // (design units), the zoom, and how far apart the colours are read along the pull.
    // The way in from the rim turns smoothly round each corner: that of a shape whose corners
    // are at least as round as the bevel is wide (the field; see uFieldRadius).
    float fd = field(local);
    vec2 way = normalize(vec2(field(local + vec2(e, 0.0)) - fd, field(local + vec2(0.0, e)) - fd) + 1e-6);
    float x = clamp(-dist / uBezel.x, 0.0, 1.0);
    float pull = uBezel.y * (1.0 - sqrt((2.0 - x) * x));
    vec2 middle = uCenter + vec2(uBodyX, 0.0);
    vec2 base = middle + (local - vec2(uBodyX, 0.0)) / uBezel.z - way * pull;
    vec2 spread = way * pull * uBezel.w;
    // (Read apart by under a fifth of a device px, the colours are one reading.)
    bool split = dot(spread, spread) * uUnit * uUnit >= 0.04;
    if (frostBlur > 0.0 && dist < frostReach) {
      // Frosted: each colour gathers its own patch, where the weight of its readings lies.
      // (Deep in large glass it is read from the frost's own picture, as on every other bend.)
      float deep = frostDeep(dist);
      vec3 frost = deep > 0.0 ? frostPicture() : vec3(0.0);
      if (deep < 1.0) {
        vec3 here = split
          ? vec3(frosted(base + spread * 0.7778, frostBlur).r, frosted(base, frostBlur).g, frosted(base - spread * 0.7778, frostBlur).b)
          : frosted(base, frostBlur);
        frost = mix(here, frost, deep);
      }
      if (pre) {
        outColor = vec4(frost, 1.0);
        return;
      }
      glass = frost;
    } else if (split) {
      // Seven readings along the bend: red weighted to the far end, blue to the near, green
      // between, each as soft as the readings are apart, so the colours run into each other.
      float wide = max(log2(max(length(spread) * uUnit / 3.0, 1.0)), 0.0);
      vec3 a = backdrop(toUv(base + spread), wide);
      vec3 b = backdrop(toUv(base + spread * 0.6667), wide);
      vec3 c = backdrop(toUv(base + spread * 0.3333), wide);
      vec3 d = backdrop(toUv(base), wide);
      vec3 f = backdrop(toUv(base - spread * 0.3333), wide);
      vec3 g = backdrop(toUv(base - spread * 0.6667), wide);
      vec3 k = backdrop(toUv(base - spread), wide);
      glass = vec3(
        (a.r + b.r * 0.6667 + c.r * 0.3333) * 0.5,
        (b.g * 0.3333 + c.g * 0.6667 + d.g + f.g * 0.6667 + g.g * 0.3333) / 3.0,
        (f.b * 0.3333 + g.b * 0.6667 + k.b) * 0.5);
    } else {
      glass = backdrop(toUv(base), 0.0);
    }
    if (uSaturation != 1.0) glass = max(mix(vec3(dot(glass, vec3(0.2126, 0.7152, 0.0722))), glass, uSaturation), 0.0);
  } else if (uTextured > 0.5 && (uRadial.x > 0.0 || uRadial.y > 0.0)) {
    // Radial bend, then frost: the old SVG card's rim.
    float ratio = radialRatio(dist);
    float sharpLod = max(uBlurShift, 0.0);
    if (uFrostBlur > 0.0 && dist < frostReach) {
      float deep = frostDeep(dist);
      vec3 frost = deep > 0.0 ? frostPicture() : vec3(0.0);
      if (deep < 1.0) frost = mix(frostedRadial(local, dist, uFrostBlur * mix(1.0, uFrostEdge, pow(ratio, 1.3))), frost, deep);
      if (pre) {
        outColor = vec4(frost, 1.0);
        return;
      }
      glass = uFrostMix < 1.0 ? mix(bent(uCenter + local, radialBend(local, dist), uDisp * 0.35, sharpLod), frost, uFrostMix) : frost;
    } else {
      glass = bent(uCenter + local, radialBend(local, dist), uDisp * 0.35, sharpLod);
    }
    if (uSaturation != 1.0) glass = max(mix(vec3(dot(glass, vec3(0.2126, 0.7152, 0.0722))), glass, uSaturation), 0.0);
  } else if (uTextured > 0.5) {
    // Refraction: magnify the middle, bend inwards at the rim, split colours slightly.
    // A lens with square corners (uBand > 0) bends deeper than its corner radius. The
    // bend then follows a shape whose corners are at least that round: on the real
    // shape its direction would break along the diagonals. Mask and light keep the real shape.
    float bendEdge = edge;
    vec2 bendDir = dir;
    if (uBand > 0.0) {
      float fd = field(local);
      bendDir = normalize(vec2(field(local + vec2(e, 0.0)) - fd, field(local + vec2(0.0, e)) - fd) + 1e-6);
      bendEdge = 1.0 - smoothstep(0.0, uBand, -fd);
    }
    vec2 magnified = local / (uMag * h + 1.0);
    vec2 bend = -bendDir * refract * pow(bendEdge, bendCurve);
    float split = uDisp * 0.35 * (1.0 - own);
    float lod = max(mix(uBlurCenter, uBlurEdge, pow(bendEdge, 1.3)) + blurShift, 0.0);
    vec2 at = uCenter + magnified;
    if (frostBlur > 0.0 && dist < frostReach) {
      // Frosted (inside the glass only: outside, nothing of it shows). The frost hides the
      // colour split, so one bent point is enough; uFrostMix lets the sharp bend show through.
      float deep = frostDeep(dist);
      vec3 frost = deep > 0.0 ? frostPicture() : vec3(0.0);
      if (deep < 1.0) frost = mix(frosted(at + bend, frostBlur * mix(1.0, uFrostEdge, pow(bendEdge, 1.3))), frost, deep);
      if (pre) {
        outColor = vec4(frost, 1.0);
        return;
      }
      glass = uFrostMix < 1.0 ? mix(bent(at, bend, split, lod), frost, uFrostMix) : frost;
    } else {
      glass = bent(at, bend, split, lod);
    }
    // Vibrancy: what shows through, more (or less) saturated; a blob's own glass has its own.
    float vivid = mix(uSaturation, uBlobLook.w, own);
    if (vivid != 1.0) glass = max(mix(vec3(dot(glass, vec3(0.2126, 0.7152, 0.0722))), glass, vivid), 0.0);
  } else {
    // Tinted glass: its own colour in the middle, thinning towards the rim.
    glass = mix(uSurface, uColor, 1.0 - edge * uEdgeClear);
  }

  // (The frost's own pass ends here: where there is no frost, its picture is empty.)
  if (pre) {
    outColor = vec4(0.0);
    return;
  }

  // Top reflection.
  float top = ((1.0 - smoothstep(-0.05, 0.75, ny)) * (1.0 - nx * 0.12) * uTopRefl * 0.6 + uTopBase) * lit;
  vec3 topDim = dim(1.0 - vec3(1.0, 1.0, 0.72) * top);
  glass *= topDim;
  vec3 seenThrough = glass;

  // Frosted resting state: a still lens is the flat highlight colour.
  glass = mix(glass, mix(uColor, uBlobLook.rgb, own), frostCover * step(0.5, uTextured));
  // Melted into a neighbour (COHESION), the glass turns into that one's tint or colour across the
  // bridge. Clear glass beside tinted turns all the way by the line, for the tinted side cannot
  // draw what lies behind: that one keeps its own look, and the clear side meets it there.
  float mirrorShare = 1.0;
  if (uNearCount > 0.0) {
    vec3 sumLook = glass;
    float sumW = 1.0;
    float sumMirrors = 1.0;
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      bool clearNear = uNearLook[i].y > 0.5;
      float t = clearNear == (uTextured > 0.5) ? nearT[i] : (clearNear ? 0.0 : min(1.0, 2.0 * nearT[i]));
      float w = t / max(1.0 - t, 1e-4);
      vec3 look = clearNear ? mix(seenThrough, uNearTint[i].rgb, uNearTint[i].a) : mix(uSurface, uNearTint[i].rgb, 1.0 - edge * uEdgeClear) * topDim;
      sumLook += w * look;
      sumW += w;
      sumMirrors += w * uNearMirror[i].w;
    }
    glass = sumLook / sumW;
    // What it mirrors is shared the same way: towards tinted glass, which mirrors nothing, it fades
    // out. Each canvas mirrors its own picture of the surroundings, so the mirror fades out across
    // the bridge too, to nothing on the line: the middle of one body mirrors nothing anyway.
    mirrorShare = sumMirrors / sumW;
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      mirrorShare *= 1.0 - 4.0 * nearT[i] * (1.0 - nearT[i]);
    }
  }

  // Inner shading: just inside the rim, a wide band on the left, a deep ring.
  float up = clamp(-dir.y, 0.0, 1.0);
  float right = clamp(dir.x, 0.0, 1.0);
  float left = clamp(-dir.x, 0.0, 1.0);
  float down = clamp(dir.y, 0.0, 1.0);
  float inner = uInner * lit;
  float innerBand = smoothstep(bevel * -0.19, bevel * -0.024, dist);
  glass *= dim(1.0 - innerBand * (up + left * 0.6 + right * 0.3 + down * 0.15) * inner * 2.2);
  float deepBand = smoothstep(bevel * -0.73, bevel * -0.13, dist);
  glass *= dim(1.0 - deepBand * left * inner * 2.0);
  float hx = (dist + bevel * 0.45) / (bevel * 0.26);
  float ring = exp(-hx * hx);
  glass *= dim(1.0 - ring * (right * 0.9 + up * 0.5 + left * 0.4 + down * 0.3) * inner * 1.5);

  // Rim light + fresnel; leans a little towards the cursor when there is one.
  float fresnel = pow(clamp(1.0 - normal.z, 0.0, 1.0), 6.0);
  float rimW = max(uDevicePx * 1.1, scale) * uRimWidth;
  float rimLine = 1.0 - smoothstep(0.0, rimW * 1.6, abs(dist + rimW * 1.8));
  float fall = exp(-(ly / (30.0 * scale)) * (ly / (30.0 * scale)));
  float studio = right * right * fall * 0.9 + down * down * 0.2 + left * left * 0.55;
  float lightCos = dot(dir, lightDir);
  float facing = clamp(lightCos, 0.0, 1.0);
  float away = clamp(-lightCos, 0.0, 1.0);
  float aimed = facing * facing * 0.9 + away * away * 0.55;
  float lean = uLightMix * 0.4;
  float rimDir = mix(studio, aimed, lean);
  float front = mix(right, facing, lean);
  float back = mix(left, away, lean);
  // What this point of the glass mirrors. The bevel is a curved mirror: its very edge looks far
  // out, the way the rim faces there, and the look shortens with depth, down to nothing at the
  // band's inner end (uMirror.z). So a neighbour's picture is squeezed into the rim, deepest
  // where it is nearest and thinner as the rim turns away from it: a crescent on a round glass,
  // on a pill a band that tapers round the ends. Each point gathers a soft patch of the
  // surroundings (uSoft wide) at three places along its look, so the picture has no hard edge.
  // What the glass lies on is gathered the same way on the rim's inner side, as far in as the
  // look goes out (no further than the glass's shorter half): the mirror shows what differs from
  // that, so a picture the glass lies on is not taken for a neighbour. It counts once it differs
  // from the page's surface by more than a neighbour's colour can reach in through those soft
  // patches (uUnder: from where, and where in full): on a plain page it is the surface itself.
  float into = clamp(-dist / mirrorShape.x, 0.0, 1.0);
  float look = mirrorShape.y * (1.0 - into);
  vec2 rimAt = uCenter + local - dir * dist;
  vec2 across = vec2(-dir.y, dir.x) * mirrorShape.z * 0.7;
  bool mirrors = uMirror.x + uMirror.y > 0.0 && into < 1.0;
  float inside = min(uHalf.x, uHalf.y);
  vec3 seen = vec3(0.0);
  vec3 under = mirrors ? vec3(0.0) : uSurface;
  for (int i = 0; i < 3; i++) {
    float ahead = look * (0.4 + 0.3 * float(i));
    vec2 at = rimAt + dir * ahead;
    seen += (around(at, mirrorShape.z) * 0.4 + around(at + across, mirrorShape.z) * 0.3 + around(at - across, mirrorShape.z) * 0.3) * uSeen[i];
    if (mirrors) {
      vec2 below = rimAt - dir * min(ahead, inside);
      under += (around(below, mirrorShape.z) * 0.4 + around(below + across, mirrorShape.z) * 0.3 + around(below - across, mirrorShape.z) * 0.3) * uSeen[i];
    }
  }
  vec3 lies = abs(under - uSurface);
  under = mix(uSurface, under, smoothstep(uUnder.x, uUnder.y, max(max(lies.r, lies.g), lies.b)));
  // The light is white where it lands; the far side and the bottom are lit by what bounces back
  // from the surroundings, and take their colour (white from anything dark or grey).
  float seenMax = max(max(seen.r, seen.g), seen.b);
  vec3 bounce = mix(vec3(1.0), seen / max(seenMax, 1e-3), smoothstep(0.08, 0.5, seenMax) * uBounce.y);
  vec3 rimCol = mix(vec3(1.0), bounce, down * 0.6);
  rimCol = mix(rimCol, bounce * uBounce.x, back * 0.85);
  glass += rimCol * (rimLine * rimDir * uRim + fresnel * front * uFresnel * step(0.001, uRim)) * lit;

  // Reflection: the rim mirrors what differs from what the glass lies on (the page's surface, or
  // the picture under it). A neighbour of another colour shows on the rim that faces it; a darker
  // one dims it a little. What lies under the glass itself shows through it and is mirrored
  // nowhere: the tint covers the glass to its edge.
  // (uMirror: on the line, in the band inside it, that band's depth, the dimming. uSeen.w: the gain.)
  // much: how far what is seen differs from what is under; hue: that difference at full strength.
  vec3 differs = (seen - under) * uSeen.w;
  float much = max(max(abs(differs.r), abs(differs.g)), abs(differs.b));
  vec3 hue = differs / max(much, 1e-4);
  much = min(much, 1.0);
  // On the rim it is the rim light's own line, no thicker; the band begins inside that line.
  float band = pow(1.0 - into, uFall) * uMirror.y * smoothstep(0.0, rimW * 1.8, -dist);
  float mirror = min(lit * max(rimLine * uMirror.x, band), 1.0) * much * mirrorShare;
  // What it lacks of the colour under the glass is taken out of the glass; then the glass is
  // lifted towards the neighbour's colour: dark glass mirrors it on any page.
  glass *= 1.0 - max(-hue, 0.0) * mirror * uMirror.w;
  glass += max(clamp(under + hue, 0.0, 1.0) - glass, 0.0) * mirror;

  // Glow: light let in at one point, fading smoothly with distance. It brightens whatever glass
  // is near, evenly from the middle to the rim, a melted blob included (the halo is above),
  // unless the light is kept to the body (uGlowBlob: how much of it the blob takes).
  // Melted, the light of a press on a neighbour runs on into this side of the bridge.
  float glassL = max(dot(glass, vec3(0.2126, 0.7152, 0.0722)), 1e-4);
  float glowHere = glowAt * mix(uGlowBlob, 1.0, lit);
  if (uNearCount > 0.0) glowHere = glowHere * ownLight + glowNear;
  glass *= pow(glassL, 1.0 / (1.0 + glowHere)) / glassL;

  // Pointer light (LIGHT): white laid over the glass, strongest where the press landed and falling
  // off evenly to nothing at its radius. (uLight: its centre, its radius, how white.)
  float white = uLight.w > 0.0 ? uLight.w * max(1.0 - length(local - uLight.xy) / max(uLight.z, 1e-3), 0.0) : 0.0;
  if (uNearCount > 0.0) white = white * ownLight + lightNear;
  if (white > 0.0) glass = mix(glass, vec3(1.0), min(white, 1.0));

  // Caustic: warm light gathering inside the bottom edge.
  glass += vec3(1.0, 0.92, 0.86) * smoothstep(0.72, 0.98, depth) * down * uCaustic * lit;

  // Bordered body (outline buttons): a flat line just inside the edge.
  glass = mix(glass, lineColor, smoothstep(-lineWidth - aa, -lineWidth + aa, dist) * lineAlpha);
  // An outline on the very edge, over that line: what is left of the line shows just inside it.
  if (uOutlineWidth > 0.0) glass = mix(glass, uOutline.rgb, smoothstep(-uOutlineWidth - aa, -uOutlineWidth + aa, dist) * uOutline.a);
  // The light on a bezel's rim (Glisse's, as iOS draws it): a line brightest at the very edge
  // and gone 1.22px in, slightly bowed. A light from the upper left lights the left side and the
  // top, its echo the right side and the bottom; it fades out over the corners between and is a
  // little wider on the two it faces.
  if (uBezelShine > 0.0) {
    float toLight = abs(dir.x + dir.y);
    float along = max(-dist, 0.0) / (1.22 * uCssPx * sqrt(max(1.0, toLight)));
    if (along < 1.0) glass = mix(glass, vec3(1.0), uBezelShine * pow(min(1.0, toLight), 1.5) * (1.0 - pow(along, 1.5)));
  }
  // ...and the line of a blob with its own glass, in its own shade.
  glass = mix(glass, vec3(uBlobLine.w), smoothstep(-uBlobLine.x - aa, -uBlobLine.x + aa, dist) * uBlobLine.y * own);
  vec4 col = mix(outsideCol, vec4(clamp(glass, 0.0, 1.0), 1.0), mask * cover);
  // Front layer (selected labels) sits on the frosted pill and fades as the lens clears.
  vec4 fg = texture(uFront, gl_FragCoord.xy / uSize) * mask * cover * uFrost * step(0.5, uTextured);
  outColor = fg + col * (1.0 - fg.a);
}
`,Rr={uNearCount:"float",uDropCount:"float",uDrop:"vec3",uBlobShape:"vec2",uBlobNeck:"vec2",uBlobFade:"vec2",uFrostPass:"vec4",uFrostBlur:"float",uBezel:"vec4",uBezelShine:"float",uRadial:"vec2"},fa=o=>o.replace(/^uniform (\w+) ([^;]+);/gm,(a,n,t)=>{let d=t.split(",").map(f=>f.trim()).filter(f=>!(f in Rr));return d.length?`uniform ${n} ${d.join(", ")};`:""}).replace("out vec4 outColor;",()=>Object.entries(Rr).map(([a,n])=>`const ${n} ${a} = ${n}(0.0);
`).join("")+"out vec4 outColor;");function Cr(){let o=document.createElement("canvas"),a=o.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1});if(!a)return null;let n=(h,g)=>{let y=a.createShader(h);return y?(a.shaderSource(y,g),a.compileShader(y),y):null},t=n(a.VERTEX_SHADER,ca),d=n(a.FRAGMENT_SHADER,fa(ha)),f=a.createProgram();return!t||!d||!f?null:(a.attachShader(f,t),a.attachShader(f,d),a.linkProgram(f),{glCanvas:o,gl:a,compile:n,vs:t,fs:d,program:f})}var Mo,kr;function Lr(){return io!==void 0?Promise.resolve():kr??=new Promise(o=>{Mo=Cr();let a=Mo,n=a?.gl.getExtension("KHR_parallel_shader_compile"),t=()=>{!a||!n||a.gl.isContextLost()||a.gl.getProgramParameter(a.program,n.COMPLETION_STATUS_KHR)?o():setTimeout(t,50)};setTimeout(t,a&&!n?1500:0)}).finally(()=>{kr=void 0})}function ma(){let o=Mo??Cr();if(Mo=void 0,!o)return null;let{glCanvas:a,gl:n,compile:t,vs:d,fs:f,program:h}=o;if(!n.getProgramParameter(h,n.LINK_STATUS)){for(let e of[d,f])n.getShaderParameter(e,n.COMPILE_STATUS)||console.warn("[liquid-glass] shader failed to compile",n.getShaderInfoLog(e));return null}n.useProgram(h),n.bindBuffer(n.ARRAY_BUFFER,n.createBuffer()),n.bufferData(n.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),n.STATIC_DRAW);let g=n.getAttribLocation(h,"a");n.enableVertexAttribArray(g),n.vertexAttribPointer(g,2,n.FLOAT,!1,0,0);let y=()=>{let e=document.createElement("canvas");return{canvas:e,ctx:e.getContext("2d")}},S=e=>{n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,e?n.LINEAR_MIPMAP_LINEAR:n.LINEAR)},m=e=>{let r=n.createTexture();return n.bindTexture(n.TEXTURE_2D,r),n.texImage2D(n.TEXTURE_2D,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,new Uint8Array(4)),S(e),e&&n.generateMipmap(n.TEXTURE_2D),r},p=y(),v=(e,r,s,l)=>e.tex&&e.w===r&&e.h===s?(n.bindTexture(n.TEXTURE_2D,e.tex),!1):(e.tex&&n.deleteTexture(e.tex),e.tex=n.createTexture(),n.bindTexture(n.TEXTURE_2D,e.tex),S(l),n.texStorage2D(n.TEXTURE_2D,l?Math.floor(Math.log2(Math.max(r,s)))+1:1,n.RGBA8,r,s),e.w=r,e.h=s,!0),T=(e,r,s,l)=>{let u=r.width,c=r.height;if(v(e,u,c,s)&&(l=null),l&&p.ctx){let i=Math.min(u,Math.max(p.canvas.width,l.w)),M=Math.min(c,Math.max(p.canvas.height,l.h));(p.canvas.width!==i||p.canvas.height!==M)&&(p.canvas.width=i,p.canvas.height=M),l={x:Math.min(l.x,u-i),y:Math.min(l.y,c-M),w:i,h:M};let R=p.ctx;R.globalCompositeOperation="copy",R.imageSmoothingEnabled=!1,R.drawImage(r,l.x,l.y,l.w,l.h,0,0,l.w,l.h),n.texSubImage2D(n.TEXTURE_2D,0,l.x,c-l.y-l.h,n.RGBA,n.UNSIGNED_BYTE,p.canvas)}else l=null,n.texSubImage2D(n.TEXTURE_2D,0,0,0,n.RGBA,n.UNSIGNED_BYTE,r);return s&&n.generateMipmap(n.TEXTURE_2D),l??null},F=y(),_=y();if(!F.ctx||!_.ctx)return null;let Q=12,ee=new Map,N=0,x=(e,r)=>{let s=y();return s.canvas.width=e,s.canvas.height=r,s},E=(e,r,s,l)=>{let u=`${e}x${r}|${s}x${l}`,c=ee.get(u);if(!c){if(ee.size>=Q){let i="",M=1/0;for(let[A,W]of ee)W.used<M&&([i,M]=[A,W.used]);let R=ee.get(i);for(let A of R?[R.back,R.front]:[])A&&(A.canvas.width=A.canvas.height=0);ee.delete(i)}ee.set(u,c={back:x(e,r),front:null,used:0})}return s&&!c.front&&(c.front=x(s,l)),c.used=++N,c},V={most:2},P=(e,r)=>{let s=e.refraction;if(!s||e.blob?.material||ce(s.blurMix??1)<1)return 0;let l=Math.max(0,s.blur??0)*Math.min(1,Math.max(.05,e.tune?.frostEdge??1))*r;return l>0?ce(Math.floor(Math.log2(l*.8)-.5),0,V.most):0},J=new Map,j=y();if(!j.ctx)return null;let pe=[],xe=new Map,be=.5,de=new Set,Se=.25,Le=2,ie=document.createElement("canvas"),le=ie.getContext("2d",{willReadFrequently:!0}),Ae=e=>{if(!le)return null;let r=Math.max(1,Math.round(e.width*Se)),s=Math.max(1,Math.round(e.height*Se));return(ie.width<r||ie.height<s)&&(ie.width=Math.max(ie.width,r),ie.height=Math.max(ie.height,s)),le.globalCompositeOperation="copy",le.imageSmoothingQuality="high",le.drawImage(e,0,0,e.width,e.height,0,0,r,s),le.getImageData(0,0,r,s).data},Pe=(e,r)=>{if(e.length!==r.length)return!0;for(let s=0;s<e.length;s++)if(Math.abs(e[s]-r[s])>Le)return!0;return!1},ge,Me=()=>{if(ge!==void 0)return ge;ge=null;let e=t(n.FRAGMENT_SHADER,da),r=n.createProgram(),s=n.createFramebuffer();return!e||!r||!s||(n.attachShader(r,d),n.attachShader(r,e),n.bindAttribLocation(r,g,"a"),n.linkProgram(r),!n.getProgramParameter(r,n.LINK_STATUS))?null:(n.useProgram(r),n.uniform1i(n.getUniformLocation(r,"uWas"),4),n.uniform1i(n.getUniformLocation(r,"uNext"),5),n.useProgram(h),ge={program:r,at:n.getUniformLocation(r,"uMix"),fbo:s,sure:!1})},$e=e=>{[e.pic,e.next]=[e.next,e.pic],e.since=0},mt=(e,r,s,l)=>{let u=Me();if(!u)return $e(e);if(n.activeTexture(n.TEXTURE4),n.bindTexture(n.TEXTURE_2D,e.was.tex),n.activeTexture(n.TEXTURE5),n.bindTexture(n.TEXTURE_2D,e.next.tex),n.activeTexture(n.TEXTURE2),v(e.pic,e.w,e.h,!0),n.bindFramebuffer(n.FRAMEBUFFER,u.fbo),n.framebufferTexture2D(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,e.pic.tex,0),!u.sure&&(u.sure=!0,n.checkFramebufferStatus(n.FRAMEBUFFER)!==n.FRAMEBUFFER_COMPLETE))return n.bindFramebuffer(n.FRAMEBUFFER,null),ge=null,$e(e);n.viewport(0,0,e.w,e.h),n.useProgram(u.program),n.uniform4f(u.at,e.dx,e.dy,r,0),n.drawArrays(n.TRIANGLES,0,3),n.bindFramebuffer(n.FRAMEBUFFER,null),n.useProgram(h),n.viewport(0,0,s,l),n.generateMipmap(n.TEXTURE_2D)},pt=400,k=2e3,X=!1,Y=!1,K={back:m(!0),front:m(!1)};n.activeTexture(n.TEXTURE3),n.bindTexture(n.TEXTURE_2D,K.front),n.activeTexture(n.TEXTURE0);let Te=120,te={reach:48,after:600};n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!0),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),n.uniform1i(n.getUniformLocation(h,"uBack"),0),n.uniform1i(n.getUniformLocation(h,"uFront"),1),n.uniform1i(n.getUniformLocation(h,"uAround"),2);let re={area:15e4,sigma:5,texel:2.5,most:3};n.uniform1i(n.getUniformLocation(h,"uFrostPic"),3);let Qe=n.getUniformLocation(h,"uFrostPass"),se=0,ke={tex:null,fbo:null,w:0,h:0,broken:!1},xt=(e,r)=>{if(ke.broken)return!1;if(ke.tex&&ke.w>=e&&ke.h>=r)return!0;let s=Math.max(ke.w,e),l=Math.max(ke.h,r);return ke.tex&&n.deleteTexture(ke.tex),ke.tex=n.createTexture(),n.activeTexture(n.TEXTURE3),n.bindTexture(n.TEXTURE_2D,ke.tex),S(!1),n.texStorage2D(n.TEXTURE_2D,1,n.RGBA8,s,l),ke.fbo??=n.createFramebuffer(),n.bindFramebuffer(n.FRAMEBUFFER,ke.fbo),n.framebufferTexture2D(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ke.tex,0),ke.broken=n.checkFramebufferStatus(n.FRAMEBUFFER)!==n.FRAMEBUFFER_COMPLETE,n.bindFramebuffer(n.FRAMEBUFFER,null),ke.w=s,ke.h=l,!ke.broken},yt=new Map,Gt=e=>(yt.has(e)||yt.set(e,n.getUniformLocation(h,e)),yt.get(e)??null),Ie=[],Ye=[],Et=[],B=(e,r,s,l,u)=>{Ye.push(e),Et.push(s===void 0?1:l===void 0?2:u===void 0?3:4),Ie.push(r,s??0,l??0,u??0)},Jt=new Map,Wt=()=>{for(let e=0;e<Ye.length;e++){let r=e*4,s=Ie[r],l=Ie[r+1],u=Ie[r+2],c=Ie[r+3],i=Jt.get(Ye[e]);if(i&&i[0]===s&&i[1]===l&&i[2]===u&&i[3]===c)continue;i?[i[0],i[1],i[2],i[3]]=[s,l,u,c]:Jt.set(Ye[e],i=[s,l,u,c]);let M=Gt(Ye[e]);Et[e]===1?n.uniform1f(M,s):Et[e]===2?n.uniform2f(M,s,l):Et[e]===3?n.uniform3f(M,s,l,u):n.uniform4f(M,s,l,u,c)}},Zt=new WeakMap,ot=new Set,un=window.matchMedia("(prefers-reduced-motion: reduce)"),Nt=!1,Xt=document.createElement("canvas");Xt.width=Xt.height=1;let Qt=Xt.getContext("2d",{willReadFrequently:!0}),he=/^(?:#[0-9a-f]{3,8}|(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch|color)\([^()]*\)|black|white|transparent)$/i,vt=new Map,kn=e=>{if(!Qt)return[1,1,1,1];let r=he.test(e)&&!/currentcolor/i.test(e),s=r?vt.get(e):void 0;if(s)return[s[0],s[1],s[2],s[3]];let l=document.createElement("span");l.style.color=e,document.body.appendChild(l);let u=getComputedStyle(l).color;l.remove(),Qt.clearRect(0,0,1,1),Qt.fillStyle=u,Qt.fillRect(0,0,1,1);let[c,i,M,R]=Qt.getImageData(0,0,1,1).data;return r&&(vt.size>400&&vt.clear(),vt.set(e,[c/255,i/255,M/255,R/255])),[c/255,i/255,M/255,R/255]},C={x:0,y:0,active:!1,moved:!1,mix:0},O={x:0,y:0,over:null,id:-1},z=new Map,oe=!1,w=e=>e.canvas.parentElement,et=e=>!!e.blob&&Math.abs(O.x-(e.sx-e.bodyX+e.blob.x))<=e.blob.hx&&Math.abs(O.y-(e.sy+e.blob.y))<=e.blob.hy,De=(e,r)=>{if((Math.abs(O.x-r.sx)>r.hx||Math.abs(O.y-r.sy)>r.hy)&&!et(r))return!1;if(r.free)return!0;let s=w(e);return!!s&&O.over instanceof Node&&s.contains(O.over)&&!s.matches(':disabled, [data-disabled], [aria-disabled="true"]')},Ue=e=>{let r=w(e);for(let[s,l]of z){let u=w(s);if(s!==e&&!l.free&&s.visible&&r&&u&&u!==r&&r.contains(u)&&De(s,l))return!1}return!0},Ge=(e,r,s)=>{let l=z.get(e);if(!l)return!1;let u=l.press||l.key,c=bt.on&&u?bt.press:0;if(s){let i=l.glow.x!==c;return l.glow.x=c,l.glow.v=0,i}return wt(l.glow,c,u?{omega:2*Math.PI/Math.max(bt.rise,.01),zeta:ce(1-bt.riseBounce,.05,1)}:{omega:2*Math.PI/Math.max(bt.fade,.01),zeta:1},r)},qe=":is([role=option],[role=menuitem],[data-glass-item],[data-glass-pick])",we=new Map,st=(e,r=!1)=>{if(r)return{...st(e),...ia};if(e<=0)return so;if(e>=1)return Uo;let s={...so};for(let l of Object.keys(s))s[l]=Ze(so[l],Uo[l],e);return s},He=(e,r,s,l,u,c=!1,i=!1)=>{let M=w(e);if(!M)return null;let R=we.get(e);R||we.set(e,R={glow:{x:0,v:0},spread:{x:0,v:0},x:0,y:0,hold:0,level:0,small:0,height:0,by:-1,key:!1,choice:!1,halo:!1,brief:!1});let A=M.getBoundingClientRect();R.glow.x<.08&&(R.spread.x=R.spread.v=0),R.x=r===void 0?0:ce(r-(A.left+A.width/2),-A.width/2,A.width/2),R.y=s===void 0?0:ce(s-(A.top+A.height/2),-A.height/2,A.height/2),R.choice=!!l,R.halo=c,R.brief=i,R.height=(l??u??M).offsetHeight,R.small=l?0:1-vo(2,2.4,(u??M).offsetWidth/Math.max(R.height,1));let W=st(R.small,R.brief);return R.level=Math.min(Math.max(R.glow.x,0)+(l?W.select:1),W.stack),R.hold=W.hold,Ne(),R},$t=(e,r,s)=>{let l=we.get(e);if(!l)return!1;if(s){let A=l.glow.x!==0;return l.glow.x=l.glow.v=l.spread.x=l.spread.v=l.hold=0,A}let u=l.by!==-1||l.key||l.hold>0,c=l.hold>0;l.hold=Math.max(0,l.hold-r);let i=st(l.small,l.brief),M=wt(l.glow,u?l.level:0,{omega:u?i.riseSpeed:i.fadeSpeed,zeta:1},r),R=wt(l.spread,u||l.glow.x>.004?1:0,{omega:i.spreadSpeed,zeta:1},r);return c||M||R&&l.glow.x>.004},dt=e=>{let r=we.get(e);if(!r||r.glow.x<=.004)return;let s=st(r.small,r.brief),l=Math.max(.5,e.grow??1),u=ce(r.spread.x),c=r.choice?s.selectReach+s.selectSpread*u:s.reach+s.spread*u;return{x:r.x/l,y:r.y/l,r:r.height*c,amount:Math.max(0,r.glow.x)*s.amount,blob:1,halo:r.halo?{around:"body",amount:s.halo}:void 0}},Ve=new Map,Mt=e=>{let r=Ve.get(e);return r||Ve.set(e,r={x:{x:0,v:0},y:{x:0,v:0},by:null,driftX:0,driftY:0,own:null,moved:"",scaled:""}),r},Bt=(e,r)=>{let s=e.getBoundingClientRect();return{x:s.left+s.width/2-r.x.x,y:s.top+s.height/2-r.y.x}},lt=(e,r)=>{r.by=null,e.held=!1},Rt=(e,r,s)=>{let l=Ve.get(e);if(!l&&e.grow===void 0)return!1;let u=w(e);if(!u)return!1;let c=l??Mt(e);c.by&&(e.pull!==!0||!_e.on)&&lt(e,c);let i=1,M=1,R=!1;if(s)c.x.x=c.x.v=c.y.x=c.y.v=c.driftX=c.driftY=0;else if(c.by||c.x.x!==0||c.y.x!==0||c.x.v!==0||c.y.v!==0||c.driftX!==0||c.driftY!==0){let Ce=Math.max(u.offsetWidth,1),U=Math.max(u.offsetHeight,1),H=Math.max(Ce,U),ae=H<=_e.smallUntil,me=0,ue=0,Z=c.by;if(Z){let ze=Bt(u,c),yn=ae?Z.nowX-Z.x-(ze.x-Z.cx):Z.nowX-ce(Z.nowX,ze.x-Ce/2,ze.x+Ce/2),vn=ae?Z.nowY-Z.y-(ze.y-Z.cy):Z.nowY-ce(Z.nowY,ze.y-U/2,ze.y+U/2),to=ae?_e.smallReach+_e.smallReachPerPx*H:Math.min(_e.reachMax,_e.reach+_e.reachPerPx*H);me=Tr(yn,to,_e.resistance),ue=Tr(vn,to,_e.resistance),r>0&&(c.driftX+=((ze.x-Z.lastX)/r-c.driftX)*Math.min(1,r*_e.driftIn),c.driftY+=((ze.y-Z.lastY)/r-c.driftY)*Math.min(1,r*_e.driftIn)),Z.lastX=ze.x,Z.lastY=ze.y}else c.driftX=Math.abs(c.driftX)<1?0:c.driftX*Math.exp(-r*_e.driftOut),c.driftY=Math.abs(c.driftY)<1?0:c.driftY*Math.exp(-r*_e.driftOut);let We=Z?{omega:2*Math.PI/(_e.follow+_e.followPerPx*Z.size),zeta:1}:{omega:2*Math.PI/_e.release,zeta:1-_e.releaseBounce},kt=wt(c.x,me,We,r),rt=wt(c.y,ue,We,r),St=ae?_e.smallStretchMax:_e.stretchMax,ut=(ze,yn,vn)=>Math.min(St,_e.stretch*Math.abs(ze.x)/yn+_e.stretchPerSpeed*Math.abs(ze.v)+_e.stretchPerDrift*Math.abs(vn)),Ct=ut(c.x,Ce,c.driftX),At=ut(c.y,U,c.driftY);i=(1+Ct)/Math.sqrt(1+At),M=(1+At)/Math.sqrt(1+Ct),R=!!Z||kt||rt||c.driftX!==0||c.driftY!==0}let A=Math.abs(c.x.x)>.01||Math.abs(c.y.x)>.01,W=`${c.x.x.toFixed(3)}px`,D=`${c.y.x.toFixed(3)}px`,b=A?c.own?`calc(${c.own[0]} + ${W}) calc(${c.own[1]??"0px"} + ${D})`:`${W} ${D}`:"",I=e.grow??1,$=Math.abs(i-1)<1e-4&&Math.abs(M-1)<1e-4,G=$?I===1?"":I.toFixed(4):`${(I*i).toFixed(5)} ${(I*M).toFixed(5)}`;(b!==c.moved||G!==c.scaled)&&(R=!0),b!==c.moved&&(u.style.translate=c.moved=b),G!==c.scaled&&(u.style.scale=c.scaled=G);let ye=e.pulled??(e.pulled={x:0,y:0,sx:1,sy:1});return ye.x=A?c.x.x:0,ye.y=A?c.y.x:0,ye.sx=$?1:i,ye.sy=$?1:M,R},Ee=e=>{let r=C.x-e.screenX,s=C.y-e.screenY,l=Math.hypot(r,s),u=e.cursorLight?C.mix:0;return{aim:u>0&&l>.5?Math.round(Math.atan2(s,r)*(360/Math.PI))*Math.PI/360:-Math.PI/2,mix:u}},On=(e,r)=>{let s=bt.on&&r.pointerLight!==!1?ce(e.glow.x):0;if(s<=0)return null;let l=.2126*r.surface[0]+.7152*r.surface[1]+.0722*r.surface[2],u=e.onBlob&&e.blob?Math.max(e.blob.hx,e.blob.hy):Math.max(r.hx,r.hy),c=ce(bt.size*2*u,bt.sizeMin,Math.max(bt.sizeMin,bt.sizeMax));return[e.x,e.y,c,s*ce(Ze(bt.strengthDark,bt.strength,vo(.25,.6,l)))]},en=4,cn=Array.from({length:en},(e,r)=>["uNear","uNearShape","uNearTint","uNearLine","uNearLook","uNearShade","uNearMirror","uNearGlow","uNearLight"].map(s=>`${s}[${r}]`)),Kn=Array.from({length:en},(e,r)=>`uNearPair[${r}]`),Yt=cn[0].length*4+2,zn=e=>e.refraction?e.strength*Math.max(0,e.tune?.mirror??1)*ce((1-e.refraction.frost)/.4):0,Wn=e=>{let r=e.reflection?ce(e.reflection.height*Re.reach,Re.reachMin,Math.max(Re.reachMin,Re.reachMax)):0;return{deep:Math.max(.01,Re.depth)*Math.max(1,Math.min(e.hx,e.hy,r||1/0)),reach:zn(e)>0&&e.reflection?r:0,soft:Math.max(0,Re.soft)*r}},tt=new Map,ht=new Set,dn=!1,fo=(e,r)=>{let s=w(e);if(!s||!r||r.width<2||r.height<2)return null;let l=r.scale&&r.scale>0?r.scale:1,u=Math.max(0,Math.min(r.radius,r.hx-.5,r.hy-.5)),c=r.refraction?(r.band??0)*r.unit:0;return{v:e,m:r,host:s,g:l,sx:r.screenX,sy:r.screenY,x:r.screenX+r.bodyX*l,y:r.screenY,hx:Math.max(r.hx,.5*r.unit)*l,hy:Math.max(r.hy,.5*r.unit)*l,r:u*l,fr:Math.min(Math.max(u,c),Math.max(0,Math.min(r.hx,r.hy)-.5))*l,rest:ua*r.unit*l,du:r.unit*l}},Jn=e=>Number.parseInt(getComputedStyle(e).zIndex)||0,Lo=(e,r,s,l,u)=>{let c=1/e.du,i=r.m,M=i.refraction,R=i.border?Math.max(0,i.borderWidth??1):0,A=i.border??i.color;u.push((r.x-e.sx)*c,(r.y-e.sy)*c,r.hx*c,r.hy*c),u.push(r.r*c,r.fr*c,Math.max(s*c,.001),Math.max(i.bevel,2)*r.du*c),u.push(i.color[0],i.color[1],i.color[2],M?ce(M.frost):0),u.push(A[0],A[1],A[2],R>0?ce(i.borderAlpha??1):0),u.push((M?.refract??0)*r.du*c,M?1:0,R*r.g*c,Ee(i).aim),u.push(i.shadow*i.strength,i.shadowSoftness*r.du*c,i.shadowOffset*r.du*c,r.du*c);let W=Wn(i),D=zn(e.m);u.push(W.deep*r.g*c,W.reach*r.g*c,W.soft*r.g*c,D>0?zn(i)/D:0);let b=i.glow??dt(r.v);b?u.push((r.sx+b.x*r.g-e.sx)*c,(r.sy+b.y*r.g-e.sy)*c,b.r*r.g*c,Math.max(0,b.amount)):u.push(0,0,1,0);let I=z.get(r.v),$=I?On(I,i):null;$?u.push((r.sx+$[0]*r.g-e.sx)*c,(r.sy+$[1]*r.g-e.sy)*c,$[2]*r.g*c,$[3]):u.push(0,0,1,0);let[G,ye]=[Jn(e.host),Jn(r.host)];u.push((G!==ye?ye>G:e.host.compareDocumentPosition(r.host)&Node.DOCUMENT_POSITION_FOLLOWING)?1:0,l)},Zn=e=>{let r=[],s=new Set;for(let i of ot){if(i.button!==!0||!i.visible)continue;s.add(i);let M=e.get(i);M===void 0&&e.set(i,M=i.lens(!1));let R=fo(i,M);R&&r.push(R)}ht=s;let l=new Set,u=new Set,c=new Set;for(let i of r){let M=[];for(let b of r){if(b===i||i.host.contains(b.host)||b.host.contains(i.host))continue;let I=la(Math.min(i.rest,b.rest));if(I<=0)continue;let $=Math.max(Math.abs(b.x-i.x)-i.hx-b.hx,Math.abs(b.y-i.y)-i.hy-b.hy),G=I*(1-vo(.5,1,$/I));G>.05&&M.push({b,gap:$,k:G,join:(1-vo(I/4,I/2,$))*ce(Kt.light)})}M.sort((b,I)=>b.gap-I.gap);let R=[],A=[];for(let{b,k:I,join:$}of M.slice(0,en))Lo(i,b,I,$,R),A.push(b.host);let W=tt.get(i.v);((W?.length??0)!==R.length||R.some((b,I)=>b!==W[I]))&&l.add(i.v),R.length?(tt.set(i.v,R),c.add(i.v)):tt.delete(i.v);let D=i.v.near??[];(D.length!==A.length||A.some(b=>!D.includes(b)))&&(i.v.near=A.length?A:void 0,u.add(i.v))}for(let i of[...tt.keys()])c.has(i)||(tt.delete(i),l.add(i));return{changed:l,regrouped:u}},Xn={grain:32,most:.85},mo=(e,r,s,l,u,c)=>{let i=r.refraction;if(!i?.part||c||(i.blur??0)>0||(i.radial??0)>0||i.bezel&&i.bezel.depth>0||i.magnify<=-1||r.blob||r.droplet&&r.droplet.r>0||r.droplets?.length||e.button===!0&&Kt.on&&tt.get(e)?.length)return null;let M=r.unit,R=i.magnify>=0?1:1/(1+i.magnify),A=Math.max(r.hx,M/2)+2,W=Math.max(r.hy,M/2)+2,D=Math.abs(i.refract)*(1+.35*Math.abs(i.dispersion))*M,b=Math.max(i.blurCenter,i.blurEdge)+Math.log2(Math.max(M*s/2.27,.001)),I=2**(Math.ceil(Math.max(b,0))+2)+4,$=(H,ae,me)=>{let ue=Math.max(0,Math.floor(ce(H*s,0,me)-I)),Z=Math.min(me,Math.ceil(ce(ae*s,0,me)+I)),We=Math.min(me,Math.ceil((Z-ue)/Xn.grain)*Xn.grain);return[Math.max(0,Math.min(ue,me-We)),We]},[G,ye]=$(r.cx+Math.min(0,R*(r.bodyX-A))-D,r.cx+Math.max(0,R*(r.bodyX+A))+D,l),[Ce,U]=$(r.cy-R*W-D,r.cy+R*W+D,u);return ye*U<Xn.most*l*u?{x:G,y:Ce,w:ye,h:U}:null},po=(e,r)=>!e||!!r&&e.x<=r.x&&e.y<=r.y&&e.x+e.w>=r.x+r.w&&e.y+e.h>=r.y+r.h,hn={pad:3,most:.85},tn=(e,r,s,l,u,c)=>{if(u||c||e.blob||e.droplet&&e.droplet.r>0||e.droplets?.length)return null;let i=e.unit,M=Math.max(e.hx/i,.5),R=Math.max(e.hy/i,.5),A=M,W=R,D=R;if(e.shadow*e.strength>0){let H=e.shadowSoftness,ae=e.shadowOffset;if(!(H>0)||!Number.isFinite(ae))return null;A=M+1.5*H,W=R+Math.max(0,H-ae,1.5*H-1.6*ae),D=R+Math.max(0,H+ae,1.5*H+1.6*ae)}let b=i*r,I=(e.cx+e.bodyX)/i,$=e.cy/i,G=Math.max(0,Math.floor((I-A)*b)-hn.pad),ye=Math.min(s,Math.ceil((I+A)*b)+hn.pad),Ce=Math.max(0,Math.floor(($-W)*b)-hn.pad),U=Math.min(l,Math.ceil(($+D)*b)+hn.pad);return ye>G&&U>Ce&&(ye-G)*(U-Ce)<hn.most*s*l?{x:G,y:Ce,w:ye-G,h:U-Ce}:null},Un=(e,r,s,l,u=!1,c=!1)=>{let i=l!==void 0?l:e.lens(r),M=Zt.get(e);if(M||Zt.set(e,M={sent:[],box:""}),!i||i.width<2||i.height<2){e.ctx.clearRect(0,0,e.canvas.width,e.canvas.height),M.sent.length=0;return}let R=`${i.left}|${i.top}|${i.width}|${i.height}`;if(R!==M.box){M.box=R;let L=e.canvas.style;L.left=`${i.left}px`,L.top=`${i.top}px`,L.width=`${i.width}px`,L.height=`${i.height}px`}let A=Math.min(window.devicePixelRatio||1,2),W=Math.max(2,Math.round(i.width*A)),D=Math.max(2,Math.round(i.height*A));(e.canvas.width!==W||e.canvas.height!==D)&&(e.canvas.width=W,e.canvas.height=D,M.sent.length=0);let b=i.unit,I=i.refraction,$=!0,G,ye,Ce=!!I&&I.paint.length>1,U=P(i,A),H=I?.part?mo(e,i,A,W,D,U):null;if(I){G=J.get(e),G||J.set(e,G={back:{tex:null,w:0,h:0},front:{tex:null,w:0,h:0},w:0,h:0,skip:0,at:0,held:null,near:-1/0});let L=performance.now(),gt=G.w===W&&G.h===D&&G.skip===U,ft=po(G.held,H);C.active&&Math.abs(C.x-i.screenX)<=i.width/2+te.reach&&Math.abs(C.y-i.screenY)<=i.height/2+te.reach&&(G.near=L);let Lt=c&&L-G.near>te.after;if($=!s&&gt&&ft&&(u||Lt||L-G.at<Te),!$){let Ht=U?Math.max(2,Math.ceil(W/2**U)):W,_t=U?Math.max(2,Math.ceil(D/2**U)):D,nt=E(Ht,_t,Ce?W:0,Ce?D:0);nt.back.ctx.setTransform(1,0,0,1,0,0),nt.back.ctx.clearRect(0,0,Ht,_t),U?nt.back.ctx.setTransform(Ht/i.width,0,0,_t/i.height,0,0):nt.back.ctx.setTransform(A,0,0,A,0,0),Ce&&nt.front&&(nt.front.ctx.setTransform(1,0,0,1,0,0),nt.front.ctx.clearRect(0,0,W,D),nt.front.ctx.setTransform(A,0,0,A,0,0)),$=I.paint(nt.back.ctx,(nt.front??_).ctx)===!1&&gt&&ft,$||(ye=nt,G.w=W,G.h=D,G.skip=U,G.at=L)}}Ie.length=Ye.length=Et.length=0;let ae=I?ce((1-I.frost)/.4):0,me=i.strength*Math.max(0,i.tune?.mirror??1)*ae,ue=me>.001?i.reflection:void 0;if(r&&i.reflection&&!ue){let L=xe.get(e);L&&(L.due=!0)}let Z,We=!1,kt,rt=-1;if(ue){let L=xe.get(e);L||(Re.fade>0&&Me(),xe.set(e,L={pic:{tex:null,w:0,h:0},was:{tex:null,w:0,h:0},next:{tex:null,w:0,h:0},since:0,over:0,even:!1,dx:0,dy:0,glance:null,w:0,h:0,at:0,left:0,top:0,reach:0,due:!0,timer:0,busy:!1})),kt=L;let gt=L,ft=ce(ue.height*Re.reach,Re.reachMin,Math.max(Re.reachMin,Re.reachMax)),Lt=Math.max(2,Math.ceil((i.width+2*ft)*be)),Ht=Math.max(2,Math.ceil((i.height+2*ft)*be)),_t=performance.now();if((r||ue.live&&s||L.w!==Lt||L.h!==Ht||L.reach!==ft)&&(L.due=!0),!(L.due&&L.w&&e.around==="moving"&&!ue.live)){if(L.due&&L.w&&X&&!ue.live&&_t-L.at<k)L.busy=!0;else if(L.due&&L.w&&_t-L.at<pt)L.timer||(L.timer=window.setTimeout(()=>{gt.timer=0,xe.get(e)===gt&&(e.repaint=!0,Ne())},pt-(_t-L.at)));else if(L.due){L.due=!1,(j.canvas.width!==Lt||j.canvas.height!==Ht)&&(j.canvas.width=Lt,j.canvas.height=Ht);let nt=j.ctx;nt.setTransform(1,0,0,1,0,0),nt.clearRect(0,0,Lt,Ht),nt.setTransform(be,0,0,be,ft*be,ft*be),ue.paint(nt,ft),Z=L,L.since&&_t-L.since>=L.over&&$e(L);let ar=Math.max(0,ue.live?Math.min(Re.fade,pt):Re.fade),sr=L.pic.tex!==null&&L.w===Lt&&L.h===Ht&&L.reach===ft,Fo=ar>0?Ae(j.canvas):null;sr&&Fo&&L.glance&&Pe(Fo,L.glance)&&Me()?(We=!0,L.since=_t,L.over=ar,L.even=!!ue.live,L.dx=(i.left-L.left)*be/Lt,L.dy=-(i.top-L.top)*be/Ht):sr||(L.since=0),L.glance=Fo,L.w=Lt,L.h=Ht,L.at=_t,L.left=i.left,L.top=i.top,L.reach=ft,pe.push(L),$=!1}}if(L.since){$=!1;let nt=(_t-L.since)/L.over;rt=nt>=1?1:L.even?nt:.5-.5*Math.cos(Math.PI*nt),nt<1&&de.add(e)}B("uAroundBox",(L.left-i.left-L.reach)/b,(L.top-i.top-L.reach)/b,L.w/be/b,L.h/be/b),B("uAroundScale",be*b),B("uReach",ft/b)}else B("uAroundBox",0,0,1,1),B("uAroundScale",1),B("uReach",0);B("uTextured",I?1:0),B("uRefract",I?.refract??0),B("uMag",I?.magnify??0),B("uDisp",I?.dispersion??0),B("uBlurCenter",I?.blurCenter??0),B("uBlurEdge",I?.blurEdge??0),B("uBlurShift",Math.log2(Math.max(b*A/2.27,.001))),B("uFrost",I?.frost??0),B("uBackSkip",U),B("uFrostBlur",Math.max(0,I?.blur??0)/b),B("uFrostMix",ce(I?.blurMix??1));let St=Math.max(0,I?.radial??0);B("uRadial",St*window.innerWidth/b,St*window.innerHeight/b);let ut=I?.bezel&&I.bezel.depth>0?I.bezel:void 0;B("uBezel",ut?ut.depth/b:0,ut?ut.bend/b:0,ut?ce(ut.zoom??1,.25,8):1,ut?Math.max(0,ut.split??0):0),B("uBezelShine",ut?ce(ut.shine??0):0),B("uCssPx",1/b),B("uSize",W,D),B("uRoom",Math.max(0,i.room?.x??0)*A,Math.max(0,i.room?.top??0)*A),B("uUnit",b*A),B("uDevicePx",1/(b*A)),B("uCenter",i.cx/b,i.cy/b),B("uHalf",Math.max(i.hx/b,.5),Math.max(i.hy/b,.5));let Ct=Math.max(0,Math.min(i.radius,i.hx-.5,i.hy-.5)/b);B("uRadius",Ct);let At=I?ut?ut.depth/b:i.band??0:0;B("uBand",At);let ze=L=>Math.min(Math.max(L,At),Math.max(0,(Math.min(i.hx,i.hy)-.5)/b));B("uFieldRadius",ze(Ct));let[yn,vn,to,Zo]=i.corners?i.corners.map(L=>Math.max(0,Math.min(L,i.hx-.5,i.hy-.5)/b)):[Ct,Ct,Ct,Ct];B("uCorners",yn,vn,to,Zo),B("uFieldCorners",ze(yn),ze(vn),ze(to),ze(Zo)),B("uBodyX",i.bodyX/b),B("uDrop",(i.droplet?.x??0)/b,(i.droplet?.r??0)/b,(i.droplet?.k??0)/b);let $n=i.droplets,Qo=$n?Math.min(Er.length,$n.length):0;B("uDropCount",Qo);for(let L=0;L<Qo;L++)B(Er[L],$n[L].x/b,$n[L].y/b,$n[L].r/b,$n[L].k/b);let ct=i.blob;B("uBlob",(ct?.x??0)/b,(ct?.y??0)/b,(ct?.hx??0)/b,(ct?.hy??0)/b),B("uBlobShape",(ct?.r??0)/b,(ct?.k??0)/b),B("uBlobNeck",(ct?.neck?.x??0)/b,(ct?.neck?.w??0)/b),B("uBlobFade",ct?.fade?.amount??0,ct?.fade?.reach??.5);let qt=ct?.material;B("uBlobMat",ce(qt?.frost??0),Math.max(0,qt?.blur??0)/b,Math.max(.05,qt?.bendCurve??1.6),.35*Math.max(.05,qt?.bendDepth??1)),B("uBlobLine",Math.max(0,qt?.borderWidth??0)/b,ce(qt?.borderAlpha??0),qt?1:0,ce(qt?.borderShade??1));let Bo=qt?.color??i.color;B("uBlobLook",Bo[0],Bo[1],Bo[2],Math.max(0,qt?.saturation??i.tune?.saturation??1)),B("uBevel",Math.max(i.bevel,2));let It=i.tune??{};B("uRim",.55*i.strength*(It.rim??1)),B("uCaustic",.08*i.strength*(It.caustic??1)),B("uInner",.1*i.strength*(It.inner??1)),B("uTopRefl",.3*i.strength*(It.reflection??1)),B("uTopBase",.02*i.strength*(It.reflection??1)),B("uRimWidth",Math.max(.05,It.rimWidth??1)),B("uFresnel",.02*(It.fresnel??1));let er=i.reflection?ce(i.reflection.height*Re.reach,Re.reachMin,Math.max(Re.reachMin,Re.reachMax)):0,Kr=Math.max(.01,Re.depth)*Math.max(1,Math.min(i.hx,i.hy,er||1/0))/b;B("uMirror",ce(Re.line)*me,Re.band*me,Kr,ce(Re.dim)),B("uSoft",Math.max(0,Re.soft)*er/b);let Ao=Math.max(Re.near+Re.mid+Re.far,.001);B("uSeen",Re.near/Ao,Re.mid/Ao,Re.far/Ao,Math.max(0,Re.gain)),B("uBounce",Math.max(0,Re.bounce),ce(Re.tint)*ae),B("uFall",Math.max(.05,Re.fall)),B("uUnder",Math.max(0,Re.under),Math.max(Re.under+.001,Re.underFull)),B("uBendCurve",Math.max(.05,It.bendCurve??1.6)),B("uEdgeBand",.35*Math.max(.05,It.bendDepth??1)),B("uSaturation",Math.max(0,It.saturation??1)),B("uFrostEdge",Math.max(.05,It.frostEdge??1)),B("uShadow",i.shadow*i.strength),B("uShadowSoft",i.shadowSoftness),B("uShadowOffset",i.shadowOffset),B("uShadowFlush",i.shadowFlush?1:0),B("uSurface",...i.surface),B("uColor",...i.color),B("uEdgeClear",i.edgeClear),B("uBorder",...i.border??i.color);let Po=i.outline&&i.outline.alpha>0?Math.max(0,i.outline.width):0;B("uBorderWidth",i.border?(Math.max(0,i.borderWidth??1)+Po)/b:0),B("uOutline",...i.outline?.color??i.color,Po?ce(i.outline.alpha):0),B("uOutlineWidth",Po/b),B("uBorderAlpha",ce(i.borderAlpha??1));let{aim:tr,mix:Jr}=Ee(i);B("uLightDir",Math.cos(tr),Math.sin(tr)),B("uLightMix",Jr);let nn=i.glow??dt(e);B("uGlow",(nn?.x??0)/b,(nn?.y??0)/b,(nn?.r??0)/b,Math.max(0,nn?.amount??0)),B("uGlowHalo",nn?.halo?nn.halo.around==="blob"&&ct?2:1:0,ce(nn?.halo?.amount??0)),B("uGlowBlob",ce(nn?.blob??1));let Xe=z.get(e),Dn=i.lightOf&&i.lightOf!==e?z.get(i.lightOf):void 0;if(Dn)Xe={...Dn,x:Dn.x+Dn.sx-Dn.bodyX-i.screenX,y:Dn.y+Dn.sy-i.screenY};else if(bt.on&&i.pointerLight!==!1){if(!Xe){let gt=w(e);Xe={glow:{x:0,v:0},x:0,y:0,press:!1,key:!1,free:!!gt&&getComputedStyle(gt).pointerEvents==="none",sx:0,sy:0,hx:0,hy:0,bodyX:0,blob:null,onBlob:!1},z.set(e,Xe)}Xe.sx=i.screenX+i.bodyX,Xe.sy=i.screenY,Xe.hx=i.hx,Xe.hy=i.hy,Xe.bodyX=i.bodyX,Xe.blob=ct?{x:ct.x,y:ct.y,hx:ct.hx,hy:ct.hy}:null;let L=Xe.press||O.id!==-1&&De(e,Xe)&&Ue(e);L!==Xe.press&&(oe=!0,L&&(Xe.x=O.x-i.screenX,Xe.y=O.y-i.screenY,Xe.onBlob=et(Xe)&&(Math.abs(O.x-Xe.sx)>Xe.hx||Math.abs(O.y-Xe.sy)>Xe.hy))),Xe.press=L}let no=Xe?On(Xe,i):null;no?B("uLight",no[0]/b,no[1]/b,no[2]/b,no[3]):B("uLight",0,0,1,0);let Mn=e.button===!0&&Kt.on?tt.get(e):void 0,go=Mn?Math.min(en,Mn.length/Yt):0;B("uNearCount",go),go&&B("uNearFade",Math.max(.01,Kt.lightFade));for(let L=0;L<go;L++){let gt=cn[L];for(let ft=0;ft<gt.length;ft++){let Lt=L*Yt+ft*4;B(gt[ft],Mn[Lt],Mn[Lt+1],Mn[Lt+2],Mn[Lt+3])}B(Kn[L],Mn[L*Yt+Yt-2],Mn[L*Yt+Yt-1])}if($&&M.sent.length===Ie.length&&Ie.every((L,gt)=>L===M.sent[gt]))return;M.sent=Ie.slice(),(a.width<W||a.height<D)&&(a.width=Math.max(a.width,W),a.height=Math.max(a.height,D)),n.viewport(0,0,W,D),n.activeTexture(n.TEXTURE0),G&&ye?G.held=T(G.back,ye.back.canvas,!0,H):n.bindTexture(n.TEXTURE_2D,G?.back.tex??K.back),n.activeTexture(n.TEXTURE1),G&&ye?.front&&Ce?T(G.front,ye.front.canvas,!1):n.bindTexture(n.TEXTURE_2D,Ce&&G?.front.tex||K.front),Z&&We?([Z.pic,Z.was]=[Z.was,Z.pic],n.activeTexture(n.TEXTURE5),T(Z.next,j.canvas,!0)):Z&&(n.activeTexture(Z.since?n.TEXTURE5:n.TEXTURE2),T(Z.since?Z.next:Z.pic,j.canvas,!0)),kt?.since&&(rt>=1?$e(kt):mt(kt,rt,W,D)),n.activeTexture(n.TEXTURE2),n.bindTexture(n.TEXTURE_2D,kt?.pic.tex||K.back),Wt();let nr=I&&!ct?.material?Math.max(0,I.blur??0)*Math.min(1,Math.max(.05,It.frostEdge??1))*A:0,on=nr>=re.sigma&&4*i.hx*i.hy*A*A>=re.area?Math.min(re.most,Math.floor(nr/re.texel)):0,or=on>=2?Math.ceil(W/on)+1:0,rr=on>=2?Math.ceil(D/on)+1:0;if(on>=2&&xt(or,rr)){let L=1/(on*ke.w),gt=1/(on*ke.h);n.activeTexture(n.TEXTURE3),n.bindTexture(n.TEXTURE_2D,K.front),n.bindFramebuffer(n.FRAMEBUFFER,ke.fbo),n.invalidateFramebuffer(n.FRAMEBUFFER,[n.COLOR_ATTACHMENT0]),n.viewport(0,0,or,rr),n.uniform4f(Qe,1,on,L,gt),n.drawArrays(n.TRIANGLES,0,3),n.bindFramebuffer(n.FRAMEBUFFER,null),n.viewport(0,0,W,D),n.bindTexture(n.TEXTURE_2D,ke.tex),n.uniform4f(Qe,2,on,L,gt),se=2}else se&&(n.uniform4f(Qe,0,1,0,0),se=0);let Tt=tn(i,A,W,D,go,!!nn?.halo);Tt&&(n.enable(n.SCISSOR_TEST),n.scissor(Tt.x,D-Tt.y-Tt.h,Tt.w,Tt.h)),n.drawArrays(n.TRIANGLES,0,3),e.ctx.clearRect(0,0,W,D),Tt?(n.disable(n.SCISSOR_TEST),e.ctx.drawImage(a,Tt.x,a.height-D+Tt.y,Tt.w,Tt.h,Tt.x,Tt.y,Tt.w,Tt.h)):e.ctx.drawImage(a,0,a.height-D,W,D,0,0,W,D),e.drawn?.()},fn=new Set,Cn=e=>{let r=!1;for(let s of[...fn])s(e)?r=!0:fn.delete(s);return r},Hn=!1,mn=0,Qn=e=>{let r=mn?Math.min((e-mn)/1e3,.03333333333333333):.016666666666666666;mn=e,Hn=Cn(r),Hn?requestAnimationFrame(Qn):mn=0},eo=()=>{Hn||!fn.size||(Hn=!0,requestAnimationFrame(Qn))},Ln=0,pn=0,gn=e=>{if(Ln=0,Nt)return;let r=pn?Math.min((e-pn)/1e3,1/30):1/60;pn=e;let s=un.matches,l=C.active&&!s?1:0,u=C.mix;C.mix+=(l-C.mix)*Math.min(1,r*6),Math.abs(C.mix-l)<.002&&(C.mix=l);let c=C.moved||C.mix!==u;C.moved=!1;let i=C.mix!==l;X=Y||i,Cn(r)&&(i=X=!0);let M=Kt.on;if(!M&&tt.size){for(let b of tt.keys())b.near=void 0,b.dirty=!0;tt.clear()}let R=[],A=!1,W=!1,D=dn;dn=!1;for(let b of ot){let I=b.step(r,s),$=Rt(b,r,s),G=I||$,ye=Ge(b,r,s),Ce=$t(b,r,s),U=ye||Ce;(G||U)&&(i=X=!0);let H=M&&b.button===!0;H&&b.visible!==ht.has(b)&&(D=!0);let ae=de.delete(b);if(!b.visible)continue;let me=b.repaint===!0;if(b.around==="changed"){let ue=xe.get(b);ue&&A?W=!0:(b.around=void 0,ue&&(A=ae=ue.due=!0))}if(G||U||b.dirty||me||c||ae){let ue=!(G||U||b.dirty||me||c),Z=b.dirty;b.dirty=!1,b.repaint=!1;let We=!(G||U||Z||me);H?R.push({v:b,refresh:Z,repaint:G||Z||me,kept:ue,lightOnly:We}):Un(b,Z,G||Z||me,void 0,ue,We)}}if(M&&(R.length||D)){let b=new Map;for(let G of R)b.set(G.v,G.v.lens(G.refresh));let{changed:I,regrouped:$}=Zn(b);for(let G of R)Un(G.v,G.refresh,G.repaint||$.has(G.v),b.get(G.v),G.kept,G.lightOnly&&!I.has(G.v)&&!$.has(G.v));for(let G of I)G.visible&&!R.some(ye=>ye.v===G)&&Un(G,!1,$.has(G),b.get(G))}if(oe&&(i=!0),oe=!1,i)for(let b of pe)b.busy=!0;if(pe.length=0,Y=i,i)Ne();else{Ln||(pn=0);let b=!1;for(let[I,$]of xe)$.busy&&($.busy=!1,$.due=!0,$.at=0,I.repaint=!0,b=!0);b&&Ne()}(de.size||W)&&Ne()},Ne=()=>{!Ln&&!Nt&&(Ln=requestAnimationFrame(gn))},bn=()=>{for(let e of ot)e.dirty=!0;Ne()},wn=120,je={at:0,timer:0,boxes:new Set,beside:new Set},Ut=()=>{let e=wn-(performance.now()-je.at);if(e>1){je.timer=window.setTimeout(Ut,e);return}je.timer=0,je.boxes.clear();let r=!1;for(let s of je.beside)ot.has(s)&&(s.around="changed",r=!0);je.beside.clear(),r&&Ne()};window.addEventListener("scroll",e=>{let r=e.target instanceof Element?e.target:null;if(!(!r||!xe.size)){if(!je.boxes.has(r)){je.boxes.add(r);let s;for(let[l,u]of xe){if(!l.visible||!u.w||je.beside.has(l)||r.contains(l.canvas))continue;s??=r.getBoundingClientRect();let c=l.canvas.getBoundingClientRect();s.right>c.left-u.reach&&s.left<c.right+u.reach&&s.bottom>c.top-u.reach&&s.top<c.bottom+u.reach&&(je.beside.add(l),l.around="moving")}}je.at=e.timeStamp,je.timer||(je.timer=window.setTimeout(Ut,wn))}},{passive:!0,capture:!0}),window.addEventListener("pointermove",e=>{e.pointerType==="mouse"&&(C.x=e.clientX,C.y=e.clientY,C.active=!0,C.moved=!0,Ne())},{passive:!0}),document.documentElement.addEventListener("pointerleave",()=>{C.active=!1,C.moved=!0,Ne()}),window.addEventListener("pointerdown",e=>{if(!_e.on||e.button!==0||un.matches||!(e.target instanceof Node)||Xo.has(e))return;let r=null,s=null;for(let c of ot){let i=w(c);if(!(c.pull!==!0||!i||!i.contains(e.target)||i.matches(':disabled, [data-disabled], [aria-disabled="true"]'))){if(Ve.get(c)?.by)return;(!s||s.contains(i))&&(r=c,s=i)}}if(!r||!s)return;let l=Mt(r);if(!l.moved){let c=getComputedStyle(s).translate;l.own=!c||c==="none"?null:c.split(" ")}let u=Bt(s,l);l.by={id:e.pointerId,x:e.clientX,y:e.clientY,nowX:e.clientX,nowY:e.clientY,cx:u.x,cy:u.y,lastX:u.x,lastY:u.y,size:Math.max(s.offsetWidth,s.offsetHeight)},l.driftX=l.driftY=0,r.held=!0,Ne()},{passive:!0,capture:!0}),window.addEventListener("pointermove",e=>{for(let r of Ve.values())r.by?.id===e.pointerId&&(r.by.nowX=e.clientX,r.by.nowY=e.clientY,Ne())},{passive:!0,capture:!0});let _n=e=>{for(let[r,s]of Ve)s.by?.id===e.pointerId&&(lt(r,s),Ne())};window.addEventListener("pointerup",_n,{passive:!0,capture:!0}),window.addEventListener("pointercancel",_n,{passive:!0,capture:!0});let Bn=()=>{C.moved=!0,Ne()};window.addEventListener("pointermove",e=>{!bt.on||e.pointerId!==O.id||(O.x=e.clientX,O.y=e.clientY,O.over=e.target,Bn())},{passive:!0,capture:!0}),window.addEventListener("pointerdown",e=>{!bt.on||e.button!==0||Xo.has(e)||(O.x=e.clientX,O.y=e.clientY,O.over=e.target,O.id=e.pointerId,Bn())},{passive:!0,capture:!0});let xn=e=>{if(e.pointerId===O.id){O.id=-1;for(let r of z.values())r.press=!1;Bn()}};window.addEventListener("pointerup",xn,{passive:!0,capture:!0}),window.addEventListener("pointercancel",xn,{passive:!0,capture:!0}),window.addEventListener("pointerdown",e=>{if(e.button!==0||Xo.has(e)||!(e.target instanceof Node))return;let r=e.target instanceof Element?e.target.closest(qe):null,s=r&&!r.matches('[data-disabled], [aria-disabled="true"]')?r:null,l=null,u=null;for(let i of ot){let M=w(i);!M||M.matches(':disabled, [data-disabled], [aria-disabled="true"]')||(i.button===!0?!(i.pressArea??M).contains(e.target):!s||i.choices===!1||!i.visible||!M.contains(s))||(!u||u.contains(M))&&(l=i,u=M)}let c=l&&He(l,e.clientX,e.clientY,l.button===!0?void 0:s??void 0);c&&(c.by=e.pointerId)},{passive:!0,capture:!0});let An=e=>{for(let r of we.values())r.by===e.pointerId&&(r.by=-1,Ne())};window.addEventListener("pointerup",An,{passive:!0,capture:!0}),window.addEventListener("pointercancel",An,{passive:!0,capture:!0});let Pn=e=>{if(e.key!==" "&&e.key!=="Enter")return;let r=e.type==="keydown";if(r&&e.repeat)return;if(!r){for(let M of we.values())M.key=!1;return Ne()}let s=document.activeElement;if(!s)return;let l=s.closest(qe),u=l&&!l.matches('[data-disabled], [aria-disabled="true"]')?l:null,c=null,i=null;for(let M of ot){let R=w(M);if(!(!R||R.matches(':disabled, [data-disabled], [aria-disabled="true"]')))if(M.button===!0){if(!s.contains(M.canvas))continue;let A=He(M);A&&(A.key=!0)}else u&&M.choices!==!1&&M.visible&&R.contains(u)&&(!i||i.contains(R))&&(c=M,i=R)}if(c&&u){let M=u.getBoundingClientRect(),R=He(c,M.left+M.width/2,M.top+M.height/2,u);R&&(R.key=!0)}Ne()};window.addEventListener("keydown",Pn,!0),window.addEventListener("keyup",Pn,!0),window.addEventListener("focusout",()=>{for(let e of we.values())e.key=!1;Ne()},!0);let Fn=e=>{if(e.key!==" "&&e.key!=="Enter")return;let r=e.type==="keydown";if(r&&(!bt.on||e.repeat))return;let s=document.activeElement;for(let[l,u]of z){let c=r&&!u.free&&!!s&&s.contains(l.canvas);c&&!u.key&&!u.press&&(u.x=u.bodyX,u.y=0),u.key=c}Ne()};return window.addEventListener("keydown",Fn,!0),window.addEventListener("keyup",Fn,!0),window.addEventListener("focusout",()=>{for(let e of z.values())e.key=!1;Ne()},!0),new MutationObserver(bn).observe(document.documentElement,{attributes:!0,attributeFilter:["class","data-theme","style"]}),new MutationObserver(bn).observe(document.body,{attributes:!0,attributeFilter:["data-theme"],subtree:!0}),window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change",bn),window.addEventListener("resize",bn,{passive:!0}),a.addEventListener("webglcontextlost",()=>{Nt=!0;for(let e of ot)e.lost(),e.ctx.clearRect(0,0,e.canvas.width,e.canvas.height);for(let[e,r]of Ve){let s=w(e);e.held=!1,s&&r.moved&&(s.style.translate=""),s&&r.scaled&&(s.style.scale="")}Ve.clear(),eo(),io=void 0}),{add:e=>{ot.add(e),dn=!0,Ne()},remove:e=>{ot.delete(e),z.delete(e),we.delete(e),e.button===!0&&(dn=!0,Ne()),tt.delete(e),ht.delete(e),e.near=void 0;let r=Ve.get(e);if(r){Ve.delete(e),e.held=!1;let u=w(e);u&&r.moved&&(u.style.translate=""),u&&r.scaled&&(u.style.scale="")}let s=xe.get(e);s&&(xe.delete(e),de.delete(e),clearTimeout(s.timer),n.deleteTexture(s.pic.tex),n.deleteTexture(s.was.tex),n.deleteTexture(s.next.tex));let l=J.get(e);l&&(J.delete(e),n.deleteTexture(l.back.tex),n.deleteTexture(l.front.tex))},wake:Ne,light:(e,r)=>{e.button===!0||r?.press?He(e,void 0,void 0,void 0,r?.on,r?.press===!0&&e.button!==!0,r?.brief):He(e,void 0,void 0,r?.on??w(e)??void 0,void 0,!1,r?.brief)},lit:e=>(we.get(e)?.glow.x??0)>.004||(z.get(e)?.glow.x??0)>.004,drive:e=>(fn.add(e),Nt?eo():Ne(),()=>void fn.delete(e)),resolveColor:kn}}var io;function So(){return typeof window>"u"?null:(io===void 0&&(io=ma()),io)}var To,lo=o=>To.s[To.i++]??={current:o},uo=(o,a)=>{let n=To,t=n.i++,d=n.s[t];(!d||a.some((f,h)=>f!==d.d[h]))&&n.q.push(()=>{d?.c?.(),n.s[t]={d:a,c:o()}})};var co=(o,a)=>({type:o,props:a});function Ho(o,a){let n={s:[],i:0,q:[]},t;return d=>{To=n,n.i=0,n.q=[];let f=o(d);if(f.type==="f"&&(f=f.props.children),!t){t=document.createElement("canvas"),t.setAttribute("aria-hidden","true");for(let h in f.props.style)t.style[h]=f.props.style[h];f.props.ref.current=t,a.append(t)}n.q.forEach(h=>h())}}var Br=()=>{};/*! Liquid Glass UI, (c) 2026 Bilal Abdullah Gürşen, MIT: github.com/bilalgursen/liquid-glass at eb79ea7. Licence: public/licences/liquid-glass.txt */var pa=["TopLeft","TopRight","BottomRight","BottomLeft"];function Ar(o,a,n){let t=o.borderRadius;if(t&&!t.includes("%")&&!t.includes(" ")&&!t.includes("/"))return Math.min(parseFloat(t)||0,a/2,n/2);let d=o.borderTopLeftRadius;return!d.includes("%")&&!d.includes(" ")&&d===o.borderTopRightRadius&&d===o.borderBottomRightRadius&&d===o.borderBottomLeftRadius?Math.min(parseFloat(d)||0,a/2,n/2):pa.map(f=>{let[h="0",g=h]=o[`border${f}Radius`].split(" ");return{x:Math.max(0,In(h,a)),y:Math.max(0,In(g,n))}})}var Wr=o=>typeof o=="number"?o>0:o.some(a=>a.x>0&&a.y>0),ga=(o,a)=>typeof o=="number"?Math.max(0,o-a):o.map(n=>({x:Math.max(0,n.x-a),y:Math.max(0,n.y-a)})),ho=o=>!!o&&o!=="transparent"&&!/rgba\(.*,\s*0\)$/.test(o)&&!/\/\s*0\)$/.test(o);function ln(o,a){let n=[],t=0,d=0;for(let f=0;f<o.length;f++){let h=o[f];h==="("?t++:h===")"?t--:h===a&&t===0&&(n.push(o.slice(d,f)),d=f+1)}return n.push(o.slice(d)),n.map(f=>f.trim()).filter(Boolean)}var In=(o,a)=>o.endsWith("%")?a*parseFloat(o)/100:parseFloat(o)||0;function Yn(o,a){if(!o)return a/2;let n=/^calc\(([-\d.]+)% ([+-]) ([\d.]+)px\)$/.exec(o);return n?a*Number(n[1])/100+(n[2]==="-"?-1:1)*Number(n[3]):/^-?[\d.]/.test(o)?In(o,a):o==="left"||o==="top"?0:o==="right"||o==="bottom"?a:a/2}function qo(o,a,n){let[t,d,f,h]=ln(o," ");return h?[t==="right"?a-Yn(d,a):Yn(d,a),f==="bottom"?n-Yn(h,n):Yn(h,n)]:((t==="top"||t==="bottom"||d==="left"||d==="right")&&([t,d]=[d,t]),[Yn(t,a),Yn(d,n)])}var Pr=new WeakMap;function Vn(o,a=""){let n=Pr.get(o);if(n&&n.key===a)return n.ok;let t=!1;try{let d=document.createElement("canvas");d.width=d.height=1;let f=d.getContext("2d",{willReadFrequently:!0});f&&(f.drawImage(o,0,0,1,1),f.getImageData(0,0,1,1),t=!0)}catch{}return Pr.set(o,{key:a,ok:t}),t}var _o=new WeakMap;function Vo(o,a){if(o.complete)return o.naturalWidth>0;if(!a)return!1;let n=_o.get(o);if(!n){let t=n=new Set;_o.set(o,t),o.addEventListener("load",()=>{_o.delete(o),t.forEach(d=>d())},{once:!0})}return n.add(a),!1}var ba=o=>{try{let a=new URL(o,location.href);return a.protocol==="data:"||a.protocol==="blob:"||a.origin===location.origin}catch{return!1}},Eo=new Map;function Xr(o){let a=Eo.get(o);return a||(Eo.size>200&&Eo.clear(),a=new Image,ba(o)||(a.crossOrigin="anonymous"),a.decoding="async",a.src=o,Eo.set(o,a)),a}function Fr(o,a,n,t,d,f,h){let g=h.objectFit,y=d.w,S=d.h;if(g!=="fill"){let T=Math.min(d.w/n,d.h/t),F=g==="cover"?Math.max(d.w/n,d.h/t):g==="none"?1:g==="scale-down"?Math.min(1,T):T;y=n*F,S=t*F}let[m,p]=qo(h.objectPosition,d.w-y,d.h-S),v=Wr(f)||y>d.w+.5||S>d.h+.5;v&&(o.save(),o.beginPath(),o.roundRect(d.x,d.y,d.w,d.h,f),o.clip()),o.drawImage(a,d.x+m,d.y+p,y,S),v&&o.restore()}var Dr=new WeakMap,Gr=!1;function wa(o,a,n,t,d,f){if(Gr)return;let h=`${n}|${f}|${Math.round(t.w)}x${Math.round(t.h)}`,g=Dr.get(a);if(!g||g.key!==h){let y=a.cloneNode(!0),S=[a,...a.querySelectorAll("*")],m=[y,...y.querySelectorAll("*")];S.forEach((v,T)=>{let F=getComputedStyle(v),_=m[T];_.removeAttribute("class"),_.style.fill=F.fill,_.style.stroke=F.stroke,_.style.animation="none"}),y.setAttribute("xmlns","http://www.w3.org/2000/svg"),y.setAttribute("width",String(t.w)),y.setAttribute("height",String(t.h)),y.style.color=n;let p=new Image;p.src=`data:image/svg+xml;charset=utf-8,${encodeURIComponent(new XMLSerializer().serializeToString(y))}`,g={key:h,image:p},Dr.set(a,g)}Vo(g.image,d)&&(Vn(g.image)?o.drawImage(g.image,t.x,t.y,t.w,t.h):Gr=!0)}function Nr(o,a){let n=[];for(let t of o){let d=ln(t," "),f=[];for(;d.length&&/^-?[\d.]+(%|px)$/.test(d[d.length-1]);)f.unshift(d.pop());if(!d.length)continue;let h=d.join(" ").replace(/currentcolor/gi,a);f.length||n.push({color:h,at:null,px:!1});for(let g of f)n.push({color:h,at:parseFloat(g),px:g.endsWith("px")})}return n.length>1?n:null}function Ur(o,a){let n=/^url\((['"]?)(.*)\1\)$/.exec(o);if(n)return{kind:"url",src:n[2]};let t=/^(repeating-)?(linear|radial)-gradient\(([\s\S]*)\)$/.exec(o);if(!t)return null;let d=!!t[1],f=ln(t[3],","),h=f[0]??"",g=h.replace(/\bin\s+[\w-]+(\s+\w+\s+hue)?/i,"").trim(),y=g===""&&h!=="";if(t[2]==="linear"){let F=Math.PI,_="",Q=y;if(/^to\s/.test(g)){let N=/top/.test(g)?"t":/bottom/.test(g)?"b":"",x=/left/.test(g)?"l":/right/.test(g)?"r":"";N&&x?_=N+x:F={t:0,r:Math.PI/2,b:Math.PI,l:Math.PI*1.5}[N||x]??Math.PI,Q=!0}else if(/^-?[\d.]+(deg|grad|rad|turn)$/.test(g)){let N=parseFloat(g);F=g.endsWith("turn")?N*Math.PI*2:g.endsWith("grad")?N*Math.PI/200:g.endsWith("rad")?N:N*Math.PI/180,Q=!0}let ee=Nr(Q?f.slice(1):f,a);return ee&&{kind:"linear",repeating:d,stops:ee,angle:F,corner:_}}let S=y||/^(circle|ellipse|closest-|farthest-|at\s|-?[\d.]+(px|%))/.test(g),[m="",p="center"]=S?g.split(/\s*\bat\s+/):[],v=m.match(/-?[\d.]+(px|%)/g)??[],T=Nr(S?f.slice(1):f,a);return T&&{kind:"radial",repeating:d,stops:T,circle:/circle/.test(m)||v.length===1,extent:/(closest|farthest)-(side|corner)/.exec(m)?.[0]??"farthest-corner",size:v,at:p}}var Ro=new Map;function xa(o){let a=o.backgroundImage,n=/currentcolor/i.test(a)?`${a}|${o.color}`:a,t=Ro.get(n);return t||(Ro.size>300&&Ro.clear(),t=ln(a,",").map(d=>Ur(d,o.color)),Ro.set(n,t)),t}function Ir(o){let a=/^rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)/.exec(o);if(a)return`rgba(${a[1]}, ${a[2]}, ${a[3]}, 0)`;let n=/^([a-z-]+\([^/)]+?)\s*(\/[^)]*)?\)$/.exec(o);return n?`${n[1]} / 0)`:o}function Or(o,a,n,t=1){let d=o.map(m=>m.at===null?null:m.px?m.at/Math.max(a,1e-6):m.at/100);d[0]===null&&(d[0]=0),d[d.length-1]===null&&(d[d.length-1]=1);for(let m=1;m<d.length;m++){if(d[m]===null){let p=m;for(;d[p]===null;)p++;let v=d[m-1],T=Math.max(d[p],v);for(let F=m;F<p;F++)d[F]=v+(T-v)*(F-m+1)/(p-m+1)}d[m]=Math.max(d[m],d[m-1])}let f=[];o.forEach((m,p)=>{let v=d[p],T=o[p-1],F=o[p+1],_=!ho(m.color),Q=_&&!!T&&ho(T.color),ee=_&&!!F&&ho(F.color);Q&&f.push([v,Ir(T.color)]),ee&&f.push([v,Ir(F.color)]),!Q&&!ee&&f.push([v,m.color])});let h=f[0][0],g=f[f.length-1][0],y=g-h;if(n&&y>1e-4){let m=Math.floor(-h/y),p=Math.ceil((t-h)/y)-m;if(p>200)return null;let v=f;f=[];for(let T=m;T<m+p;T++)for(let[F,_]of v)f.push([F+T*y,_]);h+=m*y,g=h+p*y}let S=Math.max(g-h,.02/Math.max(a,1e-6));return{from:h,to:h+S,stops:f.map(([m,p])=>[Math.min(1,Math.max(0,(m-h)/S)),p])}}function Hr(o,a,n,t){if(a.kind==="linear"){let F=a.angle;if(a.corner){let P=Math.atan2(t,n);F={tr:P,br:Math.PI-P,bl:Math.PI+P,tl:-P}[a.corner]??P}let _=Math.sin(F),Q=Math.cos(F),ee=Math.abs(n*_)+Math.abs(t*Q),N=Or(a.stops,ee,a.repeating);if(!N)return;let x=P=>n/2+_*ee*(P-.5),E=P=>t/2-Q*ee*(P-.5),V=o.createLinearGradient(x(N.from),E(N.from),x(N.to),E(N.to));for(let[P,J]of N.stops)V.addColorStop(P,J);o.fillStyle=V,o.fillRect(0,0,n,t);return}let[d,f]=qo(a.at,n,t),h=[Math.abs(d),Math.abs(n-d)],g=[Math.abs(f),Math.abs(t-f)],y=a.extent.startsWith("closest")?Math.min:Math.max,S=y(...h),m=y(...g);if(a.size.length?(S=In(a.size[0],n),m=a.size[1]?In(a.size[1],t):S):a.circle?S=m=a.extent.endsWith("corner")?Math.hypot(S,m):y(S,m):a.extent.endsWith("corner")&&(S*=Math.SQRT2,m*=Math.SQRT2),S<.01||m<.01)return;let p=Or(a.stops,S,a.repeating,Math.hypot(Math.max(...h)/S,Math.max(...g)/m));if(!p)return;let v=Math.max(0,S*p.from),T=o.createRadialGradient(0,0,v,0,0,Math.max(S*p.to,v+.001));for(let[F,_]of p.stops)T.addColorStop(F,_);o.save(),o.translate(d,f),o.scale(1,m/S),o.fillStyle=T,o.fillRect(-d,-f*S/m,n,t*S/m),o.restore()}function ya(o,a,n,t,d){let f=xa(a),h=ln(a.backgroundSize,","),g=ln(a.backgroundPosition,","),y=ln(a.backgroundRepeat,",");for(let S=f.length-1;S>=0;S--){let m=f[S];if(!m)continue;let p=null,v=n.w,T=n.h;if(m.kind==="url"){if(p=Xr(m.src),!Vo(p,d)||!Vn(p))continue;v=p.naturalWidth,T=p.naturalHeight}let F=h[S%h.length]??"auto";if(F==="cover"||F==="contain"){let de=(F==="cover"?Math.max:Math.min)(n.w/v,n.h/T);v*=de,T*=de}else{let[de="auto",Se="auto"]=ln(F," "),Le=v/T;de!=="auto"&&(v=In(de,n.w)),Se!=="auto"&&(T=In(Se,n.h)),p&&de!=="auto"&&Se==="auto"&&(T=v/Le),p&&de==="auto"&&Se!=="auto"&&(v=T*Le)}if(!(v>=.5&&T>=.5))continue;let[_,Q]=qo(g[S%g.length]??"0% 0%",n.w-v,n.h-T),ee=y[S%y.length]??"repeat",[N,x=N]=ee.split(" "),E=ee!=="repeat-y"&&N!=="no-repeat",V=ee!=="repeat-x"&&x!=="no-repeat",P=n.x+_,J=n.y+Q,j=E?Math.floor((t.x-P)/v):0,pe=E?Math.floor((t.x+t.w-P-.01)/v):0,xe=V?Math.floor((t.y-J)/T):0,be=V?Math.floor((t.y+t.h-J-.01)/T):0;if(!((pe-j+1)*(be-xe+1)>400))try{for(let de=xe;de<=be;de++)for(let Se=j;Se<=pe;Se++)o.save(),o.translate(P+Se*v,J+de*T),p?o.drawImage(p,0,0,v,T):Hr(o,m,v,T),o.restore()}catch{o.restore()}}}function va(o,a,n,t,d,f,h,g){let y=a.textContent??"",S=y.replace(/\s+/g," ").trim();if(!S)return;g.selectNodeContents(a);let m=[...g.getClientRects()].filter(x=>x.width>.5);if(!m.some(h))return;let p=n.textTransform;p==="uppercase"?S=S.toLocaleUpperCase(f):p==="lowercase"?S=S.toLocaleLowerCase(f):p==="capitalize"&&(S=S.replace(/(^|\s)(\S)/g,(x,E,V)=>E+V.toUpperCase()));let v=n.direction==="rtl";o.font=`${n.fontStyle} ${n.fontWeight} ${n.fontSize} ${n.fontFamily}`,"letterSpacing"in o&&(o.letterSpacing=n.letterSpacing==="normal"?"0px":n.letterSpacing),o.direction=v?"rtl":"ltr",o.textAlign="left",o.fillStyle=n.color,o.textBaseline="alphabetic";let T=o.measureText("Hg\u0130\u015F"),F=T.fontBoundingBoxAscent,_=T.fontBoundingBoxDescent,Q=o.measureText(" ").width,ee=S.split(" "),N=0;m.forEach((x,E)=>{let V="";if(E===m.length-1)V=ee.slice(N).join(" ");else for(;N<ee.length;){let j=V?`${V} ${ee[N]}`:ee[N];if(V&&o.measureText(j).width>x.width+1)break;V=j,N++}if(!V||!h(x))return;let P=E===0&&!v&&/^\s/.test(y)&&x.width-o.measureText(V).width>Q*.5?Q:0,J=x.top-d+(x.height-(F+_))/2+F;o.fillText(V,x.left-t+P,J)})}var sn;function Ma(o,a,n,t){let d=o.getTransform(),f=d.a,h=d.d,g=Math.max(0,Math.floor(a.x*f+d.e)),y=Math.max(0,Math.floor(a.y*h+d.f)),S=Math.min(o.canvas.width,Math.ceil((a.x+a.w)*f+d.e))-g,m=Math.min(o.canvas.height,Math.ceil((a.y+a.h)*h+d.f))-y;if(S<1||m<1)return;let p=Math.ceil(t*f*3);sn??=document.createElement("canvas"),sn.width=S+2*p,sn.height=m+2*p;let v=sn.getContext("2d");v&&(v.imageSmoothingEnabled=!1,v.drawImage(o.canvas,g,y,S,m,p,p,S,m),v.drawImage(sn,p,p,1,m,0,p,p,m),v.drawImage(sn,p+S-1,p,1,m,p+S,p,p,m),v.drawImage(sn,0,p,S+2*p,1,0,0,S+2*p,p),v.drawImage(sn,0,p+m-1,S+2*p,1,0,p+m,S+2*p,p),o.save(),o.beginPath(),o.roundRect(a.x,a.y,a.w,a.h,n),o.clip(),o.setTransform(1,0,0,1,0,0),o.globalAlpha=1,o.clearRect(g,y,S,m),o.filter=`blur(${t*f}px)`,o.drawImage(sn,g-p,y-p),o.restore())}function Sa(o,a){let n=o.maskImage||o.webkitMaskImage;if(!n||n==="none"||!n.includes("gradient(")||ln(n,",").length!==1)return null;let t=o.maskSize||"auto",d=o.maskPosition||"0% 0%";if(t!=="auto"&&t!=="auto auto"||!/^(0%|0px) (0%|0px)$/.test(d))return null;let h=/gradient\(\s*(to\s+(left|right)\s*,|(90|270|-90)deg)/.test(n)?a.w:a.h,g=n.replace(/calc\(\s*(-?[\d.]+)%\s*([+-])\s*([\d.]+)px\s*\)/g,(S,m,p,v)=>`${h*Number(m)/100+(p==="-"?-1:1)*Number(v)}px`);if(g.includes("calc("))return null;let y=Ur(g,o.color);return y&&y.kind!=="url"?y:null}var Ta=[],$o=0;function Ea(o,a,n,t){let d=o.getTransform(),f=Math.max(0,Math.floor(a.x*d.a+d.e)),h=Math.max(0,Math.floor(a.y*d.d+d.f)),g=Math.min(o.canvas.width,Math.ceil((a.x+a.w)*d.a+d.e))-f,y=Math.min(o.canvas.height,Math.ceil((a.y+a.h)*d.d+d.f))-h;if(g<1||y<1)return;let S=Ta[$o]??=[document.createElement("canvas"),document.createElement("canvas")],m=S.map(T=>(T.width=g,T.height=y,T.getContext("2d"))),[p,v]=m;if(!p||!v)return void t();p.drawImage(o.canvas,f,h,g,y,0,0,g,y),o.save(),o.beginPath(),o.rect(a.x,a.y,a.w,a.h),o.clip(),$o++;try{t()}finally{$o--,o.restore()}v.drawImage(o.canvas,f,h,g,y,0,0,g,y);try{for(let[T,F]of[[p,"destination-out"],[v,"destination-in"]])T.globalCompositeOperation=F,T.setTransform(d.a,0,0,d.d,d.e-f+a.x*d.a,d.f-h+a.y*d.d),Hr(T,n,a.w,a.h),T.setTransform(1,0,0,1,0,0),T.globalCompositeOperation="source-over"}catch{return}o.save(),o.setTransform(1,0,0,1,0,0),o.globalAlpha=1,o.filter="none",o.clearRect(f,h,g,y),o.drawImage(S[0],f,h),o.globalCompositeOperation="lighter",o.drawImage(S[1],f,h),o.restore()}function Ra(o,a){let n=o.position!=="static",t=(n||a)&&o.zIndex!=="auto"&&parseInt(o.zIndex,10)||0;return t?[t<0?0:3,t]:[n||o.opacity!=="1"||o.transform!=="none"||o.filter!=="none"||o.isolation==="isolate"||(o.backdropFilter||"none")!=="none"?2:1,0]}function ka(o,a){if(!o||o==="none")return null;let n=/^path\((?:[a-z-]+\s*,\s*)?["'](.*)["']\)$/s.exec(o);if(n){let _=new Path2D;return _.addPath(new Path2D(n[1]),new DOMMatrix().translate(a.x,a.y)),_}let t=/^inset\((.*)\)$/s.exec(o);if(!t)return null;let[d,f=""]=t[1].split(/\s+round\s+/),h=(_,Q)=>_.endsWith("%")?parseFloat(_)/100*Q:parseFloat(_)||0,g=d.trim().split(/\s+/),y=h(g[0],a.h),S=h(g[1]??g[0],a.w),m=h(g[2]??g[0],a.h),p=h(g[3]??g[1]??g[0],a.w),v=Math.max(0,a.w-p-S),T=Math.max(0,a.h-y-m),F=new Path2D;return F.roundRect(a.x+p,a.y+y,v,T,Math.min(f?h(f.trim().split(/\s+/)[0],Math.min(v,T)):0,v/2,T/2)),F}var Ca=["Top","Right","Bottom","Left"],qn=(o,a)=>[2*o[0]-a[0],2*o[1]-a[1]],zr=o=>o.width<=0||o.height<=0||o.width<=1&&o.height<=1,Yo;function La(o){if(Yo?.of===o)return Yo.is;let a;try{a=Intl.getCanonicalLocales(o)[0]}catch{}return Yo={of:o,is:a},a}function Ba(o,a,n){let{origin:t,region:d,pinnedIn:f,skip:h,onStale:g,cacheKey:y=document.documentElement.className,found:S}=n,m=t.left,p=t.top,v=[],T=x=>!d||x.right>d.left&&x.left<d.right&&x.bottom>d.top&&x.top<d.bottom,F=La(document.documentElement.lang),_=document.createRange(),Q=(x,E,V=!1,P=getComputedStyle(x),J)=>{if(h?.(x))return;let j=P.display;if(j==="none"||P.visibility==="hidden")return;let pe=E*Number(P.opacity);if(pe<.01)return;let xe=V||x===a?"":P.position;if(xe==="fixed"||xe==="sticky"){v.push({element:x,opacity:E}),S?.pinned.push(x);return}let be=()=>{let ie=/flex|grid/.test(j),le=[];if(P.contentVisibility==="hidden")return;let Ae=x instanceof HTMLDetailsElement&&!x.open?x.querySelector(":scope > summary"):void 0;for(let Pe of x.childNodes){if(Ae!==void 0&&Pe!==Ae)continue;if(!(Pe instanceof Element)){le.push({node:Pe,childStyle:null,layer:1,z:0});continue}let ge=getComputedStyle(Pe),Me,$e=ge.position;if($e!=="fixed"&&$e!=="sticky"&&ge.display!=="contents"&&(Me=Pe.getBoundingClientRect(),zr(Me)||!T(Me)))continue;let[mt,pt]=Ra(ge,ie);le.push({node:Pe,childStyle:ge,layer:mt,z:pt,rect:Me})}le.sort((Pe,ge)=>Pe.layer-ge.layer||Pe.z-ge.z);for(let{node:Pe,childStyle:ge,rect:Me}of le)ge?Q(Pe,pe,!1,ge,Me):Pe.nodeType===Node.TEXT_NODE&&(o.globalAlpha=pe,va(o,Pe,P,m,p,F,T,_))};if(j==="contents"){be();return}let de=J??x.getBoundingClientRect();if(zr(de)||!T(de))return;if(S){if(V)S.touched=!0;else if(!S.loose){let ie=x.style;S.loose=P.animationName!=="none"||P.backgroundImage!=="none"&&P.backgroundAttachment.includes("fixed")||!!ie&&!!(ie.transform||ie.translate||ie.rotate||ie.scale)}}let Se={x:de.left-m,y:de.top-p,w:de.width,h:de.height},Le=ka(P.clipPath,Se);Le&&(o.save(),o.clip(Le));try{let ie=Sa(P,Se);ie?Ea(o,Se,ie,()=>N(x,P,de,Se,pe,be,j==="inline")):N(x,P,de,Se,pe,be,j==="inline")}finally{Le&&o.restore()}},ee=(x,E,V)=>{let P=x.backgroundClip!=="text",J=P?x.backgroundColor:"";if(P&&ho(J)&&(o.beginPath(),o.roundRect(E.x,E.y,E.w,E.h,V()),o.fillStyle=J,o.fill()),P&&x.backgroundImage!=="none"){let j={...E};d&&(j.x=Math.max(E.x,d.left-m),j.y=Math.max(E.y,d.top-p),j.w=Math.min(E.x+E.w,d.right-m)-j.x,j.h=Math.min(E.y+E.h,d.bottom-p)-j.y);let pe=x.backgroundAttachment.includes("fixed")?{x:-m,y:-p,w:innerWidth,h:innerHeight}:E;o.save(),o.beginPath(),o.roundRect(E.x,E.y,E.w,E.h,V()),o.clip(),ya(o,x,pe,j,g),o.restore()}if(x.borderWidth!=="0px"){let j=Ca.map(le=>({width:parseFloat(x[`border${le}Width`])||0,line:x[`border${le}Style`],color:x[`border${le}Color`]})),[pe,xe,be,de]=j.map(le=>le.width),Se=j.every(le=>le.width===pe&&le.line===j[0].line&&le.color===j[0].color),Le=[[E.x,E.y],[E.x+E.w,E.y],[E.x+E.w,E.y+E.h],[E.x,E.y+E.h]],ie=[[E.x+de,E.y+pe],[E.x+E.w-xe,E.y+pe],[E.x+E.w-xe,E.y+E.h-be],[E.x+de,E.y+E.h-be]];j.forEach(({width:le,line:Ae,color:Pe},ge)=>{if(!(!(le>0)||Ae==="none"||!ho(Pe)||Se&&ge>0)){if(o.save(),o.beginPath(),Se)o.roundRect(E.x+le/2,E.y+le/2,E.w-le,E.h-le,ga(V(),le/2));else{let[Me,$e,mt,pt]=[Le[ge],Le[(ge+1)%4],ie[(ge+1)%4],ie[ge]];Wr(V())&&(o.roundRect(E.x,E.y,E.w,E.h,V()),o.clip(),o.beginPath());for(let[Y,K]of[qn(Me,pt),qn($e,mt),qn(mt,$e),qn(pt,Me)])o.lineTo(Y,K);o.clip(),o.beginPath();let k=[(Me[0]+pt[0])/2,(Me[1]+pt[1])/2],X=[($e[0]+mt[0])/2,($e[1]+mt[1])/2];o.moveTo(...qn(k,X)),o.lineTo(...qn(X,k))}o.lineWidth=le,o.strokeStyle=Pe,o.setLineDash(Ae==="dashed"?[4,3]:[]),o.stroke(),o.restore()}})}},N=(x,E,V,P,J,j,pe)=>{let xe,be=()=>xe??=Ar(E,V.width,V.height),de=/blur\(([\d.]+)px\)/.exec(E.backdropFilter);de&&Ma(o,P,be(),Number(de[1])),o.globalAlpha=J;let Se=pe?x.getClientRects():void 0;if(Se&&Se.length>1){let ie=(E.boxDecorationBreak||E.getPropertyValue("-webkit-box-decoration-break"))==="clone",le=E.direction==="rtl",Ae=0;for(let ge of Se)Ae+=ge.width;let Pe=0;for(let ge of Se){let Me={x:ge.left-m,y:ge.top-p,w:ge.width,h:ge.height};o.save(),o.beginPath(),o.rect(Me.x,Me.y,Me.w,Me.h),o.clip(),ie||(Me.x-=le?Ae-Pe-ge.width:Pe,Me.w=Ae),Pe+=ge.width;let $e;ee(E,Me,()=>$e??=Ar(E,Me.w,Me.h)),o.restore()}}else ee(E,P,be);if(x instanceof SVGSVGElement){wa(o,x,E.color,P,g,y);return}if(x instanceof HTMLCanvasElement){x.width&&x.height&&Vn(x)&&o.drawImage(x,P.x,P.y,P.w,P.h);return}if(x instanceof HTMLImageElement){let ie=x.currentSrc||x.src;if(!ie)return;let le=x.complete&&x.naturalWidth&&Vn(x,ie)?x:Xr(ie);Vo(le,g)&&Vn(le,ie)&&Fr(o,le,le.naturalWidth,le.naturalHeight,P,be(),E);return}if(x instanceof HTMLVideoElement){x.readyState>=2&&x.videoWidth&&Vn(x,x.currentSrc)&&Fr(o,x,x.videoWidth,x.videoHeight,P,be(),E);return}let Le=x!==a&&E.overflow!=="visible"&&x!==document.body&&x!==document.documentElement;Le&&(o.save(),o.beginPath(),o.roundRect(P.x,P.y,P.w,P.h,be()),o.clip()),j(),Le&&o.restore()};Q(a,1);for(let x=0;x<v.length;x++){if(f){let E=v[x].element.getBoundingClientRect();if(!(E.right>f.left&&E.left<f.right&&E.bottom>f.top&&E.top<f.bottom))continue}Q(v[x].element,v[x].opacity,!0)}o.globalAlpha=1}function _r(o,a,n,t,d){Ba(o,a,{...d,origin:n,region:{left:n.left-t,top:n.top-t,right:n.left+n.width+t,bottom:n.top+n.height+t}})}function ko(o,a){let n=o&&getComputedStyle(o).getPropertyValue("--under").trim(),t=[];n&&t.push(a(n));for(let f=o;f&&!(t.length&&t[t.length-1][3]>.99);f=f.parentElement){let h=a(getComputedStyle(f).backgroundColor);h[3]>0&&t.push(h)}let d=getComputedStyle(document.documentElement).colorScheme.includes("dark");return t.reduceRight((f,h)=>[0,1,2].map(g=>f[g]+(h[g]-f[g])*h[3]),d?[0,0,0]:[1,1,1])}/*! Liquid Glass UI, (c) 2026 Bilal Abdullah Gürşen, MIT: github.com/bilalgursen/liquid-glass at eb79ea7. Licence: public/licences/liquid-glass.txt */var jo=80,Co=jo*1.35/120,Pa=.12,Fa=.35,Da=100,Ga=80,jn=o=>o.currentCSSZoom||1;function $r(o,a,n){let t=getComputedStyle(o).borderTopLeftRadius;return t.endsWith("%")?Math.min(a,n)*parseFloat(t)/100:(parseFloat(t)||0)*jn(o)}var Yr=new WeakMap;function qr(o,a,n,t,d,f,h,g){let y=Yr.get(a);y||Yr.set(a,y=new Map);let S=y.get(n);if(!S){let m=a.cloneNode(!0);m.removeAttribute("class"),m.setAttribute("xmlns","http://www.w3.org/2000/svg"),m.setAttribute("width",String(f)),m.setAttribute("height",String(h)),m.style.color=n,S=new Image,S.onload=g,S.src=`data:image/svg+xml;charset=utf-8,${encodeURIComponent(new XMLSerializer().serializeToString(m))}`,y.set(n,S)}S.complete&&S.naturalWidth&&o.drawImage(S,t,d,f,h)}function Na(o,a,n,t,d,f){if(!a.startsWith("linear-gradient("))return null;let h=[...a.matchAll(/(rgba?\([^)]*\)|color\([^)]*\))(?:\s+([\d.]+)%)?/g)];if(h.length<2)return null;let g=parseFloat(/^linear-gradient\((-?[\d.]+)deg/.exec(a)?.[1]??"180")*Math.PI/180,[y,S]=[Math.sin(g),-Math.cos(g)],m=(Math.abs(d*y)+Math.abs(f*S))/2,[p,v]=[n+d/2,t+f/2],T=o.createLinearGradient(p-y*m,v-S*m,p+y*m,v+S*m);return h.forEach((F,_)=>T.addColorStop(F[2]?Math.min(1,parseFloat(F[2])/100):_/(h.length-1),F[1])),T}var Vr=o=>!!o&&o!=="transparent"&&!/rgba\(.*,\s*0\)$/.test(o)&&!/\/\s*0\)$/.test(o);function Ia(o,a,n,t,d,f){let h=n.getBoundingClientRect(),g=jn(n),y;try{y=Intl.getCanonicalLocales(document.documentElement.lang)[0]}catch{}let S=(m,p=!1)=>{if(m instanceof HTMLCanvasElement||m.hasAttribute("data-glass-highlight"))return;let v=getComputedStyle(m);if(v.display==="none"||v.visibility==="hidden")return;let T=m.getBoundingClientRect(),F=T.left-h.left,_=T.top-h.top;if(m instanceof SVGSVGElement){if(T.width<1||T.height<1)return;qr(o,m,p?v.color:d(v.color),F,_,T.width,T.height,f),qr(a,m,p?v.color:t,F,_,T.width,T.height,f);return}if(v.display!=="contents"&&T.width>1&&T.height>1){let Q=Math.min((parseFloat(v.borderTopLeftRadius)||0)*g,T.width/2,T.height/2);Vr(v.backgroundColor)&&(o.beginPath(),o.roundRect(F,_,T.width,T.height,Q),o.fillStyle=v.backgroundColor,o.fill());let ee=Na(o,v.backgroundImage,F,_,T.width,T.height);if(ee){p=!0;for(let x of[o,a])x.beginPath(),x.roundRect(F,_,T.width,T.height,v.borderTopLeftRadius.endsWith("%")?Math.min(T.width,T.height)*parseFloat(v.borderTopLeftRadius)/100:Q),x.fillStyle=ee,x.fill()}let N=(parseFloat(v.borderTopWidth)||0)*g;N>0&&v.borderTopStyle!=="none"&&Vr(v.borderTopColor)&&(o.beginPath(),o.roundRect(F+N/2,_+N/2,T.width-N,T.height-N,Math.max(0,Q-N/2)),o.lineWidth=N,o.strokeStyle=v.borderTopColor,o.stroke())}for(let Q of m.childNodes)if(Q instanceof Element)S(Q,p);else if(Q.nodeType===Node.TEXT_NODE&&Q.textContent?.trim()){let ee=document.createRange();ee.selectNodeContents(Q);let N=ee.getBoundingClientRect();if(N.width<1)continue;let x=Q.textContent.trim(),E=v.textTransform==="uppercase"?x.toLocaleUpperCase(y):v.textTransform==="lowercase"?x.toLocaleLowerCase(y):x;for(let[V,P]of[[o,p?v.color:d(v.color)],[a,p?v.color:t]]){V.font=`${v.fontStyle} ${v.fontWeight} ${parseFloat(v.fontSize)*g}px ${v.fontFamily}`,V.letterSpacing=v.letterSpacing==="normal"?"0px":`${parseFloat(v.letterSpacing)*g}px`,V.textAlign="left",V.textBaseline="alphabetic";let J=V.measureText(E);V.fillStyle=P,V.fillText(E,N.left-h.left,N.top-h.top+(N.height-J.fontBoundingBoxAscent-J.fontBoundingBoxDescent)/2+J.fontBoundingBoxAscent)}}};S(n)}function jr({value:o,orientation:a,disabled:n=!1}){let t=lo(null),d=lo(null);return uo(()=>{let f=t.current,h=f?.parentElement,g=f?.getContext("2d"),y=n?null:So();if(!f||!h||!g||!y)return;let S=window.matchMedia("(prefers-reduced-motion: reduce)"),m=null,p=!1,v=!1,T=!1,F=-1,_=!1,Q=null,ee=null,N=!1,x=!1,E=0,V=0,P=null,J=[0,0,0],j=[1,1,1],pe="white",xe=[1,1,1],be=C=>{let[O,z,oe]=C.map(w=>w<=.04045?w/12.92:((w+.055)/1.055)**2.4);return .2126*O+.7152*z+.0722*oe},de=C=>{let O=y.resolveColor(C),z=be([0,1,2].map(w=>Ze(xe[w],O[w],O[3]))),oe=be(xe);return(Math.max(z,oe)+.05)/(Math.min(z,oe)+.05)},Se=C=>de(pe)>=de(C)?pe:C,Le={x:0,v:0},ie={x:0,v:0},le={x:0,v:0},Ae={x:0,v:0},Pe={x:0,v:0},ge={x:0,v:0},Me={x:1,v:0},$e=C=>{Le.x=C.x,ie.x=C.y,le.x=C.w,Ae.x=C.h,Pe.x=C.r??Math.min(C.w,C.h)/2,Le.v=ie.v=le.v=Ae.v=Pe.v=0},mt=()=>[...h.querySelectorAll('[role="radio"], [role="tab"], [aria-pressed], [data-glass-option]')].map(C=>{let O=h.getBoundingClientRect(),z=C.getBoundingClientRect();return{el:C,x:z.left-O.left+z.width/2,y:z.top-O.top+z.height/2,w:z.width,h:z.height}}),pt=C=>C.length>=2&&Math.min(...C.map(O=>O.x+O.w/2))>Math.max(...C.map(O=>O.x-O.w/2))&&Math.max(...C.map(O=>O.y))-Math.min(...C.map(O=>O.y))>.5,k=()=>{if(a==="vertical"||a==="horizontal")v=a==="vertical";else{let C=h.getAttribute("aria-orientation")??h.getAttribute("data-orientation");v=C==="vertical"||C==="horizontal"?C==="vertical":pt(mt())}h.style.touchAction=v?"pan-x":"pan-y"},X=(C,O,z,oe,w)=>{if(v){let De=z.map(Ue=>Ue.y);return{x:oe.x,y:ce(O,Math.min(...De),Math.max(...De)),w:oe.w,h:oe.h,r:w}}let et=z.map(De=>De.x);return{x:ce(C,Math.min(...et),Math.max(...et)),y:oe.y,w:oe.w,h:oe.h,r:w}},Y=(C,O,z=mt())=>{let oe=v&&pt(z),w=null,et=1/0;for(let De of z){let Ue=v?Math.abs(De.y-O)+(oe?0:Math.max(0,Math.abs(De.x-C)-De.w/2)*4):Math.abs(De.x-C)+Math.abs(De.y-O)*4;Ue<et&&(et=Ue,w=De)}return w},K=()=>{p=!1,ge.x=ge.v=0,N=x=!1,Me.x=1,Me.v=0,P?.cancel(),P=null,m&&$e(m),delete h.dataset.glassMoving,delete h.dataset.glassTraveling,re.dirty=!0,setTimeout(()=>{let C=h.querySelector("[data-glass-highlight]")?.parentElement;!p&&C&&(pe=getComputedStyle(C).color)},400)},Te=!1,te=()=>{p||!m||($e(m),p=!0)},re={canvas:f,ctx:g,dirty:!1,visible:!1,step:(C,O)=>{if(!p||!m)return!1;if(O)return K(),!1;let z=m,oe=Q!==null||ee!==null;if(oe){let Ve=mt(),Mt=Q??Le.x,Bt=ee??ie.x,lt=Y(Mt,Bt,Ve);lt&&Ve.length&&(z=X(Mt,Bt,Ve,lt,m.r))}else N&&(z={x:Le.x,y:ie.x,w:le.x,h:Ae.x,r:m.r});let w=oe?Rn.drag:Rn.slide,et=wt(Le,z.x,w,C),De=wt(ie,z.y,w,C),Ue=wt(le,z.w,w,C),Ge=wt(Ae,z.h,w,C),qe=z.r!==null&&wt(Pe,z.r,w,C),we=!oe&&Math.hypot(Le.x-z.x,ie.x-z.y)>(v?m.h:m.w)*.06;Te&&!we&&!T&&!N&&!x&&y.light(re,{brief:!0}),Te=we;let st=T||we||N;!st||x?delete h.dataset.glassTraveling:"glassMoving"in h.dataset&&(h.dataset.glassTraveling="");let He=wt(ge,st?1:0,Rn.press,C),$t=wt(Me,x?0:1,Rn.press,C);if(x&&Me.x<.02)return K(),!1;let dt=et||De||Ue||Ge||He||qe||$t;return!dt&&!T&&!N&&!y.lit(re)&&K(),dt},lens:()=>{if(!p||!m)return null;let C=ce(Me.x,0,1.15);if(C<.02)return null;se();let O=ce(ge.x,-.12,1.15),z=ce(ge.x),oe=1-z,w=16,et=Math.max(m.h,Ae.x),De=Math.round(et*.3+6),Ue=Math.round(et*1.1+8),Ge=h.getBoundingClientRect();f.style.zoom=String(1/jn(h));let qe=Ae.x/jo*C,we=1+Fa*O,st=le.x/2*(1+Pa*O)*C,He=Ae.x/2*we*C,$t=Ze(jo*.42,62*Co,z),dt=m.r===null,Ve="glassCalm"in h.dataset?.3:1,Mt=dt?999:Math.min(Pe.x*we*C,st,He);return{left:-w,top:-De,width:Ge.width+2*w,height:Ge.height+De+Ue,unit:qe,cx:w+Le.x,cy:De+ie.x,hx:st,hy:He,radius:Mt,bodyX:0,bevel:dt?$t:Math.min($t,Mt/qe*1.2),band:dt?void 0:$t*.35,shadow:.12*Ze(.55,1,z),shadowSoftness:34*Co*Ze(.6,1,z),shadowOffset:22*Co*Ze(.5,1,z),strength:z,color:J,surface:j,edgeClear:0,refraction:{paint:(Bt,lt)=>{Bt.translate(w,De),lt.translate(w,De),Ia(Bt,lt,h,pe,Se,()=>{re.dirty=!0,y.wake()})},refract:Ze(6,37,z)*Co*Ze(.06,1,z)*Ve,magnify:.12*z,dispersion:.12*z*Ve,blurCenter:Ze(.35,4,oe),blurEdge:Ze(2.2,4,oe),frost:oe},cursorLight:!1,pointerLight:!1,reflection:{height:et,paint:(Bt,lt)=>{_r(Bt,document.body,{left:Ge.left-w,top:Ge.top-De,width:Ge.width+2*w,height:Ge.height+De+Ue},lt,{skip:Rt=>Rt===f||Rt.hasAttribute("data-glass-skip"),onStale:()=>{re.dirty=!0,y.wake()}})}},screenX:Ge.left+Le.x,screenY:Ge.top+ie.x}},drawn:()=>{!p||"glassMoving"in h.dataset||(h.dataset.glassMoving="",h.dataset.glassTraveling="")},lost:()=>{clearTimeout(E),clearTimeout(V),T=!1,F=-1,Q=ee=null,K()}},Qe=null,se=()=>{if(!Qe?.isConnected)return;let C=y.resolveColor(getComputedStyle(Qe).backgroundColor);J=[C[0],C[1],C[2]]},ke=()=>{let C=h.querySelector("[data-glass-highlight]"),O=C?.parentElement;if(!C||!O)return null;let z=h.getBoundingClientRect(),oe=O.getBoundingClientRect();if(oe.width<2||oe.height<2)return null;Qe=C,se();let w=ko(h.parentElement,y.resolveColor),et=getComputedStyle(h),De=h.classList.contains("g"),Ue=y.resolveColor(De?et.getPropertyValue("--g-tint").trim():et.backgroundColor);if(De)for(let He of[0,1,2])w[He]=Ze(w[He],Ue[He],Ue[3]);j=[w[0],w[1],w[2]],xe=[Ze(w[0],Ue[0],Ue[3]),Ze(w[1],Ue[1],Ue[3]),Ze(w[2],Ue[2],Ue[3])];let Ge=getComputedStyle(O);p||(pe=Ge.color);let qe=$r(C,oe.width,oe.height);(Ge.overflowX!=="visible"||Ge.overflowY!=="visible")&&(qe=Math.max(qe,$r(O,oe.width,oe.height)));let we=oe.width,st=oe.height;return{x:oe.left-z.left+we/2,y:oe.top-z.top+st/2,w:we,h:st,r:qe>=Math.min(we,st)/2-.5?null:qe}},xt=C=>{let O=pe,z=m,oe=ke();if(!(oe&&z&&Math.abs(oe.x-z.x)<.5&&Math.abs(oe.y-z.y)<.5&&Math.abs(oe.w-z.w)<.5&&Math.abs(oe.h-z.h)<.5&&oe.r===z.r)){if(N&&(N=x=!1,clearTimeout(V),P?.cancel(),P=null),!C||_||!oe||!z||!re.visible||S.matches){m=oe,p&&!T&&K(),re.visible||g.clearRect(0,0,f.width,f.height);return}pe=O,te(),m=oe,y.wake()}};d.current=xt,xt(!1);let yt=0,Gt=0,Ie=!1,Ye=C=>C.clientX-h.getBoundingClientRect().left,Et=C=>C.clientY-h.getBoundingClientRect().top,B=()=>{if(E=0,!T||p||!m||!re.visible)return;let C=mt();if(!C.length)return;let O=Q??yt,z=ee??Gt,oe=Y(O,z,C);if(!oe)return;$e(X(O,z,C,oe,m.r)),Me.x=Me.v=0,ge.x=1,ge.v=0,N=p=!0,Q=O,ee=z;let w=h.querySelector("[data-glass-highlight]");P=w?.animate([{opacity:getComputedStyle(w).opacity},{opacity:0}],{duration:140,easing:"ease-out",fill:"both"})??null,y.wake()},Jt=()=>{V=0,!(!N||T)&&(x=!0,P?.reverse(),y.wake())},Wt=null,Zt=C=>{if(C.pointerId!==F)return;let O=Ye(C),z=Et(C);if(!Ie&&Math.abs(v?z-Gt:O-yt)<4)return;Ie=!0,v?ee=z:Q=O,E&&(clearTimeout(E),B());let oe=Y(Q??Le.x,ee??ie.x)?.el??null;Wt&&oe!==Wt&&Br("selection"),Wt=oe,y.wake()},ot=C=>{if(C.pointerId===F){if(F=-1,removeEventListener("pointermove",Zt),removeEventListener("pointerup",ot),removeEventListener("pointercancel",ot),clearTimeout(E),E=0,T=!1,Ie&&(Q!==null||ee!==null)&&C.type==="pointerup"){let O=Y(Q??Le.x,ee??ie.x);O&&!O.el.querySelector("[data-glass-highlight]")?(O.el.dispatchEvent(new MouseEvent("mousedown",{bubbles:!0,cancelable:!0,button:0})),O.el.click()):N=!1}N&&(C.type==="pointercancel"?Jt():V=window.setTimeout(Jt,Ga)),Q=ee=null,y.wake()}},un=C=>{if(_=!1,C.button!==0||F!==-1||S.matches||!m||!re.visible)return;let O=C.target instanceof Element?C.target.closest('[role="radio"], [role="tab"], [aria-pressed], [data-glass-option]'):null;if(!O)return;clearTimeout(E),clearTimeout(V),x&&K(),k(),p||(m=ke()??m),T=!0,F=C.pointerId,Ie=!1,Wt=null,yt=Ye(C),Gt=Et(C),!p&&!O.querySelector("[data-glass-highlight]")&&!O.matches(':disabled, [aria-disabled="true"], [data-disabled]')?E=window.setTimeout(B,Da):te(),addEventListener("pointermove",Zt),addEventListener("pointerup",ot),addEventListener("pointercancel",ot),y.wake()},Nt=()=>{_=!0},Xt=C=>{F!==-1&&C.preventDefault()};h.addEventListener("pointerdown",un),h.addEventListener("keydown",Nt,{capture:!0}),h.addEventListener("dragstart",Xt);let Qt=h.style.touchAction;k();let he=new MutationObserver(()=>k());he.observe(h,{attributes:!0,attributeFilter:["aria-orientation","data-orientation"]});let vt=new IntersectionObserver(([C])=>{re.visible=C.isIntersecting,!re.visible&&!T&&(p&&K(),g.clearRect(0,0,f.width,f.height))});vt.observe(h);let kn=new ResizeObserver(()=>{k(),p||xt(!1)});return kn.observe(h),y.add(re),()=>{y.remove(re),g.clearRect(0,0,f.width,f.height),vt.disconnect(),kn.disconnect(),he.disconnect(),h.removeEventListener("pointerdown",un),h.removeEventListener("keydown",Nt,{capture:!0}),h.removeEventListener("dragstart",Xt),removeEventListener("pointermove",Zt),removeEventListener("pointerup",ot),removeEventListener("pointercancel",ot),clearTimeout(E),clearTimeout(V),P?.cancel(),h.style.touchAction=Qt,d.current=null,delete h.dataset.glassMoving,delete h.dataset.glassTraveling}},[n,a]),uo(()=>{d.current?.(!0)},[o]),co("f",{children:co("canvas",{ref:t,"aria-hidden":!0,style:{position:"absolute",zIndex:30,maxWidth:"none",pointerEvents:"none",width:0,height:0}})})}var Ko=.7;function Jo(){let o=lo(null);return uo(()=>{let a=o.current,n=a?.parentElement,t=n?.querySelector("input"),d=n?.querySelector("[data-track]"),f=n?.querySelector("[data-knob]"),h=a?.getContext("2d"),g=So();if(!a||!n||!t||!d||!f||!h||!g)return;let y=!1,S=!1,m={x:0,v:0},p={x:0,v:0},v=[1,1,1],T=()=>{let[x,E]=[Number(t.min),Number(t.max)],V=Number(n.dataset.inset??0)*jn(n);return V+(E>x?ce((Number(t.value)-x)/(E-x)):0)*(n.getBoundingClientRect().width-2*V)},F=()=>{y=S=!1,p.x=p.v=0,a.style.opacity="",delete n.dataset.lens,_.dirty=!0},_={canvas:a,ctx:h,dirty:!1,visible:!0,step:(x,E)=>{if(!y)return!1;if(E)return F(),!1;let V=wt(m,T(),Rn.drag,x),P=wt(p,S?1:0,Rn.press,x);if(!S){if(p.x<.05)return F(),!1;p.x<Ko&&delete n.dataset.lens}return a.style.opacity=String(S?1:ce(p.x/Ko)),V||P},lens:()=>{if(!y)return null;let x=jn(n);a.style.zoom=String(1/x);let E=n.getBoundingClientRect(),V=ce(p.x,-.1,1.15),P=ce(V),J=34*x,j=Ze(f.offsetWidth/2,f.offsetWidth/2+11,V)*x,pe=Ze(f.offsetHeight/2,f.offsetHeight/2+7,V)*x,xe=ko(n,g.resolveColor);return{left:-J,top:-J,width:E.width+2*J,height:E.height+2*J,unit:pe*2/108,cx:J+m.x,cy:J+E.height/2,hx:j,hy:pe,radius:999,bodyX:0,bevel:Ze(34,56,P),shadow:.12,shadowSoftness:30,shadowOffset:14,strength:P,color:v,surface:[xe[0],xe[1],xe[2]],edgeClear:0,refraction:{paint:(be,de)=>{for(let Se of[be,de]){let Le=(ie,le)=>{let Ae=ie.getBoundingClientRect();Se.beginPath(),Se.roundRect(J+Ae.left-E.left,J+Ae.top-E.top,Ae.width,Ae.height,Math.min(le*x,Ae.width/2,Ae.height/2)),Se.fillStyle=getComputedStyle(ie).backgroundColor,Se.fill()};Le(d,3);for(let ie of n.querySelectorAll("i, u"))Le(ie,3)}},refract:34*P,magnify:.18*P,dispersion:.12*P,blurCenter:Ze(4,.35,P),blurEdge:Ze(4,2.2,P),frost:1-P},cursorLight:!0,screenX:E.left+m.x,screenY:E.top+E.height/2}},drawn:()=>{y&&(S||p.x>=Ko)&&(n.dataset.lens="")},lost:F},Q=()=>{S=!0,y||(m.x=T(),m.v=0),y=!0,g.wake()},ee=()=>S&&g.wake(),N=()=>{S&&(S=!1,g.wake())};return n.addEventListener("pointerdown",Q),t.addEventListener("input",ee),addEventListener("pointerup",N),addEventListener("pointercancel",N),g.add(_),()=>{n.removeEventListener("pointerdown",Q),t.removeEventListener("input",ee),removeEventListener("pointerup",N),removeEventListener("pointercancel",N),g.remove(_),delete n.dataset.lens}},[]),co("canvas",{ref:o,"aria-hidden":"true",style:{position:"absolute",zIndex:3,maxWidth:"none",pointerEvents:"none",width:0,height:0}})}window.MzApp={mountAbove:Mr,prepareGlassEngine:Lr,lens:o=>Ho(jr,o),scrub:o=>Ho(Jo,o)({})};})();
