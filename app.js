(()=>{var Zr=(o=Date.now())=>new Date(o+108e5).toISOString().slice(0,10),lr=["fajr","dhuhr","asr","maghrib","isha"],Qr={mk:[21.4225,39.8262],md:[24.4672,39.6111]},ea={mk:[.3,1,-.15,1,0],md:[.3,.9,-.15,.95,-.05]},Pt=o=>o*Math.PI/180,bo=o=>o*180/Math.PI,oo=(o,a)=>o-a*Math.floor(o/a);function Do(o){let a=o-2451545,n=oo(357.529+.98560028*a,360),t=oo(280.459+.98564736*a,360),d=oo(t+1.915*Math.sin(Pt(n))+.02*Math.sin(Pt(2*n)),360),f=23.439-36e-8*a,h=bo(Math.atan2(Math.cos(Pt(f))*Math.sin(Pt(d)),Math.cos(Pt(d))))/15;return[bo(Math.asin(Math.sin(Pt(f))*Math.sin(Pt(d)))),t/15-oo(h,24)]}function ta(o){let a=new Intl.DateTimeFormat("en-u-ca-islamic-umalqura-nu-latn",{day:"numeric",month:"numeric",year:"numeric",timeZone:"UTC"}).formatToParts(new Date(`${o}T12:00:00Z`)),n=t=>Number(a.find(d=>d.type===t)?.value);return[n("year"),n("month"),n("day")]}var ir=new Map;function ur(o,a){let n=a+o,t=ir.get(n);if(t)return t;let[d,f]=Qr[a],[h,g]=o.split("-").map(Number),y=Number(o.slice(8));g<=2&&(h-=1,g+=12);let S=Math.floor(h/100),m=Math.floor(365.25*(h+4716))+Math.floor(30.6001*(g+1))+y+(2-S+Math.floor(S/4))-1524.5-f/360,p=b=>oo(12-Do(m+b)[1],24),v=(b,T,j)=>{let P=Do(m+T)[0],oe=(-Math.sin(Pt(b))-Math.sin(Pt(P))*Math.sin(Pt(d)))/(Math.cos(Pt(P))*Math.cos(Pt(d))),K=bo(Math.acos(Math.max(-1,Math.min(1,oe))))/15;return p(T)+(j?-K:K)},E=b=>v(-bo(Math.atan(1/(1+Math.tan(Pt(Math.abs(d-Do(m+b)[0])))))),b,!1),F={fajr:5,sunrise:6,dhuhr:12,asr:13,sunset:18};for(let b=0;b<2;b++)F={fajr:v(18.5,F.fajr/24,!0),sunrise:v(.833,F.sunrise/24,!0),dhuhr:p(F.dhuhr/24),asr:E(F.asr/24),sunset:v(.833,F.sunset/24,!1)};let H=b=>(b+3-f/15)*60,J=ea[a],Q=ta(o)[1]===9?120:90,_={fajr:Math.ceil(H(F.fajr)+J[0]),sunrise:Math.floor(H(F.sunrise)),dhuhr:Math.ceil(H(F.dhuhr)+J[1]),asr:Math.ceil(H(F.asr)+J[2]),maghrib:Math.ceil(H(F.sunset)+J[3]),isha:Math.ceil(H(F.sunset)+Q+J[4])};return ir.set(n,_),_}function cr(o=Date.now()){let a=new Date(o+108e5);return{date:Zr(o),minute:a.getUTCHours()*60+a.getUTCMinutes()+a.getUTCSeconds()/60}}var fe=(o,a,n)=>o+(a-o)*n;var{PI:Fe,sin:Me,cos:Be,tan:xr,asin:dr,atan2:rn,hypot:Dt,min:Oe,max:at,abs:yo,round:zt,floor:wo,ceil:hr}=Math,it=Fe*2,an=Fe/180,Ft=o=>(o=Oe(1,at(0,o)),o*o*o*(o*(o*6-15)+10)),jt=(o,a,n)=>(n=Oe(1,at(0,(n-o)/(a-o))),n*n*(3-2*n)),Gn=o=>(o=Oe(1,at(0,o)),1+2.2*(o-1)**3+1.2*(o-1)**2),te=(o,a,n)=>[fe(o[0],a[0],n),fe(o[1],a[1],n),fe(o[2],a[2],n)],q=(o,a=1)=>`rgba(${o.map(n=>zt(Oe(255,at(0,n)))).join()},${a})`;function Wo(o,a,n){let t=o/864e5-10957.5,d=(357.529+.98560028*t)*an,f=(280.459+.98564736*t+1.915*Me(d)+.02*Me(2*d))*an,h=23.439*an,g=dr(Me(h)*Me(f)),y=((18.697374558+24.06570982441908*t)*15+n)*an-rn(Be(h)*Me(f),Be(f)),S=a*an;return{el:dr(Me(S)*Me(g)+Be(S)*Be(g)*Be(y))/an,az:(rn(-Me(y),xr(g)*Be(S)-Me(S)*Be(y))/an+360)%360}}function yr(o){let{date:a,minute:n}=cr(o),t=ur(a,"mk");return at(...lr.map(d=>jt(-6,9,n-t[d])*(1-jt(24,31,n-t[d]))))}var na={top:[[13,15,24],[31,35,64],[24,36,58]],ground:[[13,15,21],[62,45,70],[21,25,33]],ink:[[232,222,200],[244,220,206],[238,230,212]],gold:[[226,178,96],[242,178,116],[230,186,104]],cloth:[[52,56,70],[176,146,176],[212,207,196]],lit:[[86,82,84],[255,204,164],[250,246,236]],dim:[[26,29,40],[92,70,116],[126,125,130]],blue:[[54,78,138],[62,52,120],[66,94,152]],shade:[[4,5,9],[24,14,40],[2,3,6]],marble:[[150,143,130],[206,176,172],[204,196,182]],low:[[44,46,62],[122,94,132],[118,117,124]],rib:[[150,128,92],[240,190,140],[150,118,68]],white:[[64,66,80],[214,184,190],[198,195,190]],sand:[[92,74,62],[214,150,120],[186,156,124]],stone:[[72,70,78],[206,170,176],[204,199,189]],brick:[[112,72,58],[196,116,98],[156,90,68]],pave:[[58,62,80],[96,82,112],[70,76,92]],cream:[[104,96,90],[232,186,164],[226,216,198]],shady:[[50,46,58],[122,82,116],[118,106,98]],band:[[84,66,60],[176,112,96],[176,140,108]],leaf:[[22,78,58],[40,100,78],[32,114,82]],leafDim:[[8,34,28],[30,52,62],[10,52,40]],dome:[[34,104,76],[62,128,92],[52,146,104]],domeDim:[[6,28,22],[16,44,44],[8,44,32]]},oa={top:[[216,221,238],[232,212,226],[243,239,231]],ground:[[233,235,243],[247,232,226],[243,239,231]],ink:[[52,54,74],[84,54,62],[44,39,34]],gold:[[178,132,54],[192,124,62],[190,142,58]],cloth:[[222,226,239],[250,231,224],[252,249,242]],lit:[[238,238,242],[255,219,190],[255,255,252]],dim:[[182,188,211],[206,176,192],[206,201,192]],blue:[[72,92,150],[92,78,150],[70,100,158]],shade:[[60,62,90],[96,52,70],[70,46,34]],marble:[[196,196,202],[222,196,186],[214,205,190]],low:[[170,175,196],[198,160,170],[198,193,184]],rib:[[160,134,92],[186,134,98],[182,152,98]],white:[[244,245,250],[255,243,237],[255,254,250]],sand:[[222,206,194],[242,200,172],[232,200,164]],stone:[[230,229,233],[250,230,220],[247,242,232]],brick:[[178,120,104],[204,124,98],[186,104,78]],pave:[[138,144,168],[168,144,156],[150,156,162]],cream:[[238,231,222],[252,230,210],[250,241,222]],shady:[[156,148,160],[184,146,148],[176,160,146]],band:[[196,166,142],[210,152,122],[206,168,132]],leaf:[[40,114,86],[46,118,86],[34,124,88]],leafDim:[[14,62,52],[26,64,58],[10,62,46]],dome:[[52,138,102],[64,146,104],[58,158,112]],domeDim:[[12,52,44],[18,54,48],[8,50,36]]};function ra(o,a){let n=(1-jt(4.5,9,o))*jt(-15,-6,o),t=jt(4.5,9,o),d=a?oa:na;return{c:Object.fromEntries(Object.keys(d).map(h=>[h,te(te(d[h][0],d[h][1],n),d[h][2],t)])),dusk:n,day:t}}var Vt=37,fr=.24,Go=1.5,[Ke,Sn,Nn,Je]=[-190,-72,70,58],Ot=-290,No=[-121,-226],Tn={x:-93,y:21,r:19},mr=[[-102,122],[-18,122],[66,122],[-186,122]],pr=[[Nn+5,Je+5,!1],[Ke-5,Je+5,!0]],aa=[[-27,0],[-18,-9],[-9,-18],[0,-9],[9,0],[18,9],[27,18],[-18,9],[-9,18],[0,9],[18,-9],[27,-18]],Io=[224,138,90],gr=[255,255,255],xo=[255,208,132];function Oo(o){let a=[...o].sort((t,d)=>t[0]-d[0]||t[1]-d[1]),n=t=>{let d=[];for(let f of t){for(;d.length>1;){let[h,g]=[d[d.length-2],d[d.length-1]];if((g[0]-h[0])*(f[1]-h[1])-(g[1]-h[1])*(f[0]-h[0])>0)break;d.pop()}d.push(f)}return d.pop(),d};return[...n(a),...n([...a].reverse())]}var ao=(o,a)=>{let n=(o%2?Vt*1.27:Vt)*a;return[Be(o*Fe/4)*n,Me(o*Fe/4)*n]},zo=(o,a,n,t)=>{let[d,f]=[ao(a,n),ao(a+1,n)];o.quadraticCurveTo((d[0]+f[0])/2*t,(d[1]+f[1])/2*t,f[0],f[1])};function br(o,a,n,t){let d=.97-.3*(1-a);for(let h=0;h<8;h++){let g=Be((h+.5)*Fe/4-n.from)*n.side;o.fillStyle=o.strokeStyle=q(te(n.c.cloth,g>0?n.c.lit:n.c.dim,yo(g))),o.lineWidth=.6,o.beginPath(),o.moveTo(0,0),o.lineTo(...ao(h,a)),zo(o,h,a,d),o.closePath(),o.fill(),o.stroke()}if(t<=0)return;o.globalAlpha*=t;let f=(h,g,y,S)=>{let m=h*a;o.beginPath();for(let p=0;p<8;p++){let v=Be((p+S)*Fe/4),E=Me((p+S)*Fe/4);o.moveTo(v*(m-y),E*(m-y)),o.lineTo(v*m-E*g,E*m+v*g),o.lineTo(v*(m+y),E*(m+y)),o.lineTo(v*m+E*g,E*m-v*g),o.closePath()}o.fill()};o.fillStyle=q(n.c.blue),f(16.5,2.5,4.6,0),f(12,1.7,3.2,.5),o.fillStyle=q(n.c.gold),f(24,1.05,2.1,.5),o.strokeStyle=q(n.c.gold,.8),o.lineWidth=.8,o.beginPath(),o.moveTo(...ao(0,a*.9));for(let h=0;h<8;h++)zo(o,h,a*.9,.97);o.stroke()}var sa=o=>Oe(1.1,o/402),ro=(o,a)=>(1-o**fe(2,2.15,a))**fe(.5,.62,a),wr=(o,a,n,t)=>{let[d,f]=[at(0,o-.01),Oe(.999,o+.01)],h=(ro(f,t)-ro(d,t))*a,g=(f-d)*n*9.7,y=Dt(h,g);return[g/y,-h/y]};function vr(o){let a=k=>k.getContext("2d",{willReadFrequently:!/Apple/.test(navigator.vendor)}),n=a(o),t=n,d=[],f=[],h=[],g=(k,W,Y)=>d.push({x:k,y:W,court:Y,d:Dt(k,W)/88-1.3,n:yo(k*7+W*13)%10/10,open:fr,speed:0,on:0,voice:0,size:0,full:1}),y=(k,W)=>({x:k,y:W,full:1,open:1,still:!0});for(let k of No)for(let W of[-144,-60,24])g(W,k,!0);for(let k of[-238,118,202]){for(let W of[-57,27,111])g(k,W,!1);for(let W of[-141,-226])f.push(y(k,W))}for(let k of[-144,-60,24])h.push(y(k,126));let S=[];for(let k=0;k<7;k++)for(let W=0;W<14;W++){let[Y,V,Te]=[-180+W*18.4,-61+k*18.2,(W+k)%2===0],ee=Dt(Y,V);ee<=(Te?64:60)||Dt(Y-Tn.x,V-Tn.y)<=(Te?30:27)||V>30&&(Y>52||Y<-170)||S.push({x:Y,y:V,r:Te?7.9:4.9,big:Te,d:ee})}let m=[];for(let k of d){let W=(Y,V,Te,ee)=>m.push({x:k.x+Y,y:k.y+V,a:Te,l:ee,u:k});for(let Y=0;Y<8;Y++){let V=Y*Fe/4,Te=Y%2?Vt*1.29:Vt-1;for(let ee=0;ee<5;ee++){let re=7+(Te-9)*(ee+.5)/5;W(Be(V)*re,Me(V)*re,V,(Te-9)/5+.6)}}for(let Y=0;Y<4;Y++)for(let V=0;V<6;V++){let Te=-Vt+7+(2*Vt-14)*(V+.5)/6,[ee,re]=[Be(Y*Fe/2),Me(Y*Fe/2)];W(ee*Vt-re*Te,re*Vt+ee*Te,Y*Fe/2+Fe/2,(2*Vt-14)/6+.6)}}for(let k of f)for(let W=0;W<16;W++){let Y=W*Fe/8;for(let Te of[11,17,23])m.push({x:k.x+Be(Y)*Te,y:k.y+Me(Y)*Te,a:Y,l:4.6,u:k,z:1.2*Math.sqrt(1-(Te/30)**2)});let V=Y+Fe/16;m.push({x:k.x+Be(V)*29,y:k.y+Me(V)*29,a:V+Fe/2,l:9.5,u:k})}for(let k of h){let W=(Y,V,Te,ee,re)=>{let Qe=Dt(Te-Y,ee-V)/re;for(let se=0;se<re;se++)m.push({x:k.x+fe(Y,Te,(se+.5)/re),y:k.y+fe(V,ee,(se+.5)/re),a:rn(ee-V,Te-Y),l:Qe*.78,u:k})};W(-36,-31,36,-31,8),W(36,-31,36,31,8),W(36,31,-36,31,8),W(-36,31,-36,-31,8);for(let Y of[18,-18])W(-27,0,-9,-Y,4),W(-9,-Y,9,0,4),W(-9,Y,9,0,4),W(9,0,27,Y,4)}let p=[];for(let k=0;p.length<m.length;k++){let W=86+k*14.5,Y=zt(it*W/10.6);for(let V=0;V<Y&&p.length<m.length;V++)p.push({r:W,a:(V+k%2/2)/Y*it,i:k})}let v=(k,W,Y)=>{let V=[...k].sort((Te,ee)=>W(Te)-W(ee));return Array.from({length:12},(Te,ee)=>V.slice(wo(V.length*ee/12),wo(V.length*(ee+1)/12)).sort((re,Qe)=>Y(re)-Y(Qe))).flat()},E=k=>(rn(k.y,k.x)+it)%it,F=p[p.length-1],H=F.i+1,J=F.r,Q=v(p,k=>k.r,k=>k.a),_=v(m,k=>Dt(k.x,k.y),E),b=new Float64Array(H),T=null,j=k=>{let W=(ee,re)=>Dt(ee[re]-ee[re-2],ee[re+1]-ee[re-1]),Y=k.map(ee=>{let re=0;for(let Qe=2;Qe<ee.length;Qe+=2)re+=W(ee,Qe);return re}),V=Y.reduce((ee,re)=>ee+re,0),Te=[];return k.forEach((ee,re)=>{let Qe=re===k.length-1?Q.length-Te.length:zt(Q.length*Y[re]/V),[se,ke]=[2,0];for(let xt=0;xt<Qe;xt++){let yt=(xt+.5)/Qe*Y[re];for(;ke+W(ee,se)<yt&&se<ee.length-2;)ke+=W(ee,se),se+=2;let Gt=(yt-ke)/(W(ee,se)||1),[Ie,Ye]=[fe(ee[se-2],ee[se],Gt)/10,fe(ee[se-1],ee[se+1],Gt)/10];Te.push({x:Ie,y:Ye,a:rn(ee[se+1]-ee[se-1],ee[se]-ee[se-2]),u:(Ye/100+.73)/1.46})}}),v(Te,ee=>Dt(ee.x,ee.y),E)},P=k=>{t.beginPath(),k.forEach((W,Y)=>Y?t.lineTo(...W):t.moveTo(...W)),t.closePath()},oe=(k,W,Y)=>{t.beginPath(),t.arc(k,W,at(0,Y),0,it)},K=(k,W,Y,V)=>{t.beginPath(),t.moveTo(k,W),t.lineTo(Y,V),t.stroke()},ie=()=>document.createElement("canvas"),ye=ie(),be=ie();be.width=be.height=128;{let k=a(be),W=k.createRadialGradient(64,64,0,64,64,64);W.addColorStop(0,"rgba(255,214,140,1)"),W.addColorStop(.25,"rgba(255,196,110,.38)"),W.addColorStop(1,"rgba(255,180,90,0)"),k.fillStyle=W,k.fillRect(0,0,128,128)}let me=[ie(),ie()],we=[ie(),ie(),ie(),ie()].map(k=>({c:k,key:""})),Le="",le="",ue=null,Ae=[0,0],Pe=-9,ge=!1,Se="",$e={top:"",ground:""},mt=0,pt=()=>{Le=le=Se="";for(let k of we)k.key=""};return o.addEventListener("contextrestored",pt),k=>{let{t:W,still:Y,light:V,pray:Te,hear:ee,intro:re}=k,Qe=performance.now();Qe-mt>1500&&pt(),mt=Qe;let se=k.p>.9995?1:k.p,[ke,xt]=[zt(k.w*k.dpr),zt(k.h*k.dpr)],yt=ue===null?0:Oe(.05,at(0,W-ue));ue=W;let Gt=fe(1,.8,Ft((se-.08)/.84)),Ie=(k.mid?.k??sa(k.w))*Gt,{x:Ye,y:Et}=k.mid??{x:k.w/2,y:246*Ie/Gt},B=k.dpr*Ie,Jt=B/Gt*.8,Wt=k.open&&se>.6;ge!==Wt&&(ge=Wt,Pe=W);let Zt=[(k.touch.x-Ye)/Ie,(k.touch.y-Et)/Ie],ot=se>=1;for(let e of d){let r=!Y&&W-Pe<(Wt?.35:.1)+e.d*.34+e.n*.25,s=k.touch.on*(1-jt(40,95,Dt(e.x-Zt[0],e.y-Zt[1]))),l=Wt!==r?1:at(fr,s);if(Y)e.open=l;else{let c=l>e.open?2.7:3.2;e.speed+=((l-e.open)*c*c-1.62*c*e.speed)*yt,e.open=at(.2,e.open+e.speed*yt),yo(e.speed)<.003&&yo(l-e.open)<.003?e.open=l:ot=!1}let u=Ft((se-.55-e.d*.045)/.31);e.on=u,e.voice=se>.5?ee(.03+e.d*.11,wo(e.n*15)):0,e.full=e.open*(1+.055*e.voice),e.size=Gn(u)*u**.3*(.15+.85*u)*e.full}let un=Y?1:Oe(1,yt*7);Ae=[fe(Ae[0],k.tilt[0],un),fe(Ae[1],k.tilt[1],un)];let[Nt,Xt]=Ae.map(e=>zt(e*40)/40),Qt=[-1.6+Nt*8,-6.5+Xt*8],he=[-.16+Nt*1.5,-.52+Xt*1.5],{el:vt}=k.sun,kn=[V,zt(vt*2),zt(k.sun.az/3),B],C=[V,zt(vt*2),zt(k.sun.az/3),Jt,Nt,Xt,Ye,Et,ke,xt].join(),I=ot&&k.live<=.01&&!re?`${C},${d.map(e=>e.open)}`:"";if(I&&I===Se)return $e;Se=I,(o.width!==ke||o.height!==xt)&&(o.width=ke,o.height=xt);let O=(e=B)=>t.setTransform(e,0,0,e,Ye*k.dpr,Et*k.dpr),ne=(e,r,s)=>{if(se<1&&s===void 0)return r();let l=we[e];l.key!==C&&(l.key=C,l.c.width=ke,l.c.height=xt,t=a(l.c),O(Jt),r(),t=n),t.save();let u=B/Jt;t.setTransform(u,0,0,u,Ye*k.dpr*(1-u),Et*k.dpr*(1-u)),t.globalAlpha=s??1,t.drawImage(l.c,0,0),t.restore()};t.setTransform(1,0,0,1,0,0),t.globalAlpha=1,t.clearRect(0,0,ke,xt),O();let{c:x,dusk:et,day:De}=ra(vt,V),Ue=k.sun.az*an,Ge=jt(-8,2.5,vt),qe=1-Ge,xe=[Me(Ue),-Be(Ue)],st=Oe(1/xr(at(vt,1)*an),2.5),He=e=>[-xe[0]*e*st,-xe[1]*e*st],$t=.23*jt(0,3.2,vt),dt=$t>.004,Ve=et*jt(-7,1,vt),Mt=at(qe,.8*et),Bt={c:x,side:fe(fe(.3,.8,Ve),.95,De),from:rn(xe[1],xe[0])},lt=q(x.shade,$t*(1+.9*et)*(V?1:2.2)),Rt=q(x.gold),Ee=Ft((se-.18)/.56),On=1-Ft((se-.02)/.3),en=re?Ft(re.e):1,cn=re&&en<1?at(.001,Gn((re.e-.2)/.7)):1,Kn=(e,r,s,l)=>{t.globalAlpha=l,V||(t.globalCompositeOperation="lighter"),t.drawImage(be,e-s,r-s,2*s,2*s),t.globalCompositeOperation="source-over",t.globalAlpha=1};if(Ve>.01){let[e,r]=[xe[0]*235,xe[1]*235],s=t.createRadialGradient(e,r,0,e,r,330);s.addColorStop(0,q(Io,(V?.5:.78)*Ve)),s.addColorStop(.45,q(Io,(V?.17:.26)*Ve)),s.addColorStop(1,q(Io,0)),t.fillStyle=s,t.fillRect(-Ye/Ie,-Et/Ie,k.w/Ie,k.h/Ie)}if(qe>.02){let e=t.createRadialGradient(0,0,30,0,0,215);e.addColorStop(0,V?`rgba(255,208,136,${.5*qe*(1-.55*Ee)})`:`rgba(255,232,196,${.24*qe*(1-.55*Ee)})`),e.addColorStop(1,V?"rgba(255,208,136,0)":"rgba(255,226,180,0)"),t.fillStyle=e,t.fillRect(-215,-260,430,480)}let Yt=(e,r,s,l,u,c,i,M,R=0)=>{for(let A=0;A<=M;A++){let z=A/M*.995,D=s*ro(z,R),[w,N]=wr(z,s,l,R),[$,G]=[e+he[0]*l*z,r+he[1]*l*z],ve=X=>q(te(c,u,Oe(1,at(0,.1+.95*(X*w*.78+N*fe(.45,.7,Ge)))))),Ce=t.createLinearGradient($-xe[0]*D,G-xe[1]*D,$+xe[0]*D,G+xe[1]*D);Ce.addColorStop(0,ve(-1)),Ce.addColorStop(.5,ve(0)),Ce.addColorStop(1,ve(1)),t.fillStyle=Ce,oe($,G,D),t.fill()}i&&zn(e,r,s,l,i,R)},zn=(e,r,s,l,u,c)=>{let i=Array.from({length:13},(M,R)=>R/12*.97).map(M=>[s*ro(M,c),e+he[0]*l*M,r+he[1]*l*M]);t.beginPath();for(let M=0;M<u;M++){let[R,A]=[Be((M+.5)*it/u),Me((M+.5)*it/u)];i.forEach(([z,D,w],N)=>N?t.lineTo(D+R*z,w+A*z):t.moveTo(D+R*z,w+A*z))}t.stroke()},Wn=(e,r,s)=>{let[l,u]=[e+he[0]*1.6*s,r+he[1]*1.6*s];t.strokeStyle=Rt,t.lineCap="round",t.lineWidth=1.3*s,oe(e,r,3.1*s),t.stroke(),t.lineWidth=2*s,K(e,r,l,u),t.fillStyle=q(te(x.gold,[255,246,214],.35)),oe(l,u,1.7*s),t.fill()};if(dt&&Ee<1){let e=He(40*cn),[r,s]=[Be(-.61)*cn,Me(-.61)*cn],l=[[-40,-45],[40,-45],[40,45],[-40,45]].map(([u,c])=>[r*u-s*c,s*u+r*c]);t.globalAlpha=1-Ee,t.fillStyle=lt,P(Oo([...l,...l.map(([u,c])=>[u+e[0],c+e[1]])])),t.fill(),t.globalAlpha=1}let tt=Ft((se-.44)/.34),ht=Nn-Ke,dn=te(x.white,gr,V?.6:.15);if(tt>0&&ne(0,()=>{let e=te(x.ground,x.pave,.13),r=t.createLinearGradient(0,Je+110,0,Je+230);r.addColorStop(0,q(e)),r.addColorStop(1,q(e,0)),t.fillStyle=r,t.fillRect(-300,Je+17.5,600,214.5);for(let[u,c]of[[-300,Ke-5],[Nn+5,300]])t.fillStyle=q(te(x.sand,x.white,.55)),t.fillRect(u,Ot,c-u,Sn-26-Ot),t.fillStyle=q(x.sand),t.fillRect(u,Sn-26,c-u,4);for(let u of f){if(t.fillStyle=q(te(x.white,x.low,.3)),t.fillRect(u.x-36,u.y-36,72,72),dt){let c=He(6);t.fillStyle=lt,oe(u.x+c[0],u.y+c[1],30),t.fill()}Yt(u.x,u.y,30,1.2,te(x.stone,gr,(V?.5:.2)*Ge),te(x.stone,x.low,.9),0,8),t.fillStyle=q(x.blue,.75);for(let c=0;c<16;c++){let i=(c+.5)*Fe/8;oe(u.x+Be(i)*18+he[0]*.96,u.y+Me(i)*18+he[1]*.96,1.5),t.fill()}Wn(u.x+he[0]*1.2,u.y+he[1]*1.2,.7)}for(let u of h){t.fillStyle=q(te(x.ground,x.pave,.2)),t.fillRect(u.x-36,u.y-31,72,62),t.fillStyle=q(x.brick,.85);for(let[c,i]of aa)t.fillRect(u.x+c-1.9,u.y+i-1.9,3.8,3.8);t.strokeStyle=q(te(x.ink,x.ground,.25),.8),t.lineWidth=1.3,t.strokeRect(u.x-13,u.y-4,8,8)}if(dt){let u=He(9);t.fillStyle=lt,P(Oo([[Ke,Ot],[Nn,Ot],[Nn,Je],[Ke,Je]].flatMap(c=>[c,[c[0]+u[0],c[1]+u[1]]]))),t.fill();for(let[c,i]of[[Nn+3,Je+4],[Ke-3,Je+4]]){let M=(R,A)=>[c-xe[1]*R+He(A)[0],i+xe[0]*R+He(A)[1]];for(let[R,A,z]of[[8.5,0,22],[5.5,22,42]])P([M(-R,A),M(R,A),M(R,z),M(-R,z)]),t.fill();P([M(-3.5,42),M(3.5,42),M(0,66)]),t.fill()}}t.fillStyle=q(x.sand),t.fillRect(Ke+6,Je+3,ht-12,13),t.fillStyle=q(te(x.sand,x.stone,.5)),t.fillRect(Ke+6,Je+14.5,ht-12,3),t.strokeStyle=q(x.gold,.7),t.lineWidth=.7,t.strokeRect(Ke+6,Je+3,ht-12,14.5);let s=(ht-16)/17;t.strokeStyle=q(te(x.sand,x.low,.55),.7),t.beginPath();for(let u=1;u<17;u++)t.moveTo(Ke+8+s*u,Je+4),t.lineTo(Ke+8+s*u,Je+14);if(t.stroke(),Mt>.03)for(let u=0;u<17;u++){let c=Ke+8+s*(u+.5),i=t.createRadialGradient(c,Je+18,0,c,Je+18,13);i.addColorStop(0,q(xo,.55*Mt)),i.addColorStop(1,q(xo,0)),t.fillStyle=i,t.beginPath(),t.arc(c,Je+17.8,13,0,Fe),t.fill()}let l=(u,c)=>{t.fillStyle=q(c),t.fillRect(Ke-u,Ot-u,ht+2*u,Je-Ot+2*u)};l(3.5,te(x.white,x.low,.18)),t.strokeStyle=q(x.gold,.8),t.lineWidth=.8,t.strokeRect(Ke-3.5,Ot-3.5,ht+7,Je-Ot+7),t.setLineDash([2.4,2.4]),t.strokeStyle=q(te(x.white,x.low,.75)),t.lineWidth=1.6,t.strokeRect(Ke-1.2,Ot-1.2,ht+2.4,Je-Ot+2.4),t.setLineDash([]),l(-1.5,te(x.white,x.low,.34)),t.fillStyle=q(te(x.white,x.low,.1)),t.fillRect(Ke+1.5,Ot,ht-3,Sn-Ot),t.fillStyle=q(te(x.white,x.low,.5)),t.fillRect(Ke+1.5,Sn-1,ht-3,1.6);for(let u of No)t.fillStyle=q(te(te(x.ground,x.low,.55),x.ink,.06)),t.fillRect(Ke+4,u-41,ht-8,82),t.strokeStyle=q(x.gold,.75),t.lineWidth=.9,t.strokeRect(Ke+4,u-41,ht-8,82);t.strokeStyle=q(x.white,.55),t.lineWidth=1;for(let u=Sn+2;u<Je;u+=18.2)K(Ke+2,u,Nn-2,u)},tt),dt&&se>.5)for(let e of[!0,!1]){if(t.save(),t.beginPath(),e)for(let s of No)t.rect(Ke+4.5,s-40.5,ht-9,81);else t.rect(-900,Sn-22,1800,900),t.rect(Ke-4,Sn-22,ht+8,Je+17.5-Sn+22);t.clip("evenodd");let r=He(8.5);t.fillStyle=lt;for(let s of d)if(!(s.court!==e||s.on<=.01)){t.save(),t.globalAlpha=s.on,t.translate(s.x+r[0],s.y+r[1]),t.beginPath(),t.moveTo(...ao(0,s.size));for(let l=0;l<8;l++)zo(t,l,s.size,.97-.3*(1-Oe(1,s.size)));t.fill(),t.restore()}t.restore()}if(tt>0){let e=[...kn,Nt,Xt].join();if(e!==le){le=e;let r=4*B;me.forEach((s,l)=>{s.width=s.height=hr(40*r),t=a(s),t.setTransform(r,0,0,r,s.width/2,s.height*.6),dt&&(t.strokeStyle=lt,t.lineCap="round",t.lineWidth=20,K(0,0,...He(2.1))),t.fillStyle=q(te(x.white,x.low,.55)),oe(0,0,11.4),t.fill(),t.strokeStyle=q(te(x.low,x.shade,.25),.4),t.lineWidth=.42,Yt(0,0,10,1.05,dn,te(x.low,x.shade,.12),l?0:24,14,.5),l||(t.fillStyle=Rt,oe(he[0]*1.05,he[1]*1.05-.6,1.1),t.fill())}),t=n}S.forEach((r,s)=>{let l=Gn((se-.6-r.d*.0011)/.2);if(l<=0)return;let u=r.r*l*(1+.1*ee(.04+r.d*.0022,s%16));t.drawImage(me[r.big?0:1],r.x-2*u,r.y-2.4*u,4*u,4*u)}),ne(1,()=>{let r=(l,u,c,i)=>{for(let M=0;M<16;M++){let R=(M+.5)*it/16,A=R+it/32;if(Me(A)<-.1)continue;let z=.5+.5*(Be(A)*xe[0]+Me(A)*xe[1]),D=(w,N)=>[l+Be(w)*c+he[0]*N,u+Me(w)*c+he[1]*N];t.fillStyle=t.strokeStyle=q(te(te(x.low,x.shade,.08),dn,.2+.8*z)),t.lineWidth=.4,P([D(R,0),D(R+it/16,0),D(R+it/16,i),D(R,i)]),t.fill(),t.stroke(),t.fillStyle=q(te(te(x.low,[50,40,46],.6),xo,.92*Mt)),P([D(A-.055,i*.2),D(A+.055,i*.2),D(A+.055,i*.6),D(A,i*.82),D(A-.055,i*.6)]),t.fill()}P(Array.from({length:16},(M,R)=>[l+Be((R+.5)*it/16)*c+he[0]*i,u+Me((R+.5)*it/16)*c+he[1]*i])),t.fillStyle=q(te(x.white,x.low,.15)),t.fill(),t.strokeStyle=q(x.gold,.85),t.lineWidth=1,t.stroke()},s=Gn((se-.66)/.24);if(s>0){r(Tn.x,Tn.y,Tn.r*1.12*s,s);let[l,u]=[Tn.x+he[0]*s,Tn.y+he[1]*s];t.strokeStyle=q(te(x.low,x.shade,.3),.5),t.lineWidth=.5,Yt(l,u,Tn.r*s,2.3*s,dn,te(x.low,x.shade,.14),28,18,.7),Wn(l+he[0]*2.3*s,u+he[1]*2.3*s,.7*s)}t.globalAlpha=tt,r(0,0,50*tt,1.7*tt),t.globalAlpha=1})}let fo=Vt*2.7,Jn=kn.join();if(se>.5&&Jn!==Le){Le=Jn,ye.width=ye.height=hr(fo*B);let e=a(ye);e.setTransform(B,0,0,B,ye.width/2,ye.height/2),br(e,1,Bt,1)}for(let e of d){if(e.on<.01)continue;let r=Oe(1,e.on*2.5),[s,l]=[e.x+he[0]*Go*e.on,e.y+he[1]*Go*e.on];if(t.save(),t.globalAlpha=r,t.strokeStyle=q(te(x.gold,x.dim,.5)),t.lineWidth=2,K(e.x,e.y,s,l),t.translate(s,l),e.on>.999&&e.open>.98){let u=fo*e.size;t.drawImage(ye,-u/2,-u/2,u,u)}else br(t,e.size,Bt,Ft((Oe(e.on,e.open)-.5)/.5));qe>.05&&Kn(0,0,24+6*e.voice,qe*e.on*(.62+.3*e.voice)),t.globalAlpha=1,t.fillStyle=Rt,oe(0,0,2.7*e.on),t.fill(),t.restore()}let Lo=(1-.55*k.live)*(1-Te),Zn=[];for(let e=0;e<H;e++)b[e]+=yt*.935/Math.sqrt(86+e*14.5)*Lo,Zn.push(se<.5?ee(e*.055,Oe(15,e*2+1)):0);let Xn=()=>Array.from({length:10},()=>new Path2D),[mo,po]=[Xn(),Xn()],hn=Array(H).fill(null),tn=re&&en<1?T??=j(re.lines):null,Un=e=>e-it*zt(e/it),fn=e=>e-Fe*zt(e/Fe);for(let e=0;e<Q.length;e++){let r=Q[e],s=_[e],l=Ft((se-.06-r.r/J*.16)/.62),u=r.a-b[r.i],c=Zn[r.i],i=r.r+4.5*c*(1-l);if(l<=0&&!tn){let U=(5.2+2.2*Te+2.4*c)/2,[ae,pe,ce,Z]=[Be(u)*i,Me(u)*i,-Me(u)*U,Be(u)*U],We=hn[r.i]??=new Path2D;We.moveTo(ae-ce,pe-Z),We.lineTo(ae+ce,pe+Z);continue}let M=fe(1,s.u.full,l),R=(s.z??(s.u.still?0:Go))*l,A=s.u.x+(s.x-s.u.x)*M+he[0]*R,z=s.u.y+(s.y-s.u.y)*M+he[1]*R,D=u+Un(rn(z,A)-u)*l,w=fe(i,Dt(A,z),l),[N,$]=[Be(D)*w,Me(D)*w],G=D+Fe/2+fn(s.a-(D+Fe/2))*l,ve=fe(5.2,s.l*M,l)*(1-.82*Me(Fe*Oe(1,l))),Ce=fe(1-.55*Oe(1,(r.r-86)/170),s.u.open<.6?.4:1,l);if(tn){let U=tn[e];if(1-U.u>re.trace*1.02)continue;let ae=Ft(re.e*1.4-.4*r.r/J),pe=rn(U.y,U.x),ce=pe+Un(rn($,N)-pe)*ae-.55*Me(Fe*ae),Z=fe(Dt(U.x,U.y),Dt(N,$),ae);N=fe(U.x,Be(ce)*Z,Oe(1,ae*6)),$=fe(U.y,Me(ce)*Z,Oe(1,ae*6)),G=U.a+fn(G-U.a)*ae,ve=fe(1.8,ve,ae),Ce=fe(.98,Ce,ae)}let X=(l>.5&&!tn?po:mo)[Oe(9,wo(Ce*10))];X.moveTo(N-Be(G)*ve/2,$-Me(G)*ve/2),X.lineTo(N+Be(G)*ve/2,$+Me(G)*ve/2)}t.lineCap="round";let Cn=Ft((se-.25)/.5);if(hn.forEach((e,r)=>{if(!e)return;let s=Zn[r];t.globalAlpha=Oe(1,(1-.55*Oe(1,r*14.5/170))*.74*(1+.45*s)),t.strokeStyle=q(te(x.ink,x.gold,.85*s)),t.lineWidth=2.5+1.1*s,t.stroke(e)}),t.strokeStyle=q(te(x.gold,te(x.ink,x.rib,Cn),tn?Ft((re.e-.3)/.6):1)),t.lineWidth=tn?fe(fe(1.5,2.5,en),1.05,Cn*en):fe(2.5,1.05,Cn),se>.06||tn)for(let e of[mo,po])e.forEach((r,s)=>{t.globalAlpha=(s+.6)/10*fe(.74,.9,Cn),t.stroke(r)});t.globalAlpha=1,se>.7&&ne(2,()=>{let e=Gn((se-.7)/.24);for(let[s,l]of mr){let[u,c]=[s+he[0]*2.6*e,l+he[1]*2.6*e];if(t.lineCap="round",dt){let i=He(17*e);t.strokeStyle=lt,t.lineWidth=2.6,K(s,l,s+i[0],l+i[1])}t.strokeStyle=q(te(x.cream,x.low,.62)),t.lineWidth=2.2,K(s,l,u,c),t.fillStyle=Rt,oe(u,c,3.1),t.fill(),t.fillStyle=q(te(x.gold,[255,246,214],.6)),oe(u,c,1.3),t.fill()}let r=Gn((se-.72)/.24);if(r>0)for(let[s,l,u]of pr)Hn(s,l,r,u)});function Hn(e,r,s,l){let u=te(x.cream,[255,250,236],(V?.5:.2)*Ge),{shady:c,band:i}=x,M=X=>[e+he[0]*X*s,r+he[1]*X*s],R=Dt(he[0],he[1]),[A,z]=[-he[0]/R,-he[1]/R],D=(X,U,ae,pe,ce)=>{let Z=M(ae),We=(pe+ce)*it/X;return[Z[0]+Be(We)*U,Z[1]+Me(We)*U]},w=(X,U,ae,pe)=>Array.from({length:X},(ce,Z)=>D(X,U,ae,Z,pe)),N=(X,U,ae,pe,ce)=>{t.fillStyle=q(ce),P(w(X,U,ae,pe)),t.fill()},$=(X,U,ae,pe,ce,Z=u,We=c,kt=.3)=>{let rt=X<=8?.5:0;for(let At=0;At<X;At++){let ze=(At+.5+rt)*it/X;if(Be(ze)*A+Me(ze)*z<=-.02)continue;let yn=.5+.5*(Be(ze)*xe[0]+Me(ze)*xe[1]),vn=jt(.08,.92,yn)*fe(.55,1,at(Ge,.75))+.06*Me(ze);t.fillStyle=t.strokeStyle=q(te(We,Z,Oe(1,at(0,vn)))),t.lineWidth=.35,P([D(X,U,pe,At,rt),D(X,U,pe,At+1,rt),D(X,ae,ce,At+1,rt),D(X,ae,ce,At,rt)]),t.fill(),t.stroke()}let[St,ut]=[M(pe),M(ce)],Ct=t.createLinearGradient(ut[0],ut[1]+ae,St[0],St[1]+U);Ct.addColorStop(0,`rgba(30,18,26,${kt})`),Ct.addColorStop(Oe(.9,3.4/at(1,(ce-pe)*R*s)),"rgba(30,18,26,0)"),Ct.addColorStop(1,Mt>.03?`rgba(255,196,110,${.42*Mt})`:"rgba(30,18,26,0)"),t.fillStyle=Ct,P(Oo([...w(X,U,pe,rt),...w(X,ae,ce,rt)])),t.fill()},G=(X,U,ae)=>{let pe=M(X);t.fillStyle="rgba(40,24,30,.25)",oe(pe[0]-xe[0]*ae,pe[1]-xe[1]*ae,U),t.fill()},ve=(X,U,ae,pe)=>{$(16,X,U,ae-.62,ae,te(u,i,.35),te(c,[60,40,40],.3),.45),$(16,U,U,ae,ae+.42,u,c,0),N(16,U,ae+.42,0,te(u,c,.12)),G(ae+.42,pe*1.18,1.5),t.strokeStyle=q(x.gold,.95),t.lineWidth=.75,oe(...M(ae+.42),U),t.stroke(),t.strokeStyle=q(te(x.gold,c,.45),.8),t.lineWidth=.4;for(let ce=0;ce<24;ce++)Me(ce*it/24)>-.1&&K(...D(24,U,ae,ce,0),...D(24,U,ae+.42,ce,0))},Ce=(X,U,ae,pe)=>{let ce=M(U),Z=(We,kt)=>[ce[0]-We-A*kt,ce[1]+X-z*kt];for(let[We,kt]of[[1.35,te(u,x.gold,.5)],[1,te(te(c,[40,28,34],.55),xo,.92*Mt)]]){let[rt,St]=[ae*We,pe*We*R/8.8];t.fillStyle=q(kt),P([Z(-rt,-St),Z(-rt,St*.35),Z(-rt*.6,St*.85),Z(0,St*1.2),Z(rt*.6,St*.85),Z(rt,St*.35),Z(rt,-St)]),t.fill()}};$(4,14.6,14.2,-2.4,-1.8,te(u,i,.4),c,0),$(4,13,12.4,-1.8,5.2),Ce(9,1.9,1.7,3.6),Ce(8.9,4,1.5,2.6),$(4,12.4,14.4,5.2,5.6,u,c,.4),$(4,14.4,14.4,5.6,6),N(4,14.4,6,.5,te(u,c,.14)),G(6,9.4,2),t.strokeStyle=q(x.gold,.95),t.lineWidth=.8,P(w(4,14.4,6,.5)),t.stroke();for(let X=0;X<9;X++)$(8,8.3-X*.06,8.24-X*.06,6+X*.36,6.36+X*.36,X%2?te(u,i,.8):u,X%2?te(c,i,.3):c,X===8?.4:0);if(Ce(7.7,7.2,1.2,2.3),ve(7.8,11,9.8,6.2),$(20,6.1,5.7,10.22,12.6),Ce(5.9,11.1,.95,2),ve(5.7,8.4,13.2,4.2),l)$(20,4.2,4,13.62,14.8),$(20,4,5.2,14.8,15),$(24,5.2,.25,15,19.4,x.leaf,x.leafDim,0);else{t.lineWidth=1.2;for(let U=0;U<8;U++)t.strokeStyle=q(U<4?u:c),K(...D(8,3.7,13.62,U,.5),...D(8,3.7,15,U,.5));$(20,3.6,5,15,15.25,u,c,.2);let X=[4.4,4.9,4.7,3.9,2.6,1.3,.5,.2];for(let U=1;U<X.length;U++)$(20,X[U-1],X[U],15.25+(U-1)*.38,15.25+U*.38,u,c,0)}Wn(...M(l?19.4:17.9),.85)}if(qe>.05&&se>.72){let e=Oe(1,Gn((se-.72)/.24));for(let[r,s]of mr)Kn(r+he[0]*2.6*e,s+he[1]*2.6*e,20,.8*qe*e);for(let[r,s]of pr)for(let l of[6.3,10.4,13.8])Kn(r+he[0]*l*e,s+he[1]*l*e,20,.17*qe*e)}t.save(),t.scale(cn,cn);let mn=fe(-.61,0,Ee);t.rotate(mn);let Qn=q(x.marble);if(On>0){t.globalAlpha=On;let e=-52+8*(1-On),r=(l,u)=>{t.strokeStyle=l,t.lineWidth=u,t.lineCap="butt",t.beginPath(),t.ellipse(0,e,33,27,0,Fe*1.04,Fe*1.96),t.stroke()};r(Qn,5),r(q(x.gold,.7),.7),t.fillStyle=Rt;for(let l of[1.1,1.5,1.9])oe(Be(l*Fe)*33,e+Me(l*Fe)*27,1.9),t.fill();t.fillStyle=q(x.ground),oe(113,14,9.5),t.fill();let s=t.createRadialGradient(112,12,0,113,14,5.5);s.addColorStop(0,"#fff0c0"),s.addColorStop(1,Rt),t.fillStyle=s,oe(113,14,5.2),t.fill(),t.strokeStyle=q(x.gold,.6),t.lineWidth=.8,oe(113,14,7.4),t.stroke(),t.globalAlpha=1}let[eo,Ln]=[Be(-mn),Me(-mn)],pn=([e,r])=>[eo*e-Ln*r,Ln*e+eo*r],gn=pn(xe),[Ne,bn]=pn(Qt).map(e=>e*(1-.5*Ee)),[wn,je,Ut]=[46,5.3,1.7],[_n,Bn]=pn(he),xn=fe(40,wn,Ee),An=fe(45,wn,Ee),Pn=(e,r,s,l=0)=>{t.beginPath(),t.roundRect(-xn*e+r+l,-An*e+s+l,2*(xn*e-l),2*(An*e-l),at(0,Oe(fe(2,wn,Ee),xn-l)))};if(ne(3,()=>{Ee>0&&dt&&(t.globalAlpha=Ee,t.strokeStyle=lt,t.lineCap="round",t.lineWidth=92,K(0,0,-gn[0]*11*st,-gn[1]*11*st)),Ee<1&&(t.globalAlpha=1-Ee,t.fillStyle=Qn,Pn(1.055,0,0),t.fill()),t.globalAlpha=1;let e=Ee>0?34:12;for(let r=0;r<=e;r++){let s=r/e,l=s>.55&&s<.7,u=te([6,6,7],[22,20,19],s*Ge),c=s*.995,i=fe(1,ro(c,1),Ee);if(Ee>0){let[M,R]=wr(c,wn,je,1),A=$=>q(te(l?te(x.gold,u,Ee):u,te(x.domeDim,x.dome,Oe(1,at(0,.08+.95*($*M*.78+R*fe(.45,.7,Ge))))),Ee)),[z,D,w]=[_n*(Ut+je*c),Bn*(Ut+je*c),xn*i],N=t.createLinearGradient(z-gn[0]*w,D-gn[1]*w,z+gn[0]*w,D+gn[1]*w);N.addColorStop(0,A(-1)),N.addColorStop(.5,A(0)),N.addColorStop(1,A(1)),t.fillStyle=N}else t.fillStyle=l?Rt:q(u);Pn(i,fe(Ne*s,_n*(Ut+je*c),Ee),fe(bn*s,Bn*(Ut+je*c),Ee)),t.fill()}}),Ee>.55&&(t.globalAlpha=Ft((Ee-.55)/.45),t.strokeStyle=`rgba(255,255,255,${.16+.3*(se>.5?ee(0,4):0)})`,t.lineWidth=.7,zn(he[0]*Ut,he[1]*Ut,wn,je,36,1),t.globalAlpha=1),t.translate(fe(Ne,_n*(Ut+je),Ee),fe(bn,Bn*(Ut+je),Ee)),Ee<1){t.globalAlpha=1-Ee,t.fillStyle=q(te([12,12,14],[27,25,24],Ge)),Pn(fe(1,.06,Ee),0,0),t.fill(),t.strokeStyle=q(te([60,58,60],[58,54,50],Ge)),t.lineWidth=1,Pn(1,0,0,1),t.stroke(),t.fillStyle=Rt,t.fillRect(-2.2,-An-7,4.4,13);let[e,r]=[xn-Ne*.55+.6,An-bn*.55+.6],s=(M,R)=>q(te(M,R,at(Ge,.45))),l=t.createLinearGradient(e-5,r-5,e+5,r+5);l.addColorStop(0,s([120,126,138],[250,251,253])),l.addColorStop(.5,s([84,90,102],[176,182,192])),l.addColorStop(1,s([110,116,128],[232,235,240]));let u=(M,R,A=0,z=it)=>{t.beginPath(),t.ellipse(e,r,M,R,-Fe/4,A,z)};t.fillStyle=l,t.strokeStyle="rgba(40,42,50,.55)",t.lineWidth=.5,u(6.6,5.2),t.fill(),t.stroke(),t.fillStyle="#0d0b0c",u(3.7,2.7),t.fill(),t.strokeStyle="rgba(255,255,255,.7)",u(5.2,3.9,Fe*.95,Fe*1.6),t.stroke();let[c,i]=[fe(32,2,Ee),fe(37,2,Ee)];t.globalAlpha=1,t.strokeStyle=Rt,t.lineWidth=1.6,t.beginPath(),t.roundRect(-c,-i,2*c,2*i,fe(1.5,c,Ee)),t.stroke()}Ee>.6&&Wn(0,0,1.35*Ft((Ee-.6)/.4)),t.restore();let Fn=300*Ie;if(tt>0&&(Ye>Fn||k.w-Ye>Fn)){t.setTransform(k.dpr,0,0,k.dpr,0,0);let e=t.createLinearGradient(Ye-Fn,0,Ye+Fn,0);for(let[r,s]of[[0,1-tt],[.16,1],[.84,1],[1,1-tt]])e.addColorStop(r,`rgba(0,0,0,${s})`);t.globalCompositeOperation="destination-in",t.fillStyle=e,t.fillRect(0,0,k.w,k.h),t.globalCompositeOperation="source-over"}return $e={top:q(x.top),ground:q(x.ground)},$e}}var En=[[21.4225,39.8262],[24.4672,39.6111]];function Mr(o,a){let n=o.appendChild(document.createElement("canvas")),t=n.getContext("2d",{willReadFrequently:!/Apple/.test(navigator.vendor)}),d=document.createElement("canvas"),f=vr(d),h=a.world==="md"?1:0,g=h,y=0,S=0,m=0,p=0,v=0,E=0,F=!1,H={at:0,p:-1,sun:Wo(Date.now(),En[0][0],En[0][1]),pray:0},J=()=>{let b=o.clientWidth,T=o.clientHeight;if(!b||!T)return;let j=Math.min(devicePixelRatio||1,2,Math.sqrt(9e5/(b*T))),P=Date.now();(P-H.at>1e3||g!==H.p)&&(H={at:P,p:g,sun:Wo(P,En[0][0]+(En[1][0]-En[0][0])*g,En[0][1]+(En[1][1]-En[0][1])*g),pray:yr(P)});let{ground:oe}=f({w:b,h:T,dpr:j,p:g,t:y,light:!1,sun:H.sun,pray:H.pray,live:S,open:!0,touch:{x:0,y:0,on:0},tilt:[0,0],still:a.still,hear:()=>0,mid:{x:b/2,y:T*.52,k:T/330}}),K=d.width,ie=d.height;n.width!==K||n.height!==ie?(n.width=K,n.height=ie):t.clearRect(0,0,K,ie),t.fillStyle=oe,t.fillRect(0,0,K,ie),t.drawImage(d,0,0),t.globalCompositeOperation="destination-in";let ye=Math.min(K/2,ie*.82),be=t.createRadialGradient(0,0,0,0,0,1);for(let me=0;me<=8;me++){let we=me/8;be.addColorStop(.45+.55*we,`rgba(0,0,0,${1-we*we*(3-2*we)})`)}t.setTransform(ye,0,0,ie/2,K/2,ie/2),t.fillStyle=be,t.fillRect(-9,-9,18,18),t.setTransform(1,0,0,1,0,0),t.globalCompositeOperation="source-over"},Q=b=>{m=0;let T=Math.min(.05,(b-p)/1e3);if(p=b,y+=T,g=Math.abs(h-g)<8e-4?h:g+(h-g)*(1-Math.exp(-T*3.4)),S+=((a.playing()?1:0)-S)*(1-Math.exp(-T*3)),S<.01&&(S=0),b-v>Math.max(g!==h?0:30,E*4)){v=b;let j=performance.now();J(),E=E*.8+(performance.now()-j)*.2}F&&!document.hidden&&(m=requestAnimationFrame(Q))},_=()=>{F&&!m&&!a.still&&(p=performance.now(),m=requestAnimationFrame(Q))};return J(),new IntersectionObserver(([b])=>{F=b.isIntersecting,_()}).observe(o),new ResizeObserver(J).observe(o),document.addEventListener("visibilitychange",_),{setWorld(b){h=b==="md"?1:0,a.still&&(g=h,J())}}}/*! Liquid Glass UI, (c) 2026 Bilal Abdullah Gürşen, MIT: github.com/bilalgursen/liquid-glass at eb79ea7. Licence: public/licences/liquid-glass.txt */function wt(o,a,{omega:n,zeta:t},d){let f=o.x-a;if(t>.9995){let y=o.v+n*f,S=Math.exp(-n*d);o.x=a+(f+y*d)*S,o.v=(o.v-n*y*d)*S}else{let y=n*Math.sqrt(1-t*t),S=(o.v+t*n*f)/y,m=Math.exp(-t*n*d),p=Math.cos(y*d),v=Math.sin(y*d),E=(f*p+S*v)*m;o.x=a+E,o.v=m*y*(S*p-f*v)-t*n*E}let h=Math.max(1,Math.abs(a)),g=Math.abs(o.x-a)<5e-4*h&&Math.abs(o.v)<.005*h;return g&&(o.x=a,o.v=0),!g}var so={amount:3.55,stack:3,select:.45,selectReach:1.6,selectSpread:1.2,selectLeave:.5,reach:1.65,spread:3,hold:.2,riseSpeed:60,fadeSpeed:5.5,spreadSpeed:5,cover:.9,coverUntil:.1,coverFadeSpeed:10,halo:.35},Re={line:1,band:.7,depth:.58,fall:1,soft:1,gain:1.8,dim:.65,under:.08,underFull:.24,reach:.55,reachMin:24,reachMax:96,near:.25,mid:.35,far:.4,bounce:.6,tint:1,fade:600},Uo={...so,reach:.7,spread:.7,riseSpeed:24,coverUntil:.5},ia={hold:.05,riseSpeed:90,fadeSpeed:11,spreadSpeed:10},Sr={...so,stack:3.5,hold:.5},$a={...Uo,stack:Sr.stack,hold:Sr.hold},bt={on:!0,strength:.3,strengthDark:.16,press:1,size:.9,sizeMin:36,sizeMax:180,rise:.24,riseBounce:.2,fade:.42},Rn={press:{omega:16,zeta:.6},hoverX:{omega:17,zeta:.42},hoverY:{omega:12,zeta:.34},dropletOut:{omega:5,zeta:.72},dropletIn:{omega:13,zeta:.7},budBody:{omega:9,zeta:.6},budOut:{omega:10.8,zeta:.75},budIn:{omega:31.46,zeta:1},slide:{omega:14,zeta:.75},drag:{omega:40,zeta:.999}},_e={on:!0,smallUntil:72,smallReach:4,smallReachPerPx:.15,reach:3,reachPerPx:.04,reachMax:10,resistance:.55,follow:.18,followPerPx:5e-4,release:.5,releaseBounce:.42,stretch:.5,stretchPerSpeed:7e-5,stretchPerDrift:5e-5,smallStretchMax:.2,stretchMax:.12,driftIn:12,driftOut:10},Kt={on:!0,reach:1.2,reachMin:2,reachMax:6,light:.07,lightFade:1};function la(o){return Kt.on?Math.min(Math.max(Kt.reach*o,Kt.reachMin),Math.max(Kt.reachMin,Kt.reachMax)):0}var Xo=new WeakSet;function Tr(o,a,n=.55){return a>0?Math.sign(o)*a*(1-1/(Math.abs(o)*n/a+1)):0}var Ze=(o,a,n)=>o+(a-o)*n,de=(o,a=0,n=1)=>Math.max(a,Math.min(n,o)),vo=(o,a,n)=>{let t=de((n-o)/(a-o));return t*t*(3-2*t)};var ua=120,Er=["uDrops[0]","uDrops[1]","uDrops[2]","uDrops[3]"],ca=`#version 300 es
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
`).join("")+"out vec4 outColor;");function Cr(){let o=document.createElement("canvas"),a=o.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1});if(!a)return null;let n=(h,g)=>{let y=a.createShader(h);return y?(a.shaderSource(y,g),a.compileShader(y),y):null},t=n(a.VERTEX_SHADER,ca),d=n(a.FRAGMENT_SHADER,fa(ha)),f=a.createProgram();return!t||!d||!f?null:(a.attachShader(f,t),a.attachShader(f,d),a.linkProgram(f),{glCanvas:o,gl:a,compile:n,vs:t,fs:d,program:f})}var Mo,kr;function Lr(){return io!==void 0?Promise.resolve():kr??=new Promise(o=>{Mo=Cr();let a=Mo,n=a?.gl.getExtension("KHR_parallel_shader_compile"),t=()=>{!a||!n||a.gl.isContextLost()||a.gl.getProgramParameter(a.program,n.COMPLETION_STATUS_KHR)?o():setTimeout(t,50)};setTimeout(t,a&&!n?1500:0)}).finally(()=>{kr=void 0})}function ma(){let o=Mo??Cr();if(Mo=void 0,!o)return null;let{glCanvas:a,gl:n,compile:t,vs:d,fs:f,program:h}=o;if(!n.getProgramParameter(h,n.LINK_STATUS)){for(let e of[d,f])n.getShaderParameter(e,n.COMPILE_STATUS)||console.warn("[liquid-glass] shader failed to compile",n.getShaderInfoLog(e));return null}n.useProgram(h),n.bindBuffer(n.ARRAY_BUFFER,n.createBuffer()),n.bufferData(n.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),n.STATIC_DRAW);let g=n.getAttribLocation(h,"a");n.enableVertexAttribArray(g),n.vertexAttribPointer(g,2,n.FLOAT,!1,0,0);let y=()=>{let e=document.createElement("canvas");return{canvas:e,ctx:e.getContext("2d")}},S=e=>{n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,e?n.LINEAR_MIPMAP_LINEAR:n.LINEAR)},m=e=>{let r=n.createTexture();return n.bindTexture(n.TEXTURE_2D,r),n.texImage2D(n.TEXTURE_2D,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,new Uint8Array(4)),S(e),e&&n.generateMipmap(n.TEXTURE_2D),r},p=y(),v=(e,r,s,l)=>e.tex&&e.w===r&&e.h===s?(n.bindTexture(n.TEXTURE_2D,e.tex),!1):(e.tex&&n.deleteTexture(e.tex),e.tex=n.createTexture(),n.bindTexture(n.TEXTURE_2D,e.tex),S(l),n.texStorage2D(n.TEXTURE_2D,l?Math.floor(Math.log2(Math.max(r,s)))+1:1,n.RGBA8,r,s),e.w=r,e.h=s,!0),E=(e,r,s,l)=>{let u=r.width,c=r.height;if(v(e,u,c,s)&&(l=null),l&&p.ctx){let i=Math.min(u,Math.max(p.canvas.width,l.w)),M=Math.min(c,Math.max(p.canvas.height,l.h));(p.canvas.width!==i||p.canvas.height!==M)&&(p.canvas.width=i,p.canvas.height=M),l={x:Math.min(l.x,u-i),y:Math.min(l.y,c-M),w:i,h:M};let R=p.ctx;R.globalCompositeOperation="copy",R.imageSmoothingEnabled=!1,R.drawImage(r,l.x,l.y,l.w,l.h,0,0,l.w,l.h),n.texSubImage2D(n.TEXTURE_2D,0,l.x,c-l.y-l.h,n.RGBA,n.UNSIGNED_BYTE,p.canvas)}else l=null,n.texSubImage2D(n.TEXTURE_2D,0,0,0,n.RGBA,n.UNSIGNED_BYTE,r);return s&&n.generateMipmap(n.TEXTURE_2D),l??null},F=y(),H=y();if(!F.ctx||!H.ctx)return null;let J=12,Q=new Map,_=0,b=(e,r)=>{let s=y();return s.canvas.width=e,s.canvas.height=r,s},T=(e,r,s,l)=>{let u=`${e}x${r}|${s}x${l}`,c=Q.get(u);if(!c){if(Q.size>=J){let i="",M=1/0;for(let[A,z]of Q)z.used<M&&([i,M]=[A,z.used]);let R=Q.get(i);for(let A of R?[R.back,R.front]:[])A&&(A.canvas.width=A.canvas.height=0);Q.delete(i)}Q.set(u,c={back:b(e,r),front:null,used:0})}return s&&!c.front&&(c.front=b(s,l)),c.used=++_,c},j={most:2},P=(e,r)=>{let s=e.refraction;if(!s||e.blob?.material||de(s.blurMix??1)<1)return 0;let l=Math.max(0,s.blur??0)*Math.min(1,Math.max(.05,e.tune?.frostEdge??1))*r;return l>0?de(Math.floor(Math.log2(l*.8)-.5),0,j.most):0},oe=new Map,K=y();if(!K.ctx)return null;let ie=[],ye=new Map,be=.5,me=new Set,we=.25,Le=2,le=document.createElement("canvas"),ue=le.getContext("2d",{willReadFrequently:!0}),Ae=e=>{if(!ue)return null;let r=Math.max(1,Math.round(e.width*we)),s=Math.max(1,Math.round(e.height*we));return(le.width<r||le.height<s)&&(le.width=Math.max(le.width,r),le.height=Math.max(le.height,s)),ue.globalCompositeOperation="copy",ue.imageSmoothingQuality="high",ue.drawImage(e,0,0,e.width,e.height,0,0,r,s),ue.getImageData(0,0,r,s).data},Pe=(e,r)=>{if(e.length!==r.length)return!0;for(let s=0;s<e.length;s++)if(Math.abs(e[s]-r[s])>Le)return!0;return!1},ge,Se=()=>{if(ge!==void 0)return ge;ge=null;let e=t(n.FRAGMENT_SHADER,da),r=n.createProgram(),s=n.createFramebuffer();return!e||!r||!s||(n.attachShader(r,d),n.attachShader(r,e),n.bindAttribLocation(r,g,"a"),n.linkProgram(r),!n.getProgramParameter(r,n.LINK_STATUS))?null:(n.useProgram(r),n.uniform1i(n.getUniformLocation(r,"uWas"),4),n.uniform1i(n.getUniformLocation(r,"uNext"),5),n.useProgram(h),ge={program:r,at:n.getUniformLocation(r,"uMix"),fbo:s,sure:!1})},$e=e=>{[e.pic,e.next]=[e.next,e.pic],e.since=0},mt=(e,r,s,l)=>{let u=Se();if(!u)return $e(e);if(n.activeTexture(n.TEXTURE4),n.bindTexture(n.TEXTURE_2D,e.was.tex),n.activeTexture(n.TEXTURE5),n.bindTexture(n.TEXTURE_2D,e.next.tex),n.activeTexture(n.TEXTURE2),v(e.pic,e.w,e.h,!0),n.bindFramebuffer(n.FRAMEBUFFER,u.fbo),n.framebufferTexture2D(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,e.pic.tex,0),!u.sure&&(u.sure=!0,n.checkFramebufferStatus(n.FRAMEBUFFER)!==n.FRAMEBUFFER_COMPLETE))return n.bindFramebuffer(n.FRAMEBUFFER,null),ge=null,$e(e);n.viewport(0,0,e.w,e.h),n.useProgram(u.program),n.uniform4f(u.at,e.dx,e.dy,r,0),n.drawArrays(n.TRIANGLES,0,3),n.bindFramebuffer(n.FRAMEBUFFER,null),n.useProgram(h),n.viewport(0,0,s,l),n.generateMipmap(n.TEXTURE_2D)},pt=400,k=2e3,W=!1,Y=!1,V={back:m(!0),front:m(!1)};n.activeTexture(n.TEXTURE3),n.bindTexture(n.TEXTURE_2D,V.front),n.activeTexture(n.TEXTURE0);let Te=120,ee={reach:48,after:600};n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!0),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),n.uniform1i(n.getUniformLocation(h,"uBack"),0),n.uniform1i(n.getUniformLocation(h,"uFront"),1),n.uniform1i(n.getUniformLocation(h,"uAround"),2);let re={area:15e4,sigma:5,texel:2.5,most:3};n.uniform1i(n.getUniformLocation(h,"uFrostPic"),3);let Qe=n.getUniformLocation(h,"uFrostPass"),se=0,ke={tex:null,fbo:null,w:0,h:0,broken:!1},xt=(e,r)=>{if(ke.broken)return!1;if(ke.tex&&ke.w>=e&&ke.h>=r)return!0;let s=Math.max(ke.w,e),l=Math.max(ke.h,r);return ke.tex&&n.deleteTexture(ke.tex),ke.tex=n.createTexture(),n.activeTexture(n.TEXTURE3),n.bindTexture(n.TEXTURE_2D,ke.tex),S(!1),n.texStorage2D(n.TEXTURE_2D,1,n.RGBA8,s,l),ke.fbo??=n.createFramebuffer(),n.bindFramebuffer(n.FRAMEBUFFER,ke.fbo),n.framebufferTexture2D(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ke.tex,0),ke.broken=n.checkFramebufferStatus(n.FRAMEBUFFER)!==n.FRAMEBUFFER_COMPLETE,n.bindFramebuffer(n.FRAMEBUFFER,null),ke.w=s,ke.h=l,!ke.broken},yt=new Map,Gt=e=>(yt.has(e)||yt.set(e,n.getUniformLocation(h,e)),yt.get(e)??null),Ie=[],Ye=[],Et=[],B=(e,r,s,l,u)=>{Ye.push(e),Et.push(s===void 0?1:l===void 0?2:u===void 0?3:4),Ie.push(r,s??0,l??0,u??0)},Jt=new Map,Wt=()=>{for(let e=0;e<Ye.length;e++){let r=e*4,s=Ie[r],l=Ie[r+1],u=Ie[r+2],c=Ie[r+3],i=Jt.get(Ye[e]);if(i&&i[0]===s&&i[1]===l&&i[2]===u&&i[3]===c)continue;i?[i[0],i[1],i[2],i[3]]=[s,l,u,c]:Jt.set(Ye[e],i=[s,l,u,c]);let M=Gt(Ye[e]);Et[e]===1?n.uniform1f(M,s):Et[e]===2?n.uniform2f(M,s,l):Et[e]===3?n.uniform3f(M,s,l,u):n.uniform4f(M,s,l,u,c)}},Zt=new WeakMap,ot=new Set,un=window.matchMedia("(prefers-reduced-motion: reduce)"),Nt=!1,Xt=document.createElement("canvas");Xt.width=Xt.height=1;let Qt=Xt.getContext("2d",{willReadFrequently:!0}),he=/^(?:#[0-9a-f]{3,8}|(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch|color)\([^()]*\)|black|white|transparent)$/i,vt=new Map,kn=e=>{if(!Qt)return[1,1,1,1];let r=he.test(e)&&!/currentcolor/i.test(e),s=r?vt.get(e):void 0;if(s)return[s[0],s[1],s[2],s[3]];let l=document.createElement("span");l.style.color=e,document.body.appendChild(l);let u=getComputedStyle(l).color;l.remove(),Qt.clearRect(0,0,1,1),Qt.fillStyle=u,Qt.fillRect(0,0,1,1);let[c,i,M,R]=Qt.getImageData(0,0,1,1).data;return r&&(vt.size>400&&vt.clear(),vt.set(e,[c/255,i/255,M/255,R/255])),[c/255,i/255,M/255,R/255]},C={x:0,y:0,active:!1,moved:!1,mix:0},I={x:0,y:0,over:null,id:-1},O=new Map,ne=!1,x=e=>e.canvas.parentElement,et=e=>!!e.blob&&Math.abs(I.x-(e.sx-e.bodyX+e.blob.x))<=e.blob.hx&&Math.abs(I.y-(e.sy+e.blob.y))<=e.blob.hy,De=(e,r)=>{if((Math.abs(I.x-r.sx)>r.hx||Math.abs(I.y-r.sy)>r.hy)&&!et(r))return!1;if(r.free)return!0;let s=x(e);return!!s&&I.over instanceof Node&&s.contains(I.over)&&!s.matches(':disabled, [data-disabled], [aria-disabled="true"]')},Ue=e=>{let r=x(e);for(let[s,l]of O){let u=x(s);if(s!==e&&!l.free&&s.visible&&r&&u&&u!==r&&r.contains(u)&&De(s,l))return!1}return!0},Ge=(e,r,s)=>{let l=O.get(e);if(!l)return!1;let u=l.press||l.key,c=bt.on&&u?bt.press:0;if(s){let i=l.glow.x!==c;return l.glow.x=c,l.glow.v=0,i}return wt(l.glow,c,u?{omega:2*Math.PI/Math.max(bt.rise,.01),zeta:de(1-bt.riseBounce,.05,1)}:{omega:2*Math.PI/Math.max(bt.fade,.01),zeta:1},r)},qe=":is([role=option],[role=menuitem],[data-glass-item],[data-glass-pick])",xe=new Map,st=(e,r=!1)=>{if(r)return{...st(e),...ia};if(e<=0)return so;if(e>=1)return Uo;let s={...so};for(let l of Object.keys(s))s[l]=Ze(so[l],Uo[l],e);return s},He=(e,r,s,l,u,c=!1,i=!1)=>{let M=x(e);if(!M)return null;let R=xe.get(e);R||xe.set(e,R={glow:{x:0,v:0},spread:{x:0,v:0},x:0,y:0,hold:0,level:0,small:0,height:0,by:-1,key:!1,choice:!1,halo:!1,brief:!1});let A=M.getBoundingClientRect();R.glow.x<.08&&(R.spread.x=R.spread.v=0),R.x=r===void 0?0:de(r-(A.left+A.width/2),-A.width/2,A.width/2),R.y=s===void 0?0:de(s-(A.top+A.height/2),-A.height/2,A.height/2),R.choice=!!l,R.halo=c,R.brief=i,R.height=(l??u??M).offsetHeight,R.small=l?0:1-vo(2,2.4,(u??M).offsetWidth/Math.max(R.height,1));let z=st(R.small,R.brief);return R.level=Math.min(Math.max(R.glow.x,0)+(l?z.select:1),z.stack),R.hold=z.hold,Ne(),R},$t=(e,r,s)=>{let l=xe.get(e);if(!l)return!1;if(s){let A=l.glow.x!==0;return l.glow.x=l.glow.v=l.spread.x=l.spread.v=l.hold=0,A}let u=l.by!==-1||l.key||l.hold>0,c=l.hold>0;l.hold=Math.max(0,l.hold-r);let i=st(l.small,l.brief),M=wt(l.glow,u?l.level:0,{omega:u?i.riseSpeed:i.fadeSpeed,zeta:1},r),R=wt(l.spread,u||l.glow.x>.004?1:0,{omega:i.spreadSpeed,zeta:1},r);return c||M||R&&l.glow.x>.004},dt=e=>{let r=xe.get(e);if(!r||r.glow.x<=.004)return;let s=st(r.small,r.brief),l=Math.max(.5,e.grow??1),u=de(r.spread.x),c=r.choice?s.selectReach+s.selectSpread*u:s.reach+s.spread*u;return{x:r.x/l,y:r.y/l,r:r.height*c,amount:Math.max(0,r.glow.x)*s.amount,blob:1,halo:r.halo?{around:"body",amount:s.halo}:void 0}},Ve=new Map,Mt=e=>{let r=Ve.get(e);return r||Ve.set(e,r={x:{x:0,v:0},y:{x:0,v:0},by:null,driftX:0,driftY:0,own:null,moved:"",scaled:""}),r},Bt=(e,r)=>{let s=e.getBoundingClientRect();return{x:s.left+s.width/2-r.x.x,y:s.top+s.height/2-r.y.x}},lt=(e,r)=>{r.by=null,e.held=!1},Rt=(e,r,s)=>{let l=Ve.get(e);if(!l&&e.grow===void 0)return!1;let u=x(e);if(!u)return!1;let c=l??Mt(e);c.by&&(e.pull!==!0||!_e.on)&&lt(e,c);let i=1,M=1,R=!1;if(s)c.x.x=c.x.v=c.y.x=c.y.v=c.driftX=c.driftY=0;else if(c.by||c.x.x!==0||c.y.x!==0||c.x.v!==0||c.y.v!==0||c.driftX!==0||c.driftY!==0){let Ce=Math.max(u.offsetWidth,1),X=Math.max(u.offsetHeight,1),U=Math.max(Ce,X),ae=U<=_e.smallUntil,pe=0,ce=0,Z=c.by;if(Z){let ze=Bt(u,c),yn=ae?Z.nowX-Z.x-(ze.x-Z.cx):Z.nowX-de(Z.nowX,ze.x-Ce/2,ze.x+Ce/2),vn=ae?Z.nowY-Z.y-(ze.y-Z.cy):Z.nowY-de(Z.nowY,ze.y-X/2,ze.y+X/2),to=ae?_e.smallReach+_e.smallReachPerPx*U:Math.min(_e.reachMax,_e.reach+_e.reachPerPx*U);pe=Tr(yn,to,_e.resistance),ce=Tr(vn,to,_e.resistance),r>0&&(c.driftX+=((ze.x-Z.lastX)/r-c.driftX)*Math.min(1,r*_e.driftIn),c.driftY+=((ze.y-Z.lastY)/r-c.driftY)*Math.min(1,r*_e.driftIn)),Z.lastX=ze.x,Z.lastY=ze.y}else c.driftX=Math.abs(c.driftX)<1?0:c.driftX*Math.exp(-r*_e.driftOut),c.driftY=Math.abs(c.driftY)<1?0:c.driftY*Math.exp(-r*_e.driftOut);let We=Z?{omega:2*Math.PI/(_e.follow+_e.followPerPx*Z.size),zeta:1}:{omega:2*Math.PI/_e.release,zeta:1-_e.releaseBounce},kt=wt(c.x,pe,We,r),rt=wt(c.y,ce,We,r),St=ae?_e.smallStretchMax:_e.stretchMax,ut=(ze,yn,vn)=>Math.min(St,_e.stretch*Math.abs(ze.x)/yn+_e.stretchPerSpeed*Math.abs(ze.v)+_e.stretchPerDrift*Math.abs(vn)),Ct=ut(c.x,Ce,c.driftX),At=ut(c.y,X,c.driftY);i=(1+Ct)/Math.sqrt(1+At),M=(1+At)/Math.sqrt(1+Ct),R=!!Z||kt||rt||c.driftX!==0||c.driftY!==0}let A=Math.abs(c.x.x)>.01||Math.abs(c.y.x)>.01,z=`${c.x.x.toFixed(3)}px`,D=`${c.y.x.toFixed(3)}px`,w=A?c.own?`calc(${c.own[0]} + ${z}) calc(${c.own[1]??"0px"} + ${D})`:`${z} ${D}`:"",N=e.grow??1,$=Math.abs(i-1)<1e-4&&Math.abs(M-1)<1e-4,G=$?N===1?"":N.toFixed(4):`${(N*i).toFixed(5)} ${(N*M).toFixed(5)}`;(w!==c.moved||G!==c.scaled)&&(R=!0),w!==c.moved&&(u.style.translate=c.moved=w),G!==c.scaled&&(u.style.scale=c.scaled=G);let ve=e.pulled??(e.pulled={x:0,y:0,sx:1,sy:1});return ve.x=A?c.x.x:0,ve.y=A?c.y.x:0,ve.sx=$?1:i,ve.sy=$?1:M,R},Ee=e=>{let r=C.x-e.screenX,s=C.y-e.screenY,l=Math.hypot(r,s),u=e.cursorLight?C.mix:0;return{aim:u>0&&l>.5?Math.round(Math.atan2(s,r)*(360/Math.PI))*Math.PI/360:-Math.PI/2,mix:u}},On=(e,r)=>{let s=bt.on&&r.pointerLight!==!1?de(e.glow.x):0;if(s<=0)return null;let l=.2126*r.surface[0]+.7152*r.surface[1]+.0722*r.surface[2],u=e.onBlob&&e.blob?Math.max(e.blob.hx,e.blob.hy):Math.max(r.hx,r.hy),c=de(bt.size*2*u,bt.sizeMin,Math.max(bt.sizeMin,bt.sizeMax));return[e.x,e.y,c,s*de(Ze(bt.strengthDark,bt.strength,vo(.25,.6,l)))]},en=4,cn=Array.from({length:en},(e,r)=>["uNear","uNearShape","uNearTint","uNearLine","uNearLook","uNearShade","uNearMirror","uNearGlow","uNearLight"].map(s=>`${s}[${r}]`)),Kn=Array.from({length:en},(e,r)=>`uNearPair[${r}]`),Yt=cn[0].length*4+2,zn=e=>e.refraction?e.strength*Math.max(0,e.tune?.mirror??1)*de((1-e.refraction.frost)/.4):0,Wn=e=>{let r=e.reflection?de(e.reflection.height*Re.reach,Re.reachMin,Math.max(Re.reachMin,Re.reachMax)):0;return{deep:Math.max(.01,Re.depth)*Math.max(1,Math.min(e.hx,e.hy,r||1/0)),reach:zn(e)>0&&e.reflection?r:0,soft:Math.max(0,Re.soft)*r}},tt=new Map,ht=new Set,dn=!1,fo=(e,r)=>{let s=x(e);if(!s||!r||r.width<2||r.height<2)return null;let l=r.scale&&r.scale>0?r.scale:1,u=Math.max(0,Math.min(r.radius,r.hx-.5,r.hy-.5)),c=r.refraction?(r.band??0)*r.unit:0;return{v:e,m:r,host:s,g:l,sx:r.screenX,sy:r.screenY,x:r.screenX+r.bodyX*l,y:r.screenY,hx:Math.max(r.hx,.5*r.unit)*l,hy:Math.max(r.hy,.5*r.unit)*l,r:u*l,fr:Math.min(Math.max(u,c),Math.max(0,Math.min(r.hx,r.hy)-.5))*l,rest:ua*r.unit*l,du:r.unit*l}},Jn=e=>Number.parseInt(getComputedStyle(e).zIndex)||0,Lo=(e,r,s,l,u)=>{let c=1/e.du,i=r.m,M=i.refraction,R=i.border?Math.max(0,i.borderWidth??1):0,A=i.border??i.color;u.push((r.x-e.sx)*c,(r.y-e.sy)*c,r.hx*c,r.hy*c),u.push(r.r*c,r.fr*c,Math.max(s*c,.001),Math.max(i.bevel,2)*r.du*c),u.push(i.color[0],i.color[1],i.color[2],M?de(M.frost):0),u.push(A[0],A[1],A[2],R>0?de(i.borderAlpha??1):0),u.push((M?.refract??0)*r.du*c,M?1:0,R*r.g*c,Ee(i).aim),u.push(i.shadow*i.strength,i.shadowSoftness*r.du*c,i.shadowOffset*r.du*c,r.du*c);let z=Wn(i),D=zn(e.m);u.push(z.deep*r.g*c,z.reach*r.g*c,z.soft*r.g*c,D>0?zn(i)/D:0);let w=i.glow??dt(r.v);w?u.push((r.sx+w.x*r.g-e.sx)*c,(r.sy+w.y*r.g-e.sy)*c,w.r*r.g*c,Math.max(0,w.amount)):u.push(0,0,1,0);let N=O.get(r.v),$=N?On(N,i):null;$?u.push((r.sx+$[0]*r.g-e.sx)*c,(r.sy+$[1]*r.g-e.sy)*c,$[2]*r.g*c,$[3]):u.push(0,0,1,0);let[G,ve]=[Jn(e.host),Jn(r.host)];u.push((G!==ve?ve>G:e.host.compareDocumentPosition(r.host)&Node.DOCUMENT_POSITION_FOLLOWING)?1:0,l)},Zn=e=>{let r=[],s=new Set;for(let i of ot){if(i.button!==!0||!i.visible)continue;s.add(i);let M=e.get(i);M===void 0&&e.set(i,M=i.lens(!1));let R=fo(i,M);R&&r.push(R)}ht=s;let l=new Set,u=new Set,c=new Set;for(let i of r){let M=[];for(let w of r){if(w===i||i.host.contains(w.host)||w.host.contains(i.host))continue;let N=la(Math.min(i.rest,w.rest));if(N<=0)continue;let $=Math.max(Math.abs(w.x-i.x)-i.hx-w.hx,Math.abs(w.y-i.y)-i.hy-w.hy),G=N*(1-vo(.5,1,$/N));G>.05&&M.push({b:w,gap:$,k:G,join:(1-vo(N/4,N/2,$))*de(Kt.light)})}M.sort((w,N)=>w.gap-N.gap);let R=[],A=[];for(let{b:w,k:N,join:$}of M.slice(0,en))Lo(i,w,N,$,R),A.push(w.host);let z=tt.get(i.v);((z?.length??0)!==R.length||R.some((w,N)=>w!==z[N]))&&l.add(i.v),R.length?(tt.set(i.v,R),c.add(i.v)):tt.delete(i.v);let D=i.v.near??[];(D.length!==A.length||A.some(w=>!D.includes(w)))&&(i.v.near=A.length?A:void 0,u.add(i.v))}for(let i of[...tt.keys()])c.has(i)||(tt.delete(i),l.add(i));return{changed:l,regrouped:u}},Xn={grain:32,most:.85},mo=(e,r,s,l,u,c)=>{let i=r.refraction;if(!i?.part||c||(i.blur??0)>0||(i.radial??0)>0||i.bezel&&i.bezel.depth>0||i.magnify<=-1||r.blob||r.droplet&&r.droplet.r>0||r.droplets?.length||e.button===!0&&Kt.on&&tt.get(e)?.length)return null;let M=r.unit,R=i.magnify>=0?1:1/(1+i.magnify),A=Math.max(r.hx,M/2)+2,z=Math.max(r.hy,M/2)+2,D=Math.abs(i.refract)*(1+.35*Math.abs(i.dispersion))*M,w=Math.max(i.blurCenter,i.blurEdge)+Math.log2(Math.max(M*s/2.27,.001)),N=2**(Math.ceil(Math.max(w,0))+2)+4,$=(U,ae,pe)=>{let ce=Math.max(0,Math.floor(de(U*s,0,pe)-N)),Z=Math.min(pe,Math.ceil(de(ae*s,0,pe)+N)),We=Math.min(pe,Math.ceil((Z-ce)/Xn.grain)*Xn.grain);return[Math.max(0,Math.min(ce,pe-We)),We]},[G,ve]=$(r.cx+Math.min(0,R*(r.bodyX-A))-D,r.cx+Math.max(0,R*(r.bodyX+A))+D,l),[Ce,X]=$(r.cy-R*z-D,r.cy+R*z+D,u);return ve*X<Xn.most*l*u?{x:G,y:Ce,w:ve,h:X}:null},po=(e,r)=>!e||!!r&&e.x<=r.x&&e.y<=r.y&&e.x+e.w>=r.x+r.w&&e.y+e.h>=r.y+r.h,hn={pad:3,most:.85},tn=(e,r,s,l,u,c)=>{if(u||c||e.blob||e.droplet&&e.droplet.r>0||e.droplets?.length)return null;let i=e.unit,M=Math.max(e.hx/i,.5),R=Math.max(e.hy/i,.5),A=M,z=R,D=R;if(e.shadow*e.strength>0){let U=e.shadowSoftness,ae=e.shadowOffset;if(!(U>0)||!Number.isFinite(ae))return null;A=M+1.5*U,z=R+Math.max(0,U-ae,1.5*U-1.6*ae),D=R+Math.max(0,U+ae,1.5*U+1.6*ae)}let w=i*r,N=(e.cx+e.bodyX)/i,$=e.cy/i,G=Math.max(0,Math.floor((N-A)*w)-hn.pad),ve=Math.min(s,Math.ceil((N+A)*w)+hn.pad),Ce=Math.max(0,Math.floor(($-z)*w)-hn.pad),X=Math.min(l,Math.ceil(($+D)*w)+hn.pad);return ve>G&&X>Ce&&(ve-G)*(X-Ce)<hn.most*s*l?{x:G,y:Ce,w:ve-G,h:X-Ce}:null},Un=(e,r,s,l,u=!1,c=!1)=>{let i=l!==void 0?l:e.lens(r),M=Zt.get(e);if(M||Zt.set(e,M={sent:[],box:""}),!i||i.width<2||i.height<2){e.ctx.clearRect(0,0,e.canvas.width,e.canvas.height),M.sent.length=0;return}let R=`${i.left}|${i.top}|${i.width}|${i.height}`;if(R!==M.box){M.box=R;let L=e.canvas.style;L.left=`${i.left}px`,L.top=`${i.top}px`,L.width=`${i.width}px`,L.height=`${i.height}px`}let A=Math.min(window.devicePixelRatio||1,2),z=Math.max(2,Math.round(i.width*A)),D=Math.max(2,Math.round(i.height*A));(e.canvas.width!==z||e.canvas.height!==D)&&(e.canvas.width=z,e.canvas.height=D,M.sent.length=0);let w=i.unit,N=i.refraction,$=!0,G,ve,Ce=!!N&&N.paint.length>1,X=P(i,A),U=N?.part?mo(e,i,A,z,D,X):null;if(N){G=oe.get(e),G||oe.set(e,G={back:{tex:null,w:0,h:0},front:{tex:null,w:0,h:0},w:0,h:0,skip:0,at:0,held:null,near:-1/0});let L=performance.now(),gt=G.w===z&&G.h===D&&G.skip===X,ft=po(G.held,U);C.active&&Math.abs(C.x-i.screenX)<=i.width/2+ee.reach&&Math.abs(C.y-i.screenY)<=i.height/2+ee.reach&&(G.near=L);let Lt=c&&L-G.near>ee.after;if($=!s&&gt&&ft&&(u||Lt||L-G.at<Te),!$){let Ht=X?Math.max(2,Math.ceil(z/2**X)):z,_t=X?Math.max(2,Math.ceil(D/2**X)):D,nt=T(Ht,_t,Ce?z:0,Ce?D:0);nt.back.ctx.setTransform(1,0,0,1,0,0),nt.back.ctx.clearRect(0,0,Ht,_t),X?nt.back.ctx.setTransform(Ht/i.width,0,0,_t/i.height,0,0):nt.back.ctx.setTransform(A,0,0,A,0,0),Ce&&nt.front&&(nt.front.ctx.setTransform(1,0,0,1,0,0),nt.front.ctx.clearRect(0,0,z,D),nt.front.ctx.setTransform(A,0,0,A,0,0)),$=N.paint(nt.back.ctx,(nt.front??H).ctx)===!1&&gt&&ft,$||(ve=nt,G.w=z,G.h=D,G.skip=X,G.at=L)}}Ie.length=Ye.length=Et.length=0;let ae=N?de((1-N.frost)/.4):0,pe=i.strength*Math.max(0,i.tune?.mirror??1)*ae,ce=pe>.001?i.reflection:void 0;if(r&&i.reflection&&!ce){let L=ye.get(e);L&&(L.due=!0)}let Z,We=!1,kt,rt=-1;if(ce){let L=ye.get(e);L||(Re.fade>0&&Se(),ye.set(e,L={pic:{tex:null,w:0,h:0},was:{tex:null,w:0,h:0},next:{tex:null,w:0,h:0},since:0,over:0,even:!1,dx:0,dy:0,glance:null,w:0,h:0,at:0,left:0,top:0,reach:0,due:!0,timer:0,busy:!1})),kt=L;let gt=L,ft=de(ce.height*Re.reach,Re.reachMin,Math.max(Re.reachMin,Re.reachMax)),Lt=Math.max(2,Math.ceil((i.width+2*ft)*be)),Ht=Math.max(2,Math.ceil((i.height+2*ft)*be)),_t=performance.now();if((r||ce.live&&s||L.w!==Lt||L.h!==Ht||L.reach!==ft)&&(L.due=!0),!(L.due&&L.w&&e.around==="moving"&&!ce.live)){if(L.due&&L.w&&W&&!ce.live&&_t-L.at<k)L.busy=!0;else if(L.due&&L.w&&_t-L.at<pt)L.timer||(L.timer=window.setTimeout(()=>{gt.timer=0,ye.get(e)===gt&&(e.repaint=!0,Ne())},pt-(_t-L.at)));else if(L.due){L.due=!1,(K.canvas.width!==Lt||K.canvas.height!==Ht)&&(K.canvas.width=Lt,K.canvas.height=Ht);let nt=K.ctx;nt.setTransform(1,0,0,1,0,0),nt.clearRect(0,0,Lt,Ht),nt.setTransform(be,0,0,be,ft*be,ft*be),ce.paint(nt,ft),Z=L,L.since&&_t-L.since>=L.over&&$e(L);let ar=Math.max(0,ce.live?Math.min(Re.fade,pt):Re.fade),sr=L.pic.tex!==null&&L.w===Lt&&L.h===Ht&&L.reach===ft,Fo=ar>0?Ae(K.canvas):null;sr&&Fo&&L.glance&&Pe(Fo,L.glance)&&Se()?(We=!0,L.since=_t,L.over=ar,L.even=!!ce.live,L.dx=(i.left-L.left)*be/Lt,L.dy=-(i.top-L.top)*be/Ht):sr||(L.since=0),L.glance=Fo,L.w=Lt,L.h=Ht,L.at=_t,L.left=i.left,L.top=i.top,L.reach=ft,ie.push(L),$=!1}}if(L.since){$=!1;let nt=(_t-L.since)/L.over;rt=nt>=1?1:L.even?nt:.5-.5*Math.cos(Math.PI*nt),nt<1&&me.add(e)}B("uAroundBox",(L.left-i.left-L.reach)/w,(L.top-i.top-L.reach)/w,L.w/be/w,L.h/be/w),B("uAroundScale",be*w),B("uReach",ft/w)}else B("uAroundBox",0,0,1,1),B("uAroundScale",1),B("uReach",0);B("uTextured",N?1:0),B("uRefract",N?.refract??0),B("uMag",N?.magnify??0),B("uDisp",N?.dispersion??0),B("uBlurCenter",N?.blurCenter??0),B("uBlurEdge",N?.blurEdge??0),B("uBlurShift",Math.log2(Math.max(w*A/2.27,.001))),B("uFrost",N?.frost??0),B("uBackSkip",X),B("uFrostBlur",Math.max(0,N?.blur??0)/w),B("uFrostMix",de(N?.blurMix??1));let St=Math.max(0,N?.radial??0);B("uRadial",St*window.innerWidth/w,St*window.innerHeight/w);let ut=N?.bezel&&N.bezel.depth>0?N.bezel:void 0;B("uBezel",ut?ut.depth/w:0,ut?ut.bend/w:0,ut?de(ut.zoom??1,.25,8):1,ut?Math.max(0,ut.split??0):0),B("uBezelShine",ut?de(ut.shine??0):0),B("uCssPx",1/w),B("uSize",z,D),B("uRoom",Math.max(0,i.room?.x??0)*A,Math.max(0,i.room?.top??0)*A),B("uUnit",w*A),B("uDevicePx",1/(w*A)),B("uCenter",i.cx/w,i.cy/w),B("uHalf",Math.max(i.hx/w,.5),Math.max(i.hy/w,.5));let Ct=Math.max(0,Math.min(i.radius,i.hx-.5,i.hy-.5)/w);B("uRadius",Ct);let At=N?ut?ut.depth/w:i.band??0:0;B("uBand",At);let ze=L=>Math.min(Math.max(L,At),Math.max(0,(Math.min(i.hx,i.hy)-.5)/w));B("uFieldRadius",ze(Ct));let[yn,vn,to,Zo]=i.corners?i.corners.map(L=>Math.max(0,Math.min(L,i.hx-.5,i.hy-.5)/w)):[Ct,Ct,Ct,Ct];B("uCorners",yn,vn,to,Zo),B("uFieldCorners",ze(yn),ze(vn),ze(to),ze(Zo)),B("uBodyX",i.bodyX/w),B("uDrop",(i.droplet?.x??0)/w,(i.droplet?.r??0)/w,(i.droplet?.k??0)/w);let $n=i.droplets,Qo=$n?Math.min(Er.length,$n.length):0;B("uDropCount",Qo);for(let L=0;L<Qo;L++)B(Er[L],$n[L].x/w,$n[L].y/w,$n[L].r/w,$n[L].k/w);let ct=i.blob;B("uBlob",(ct?.x??0)/w,(ct?.y??0)/w,(ct?.hx??0)/w,(ct?.hy??0)/w),B("uBlobShape",(ct?.r??0)/w,(ct?.k??0)/w),B("uBlobNeck",(ct?.neck?.x??0)/w,(ct?.neck?.w??0)/w),B("uBlobFade",ct?.fade?.amount??0,ct?.fade?.reach??.5);let qt=ct?.material;B("uBlobMat",de(qt?.frost??0),Math.max(0,qt?.blur??0)/w,Math.max(.05,qt?.bendCurve??1.6),.35*Math.max(.05,qt?.bendDepth??1)),B("uBlobLine",Math.max(0,qt?.borderWidth??0)/w,de(qt?.borderAlpha??0),qt?1:0,de(qt?.borderShade??1));let Bo=qt?.color??i.color;B("uBlobLook",Bo[0],Bo[1],Bo[2],Math.max(0,qt?.saturation??i.tune?.saturation??1)),B("uBevel",Math.max(i.bevel,2));let It=i.tune??{};B("uRim",.55*i.strength*(It.rim??1)),B("uCaustic",.08*i.strength*(It.caustic??1)),B("uInner",.1*i.strength*(It.inner??1)),B("uTopRefl",.3*i.strength*(It.reflection??1)),B("uTopBase",.02*i.strength*(It.reflection??1)),B("uRimWidth",Math.max(.05,It.rimWidth??1)),B("uFresnel",.02*(It.fresnel??1));let er=i.reflection?de(i.reflection.height*Re.reach,Re.reachMin,Math.max(Re.reachMin,Re.reachMax)):0,Kr=Math.max(.01,Re.depth)*Math.max(1,Math.min(i.hx,i.hy,er||1/0))/w;B("uMirror",de(Re.line)*pe,Re.band*pe,Kr,de(Re.dim)),B("uSoft",Math.max(0,Re.soft)*er/w);let Ao=Math.max(Re.near+Re.mid+Re.far,.001);B("uSeen",Re.near/Ao,Re.mid/Ao,Re.far/Ao,Math.max(0,Re.gain)),B("uBounce",Math.max(0,Re.bounce),de(Re.tint)*ae),B("uFall",Math.max(.05,Re.fall)),B("uUnder",Math.max(0,Re.under),Math.max(Re.under+.001,Re.underFull)),B("uBendCurve",Math.max(.05,It.bendCurve??1.6)),B("uEdgeBand",.35*Math.max(.05,It.bendDepth??1)),B("uSaturation",Math.max(0,It.saturation??1)),B("uFrostEdge",Math.max(.05,It.frostEdge??1)),B("uShadow",i.shadow*i.strength),B("uShadowSoft",i.shadowSoftness),B("uShadowOffset",i.shadowOffset),B("uShadowFlush",i.shadowFlush?1:0),B("uSurface",...i.surface),B("uColor",...i.color),B("uEdgeClear",i.edgeClear),B("uBorder",...i.border??i.color);let Po=i.outline&&i.outline.alpha>0?Math.max(0,i.outline.width):0;B("uBorderWidth",i.border?(Math.max(0,i.borderWidth??1)+Po)/w:0),B("uOutline",...i.outline?.color??i.color,Po?de(i.outline.alpha):0),B("uOutlineWidth",Po/w),B("uBorderAlpha",de(i.borderAlpha??1));let{aim:tr,mix:Jr}=Ee(i);B("uLightDir",Math.cos(tr),Math.sin(tr)),B("uLightMix",Jr);let nn=i.glow??dt(e);B("uGlow",(nn?.x??0)/w,(nn?.y??0)/w,(nn?.r??0)/w,Math.max(0,nn?.amount??0)),B("uGlowHalo",nn?.halo?nn.halo.around==="blob"&&ct?2:1:0,de(nn?.halo?.amount??0)),B("uGlowBlob",de(nn?.blob??1));let Xe=O.get(e),Dn=i.lightOf&&i.lightOf!==e?O.get(i.lightOf):void 0;if(Dn)Xe={...Dn,x:Dn.x+Dn.sx-Dn.bodyX-i.screenX,y:Dn.y+Dn.sy-i.screenY};else if(bt.on&&i.pointerLight!==!1){if(!Xe){let gt=x(e);Xe={glow:{x:0,v:0},x:0,y:0,press:!1,key:!1,free:!!gt&&getComputedStyle(gt).pointerEvents==="none",sx:0,sy:0,hx:0,hy:0,bodyX:0,blob:null,onBlob:!1},O.set(e,Xe)}Xe.sx=i.screenX+i.bodyX,Xe.sy=i.screenY,Xe.hx=i.hx,Xe.hy=i.hy,Xe.bodyX=i.bodyX,Xe.blob=ct?{x:ct.x,y:ct.y,hx:ct.hx,hy:ct.hy}:null;let L=Xe.press||I.id!==-1&&De(e,Xe)&&Ue(e);L!==Xe.press&&(ne=!0,L&&(Xe.x=I.x-i.screenX,Xe.y=I.y-i.screenY,Xe.onBlob=et(Xe)&&(Math.abs(I.x-Xe.sx)>Xe.hx||Math.abs(I.y-Xe.sy)>Xe.hy))),Xe.press=L}let no=Xe?On(Xe,i):null;no?B("uLight",no[0]/w,no[1]/w,no[2]/w,no[3]):B("uLight",0,0,1,0);let Mn=e.button===!0&&Kt.on?tt.get(e):void 0,go=Mn?Math.min(en,Mn.length/Yt):0;B("uNearCount",go),go&&B("uNearFade",Math.max(.01,Kt.lightFade));for(let L=0;L<go;L++){let gt=cn[L];for(let ft=0;ft<gt.length;ft++){let Lt=L*Yt+ft*4;B(gt[ft],Mn[Lt],Mn[Lt+1],Mn[Lt+2],Mn[Lt+3])}B(Kn[L],Mn[L*Yt+Yt-2],Mn[L*Yt+Yt-1])}if($&&M.sent.length===Ie.length&&Ie.every((L,gt)=>L===M.sent[gt]))return;M.sent=Ie.slice(),(a.width<z||a.height<D)&&(a.width=Math.max(a.width,z),a.height=Math.max(a.height,D)),n.viewport(0,0,z,D),n.activeTexture(n.TEXTURE0),G&&ve?G.held=E(G.back,ve.back.canvas,!0,U):n.bindTexture(n.TEXTURE_2D,G?.back.tex??V.back),n.activeTexture(n.TEXTURE1),G&&ve?.front&&Ce?E(G.front,ve.front.canvas,!1):n.bindTexture(n.TEXTURE_2D,Ce&&G?.front.tex||V.front),Z&&We?([Z.pic,Z.was]=[Z.was,Z.pic],n.activeTexture(n.TEXTURE5),E(Z.next,K.canvas,!0)):Z&&(n.activeTexture(Z.since?n.TEXTURE5:n.TEXTURE2),E(Z.since?Z.next:Z.pic,K.canvas,!0)),kt?.since&&(rt>=1?$e(kt):mt(kt,rt,z,D)),n.activeTexture(n.TEXTURE2),n.bindTexture(n.TEXTURE_2D,kt?.pic.tex||V.back),Wt();let nr=N&&!ct?.material?Math.max(0,N.blur??0)*Math.min(1,Math.max(.05,It.frostEdge??1))*A:0,on=nr>=re.sigma&&4*i.hx*i.hy*A*A>=re.area?Math.min(re.most,Math.floor(nr/re.texel)):0,or=on>=2?Math.ceil(z/on)+1:0,rr=on>=2?Math.ceil(D/on)+1:0;if(on>=2&&xt(or,rr)){let L=1/(on*ke.w),gt=1/(on*ke.h);n.activeTexture(n.TEXTURE3),n.bindTexture(n.TEXTURE_2D,V.front),n.bindFramebuffer(n.FRAMEBUFFER,ke.fbo),n.invalidateFramebuffer(n.FRAMEBUFFER,[n.COLOR_ATTACHMENT0]),n.viewport(0,0,or,rr),n.uniform4f(Qe,1,on,L,gt),n.drawArrays(n.TRIANGLES,0,3),n.bindFramebuffer(n.FRAMEBUFFER,null),n.viewport(0,0,z,D),n.bindTexture(n.TEXTURE_2D,ke.tex),n.uniform4f(Qe,2,on,L,gt),se=2}else se&&(n.uniform4f(Qe,0,1,0,0),se=0);let Tt=tn(i,A,z,D,go,!!nn?.halo);Tt&&(n.enable(n.SCISSOR_TEST),n.scissor(Tt.x,D-Tt.y-Tt.h,Tt.w,Tt.h)),n.drawArrays(n.TRIANGLES,0,3),e.ctx.clearRect(0,0,z,D),Tt?(n.disable(n.SCISSOR_TEST),e.ctx.drawImage(a,Tt.x,a.height-D+Tt.y,Tt.w,Tt.h,Tt.x,Tt.y,Tt.w,Tt.h)):e.ctx.drawImage(a,0,a.height-D,z,D,0,0,z,D),e.drawn?.()},fn=new Set,Cn=e=>{let r=!1;for(let s of[...fn])s(e)?r=!0:fn.delete(s);return r},Hn=!1,mn=0,Qn=e=>{let r=mn?Math.min((e-mn)/1e3,.03333333333333333):.016666666666666666;mn=e,Hn=Cn(r),Hn?requestAnimationFrame(Qn):mn=0},eo=()=>{Hn||!fn.size||(Hn=!0,requestAnimationFrame(Qn))},Ln=0,pn=0,gn=e=>{if(Ln=0,Nt)return;let r=pn?Math.min((e-pn)/1e3,1/30):1/60;pn=e;let s=un.matches,l=C.active&&!s?1:0,u=C.mix;C.mix+=(l-C.mix)*Math.min(1,r*6),Math.abs(C.mix-l)<.002&&(C.mix=l);let c=C.moved||C.mix!==u;C.moved=!1;let i=C.mix!==l;W=Y||i,Cn(r)&&(i=W=!0);let M=Kt.on;if(!M&&tt.size){for(let w of tt.keys())w.near=void 0,w.dirty=!0;tt.clear()}let R=[],A=!1,z=!1,D=dn;dn=!1;for(let w of ot){let N=w.step(r,s),$=Rt(w,r,s),G=N||$,ve=Ge(w,r,s),Ce=$t(w,r,s),X=ve||Ce;(G||X)&&(i=W=!0);let U=M&&w.button===!0;U&&w.visible!==ht.has(w)&&(D=!0);let ae=me.delete(w);if(!w.visible)continue;let pe=w.repaint===!0;if(w.around==="changed"){let ce=ye.get(w);ce&&A?z=!0:(w.around=void 0,ce&&(A=ae=ce.due=!0))}if(G||X||w.dirty||pe||c||ae){let ce=!(G||X||w.dirty||pe||c),Z=w.dirty;w.dirty=!1,w.repaint=!1;let We=!(G||X||Z||pe);U?R.push({v:w,refresh:Z,repaint:G||Z||pe,kept:ce,lightOnly:We}):Un(w,Z,G||Z||pe,void 0,ce,We)}}if(M&&(R.length||D)){let w=new Map;for(let G of R)w.set(G.v,G.v.lens(G.refresh));let{changed:N,regrouped:$}=Zn(w);for(let G of R)Un(G.v,G.refresh,G.repaint||$.has(G.v),w.get(G.v),G.kept,G.lightOnly&&!N.has(G.v)&&!$.has(G.v));for(let G of N)G.visible&&!R.some(ve=>ve.v===G)&&Un(G,!1,$.has(G),w.get(G))}if(ne&&(i=!0),ne=!1,i)for(let w of ie)w.busy=!0;if(ie.length=0,Y=i,i)Ne();else{Ln||(pn=0);let w=!1;for(let[N,$]of ye)$.busy&&($.busy=!1,$.due=!0,$.at=0,N.repaint=!0,w=!0);w&&Ne()}(me.size||z)&&Ne()},Ne=()=>{!Ln&&!Nt&&(Ln=requestAnimationFrame(gn))},bn=()=>{for(let e of ot)e.dirty=!0;Ne()},wn=120,je={at:0,timer:0,boxes:new Set,beside:new Set},Ut=()=>{let e=wn-(performance.now()-je.at);if(e>1){je.timer=window.setTimeout(Ut,e);return}je.timer=0,je.boxes.clear();let r=!1;for(let s of je.beside)ot.has(s)&&(s.around="changed",r=!0);je.beside.clear(),r&&Ne()};window.addEventListener("scroll",e=>{let r=e.target instanceof Element?e.target:null;if(!(!r||!ye.size)){if(!je.boxes.has(r)){je.boxes.add(r);let s;for(let[l,u]of ye){if(!l.visible||!u.w||je.beside.has(l)||r.contains(l.canvas))continue;s??=r.getBoundingClientRect();let c=l.canvas.getBoundingClientRect();s.right>c.left-u.reach&&s.left<c.right+u.reach&&s.bottom>c.top-u.reach&&s.top<c.bottom+u.reach&&(je.beside.add(l),l.around="moving")}}je.at=e.timeStamp,je.timer||(je.timer=window.setTimeout(Ut,wn))}},{passive:!0,capture:!0}),window.addEventListener("pointermove",e=>{e.pointerType==="mouse"&&(C.x=e.clientX,C.y=e.clientY,C.active=!0,C.moved=!0,Ne())},{passive:!0}),document.documentElement.addEventListener("pointerleave",()=>{C.active=!1,C.moved=!0,Ne()}),window.addEventListener("pointerdown",e=>{if(!_e.on||e.button!==0||un.matches||!(e.target instanceof Node)||Xo.has(e))return;let r=null,s=null;for(let c of ot){let i=x(c);if(!(c.pull!==!0||!i||!i.contains(e.target)||i.matches(':disabled, [data-disabled], [aria-disabled="true"]'))){if(Ve.get(c)?.by)return;(!s||s.contains(i))&&(r=c,s=i)}}if(!r||!s)return;let l=Mt(r);if(!l.moved){let c=getComputedStyle(s).translate;l.own=!c||c==="none"?null:c.split(" ")}let u=Bt(s,l);l.by={id:e.pointerId,x:e.clientX,y:e.clientY,nowX:e.clientX,nowY:e.clientY,cx:u.x,cy:u.y,lastX:u.x,lastY:u.y,size:Math.max(s.offsetWidth,s.offsetHeight)},l.driftX=l.driftY=0,r.held=!0,Ne()},{passive:!0,capture:!0}),window.addEventListener("pointermove",e=>{for(let r of Ve.values())r.by?.id===e.pointerId&&(r.by.nowX=e.clientX,r.by.nowY=e.clientY,Ne())},{passive:!0,capture:!0});let _n=e=>{for(let[r,s]of Ve)s.by?.id===e.pointerId&&(lt(r,s),Ne())};window.addEventListener("pointerup",_n,{passive:!0,capture:!0}),window.addEventListener("pointercancel",_n,{passive:!0,capture:!0});let Bn=()=>{C.moved=!0,Ne()};window.addEventListener("pointermove",e=>{!bt.on||e.pointerId!==I.id||(I.x=e.clientX,I.y=e.clientY,I.over=e.target,Bn())},{passive:!0,capture:!0}),window.addEventListener("pointerdown",e=>{!bt.on||e.button!==0||Xo.has(e)||(I.x=e.clientX,I.y=e.clientY,I.over=e.target,I.id=e.pointerId,Bn())},{passive:!0,capture:!0});let xn=e=>{if(e.pointerId===I.id){I.id=-1;for(let r of O.values())r.press=!1;Bn()}};window.addEventListener("pointerup",xn,{passive:!0,capture:!0}),window.addEventListener("pointercancel",xn,{passive:!0,capture:!0}),window.addEventListener("pointerdown",e=>{if(e.button!==0||Xo.has(e)||!(e.target instanceof Node))return;let r=e.target instanceof Element?e.target.closest(qe):null,s=r&&!r.matches('[data-disabled], [aria-disabled="true"]')?r:null,l=null,u=null;for(let i of ot){let M=x(i);!M||M.matches(':disabled, [data-disabled], [aria-disabled="true"]')||(i.button===!0?!(i.pressArea??M).contains(e.target):!s||i.choices===!1||!i.visible||!M.contains(s))||(!u||u.contains(M))&&(l=i,u=M)}let c=l&&He(l,e.clientX,e.clientY,l.button===!0?void 0:s??void 0);c&&(c.by=e.pointerId)},{passive:!0,capture:!0});let An=e=>{for(let r of xe.values())r.by===e.pointerId&&(r.by=-1,Ne())};window.addEventListener("pointerup",An,{passive:!0,capture:!0}),window.addEventListener("pointercancel",An,{passive:!0,capture:!0});let Pn=e=>{if(e.key!==" "&&e.key!=="Enter")return;let r=e.type==="keydown";if(r&&e.repeat)return;if(!r){for(let M of xe.values())M.key=!1;return Ne()}let s=document.activeElement;if(!s)return;let l=s.closest(qe),u=l&&!l.matches('[data-disabled], [aria-disabled="true"]')?l:null,c=null,i=null;for(let M of ot){let R=x(M);if(!(!R||R.matches(':disabled, [data-disabled], [aria-disabled="true"]')))if(M.button===!0){if(!s.contains(M.canvas))continue;let A=He(M);A&&(A.key=!0)}else u&&M.choices!==!1&&M.visible&&R.contains(u)&&(!i||i.contains(R))&&(c=M,i=R)}if(c&&u){let M=u.getBoundingClientRect(),R=He(c,M.left+M.width/2,M.top+M.height/2,u);R&&(R.key=!0)}Ne()};window.addEventListener("keydown",Pn,!0),window.addEventListener("keyup",Pn,!0),window.addEventListener("focusout",()=>{for(let e of xe.values())e.key=!1;Ne()},!0);let Fn=e=>{if(e.key!==" "&&e.key!=="Enter")return;let r=e.type==="keydown";if(r&&(!bt.on||e.repeat))return;let s=document.activeElement;for(let[l,u]of O){let c=r&&!u.free&&!!s&&s.contains(l.canvas);c&&!u.key&&!u.press&&(u.x=u.bodyX,u.y=0),u.key=c}Ne()};return window.addEventListener("keydown",Fn,!0),window.addEventListener("keyup",Fn,!0),window.addEventListener("focusout",()=>{for(let e of O.values())e.key=!1;Ne()},!0),new MutationObserver(bn).observe(document.documentElement,{attributes:!0,attributeFilter:["class","data-theme","style"]}),new MutationObserver(bn).observe(document.body,{attributes:!0,attributeFilter:["data-theme"],subtree:!0}),window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change",bn),window.addEventListener("resize",bn,{passive:!0}),a.addEventListener("webglcontextlost",()=>{Nt=!0;for(let e of ot)e.lost(),e.ctx.clearRect(0,0,e.canvas.width,e.canvas.height);for(let[e,r]of Ve){let s=x(e);e.held=!1,s&&r.moved&&(s.style.translate=""),s&&r.scaled&&(s.style.scale="")}Ve.clear(),eo(),io=void 0}),{add:e=>{ot.add(e),dn=!0,Ne()},remove:e=>{ot.delete(e),O.delete(e),xe.delete(e),e.button===!0&&(dn=!0,Ne()),tt.delete(e),ht.delete(e),e.near=void 0;let r=Ve.get(e);if(r){Ve.delete(e),e.held=!1;let u=x(e);u&&r.moved&&(u.style.translate=""),u&&r.scaled&&(u.style.scale="")}let s=ye.get(e);s&&(ye.delete(e),me.delete(e),clearTimeout(s.timer),n.deleteTexture(s.pic.tex),n.deleteTexture(s.was.tex),n.deleteTexture(s.next.tex));let l=oe.get(e);l&&(oe.delete(e),n.deleteTexture(l.back.tex),n.deleteTexture(l.front.tex))},wake:Ne,light:(e,r)=>{e.button===!0||r?.press?He(e,void 0,void 0,void 0,r?.on,r?.press===!0&&e.button!==!0,r?.brief):He(e,void 0,void 0,r?.on??x(e)??void 0,void 0,!1,r?.brief)},lit:e=>(xe.get(e)?.glow.x??0)>.004||(O.get(e)?.glow.x??0)>.004,drive:e=>(fn.add(e),Nt?eo():Ne(),()=>void fn.delete(e)),resolveColor:kn}}var io;function So(){return typeof window>"u"?null:(io===void 0&&(io=ma()),io)}var To,lo=o=>To.s[To.i++]??={current:o},uo=(o,a)=>{let n=To,t=n.i++,d=n.s[t];(!d||a.some((f,h)=>f!==d.d[h]))&&n.q.push(()=>{d?.c?.(),n.s[t]={d:a,c:o()}})};var co=(o,a)=>({type:o,props:a});function Ho(o,a){let n={s:[],i:0,q:[]},t;return d=>{To=n,n.i=0,n.q=[];let f=o(d);if(f.type==="f"&&(f=f.props.children),!t){t=document.createElement("canvas"),t.setAttribute("aria-hidden","true");for(let h in f.props.style)t.style[h]=f.props.style[h];f.props.ref.current=t,a.append(t)}n.q.forEach(h=>h())}}var Br=()=>{};/*! Liquid Glass UI, (c) 2026 Bilal Abdullah Gürşen, MIT: github.com/bilalgursen/liquid-glass at eb79ea7. Licence: public/licences/liquid-glass.txt */var pa=["TopLeft","TopRight","BottomRight","BottomLeft"];function Ar(o,a,n){let t=o.borderRadius;if(t&&!t.includes("%")&&!t.includes(" ")&&!t.includes("/"))return Math.min(parseFloat(t)||0,a/2,n/2);let d=o.borderTopLeftRadius;return!d.includes("%")&&!d.includes(" ")&&d===o.borderTopRightRadius&&d===o.borderBottomRightRadius&&d===o.borderBottomLeftRadius?Math.min(parseFloat(d)||0,a/2,n/2):pa.map(f=>{let[h="0",g=h]=o[`border${f}Radius`].split(" ");return{x:Math.max(0,In(h,a)),y:Math.max(0,In(g,n))}})}var Wr=o=>typeof o=="number"?o>0:o.some(a=>a.x>0&&a.y>0),ga=(o,a)=>typeof o=="number"?Math.max(0,o-a):o.map(n=>({x:Math.max(0,n.x-a),y:Math.max(0,n.y-a)})),ho=o=>!!o&&o!=="transparent"&&!/rgba\(.*,\s*0\)$/.test(o)&&!/\/\s*0\)$/.test(o);function ln(o,a){let n=[],t=0,d=0;for(let f=0;f<o.length;f++){let h=o[f];h==="("?t++:h===")"?t--:h===a&&t===0&&(n.push(o.slice(d,f)),d=f+1)}return n.push(o.slice(d)),n.map(f=>f.trim()).filter(Boolean)}var In=(o,a)=>o.endsWith("%")?a*parseFloat(o)/100:parseFloat(o)||0;function Yn(o,a){if(!o)return a/2;let n=/^calc\(([-\d.]+)% ([+-]) ([\d.]+)px\)$/.exec(o);return n?a*Number(n[1])/100+(n[2]==="-"?-1:1)*Number(n[3]):/^-?[\d.]/.test(o)?In(o,a):o==="left"||o==="top"?0:o==="right"||o==="bottom"?a:a/2}function qo(o,a,n){let[t,d,f,h]=ln(o," ");return h?[t==="right"?a-Yn(d,a):Yn(d,a),f==="bottom"?n-Yn(h,n):Yn(h,n)]:((t==="top"||t==="bottom"||d==="left"||d==="right")&&([t,d]=[d,t]),[Yn(t,a),Yn(d,n)])}var Pr=new WeakMap;function Vn(o,a=""){let n=Pr.get(o);if(n&&n.key===a)return n.ok;let t=!1;try{let d=document.createElement("canvas");d.width=d.height=1;let f=d.getContext("2d",{willReadFrequently:!0});f&&(f.drawImage(o,0,0,1,1),f.getImageData(0,0,1,1),t=!0)}catch{}return Pr.set(o,{key:a,ok:t}),t}var _o=new WeakMap;function Vo(o,a){if(o.complete)return o.naturalWidth>0;if(!a)return!1;let n=_o.get(o);if(!n){let t=n=new Set;_o.set(o,t),o.addEventListener("load",()=>{_o.delete(o),t.forEach(d=>d())},{once:!0})}return n.add(a),!1}var ba=o=>{try{let a=new URL(o,location.href);return a.protocol==="data:"||a.protocol==="blob:"||a.origin===location.origin}catch{return!1}},Eo=new Map;function Xr(o){let a=Eo.get(o);return a||(Eo.size>200&&Eo.clear(),a=new Image,ba(o)||(a.crossOrigin="anonymous"),a.decoding="async",a.src=o,Eo.set(o,a)),a}function Fr(o,a,n,t,d,f,h){let g=h.objectFit,y=d.w,S=d.h;if(g!=="fill"){let E=Math.min(d.w/n,d.h/t),F=g==="cover"?Math.max(d.w/n,d.h/t):g==="none"?1:g==="scale-down"?Math.min(1,E):E;y=n*F,S=t*F}let[m,p]=qo(h.objectPosition,d.w-y,d.h-S),v=Wr(f)||y>d.w+.5||S>d.h+.5;v&&(o.save(),o.beginPath(),o.roundRect(d.x,d.y,d.w,d.h,f),o.clip()),o.drawImage(a,d.x+m,d.y+p,y,S),v&&o.restore()}var Dr=new WeakMap,Gr=!1;function wa(o,a,n,t,d,f){if(Gr)return;let h=`${n}|${f}|${Math.round(t.w)}x${Math.round(t.h)}`,g=Dr.get(a);if(!g||g.key!==h){let y=a.cloneNode(!0),S=[a,...a.querySelectorAll("*")],m=[y,...y.querySelectorAll("*")];S.forEach((v,E)=>{let F=getComputedStyle(v),H=m[E];H.removeAttribute("class"),H.style.fill=F.fill,H.style.stroke=F.stroke,H.style.animation="none"}),y.setAttribute("xmlns","http://www.w3.org/2000/svg"),y.setAttribute("width",String(t.w)),y.setAttribute("height",String(t.h)),y.style.color=n;let p=new Image;p.src=`data:image/svg+xml;charset=utf-8,${encodeURIComponent(new XMLSerializer().serializeToString(y))}`,g={key:h,image:p},Dr.set(a,g)}Vo(g.image,d)&&(Vn(g.image)?o.drawImage(g.image,t.x,t.y,t.w,t.h):Gr=!0)}function Nr(o,a){let n=[];for(let t of o){let d=ln(t," "),f=[];for(;d.length&&/^-?[\d.]+(%|px)$/.test(d[d.length-1]);)f.unshift(d.pop());if(!d.length)continue;let h=d.join(" ").replace(/currentcolor/gi,a);f.length||n.push({color:h,at:null,px:!1});for(let g of f)n.push({color:h,at:parseFloat(g),px:g.endsWith("px")})}return n.length>1?n:null}function Ur(o,a){let n=/^url\((['"]?)(.*)\1\)$/.exec(o);if(n)return{kind:"url",src:n[2]};let t=/^(repeating-)?(linear|radial)-gradient\(([\s\S]*)\)$/.exec(o);if(!t)return null;let d=!!t[1],f=ln(t[3],","),h=f[0]??"",g=h.replace(/\bin\s+[\w-]+(\s+\w+\s+hue)?/i,"").trim(),y=g===""&&h!=="";if(t[2]==="linear"){let F=Math.PI,H="",J=y;if(/^to\s/.test(g)){let _=/top/.test(g)?"t":/bottom/.test(g)?"b":"",b=/left/.test(g)?"l":/right/.test(g)?"r":"";_&&b?H=_+b:F={t:0,r:Math.PI/2,b:Math.PI,l:Math.PI*1.5}[_||b]??Math.PI,J=!0}else if(/^-?[\d.]+(deg|grad|rad|turn)$/.test(g)){let _=parseFloat(g);F=g.endsWith("turn")?_*Math.PI*2:g.endsWith("grad")?_*Math.PI/200:g.endsWith("rad")?_:_*Math.PI/180,J=!0}let Q=Nr(J?f.slice(1):f,a);return Q&&{kind:"linear",repeating:d,stops:Q,angle:F,corner:H}}let S=y||/^(circle|ellipse|closest-|farthest-|at\s|-?[\d.]+(px|%))/.test(g),[m="",p="center"]=S?g.split(/\s*\bat\s+/):[],v=m.match(/-?[\d.]+(px|%)/g)??[],E=Nr(S?f.slice(1):f,a);return E&&{kind:"radial",repeating:d,stops:E,circle:/circle/.test(m)||v.length===1,extent:/(closest|farthest)-(side|corner)/.exec(m)?.[0]??"farthest-corner",size:v,at:p}}var Ro=new Map;function xa(o){let a=o.backgroundImage,n=/currentcolor/i.test(a)?`${a}|${o.color}`:a,t=Ro.get(n);return t||(Ro.size>300&&Ro.clear(),t=ln(a,",").map(d=>Ur(d,o.color)),Ro.set(n,t)),t}function Ir(o){let a=/^rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)/.exec(o);if(a)return`rgba(${a[1]}, ${a[2]}, ${a[3]}, 0)`;let n=/^([a-z-]+\([^/)]+?)\s*(\/[^)]*)?\)$/.exec(o);return n?`${n[1]} / 0)`:o}function Or(o,a,n,t=1){let d=o.map(m=>m.at===null?null:m.px?m.at/Math.max(a,1e-6):m.at/100);d[0]===null&&(d[0]=0),d[d.length-1]===null&&(d[d.length-1]=1);for(let m=1;m<d.length;m++){if(d[m]===null){let p=m;for(;d[p]===null;)p++;let v=d[m-1],E=Math.max(d[p],v);for(let F=m;F<p;F++)d[F]=v+(E-v)*(F-m+1)/(p-m+1)}d[m]=Math.max(d[m],d[m-1])}let f=[];o.forEach((m,p)=>{let v=d[p],E=o[p-1],F=o[p+1],H=!ho(m.color),J=H&&!!E&&ho(E.color),Q=H&&!!F&&ho(F.color);J&&f.push([v,Ir(E.color)]),Q&&f.push([v,Ir(F.color)]),!J&&!Q&&f.push([v,m.color])});let h=f[0][0],g=f[f.length-1][0],y=g-h;if(n&&y>1e-4){let m=Math.floor(-h/y),p=Math.ceil((t-h)/y)-m;if(p>200)return null;let v=f;f=[];for(let E=m;E<m+p;E++)for(let[F,H]of v)f.push([F+E*y,H]);h+=m*y,g=h+p*y}let S=Math.max(g-h,.02/Math.max(a,1e-6));return{from:h,to:h+S,stops:f.map(([m,p])=>[Math.min(1,Math.max(0,(m-h)/S)),p])}}function Hr(o,a,n,t){if(a.kind==="linear"){let F=a.angle;if(a.corner){let P=Math.atan2(t,n);F={tr:P,br:Math.PI-P,bl:Math.PI+P,tl:-P}[a.corner]??P}let H=Math.sin(F),J=Math.cos(F),Q=Math.abs(n*H)+Math.abs(t*J),_=Or(a.stops,Q,a.repeating);if(!_)return;let b=P=>n/2+H*Q*(P-.5),T=P=>t/2-J*Q*(P-.5),j=o.createLinearGradient(b(_.from),T(_.from),b(_.to),T(_.to));for(let[P,oe]of _.stops)j.addColorStop(P,oe);o.fillStyle=j,o.fillRect(0,0,n,t);return}let[d,f]=qo(a.at,n,t),h=[Math.abs(d),Math.abs(n-d)],g=[Math.abs(f),Math.abs(t-f)],y=a.extent.startsWith("closest")?Math.min:Math.max,S=y(...h),m=y(...g);if(a.size.length?(S=In(a.size[0],n),m=a.size[1]?In(a.size[1],t):S):a.circle?S=m=a.extent.endsWith("corner")?Math.hypot(S,m):y(S,m):a.extent.endsWith("corner")&&(S*=Math.SQRT2,m*=Math.SQRT2),S<.01||m<.01)return;let p=Or(a.stops,S,a.repeating,Math.hypot(Math.max(...h)/S,Math.max(...g)/m));if(!p)return;let v=Math.max(0,S*p.from),E=o.createRadialGradient(0,0,v,0,0,Math.max(S*p.to,v+.001));for(let[F,H]of p.stops)E.addColorStop(F,H);o.save(),o.translate(d,f),o.scale(1,m/S),o.fillStyle=E,o.fillRect(-d,-f*S/m,n,t*S/m),o.restore()}function ya(o,a,n,t,d){let f=xa(a),h=ln(a.backgroundSize,","),g=ln(a.backgroundPosition,","),y=ln(a.backgroundRepeat,",");for(let S=f.length-1;S>=0;S--){let m=f[S];if(!m)continue;let p=null,v=n.w,E=n.h;if(m.kind==="url"){if(p=Xr(m.src),!Vo(p,d)||!Vn(p))continue;v=p.naturalWidth,E=p.naturalHeight}let F=h[S%h.length]??"auto";if(F==="cover"||F==="contain"){let me=(F==="cover"?Math.max:Math.min)(n.w/v,n.h/E);v*=me,E*=me}else{let[me="auto",we="auto"]=ln(F," "),Le=v/E;me!=="auto"&&(v=In(me,n.w)),we!=="auto"&&(E=In(we,n.h)),p&&me!=="auto"&&we==="auto"&&(E=v/Le),p&&me==="auto"&&we!=="auto"&&(v=E*Le)}if(!(v>=.5&&E>=.5))continue;let[H,J]=qo(g[S%g.length]??"0% 0%",n.w-v,n.h-E),Q=y[S%y.length]??"repeat",[_,b=_]=Q.split(" "),T=Q!=="repeat-y"&&_!=="no-repeat",j=Q!=="repeat-x"&&b!=="no-repeat",P=n.x+H,oe=n.y+J,K=T?Math.floor((t.x-P)/v):0,ie=T?Math.floor((t.x+t.w-P-.01)/v):0,ye=j?Math.floor((t.y-oe)/E):0,be=j?Math.floor((t.y+t.h-oe-.01)/E):0;if(!((ie-K+1)*(be-ye+1)>400))try{for(let me=ye;me<=be;me++)for(let we=K;we<=ie;we++)o.save(),o.translate(P+we*v,oe+me*E),p?o.drawImage(p,0,0,v,E):Hr(o,m,v,E),o.restore()}catch{o.restore()}}}function va(o,a,n,t,d,f,h,g){let y=a.textContent??"",S=y.replace(/\s+/g," ").trim();if(!S)return;g.selectNodeContents(a);let m=[...g.getClientRects()].filter(b=>b.width>.5);if(!m.some(h))return;let p=n.textTransform;p==="uppercase"?S=S.toLocaleUpperCase(f):p==="lowercase"?S=S.toLocaleLowerCase(f):p==="capitalize"&&(S=S.replace(/(^|\s)(\S)/g,(b,T,j)=>T+j.toUpperCase()));let v=n.direction==="rtl";o.font=`${n.fontStyle} ${n.fontWeight} ${n.fontSize} ${n.fontFamily}`,"letterSpacing"in o&&(o.letterSpacing=n.letterSpacing==="normal"?"0px":n.letterSpacing),o.direction=v?"rtl":"ltr",o.textAlign="left",o.fillStyle=n.color,o.textBaseline="alphabetic";let E=o.measureText("Hg\u0130\u015F"),F=E.fontBoundingBoxAscent,H=E.fontBoundingBoxDescent,J=o.measureText(" ").width,Q=S.split(" "),_=0;m.forEach((b,T)=>{let j="";if(T===m.length-1)j=Q.slice(_).join(" ");else for(;_<Q.length;){let K=j?`${j} ${Q[_]}`:Q[_];if(j&&o.measureText(K).width>b.width+1)break;j=K,_++}if(!j||!h(b))return;let P=T===0&&!v&&/^\s/.test(y)&&b.width-o.measureText(j).width>J*.5?J:0,oe=b.top-d+(b.height-(F+H))/2+F;o.fillText(j,b.left-t+P,oe)})}var sn;function Ma(o,a,n,t){let d=o.getTransform(),f=d.a,h=d.d,g=Math.max(0,Math.floor(a.x*f+d.e)),y=Math.max(0,Math.floor(a.y*h+d.f)),S=Math.min(o.canvas.width,Math.ceil((a.x+a.w)*f+d.e))-g,m=Math.min(o.canvas.height,Math.ceil((a.y+a.h)*h+d.f))-y;if(S<1||m<1)return;let p=Math.ceil(t*f*3);sn??=document.createElement("canvas"),sn.width=S+2*p,sn.height=m+2*p;let v=sn.getContext("2d");v&&(v.imageSmoothingEnabled=!1,v.drawImage(o.canvas,g,y,S,m,p,p,S,m),v.drawImage(sn,p,p,1,m,0,p,p,m),v.drawImage(sn,p+S-1,p,1,m,p+S,p,p,m),v.drawImage(sn,0,p,S+2*p,1,0,0,S+2*p,p),v.drawImage(sn,0,p+m-1,S+2*p,1,0,p+m,S+2*p,p),o.save(),o.beginPath(),o.roundRect(a.x,a.y,a.w,a.h,n),o.clip(),o.setTransform(1,0,0,1,0,0),o.globalAlpha=1,o.clearRect(g,y,S,m),o.filter=`blur(${t*f}px)`,o.drawImage(sn,g-p,y-p),o.restore())}function Sa(o,a){let n=o.maskImage||o.webkitMaskImage;if(!n||n==="none"||!n.includes("gradient(")||ln(n,",").length!==1)return null;let t=o.maskSize||"auto",d=o.maskPosition||"0% 0%";if(t!=="auto"&&t!=="auto auto"||!/^(0%|0px) (0%|0px)$/.test(d))return null;let h=/gradient\(\s*(to\s+(left|right)\s*,|(90|270|-90)deg)/.test(n)?a.w:a.h,g=n.replace(/calc\(\s*(-?[\d.]+)%\s*([+-])\s*([\d.]+)px\s*\)/g,(S,m,p,v)=>`${h*Number(m)/100+(p==="-"?-1:1)*Number(v)}px`);if(g.includes("calc("))return null;let y=Ur(g,o.color);return y&&y.kind!=="url"?y:null}var Ta=[],$o=0;function Ea(o,a,n,t){let d=o.getTransform(),f=Math.max(0,Math.floor(a.x*d.a+d.e)),h=Math.max(0,Math.floor(a.y*d.d+d.f)),g=Math.min(o.canvas.width,Math.ceil((a.x+a.w)*d.a+d.e))-f,y=Math.min(o.canvas.height,Math.ceil((a.y+a.h)*d.d+d.f))-h;if(g<1||y<1)return;let S=Ta[$o]??=[document.createElement("canvas"),document.createElement("canvas")],m=S.map(E=>(E.width=g,E.height=y,E.getContext("2d"))),[p,v]=m;if(!p||!v)return void t();p.drawImage(o.canvas,f,h,g,y,0,0,g,y),o.save(),o.beginPath(),o.rect(a.x,a.y,a.w,a.h),o.clip(),$o++;try{t()}finally{$o--,o.restore()}v.drawImage(o.canvas,f,h,g,y,0,0,g,y);try{for(let[E,F]of[[p,"destination-out"],[v,"destination-in"]])E.globalCompositeOperation=F,E.setTransform(d.a,0,0,d.d,d.e-f+a.x*d.a,d.f-h+a.y*d.d),Hr(E,n,a.w,a.h),E.setTransform(1,0,0,1,0,0),E.globalCompositeOperation="source-over"}catch{return}o.save(),o.setTransform(1,0,0,1,0,0),o.globalAlpha=1,o.filter="none",o.clearRect(f,h,g,y),o.drawImage(S[0],f,h),o.globalCompositeOperation="lighter",o.drawImage(S[1],f,h),o.restore()}function Ra(o,a){let n=o.position!=="static",t=(n||a)&&o.zIndex!=="auto"&&parseInt(o.zIndex,10)||0;return t?[t<0?0:3,t]:[n||o.opacity!=="1"||o.transform!=="none"||o.filter!=="none"||o.isolation==="isolate"||(o.backdropFilter||"none")!=="none"?2:1,0]}function ka(o,a){if(!o||o==="none")return null;let n=/^path\((?:[a-z-]+\s*,\s*)?["'](.*)["']\)$/s.exec(o);if(n){let H=new Path2D;return H.addPath(new Path2D(n[1]),new DOMMatrix().translate(a.x,a.y)),H}let t=/^inset\((.*)\)$/s.exec(o);if(!t)return null;let[d,f=""]=t[1].split(/\s+round\s+/),h=(H,J)=>H.endsWith("%")?parseFloat(H)/100*J:parseFloat(H)||0,g=d.trim().split(/\s+/),y=h(g[0],a.h),S=h(g[1]??g[0],a.w),m=h(g[2]??g[0],a.h),p=h(g[3]??g[1]??g[0],a.w),v=Math.max(0,a.w-p-S),E=Math.max(0,a.h-y-m),F=new Path2D;return F.roundRect(a.x+p,a.y+y,v,E,Math.min(f?h(f.trim().split(/\s+/)[0],Math.min(v,E)):0,v/2,E/2)),F}var Ca=["Top","Right","Bottom","Left"],qn=(o,a)=>[2*o[0]-a[0],2*o[1]-a[1]],zr=o=>o.width<=0||o.height<=0||o.width<=1&&o.height<=1,Yo;function La(o){if(Yo?.of===o)return Yo.is;let a;try{a=Intl.getCanonicalLocales(o)[0]}catch{}return Yo={of:o,is:a},a}function Ba(o,a,n){let{origin:t,region:d,pinnedIn:f,skip:h,onStale:g,cacheKey:y=document.documentElement.className,found:S}=n,m=t.left,p=t.top,v=[],E=b=>!d||b.right>d.left&&b.left<d.right&&b.bottom>d.top&&b.top<d.bottom,F=La(document.documentElement.lang),H=document.createRange(),J=(b,T,j=!1,P=getComputedStyle(b),oe)=>{if(h?.(b))return;let K=P.display;if(K==="none"||P.visibility==="hidden")return;let ie=T*Number(P.opacity);if(ie<.01)return;let ye=j||b===a?"":P.position;if(ye==="fixed"||ye==="sticky"){v.push({element:b,opacity:T}),S?.pinned.push(b);return}let be=()=>{let le=/flex|grid/.test(K),ue=[];if(P.contentVisibility==="hidden")return;let Ae=b instanceof HTMLDetailsElement&&!b.open?b.querySelector(":scope > summary"):void 0;for(let Pe of b.childNodes){if(Ae!==void 0&&Pe!==Ae)continue;if(!(Pe instanceof Element)){ue.push({node:Pe,childStyle:null,layer:1,z:0});continue}let ge=getComputedStyle(Pe),Se,$e=ge.position;if($e!=="fixed"&&$e!=="sticky"&&ge.display!=="contents"&&(Se=Pe.getBoundingClientRect(),zr(Se)||!E(Se)))continue;let[mt,pt]=Ra(ge,le);ue.push({node:Pe,childStyle:ge,layer:mt,z:pt,rect:Se})}ue.sort((Pe,ge)=>Pe.layer-ge.layer||Pe.z-ge.z);for(let{node:Pe,childStyle:ge,rect:Se}of ue)ge?J(Pe,ie,!1,ge,Se):Pe.nodeType===Node.TEXT_NODE&&(o.globalAlpha=ie,va(o,Pe,P,m,p,F,E,H))};if(K==="contents"){be();return}let me=oe??b.getBoundingClientRect();if(zr(me)||!E(me))return;if(S){if(j)S.touched=!0;else if(!S.loose){let le=b.style;S.loose=P.animationName!=="none"||P.backgroundImage!=="none"&&P.backgroundAttachment.includes("fixed")||!!le&&!!(le.transform||le.translate||le.rotate||le.scale)}}let we={x:me.left-m,y:me.top-p,w:me.width,h:me.height},Le=ka(P.clipPath,we);Le&&(o.save(),o.clip(Le));try{let le=Sa(P,we);le?Ea(o,we,le,()=>_(b,P,me,we,ie,be,K==="inline")):_(b,P,me,we,ie,be,K==="inline")}finally{Le&&o.restore()}},Q=(b,T,j)=>{let P=b.backgroundClip!=="text",oe=P?b.backgroundColor:"";if(P&&ho(oe)&&(o.beginPath(),o.roundRect(T.x,T.y,T.w,T.h,j()),o.fillStyle=oe,o.fill()),P&&b.backgroundImage!=="none"){let K={...T};d&&(K.x=Math.max(T.x,d.left-m),K.y=Math.max(T.y,d.top-p),K.w=Math.min(T.x+T.w,d.right-m)-K.x,K.h=Math.min(T.y+T.h,d.bottom-p)-K.y);let ie=b.backgroundAttachment.includes("fixed")?{x:-m,y:-p,w:innerWidth,h:innerHeight}:T;o.save(),o.beginPath(),o.roundRect(T.x,T.y,T.w,T.h,j()),o.clip(),ya(o,b,ie,K,g),o.restore()}if(b.borderWidth!=="0px"){let K=Ca.map(ue=>({width:parseFloat(b[`border${ue}Width`])||0,line:b[`border${ue}Style`],color:b[`border${ue}Color`]})),[ie,ye,be,me]=K.map(ue=>ue.width),we=K.every(ue=>ue.width===ie&&ue.line===K[0].line&&ue.color===K[0].color),Le=[[T.x,T.y],[T.x+T.w,T.y],[T.x+T.w,T.y+T.h],[T.x,T.y+T.h]],le=[[T.x+me,T.y+ie],[T.x+T.w-ye,T.y+ie],[T.x+T.w-ye,T.y+T.h-be],[T.x+me,T.y+T.h-be]];K.forEach(({width:ue,line:Ae,color:Pe},ge)=>{if(!(!(ue>0)||Ae==="none"||!ho(Pe)||we&&ge>0)){if(o.save(),o.beginPath(),we)o.roundRect(T.x+ue/2,T.y+ue/2,T.w-ue,T.h-ue,ga(j(),ue/2));else{let[Se,$e,mt,pt]=[Le[ge],Le[(ge+1)%4],le[(ge+1)%4],le[ge]];Wr(j())&&(o.roundRect(T.x,T.y,T.w,T.h,j()),o.clip(),o.beginPath());for(let[Y,V]of[qn(Se,pt),qn($e,mt),qn(mt,$e),qn(pt,Se)])o.lineTo(Y,V);o.clip(),o.beginPath();let k=[(Se[0]+pt[0])/2,(Se[1]+pt[1])/2],W=[($e[0]+mt[0])/2,($e[1]+mt[1])/2];o.moveTo(...qn(k,W)),o.lineTo(...qn(W,k))}o.lineWidth=ue,o.strokeStyle=Pe,o.setLineDash(Ae==="dashed"?[4,3]:[]),o.stroke(),o.restore()}})}},_=(b,T,j,P,oe,K,ie)=>{let ye,be=()=>ye??=Ar(T,j.width,j.height),me=/blur\(([\d.]+)px\)/.exec(T.backdropFilter);me&&Ma(o,P,be(),Number(me[1])),o.globalAlpha=oe;let we=ie?b.getClientRects():void 0;if(we&&we.length>1){let le=(T.boxDecorationBreak||T.getPropertyValue("-webkit-box-decoration-break"))==="clone",ue=T.direction==="rtl",Ae=0;for(let ge of we)Ae+=ge.width;let Pe=0;for(let ge of we){let Se={x:ge.left-m,y:ge.top-p,w:ge.width,h:ge.height};o.save(),o.beginPath(),o.rect(Se.x,Se.y,Se.w,Se.h),o.clip(),le||(Se.x-=ue?Ae-Pe-ge.width:Pe,Se.w=Ae),Pe+=ge.width;let $e;Q(T,Se,()=>$e??=Ar(T,Se.w,Se.h)),o.restore()}}else Q(T,P,be);if(b instanceof SVGSVGElement){wa(o,b,T.color,P,g,y);return}if(b instanceof HTMLCanvasElement){b.width&&b.height&&Vn(b)&&o.drawImage(b,P.x,P.y,P.w,P.h);return}if(b instanceof HTMLImageElement){let le=b.currentSrc||b.src;if(!le)return;let ue=b.complete&&b.naturalWidth&&Vn(b,le)?b:Xr(le);Vo(ue,g)&&Vn(ue,le)&&Fr(o,ue,ue.naturalWidth,ue.naturalHeight,P,be(),T);return}if(b instanceof HTMLVideoElement){b.readyState>=2&&b.videoWidth&&Vn(b,b.currentSrc)&&Fr(o,b,b.videoWidth,b.videoHeight,P,be(),T);return}let Le=b!==a&&T.overflow!=="visible"&&b!==document.body&&b!==document.documentElement;Le&&(o.save(),o.beginPath(),o.roundRect(P.x,P.y,P.w,P.h,be()),o.clip()),K(),Le&&o.restore()};J(a,1);for(let b=0;b<v.length;b++){if(f){let T=v[b].element.getBoundingClientRect();if(!(T.right>f.left&&T.left<f.right&&T.bottom>f.top&&T.top<f.bottom))continue}J(v[b].element,v[b].opacity,!0)}o.globalAlpha=1}function _r(o,a,n,t,d){Ba(o,a,{...d,origin:n,region:{left:n.left-t,top:n.top-t,right:n.left+n.width+t,bottom:n.top+n.height+t}})}function ko(o,a){let n=o&&getComputedStyle(o).getPropertyValue("--under").trim(),t=[];n&&t.push(a(n));for(let f=o;f&&!(t.length&&t[t.length-1][3]>.99);f=f.parentElement){let h=a(getComputedStyle(f).backgroundColor);h[3]>0&&t.push(h)}let d=getComputedStyle(document.documentElement).colorScheme.includes("dark");return t.reduceRight((f,h)=>[0,1,2].map(g=>f[g]+(h[g]-f[g])*h[3]),d?[0,0,0]:[1,1,1])}/*! Liquid Glass UI, (c) 2026 Bilal Abdullah Gürşen, MIT: github.com/bilalgursen/liquid-glass at eb79ea7. Licence: public/licences/liquid-glass.txt */var jo=80,Co=jo*1.35/120,Pa=.12,Fa=.35,Da=100,Ga=80,jn=o=>o.currentCSSZoom||1;function $r(o,a,n){let t=getComputedStyle(o).borderTopLeftRadius;return t.endsWith("%")?Math.min(a,n)*parseFloat(t)/100:(parseFloat(t)||0)*jn(o)}var Yr=new WeakMap;function qr(o,a,n,t,d,f,h,g){let y=Yr.get(a);y||Yr.set(a,y=new Map);let S=y.get(n);if(!S){let m=a.cloneNode(!0);m.removeAttribute("class"),m.setAttribute("xmlns","http://www.w3.org/2000/svg"),m.setAttribute("width",String(f)),m.setAttribute("height",String(h)),m.style.color=n,S=new Image,S.onload=g,S.src=`data:image/svg+xml;charset=utf-8,${encodeURIComponent(new XMLSerializer().serializeToString(m))}`,y.set(n,S)}S.complete&&S.naturalWidth&&o.drawImage(S,t,d,f,h)}function Na(o,a,n,t,d,f){if(!a.startsWith("linear-gradient("))return null;let h=[...a.matchAll(/(rgba?\([^)]*\)|color\([^)]*\))(?:\s+([\d.]+)%)?/g)];if(h.length<2)return null;let g=parseFloat(/^linear-gradient\((-?[\d.]+)deg/.exec(a)?.[1]??"180")*Math.PI/180,[y,S]=[Math.sin(g),-Math.cos(g)],m=(Math.abs(d*y)+Math.abs(f*S))/2,[p,v]=[n+d/2,t+f/2],E=o.createLinearGradient(p-y*m,v-S*m,p+y*m,v+S*m);return h.forEach((F,H)=>E.addColorStop(F[2]?Math.min(1,parseFloat(F[2])/100):H/(h.length-1),F[1])),E}var Vr=o=>!!o&&o!=="transparent"&&!/rgba\(.*,\s*0\)$/.test(o)&&!/\/\s*0\)$/.test(o);function Ia(o,a,n,t,d,f){let h=n.getBoundingClientRect(),g=jn(n),y;try{y=Intl.getCanonicalLocales(document.documentElement.lang)[0]}catch{}let S=(m,p=!1)=>{if(m instanceof HTMLCanvasElement||m.hasAttribute("data-glass-highlight"))return;let v=getComputedStyle(m);if(v.display==="none"||v.visibility==="hidden")return;let E=m.getBoundingClientRect(),F=E.left-h.left,H=E.top-h.top;if(m instanceof SVGSVGElement){if(E.width<1||E.height<1)return;qr(o,m,p?v.color:d(v.color),F,H,E.width,E.height,f),qr(a,m,p?v.color:t,F,H,E.width,E.height,f);return}if(v.display!=="contents"&&E.width>1&&E.height>1){let J=Math.min((parseFloat(v.borderTopLeftRadius)||0)*g,E.width/2,E.height/2);Vr(v.backgroundColor)&&(o.beginPath(),o.roundRect(F,H,E.width,E.height,J),o.fillStyle=v.backgroundColor,o.fill());let Q=Na(o,v.backgroundImage,F,H,E.width,E.height);if(Q){p=!0;for(let b of[o,a])b.beginPath(),b.roundRect(F,H,E.width,E.height,v.borderTopLeftRadius.endsWith("%")?Math.min(E.width,E.height)*parseFloat(v.borderTopLeftRadius)/100:J),b.fillStyle=Q,b.fill()}let _=(parseFloat(v.borderTopWidth)||0)*g;_>0&&v.borderTopStyle!=="none"&&Vr(v.borderTopColor)&&(o.beginPath(),o.roundRect(F+_/2,H+_/2,E.width-_,E.height-_,Math.max(0,J-_/2)),o.lineWidth=_,o.strokeStyle=v.borderTopColor,o.stroke())}for(let J of m.childNodes)if(J instanceof Element)S(J,p);else if(J.nodeType===Node.TEXT_NODE&&J.textContent?.trim()){let Q=document.createRange();Q.selectNodeContents(J);let _=Q.getBoundingClientRect();if(_.width<1)continue;let b=J.textContent.trim(),T=v.textTransform==="uppercase"?b.toLocaleUpperCase(y):v.textTransform==="lowercase"?b.toLocaleLowerCase(y):b;for(let[j,P]of[[o,p?v.color:d(v.color)],[a,p?v.color:t]]){j.font=`${v.fontStyle} ${v.fontWeight} ${parseFloat(v.fontSize)*g}px ${v.fontFamily}`,j.letterSpacing=v.letterSpacing==="normal"?"0px":`${parseFloat(v.letterSpacing)*g}px`,j.textAlign="left",j.textBaseline="alphabetic";let oe=j.measureText(T);j.fillStyle=P,j.fillText(T,_.left-h.left,_.top-h.top+(_.height-oe.fontBoundingBoxAscent-oe.fontBoundingBoxDescent)/2+oe.fontBoundingBoxAscent)}}};S(n)}function jr({value:o,orientation:a,disabled:n=!1}){let t=lo(null),d=lo(null);return uo(()=>{let f=t.current,h=f?.parentElement,g=f?.getContext("2d"),y=n?null:So();if(!f||!h||!g||!y)return;let S=window.matchMedia("(prefers-reduced-motion: reduce)"),m=null,p=!1,v=!1,E=!1,F=-1,H=!1,J=null,Q=null,_=!1,b=!1,T=0,j=0,P=null,oe=[0,0,0],K=[1,1,1],ie="white",ye=[1,1,1],be=C=>{let[I,O,ne]=C.map(x=>x<=.04045?x/12.92:((x+.055)/1.055)**2.4);return .2126*I+.7152*O+.0722*ne},me=C=>{let I=y.resolveColor(C),O=be([0,1,2].map(x=>Ze(ye[x],I[x],I[3]))),ne=be(ye);return(Math.max(O,ne)+.05)/(Math.min(O,ne)+.05)},we=C=>me(ie)>=me(C)?ie:C,Le={x:0,v:0},le={x:0,v:0},ue={x:0,v:0},Ae={x:0,v:0},Pe={x:0,v:0},ge={x:0,v:0},Se={x:1,v:0},$e=C=>{Le.x=C.x,le.x=C.y,ue.x=C.w,Ae.x=C.h,Pe.x=C.r??Math.min(C.w,C.h)/2,Le.v=le.v=ue.v=Ae.v=Pe.v=0},mt=()=>[...h.querySelectorAll('[role="radio"], [role="tab"], [aria-pressed], [data-glass-option]')].map(C=>{let I=h.getBoundingClientRect(),O=C.getBoundingClientRect();return{el:C,x:O.left-I.left+O.width/2,y:O.top-I.top+O.height/2,w:O.width,h:O.height}}),pt=C=>C.length>=2&&Math.min(...C.map(I=>I.x+I.w/2))>Math.max(...C.map(I=>I.x-I.w/2))&&Math.max(...C.map(I=>I.y))-Math.min(...C.map(I=>I.y))>.5,k=()=>{if(a==="vertical"||a==="horizontal")v=a==="vertical";else{let C=h.getAttribute("aria-orientation")??h.getAttribute("data-orientation");v=C==="vertical"||C==="horizontal"?C==="vertical":pt(mt())}h.style.touchAction=v?"pan-x":"pan-y"},W=(C,I,O,ne,x)=>{if(v){let De=O.map(Ue=>Ue.y);return{x:ne.x,y:de(I,Math.min(...De),Math.max(...De)),w:ne.w,h:ne.h,r:x}}let et=O.map(De=>De.x);return{x:de(C,Math.min(...et),Math.max(...et)),y:ne.y,w:ne.w,h:ne.h,r:x}},Y=(C,I,O=mt())=>{let ne=v&&pt(O),x=null,et=1/0;for(let De of O){let Ue=v?Math.abs(De.y-I)+(ne?0:Math.max(0,Math.abs(De.x-C)-De.w/2)*4):Math.abs(De.x-C)+Math.abs(De.y-I)*4;Ue<et&&(et=Ue,x=De)}return x},V=()=>{p=!1,ge.x=ge.v=0,_=b=!1,Se.x=1,Se.v=0,P?.cancel(),P=null,m&&$e(m),delete h.dataset.glassMoving,delete h.dataset.glassTraveling,re.dirty=!0,setTimeout(()=>{let C=h.querySelector("[data-glass-highlight]")?.parentElement;!p&&C&&(ie=getComputedStyle(C).color)},400)},Te=!1,ee=()=>{p||!m||($e(m),p=!0)},re={canvas:f,ctx:g,dirty:!1,visible:!1,step:(C,I)=>{if(!p||!m)return!1;if(I)return V(),!1;let O=m,ne=J!==null||Q!==null;if(ne){let Ve=mt(),Mt=J??Le.x,Bt=Q??le.x,lt=Y(Mt,Bt,Ve);lt&&Ve.length&&(O=W(Mt,Bt,Ve,lt,m.r))}else _&&(O={x:Le.x,y:le.x,w:ue.x,h:Ae.x,r:m.r});let x=ne?Rn.drag:Rn.slide,et=wt(Le,O.x,x,C),De=wt(le,O.y,x,C),Ue=wt(ue,O.w,x,C),Ge=wt(Ae,O.h,x,C),qe=O.r!==null&&wt(Pe,O.r,x,C),xe=!ne&&Math.hypot(Le.x-O.x,le.x-O.y)>(v?m.h:m.w)*.06;Te&&!xe&&!E&&!_&&!b&&y.light(re,{brief:!0}),Te=xe;let st=E||xe||_;!st||b?delete h.dataset.glassTraveling:"glassMoving"in h.dataset&&(h.dataset.glassTraveling="");let He=wt(ge,st?1:0,Rn.press,C),$t=wt(Se,b?0:1,Rn.press,C);if(b&&Se.x<.02)return V(),!1;let dt=et||De||Ue||Ge||He||qe||$t;return!dt&&!E&&!_&&!y.lit(re)&&V(),dt},lens:()=>{if(!p||!m)return null;let C=de(Se.x,0,1.15);if(C<.02)return null;se();let I=de(ge.x,-.12,1.15),O=de(ge.x),ne=1-O,x=16,et=Math.max(m.h,Ae.x),De=Math.round(et*.3+6),Ue=Math.round(et*1.1+8),Ge=h.getBoundingClientRect();f.style.zoom=String(1/jn(h));let qe=Ae.x/jo*C,xe=1+Fa*I,st=ue.x/2*(1+Pa*I)*C,He=Ae.x/2*xe*C,$t=Ze(jo*.42,62*Co,O),dt=m.r===null,Ve="glassCalm"in h.dataset?.3:1,Mt=dt?999:Math.min(Pe.x*xe*C,st,He);return{left:-x,top:-De,width:Ge.width+2*x,height:Ge.height+De+Ue,unit:qe,cx:x+Le.x,cy:De+le.x,hx:st,hy:He,radius:Mt,bodyX:0,bevel:dt?$t:Math.min($t,Mt/qe*1.2),band:dt?void 0:$t*.35,shadow:.12*Ze(.55,1,O),shadowSoftness:34*Co*Ze(.6,1,O),shadowOffset:22*Co*Ze(.5,1,O),strength:O,color:oe,surface:K,edgeClear:0,refraction:{paint:(Bt,lt)=>{Bt.translate(x,De),lt.translate(x,De),Ia(Bt,lt,h,ie,we,()=>{re.dirty=!0,y.wake()})},refract:Ze(6,37,O)*Co*Ze(.06,1,O)*Ve,magnify:.12*O,dispersion:.12*O*Ve,blurCenter:Ze(.35,4,ne),blurEdge:Ze(2.2,4,ne),frost:ne},cursorLight:!1,pointerLight:!1,reflection:{height:et,paint:(Bt,lt)=>{_r(Bt,document.body,{left:Ge.left-x,top:Ge.top-De,width:Ge.width+2*x,height:Ge.height+De+Ue},lt,{skip:Rt=>Rt===f||Rt.hasAttribute("data-glass-skip"),onStale:()=>{re.dirty=!0,y.wake()}})}},screenX:Ge.left+Le.x,screenY:Ge.top+le.x}},drawn:()=>{!p||"glassMoving"in h.dataset||(h.dataset.glassMoving="",h.dataset.glassTraveling="")},lost:()=>{clearTimeout(T),clearTimeout(j),E=!1,F=-1,J=Q=null,V()}},Qe=null,se=()=>{if(!Qe?.isConnected)return;let C=y.resolveColor(getComputedStyle(Qe).backgroundColor);oe=[C[0],C[1],C[2]]},ke=()=>{let C=h.querySelector("[data-glass-highlight]"),I=C?.parentElement;if(!C||!I)return null;let O=h.getBoundingClientRect(),ne=I.getBoundingClientRect();if(ne.width<2||ne.height<2)return null;Qe=C,se();let x=ko(h.parentElement,y.resolveColor),et=getComputedStyle(h),De=h.classList.contains("g"),Ue=y.resolveColor(De?et.getPropertyValue("--g-tint").trim():et.backgroundColor);if(De)for(let He of[0,1,2])x[He]=Ze(x[He],Ue[He],Ue[3]);K=[x[0],x[1],x[2]],ye=[Ze(x[0],Ue[0],Ue[3]),Ze(x[1],Ue[1],Ue[3]),Ze(x[2],Ue[2],Ue[3])];let Ge=getComputedStyle(I);p||(ie=Ge.color);let qe=$r(C,ne.width,ne.height);(Ge.overflowX!=="visible"||Ge.overflowY!=="visible")&&(qe=Math.max(qe,$r(I,ne.width,ne.height)));let xe=ne.width,st=ne.height;return{x:ne.left-O.left+xe/2,y:ne.top-O.top+st/2,w:xe,h:st,r:qe>=Math.min(xe,st)/2-.5?null:qe}},xt=C=>{let I=ie,O=m,ne=ke();if(!(ne&&O&&Math.abs(ne.x-O.x)<.5&&Math.abs(ne.y-O.y)<.5&&Math.abs(ne.w-O.w)<.5&&Math.abs(ne.h-O.h)<.5&&ne.r===O.r)){if(_&&(_=b=!1,clearTimeout(j),P?.cancel(),P=null),!C||H||!ne||!O||!re.visible||S.matches){m=ne,p&&!E&&V(),re.visible||g.clearRect(0,0,f.width,f.height);return}ie=I,ee(),m=ne,y.wake()}};d.current=xt,xt(!1);let yt=0,Gt=0,Ie=!1,Ye=C=>C.clientX-h.getBoundingClientRect().left,Et=C=>C.clientY-h.getBoundingClientRect().top,B=()=>{if(T=0,!E||p||!m||!re.visible)return;let C=mt();if(!C.length)return;let I=J??yt,O=Q??Gt,ne=Y(I,O,C);if(!ne)return;$e(W(I,O,C,ne,m.r)),Se.x=Se.v=0,ge.x=1,ge.v=0,_=p=!0,J=I,Q=O;let x=h.querySelector("[data-glass-highlight]");P=x?.animate([{opacity:getComputedStyle(x).opacity},{opacity:0}],{duration:140,easing:"ease-out",fill:"both"})??null,y.wake()},Jt=()=>{j=0,!(!_||E)&&(b=!0,P?.reverse(),y.wake())},Wt=null,Zt=C=>{if(C.pointerId!==F)return;let I=Ye(C),O=Et(C);if(!Ie&&Math.abs(v?O-Gt:I-yt)<4)return;Ie=!0,v?Q=O:J=I,T&&(clearTimeout(T),B());let ne=Y(J??Le.x,Q??le.x)?.el??null;Wt&&ne!==Wt&&Br("selection"),Wt=ne,y.wake()},ot=C=>{if(C.pointerId===F){if(F=-1,removeEventListener("pointermove",Zt),removeEventListener("pointerup",ot),removeEventListener("pointercancel",ot),clearTimeout(T),T=0,E=!1,Ie&&(J!==null||Q!==null)&&C.type==="pointerup"){let I=Y(J??Le.x,Q??le.x);I&&!I.el.querySelector("[data-glass-highlight]")?(I.el.dispatchEvent(new MouseEvent("mousedown",{bubbles:!0,cancelable:!0,button:0})),I.el.click()):_=!1}_&&(C.type==="pointercancel"?Jt():j=window.setTimeout(Jt,Ga)),J=Q=null,y.wake()}},un=C=>{if(H=!1,C.button!==0||F!==-1||S.matches||!m||!re.visible)return;let I=C.target instanceof Element?C.target.closest('[role="radio"], [role="tab"], [aria-pressed], [data-glass-option]'):null;if(!I)return;clearTimeout(T),clearTimeout(j),b&&V(),k(),p||(m=ke()??m),E=!0,F=C.pointerId,Ie=!1,Wt=null,yt=Ye(C),Gt=Et(C),!p&&!I.querySelector("[data-glass-highlight]")&&!I.matches(':disabled, [aria-disabled="true"], [data-disabled]')?T=window.setTimeout(B,Da):ee(),addEventListener("pointermove",Zt),addEventListener("pointerup",ot),addEventListener("pointercancel",ot),y.wake()},Nt=()=>{H=!0},Xt=C=>{F!==-1&&C.preventDefault()};h.addEventListener("pointerdown",un),h.addEventListener("keydown",Nt,{capture:!0}),h.addEventListener("dragstart",Xt);let Qt=h.style.touchAction;k();let he=new MutationObserver(()=>k());he.observe(h,{attributes:!0,attributeFilter:["aria-orientation","data-orientation"]});let vt=new IntersectionObserver(([C])=>{re.visible=C.isIntersecting,!re.visible&&!E&&(p&&V(),g.clearRect(0,0,f.width,f.height))});vt.observe(h);let kn=new ResizeObserver(()=>{k(),p||xt(!1)});return kn.observe(h),y.add(re),()=>{y.remove(re),g.clearRect(0,0,f.width,f.height),vt.disconnect(),kn.disconnect(),he.disconnect(),h.removeEventListener("pointerdown",un),h.removeEventListener("keydown",Nt,{capture:!0}),h.removeEventListener("dragstart",Xt),removeEventListener("pointermove",Zt),removeEventListener("pointerup",ot),removeEventListener("pointercancel",ot),clearTimeout(T),clearTimeout(j),P?.cancel(),h.style.touchAction=Qt,d.current=null,delete h.dataset.glassMoving,delete h.dataset.glassTraveling}},[n,a]),uo(()=>{d.current?.(!0)},[o]),co("f",{children:co("canvas",{ref:t,"aria-hidden":!0,style:{position:"absolute",zIndex:30,maxWidth:"none",pointerEvents:"none",width:0,height:0}})})}var Ko=.7;function Jo(){let o=lo(null);return uo(()=>{let a=o.current,n=a?.parentElement,t=n?.querySelector("input"),d=n?.querySelector("[data-track]"),f=n?.querySelector("[data-knob]"),h=a?.getContext("2d"),g=So();if(!a||!n||!t||!d||!f||!h||!g)return;let y=!1,S=!1,m={x:0,v:0},p={x:0,v:0},v=[1,1,1],E=()=>{let[b,T]=[Number(t.min),Number(t.max)],j=Number(n.dataset.inset??0)*jn(n);return j+(T>b?de((Number(t.value)-b)/(T-b)):0)*(n.getBoundingClientRect().width-2*j)},F=()=>{y=S=!1,p.x=p.v=0,a.style.opacity="",delete n.dataset.lens,H.dirty=!0},H={canvas:a,ctx:h,dirty:!1,visible:!0,step:(b,T)=>{if(!y)return!1;if(T)return F(),!1;let j=wt(m,E(),Rn.drag,b),P=wt(p,S?1:0,Rn.press,b);if(!S){if(p.x<.05)return F(),!1;p.x<Ko&&delete n.dataset.lens}return a.style.opacity=String(S?1:de(p.x/Ko)),j||P},lens:()=>{if(!y)return null;let b=jn(n);a.style.zoom=String(1/b);let T=n.getBoundingClientRect(),j=de(p.x,-.1,1.15),P=de(j),oe=34*b,K=Ze(f.offsetWidth/2,f.offsetWidth/2+11,j)*b,ie=Ze(f.offsetHeight/2,f.offsetHeight/2+7,j)*b,ye=ko(n,g.resolveColor);return{left:-oe,top:-oe,width:T.width+2*oe,height:T.height+2*oe,unit:ie*2/108,cx:oe+m.x,cy:oe+T.height/2,hx:K,hy:ie,radius:999,bodyX:0,bevel:Ze(34,56,P),shadow:.12,shadowSoftness:30,shadowOffset:14,strength:P,color:v,surface:[ye[0],ye[1],ye[2]],edgeClear:0,refraction:{paint:(be,me)=>{for(let we of[be,me]){let Le=(le,ue)=>{let Ae=le.getBoundingClientRect();we.beginPath(),we.roundRect(oe+Ae.left-T.left,oe+Ae.top-T.top,Ae.width,Ae.height,Math.min(ue*b,Ae.width/2,Ae.height/2)),we.fillStyle=getComputedStyle(le).backgroundColor,we.fill()};Le(d,3);for(let le of n.querySelectorAll("i, u"))Le(le,3)}},refract:34*P,magnify:.18*P,dispersion:.12*P,blurCenter:Ze(4,.35,P),blurEdge:Ze(4,2.2,P),frost:1-P},cursorLight:!0,screenX:T.left+m.x,screenY:T.top+T.height/2}},drawn:()=>{y&&(S||p.x>=Ko)&&(n.dataset.lens="")},lost:F},J=()=>{S=!0,y||(m.x=E(),m.v=0),y=!0,g.wake()},Q=()=>S&&g.wake(),_=()=>{S&&(S=!1,g.wake())};return n.addEventListener("pointerdown",J),t.addEventListener("input",Q),addEventListener("pointerup",_),addEventListener("pointercancel",_),g.add(H),()=>{n.removeEventListener("pointerdown",J),t.removeEventListener("input",Q),removeEventListener("pointerup",_),removeEventListener("pointercancel",_),g.remove(H),delete n.dataset.lens}},[]),co("canvas",{ref:o,"aria-hidden":"true",style:{position:"absolute",zIndex:3,maxWidth:"none",pointerEvents:"none",width:0,height:0}})}window.MzApp={mountAbove:Mr,prepareGlassEngine:Lr,lens:o=>Ho(jr,o),scrub:o=>Ho(Jo,o)({})};})();
