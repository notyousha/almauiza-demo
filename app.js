(()=>{var ae=Math.PI*2,Wr=13200,An=17e3,Pn=12500,Hr=500,ye=[1,.81,.47],ot=[.97,.91,.79],Qo=[.5,.5,.62],fn=[.97,.95,.9],Nt=[.86,.9,.96],Lt=[1,.83,.52],so=[.24,.88,.5],Vt=[.55,.97,.63],er=[.74,.92,.8],en=[.95,.98,1],qt=[.93,.8,.68],tr=[.92,.6,.45],Bo=[.45,.66,1],io=[.8,.88,1],de={dust:0,solid:1,floor:2,umbrella:3,bar:4,tower:5,lamp:6,road:7,leaf:8},$t=11;function Co(n){let r=n;return()=>{let t=r=r+1831565813>>>0;return t=Math.imul(t^t>>>15,1|t),t^=t+Math.imul(t^t>>>7,61|t),((t^t>>>14)>>>0)/4294967296}}var Lo=[1,.994,.978,.945,.89,.805,.69,.555,.41,.255,.1],Fn=(n,r)=>[n*3.7*(1-r),.3+1.2*r,.36+.84*(1-r)**1.3],mn=(n,r,t)=>[n*(.03+1.5*r),1.58+.66*r+.2*Math.sin(r*2.9),t*(.74+.36*r)];function tn(n,r){let t=Math.hypot(n*.92,r*1.08),a=Math.atan2(r,n),e=2.9*Math.max(0,1-t/3.9)**1.35+.5*Math.exp(-((t/.62)**2)),f=.16*Math.sin(a*7+t*1.7)+.09*Math.sin(a*13-t*3.1)+.05*Math.sin(n*9.1+r*7.3)+.035*Math.sin(n*17-r*13);return Math.max(0,e+f*Math.min(1,e))}var Xr=[-.34,.62];function nr(n){let r=(n-1)*2.39996,t=2.75*Math.sqrt((n-.4)/114);return[t*Math.cos(r)*1.12,2.45+t*Math.sin(r)*.86,-.12*t*t]}function or(n,r=1,t=new Set,a=!1){let e=Co({mk:8287,md:9264,st:7310,hi:6105,sk:1140}[n]),f=[],i=(M,c,h,d,m,x=de.solid,k=0,O=0,X=0)=>void f.push([M,c,h,d[0],d[1],d[2],m,x,k,O,X]),w=(M,c)=>{let h=f.length+Math.round(M*r),d=0;for(;f.length<h&&d++<M*6;)c();f.length=Math.min(f.length,h)},S=M=>{let c=e()*M.reduce((h,d)=>h+d[0],0);for(let[h,d]of M){if(c<h)return d();c-=h}return M[0][1]()},u=(M,c)=>M+(c-M)*e(),p=(M,c,h)=>(.42+.58*Math.max(0,.42*M+.58*c+.7*h))*(h<-.25?.3:1),b=(M,c,h,d)=>{let m,x;do m=u(-d,d),x=u(-d,d);while(m*m+x*x>d*d||m*m+(x-.42*d)**2<d*d*.7);i(M+m,c+x,h,ye,1)},R=(M,c,h,d)=>{let m=(d-h)*1.25,x=e()*(2*(h-c)+2*m);if(x<h-c)return[-M/2,c+x];if(x<h-c+m){let k=(x-h+c)/m;return[-(M/2)*(1-k*k*.9-k*.1),h+(d-h)*(1-(1-k)**1.6)]}if(x<h-c+2*m){let k=(x-h+c-m)/m;return[M/2*(1-(1-k)**2*.9-(1-k)*.1),h+(d-h)*(1-k**1.6)]}return[M/2,c+(x-(h-c)-2*m)]},B=24,G=Math.round(Wr*r/B);if(n==="mk"){for(let T=0;T<B;T++){let C=2.72+.285*T,N=T/(B-1),I=T<11?.16*(1-T/15):.03;for(let U=0;U<G;U++){let q=(U+.6*e())/G*ae,y=C+(e()-.5)*.06;i(Math.cos(q)*y,.02+.03*e(),Math.sin(q)*y,[1,.94-.08*N,.82-.15*N],.56-.26*N,de.floor,I)}}let M=1,c=.87,h=2.25,d=.6,m=(T,C,N=0)=>T===0?[C*M,c+N]:T===1?[-C*M,-c-N]:T===2?[M+N,-C*c]:[-M-N,C*c],x=(T,C,N,I,U,q=.008)=>{let[y,L]=m(T,C,q);i(y,N,L,I,U,de.solid,0,d)},k=(T,C)=>Math.sin(T*61+Math.sin(C*90)*1.6)*Math.sin(C*150+Math.sin(T*37)*2)+Math.sin(T*23+C*61)*.7,O=(T,C,N,I,U,q,y)=>{let L=e()<(N-C)/(N-C+U-I);x(T,L?u(C,N):e()<.5?C:N,L?e()<.5?I:U:u(I,U),q,y)},X=(T,C,N,I,U,q,y)=>{let L=u(C,N),W=u(I,U);k(L,W)>0&&x(T,L,W,q,y)},V=(T,C,N)=>{let I=e()*ae,U=e()<.6?1:e();x(T,C+Math.sin(I)*.042*U*(1-.35*Math.cos(I)),N+Math.cos(I)*.075*U,ye,.85)},$=-.475,ne=T=>T<.7?.15*(1-(T-.13)/.57):0,pe=()=>{let T=$-.285,C=$+.285,N=.15,I=1.37,U=T+.075,q=C-.075,y=e(),L=(Ae,ke,Re,se)=>{Math.abs(Ae-$)>ne(ke)+.012&&x(0,Ae,ke,Re,se,.014)},W=(Ae,ke,Re,se,Se=.85)=>{let Te=e()<(ke-Ae)/(ke-Ae+se-Re);L(Te?u(Ae,ke):e()<.5?Ae:ke,Te?e()<.5?Re:se:u(Re,se),ye,Se)};if(y<.17)return e()<.55?W(T,C,N,I):W(U,q,N,I-.07,.7);if(y<.25){let Ae=13*e()|0,ke=e()*ae;return L((e()<.5?T:C-.075)+.0375+Math.cos(ke)*.024,N+.05+Ae*.096+Math.sin(ke)*.032,ye,.75)}if(y<.32)return L(u(U,q),[1.26,1.19,1.02,.95,.74,.69,.52,.43,.34,.25][10*e()|0],ye,.7);if(y<.43){let Ae=4*e()|0,[ke,Re]=R(.085,0,.07,.13),se=e()<.55?1:e();return L($-.153+Ae*.102+ke*se,1.04+Re*se,Nt,.9)}if(y<.57){let Ae=u(-.185,.185),ke=u(.775,.925);if(e()<.4){let Re=e()*ae,se=.11*Math.sign(Math.cos(Re));return L($+se+Math.cos(Re)*.085,.85+Math.sin(Re)*.078,Nt,.8)}k(Ae*1.3,ke)>.1&&L($+Ae*.93,ke,Nt,.95);return}if(y<.69){let Ae=e()*ae,ke=[1,.68,.3][3*e()|0];return L($+(e()<.5?-.132:.132)+Math.cos(Ae)*.066*ke,.605+Math.sin(Ae)*.07*ke,ke<.7?Nt:ye,.9)}if(y<.77){let Ae=u(N,.7),ke=e()<.5?-1:1;return x(0,$+ke*(ne(Ae)+.006),Ae,ye,.95,.014)}let[Q,Z]=[[1.27,1.33],[1.2,1.25],[.955,1.01],[.7,.735],[.44,.51],[.35,.42],[.26,.33],[.165,.24]][8*e()|0],we=u(U,q),le=u(Q,Z);k(we,le)>-.1&&L(we,le,Q<.2?Nt:ye,.7)};w(An,()=>S([[.12,()=>{let T=4*e()|0,C=u(-1,1),N=Math.floor(e()*22),I=(N+.5+.32*(Math.abs((C*16%1+1)%1-.5)*2))*(h/22.6);x(T,C,I,Qo,.2,0)}],[.13,()=>{let T=12*e()|0,C=e();if(T<4)i(T&1?M:-M,C*h,T&2?c:-c,ot,.5,de.solid,0,.8);else if(T<6)i(u(-M,M),h,T===4?c:-c,ot,.5,de.solid,0,.8);else if(T<8)i(T===6?M:-M,h,u(-c,c),ot,.5,de.solid,0,.8);else{let N=T-8,[I,U]=m(N,u(-1.02,1.02),e()<.5?.09:.03);i(I,U?.03+.06*+(e()<.5):0,U,fn,.45,de.solid,0,.8)}}],[.24,()=>{let T=4*e()|0,C=u(-1,1),N=e();if(N<.3)return x(T,C,[1.42,1.44,1.6,1.62][4*e()|0],ye,.85);if(N<.36){let I=e()*ae;return x(T,-1+.5*(5*e()|0)+Math.cos(I)*.022,1.52+Math.sin(I)*.07,ye,.9)}X(T,-1,1,1.452,1.588,ye,.8)}],[.25,pe],[.1,()=>{let T=4*e()|0,C=e();if(T===0){if(C<.22)return V(0,[-.86,-.1,.875][3*e()|0],1.27);if(C<.45)return O(0,0,.8,1.19,1.345,ye,.8);if(C<.86)return X(0,.015,.785,1.205,1.33,ye,.75)}else{if(C<.22)return V(T,[-.33,.33][2*e()|0],1.27);let I=[-.62,0,.62][3*e()|0];if(C<.45)return O(T,I-.2,I+.2,1.19,1.345,ye,.7);if(C<.86)return X(T,I-.19,I+.19,1.205,1.33,ye,.65)}let N=e()<.5?-1:.93;e()<.5?O(T,N,N+.07,1.18,1.34,ye,.85):X(T,N,N+.07,1.18,1.34,ye,.8)}],[.02,()=>{let T=5*e()|0,C=u(-Math.PI/2,Math.PI/2),N=e()<.7?1:e(),I=e()<.7?0:3;x(I,(I?-1:1)*(-1+Math.cos(C)*.04*N),1.02-T*.195+Math.sin(C)*.062*N,ye,.85)}],[.05,()=>{let T=u(.13,.69),C=ne(T);if(e()<.3)return x(0,$+(e()<.4?0:(e()<.5?-1:1)*C*.55),T,ye,1,.01);if(e()<.25)return x(0,$+u(-1,1)*.19,e()<.5?.1:.13,ye,.9,.02);x(0,$+u(-1,1)*C,T,ye,.55+.35*+(Math.sin(T*70)>0),.01)}],[.012,()=>{let T=e()*ae,C=.05+.022*e(),N=Math.cos(T)*C;i(-M-.012+Math.max(0,N),.27+Math.sin(T)*C*1.15,c+.012+Math.min(0,N),Nt,1,de.solid,0,d)}],[.05,()=>{let T=u(-1.45,1.45),C=e(),N=C<.45?1:C<.8?.9:1;i(M+.3+1.16*N*Math.cos(T),C<.8?.25:.25*e(),.9*N*Math.sin(T),fn,C<.8?.6:.3,de.solid,0,.8)}],[.01,()=>{let T=e();i(M+.24*T,h-.07-.04*T+(e()<.5?.04:0),u(-.035,.035),ye,1,de.solid,0,d)}],[.05,()=>{let C=c+1.02,N=e(),I=.92,U,q,y=e()*ae,L=ye,W=.85,Q=Z=>{let we=Math.floor(y/(ae/8))*(ae/8)+ae/16;return Z*Math.cos(ae/16)/Math.cos(y-we)};if(N<.2)y=Math.floor(e()*8)/8*ae,U=.05+.3*e(),q=.17;else if(N<.42){if(U=u(.09,.32),q=Q(.168),k(y*.3,U)<.1)return;W=.6}else if(N<.56)U=[.05,.35,.36][3*e()|0],q=Q(.178);else if(N<.72){let Z=e();U=.36+.09*Z,y=e()<.5?y:Math.floor(y/(ae/8))/8*ae,q=Q(.178-.105*Z),L=ot,W=.7}else if(N<.82)U=.45+.07*e(),q=.062;else if(N<.94){let Z=e();U=.52+.075*Z,q=.062*Math.sqrt(1-Z*Z)}else if(N<.97)U=.595+.07*e(),q=.004;else{q=.022;let Z=u(.5,5.8)+Math.PI/2;return i(.92+Math.cos(Z)*q,(.69+Math.sin(Z)*q)*I,C,ye,1,de.solid,0,d)}i(.92+Math.cos(y)*q,U*I,C+Math.sin(y)*q,L,W*(Math.sin(y)<-.2?.3:1),de.solid,0,d)}],[.02,()=>i(u(-M,M),h,u(-c,c),Qo,.14,de.solid,0,d)]])),w(Pn,()=>S([[.6,()=>{let N=64*e()|0,I=Math.min(2,3.4*e()*e()|0),U=I*1.32;if(e()<.1){let W=(N+.5)/64*ae;return i(Math.cos(W)*10.6,U+.72,Math.sin(W)*10.6,Lt,.9-I*.2,de.lamp,0,N%16)}if(e()<.16){let W=e()*ae;return i(Math.cos(W)*10.6,U+1.22,Math.sin(W)*10.6,fn,.24)}let[q,y]=R(.8,0,.62,1.04),L=(N+.5+q/1.02)/64*ae;i(Math.cos(L)*10.6,U+y,Math.sin(L)*10.6,I?fn:ye,.26-I*.06)}],[.33,()=>{let T=6*e()|0,C=[-.42,-.62,-1.24,-1.5,-2.1,-2.62][T],N=14,I=Math.cos(C)*N,U=Math.sin(C)*N,q=e()*ae,y=e();if(y<.6){let L=e();i(I+Math.cos(q)*.22,7.2*L,U+Math.sin(q)*.22,fn,.2,de.tower,0,L*.8)}else if(y<.86){let L=[4.1,5.6,7.2][3*e()|0];i(I+Math.cos(q)*.36,L+.1*e(),U+Math.sin(q)*.36,ye,.5,de.tower,0,L/9)}else if(y<.96){let L=e();i(I+Math.cos(q)*.18*(1-L),7.2+1.1*L,U+Math.sin(q)*.18*(1-L),ye,.6)}else b(I,8.5,U,.12)}],[.07,()=>{let T=e()*ae,C=Math.sqrt(u(100,210));i(Math.cos(T)*C,.02,Math.sin(T)*C,fn,.1)}]]))}if(n==="md"){for(let y=0;y<B;y++){let L=-1.5+.29*y,W=y/(B-1);for(let Q=0;Q<G;Q++)i(((Q+.5)/G-.5)*15+(e()-.5)*.02,.02+.03*e(),L+(e()-.5)*.045,[.86,1,.92],.5-.18*W,de.floor)}let M=-3.7,c=.62,h=1.14,d=.93,m=d+.52,x=m+.42,k=x+.28,O=k+.22,X=Lo,V=y=>{let L=Math.min(.9999,y)*(X.length-1),W=L|0;return X[W]+(X[W+1]-X[W])*(L-W)},$=1.145*h,ne=(y,L,W,Q,Z,we,le=c)=>i(y*Math.cos(W),L,M+y*Math.sin(W),Z,we*p(Math.cos(W),Q,Math.sin(W)),de.solid,0,le),pe=ae/16,T=(y,L)=>y*Math.cos(pe/2)/Math.cos(L-Math.floor(L/pe)*pe-pe/2),C=(y,L)=>{let W=Math.PI*y/2,Q=e()*(2*L+W);if(Q<L)return[-y/2,Q];if(Q<L+W){let Z=Math.PI-(Q-L)/W*Math.PI;return[y/2*Math.cos(Z),L+y/2*Math.sin(Z)]}return[y/2,Q-L-W]},N=()=>pe/2+Math.floor(16*e())*pe;w(An,()=>S([[.17,()=>{let y;do y=e();while(e()>V(y));ne(h*V(y),O+$*y,e()*ae,.2+.7*y,so,.4)}],[.24,()=>{let y=e()**1.15*.985,L=y>.8?24:48;ne(h*V(y)+.006,O+$*y,Math.floor(L*e())/L*ae,.2+.7*y,Vt,.72)}],[.075,()=>{let y=Math.floor(56*e())/56*ae,L=e()*Math.PI,W=.5*(ae/56);e()<.7?ne(h*1.045,k+.09+.075*Math.sin(L),y+W*Math.cos(L),0,Vt,.85):ne(h*1.045,k+.09*e(),y+W,0,Vt,.55)}],[.085,()=>{let[y,L]=C(.085,.1);ne(h*1.07+.006,x+.07+L,N()+((e()<.5?-.078:.078)+y)/h,0,Vt,.95)}],[.085,()=>{let[y,L]=C(.17,.13),W=N()+y/1.33;ne(T(1.345,W),m+.09+L,W,0,Vt,1)}],[.03,()=>{let y=N(),L=y+u(-1,1)*.065/1.33;i(T(1.34,L)*Math.cos(L),m+.1+.17*e(),M+T(1.34,L)*Math.sin(L),Lt,.75*p(Math.cos(L),0,Math.sin(L)),de.lamp,0,(y/pe|0)%16)}],[.035,()=>{let y=e()<.45?Math.floor(16*e())*pe:e()*ae;ne(T(1.335,y),u(m,x),y,0,so,.5)}],[.05,()=>ne(h*1.05,u(x,O),e()*ae,0,so,.38)],[.085,()=>{let y=e()*ae,[L,W]=[[h*1.01,O+.012],[h*1.055,k+.2],[h*1.08,k],[1.345,x]][4*e()|0];ne(L===1.345?T(L,y):L,W,y,.4,Vt,.9)}],[.035,()=>{let y=e()*ae;ne(T(1.52-.05*e(),y),m-.015-(e()<.4?.035:0),y,.3,Vt,.85)}],[.1,()=>{let y=e()<.3?Math.floor(16*e())*pe:e()*ae;ne(T(1.47,y),e()<.35?m-.075:u(d,m-.07),y,.3,en,.85)}],[.09,()=>{let y=10*e()|0,L=(y+.5)*(ae/10),W=e(),Q=e()<.6,Z=Math.floor(e()*5)/5*ae,we=.23*(W<.45?1:1-(W-.45)/.55),le=Q?Z:e()*ae;i(1.53*Math.cos(L)+we*Math.cos(le),d+.42*W,M+1.53*Math.sin(L)+we*Math.sin(le),en,(Q?1:.6)*p(Math.cos(L),.3,Math.sin(L)),de.solid,0,c)}],[.012,()=>{let y=e()*ae,L=e()<.6?1:e(),W=L===1?y:Math.floor(y/ae*12)/12*ae;i(.115*L*Math.cos(W),d+.2+.115*L*Math.sin(W),M+1.5,Vt,1,de.solid,0,c)}],[.045,()=>{let y=e(),L=O+$,W=e()*ae;if(y<.35){let Z=e();return i(.115*Math.cos(Z*1.45)*Math.cos(Math.floor(W/ae*12)/12*ae),L-.045+.13*Math.sin(Z*1.45),M+.115*Math.cos(Z*1.45)*Math.sin(Math.floor(W/ae*12)/12*ae),ye,.95,de.solid,0,c)}if(y<.75){let Z=4*e()|0,we=[.045,.036,.03,.024][Z],le=Math.acos(u(-1,1));return i(Math.sin(le)*Math.cos(W)*we,L+[.13,.225,.31,.385][Z]+Math.cos(le)*we,M+Math.sin(le)*Math.sin(W)*we,ye,.95,de.solid,0,c)}if(y<.83)return i(0,L+.08+.38*e(),M,ye,.8,de.solid,0,c);let Q=u(.55,5.73)+Math.PI/2;i(Math.cos(Q)*.07,L+.52+Math.sin(Q)*.07,M,ye,1,de.solid,0,c)}]]));let I=[],U=M+1.8;for(let y of[.92,2.5])I.push([y,.1],[-y,.1],[y,.1],[-y,.1]);for(let y of[3.1,4.75,6.4,8.05])I.push([y,-1.05],[-y,-1.05]);let q=(y,L,W,Q)=>{let Z=e(),we=e()*ae,le=(se,Se,Te,gt,Fe=we)=>i(y+Q*se*Math.cos(Fe),L+Q*Se,W+Q*se*Math.sin(Fe),Te,gt*p(Math.cos(Fe),0,Math.sin(Fe)),de.tower,0,Se/5.2),Ae=(se,Se,Te,gt)=>{let Fe=4*e()|0,St=e()<.35?e()<.5?-se:se:u(-se,se);i(y+Q*(Fe<2?St:Fe===2?se:-se),L+Q*Se,W+Q*(Fe<2?Fe?-se:se:St),Te,gt*(Fe===1||Fe===3?.35:1),de.tower,0,Se/5.2)},ke=(se,Se)=>se*Math.cos(ae/16)/Math.cos(Se-Math.floor(Se/(ae/8))*(ae/8)-ae/16);if(Z<.13)return Ae(.41,u(0,1.62),qt,.42);if(Z<.19){let[se,Se]=R(.24,0,.5,.72);return i(y+Q*se,L+Q*(.7+Se),W+Q*.42,ot,.8,de.tower,0,.2)}if(Z<.29){let se=4*e()|0;return Ae(.42+.02*se,1.62+.06*se+.03*Math.abs(Math.sin(e()*40)),ot,.75)}if(Z<.33)return Ae(.48,u(1.86,2.02),qt,.5);if(Z<.36)return le(ke(.29,we),u(2.02,2.1),qt,.6);if(Z<.55){let se=7*e()|0,Se=Math.abs(we/ae*18%1-.5)*2;return le(.285,2.12+se*.082+Se*.06,se%2?tr:ot,.85)}if(Z<.65){let se=3*e()|0;return le(.29+.03*se,2.76+.06*se,ot,.75)}if(Z<.69)return le(.375,u(2.95,3.06),e()<.5?Lt:qt,.7);if(Z<.76)return le(ke(.25,we),u(3,3.55),qt,.5,e()<.4?Math.floor(8*e())/8*ae:we);if(Z<.83){let se=3*e()|0;return le(.25+.028*se,3.55+.05*se,ot,.75)}if(Z<.86)return le(.32,u(3.7,3.79),e()<.5?Lt:qt,.7);if(Z<.91)return le(.2,u(3.74,4.05),e()<.4?Lt:ot,.75,Math.floor(8*e())/8*ae+u(-.12,.12));if(Z<.93)return le(.22,4.07,ot,.8);if(Z<.98){let se=e();return le(.165*(se<.6?1:Math.sqrt(Math.max(0,1-((se-.6)/.4)**2))*.8+.2),4.08+.5*se,qt,.6)}if(e()<.4)return le(.012,4.58+.24*e(),ye,.9);let Re=u(.55,5.73)+Math.PI/2;i(y+Q*Math.cos(Re)*.075,L+Q*(4.9+Math.sin(Re)*.075),W,ye,1,de.tower,0,.98)};w(Pn,()=>S([[.3,()=>{let[y,L]=I[I.length*e()|0],W=e();if(W<.12)return i(y,1.15*e(),L,Nt,.5);let Q=u(-1,1),Z=u(-1,1);if(W<.5){let le=4*e()|0;Q=le<2?Q:le===2?1:-1,Z=le<2?le?1:-1:Z}else W<.72&&(Z=e()<.5?Q:-Q);let we=Math.max(Math.abs(Q),Math.abs(Z));i(y+Q*.7,1.15+.26*we**1.6,L+Z*.7,W<.72?fn:er,W<.5?.85:W<.72?.55:.35,de.umbrella,0,y,L)}],[.07,()=>{let y=Math.floor(u(-52,52)),L=e()*ae;i(y*.17+.05*Math.cos(L)*(Math.sin(L)>0?1-.6*Math.sin(L):1),d+.05+.055*Math.sin(L),U,en,.62*Math.exp(-Math.abs(y)/46),de.solid,0,c)}],[.06,()=>{let y=u(-9,9);i(y,[d-.02,.74,.7][3*e()|0],U,qt,.5*Math.exp(-Math.abs(y)/8),de.solid,0,c)}],[.17,()=>{let y=Math.floor(u(-14,14))+.5,L=y*.62,W=Math.exp(-Math.abs(L)/8);if(e()<.55){let[we,le]=C(e()<.6?.46:.38,.34);return i(L+we,le,U+.01,ot,.7*W,de.solid,0,c)}let Q=u(-.18,.18),Z=u(.24,.52);Math.hypot(Q,Math.max(0,Z-.34))<.18&&(Math.abs((Q+Z)*18%1)<.3||Math.abs((Q-Z)*18%1)<.3)&&i(L+Q,Z,U+.01,Lt,.7*W,de.lamp,0,(y+32)%16|0)}],[.09,()=>{let y=e(),L=e()<.6?Math.floor(32*e())/32*ae:e()*ae,W=e(),Q=-2.85,Z=.74;if(W<.2){let we=e()<.4?d+.2:u(d,d+.2);return i(Q+Z*1.05*Math.cos(L),we,M+Z*1.05*Math.sin(L),en,.6*p(Math.cos(L),0,Math.sin(L)),de.solid,0,c)}if(W<.25)return i(Q,d+.2+.86*h*.72+.18*e(),M,ye,.9,de.solid,0,c);i(Q+Z*V(y)*Math.cos(L),d+.2+.8*y,M+Z*V(y)*Math.sin(L),Nt,.72*p(Math.cos(L),y,Math.sin(L)),de.solid,0,c)}],[.27,()=>q(2.75,d,M-.5,.92)],[.14,()=>{let y=[[-1.75,.9,-8.2,.72],[-5.4,.9,-7.4,.78],[6.6,.9,-7.6,.78],[9.4,.9,-6.5,.85]][4*e()|0];q(y[0],y[1],y[2],y[3])}]]))}if(n==="st"){for(let d=0;d<B;d++){let m=d/(B-1);for(let x=0;x<G;x++){let k=((x+.5*e())/G-.5)*18,O=Math.min(1,Math.max(0,(Math.abs(k)-1.9)/2.2));if(Math.abs(k)>1.72){let C=4.6-13*m+.55*Math.sin(k*.62+d*.5)+(e()-.5)*.04,N=(.5+.5*Math.sin(k*.75+C*.5+Math.sign(k)))**1.5,I=Math.min(1,Math.max(.2,(.6-C)/3));i(k,.02+O*I*(.2+.95*N),C,[1,.72+.14*N,.42+.2*N],(.24+.5*N)*(1-.35*m),de.floor,0);continue}let X=e()<.5?-1:1,V=4*e()|0;if(e()<.16){i(X*(e()<.5?.17:1.66),.02,u(-9,9),en,.4,de.road);continue}let ne=5*e()|0,pe=e()**1.6,T=X>0?-1:1;i(X*(.36+V*.36)+u(-.03,.03),.05+.02*e(),-9+ne*3.6+V*1.27-T*pe*1.15,X>0?[1,.36,.26]:[1,.93,.78],.85*(1-.8*pe),de.road,0,T*(.9+.13*V))}}let M=d=>.13+.15*(1-d),c=[.42,.62,1],h=[1,.88,.66];w(An,()=>S([[.13,()=>{let d=e()<.5?-1:1,m=e(),[x,k,O]=Fn(d,m),X=e()<.68?1:-1;i(x,k+(e()<.6?0:-M(m)),X*O,h,X>0?.5:.25)}],[.055,()=>{let d=e()<.5?-1:1,m=((20*e()|0)+.5)/20,[x,k,O]=Fn(d,m),X=e()*ae,V=.035*e();i(x+Math.cos(X)*V,k+.045+Math.sin(X)*V,(e()<.6?1:-1)*O,c,.55)}],[.07,()=>{let d=e()<.5?-1:1,m=e(),x=e(),[k,O,X]=Fn(d,m);Math.abs((m*34+Math.abs(x-.5)*2)%1-.5)>.2||i(k,O-(.14+.72*x)*M(m),X+.004,Nt,.34)}],[.14,()=>{let d=e()<.5?-1:1,m=e()*.97,x=u(-.94,.94),[k,O,X]=Fn(d,m),V=m>.3&&m<.72&&Math.abs(x)<.42;(V?Math.min(m*46%1,(x+1)*9%1)>.2:Math.sin(m*74)*Math.sin(x*X*30)<.25)||i(k,O+.004,x*X,V?c:ot,V?.7:.24,V?de.lamp:de.solid,0,V?(m-.3)*38|0:0)}],[.07,()=>{let d=e()<.5?-1:1,m=15*e()|0,x=9*e()|0,k=.14+(m+u(.12,.88))/15*.5,O=((x+u(.12,.88))/9-.5)*1.5,[X,V,$]=Fn(d,k),ne=(m*7+x*5)%6;i(X,V-M(k)-.012,O*$,ne<2?so:ne<4?c:ne<5?Lt:er,.8,de.lamp,0,m)}],[.08,()=>{let d=e()<.5?-1:1,m=3.7+.45*e(),x=u(-1.18,1.18);if(e()<.45){let k=9*e()|0;i(d*u(3.72,4.14),u(.1,.2),-1.05+k*.262+u(-.07,.07),Lt,.7)}else e()<.5?i(d*m,e()<.5?.32:.02,e()<.7?1.2:-1.2,en,.5):i(d*(e()<.5?3.7:4.15),e()<.5?.32:.02,x,en,.45)}],[.06,()=>{let d=e()<.5?-1:1,m=e(),x=e()<.55,k=x?e()<.7?1:-1:u(-1,1),[O,X,V]=mn(d,m,k);!x&&Math.sin(m*40)*Math.sin(k*24)<.2||i(O*.92,X-.11,V*.94,x?h:Nt,x?.42:.2)}],[.06,()=>{let d=11*e()|0,m=e()<.3,x=m?(e()<.5?-1:1)*.93:u(-.8,.8),k=m?u(.09,.95):.17+d/10*.68;i(...mn(-1,k,x),m?ye:ot,m?.5:.3,de.leaf)}],[.2,()=>{let d=e()<.5?-1:1,m=11*e()|0,x=u(-.8,.8),k=.17+m/10*.68;Math.sin(x*31+m*9.7)>.93||i(...mn(d,k,x),ot,.44,de.solid,0,.7)}],[.075,()=>{let d=e()<.5?-1:1,m=4*e()|0,x=e();i(...mn(d,m===0?.09:m===1?.93:.09+.84*x,m<2?-.9+1.8*x:m===2?-.9:.9),ye,.75)}],[.06,()=>{let d=e()<.5?-1:1,m=e(),x=((14*e()|0)+.5)/14,k=e()<.45,O=k?x:m,[X,V,$]=e()<.4?mn(d,1,O*2-1):mn(d,O,e()<.6?1:-1);i(X,V+(k?.03*e():0),$,k?en:h,k?.7:.3)}]])),w(Pn,()=>S([[.55,()=>{let m=120*e()|0,x=m/120*ae,k=9.6,O=.9+.7*Math.sin(x*5)*Math.sin(x*3+1);i(Math.cos(x)*k,e()*O*1.7,Math.sin(x)*k,e()<.5?Bo:io,.3,de.bar,0,m)}],[.45,()=>{let d=3*e()|0,m=9*e()|0,x=[-2.02,0,2.02][d],k=-7.6+m*1.8+(d===1?.9:0),O=.62+.13*Math.sin(m*5.1+d*2);if(Math.abs(k)<1.5||k>3.4)return;if(e()<.25)return i(x+u(-.018,.018),e()*O,k,qt,.4);let X=11*e()|0,V=X/11*ae+m,$=e()**.7;i(x+Math.cos(V)*$*.32,O+.13*Math.sin($*2.5)-.2*$*$,k+Math.sin(V)*$*.32,Vt,.34)}]]))}if(n==="hi"||n==="sk")for(let M=0;M<B;M++){let c=1.6+.36*M,h=M/(B-1);for(let d=0;d<G;d++){let m=(d+.5*e())/G*ae,x=c+(e()-.5)*.05;i(Math.cos(m)*x,.02,Math.sin(m)*x,n==="hi"?[1,.86,.64]:[.62,.74,1],.4-.24*h,de.floor)}}if(n==="hi"){let[M,c]=Xr,h=tn(M,c);w(An,()=>S([[.76,()=>{let d=e()*ae,m=4*e()**.62,x=m*Math.cos(d),k=m*Math.sin(d),O=tn(x,k),X=.04;if(O<.03)return;let V=(tn(x-X,k)-tn(x+X,k))/(2*X),$=(tn(x,k-X)-tn(x,k+X))/(2*X),ne=Math.hypot(V,$,1),pe=Math.max(0,(.62*V+.5+.35*$)/ne),T=Math.exp(-(((x-M)/.5)**2+((k-c-.45)/.55)**2))*(k>c?1:0);if(T>e())return i(x,O+.01,k,Lt,.25+.5*T,de.lamp,0,3);i(x,O+.008,k,[.8,.8,.84],.08+.62*pe*pe)}],[.06,()=>{let d=e(),m=e()<.5?-1:1;i(M+m*.15*(1-d)+u(-.012,.012),h+.36*d,c+.05,[1,.86,.62],.7)}],[.04,()=>{let d=e()**1.5,m=.13*(1-d);i(M+u(-m,m),h+.33*d,c+.03+.03*e(),Lt,.4,de.lamp,0,4*e()|0)}],[.06,()=>{let d=e(),m=7,x=d*m,k=x|0,O=x-k,X=1.25*(1-d)+.12,V=M+(k%2?1-2*O:2*O-1)*X,$=c+.1+2.7*(1-d);x*9%1>.45||i(V,tn(V,$)+.03,$,ot,.42)}]])),w(Pn,()=>S([[.6,()=>{let d=e()*ae,m=u(8.2,9.6),x=.5+.35*Math.sin(d*5+1)+.22*Math.sin(d*11);i(Math.cos(d)*m,Math.max(0,x)*e()**.4,Math.sin(d)*m,[.6,.68,.86],.2)}],[.4,()=>{let d=e()*ae,m=1.6+7*e(),x=u(9,14);i(Math.cos(d)*x,m,Math.sin(d)*x,e()<.8?io:ye,.2+.5*e()**4,de.dust)}]]))}n==="sk"&&(w(An,()=>{let M=1+(114*e()|0),[c,h,d]=nr(M),m=t.has(M),x=e()*ae;if(!m)return i(c+Math.cos(x)*.035,h+Math.sin(x)*.035,d,io,.028);let k=e();if(k<.35){let pe=.035*e();return i(c+pe*Math.cos(x),h+pe*Math.sin(x),d,[1,.94,.78],.8,de.lamp,0,M%16)}if(k<.8){let pe=4*e()|0,T=.17*e()**1.7,C=pe*Math.PI/2;return i(c+T*Math.cos(C),h+T*Math.sin(C),d,ye,.75*(1-T/.19),de.lamp,0,M%16)}let O=M+1;for(;O<=114&&!t.has(O);)O++;if(O>114)return i(c+.05*Math.cos(x),h+.05*Math.sin(x),d,ye,.3);let[X,V,$]=nr(O),ne=e();i(c+(X-c)*ne,h+(V-h)*ne,d+($-d)*ne,Bo,.22)}),w(Pn,()=>S([[.3,()=>{let M=e()*ae,c=u(8.2,9.6),h=.42+.3*Math.sin(M*4)+.2*Math.sin(M*9+2);i(Math.cos(M)*c,Math.max(0,h)*e()**.4,Math.sin(M)*c,Bo,.22)}],[.7,()=>{let M=u(-1,1),c=(e()+e()+e()-1.5)*1.5;i(M*11,Math.max(.6*e(),3.4+M*2.6+c),-9+u(-1,1),e()<.85?io:tr,.1+.3*e()**3,de.dust)}]])));let ee=G*B+Math.round(An*r)+Math.round(Pn*r);for(;f.length<ee;)f.push(f[f.length*e()|0].slice());let J=a?432:0;for(let M=0;M<J;M++){let c=M%9,h=(c-4)*1.35,d=3.5+.05*(c-4)**2-.28*(c%2),m=1.5-.09*(c-4)**2,x=e(),k=Math.floor(6*e())/6*ae,O=.13*Math.sin(Math.PI*(.16+.72*x));x>.9?i(h,d+.2+.6*e(),m,ye,.35,de.solid):i(h+O*Math.cos(k),d-.2+.4*x,m+O*Math.sin(k),Lt,.9,de.lamp,0,c*5%16)}for(let M=J;M<Hr;M++)i(u(-15,15),u(.4,9),u(-11,8),ot,0,de.dust);let te=new Float32Array(f.length*$t);return f.forEach((M,c)=>te.set(M,c*$t)),{data:te,count:f.length}}var rr={mk(){let n=[],e=(f,i)=>[0,1,2,0,2,3].forEach(w=>n.push(...f[w],i));return e([[-.985,0,.855],[.985,0,.855],[.985,2.235,.855],[-.985,2.235,.855]],.9),e([[.985,0,-.855],[-.985,0,-.855],[-.985,2.235,-.855],[.985,2.235,-.855]],.2),e([[.985,0,.855],[.985,0,-.855],[.985,2.235,-.855],[.985,2.235,.855]],.45),e([[-.985,0,-.855],[-.985,0,.855],[-.985,2.235,.855],[-.985,2.235,-.855]],.6),e([[-.985,2.235,.855],[.985,2.235,.855],[.985,2.235,-.855],[-.985,2.235,-.855]],.1),n},md(){let n=[],a=(R,B,G,ee,J)=>[R,B,G,R,G,ee].forEach(te=>n.push(...te,J)),e=(R,B,G,ee,J=48)=>{for(let te=0;te<R.length-1;te++)for(let M=0;M<J;M++){let c=M/J*ae,h=(M+1)/J*ae,d=(x,k)=>[B+R[x][0]*Math.cos(k),R[x][1],G+R[x][0]*Math.sin(k)],m=x=>ee*10+Math.max(0,Math.min(1,.42*Math.cos(x)+.6*Math.sin(x)+.3));for(let[x,k]of[[te,c],[te+1,c],[te+1,h],[te,c],[te+1,h],[te,h]])n.push(...d(x,k),m(k))}},f=(R,B,G)=>Lo.map((ee,J)=>[R*ee,B+G*J/(Lo.length-1)]).concat([[0,B+G*1.01]]);e([[1.43,.9],[1.43,1.42]],0,-3.7,1),e([[1.48,1.39],[1.5,1.44],[1.29,1.45],[1.29,1.87],[1.19,1.88],[1.19,2.15],[1.165,2.16],[1.165,2.36],...f(1.12,2.37,1.29)],0,-3.7,0),e([[.75,.9],[.75,1.13],...f(.72,1.13,.79)],-2.85,-3.7,1);let i=-3.7+1.79,w=12,S=.92;a([-w,0,i],[w,0,i],[w,S,i],[-w,S,i],20.6),a([-w,S,i],[w,S,i],[w,S,i-4],[-w,S,i-4],20.2);let u=.37,p=2.75,b=-3.7-.5;return a([p-u,.9,b+u],[p+u,.9,b+u],[p+u,2.75,b+u],[p-u,2.75,b+u],20.9),a([p-u,.9,b-u],[p-u,.9,b+u],[p-u,2.75,b+u],[p-u,2.75,b-u],20.4),e([[.25,2.75],[.25,3.6],[.21,3.65],[.21,4.3],[.15,4.35],[.14,4.95],[.05,5.1]],p,b,2,20),n},sk:()=>[],hi(){let n=[],a=(e,f)=>{let i=e/46*2*4.2-4.2,w=f/46*2*4.2-4.2;return[i,tn(i,w)-.02,w]};for(let e=0;e<46;e++)for(let f=0;f<46;f++){let i=a(e,f),w=a(e+1,f),S=a(e+1,f+1),u=a(e,f+1);if(Math.max(i[1],w[1],S[1],u[1])<0)continue;let p=40+Math.max(0,Math.min(1,.45+((i[1]-w[1])*.62+(i[1]-u[1])*.35)/(2*4.2/46)/2));for(let b of[i,u,S,i,S,w])n.push(...b,p)}return n},st(){let n=[],r=(t,a,e,f,i)=>[t,a,e,t,e,f].forEach(w=>n.push(...w,30+i));for(let t of[-1,1]){for(let f=0;f<10;f++){let i=u=>{let[p,b,R]=Fn(t,u),B=.13+.15*(1-u),G=.012;return[[p,b-G,R-G],[p,b-G,G-R],[p,b-B+G,G-R],[p,b-B+G,R-G]]},w=i(f/10),S=i((f+1)/10);r(w[0],S[0],S[1],w[1],.95),r(w[1],S[1],S[2],w[2],.3),r(w[2],S[2],S[3],w[3],.15),r(w[3],S[3],S[0],w[0],.6);for(let[u,p,b]of[[-.02,1,1],[-.12,.93,.25]]){let R=(B,G)=>{let[ee,J,te]=mn(t,B,G);return[ee*p,J+u,te*p]};r(R(f/10,1),R((f+1)/10,1),R((f+1)/10,-1),R(f/10,-1),b)}}let a=t*3.71,e=t*4.14;r([a,0,1.19],[e,0,1.19],[e,.31,1.19],[a,.31,1.19],.6),r([a,.31,1.19],[e,.31,1.19],[e,.31,-1.19],[a,.31,-1.19],.9),r([e,0,1.19],[e,0,-1.19],[e,.31,-1.19],[e,.31,1.19],.4),r([a,0,1.19],[a,0,-1.19],[a,.31,-1.19],[a,.31,1.19],.35)}return n}};var ar=()=>1,lo=()=>[],sr=()=>({});function uo(n,r,t,a){let{data:e,count:f}=n==="mz"?sr(r):or(n,r,a,t&&(n==="mk"||n==="md"));return{data:e,count:f,solid:new Float32Array(n==="mz"?lo():rr[n]())}}var qn=new Map,Ao=(n,r,t)=>`${n} ${r} ${t}`;function lr(n,r,t,a){if(n==="sk")return uo(n,r,t,a);let e=Ao(n,r,t),f=qn.get(e)??uo(n,r,t);return qn.set(e,f),f}var ir=!1;function co(n,r,t){let a=n.filter(i=>!qn.has(Ao(i,r,t)));if(ir||!a.length||typeof Worker>"u")return;ir=!0;let e=new Worker("app.js"),f=a.length;e.onmessage=i=>{let w=Ao(i.data.place,r,t);qn.has(w)||qn.set(w,i.data.built),dispatchEvent(new Event("mz-built")),--f||e.terminate()},e.onerror=()=>{e.terminate(),dispatchEvent(new Event("mz-built"))},e.postMessage({places:a,density:r,lanterns:t})}var ur=n=>n.replace(/void main/,"uniform highp float uFh;void main"),Vr=`precision highp float;
attribute vec3 aA,aB; attribute vec4 cA,cB,gA,gB; attribute vec2 aR;
uniform mat4 uP,uV; uniform float uT,uM,uI,uPR,uK,uOpen,uLvl; uniform float uH[32],uB[16],uHo,uS,uOn,uCz,uTurn,uDim,uNear,uBk,uWr,uMir,uMk; uniform vec4 uGo; uniform mediump float uDay; varying vec4 vC;
float band(float i){return uB[int(clamp(i,0.,15.))];}
float past(float x){x=clamp(x,0.,30.);int i=int(x);return mix(uH[i],uH[i+1],fract(x));}
float ez(float t){return t<.5?4.*t*t*t:1.-pow(-2.*t+2.,3.)/2.;}
vec3 live(vec3 p, vec4 g){
if(g.y!=0.){float r=uT*g.y,c=cos(r),s=sin(r);p=vec3(c*p.x+s*p.z,p.y,-s*p.x+c*p.z);}
if(abs(g.x-3.)<.5){vec3 o=p-vec3(g.z,1.15,g.w);float r=length(o.xz);p=vec3(g.z,1.15,g.w)+mix(vec3(o.x*.24,.18-r*.75,o.z*.24),o,uOpen);}
if(abs(g.x-4.)<.5){float a=atan(p.z,p.x);p.y*=mix(.62+.38*sin(a*4.-uT*.8),.12+1.25*band(abs(mod(g.z,30.)-15.)),uOn);}
if(abs(g.x-8.)<.5&&uTurn>0.){float t=3.14159*uTurn,r=-p.x;p=mix(vec3(mix(p.x,r,uTurn),p.yz),vec3(-r*cos(t),1.62+r*sin(t)*.92,p.z),sin(t));}
if(abs(g.x-7.)<.5&&g.z!=0.)p.z=mod(p.z+uT*g.z+9.,18.)-9.;
return p;}
void main(){
float d=aR.x,e=ez(clamp((uM-d*.38)/.62,0.,1.));
vec3 p=mix(live(aA,gA),live(aB,gB),e);
float dr=6.2832*fract(d*47.);p+=vec3(cos(dr)*.7,.9,sin(dr)*.7)*4.*e*(1.-e)*(.4+d);
float fl=mix(gA.x>1.5&&gA.x<2.5?1.:0.,gB.x>1.5&&gB.x<2.5?1.:0.,e), du=gA.x<.5&&gB.x<.5?1.:0.;
float wv=(sin(length(p.xz)*2.1-uT*1.9)*.5+.5)*fl; p.y+=wv*uLvl*.16*(1.-uOn);
float ht=past((length(p.xz-vec2(0.,uCz))-1.9)*3.1+uHo)*fl*uOn; p.y+=ht*.3;
if(du>.5)p+=vec3(sin(uT*.13+d*40.),sin(uT*.11+d*20.)*.6,cos(uT*.12+d*30.))*.35;
float q=clamp(length(p.xz)/12.,0.,1.),i=ez(clamp((uI-q*.62-d*.05)/.33,0.,1.)),spark=0.;
// The mark's first moments: the Quran opens on its spine, then the ribbon is laid round it, left to right.
if(uWr<1.&&gA.w>.5&&abs(gA.x-1.)<.1){if(gA.w<1.5){float a=(1.-uBk)*1.5,s=abs(p.x);p.x*=cos(a);p.z+=s*sin(a);i=smoothstep(0.,1.,uI*7.-d*.8);}
else{float t=fract(atan(-p.x,${2.02.toFixed(2)}-p.y)/6.2832);i=step(t,uWr);spark=i*smoothstep(.09,0.,uWr-t);}}
// The recitation in the mark: grains lift off the ribbon, each stretch of it with its own pitch, and the pages breathe.
if(uMk>0.&&uOn>0.&&gA.w>.5&&gA.w<2.5&&abs(gA.x-1.)<.1){vec2 o=p.xy-vec2(0.,${2.02.toFixed(2)});float l=length(o)+.01;
if(gA.w>1.5)p.xy+=o/l*band(abs(atan(o.x,-o.y))*4.9)*(.06+.5*d*d)*uMk*uOn;else p.z+=uS*uOn*uMk*(.05+.3*d*d);}
p=mix(vec3(p.x*.9,p.y-.7,p.z*.9),p,i);
float up=p.y;if(uMir>0.)p.y=-p.y;vec4 v=uV*vec4(p,1.),c=mix(cA,cB,e);c.a+=spark; gl_Position=uP*v;
vec4 gg=e<.5?gA:gB; float sz=gg.x>.5&&gg.x<1.5&&gg.z>0.?gg.z:1.;
gl_PointSize=clamp((.5+aR.y*.8)*sz*(1.+ht*mix(.2,.5,uDay))*uPR*uK/-v.z,1.2,14.*uPR);
float b=c.a*(1.+wv*uLvl*1.1)*i*(du>.5?.6+.4*sin(uT*1.3+d*60.):1.);
if(uMir>0.)b*=fl>.5||du>.5?0.:uMir*max(0.,1.-up/2.4)*(.65+.35*sin(up*26.+p.x*2.+uT*1.7));
float hi=max(c.r,max(c.g,c.b)),lo=min(c.r,min(c.g,c.b)),sat=smoothstep(.16,.4,hi-lo);
if(gg.x>.5&&gg.x<1.5)b*=1.+uS*uOn*mix(.06+.6*sat,.25+1.1*sat,uDay);
if(gg.x>4.5&&gg.x<5.5)b*=1.+uOn*(2.2*smoothstep(.12,-.05,gg.z-uS*1.6+.55*clamp(abs(p.x)/11.,0.,1.))-.25);
if(gg.x>5.5&&gg.x<6.5)b*=mix(1.,.35+1.9*band(gg.z),uOn);
b*=1.+ht*mix(.35,1.4,uDay);
// What stands beside the eye (the near side of the arcade) would hang in the picture as blurred discs.
if(fl<.5)b*=smoothstep(.3,.45,-v.z/uNear);
vec3 lit=mix(c.rgb,pow(c.rgb/max(hi,.01),vec3(2.4))*hi,min(1.,ht*1.2)*(1.-uDay));
// By night plain white is held back and warmed, so lines read as lamplight and only what is coloured shines.
lit*=mix(vec3(.84,.74,.58),vec3(1.),max(sat,uDay));
vec3 ink=mix(vec3(.2,.165,.115),c.rgb*vec3(.66,.56,.42),sat);
if(c.b>c.r+.15)ink=c.rgb*vec3(.32,.42,.62);
vC=vec4(mix(lit,ink,uDay),uDim*mix(b,min(1.,b*(du>.5?.5:1.45)),uDay));
// Leaving the mark: its points stream to the corner and build the small logo there. uGo is that logo's middle, its half height, and how far along.
if(uGo.w>0.){float g=ez(clamp(uGo.w*1.6-aR.x*.6,0.,1.)),as=uP[1][1]/uP[0][0];vec4 s=uP*uV*vec4(aA,1.);vec2 a=s.xy/s.w,t=uGo.xy+vec2(aA.x/as,aA.y-${2.02.toFixed(2)})/${(2.5*.73).toFixed(3)}*uGo.z;
a=mix(a,t,g)+vec2(-(t-a).y,(t-a).x)*(aR.y-.35)*.5*sin(3.1416*g);gl_Position=vec4(a,-1.,1.);gl_PointSize=mix(2.6,1.5,g)*uPR;
vC=vec4(mix(vec3(1.,.86,.55),vec3(.66,.45,.13),uDay),gA.w>.5&&gA.w<2.5&&cA.a+aR.y>.55?.75*smoothstep(0.,.08,uGo.w)*(1.-smoothstep(.92,1.,uGo.w)):0.);}}`,qr=`precision mediump float; varying vec4 vC; uniform float uDay;
void main(){vec2 q=gl_PointCoord-.5;float r=dot(q,q),a=mix(.8*smoothstep(.13,.045,r)+.26*max(0.,exp(-r*11.)-.064),smoothstep(.2,.09,r),uDay)*vC.a;if(a<=0.)discard;
gl_FragColor=vec4(vC.rgb*a,mix(a*max(vC.r,max(vC.g,vC.b)),a,uDay))*smoothstep(.02,.26,gl_FragCoord.y/uFh);}`,$r="precision highp float;attribute vec3 aP;attribute float aS;uniform mat4 uP,uV;uniform float uMir;varying float s,h,m;varying vec3 q;void main(){q=aP;m=floor(aS/10.+.01);s=aS-m*10.;h=aP.y;gl_Position=uP*uV*vec4(aP.x,uMir>0.?-aP.y:aP.y,aP.z,1.);}",Yr=`#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
varying float s,h,m;varying vec3 q;uniform float uA,uDay,uGrow,uTop,uSw,uMir,uT;uniform vec3 uC;void main(){if(uGrow<1.&&fract(sin(dot(floor(q*34.+.37),vec3(12.99,78.23,37.72)))*4375.85)>=uGrow*1.7-.7*clamp(h/uTop,0.,1.))discard;vec3 k=m<.5?uC:m<1.5?mix(vec3(.5,.54,.55),vec3(.99,.98,.94),uDay):mix(vec3(.17,.045,.06),vec3(.86,.76,.64),uDay);if(m>2.5)k=mix(vec3(.13,.15,.21),vec3(.99,.97,.93),uDay);if(m>3.5)k=mix(vec3(.17,.045,.06),vec3(.9,.84,.75),uDay);vec3 c=k*(.55+.45*s)*(m<.5?.8+.12*h:1.);if(m>4.5)c=mix(mix(vec3(.41,.27,.1),vec3(.71,.56,.32),min(1.,s/.47)),mix(vec3(.9,.78,.53),vec3(.99,.91,.73),max(0.,s-.8)/.2),smoothstep(.4,.85,s))+vec3(.6,.55,.42)*exp(-pow(abs(q.x+(q.y-2.)*.42-uSw)*2.,2.));float a=uA;if(uMir>0.)a*=uMir*max(0.,1.-h/2.4)*(.65+.35*sin(h*26.+q.x*2.+uT*1.7));gl_FragColor=vec4(c*a,a)*smoothstep(.02,.26,gl_FragCoord.y/uFh);}`,Yt={mz:{d:10.2,at:[0,1.55,0],sx:.36,sy:-.03,py:.165,pit:7,yaw:0},mk:{d:9.7,at:[.1,1,0],sx:.4,sy:.08,py:.14,pit:15,yaw:-24},md:{d:10.6,at:[.25,2.1,-2.6],sx:.36,sy:-.02,py:.04,pit:9,yaw:5},hi:{d:9.4,at:[0,1.55,0],sx:.38,sy:.06,py:.02,pit:9,yaw:14},sk:{d:9,at:[0,2.3,0],sx:.36,sy:.02,py:0,pit:4,yaw:0},st:{d:9,at:[0,1.1,0],sx:.36,sy:.08,py:.08,pit:22,yaw:20}},cr={mz:[[0,0,0],[0,0,0],1,1],mk:[[.03,.033,.04],[.075,.068,.06],1,1],md:[[.02,.1,.05],[.2,.42,.26],.92,.92],st:[[0,0,0],[0,0,0],1,1],hi:[[0,0,0],[0,0,0],1,1],sk:[[0,0,0],[0,0,0],0,0]},ho=[null,[1,1.35,6.6,.1,1.2,0],[.98,.62,3.6,.35,1.05,-1.5],[.98,.46,.9,.7,.75,-5],[.98,.5,-2.2,.6,1,-9],[.98,.8,-5.2,.2,1.7,-12]],pn=(n,r,t)=>n+(r-n)*t,Po=new Set;typeof addEventListener<"u"&&addEventListener("welcome-done",()=>Po.clear());async function dr(n,r){let t=document.createElement("canvas");t.className="hr-canvas",t.setAttribute("aria-hidden","true");let a=t.getContext("webgl",{alpha:!0,premultipliedAlpha:!0,antialias:!0,depth:!0,powerPreference:"low-power",preserveDrawingBuffer:!0});if(!a)return null;let e=(D,oe)=>{let ue=a.createProgram();for(let[ge,Ce]of[[a.VERTEX_SHADER,D],[a.FRAGMENT_SHADER,oe]]){let Be=a.createShader(ge);a.shaderSource(Be,Ce),a.compileShader(Be),a.attachShader(ue,Be)}return a.linkProgram(ue),ue},f=e(Vr,ur(qr)),i=e($r,ur(Yr)),w=a.getExtension("KHR_parallel_shader_compile");for(let D of[f,i]){if(w)for(;!a.isContextLost()&&!a.getProgramParameter(D,w.COMPLETION_STATUS_KHR);)await new Promise(oe=>setTimeout(oe,40));if(!a.getProgramParameter(D,a.LINK_STATUS))throw new Error(a.getProgramInfoLog(D)??"program")}let S=[i,f].map(D=>a.getUniformLocation(D,"uFh")),u=(D,oe)=>Object.fromEntries(oe.split(" ").map(ue=>[ue,a.getUniformLocation(D,ue)])),p=u(f,"uH uB uHo uS uOn uCz uTurn uDim uNear uP uV uT uM uI uPR uK uDay uOpen uLvl uBk uWr uMir uMk uGo"),b=u(i,"uP uV uA uC uDay uGrow uTop uSw uMir uT"),R=D=>{let oe=a.createBuffer();return a.bindBuffer(a.ARRAY_BUFFER,oe),a.bufferData(a.ARRAY_BUFFER,D,a.STATIC_DRAW),oe},B=Math.min(screen.width,screen.height)<700?.72:1,G={},ee=0,J=D=>{let oe=G[D];if(oe)return oe;let ue=lr(D,B,!!r.lanterns,r.finished?.());ee=ue.count;let{solid:ge}=ue,Ce=0;for(let Be=1;Be<ge.length;Be+=4)Ce=Math.max(Ce,ge[Be]);return G[D]={b:R(ue.data),solid:R(ge),corners:ge.length/4,top:Ce}};J(r.world),r.place==="hero"&&!r.still&&co(["mz","mk","md","st"],B,!!r.lanterns);let te=Co(5),M=R(Float32Array.from({length:ee*2},te));a.enable(a.BLEND),a.enable(a.DEPTH_TEST),a.depthFunc(a.LEQUAL),n.appendChild(t);let c=r.place==="hero"&&Po.has(r.world),h=r.world,d=r.world,m=1,x=!1,k=!1,O=r.still||c?1:0,X=r.still,V=1,$=[0,0,0],ne=()=>document.querySelector(".h-mark"),pe=()=>{let D=ne()?.getBoundingClientRect();if(!D||r.still)return;ne()?.setAttribute("data-coming","");let oe=t.getBoundingClientRect(),ue=D.width>100,ge=ue?D.height*(36/78):D.height;$=[(D.left+(ue?D.width*.368:ge*.685)-oe.left)/oe.width*2-1,1-(D.top+ge/2-oe.top)/oe.height*2,ge/oe.height],V=0},T=r.world==="mz"?5.4:2.8;r.place==="hero"&&Po.add(r.world);let C=r.still?2:0,N=0,I=r.day?1:0,U=0,q=0,y=0,L=0,W=0,Q=0,Z=0,we=1,le=1,Ae=!1,ke=new Float32Array(32),Re=new Float32Array(16),se=0,Se=0,Te=1,gt=1,Fe=16,St=0,rt=0,ct=0,qe=0,_=!0,Ct=Math.tan(20*Math.PI/180),At=116,Ot=()=>Se-(r.foot??0)+8,Xe=()=>r.place==="hero"&&se/Se>1.05&&(innerWidth>=900||innerHeight<520),It=(D,oe)=>{let{d:ue}=Yt[D],ge=oe?ue:Math.max(ue*.92,3.15*(ue/10.4)/(Ct*(se/Se)));return D==="mz"&&r.foot&&!oe?ge*Math.max(1,4.3*Se/(2*Ct*ge)/Math.max(120,Ot()-At)):ge},Pt=D=>{let oe=Yt.mz.pit*Math.PI/180,ue=2.02-Yt.mz.at[1],ge=Se/(2*Ct*(It("mz",D)-ue*Math.sin(oe)));return{up:ue*Math.cos(oe)*ge,one:ge}},Ft=(D,oe)=>r.place==="card"?.02:oe?Yt[D].sy:r.foot?D==="mz"?1-2*((At+Math.max(At+120,Ot()))/2+Pt(oe).up)/Se:Yt[D].py+.76-(Se-r.foot+32)/Se:Yt[D].py,Et=()=>{se=n.clientWidth,Se=n.clientHeight,!(!se||!Se)&&(Te=Math.min(devicePixelRatio||1,3,Math.sqrt(11e5/(se*Se)))*gt,t.width=Math.round(se*Te),t.height=Math.round(Se*Te),P(performance.now(),!0))},bn=D=>{let oe=r.sound?.read(D);oe?.playing&&!Ae&&d==="st"&&m===1&&O===1&&r.place==="hero"&&le===1&&(le=0),Ae=!!oe?.playing;let ue=r.pulse?.(C)??0;L=Math.max(0,L-D*1.6);let ge=oe?.playing?oe.level:null,Ce=Math.max(ge??0,ue,L);U+=((ge!=null||Ce>.01?1:0)-U)*Math.min(1,D*2.5),q+=(Ce-q)*Math.min(1,D*(Ce>q?14:4));for(let Be=0;Be<16;Be++){let Ke=ge!=null&&oe?.bands?oe.bands[Be]:ue;Re[Be]+=(Ke-Re[Be])*Math.min(1,D*(Ke>Re[Be]?16:5))}for(y+=D/.075;y>=1;)y-=1,ke.copyWithin(1,0,31);ke[0]=q},et=(D,oe,ue,ge,Ce)=>{let Be=a.getAttribLocation(D,oe);Be<0||(a.enableVertexAttribArray(Be),a.vertexAttribPointer(Be,ue,a.FLOAT,!1,ge*4,Ce*4))},on=()=>{for(let D=0;D<8;D++)a.disableVertexAttribArray(D)};function P(D,oe=!1){if(!a||!se||!Se)return;let ue=oe||!ct?0:Math.max(0,Math.min(.05,(D-ct)/1e3));if(oe||(ct=D),ue){Fe=Fe*.95+ue*1e3*.05,D-(rt||=D)<6e3&&(Fe=16);let me=Fe>38;if(++St>(me?20:150)&&Fe>21&&gt>(me?.45:.75)){gt*=.85,St=0,Fe=16,Et();return}C+=ue,O=Math.min(1,O+ue/T),V<1&&(V=Math.min(1,V+ue/1.6),V>.7&&ne()?.removeAttribute("data-coming")),!x&&m<1&&(m=Math.min(1,m+ue/(k?.9:2.2))),m===1&&(k=!1);let ze=d==="md"&&O>.8&&m>.7&&r.shade?.()?1:0;N+=(ze-N)*Math.min(1,ue*1.4),bn(ue),Q+=(Z-Q)*Math.min(1,ue*(Z?9:2.2)),we<1&&(we=Math.min(1,we+ue/1.5)),le<1&&(le=d==="st"?Math.min(1,le+ue/17):1)}let ge=se/Se,Ce=Xe(),Be=document.documentElement.dir==="rtl"?-1:1,Ke=m<.5?4*m**3:1-(-2*m+2)**3/2,mt=Yt[h],Ue=Yt[d],at=[0,1,2].map(me=>pn(mt.at[me],Ue.at[me],Ke)),bt=Ct,ht=pn(It(h,Ce),It(d,Ce),Ke)*(1-.62*Q),rn=r.lean?.()??[0,0];d==="mk"&&(at[1]+=.55*Q);let Qn=Ce?pn(mt.sx,Ue.sx,Ke)*Be:0,eo=pn(Ft(h,Ce),Ft(d,Ce),Ke),an=(-pn(mt.yaw,Ue.yaw,Ke)*(Ce?1:.6)+(r.still?0:4*Math.sin(C*.07)+7*rn[0]))*Math.PI/180,xn=(pn(mt.pit,Ue.pit,Ke)+14*W+4*rn[1])*Math.PI/180,Zt=[at[0]+Math.sin(an)*Math.cos(xn)*ht,at[1]+Math.sin(xn)*ht,at[2]+Math.cos(an)*Math.cos(xn)*ht],Dt=1;if(le<1){let me=Math.min(1,le/.92)*(ho.length-1),ze=Math.min(ho.length-2,Math.floor(me)),vt=me-ze,Ne=(xt,Mt)=>{let _t=ho[Math.max(0,Math.min(ho.length-1,xt))];return _t?_t[Mt]:Mt<3?Zt[Mt]:at[Mt-3]},cn=Array.from({length:6},(xt,Mt)=>{let[_t,Tn,kn,o]=[Ne(ze-1,Mt),Ne(ze,Mt),Ne(ze+1,Mt),Ne(ze+2,Mt)];return Tn+.5*vt*(kn-_t+vt*(2*_t-5*Tn+4*kn-o+vt*(3*(Tn-kn)+o-_t)))}),_n=le>.92;if(!_n)for(let xt=0;xt<3;xt++)Zt[xt]=cn[xt],at[xt]=cn[xt+3];Dt=le>.84?Math.min(1,_n?(le-.92)/.08:(.92-le)/.08):1}let wn=1/bt,vn=.1,st=120,Mn=new Float32Array([wn/ge,0,0,0,0,wn,0,0,-Qn,-eo,(st+vn)/(vn-st),-1,0,0,2*st*vn/(vn-st),0]),Ut=Zt.map((me,ze)=>me-at[ze]),yo=Math.hypot(Ut[0],Ut[1],Ut[2]),tt=Ut.map(me=>me/yo),to=Math.hypot(tt[2],tt[0]),wt=[tt[2]/to,0,-tt[0]/to],Jt=[tt[1]*wt[2]-tt[2]*wt[1],tt[2]*wt[0]-tt[0]*wt[2],tt[0]*wt[1]-tt[1]*wt[0]],On=me=>me[0]*Zt[0]+me[1]*Zt[1]+me[2]*Zt[2],no=new Float32Array([wt[0],Jt[0],tt[0],0,wt[1],Jt[1],tt[1],0,wt[2],Jt[2],tt[2],0,-On(wt),-On(Jt),-On(tt),1]),sn=J(h),So=J(d);a.viewport(0,0,t.width,t.height),a.depthMask(!0),a.clearColor(0,0,0,0),a.clear(a.COLOR_BUFFER_BIT|a.DEPTH_BUFFER_BIT),a.useProgram(i),a.uniform1f(S[0],t.height),on(),a.blendFunc(a.ONE,a.ONE_MINUS_SRC_ALPHA),a.uniformMatrix4fv(b.uP,!1,Mn),a.uniformMatrix4fv(b.uV,!1,no),a.uniform1f(b.uDay,I);let In=Dt,ln=me=>me*me*(3-2*me),Rt=(me,ze,vt)=>ln(Math.max(0,Math.min(1,(me-ze)/(vt-ze)))),un=Rt(O,.3,1),yn=h===d?[[d,Rt(m,.5,1)]]:[[h,1-Rt(m,0,.45)],[d,Rt(m,.5,1)]],oo=Rt(O,.06,.36),Sn=Math.max(0,Math.min(1,(O-.24)/.6)),En=ar(Sn),Rn=-4.4+8.8*Rt(O,.82,1),Un=h===d?d==="mz"?1:0:h==="mz"?1-Rt(m,0,.45):d==="mz"?Rt(m,.6,1):0;a.uniform1f(b.uSw,Rn),a.uniform1f(b.uT,C);for(let[me,ze]of yn){let vt=In*cr[me][I?3:2],Ne=J(me);if(vt<.02||!Ne.corners||ze*un<.005)continue;let cn=me==="mz"?ze:ze*un;a.uniform1f(b.uGrow,cn),a.uniform1f(b.uTop,Ne.top),a.depthMask(vt>.45),a.uniform1f(b.uA,vt),a.uniform3fv(b.uC,cr[me][I?1:0]),a.bindBuffer(a.ARRAY_BUFFER,Ne.solid),me==="mz"&&!X&&(a.bufferData(a.ARRAY_BUFFER,lo(Sn,C),a.DYNAMIC_DRAW),X=Sn===1),et(i,"aP",3,4,0),et(i,"aS",1,4,3),a.uniform1f(b.uMir,0),a.drawArrays(a.TRIANGLES,0,Ne.corners),me==="mz"&&(a.uniform1f(b.uMir,I?.3:.42),a.drawArrays(a.TRIANGLES,0,Ne.corners))}a.useProgram(f),a.uniform1f(S[1],t.height),on(),a.depthMask(!1);for(let[me,ze]of[[sn,"A"],[So,"B"]])a.bindBuffer(a.ARRAY_BUFFER,me.b),et(f,`a${ze}`,3,$t,0),et(f,`c${ze}`,4,$t,3),et(f,`g${ze}`,4,$t,7);a.bindBuffer(a.ARRAY_BUFFER,M),et(f,"aR",2,2,0),a.uniformMatrix4fv(p.uP,!1,Mn),a.uniformMatrix4fv(p.uV,!1,no),a.uniform1f(p.uT,C),a.uniform1f(p.uM,m),a.uniform1f(p.uI,O),a.uniform1f(p.uPR,Te),a.uniform1f(p.uK,Se/(2*bt)*.07*(B<1?1.12:1)),a.uniform1f(p.uDay,I),a.uniform1f(p.uOpen,N*(1-.24*U*(1-Math.min(1,q*1.4)))),a.uniform1f(p.uTurn,we<1?we<.5?2*we*we:1-(-2*we+2)**2/2:0),a.uniform1f(p.uDim,Dt),a.uniform1f(p.uNear,le<1?.01:ht),a.uniform1f(p.uLvl,.35),a.uniform1f(p.uBk,oo),a.uniform1f(p.uWr,En),a.uniform1f(p.uMir,0),a.uniform4f(p.uGo,0,0,0,0),a.uniform1fv(p.uH,ke),a.uniform1fv(p.uB,Re),a.uniform1f(p.uHo,1-y),a.uniform1f(p.uS,q),a.uniform1f(p.uMk,Un),a.uniform1f(p.uOn,U),a.uniform1f(p.uCz,pn(h==="md"?-3.7:0,d==="md"?-3.7:0,Ke)),a.blendFunc(I?a.ONE:a.ONE_MINUS_DST_COLOR,I?a.ONE_MINUS_SRC_ALPHA:a.ONE),a.drawArrays(a.POINTS,0,ee),Un>.01&&(a.uniform1f(p.uMir,.4*Un),a.drawArrays(a.POINTS,0,ee)),V<1&&(a.uniform1f(p.uMir,0),a.uniform4f(p.uGo,$[0],$[1],$[2],Math.max(.001,V)),a.bindBuffer(a.ARRAY_BUFFER,J("mz").b),et(f,"aA",3,$t,0),et(f,"cA",4,$t,3),et(f,"gA",4,$t,7),a.drawArrays(a.POINTS,0,ee))}let K=D=>{qe=requestAnimationFrame(K),document.documentElement.dataset.nav?ct=0:P(D)},j=()=>{if(a.isContextLost())return void(t.isConnected&&Pe(new Event("webglcontextlost")));let D=_&&!document.hidden&&!r.still;D&&!qe?(ct=0,qe=requestAnimationFrame(K)):!D&&qe&&(cancelAnimationFrame(qe),qe=0,r.sound?.rest())},fe=()=>{let D=n.getBoundingClientRect();W=Math.max(0,Math.min(1,-D.top/Math.max(1,D.height)))},ce=new ResizeObserver(Et);ce.observe(n);let Ve=new IntersectionObserver(D=>{_=D.some(oe=>oe.isIntersecting),j()});Ve.observe(n),document.addEventListener("visibilitychange",j),r.place==="hero"&&addEventListener("scroll",fe,{passive:!0});let Pe=D=>{D.preventDefault(),cancelAnimationFrame(qe),qe=0,t.remove(),r.onLost?.()};return t.addEventListener("webglcontextlost",Pe),Et(),j(),{setWorld:D=>{D!==d&&(J(D),d==="mz"&&pe(),h=d,d=D,m=r.still?1:0,k=!1,r.still&&P(performance.now(),!0))},drag:(D,oe)=>{r.still||((!x||D!==d)&&(J(D),x?h=h===D?d:h:h=d,d=D,x=!0),m=Math.max(0,Math.min(.96,oe)))},drop:D=>{if(!x)return;if(x=!1,D){h==="mz"&&pe();return}let oe=h;h=d,d=oe,m=1-m,k=!0},mark:()=>{if(!se||!Se)return null;let D=Xe(),{up:oe,one:ue}=Pt(D),ge=D?Yt.mz.sx*(document.documentElement.dir==="rtl"?-1:1):0;return{x:se*(.5+ge/2),y:Se*(.5-Ft("mz",D)/2)-oe,k:2.5*ue}},near:D=>{r.still||(Z=D)},ring:()=>{L=1},turn:()=>{!r.still&&d==="st"&&(we=0)},relight:()=>{delete G.sk,d==="sk"&&(L=1)},setDay:D=>{I=D?1:0,P(performance.now(),!0)},picture:D=>{let oe=I;I=D?1:0,P(performance.now(),!0);let ue=document.createElement("canvas");return ue.width=Math.max(1,Math.round(t.width*.6)),ue.height=Math.max(1,Math.round(t.height*.6)),ue.getContext("2d")?.drawImage(t,0,0,ue.width,ue.height),I=oe,P(performance.now(),!0),ue},destroy:()=>{ne()?.removeAttribute("data-coming"),cancelAnimationFrame(qe),qe=0,r.sound?.rest(),ce.disconnect(),Ve.disconnect(),document.removeEventListener("visibilitychange",j),removeEventListener("scroll",fe),t.removeEventListener("webglcontextlost",Pe),a.getExtension("WEBGL_lose_context")?.loseContext(),t.remove()}}}/*! Liquid Glass UI, (c) 2026 Bilal Abdullah Gürşen, MIT: github.com/bilalgursen/liquid-glass at eb79ea7. Licence: public/licences/liquid-glass.txt */function ut(n,r,{omega:t,zeta:a},e){let f=n.x-r;if(a>.9995){let S=n.v+t*f,u=Math.exp(-t*e);n.x=r+(f+S*e)*u,n.v=(n.v-t*S*e)*u}else{let S=t*Math.sqrt(1-a*a),u=(n.v+a*t*f)/S,p=Math.exp(-a*t*e),b=Math.cos(S*e),R=Math.sin(S*e),B=(f*b+u*R)*p;n.x=r+B,n.v=p*S*(u*b-f*R)-a*t*B}let i=Math.max(1,Math.abs(r)),w=Math.abs(n.x-r)<5e-4*i&&Math.abs(n.v)<.005*i;return w&&(n.x=r,n.v=0),!w}var $n={amount:3.55,stack:3,select:.45,selectReach:1.6,selectSpread:1.2,selectLeave:.5,reach:1.65,spread:3,hold:.2,riseSpeed:60,fadeSpeed:5.5,spreadSpeed:5,cover:.9,coverUntil:.1,coverFadeSpeed:10,halo:.35},Le={line:1,band:.7,depth:.58,fall:1,soft:1,gain:1.8,dim:.65,under:.08,underFull:.24,reach:.55,reachMin:24,reachMax:96,near:.25,mid:.35,far:.4,bounce:.6,tint:1,fade:600},Do={...$n,reach:.7,spread:.7,riseSpeed:24,coverUntil:.5},Kr={hold:.05,riseSpeed:90,fadeSpeed:11,spreadSpeed:10},fr={...$n,stack:3.5,hold:.5},za={...Do,stack:fr.stack,hold:fr.hold},lt={on:!0,strength:.3,strengthDark:.16,press:1,size:.9,sizeMin:36,sizeMax:180,rise:.24,riseBounce:.2,fade:.42},nn={press:{omega:16,zeta:.6},hoverX:{omega:17,zeta:.42},hoverY:{omega:12,zeta:.34},dropletOut:{omega:5,zeta:.72},dropletIn:{omega:13,zeta:.7},budBody:{omega:9,zeta:.6},budOut:{omega:10.8,zeta:.75},budIn:{omega:31.46,zeta:1},slide:{omega:14,zeta:.75},drag:{omega:40,zeta:.999}},Ie={on:!0,smallUntil:72,smallReach:4,smallReachPerPx:.15,reach:3,reachPerPx:.04,reachMax:10,resistance:.55,follow:.18,followPerPx:5e-4,release:.5,releaseBounce:.42,stretch:.5,stretchPerSpeed:7e-5,stretchPerDrift:5e-5,smallStretchMax:.2,stretchMax:.12,driftIn:12,driftOut:10},Gt={on:!0,reach:1.2,reachMin:2,reachMax:6,light:.07,lightFade:1};function jr(n){return Gt.on?Math.min(Math.max(Gt.reach*n,Gt.reachMin),Math.max(Gt.reachMin,Gt.reachMax)):0}var Fo=new WeakSet;function mr(n,r,t=.55){return r>0?Math.sign(n)*r*(1-1/(Math.abs(n)*t/r+1)):0}var We=(n,r,t)=>n+(r-n)*t,xe=(n,r=0,t=1)=>Math.max(r,Math.min(t,n)),mo=(n,r,t)=>{let a=xe((t-n)/(r-n));return a*a*(3-2*a)};var Zr=120,pr=["uDrops[0]","uDrops[1]","uDrops[2]","uDrops[3]"],Jr=`#version 300 es
in vec2 a;
void main() { gl_Position = vec4(a, 0.0, 1.0); }
`,Qr=`#version 300 es
precision highp float;
uniform sampler2D uWas, uNext;
uniform vec4 uMix;
out vec4 o;
void main() {
  vec2 st = gl_FragCoord.xy / vec2(textureSize(uNext, 0)) + uMix.xy;
  o = mix(textureLod(uWas, st, 0.0), texelFetch(uNext, ivec2(gl_FragCoord.xy), 0), uMix.z);
}
`,ea=`#version 300 es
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
`,gr={uNearCount:"float",uDropCount:"float",uDrop:"vec3",uBlobShape:"vec2",uBlobNeck:"vec2",uBlobFade:"vec2",uFrostPass:"vec4",uFrostBlur:"float",uBezel:"vec4",uBezelShine:"float",uRadial:"vec2"},ta=n=>n.replace(/^uniform (\w+) ([^;]+);/gm,(r,t,a)=>{let e=a.split(",").map(f=>f.trim()).filter(f=>!(f in gr));return e.length?`uniform ${t} ${e.join(", ")};`:""}).replace("out vec4 outColor;",()=>Object.entries(gr).map(([r,t])=>`const ${t} ${r} = ${t}(0.0);
`).join("")+"out vec4 outColor;");function xr(){let n=document.createElement("canvas"),r=n.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1});if(!r)return null;let t=(i,w)=>{let S=r.createShader(i);return S?(r.shaderSource(S,w),r.compileShader(S),S):null},a=t(r.VERTEX_SHADER,Jr),e=t(r.FRAGMENT_SHADER,ta(ea)),f=r.createProgram();return!a||!e||!f?null:(r.attachShader(f,a),r.attachShader(f,e),r.linkProgram(f),{glCanvas:n,gl:r,compile:t,vs:a,fs:e,program:f})}var po,br;function wr(){return Yn!==void 0?Promise.resolve():br??=new Promise(n=>{po=xr();let r=po,t=r?.gl.getExtension("KHR_parallel_shader_compile"),a=()=>{!r||!t||r.gl.isContextLost()||r.gl.getProgramParameter(r.program,t.COMPLETION_STATUS_KHR)?n():setTimeout(a,50)};setTimeout(a,r&&!t?1500:0)}).finally(()=>{br=void 0})}function na(){let n=po??xr();if(po=void 0,!n)return null;let{glCanvas:r,gl:t,compile:a,vs:e,fs:f,program:i}=n;if(!t.getProgramParameter(i,t.LINK_STATUS)){for(let o of[e,f])t.getShaderParameter(o,t.COMPILE_STATUS)||console.warn("[liquid-glass] shader failed to compile",t.getShaderInfoLog(o));return null}t.useProgram(i),t.bindBuffer(t.ARRAY_BUFFER,t.createBuffer()),t.bufferData(t.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),t.STATIC_DRAW);let w=t.getAttribLocation(i,"a");t.enableVertexAttribArray(w),t.vertexAttribPointer(w,2,t.FLOAT,!1,0,0);let S=()=>{let o=document.createElement("canvas");return{canvas:o,ctx:o.getContext("2d")}},u=o=>{t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,o?t.LINEAR_MIPMAP_LINEAR:t.LINEAR)},p=o=>{let s=t.createTexture();return t.bindTexture(t.TEXTURE_2D,s),t.texImage2D(t.TEXTURE_2D,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,new Uint8Array(4)),u(o),o&&t.generateMipmap(t.TEXTURE_2D),s},b=S(),R=(o,s,g,v)=>o.tex&&o.w===s&&o.h===g?(t.bindTexture(t.TEXTURE_2D,o.tex),!1):(o.tex&&t.deleteTexture(o.tex),o.tex=t.createTexture(),t.bindTexture(t.TEXTURE_2D,o.tex),u(v),t.texStorage2D(t.TEXTURE_2D,v?Math.floor(Math.log2(Math.max(s,g)))+1:1,t.RGBA8,s,g),o.w=s,o.h=g,!0),B=(o,s,g,v)=>{let F=s.width,E=s.height;if(R(o,F,E,g)&&(v=null),v&&b.ctx){let l=Math.min(F,Math.max(b.canvas.width,v.w)),H=Math.min(E,Math.max(b.canvas.height,v.h));(b.canvas.width!==l||b.canvas.height!==H)&&(b.canvas.width=l,b.canvas.height=H),v={x:Math.min(v.x,F-l),y:Math.min(v.y,E-H),w:l,h:H};let Y=b.ctx;Y.globalCompositeOperation="copy",Y.imageSmoothingEnabled=!1,Y.drawImage(s,v.x,v.y,v.w,v.h,0,0,v.w,v.h),t.texSubImage2D(t.TEXTURE_2D,0,v.x,E-v.y-v.h,t.RGBA,t.UNSIGNED_BYTE,b.canvas)}else v=null,t.texSubImage2D(t.TEXTURE_2D,0,0,0,t.RGBA,t.UNSIGNED_BYTE,s);return g&&t.generateMipmap(t.TEXTURE_2D),v??null},G=S(),ee=S();if(!G.ctx||!ee.ctx)return null;let J=12,te=new Map,M=0,c=(o,s)=>{let g=S();return g.canvas.width=o,g.canvas.height=s,g},h=(o,s,g,v)=>{let F=`${o}x${s}|${g}x${v}`,E=te.get(F);if(!E){if(te.size>=J){let l="",H=1/0;for(let[ie,be]of te)be.used<H&&([l,H]=[ie,be.used]);let Y=te.get(l);for(let ie of Y?[Y.back,Y.front]:[])ie&&(ie.canvas.width=ie.canvas.height=0);te.delete(l)}te.set(F,E={back:c(o,s),front:null,used:0})}return g&&!E.front&&(E.front=c(g,v)),E.used=++M,E},d={most:2},m=(o,s)=>{let g=o.refraction;if(!g||o.blob?.material||xe(g.blurMix??1)<1)return 0;let v=Math.max(0,g.blur??0)*Math.min(1,Math.max(.05,o.tune?.frostEdge??1))*s;return v>0?xe(Math.floor(Math.log2(v*.8)-.5),0,d.most):0},x=new Map,k=S();if(!k.ctx)return null;let O=[],X=new Map,V=.5,$=new Set,ne=.25,pe=2,T=document.createElement("canvas"),C=T.getContext("2d",{willReadFrequently:!0}),N=o=>{if(!C)return null;let s=Math.max(1,Math.round(o.width*ne)),g=Math.max(1,Math.round(o.height*ne));return(T.width<s||T.height<g)&&(T.width=Math.max(T.width,s),T.height=Math.max(T.height,g)),C.globalCompositeOperation="copy",C.imageSmoothingQuality="high",C.drawImage(o,0,0,o.width,o.height,0,0,s,g),C.getImageData(0,0,s,g).data},I=(o,s)=>{if(o.length!==s.length)return!0;for(let g=0;g<o.length;g++)if(Math.abs(o[g]-s[g])>pe)return!0;return!1},U,q=()=>{if(U!==void 0)return U;U=null;let o=a(t.FRAGMENT_SHADER,Qr),s=t.createProgram(),g=t.createFramebuffer();return!o||!s||!g||(t.attachShader(s,e),t.attachShader(s,o),t.bindAttribLocation(s,w,"a"),t.linkProgram(s),!t.getProgramParameter(s,t.LINK_STATUS))?null:(t.useProgram(s),t.uniform1i(t.getUniformLocation(s,"uWas"),4),t.uniform1i(t.getUniformLocation(s,"uNext"),5),t.useProgram(i),U={program:s,at:t.getUniformLocation(s,"uMix"),fbo:g,sure:!1})},y=o=>{[o.pic,o.next]=[o.next,o.pic],o.since=0},L=(o,s,g,v)=>{let F=q();if(!F)return y(o);if(t.activeTexture(t.TEXTURE4),t.bindTexture(t.TEXTURE_2D,o.was.tex),t.activeTexture(t.TEXTURE5),t.bindTexture(t.TEXTURE_2D,o.next.tex),t.activeTexture(t.TEXTURE2),R(o.pic,o.w,o.h,!0),t.bindFramebuffer(t.FRAMEBUFFER,F.fbo),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,o.pic.tex,0),!F.sure&&(F.sure=!0,t.checkFramebufferStatus(t.FRAMEBUFFER)!==t.FRAMEBUFFER_COMPLETE))return t.bindFramebuffer(t.FRAMEBUFFER,null),U=null,y(o);t.viewport(0,0,o.w,o.h),t.useProgram(F.program),t.uniform4f(F.at,o.dx,o.dy,s,0),t.drawArrays(t.TRIANGLES,0,3),t.bindFramebuffer(t.FRAMEBUFFER,null),t.useProgram(i),t.viewport(0,0,g,v),t.generateMipmap(t.TEXTURE_2D)},W=400,Q=2e3,Z=!1,we=!1,le={back:p(!0),front:p(!1)};t.activeTexture(t.TEXTURE3),t.bindTexture(t.TEXTURE_2D,le.front),t.activeTexture(t.TEXTURE0);let Ae=120,ke={reach:48,after:600};t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!0),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),t.uniform1i(t.getUniformLocation(i,"uBack"),0),t.uniform1i(t.getUniformLocation(i,"uFront"),1),t.uniform1i(t.getUniformLocation(i,"uAround"),2);let Re={area:15e4,sigma:5,texel:2.5,most:3};t.uniform1i(t.getUniformLocation(i,"uFrostPic"),3);let se=t.getUniformLocation(i,"uFrostPass"),Se=0,Te={tex:null,fbo:null,w:0,h:0,broken:!1},gt=(o,s)=>{if(Te.broken)return!1;if(Te.tex&&Te.w>=o&&Te.h>=s)return!0;let g=Math.max(Te.w,o),v=Math.max(Te.h,s);return Te.tex&&t.deleteTexture(Te.tex),Te.tex=t.createTexture(),t.activeTexture(t.TEXTURE3),t.bindTexture(t.TEXTURE_2D,Te.tex),u(!1),t.texStorage2D(t.TEXTURE_2D,1,t.RGBA8,g,v),Te.fbo??=t.createFramebuffer(),t.bindFramebuffer(t.FRAMEBUFFER,Te.fbo),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,Te.tex,0),Te.broken=t.checkFramebufferStatus(t.FRAMEBUFFER)!==t.FRAMEBUFFER_COMPLETE,t.bindFramebuffer(t.FRAMEBUFFER,null),Te.w=g,Te.h=v,!Te.broken},Fe=new Map,St=o=>(Fe.has(o)||Fe.set(o,t.getUniformLocation(i,o)),Fe.get(o)??null),rt=[],ct=[],qe=[],_=(o,s,g,v,F)=>{ct.push(o),qe.push(g===void 0?1:v===void 0?2:F===void 0?3:4),rt.push(s,g??0,v??0,F??0)},Ct=new Map,At=()=>{for(let o=0;o<ct.length;o++){let s=o*4,g=rt[s],v=rt[s+1],F=rt[s+2],E=rt[s+3],l=Ct.get(ct[o]);if(l&&l[0]===g&&l[1]===v&&l[2]===F&&l[3]===E)continue;l?[l[0],l[1],l[2],l[3]]=[g,v,F,E]:Ct.set(ct[o],l=[g,v,F,E]);let H=St(ct[o]);qe[o]===1?t.uniform1f(H,g):qe[o]===2?t.uniform2f(H,g,v):qe[o]===3?t.uniform3f(H,g,v,F):t.uniform4f(H,g,v,F,E)}},Ot=new WeakMap,Xe=new Set,It=window.matchMedia("(prefers-reduced-motion: reduce)"),Pt=!1,Ft=document.createElement("canvas");Ft.width=Ft.height=1;let Et=Ft.getContext("2d",{willReadFrequently:!0}),bn=/^(?:#[0-9a-f]{3,8}|(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch|color)\([^()]*\)|black|white|transparent)$/i,et=new Map,on=o=>{if(!Et)return[1,1,1,1];let s=bn.test(o)&&!/currentcolor/i.test(o),g=s?et.get(o):void 0;if(g)return[g[0],g[1],g[2],g[3]];let v=document.createElement("span");v.style.color=o,document.body.appendChild(v);let F=getComputedStyle(v).color;v.remove(),Et.clearRect(0,0,1,1),Et.fillStyle=F,Et.fillRect(0,0,1,1);let[E,l,H,Y]=Et.getImageData(0,0,1,1).data;return s&&(et.size>400&&et.clear(),et.set(o,[E/255,l/255,H/255,Y/255])),[E/255,l/255,H/255,Y/255]},P={x:0,y:0,active:!1,moved:!1,mix:0},K={x:0,y:0,over:null,id:-1},j=new Map,fe=!1,ce=o=>o.canvas.parentElement,Ve=o=>!!o.blob&&Math.abs(K.x-(o.sx-o.bodyX+o.blob.x))<=o.blob.hx&&Math.abs(K.y-(o.sy+o.blob.y))<=o.blob.hy,Pe=(o,s)=>{if((Math.abs(K.x-s.sx)>s.hx||Math.abs(K.y-s.sy)>s.hy)&&!Ve(s))return!1;if(s.free)return!0;let g=ce(o);return!!g&&K.over instanceof Node&&g.contains(K.over)&&!g.matches(':disabled, [data-disabled], [aria-disabled="true"]')},D=o=>{let s=ce(o);for(let[g,v]of j){let F=ce(g);if(g!==o&&!v.free&&g.visible&&s&&F&&F!==s&&s.contains(F)&&Pe(g,v))return!1}return!0},oe=(o,s,g)=>{let v=j.get(o);if(!v)return!1;let F=v.press||v.key,E=lt.on&&F?lt.press:0;if(g){let l=v.glow.x!==E;return v.glow.x=E,v.glow.v=0,l}return ut(v.glow,E,F?{omega:2*Math.PI/Math.max(lt.rise,.01),zeta:xe(1-lt.riseBounce,.05,1)}:{omega:2*Math.PI/Math.max(lt.fade,.01),zeta:1},s)},ue=":is([role=option],[role=menuitem],[data-glass-item],[data-glass-pick])",ge=new Map,Ce=(o,s=!1)=>{if(s)return{...Ce(o),...Kr};if(o<=0)return $n;if(o>=1)return Do;let g={...$n};for(let v of Object.keys(g))g[v]=We($n[v],Do[v],o);return g},Be=(o,s,g,v,F,E=!1,l=!1)=>{let H=ce(o);if(!H)return null;let Y=ge.get(o);Y||ge.set(o,Y={glow:{x:0,v:0},spread:{x:0,v:0},x:0,y:0,hold:0,level:0,small:0,height:0,by:-1,key:!1,choice:!1,halo:!1,brief:!1});let ie=H.getBoundingClientRect();Y.glow.x<.08&&(Y.spread.x=Y.spread.v=0),Y.x=s===void 0?0:xe(s-(ie.left+ie.width/2),-ie.width/2,ie.width/2),Y.y=g===void 0?0:xe(g-(ie.top+ie.height/2),-ie.height/2,ie.height/2),Y.choice=!!v,Y.halo=E,Y.brief=l,Y.height=(v??F??H).offsetHeight,Y.small=v?0:1-mo(2,2.4,(F??H).offsetWidth/Math.max(Y.height,1));let be=Ce(Y.small,Y.brief);return Y.level=Math.min(Math.max(Y.glow.x,0)+(v?be.select:1),be.stack),Y.hold=be.hold,me(),Y},Ke=(o,s,g)=>{let v=ge.get(o);if(!v)return!1;if(g){let ie=v.glow.x!==0;return v.glow.x=v.glow.v=v.spread.x=v.spread.v=v.hold=0,ie}let F=v.by!==-1||v.key||v.hold>0,E=v.hold>0;v.hold=Math.max(0,v.hold-s);let l=Ce(v.small,v.brief),H=ut(v.glow,F?v.level:0,{omega:F?l.riseSpeed:l.fadeSpeed,zeta:1},s),Y=ut(v.spread,F||v.glow.x>.004?1:0,{omega:l.spreadSpeed,zeta:1},s);return E||H||Y&&v.glow.x>.004},mt=o=>{let s=ge.get(o);if(!s||s.glow.x<=.004)return;let g=Ce(s.small,s.brief),v=Math.max(.5,o.grow??1),F=xe(s.spread.x),E=s.choice?g.selectReach+g.selectSpread*F:g.reach+g.spread*F;return{x:s.x/v,y:s.y/v,r:s.height*E,amount:Math.max(0,s.glow.x)*g.amount,blob:1,halo:s.halo?{around:"body",amount:g.halo}:void 0}},Ue=new Map,at=o=>{let s=Ue.get(o);return s||Ue.set(o,s={x:{x:0,v:0},y:{x:0,v:0},by:null,driftX:0,driftY:0,own:null,moved:"",scaled:""}),s},bt=(o,s)=>{let g=o.getBoundingClientRect();return{x:g.left+g.width/2-s.x.x,y:g.top+g.height/2-s.y.x}},ht=(o,s)=>{s.by=null,o.held=!1},rn=(o,s,g)=>{let v=Ue.get(o);if(!v&&o.grow===void 0)return!1;let F=ce(o);if(!F)return!1;let E=v??at(o);E.by&&(o.pull!==!0||!Ie.on)&&ht(o,E);let l=1,H=1,Y=!1;if(g)E.x.x=E.x.v=E.y.x=E.y.v=E.driftX=E.driftY=0;else if(E.by||E.x.x!==0||E.y.x!==0||E.x.v!==0||E.y.v!==0||E.driftX!==0||E.driftY!==0){let $e=Math.max(F.offsetWidth,1),De=Math.max(F.offsetHeight,1),je=Math.max($e,De),Ze=je<=Ie.smallUntil,Je=0,_e=0,Ee=E.by;if(Ee){let Ye=bt(F,E),Bn=Ze?Ee.nowX-Ee.x-(Ye.x-Ee.cx):Ee.nowX-xe(Ee.nowX,Ye.x-$e/2,Ye.x+$e/2),Ln=Ze?Ee.nowY-Ee.y-(Ye.y-Ee.cy):Ee.nowY-xe(Ee.nowY,Ye.y-De/2,Ye.y+De/2),Xn=Ze?Ie.smallReach+Ie.smallReachPerPx*je:Math.min(Ie.reachMax,Ie.reach+Ie.reachPerPx*je);Je=mr(Bn,Xn,Ie.resistance),_e=mr(Ln,Xn,Ie.resistance),s>0&&(E.driftX+=((Ye.x-Ee.lastX)/s-E.driftX)*Math.min(1,s*Ie.driftIn),E.driftY+=((Ye.y-Ee.lastY)/s-E.driftY)*Math.min(1,s*Ie.driftIn)),Ee.lastX=Ye.x,Ee.lastY=Ye.y}else E.driftX=Math.abs(E.driftX)<1?0:E.driftX*Math.exp(-s*Ie.driftOut),E.driftY=Math.abs(E.driftY)<1?0:E.driftY*Math.exp(-s*Ie.driftOut);let Tt=Ee?{omega:2*Math.PI/(Ie.follow+Ie.followPerPx*Ee.size),zeta:1}:{omega:2*Math.PI/Ie.release,zeta:1-Ie.releaseBounce},hn=ut(E.x,Je,Tt,s),Wn=ut(E.y,_e,Tt,s),ro=Ze?Ie.smallStretchMax:Ie.stretchMax,dt=(Ye,Bn,Ln)=>Math.min(ro,Ie.stretch*Math.abs(Ye.x)/Bn+Ie.stretchPerSpeed*Math.abs(Ye.v)+Ie.stretchPerDrift*Math.abs(Ln)),Wt=dt(E.x,$e,E.driftX),Hn=dt(E.y,De,E.driftY);l=(1+Wt)/Math.sqrt(1+Hn),H=(1+Hn)/Math.sqrt(1+Wt),Y=!!Ee||hn||Wn||E.driftX!==0||E.driftY!==0}let ie=Math.abs(E.x.x)>.01||Math.abs(E.y.x)>.01,be=`${E.x.x.toFixed(3)}px`,ve=`${E.y.x.toFixed(3)}px`,A=ie?E.own?`calc(${E.own[0]} + ${be}) calc(${E.own[1]??"0px"} + ${ve})`:`${be} ${ve}`:"",he=o.grow??1,Me=Math.abs(l-1)<1e-4&&Math.abs(H-1)<1e-4,re=Me?he===1?"":he.toFixed(4):`${(he*l).toFixed(5)} ${(he*H).toFixed(5)}`;(A!==E.moved||re!==E.scaled)&&(Y=!0),A!==E.moved&&(F.style.translate=E.moved=A),re!==E.scaled&&(F.style.scale=E.scaled=re);let Ge=o.pulled??(o.pulled={x:0,y:0,sx:1,sy:1});return Ge.x=ie?E.x.x:0,Ge.y=ie?E.y.x:0,Ge.sx=Me?1:l,Ge.sy=Me?1:H,Y},Qn=o=>{let s=P.x-o.screenX,g=P.y-o.screenY,v=Math.hypot(s,g),F=o.cursorLight?P.mix:0;return{aim:F>0&&v>.5?Math.round(Math.atan2(g,s)*(360/Math.PI))*Math.PI/360:-Math.PI/2,mix:F}},eo=(o,s)=>{let g=lt.on&&s.pointerLight!==!1?xe(o.glow.x):0;if(g<=0)return null;let v=.2126*s.surface[0]+.7152*s.surface[1]+.0722*s.surface[2],F=o.onBlob&&o.blob?Math.max(o.blob.hx,o.blob.hy):Math.max(s.hx,s.hy),E=xe(lt.size*2*F,lt.sizeMin,Math.max(lt.sizeMin,lt.sizeMax));return[o.x,o.y,E,g*xe(We(lt.strengthDark,lt.strength,mo(.25,.6,v)))]},an=4,xn=Array.from({length:an},(o,s)=>["uNear","uNearShape","uNearTint","uNearLine","uNearLook","uNearShade","uNearMirror","uNearGlow","uNearLight"].map(g=>`${g}[${s}]`)),Zt=Array.from({length:an},(o,s)=>`uNearPair[${s}]`),Dt=xn[0].length*4+2,wn=o=>o.refraction?o.strength*Math.max(0,o.tune?.mirror??1)*xe((1-o.refraction.frost)/.4):0,vn=o=>{let s=o.reflection?xe(o.reflection.height*Le.reach,Le.reachMin,Math.max(Le.reachMin,Le.reachMax)):0;return{deep:Math.max(.01,Le.depth)*Math.max(1,Math.min(o.hx,o.hy,s||1/0)),reach:wn(o)>0&&o.reflection?s:0,soft:Math.max(0,Le.soft)*s}},st=new Map,Mn=new Set,Ut=!1,yo=(o,s)=>{let g=ce(o);if(!g||!s||s.width<2||s.height<2)return null;let v=s.scale&&s.scale>0?s.scale:1,F=Math.max(0,Math.min(s.radius,s.hx-.5,s.hy-.5)),E=s.refraction?(s.band??0)*s.unit:0;return{v:o,m:s,host:g,g:v,sx:s.screenX,sy:s.screenY,x:s.screenX+s.bodyX*v,y:s.screenY,hx:Math.max(s.hx,.5*s.unit)*v,hy:Math.max(s.hy,.5*s.unit)*v,r:F*v,fr:Math.min(Math.max(F,E),Math.max(0,Math.min(s.hx,s.hy)-.5))*v,rest:Zr*s.unit*v,du:s.unit*v}},tt=o=>Number.parseInt(getComputedStyle(o).zIndex)||0,to=(o,s,g,v,F)=>{let E=1/o.du,l=s.m,H=l.refraction,Y=l.border?Math.max(0,l.borderWidth??1):0,ie=l.border??l.color;F.push((s.x-o.sx)*E,(s.y-o.sy)*E,s.hx*E,s.hy*E),F.push(s.r*E,s.fr*E,Math.max(g*E,.001),Math.max(l.bevel,2)*s.du*E),F.push(l.color[0],l.color[1],l.color[2],H?xe(H.frost):0),F.push(ie[0],ie[1],ie[2],Y>0?xe(l.borderAlpha??1):0),F.push((H?.refract??0)*s.du*E,H?1:0,Y*s.g*E,Qn(l).aim),F.push(l.shadow*l.strength,l.shadowSoftness*s.du*E,l.shadowOffset*s.du*E,s.du*E);let be=vn(l),ve=wn(o.m);F.push(be.deep*s.g*E,be.reach*s.g*E,be.soft*s.g*E,ve>0?wn(l)/ve:0);let A=l.glow??mt(s.v);A?F.push((s.sx+A.x*s.g-o.sx)*E,(s.sy+A.y*s.g-o.sy)*E,A.r*s.g*E,Math.max(0,A.amount)):F.push(0,0,1,0);let he=j.get(s.v),Me=he?eo(he,l):null;Me?F.push((s.sx+Me[0]*s.g-o.sx)*E,(s.sy+Me[1]*s.g-o.sy)*E,Me[2]*s.g*E,Me[3]):F.push(0,0,1,0);let[re,Ge]=[tt(o.host),tt(s.host)];F.push((re!==Ge?Ge>re:o.host.compareDocumentPosition(s.host)&Node.DOCUMENT_POSITION_FOLLOWING)?1:0,v)},wt=o=>{let s=[],g=new Set;for(let l of Xe){if(l.button!==!0||!l.visible)continue;g.add(l);let H=o.get(l);H===void 0&&o.set(l,H=l.lens(!1));let Y=yo(l,H);Y&&s.push(Y)}Mn=g;let v=new Set,F=new Set,E=new Set;for(let l of s){let H=[];for(let A of s){if(A===l||l.host.contains(A.host)||A.host.contains(l.host))continue;let he=jr(Math.min(l.rest,A.rest));if(he<=0)continue;let Me=Math.max(Math.abs(A.x-l.x)-l.hx-A.hx,Math.abs(A.y-l.y)-l.hy-A.hy),re=he*(1-mo(.5,1,Me/he));re>.05&&H.push({b:A,gap:Me,k:re,join:(1-mo(he/4,he/2,Me))*xe(Gt.light)})}H.sort((A,he)=>A.gap-he.gap);let Y=[],ie=[];for(let{b:A,k:he,join:Me}of H.slice(0,an))to(l,A,he,Me,Y),ie.push(A.host);let be=st.get(l.v);((be?.length??0)!==Y.length||Y.some((A,he)=>A!==be[he]))&&v.add(l.v),Y.length?(st.set(l.v,Y),E.add(l.v)):st.delete(l.v);let ve=l.v.near??[];(ve.length!==ie.length||ie.some(A=>!ve.includes(A)))&&(l.v.near=ie.length?ie:void 0,F.add(l.v))}for(let l of[...st.keys()])E.has(l)||(st.delete(l),v.add(l));return{changed:v,regrouped:F}},Jt={grain:32,most:.85},On=(o,s,g,v,F,E)=>{let l=s.refraction;if(!l?.part||E||(l.blur??0)>0||(l.radial??0)>0||l.bezel&&l.bezel.depth>0||l.magnify<=-1||s.blob||s.droplet&&s.droplet.r>0||s.droplets?.length||o.button===!0&&Gt.on&&st.get(o)?.length)return null;let H=s.unit,Y=l.magnify>=0?1:1/(1+l.magnify),ie=Math.max(s.hx,H/2)+2,be=Math.max(s.hy,H/2)+2,ve=Math.abs(l.refract)*(1+.35*Math.abs(l.dispersion))*H,A=Math.max(l.blurCenter,l.blurEdge)+Math.log2(Math.max(H*g/2.27,.001)),he=2**(Math.ceil(Math.max(A,0))+2)+4,Me=(je,Ze,Je)=>{let _e=Math.max(0,Math.floor(xe(je*g,0,Je)-he)),Ee=Math.min(Je,Math.ceil(xe(Ze*g,0,Je)+he)),Tt=Math.min(Je,Math.ceil((Ee-_e)/Jt.grain)*Jt.grain);return[Math.max(0,Math.min(_e,Je-Tt)),Tt]},[re,Ge]=Me(s.cx+Math.min(0,Y*(s.bodyX-ie))-ve,s.cx+Math.max(0,Y*(s.bodyX+ie))+ve,v),[$e,De]=Me(s.cy-Y*be-ve,s.cy+Y*be+ve,F);return Ge*De<Jt.most*v*F?{x:re,y:$e,w:Ge,h:De}:null},no=(o,s)=>!o||!!s&&o.x<=s.x&&o.y<=s.y&&o.x+o.w>=s.x+s.w&&o.y+o.h>=s.y+s.h,sn={pad:3,most:.85},So=(o,s,g,v,F,E)=>{if(F||E||o.blob||o.droplet&&o.droplet.r>0||o.droplets?.length)return null;let l=o.unit,H=Math.max(o.hx/l,.5),Y=Math.max(o.hy/l,.5),ie=H,be=Y,ve=Y;if(o.shadow*o.strength>0){let je=o.shadowSoftness,Ze=o.shadowOffset;if(!(je>0)||!Number.isFinite(Ze))return null;ie=H+1.5*je,be=Y+Math.max(0,je-Ze,1.5*je-1.6*Ze),ve=Y+Math.max(0,je+Ze,1.5*je+1.6*Ze)}let A=l*s,he=(o.cx+o.bodyX)/l,Me=o.cy/l,re=Math.max(0,Math.floor((he-ie)*A)-sn.pad),Ge=Math.min(g,Math.ceil((he+ie)*A)+sn.pad),$e=Math.max(0,Math.floor((Me-be)*A)-sn.pad),De=Math.min(v,Math.ceil((Me+ve)*A)+sn.pad);return Ge>re&&De>$e&&(Ge-re)*(De-$e)<sn.most*g*v?{x:re,y:$e,w:Ge-re,h:De-$e}:null},In=(o,s,g,v,F=!1,E=!1)=>{let l=v!==void 0?v:o.lens(s),H=Ot.get(o);if(H||Ot.set(o,H={sent:[],box:""}),!l||l.width<2||l.height<2){o.ctx.clearRect(0,0,o.canvas.width,o.canvas.height),H.sent.length=0;return}let Y=`${l.left}|${l.top}|${l.width}|${l.height}`;if(Y!==H.box){H.box=Y;let z=o.canvas.style;z.left=`${l.left}px`,z.top=`${l.top}px`,z.width=`${l.width}px`,z.height=`${l.height}px`}let ie=Math.min(window.devicePixelRatio||1,2),be=Math.max(2,Math.round(l.width*ie)),ve=Math.max(2,Math.round(l.height*ie));(o.canvas.width!==be||o.canvas.height!==ve)&&(o.canvas.width=be,o.canvas.height=ve,H.sent.length=0);let A=l.unit,he=l.refraction,Me=!0,re,Ge,$e=!!he&&he.paint.length>1,De=m(l,ie),je=he?.part?On(o,l,ie,be,ve,De):null;if(he){re=x.get(o),re||x.set(o,re={back:{tex:null,w:0,h:0},front:{tex:null,w:0,h:0},w:0,h:0,skip:0,at:0,held:null,near:-1/0});let z=performance.now(),it=re.w===be&&re.h===ve&&re.skip===De,nt=no(re.held,je);P.active&&Math.abs(P.x-l.screenX)<=l.width/2+ke.reach&&Math.abs(P.y-l.screenY)<=l.height/2+ke.reach&&(re.near=z);let pt=E&&z-re.near>ke.after;if(Me=!g&&it&&nt&&(F||pt||z-re.at<Ae),!Me){let kt=De?Math.max(2,Math.ceil(be/2**De)):be,Bt=De?Math.max(2,Math.ceil(ve/2**De)):ve,He=h(kt,Bt,$e?be:0,$e?ve:0);He.back.ctx.setTransform(1,0,0,1,0,0),He.back.ctx.clearRect(0,0,kt,Bt),De?He.back.ctx.setTransform(kt/l.width,0,0,Bt/l.height,0,0):He.back.ctx.setTransform(ie,0,0,ie,0,0),$e&&He.front&&(He.front.ctx.setTransform(1,0,0,1,0,0),He.front.ctx.clearRect(0,0,be,ve),He.front.ctx.setTransform(ie,0,0,ie,0,0)),Me=he.paint(He.back.ctx,(He.front??ee).ctx)===!1&&it&&nt,Me||(Ge=He,re.w=be,re.h=ve,re.skip=De,re.at=z)}}rt.length=ct.length=qe.length=0;let Ze=he?xe((1-he.frost)/.4):0,Je=l.strength*Math.max(0,l.tune?.mirror??1)*Ze,_e=Je>.001?l.reflection:void 0;if(s&&l.reflection&&!_e){let z=X.get(o);z&&(z.due=!0)}let Ee,Tt=!1,hn,Wn=-1;if(_e){let z=X.get(o);z||(Le.fade>0&&q(),X.set(o,z={pic:{tex:null,w:0,h:0},was:{tex:null,w:0,h:0},next:{tex:null,w:0,h:0},since:0,over:0,even:!1,dx:0,dy:0,glance:null,w:0,h:0,at:0,left:0,top:0,reach:0,due:!0,timer:0,busy:!1})),hn=z;let it=z,nt=xe(_e.height*Le.reach,Le.reachMin,Math.max(Le.reachMin,Le.reachMax)),pt=Math.max(2,Math.ceil((l.width+2*nt)*V)),kt=Math.max(2,Math.ceil((l.height+2*nt)*V)),Bt=performance.now();if((s||_e.live&&g||z.w!==pt||z.h!==kt||z.reach!==nt)&&(z.due=!0),!(z.due&&z.w&&o.around==="moving"&&!_e.live)){if(z.due&&z.w&&Z&&!_e.live&&Bt-z.at<Q)z.busy=!0;else if(z.due&&z.w&&Bt-z.at<W)z.timer||(z.timer=window.setTimeout(()=>{it.timer=0,X.get(o)===it&&(o.repaint=!0,me())},W-(Bt-z.at)));else if(z.due){z.due=!1,(k.canvas.width!==pt||k.canvas.height!==kt)&&(k.canvas.width=pt,k.canvas.height=kt);let He=k.ctx;He.setTransform(1,0,0,1,0,0),He.clearRect(0,0,pt,kt),He.setTransform(V,0,0,V,nt*V,nt*V),_e.paint(He,nt),Ee=z,z.since&&Bt-z.since>=z.over&&y(z);let Zo=Math.max(0,_e.live?Math.min(Le.fade,W):Le.fade),Jo=z.pic.tex!==null&&z.w===pt&&z.h===kt&&z.reach===nt,ko=Zo>0?N(k.canvas):null;Jo&&ko&&z.glance&&I(ko,z.glance)&&q()?(Tt=!0,z.since=Bt,z.over=Zo,z.even=!!_e.live,z.dx=(l.left-z.left)*V/pt,z.dy=-(l.top-z.top)*V/kt):Jo||(z.since=0),z.glance=ko,z.w=pt,z.h=kt,z.at=Bt,z.left=l.left,z.top=l.top,z.reach=nt,O.push(z),Me=!1}}if(z.since){Me=!1;let He=(Bt-z.since)/z.over;Wn=He>=1?1:z.even?He:.5-.5*Math.cos(Math.PI*He),He<1&&$.add(o)}_("uAroundBox",(z.left-l.left-z.reach)/A,(z.top-l.top-z.reach)/A,z.w/V/A,z.h/V/A),_("uAroundScale",V*A),_("uReach",nt/A)}else _("uAroundBox",0,0,1,1),_("uAroundScale",1),_("uReach",0);_("uTextured",he?1:0),_("uRefract",he?.refract??0),_("uMag",he?.magnify??0),_("uDisp",he?.dispersion??0),_("uBlurCenter",he?.blurCenter??0),_("uBlurEdge",he?.blurEdge??0),_("uBlurShift",Math.log2(Math.max(A*ie/2.27,.001))),_("uFrost",he?.frost??0),_("uBackSkip",De),_("uFrostBlur",Math.max(0,he?.blur??0)/A),_("uFrostMix",xe(he?.blurMix??1));let ro=Math.max(0,he?.radial??0);_("uRadial",ro*window.innerWidth/A,ro*window.innerHeight/A);let dt=he?.bezel&&he.bezel.depth>0?he.bezel:void 0;_("uBezel",dt?dt.depth/A:0,dt?dt.bend/A:0,dt?xe(dt.zoom??1,.25,8):1,dt?Math.max(0,dt.split??0):0),_("uBezelShine",dt?xe(dt.shine??0):0),_("uCssPx",1/A),_("uSize",be,ve),_("uRoom",Math.max(0,l.room?.x??0)*ie,Math.max(0,l.room?.top??0)*ie),_("uUnit",A*ie),_("uDevicePx",1/(A*ie)),_("uCenter",l.cx/A,l.cy/A),_("uHalf",Math.max(l.hx/A,.5),Math.max(l.hy/A,.5));let Wt=Math.max(0,Math.min(l.radius,l.hx-.5,l.hy-.5)/A);_("uRadius",Wt);let Hn=he?dt?dt.depth/A:l.band??0:0;_("uBand",Hn);let Ye=z=>Math.min(Math.max(z,Hn),Math.max(0,(Math.min(l.hx,l.hy)-.5)/A));_("uFieldRadius",Ye(Wt));let[Bn,Ln,Xn,Xo]=l.corners?l.corners.map(z=>Math.max(0,Math.min(z,l.hx-.5,l.hy-.5)/A)):[Wt,Wt,Wt,Wt];_("uCorners",Bn,Ln,Xn,Xo),_("uFieldCorners",Ye(Bn),Ye(Ln),Ye(Xn),Ye(Xo)),_("uBodyX",l.bodyX/A),_("uDrop",(l.droplet?.x??0)/A,(l.droplet?.r??0)/A,(l.droplet?.k??0)/A);let Cn=l.droplets,Vo=Cn?Math.min(pr.length,Cn.length):0;_("uDropCount",Vo);for(let z=0;z<Vo;z++)_(pr[z],Cn[z].x/A,Cn[z].y/A,Cn[z].r/A,Cn[z].k/A);let Qe=l.blob;_("uBlob",(Qe?.x??0)/A,(Qe?.y??0)/A,(Qe?.hx??0)/A,(Qe?.hy??0)/A),_("uBlobShape",(Qe?.r??0)/A,(Qe?.k??0)/A),_("uBlobNeck",(Qe?.neck?.x??0)/A,(Qe?.neck?.w??0)/A),_("uBlobFade",Qe?.fade?.amount??0,Qe?.fade?.reach??.5);let zt=Qe?.material;_("uBlobMat",xe(zt?.frost??0),Math.max(0,zt?.blur??0)/A,Math.max(.05,zt?.bendCurve??1.6),.35*Math.max(.05,zt?.bendDepth??1)),_("uBlobLine",Math.max(0,zt?.borderWidth??0)/A,xe(zt?.borderAlpha??0),zt?1:0,xe(zt?.borderShade??1));let Eo=zt?.color??l.color;_("uBlobLook",Eo[0],Eo[1],Eo[2],Math.max(0,zt?.saturation??l.tune?.saturation??1)),_("uBevel",Math.max(l.bevel,2));let yt=l.tune??{};_("uRim",.55*l.strength*(yt.rim??1)),_("uCaustic",.08*l.strength*(yt.caustic??1)),_("uInner",.1*l.strength*(yt.inner??1)),_("uTopRefl",.3*l.strength*(yt.reflection??1)),_("uTopBase",.02*l.strength*(yt.reflection??1)),_("uRimWidth",Math.max(.05,yt.rimWidth??1)),_("uFresnel",.02*(yt.fresnel??1));let qo=l.reflection?xe(l.reflection.height*Le.reach,Le.reachMin,Math.max(Le.reachMin,Le.reachMax)):0,Ur=Math.max(.01,Le.depth)*Math.max(1,Math.min(l.hx,l.hy,qo||1/0))/A;_("uMirror",xe(Le.line)*Je,Le.band*Je,Ur,xe(Le.dim)),_("uSoft",Math.max(0,Le.soft)*qo/A);let Ro=Math.max(Le.near+Le.mid+Le.far,.001);_("uSeen",Le.near/Ro,Le.mid/Ro,Le.far/Ro,Math.max(0,Le.gain)),_("uBounce",Math.max(0,Le.bounce),xe(Le.tint)*Ze),_("uFall",Math.max(.05,Le.fall)),_("uUnder",Math.max(0,Le.under),Math.max(Le.under+.001,Le.underFull)),_("uBendCurve",Math.max(.05,yt.bendCurve??1.6)),_("uEdgeBand",.35*Math.max(.05,yt.bendDepth??1)),_("uSaturation",Math.max(0,yt.saturation??1)),_("uFrostEdge",Math.max(.05,yt.frostEdge??1)),_("uShadow",l.shadow*l.strength),_("uShadowSoft",l.shadowSoftness),_("uShadowOffset",l.shadowOffset),_("uShadowFlush",l.shadowFlush?1:0),_("uSurface",...l.surface),_("uColor",...l.color),_("uEdgeClear",l.edgeClear),_("uBorder",...l.border??l.color);let To=l.outline&&l.outline.alpha>0?Math.max(0,l.outline.width):0;_("uBorderWidth",l.border?(Math.max(0,l.borderWidth??1)+To)/A:0),_("uOutline",...l.outline?.color??l.color,To?xe(l.outline.alpha):0),_("uOutlineWidth",To/A),_("uBorderAlpha",xe(l.borderAlpha??1));let{aim:$o,mix:_r}=Qn(l);_("uLightDir",Math.cos($o),Math.sin($o)),_("uLightMix",_r);let Ht=l.glow??mt(o);_("uGlow",(Ht?.x??0)/A,(Ht?.y??0)/A,(Ht?.r??0)/A,Math.max(0,Ht?.amount??0)),_("uGlowHalo",Ht?.halo?Ht.halo.around==="blob"&&Qe?2:1:0,xe(Ht?.halo?.amount??0)),_("uGlowBlob",xe(Ht?.blob??1));let Oe=j.get(o),dn=l.lightOf&&l.lightOf!==o?j.get(l.lightOf):void 0;if(dn)Oe={...dn,x:dn.x+dn.sx-dn.bodyX-l.screenX,y:dn.y+dn.sy-l.screenY};else if(lt.on&&l.pointerLight!==!1){if(!Oe){let it=ce(o);Oe={glow:{x:0,v:0},x:0,y:0,press:!1,key:!1,free:!!it&&getComputedStyle(it).pointerEvents==="none",sx:0,sy:0,hx:0,hy:0,bodyX:0,blob:null,onBlob:!1},j.set(o,Oe)}Oe.sx=l.screenX+l.bodyX,Oe.sy=l.screenY,Oe.hx=l.hx,Oe.hy=l.hy,Oe.bodyX=l.bodyX,Oe.blob=Qe?{x:Qe.x,y:Qe.y,hx:Qe.hx,hy:Qe.hy}:null;let z=Oe.press||K.id!==-1&&Pe(o,Oe)&&D(o);z!==Oe.press&&(fe=!0,z&&(Oe.x=K.x-l.screenX,Oe.y=K.y-l.screenY,Oe.onBlob=Ve(Oe)&&(Math.abs(K.x-Oe.sx)>Oe.hx||Math.abs(K.y-Oe.sy)>Oe.hy))),Oe.press=z}let Vn=Oe?eo(Oe,l):null;Vn?_("uLight",Vn[0]/A,Vn[1]/A,Vn[2]/A,Vn[3]):_("uLight",0,0,1,0);let Qt=o.button===!0&&Gt.on?st.get(o):void 0,ao=Qt?Math.min(an,Qt.length/Dt):0;_("uNearCount",ao),ao&&_("uNearFade",Math.max(.01,Gt.lightFade));for(let z=0;z<ao;z++){let it=xn[z];for(let nt=0;nt<it.length;nt++){let pt=z*Dt+nt*4;_(it[nt],Qt[pt],Qt[pt+1],Qt[pt+2],Qt[pt+3])}_(Zt[z],Qt[z*Dt+Dt-2],Qt[z*Dt+Dt-1])}if(Me&&H.sent.length===rt.length&&rt.every((z,it)=>z===H.sent[it]))return;H.sent=rt.slice(),(r.width<be||r.height<ve)&&(r.width=Math.max(r.width,be),r.height=Math.max(r.height,ve)),t.viewport(0,0,be,ve),t.activeTexture(t.TEXTURE0),re&&Ge?re.held=B(re.back,Ge.back.canvas,!0,je):t.bindTexture(t.TEXTURE_2D,re?.back.tex??le.back),t.activeTexture(t.TEXTURE1),re&&Ge?.front&&$e?B(re.front,Ge.front.canvas,!1):t.bindTexture(t.TEXTURE_2D,$e&&re?.front.tex||le.front),Ee&&Tt?([Ee.pic,Ee.was]=[Ee.was,Ee.pic],t.activeTexture(t.TEXTURE5),B(Ee.next,k.canvas,!0)):Ee&&(t.activeTexture(Ee.since?t.TEXTURE5:t.TEXTURE2),B(Ee.since?Ee.next:Ee.pic,k.canvas,!0)),hn?.since&&(Wn>=1?y(hn):L(hn,Wn,be,ve)),t.activeTexture(t.TEXTURE2),t.bindTexture(t.TEXTURE_2D,hn?.pic.tex||le.back),At();let Yo=he&&!Qe?.material?Math.max(0,he.blur??0)*Math.min(1,Math.max(.05,yt.frostEdge??1))*ie:0,Xt=Yo>=Re.sigma&&4*l.hx*l.hy*ie*ie>=Re.area?Math.min(Re.most,Math.floor(Yo/Re.texel)):0,Ko=Xt>=2?Math.ceil(be/Xt)+1:0,jo=Xt>=2?Math.ceil(ve/Xt)+1:0;if(Xt>=2&&gt(Ko,jo)){let z=1/(Xt*Te.w),it=1/(Xt*Te.h);t.activeTexture(t.TEXTURE3),t.bindTexture(t.TEXTURE_2D,le.front),t.bindFramebuffer(t.FRAMEBUFFER,Te.fbo),t.invalidateFramebuffer(t.FRAMEBUFFER,[t.COLOR_ATTACHMENT0]),t.viewport(0,0,Ko,jo),t.uniform4f(se,1,Xt,z,it),t.drawArrays(t.TRIANGLES,0,3),t.bindFramebuffer(t.FRAMEBUFFER,null),t.viewport(0,0,be,ve),t.bindTexture(t.TEXTURE_2D,Te.tex),t.uniform4f(se,2,Xt,z,it),Se=2}else Se&&(t.uniform4f(se,0,1,0,0),Se=0);let ft=So(l,ie,be,ve,ao,!!Ht?.halo);ft&&(t.enable(t.SCISSOR_TEST),t.scissor(ft.x,ve-ft.y-ft.h,ft.w,ft.h)),t.drawArrays(t.TRIANGLES,0,3),o.ctx.clearRect(0,0,be,ve),ft?(t.disable(t.SCISSOR_TEST),o.ctx.drawImage(r,ft.x,r.height-ve+ft.y,ft.w,ft.h,ft.x,ft.y,ft.w,ft.h)):o.ctx.drawImage(r,0,r.height-ve,be,ve,0,0,be,ve),o.drawn?.()},ln=new Set,Rt=o=>{let s=!1;for(let g of[...ln])g(o)?s=!0:ln.delete(g);return s},un=!1,yn=0,oo=o=>{let s=yn?Math.min((o-yn)/1e3,.03333333333333333):.016666666666666666;yn=o,un=Rt(s),un?requestAnimationFrame(oo):yn=0},Sn=()=>{un||!ln.size||(un=!0,requestAnimationFrame(oo))},En=0,Rn=0,Un=o=>{if(En=0,Pt)return;let s=Rn?Math.min((o-Rn)/1e3,1/30):1/60;Rn=o;let g=It.matches,v=P.active&&!g?1:0,F=P.mix;P.mix+=(v-P.mix)*Math.min(1,s*6),Math.abs(P.mix-v)<.002&&(P.mix=v);let E=P.moved||P.mix!==F;P.moved=!1;let l=P.mix!==v;Z=we||l,Rt(s)&&(l=Z=!0);let H=Gt.on;if(!H&&st.size){for(let A of st.keys())A.near=void 0,A.dirty=!0;st.clear()}let Y=[],ie=!1,be=!1,ve=Ut;Ut=!1;for(let A of Xe){let he=A.step(s,g),Me=rn(A,s,g),re=he||Me,Ge=oe(A,s,g),$e=Ke(A,s,g),De=Ge||$e;(re||De)&&(l=Z=!0);let je=H&&A.button===!0;je&&A.visible!==Mn.has(A)&&(ve=!0);let Ze=$.delete(A);if(!A.visible)continue;let Je=A.repaint===!0;if(A.around==="changed"){let _e=X.get(A);_e&&ie?be=!0:(A.around=void 0,_e&&(ie=Ze=_e.due=!0))}if(re||De||A.dirty||Je||E||Ze){let _e=!(re||De||A.dirty||Je||E),Ee=A.dirty;A.dirty=!1,A.repaint=!1;let Tt=!(re||De||Ee||Je);je?Y.push({v:A,refresh:Ee,repaint:re||Ee||Je,kept:_e,lightOnly:Tt}):In(A,Ee,re||Ee||Je,void 0,_e,Tt)}}if(H&&(Y.length||ve)){let A=new Map;for(let re of Y)A.set(re.v,re.v.lens(re.refresh));let{changed:he,regrouped:Me}=wt(A);for(let re of Y)In(re.v,re.refresh,re.repaint||Me.has(re.v),A.get(re.v),re.kept,re.lightOnly&&!he.has(re.v)&&!Me.has(re.v));for(let re of he)re.visible&&!Y.some(Ge=>Ge.v===re)&&In(re,!1,Me.has(re),A.get(re))}if(fe&&(l=!0),fe=!1,l)for(let A of O)A.busy=!0;if(O.length=0,we=l,l)me();else{En||(Rn=0);let A=!1;for(let[he,Me]of X)Me.busy&&(Me.busy=!1,Me.due=!0,Me.at=0,he.repaint=!0,A=!0);A&&me()}($.size||be)&&me()},me=()=>{!En&&!Pt&&(En=requestAnimationFrame(Un))},ze=()=>{for(let o of Xe)o.dirty=!0;me()},vt=120,Ne={at:0,timer:0,boxes:new Set,beside:new Set},cn=()=>{let o=vt-(performance.now()-Ne.at);if(o>1){Ne.timer=window.setTimeout(cn,o);return}Ne.timer=0,Ne.boxes.clear();let s=!1;for(let g of Ne.beside)Xe.has(g)&&(g.around="changed",s=!0);Ne.beside.clear(),s&&me()};window.addEventListener("scroll",o=>{let s=o.target instanceof Element?o.target:null;if(!(!s||!X.size)){if(!Ne.boxes.has(s)){Ne.boxes.add(s);let g;for(let[v,F]of X){if(!v.visible||!F.w||Ne.beside.has(v)||s.contains(v.canvas))continue;g??=s.getBoundingClientRect();let E=v.canvas.getBoundingClientRect();g.right>E.left-F.reach&&g.left<E.right+F.reach&&g.bottom>E.top-F.reach&&g.top<E.bottom+F.reach&&(Ne.beside.add(v),v.around="moving")}}Ne.at=o.timeStamp,Ne.timer||(Ne.timer=window.setTimeout(cn,vt))}},{passive:!0,capture:!0}),window.addEventListener("pointermove",o=>{o.pointerType==="mouse"&&(P.x=o.clientX,P.y=o.clientY,P.active=!0,P.moved=!0,me())},{passive:!0}),document.documentElement.addEventListener("pointerleave",()=>{P.active=!1,P.moved=!0,me()}),window.addEventListener("pointerdown",o=>{if(!Ie.on||o.button!==0||It.matches||!(o.target instanceof Node)||Fo.has(o))return;let s=null,g=null;for(let E of Xe){let l=ce(E);if(!(E.pull!==!0||!l||!l.contains(o.target)||l.matches(':disabled, [data-disabled], [aria-disabled="true"]'))){if(Ue.get(E)?.by)return;(!g||g.contains(l))&&(s=E,g=l)}}if(!s||!g)return;let v=at(s);if(!v.moved){let E=getComputedStyle(g).translate;v.own=!E||E==="none"?null:E.split(" ")}let F=bt(g,v);v.by={id:o.pointerId,x:o.clientX,y:o.clientY,nowX:o.clientX,nowY:o.clientY,cx:F.x,cy:F.y,lastX:F.x,lastY:F.y,size:Math.max(g.offsetWidth,g.offsetHeight)},v.driftX=v.driftY=0,s.held=!0,me()},{passive:!0,capture:!0}),window.addEventListener("pointermove",o=>{for(let s of Ue.values())s.by?.id===o.pointerId&&(s.by.nowX=o.clientX,s.by.nowY=o.clientY,me())},{passive:!0,capture:!0});let _n=o=>{for(let[s,g]of Ue)g.by?.id===o.pointerId&&(ht(s,g),me())};window.addEventListener("pointerup",_n,{passive:!0,capture:!0}),window.addEventListener("pointercancel",_n,{passive:!0,capture:!0});let xt=()=>{P.moved=!0,me()};window.addEventListener("pointermove",o=>{!lt.on||o.pointerId!==K.id||(K.x=o.clientX,K.y=o.clientY,K.over=o.target,xt())},{passive:!0,capture:!0}),window.addEventListener("pointerdown",o=>{!lt.on||o.button!==0||Fo.has(o)||(K.x=o.clientX,K.y=o.clientY,K.over=o.target,K.id=o.pointerId,xt())},{passive:!0,capture:!0});let Mt=o=>{if(o.pointerId===K.id){K.id=-1;for(let s of j.values())s.press=!1;xt()}};window.addEventListener("pointerup",Mt,{passive:!0,capture:!0}),window.addEventListener("pointercancel",Mt,{passive:!0,capture:!0}),window.addEventListener("pointerdown",o=>{if(o.button!==0||Fo.has(o)||!(o.target instanceof Node))return;let s=o.target instanceof Element?o.target.closest(ue):null,g=s&&!s.matches('[data-disabled], [aria-disabled="true"]')?s:null,v=null,F=null;for(let l of Xe){let H=ce(l);!H||H.matches(':disabled, [data-disabled], [aria-disabled="true"]')||(l.button===!0?!(l.pressArea??H).contains(o.target):!g||l.choices===!1||!l.visible||!H.contains(g))||(!F||F.contains(H))&&(v=l,F=H)}let E=v&&Be(v,o.clientX,o.clientY,v.button===!0?void 0:g??void 0);E&&(E.by=o.pointerId)},{passive:!0,capture:!0});let _t=o=>{for(let s of ge.values())s.by===o.pointerId&&(s.by=-1,me())};window.addEventListener("pointerup",_t,{passive:!0,capture:!0}),window.addEventListener("pointercancel",_t,{passive:!0,capture:!0});let Tn=o=>{if(o.key!==" "&&o.key!=="Enter")return;let s=o.type==="keydown";if(s&&o.repeat)return;if(!s){for(let H of ge.values())H.key=!1;return me()}let g=document.activeElement;if(!g)return;let v=g.closest(ue),F=v&&!v.matches('[data-disabled], [aria-disabled="true"]')?v:null,E=null,l=null;for(let H of Xe){let Y=ce(H);if(!(!Y||Y.matches(':disabled, [data-disabled], [aria-disabled="true"]')))if(H.button===!0){if(!g.contains(H.canvas))continue;let ie=Be(H);ie&&(ie.key=!0)}else F&&H.choices!==!1&&H.visible&&Y.contains(F)&&(!l||l.contains(Y))&&(E=H,l=Y)}if(E&&F){let H=F.getBoundingClientRect(),Y=Be(E,H.left+H.width/2,H.top+H.height/2,F);Y&&(Y.key=!0)}me()};window.addEventListener("keydown",Tn,!0),window.addEventListener("keyup",Tn,!0),window.addEventListener("focusout",()=>{for(let o of ge.values())o.key=!1;me()},!0);let kn=o=>{if(o.key!==" "&&o.key!=="Enter")return;let s=o.type==="keydown";if(s&&(!lt.on||o.repeat))return;let g=document.activeElement;for(let[v,F]of j){let E=s&&!F.free&&!!g&&g.contains(v.canvas);E&&!F.key&&!F.press&&(F.x=F.bodyX,F.y=0),F.key=E}me()};return window.addEventListener("keydown",kn,!0),window.addEventListener("keyup",kn,!0),window.addEventListener("focusout",()=>{for(let o of j.values())o.key=!1;me()},!0),new MutationObserver(ze).observe(document.documentElement,{attributes:!0,attributeFilter:["class","data-theme","style"]}),new MutationObserver(ze).observe(document.body,{attributes:!0,attributeFilter:["data-theme"],subtree:!0}),window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change",ze),window.addEventListener("resize",ze,{passive:!0}),r.addEventListener("webglcontextlost",()=>{Pt=!0;for(let o of Xe)o.lost(),o.ctx.clearRect(0,0,o.canvas.width,o.canvas.height);for(let[o,s]of Ue){let g=ce(o);o.held=!1,g&&s.moved&&(g.style.translate=""),g&&s.scaled&&(g.style.scale="")}Ue.clear(),Sn(),Yn=void 0}),{add:o=>{Xe.add(o),Ut=!0,me()},remove:o=>{Xe.delete(o),j.delete(o),ge.delete(o),o.button===!0&&(Ut=!0,me()),st.delete(o),Mn.delete(o),o.near=void 0;let s=Ue.get(o);if(s){Ue.delete(o),o.held=!1;let F=ce(o);F&&s.moved&&(F.style.translate=""),F&&s.scaled&&(F.style.scale="")}let g=X.get(o);g&&(X.delete(o),$.delete(o),clearTimeout(g.timer),t.deleteTexture(g.pic.tex),t.deleteTexture(g.was.tex),t.deleteTexture(g.next.tex));let v=x.get(o);v&&(x.delete(o),t.deleteTexture(v.back.tex),t.deleteTexture(v.front.tex))},wake:me,light:(o,s)=>{o.button===!0||s?.press?Be(o,void 0,void 0,void 0,s?.on,s?.press===!0&&o.button!==!0,s?.brief):Be(o,void 0,void 0,s?.on??ce(o)??void 0,void 0,!1,s?.brief)},lit:o=>(ge.get(o)?.glow.x??0)>.004||(j.get(o)?.glow.x??0)>.004,drive:o=>(ln.add(o),Pt?Sn():me(),()=>void ln.delete(o)),resolveColor:on}}var Yn;function go(){return typeof window>"u"?null:(Yn===void 0&&(Yn=na()),Yn)}var bo,Kn=n=>bo.s[bo.i++]??={current:n},jn=(n,r)=>{let t=bo,a=t.i++,e=t.s[a];(!e||r.some((f,i)=>f!==e.d[i]))&&t.q.push(()=>{e?.c?.(),t.s[a]={d:r,c:n()}})};var Zn=(n,r)=>({type:n,props:r});function zo(n,r){let t={s:[],i:0,q:[]},a;return e=>{bo=t,t.i=0,t.q=[];let f=n(e);if(f.type==="f"&&(f=f.props.children),!a){a=document.createElement("canvas"),a.setAttribute("aria-hidden","true");for(let i in f.props.style)a.style[i]=f.props.style[i];f.props.ref.current=a,r.append(a)}t.q.forEach(i=>i())}}var vr=()=>{};/*! Liquid Glass UI, (c) 2026 Bilal Abdullah Gürşen, MIT: github.com/bilalgursen/liquid-glass at eb79ea7. Licence: public/licences/liquid-glass.txt */var oa=["TopLeft","TopRight","BottomRight","BottomLeft"];function Mr(n,r,t){let a=n.borderRadius;if(a&&!a.includes("%")&&!a.includes(" ")&&!a.includes("/"))return Math.min(parseFloat(a)||0,r/2,t/2);let e=n.borderTopLeftRadius;return!e.includes("%")&&!e.includes(" ")&&e===n.borderTopRightRadius&&e===n.borderBottomRightRadius&&e===n.borderBottomLeftRadius?Math.min(parseFloat(e)||0,r/2,t/2):oa.map(f=>{let[i="0",w=i]=n[`border${f}Radius`].split(" ");return{x:Math.max(0,gn(i,r)),y:Math.max(0,gn(w,t))}})}var Cr=n=>typeof n=="number"?n>0:n.some(r=>r.x>0&&r.y>0),ra=(n,r)=>typeof n=="number"?Math.max(0,n-r):n.map(t=>({x:Math.max(0,t.x-r),y:Math.max(0,t.y-r)})),Jn=n=>!!n&&n!=="transparent"&&!/rgba\(.*,\s*0\)$/.test(n)&&!/\/\s*0\)$/.test(n);function jt(n,r){let t=[],a=0,e=0;for(let f=0;f<n.length;f++){let i=n[f];i==="("?a++:i===")"?a--:i===r&&a===0&&(t.push(n.slice(e,f)),e=f+1)}return t.push(n.slice(e)),t.map(f=>f.trim()).filter(Boolean)}var gn=(n,r)=>n.endsWith("%")?r*parseFloat(n)/100:parseFloat(n)||0;function Dn(n,r){if(!n)return r/2;let t=/^calc\(([-\d.]+)% ([+-]) ([\d.]+)px\)$/.exec(n);return t?r*Number(t[1])/100+(t[2]==="-"?-1:1)*Number(t[3]):/^-?[\d.]/.test(n)?gn(n,r):n==="left"||n==="top"?0:n==="right"||n==="bottom"?r:r/2}function Io(n,r,t){let[a,e,f,i]=jt(n," ");return i?[a==="right"?r-Dn(e,r):Dn(e,r),f==="bottom"?t-Dn(i,t):Dn(i,t)]:((a==="top"||a==="bottom"||e==="left"||e==="right")&&([a,e]=[e,a]),[Dn(a,r),Dn(e,t)])}var yr=new WeakMap;function Nn(n,r=""){let t=yr.get(n);if(t&&t.key===r)return t.ok;let a=!1;try{let e=document.createElement("canvas");e.width=e.height=1;let f=e.getContext("2d",{willReadFrequently:!0});f&&(f.drawImage(n,0,0,1,1),f.getImageData(0,0,1,1),a=!0)}catch{}return yr.set(n,{key:r,ok:a}),a}var No=new WeakMap;function Uo(n,r){if(n.complete)return n.naturalWidth>0;if(!r)return!1;let t=No.get(n);if(!t){let a=t=new Set;No.set(n,a),n.addEventListener("load",()=>{No.delete(n),a.forEach(e=>e())},{once:!0})}return t.add(r),!1}var aa=n=>{try{let r=new URL(n,location.href);return r.protocol==="data:"||r.protocol==="blob:"||r.origin===location.origin}catch{return!1}},xo=new Map;function Ar(n){let r=xo.get(n);return r||(xo.size>200&&xo.clear(),r=new Image,aa(n)||(r.crossOrigin="anonymous"),r.decoding="async",r.src=n,xo.set(n,r)),r}function Sr(n,r,t,a,e,f,i){let w=i.objectFit,S=e.w,u=e.h;if(w!=="fill"){let B=Math.min(e.w/t,e.h/a),G=w==="cover"?Math.max(e.w/t,e.h/a):w==="none"?1:w==="scale-down"?Math.min(1,B):B;S=t*G,u=a*G}let[p,b]=Io(i.objectPosition,e.w-S,e.h-u),R=Cr(f)||S>e.w+.5||u>e.h+.5;R&&(n.save(),n.beginPath(),n.roundRect(e.x,e.y,e.w,e.h,f),n.clip()),n.drawImage(r,e.x+p,e.y+b,S,u),R&&n.restore()}var Er=new WeakMap,Rr=!1;function sa(n,r,t,a,e,f){if(Rr)return;let i=`${t}|${f}|${Math.round(a.w)}x${Math.round(a.h)}`,w=Er.get(r);if(!w||w.key!==i){let S=r.cloneNode(!0),u=[r,...r.querySelectorAll("*")],p=[S,...S.querySelectorAll("*")];u.forEach((R,B)=>{let G=getComputedStyle(R),ee=p[B];ee.removeAttribute("class"),ee.style.fill=G.fill,ee.style.stroke=G.stroke,ee.style.animation="none"}),S.setAttribute("xmlns","http://www.w3.org/2000/svg"),S.setAttribute("width",String(a.w)),S.setAttribute("height",String(a.h)),S.style.color=t;let b=new Image;b.src=`data:image/svg+xml;charset=utf-8,${encodeURIComponent(new XMLSerializer().serializeToString(S))}`,w={key:i,image:b},Er.set(r,w)}Uo(w.image,e)&&(Nn(w.image)?n.drawImage(w.image,a.x,a.y,a.w,a.h):Rr=!0)}function Tr(n,r){let t=[];for(let a of n){let e=jt(a," "),f=[];for(;e.length&&/^-?[\d.]+(%|px)$/.test(e[e.length-1]);)f.unshift(e.pop());if(!e.length)continue;let i=e.join(" ").replace(/currentcolor/gi,r);f.length||t.push({color:i,at:null,px:!1});for(let w of f)t.push({color:i,at:parseFloat(w),px:w.endsWith("px")})}return t.length>1?t:null}function Pr(n,r){let t=/^url\((['"]?)(.*)\1\)$/.exec(n);if(t)return{kind:"url",src:t[2]};let a=/^(repeating-)?(linear|radial)-gradient\(([\s\S]*)\)$/.exec(n);if(!a)return null;let e=!!a[1],f=jt(a[3],","),i=f[0]??"",w=i.replace(/\bin\s+[\w-]+(\s+\w+\s+hue)?/i,"").trim(),S=w===""&&i!=="";if(a[2]==="linear"){let G=Math.PI,ee="",J=S;if(/^to\s/.test(w)){let M=/top/.test(w)?"t":/bottom/.test(w)?"b":"",c=/left/.test(w)?"l":/right/.test(w)?"r":"";M&&c?ee=M+c:G={t:0,r:Math.PI/2,b:Math.PI,l:Math.PI*1.5}[M||c]??Math.PI,J=!0}else if(/^-?[\d.]+(deg|grad|rad|turn)$/.test(w)){let M=parseFloat(w);G=w.endsWith("turn")?M*Math.PI*2:w.endsWith("grad")?M*Math.PI/200:w.endsWith("rad")?M:M*Math.PI/180,J=!0}let te=Tr(J?f.slice(1):f,r);return te&&{kind:"linear",repeating:e,stops:te,angle:G,corner:ee}}let u=S||/^(circle|ellipse|closest-|farthest-|at\s|-?[\d.]+(px|%))/.test(w),[p="",b="center"]=u?w.split(/\s*\bat\s+/):[],R=p.match(/-?[\d.]+(px|%)/g)??[],B=Tr(u?f.slice(1):f,r);return B&&{kind:"radial",repeating:e,stops:B,circle:/circle/.test(p)||R.length===1,extent:/(closest|farthest)-(side|corner)/.exec(p)?.[0]??"farthest-corner",size:R,at:b}}var wo=new Map;function ia(n){let r=n.backgroundImage,t=/currentcolor/i.test(r)?`${r}|${n.color}`:r,a=wo.get(t);return a||(wo.size>300&&wo.clear(),a=jt(r,",").map(e=>Pr(e,n.color)),wo.set(t,a)),a}function kr(n){let r=/^rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)/.exec(n);if(r)return`rgba(${r[1]}, ${r[2]}, ${r[3]}, 0)`;let t=/^([a-z-]+\([^/)]+?)\s*(\/[^)]*)?\)$/.exec(n);return t?`${t[1]} / 0)`:n}function Br(n,r,t,a=1){let e=n.map(p=>p.at===null?null:p.px?p.at/Math.max(r,1e-6):p.at/100);e[0]===null&&(e[0]=0),e[e.length-1]===null&&(e[e.length-1]=1);for(let p=1;p<e.length;p++){if(e[p]===null){let b=p;for(;e[b]===null;)b++;let R=e[p-1],B=Math.max(e[b],R);for(let G=p;G<b;G++)e[G]=R+(B-R)*(G-p+1)/(b-p+1)}e[p]=Math.max(e[p],e[p-1])}let f=[];n.forEach((p,b)=>{let R=e[b],B=n[b-1],G=n[b+1],ee=!Jn(p.color),J=ee&&!!B&&Jn(B.color),te=ee&&!!G&&Jn(G.color);J&&f.push([R,kr(B.color)]),te&&f.push([R,kr(G.color)]),!J&&!te&&f.push([R,p.color])});let i=f[0][0],w=f[f.length-1][0],S=w-i;if(t&&S>1e-4){let p=Math.floor(-i/S),b=Math.ceil((a-i)/S)-p;if(b>200)return null;let R=f;f=[];for(let B=p;B<p+b;B++)for(let[G,ee]of R)f.push([G+B*S,ee]);i+=p*S,w=i+b*S}let u=Math.max(w-i,.02/Math.max(r,1e-6));return{from:i,to:i+u,stops:f.map(([p,b])=>[Math.min(1,Math.max(0,(p-i)/u)),b])}}function Fr(n,r,t,a){if(r.kind==="linear"){let G=r.angle;if(r.corner){let m=Math.atan2(a,t);G={tr:m,br:Math.PI-m,bl:Math.PI+m,tl:-m}[r.corner]??m}let ee=Math.sin(G),J=Math.cos(G),te=Math.abs(t*ee)+Math.abs(a*J),M=Br(r.stops,te,r.repeating);if(!M)return;let c=m=>t/2+ee*te*(m-.5),h=m=>a/2-J*te*(m-.5),d=n.createLinearGradient(c(M.from),h(M.from),c(M.to),h(M.to));for(let[m,x]of M.stops)d.addColorStop(m,x);n.fillStyle=d,n.fillRect(0,0,t,a);return}let[e,f]=Io(r.at,t,a),i=[Math.abs(e),Math.abs(t-e)],w=[Math.abs(f),Math.abs(a-f)],S=r.extent.startsWith("closest")?Math.min:Math.max,u=S(...i),p=S(...w);if(r.size.length?(u=gn(r.size[0],t),p=r.size[1]?gn(r.size[1],a):u):r.circle?u=p=r.extent.endsWith("corner")?Math.hypot(u,p):S(u,p):r.extent.endsWith("corner")&&(u*=Math.SQRT2,p*=Math.SQRT2),u<.01||p<.01)return;let b=Br(r.stops,u,r.repeating,Math.hypot(Math.max(...i)/u,Math.max(...w)/p));if(!b)return;let R=Math.max(0,u*b.from),B=n.createRadialGradient(0,0,R,0,0,Math.max(u*b.to,R+.001));for(let[G,ee]of b.stops)B.addColorStop(G,ee);n.save(),n.translate(e,f),n.scale(1,p/u),n.fillStyle=B,n.fillRect(-e,-f*u/p,t,a*u/p),n.restore()}function la(n,r,t,a,e){let f=ia(r),i=jt(r.backgroundSize,","),w=jt(r.backgroundPosition,","),S=jt(r.backgroundRepeat,",");for(let u=f.length-1;u>=0;u--){let p=f[u];if(!p)continue;let b=null,R=t.w,B=t.h;if(p.kind==="url"){if(b=Ar(p.src),!Uo(b,e)||!Nn(b))continue;R=b.naturalWidth,B=b.naturalHeight}let G=i[u%i.length]??"auto";if(G==="cover"||G==="contain"){let $=(G==="cover"?Math.max:Math.min)(t.w/R,t.h/B);R*=$,B*=$}else{let[$="auto",ne="auto"]=jt(G," "),pe=R/B;$!=="auto"&&(R=gn($,t.w)),ne!=="auto"&&(B=gn(ne,t.h)),b&&$!=="auto"&&ne==="auto"&&(B=R/pe),b&&$==="auto"&&ne!=="auto"&&(R=B*pe)}if(!(R>=.5&&B>=.5))continue;let[ee,J]=Io(w[u%w.length]??"0% 0%",t.w-R,t.h-B),te=S[u%S.length]??"repeat",[M,c=M]=te.split(" "),h=te!=="repeat-y"&&M!=="no-repeat",d=te!=="repeat-x"&&c!=="no-repeat",m=t.x+ee,x=t.y+J,k=h?Math.floor((a.x-m)/R):0,O=h?Math.floor((a.x+a.w-m-.01)/R):0,X=d?Math.floor((a.y-x)/B):0,V=d?Math.floor((a.y+a.h-x-.01)/B):0;if(!((O-k+1)*(V-X+1)>400))try{for(let $=X;$<=V;$++)for(let ne=k;ne<=O;ne++)n.save(),n.translate(m+ne*R,x+$*B),b?n.drawImage(b,0,0,R,B):Fr(n,p,R,B),n.restore()}catch{n.restore()}}}function ua(n,r,t,a,e,f,i,w){let S=r.textContent??"",u=S.replace(/\s+/g," ").trim();if(!u)return;w.selectNodeContents(r);let p=[...w.getClientRects()].filter(c=>c.width>.5);if(!p.some(i))return;let b=t.textTransform;b==="uppercase"?u=u.toLocaleUpperCase(f):b==="lowercase"?u=u.toLocaleLowerCase(f):b==="capitalize"&&(u=u.replace(/(^|\s)(\S)/g,(c,h,d)=>h+d.toUpperCase()));let R=t.direction==="rtl";n.font=`${t.fontStyle} ${t.fontWeight} ${t.fontSize} ${t.fontFamily}`,"letterSpacing"in n&&(n.letterSpacing=t.letterSpacing==="normal"?"0px":t.letterSpacing),n.direction=R?"rtl":"ltr",n.textAlign="left",n.fillStyle=t.color,n.textBaseline="alphabetic";let B=n.measureText("Hg\u0130\u015F"),G=B.fontBoundingBoxAscent,ee=B.fontBoundingBoxDescent,J=n.measureText(" ").width,te=u.split(" "),M=0;p.forEach((c,h)=>{let d="";if(h===p.length-1)d=te.slice(M).join(" ");else for(;M<te.length;){let k=d?`${d} ${te[M]}`:te[M];if(d&&n.measureText(k).width>c.width+1)break;d=k,M++}if(!d||!i(c))return;let m=h===0&&!R&&/^\s/.test(S)&&c.width-n.measureText(d).width>J*.5?J:0,x=c.top-e+(c.height-(G+ee))/2+G;n.fillText(d,c.left-a+m,x)})}var Kt;function ca(n,r,t,a){let e=n.getTransform(),f=e.a,i=e.d,w=Math.max(0,Math.floor(r.x*f+e.e)),S=Math.max(0,Math.floor(r.y*i+e.f)),u=Math.min(n.canvas.width,Math.ceil((r.x+r.w)*f+e.e))-w,p=Math.min(n.canvas.height,Math.ceil((r.y+r.h)*i+e.f))-S;if(u<1||p<1)return;let b=Math.ceil(a*f*3);Kt??=document.createElement("canvas"),Kt.width=u+2*b,Kt.height=p+2*b;let R=Kt.getContext("2d");R&&(R.imageSmoothingEnabled=!1,R.drawImage(n.canvas,w,S,u,p,b,b,u,p),R.drawImage(Kt,b,b,1,p,0,b,b,p),R.drawImage(Kt,b+u-1,b,1,p,b+u,b,b,p),R.drawImage(Kt,0,b,u+2*b,1,0,0,u+2*b,b),R.drawImage(Kt,0,b+p-1,u+2*b,1,0,b+p,u+2*b,b),n.save(),n.beginPath(),n.roundRect(r.x,r.y,r.w,r.h,t),n.clip(),n.setTransform(1,0,0,1,0,0),n.globalAlpha=1,n.clearRect(w,S,u,p),n.filter=`blur(${a*f}px)`,n.drawImage(Kt,w-b,S-b),n.restore())}function ha(n,r){let t=n.maskImage||n.webkitMaskImage;if(!t||t==="none"||!t.includes("gradient(")||jt(t,",").length!==1)return null;let a=n.maskSize||"auto",e=n.maskPosition||"0% 0%";if(a!=="auto"&&a!=="auto auto"||!/^(0%|0px) (0%|0px)$/.test(e))return null;let i=/gradient\(\s*(to\s+(left|right)\s*,|(90|270|-90)deg)/.test(t)?r.w:r.h,w=t.replace(/calc\(\s*(-?[\d.]+)%\s*([+-])\s*([\d.]+)px\s*\)/g,(u,p,b,R)=>`${i*Number(p)/100+(b==="-"?-1:1)*Number(R)}px`);if(w.includes("calc("))return null;let S=Pr(w,n.color);return S&&S.kind!=="url"?S:null}var da=[],Go=0;function fa(n,r,t,a){let e=n.getTransform(),f=Math.max(0,Math.floor(r.x*e.a+e.e)),i=Math.max(0,Math.floor(r.y*e.d+e.f)),w=Math.min(n.canvas.width,Math.ceil((r.x+r.w)*e.a+e.e))-f,S=Math.min(n.canvas.height,Math.ceil((r.y+r.h)*e.d+e.f))-i;if(w<1||S<1)return;let u=da[Go]??=[document.createElement("canvas"),document.createElement("canvas")],p=u.map(B=>(B.width=w,B.height=S,B.getContext("2d"))),[b,R]=p;if(!b||!R)return void a();b.drawImage(n.canvas,f,i,w,S,0,0,w,S),n.save(),n.beginPath(),n.rect(r.x,r.y,r.w,r.h),n.clip(),Go++;try{a()}finally{Go--,n.restore()}R.drawImage(n.canvas,f,i,w,S,0,0,w,S);try{for(let[B,G]of[[b,"destination-out"],[R,"destination-in"]])B.globalCompositeOperation=G,B.setTransform(e.a,0,0,e.d,e.e-f+r.x*e.a,e.f-i+r.y*e.d),Fr(B,t,r.w,r.h),B.setTransform(1,0,0,1,0,0),B.globalCompositeOperation="source-over"}catch{return}n.save(),n.setTransform(1,0,0,1,0,0),n.globalAlpha=1,n.filter="none",n.clearRect(f,i,w,S),n.drawImage(u[0],f,i),n.globalCompositeOperation="lighter",n.drawImage(u[1],f,i),n.restore()}function ma(n,r){let t=n.position!=="static",a=(t||r)&&n.zIndex!=="auto"&&parseInt(n.zIndex,10)||0;return a?[a<0?0:3,a]:[t||n.opacity!=="1"||n.transform!=="none"||n.filter!=="none"||n.isolation==="isolate"||(n.backdropFilter||"none")!=="none"?2:1,0]}function pa(n,r){if(!n||n==="none")return null;let t=/^path\((?:[a-z-]+\s*,\s*)?["'](.*)["']\)$/s.exec(n);if(t){let ee=new Path2D;return ee.addPath(new Path2D(t[1]),new DOMMatrix().translate(r.x,r.y)),ee}let a=/^inset\((.*)\)$/s.exec(n);if(!a)return null;let[e,f=""]=a[1].split(/\s+round\s+/),i=(ee,J)=>ee.endsWith("%")?parseFloat(ee)/100*J:parseFloat(ee)||0,w=e.trim().split(/\s+/),S=i(w[0],r.h),u=i(w[1]??w[0],r.w),p=i(w[2]??w[0],r.h),b=i(w[3]??w[1]??w[0],r.w),R=Math.max(0,r.w-b-u),B=Math.max(0,r.h-S-p),G=new Path2D;return G.roundRect(r.x+b,r.y+S,R,B,Math.min(f?i(f.trim().split(/\s+/)[0],Math.min(R,B)):0,R/2,B/2)),G}var ga=["Top","Right","Bottom","Left"],zn=(n,r)=>[2*n[0]-r[0],2*n[1]-r[1]],Lr=n=>n.width<=0||n.height<=0||n.width<=1&&n.height<=1,Oo;function ba(n){if(Oo?.of===n)return Oo.is;let r;try{r=Intl.getCanonicalLocales(n)[0]}catch{}return Oo={of:n,is:r},r}function xa(n,r,t){let{origin:a,region:e,pinnedIn:f,skip:i,onStale:w,cacheKey:S=document.documentElement.className,found:u}=t,p=a.left,b=a.top,R=[],B=c=>!e||c.right>e.left&&c.left<e.right&&c.bottom>e.top&&c.top<e.bottom,G=ba(document.documentElement.lang),ee=document.createRange(),J=(c,h,d=!1,m=getComputedStyle(c),x)=>{if(i?.(c))return;let k=m.display;if(k==="none"||m.visibility==="hidden")return;let O=h*Number(m.opacity);if(O<.01)return;let X=d||c===r?"":m.position;if(X==="fixed"||X==="sticky"){R.push({element:c,opacity:h}),u?.pinned.push(c);return}let V=()=>{let T=/flex|grid/.test(k),C=[];if(m.contentVisibility==="hidden")return;let N=c instanceof HTMLDetailsElement&&!c.open?c.querySelector(":scope > summary"):void 0;for(let I of c.childNodes){if(N!==void 0&&I!==N)continue;if(!(I instanceof Element)){C.push({node:I,childStyle:null,layer:1,z:0});continue}let U=getComputedStyle(I),q,y=U.position;if(y!=="fixed"&&y!=="sticky"&&U.display!=="contents"&&(q=I.getBoundingClientRect(),Lr(q)||!B(q)))continue;let[L,W]=ma(U,T);C.push({node:I,childStyle:U,layer:L,z:W,rect:q})}C.sort((I,U)=>I.layer-U.layer||I.z-U.z);for(let{node:I,childStyle:U,rect:q}of C)U?J(I,O,!1,U,q):I.nodeType===Node.TEXT_NODE&&(n.globalAlpha=O,ua(n,I,m,p,b,G,B,ee))};if(k==="contents"){V();return}let $=x??c.getBoundingClientRect();if(Lr($)||!B($))return;if(u){if(d)u.touched=!0;else if(!u.loose){let T=c.style;u.loose=m.animationName!=="none"||m.backgroundImage!=="none"&&m.backgroundAttachment.includes("fixed")||!!T&&!!(T.transform||T.translate||T.rotate||T.scale)}}let ne={x:$.left-p,y:$.top-b,w:$.width,h:$.height},pe=pa(m.clipPath,ne);pe&&(n.save(),n.clip(pe));try{let T=ha(m,ne);T?fa(n,ne,T,()=>M(c,m,$,ne,O,V,k==="inline")):M(c,m,$,ne,O,V,k==="inline")}finally{pe&&n.restore()}},te=(c,h,d)=>{let m=c.backgroundClip!=="text",x=m?c.backgroundColor:"";if(m&&Jn(x)&&(n.beginPath(),n.roundRect(h.x,h.y,h.w,h.h,d()),n.fillStyle=x,n.fill()),m&&c.backgroundImage!=="none"){let k={...h};e&&(k.x=Math.max(h.x,e.left-p),k.y=Math.max(h.y,e.top-b),k.w=Math.min(h.x+h.w,e.right-p)-k.x,k.h=Math.min(h.y+h.h,e.bottom-b)-k.y);let O=c.backgroundAttachment.includes("fixed")?{x:-p,y:-b,w:innerWidth,h:innerHeight}:h;n.save(),n.beginPath(),n.roundRect(h.x,h.y,h.w,h.h,d()),n.clip(),la(n,c,O,k,w),n.restore()}if(c.borderWidth!=="0px"){let k=ga.map(C=>({width:parseFloat(c[`border${C}Width`])||0,line:c[`border${C}Style`],color:c[`border${C}Color`]})),[O,X,V,$]=k.map(C=>C.width),ne=k.every(C=>C.width===O&&C.line===k[0].line&&C.color===k[0].color),pe=[[h.x,h.y],[h.x+h.w,h.y],[h.x+h.w,h.y+h.h],[h.x,h.y+h.h]],T=[[h.x+$,h.y+O],[h.x+h.w-X,h.y+O],[h.x+h.w-X,h.y+h.h-V],[h.x+$,h.y+h.h-V]];k.forEach(({width:C,line:N,color:I},U)=>{if(!(!(C>0)||N==="none"||!Jn(I)||ne&&U>0)){if(n.save(),n.beginPath(),ne)n.roundRect(h.x+C/2,h.y+C/2,h.w-C,h.h-C,ra(d(),C/2));else{let[q,y,L,W]=[pe[U],pe[(U+1)%4],T[(U+1)%4],T[U]];Cr(d())&&(n.roundRect(h.x,h.y,h.w,h.h,d()),n.clip(),n.beginPath());for(let[we,le]of[zn(q,W),zn(y,L),zn(L,y),zn(W,q)])n.lineTo(we,le);n.clip(),n.beginPath();let Q=[(q[0]+W[0])/2,(q[1]+W[1])/2],Z=[(y[0]+L[0])/2,(y[1]+L[1])/2];n.moveTo(...zn(Q,Z)),n.lineTo(...zn(Z,Q))}n.lineWidth=C,n.strokeStyle=I,n.setLineDash(N==="dashed"?[4,3]:[]),n.stroke(),n.restore()}})}},M=(c,h,d,m,x,k,O)=>{let X,V=()=>X??=Mr(h,d.width,d.height),$=/blur\(([\d.]+)px\)/.exec(h.backdropFilter);$&&ca(n,m,V(),Number($[1])),n.globalAlpha=x;let ne=O?c.getClientRects():void 0;if(ne&&ne.length>1){let T=(h.boxDecorationBreak||h.getPropertyValue("-webkit-box-decoration-break"))==="clone",C=h.direction==="rtl",N=0;for(let U of ne)N+=U.width;let I=0;for(let U of ne){let q={x:U.left-p,y:U.top-b,w:U.width,h:U.height};n.save(),n.beginPath(),n.rect(q.x,q.y,q.w,q.h),n.clip(),T||(q.x-=C?N-I-U.width:I,q.w=N),I+=U.width;let y;te(h,q,()=>y??=Mr(h,q.w,q.h)),n.restore()}}else te(h,m,V);if(c instanceof SVGSVGElement){sa(n,c,h.color,m,w,S);return}if(c instanceof HTMLCanvasElement){c.width&&c.height&&Nn(c)&&n.drawImage(c,m.x,m.y,m.w,m.h);return}if(c instanceof HTMLImageElement){let T=c.currentSrc||c.src;if(!T)return;let C=c.complete&&c.naturalWidth&&Nn(c,T)?c:Ar(T);Uo(C,w)&&Nn(C,T)&&Sr(n,C,C.naturalWidth,C.naturalHeight,m,V(),h);return}if(c instanceof HTMLVideoElement){c.readyState>=2&&c.videoWidth&&Nn(c,c.currentSrc)&&Sr(n,c,c.videoWidth,c.videoHeight,m,V(),h);return}let pe=c!==r&&h.overflow!=="visible"&&c!==document.body&&c!==document.documentElement;pe&&(n.save(),n.beginPath(),n.roundRect(m.x,m.y,m.w,m.h,V()),n.clip()),k(),pe&&n.restore()};J(r,1);for(let c=0;c<R.length;c++){if(f){let h=R[c].element.getBoundingClientRect();if(!(h.right>f.left&&h.left<f.right&&h.bottom>f.top&&h.top<f.bottom))continue}J(R[c].element,R[c].opacity,!0)}n.globalAlpha=1}function Dr(n,r,t,a,e){xa(n,r,{...e,origin:t,region:{left:t.left-a,top:t.top-a,right:t.left+t.width+a,bottom:t.top+t.height+a}})}function vo(n,r){let t=n&&getComputedStyle(n).getPropertyValue("--under").trim(),a=[];t&&a.push(r(t));for(let f=n;f&&!(a.length&&a[a.length-1][3]>.99);f=f.parentElement){let i=r(getComputedStyle(f).backgroundColor);i[3]>0&&a.push(i)}let e=getComputedStyle(document.documentElement).colorScheme.includes("dark");return a.reduceRight((f,i)=>[0,1,2].map(w=>f[w]+(i[w]-f[w])*i[3]),e?[0,0,0]:[1,1,1])}/*! Liquid Glass UI, (c) 2026 Bilal Abdullah Gürşen, MIT: github.com/bilalgursen/liquid-glass at eb79ea7. Licence: public/licences/liquid-glass.txt */var _o=80,Mo=_o*1.35/120,va=.12,Ma=.35,ya=100,Sa=80,Gn=n=>n.currentCSSZoom||1;function zr(n,r,t){let a=getComputedStyle(n).borderTopLeftRadius;return a.endsWith("%")?Math.min(r,t)*parseFloat(a)/100:(parseFloat(a)||0)*Gn(n)}var Nr=new WeakMap;function Gr(n,r,t,a,e,f,i,w){let S=Nr.get(r);S||Nr.set(r,S=new Map);let u=S.get(t);if(!u){let p=r.cloneNode(!0);p.removeAttribute("class"),p.setAttribute("xmlns","http://www.w3.org/2000/svg"),p.setAttribute("width",String(f)),p.setAttribute("height",String(i)),p.style.color=t,u=new Image,u.onload=w,u.src=`data:image/svg+xml;charset=utf-8,${encodeURIComponent(new XMLSerializer().serializeToString(p))}`,S.set(t,u)}u.complete&&u.naturalWidth&&n.drawImage(u,a,e,f,i)}function Ea(n,r,t,a,e,f){if(!r.startsWith("linear-gradient("))return null;let i=[...r.matchAll(/(rgba?\([^)]*\)|color\([^)]*\))(?:\s+([\d.]+)%)?/g)];if(i.length<2)return null;let w=parseFloat(/^linear-gradient\((-?[\d.]+)deg/.exec(r)?.[1]??"180")*Math.PI/180,[S,u]=[Math.sin(w),-Math.cos(w)],p=(Math.abs(e*S)+Math.abs(f*u))/2,[b,R]=[t+e/2,a+f/2],B=n.createLinearGradient(b-S*p,R-u*p,b+S*p,R+u*p);return i.forEach((G,ee)=>B.addColorStop(G[2]?Math.min(1,parseFloat(G[2])/100):ee/(i.length-1),G[1])),B}var Or=n=>!!n&&n!=="transparent"&&!/rgba\(.*,\s*0\)$/.test(n)&&!/\/\s*0\)$/.test(n);function Ra(n,r,t,a,e,f){let i=t.getBoundingClientRect(),w=Gn(t),S;try{S=Intl.getCanonicalLocales(document.documentElement.lang)[0]}catch{}let u=(p,b=!1)=>{if(p instanceof HTMLCanvasElement||p.hasAttribute("data-glass-highlight"))return;let R=getComputedStyle(p);if(R.display==="none"||R.visibility==="hidden")return;let B=p.getBoundingClientRect(),G=B.left-i.left,ee=B.top-i.top;if(p instanceof SVGSVGElement){if(B.width<1||B.height<1)return;Gr(n,p,b?R.color:e(R.color),G,ee,B.width,B.height,f),Gr(r,p,b?R.color:a,G,ee,B.width,B.height,f);return}if(R.display!=="contents"&&B.width>1&&B.height>1){let J=Math.min((parseFloat(R.borderTopLeftRadius)||0)*w,B.width/2,B.height/2);Or(R.backgroundColor)&&(n.beginPath(),n.roundRect(G,ee,B.width,B.height,J),n.fillStyle=R.backgroundColor,n.fill());let te=Ea(n,R.backgroundImage,G,ee,B.width,B.height);if(te){b=!0;for(let c of[n,r])c.beginPath(),c.roundRect(G,ee,B.width,B.height,R.borderTopLeftRadius.endsWith("%")?Math.min(B.width,B.height)*parseFloat(R.borderTopLeftRadius)/100:J),c.fillStyle=te,c.fill()}let M=(parseFloat(R.borderTopWidth)||0)*w;M>0&&R.borderTopStyle!=="none"&&Or(R.borderTopColor)&&(n.beginPath(),n.roundRect(G+M/2,ee+M/2,B.width-M,B.height-M,Math.max(0,J-M/2)),n.lineWidth=M,n.strokeStyle=R.borderTopColor,n.stroke())}for(let J of p.childNodes)if(J instanceof Element)u(J,b);else if(J.nodeType===Node.TEXT_NODE&&J.textContent?.trim()){let te=document.createRange();te.selectNodeContents(J);let M=te.getBoundingClientRect();if(M.width<1)continue;let c=J.textContent.trim(),h=R.textTransform==="uppercase"?c.toLocaleUpperCase(S):R.textTransform==="lowercase"?c.toLocaleLowerCase(S):c;for(let[d,m]of[[n,b?R.color:e(R.color)],[r,b?R.color:a]]){d.font=`${R.fontStyle} ${R.fontWeight} ${parseFloat(R.fontSize)*w}px ${R.fontFamily}`,d.letterSpacing=R.letterSpacing==="normal"?"0px":`${parseFloat(R.letterSpacing)*w}px`,d.textAlign="left",d.textBaseline="alphabetic";let x=d.measureText(h);d.fillStyle=m,d.fillText(h,M.left-i.left,M.top-i.top+(M.height-x.fontBoundingBoxAscent-x.fontBoundingBoxDescent)/2+x.fontBoundingBoxAscent)}}};u(t)}function Ir({value:n,orientation:r,disabled:t=!1}){let a=Kn(null),e=Kn(null);return jn(()=>{let f=a.current,i=f?.parentElement,w=f?.getContext("2d"),S=t?null:go();if(!f||!i||!w||!S)return;let u=window.matchMedia("(prefers-reduced-motion: reduce)"),p=null,b=!1,R=!1,B=!1,G=-1,ee=!1,J=null,te=null,M=!1,c=!1,h=0,d=0,m=null,x=[0,0,0],k=[1,1,1],O="white",X=[1,1,1],V=P=>{let[K,j,fe]=P.map(ce=>ce<=.04045?ce/12.92:((ce+.055)/1.055)**2.4);return .2126*K+.7152*j+.0722*fe},$=P=>{let K=S.resolveColor(P),j=V([0,1,2].map(ce=>We(X[ce],K[ce],K[3]))),fe=V(X);return(Math.max(j,fe)+.05)/(Math.min(j,fe)+.05)},ne=P=>$(O)>=$(P)?O:P,pe={x:0,v:0},T={x:0,v:0},C={x:0,v:0},N={x:0,v:0},I={x:0,v:0},U={x:0,v:0},q={x:1,v:0},y=P=>{pe.x=P.x,T.x=P.y,C.x=P.w,N.x=P.h,I.x=P.r??Math.min(P.w,P.h)/2,pe.v=T.v=C.v=N.v=I.v=0},L=()=>[...i.querySelectorAll('[role="radio"], [role="tab"], [aria-pressed], [data-glass-option]')].map(P=>{let K=i.getBoundingClientRect(),j=P.getBoundingClientRect();return{el:P,x:j.left-K.left+j.width/2,y:j.top-K.top+j.height/2,w:j.width,h:j.height}}),W=P=>P.length>=2&&Math.min(...P.map(K=>K.x+K.w/2))>Math.max(...P.map(K=>K.x-K.w/2))&&Math.max(...P.map(K=>K.y))-Math.min(...P.map(K=>K.y))>.5,Q=()=>{if(r==="vertical"||r==="horizontal")R=r==="vertical";else{let P=i.getAttribute("aria-orientation")??i.getAttribute("data-orientation");R=P==="vertical"||P==="horizontal"?P==="vertical":W(L())}i.style.touchAction=R?"pan-x":"pan-y"},Z=(P,K,j,fe,ce)=>{if(R){let Pe=j.map(D=>D.y);return{x:fe.x,y:xe(K,Math.min(...Pe),Math.max(...Pe)),w:fe.w,h:fe.h,r:ce}}let Ve=j.map(Pe=>Pe.x);return{x:xe(P,Math.min(...Ve),Math.max(...Ve)),y:fe.y,w:fe.w,h:fe.h,r:ce}},we=(P,K,j=L())=>{let fe=R&&W(j),ce=null,Ve=1/0;for(let Pe of j){let D=R?Math.abs(Pe.y-K)+(fe?0:Math.max(0,Math.abs(Pe.x-P)-Pe.w/2)*4):Math.abs(Pe.x-P)+Math.abs(Pe.y-K)*4;D<Ve&&(Ve=D,ce=Pe)}return ce},le=()=>{b=!1,U.x=U.v=0,M=c=!1,q.x=1,q.v=0,m?.cancel(),m=null,p&&y(p),delete i.dataset.glassMoving,delete i.dataset.glassTraveling,Re.dirty=!0,setTimeout(()=>{let P=i.querySelector("[data-glass-highlight]")?.parentElement;!b&&P&&(O=getComputedStyle(P).color)},400)},Ae=!1,ke=()=>{b||!p||(y(p),b=!0)},Re={canvas:f,ctx:w,dirty:!1,visible:!1,step:(P,K)=>{if(!b||!p)return!1;if(K)return le(),!1;let j=p,fe=J!==null||te!==null;if(fe){let Ue=L(),at=J??pe.x,bt=te??T.x,ht=we(at,bt,Ue);ht&&Ue.length&&(j=Z(at,bt,Ue,ht,p.r))}else M&&(j={x:pe.x,y:T.x,w:C.x,h:N.x,r:p.r});let ce=fe?nn.drag:nn.slide,Ve=ut(pe,j.x,ce,P),Pe=ut(T,j.y,ce,P),D=ut(C,j.w,ce,P),oe=ut(N,j.h,ce,P),ue=j.r!==null&&ut(I,j.r,ce,P),ge=!fe&&Math.hypot(pe.x-j.x,T.x-j.y)>(R?p.h:p.w)*.06;Ae&&!ge&&!B&&!M&&!c&&S.light(Re,{brief:!0}),Ae=ge;let Ce=B||ge||M;!Ce||c?delete i.dataset.glassTraveling:"glassMoving"in i.dataset&&(i.dataset.glassTraveling="");let Be=ut(U,Ce?1:0,nn.press,P),Ke=ut(q,c?0:1,nn.press,P);if(c&&q.x<.02)return le(),!1;let mt=Ve||Pe||D||oe||Be||ue||Ke;return!mt&&!B&&!M&&!S.lit(Re)&&le(),mt},lens:()=>{if(!b||!p)return null;let P=xe(q.x,0,1.15);if(P<.02)return null;Se();let K=xe(U.x,-.12,1.15),j=xe(U.x),fe=1-j,ce=16,Ve=Math.max(p.h,N.x),Pe=Math.round(Ve*.3+6),D=Math.round(Ve*1.1+8),oe=i.getBoundingClientRect();f.style.zoom=String(1/Gn(i));let ue=N.x/_o*P,ge=1+Ma*K,Ce=C.x/2*(1+va*K)*P,Be=N.x/2*ge*P,Ke=We(_o*.42,62*Mo,j),mt=p.r===null,Ue="glassCalm"in i.dataset?.3:1,at=mt?999:Math.min(I.x*ge*P,Ce,Be);return{left:-ce,top:-Pe,width:oe.width+2*ce,height:oe.height+Pe+D,unit:ue,cx:ce+pe.x,cy:Pe+T.x,hx:Ce,hy:Be,radius:at,bodyX:0,bevel:mt?Ke:Math.min(Ke,at/ue*1.2),band:mt?void 0:Ke*.35,shadow:.12*We(.55,1,j),shadowSoftness:34*Mo*We(.6,1,j),shadowOffset:22*Mo*We(.5,1,j),strength:j,color:x,surface:k,edgeClear:0,refraction:{paint:(bt,ht)=>{bt.translate(ce,Pe),ht.translate(ce,Pe),Ra(bt,ht,i,O,ne,()=>{Re.dirty=!0,S.wake()})},refract:We(6,37,j)*Mo*We(.06,1,j)*Ue,magnify:.12*j,dispersion:.12*j*Ue,blurCenter:We(.35,4,fe),blurEdge:We(2.2,4,fe),frost:fe},cursorLight:!1,pointerLight:!1,reflection:{height:Ve,paint:(bt,ht)=>{Dr(bt,document.body,{left:oe.left-ce,top:oe.top-Pe,width:oe.width+2*ce,height:oe.height+Pe+D},ht,{skip:rn=>rn===f||rn.hasAttribute("data-glass-skip"),onStale:()=>{Re.dirty=!0,S.wake()}})}},screenX:oe.left+pe.x,screenY:oe.top+T.x}},drawn:()=>{!b||"glassMoving"in i.dataset||(i.dataset.glassMoving="",i.dataset.glassTraveling="")},lost:()=>{clearTimeout(h),clearTimeout(d),B=!1,G=-1,J=te=null,le()}},se=null,Se=()=>{if(!se?.isConnected)return;let P=S.resolveColor(getComputedStyle(se).backgroundColor);x=[P[0],P[1],P[2]]},Te=()=>{let P=i.querySelector("[data-glass-highlight]"),K=P?.parentElement;if(!P||!K)return null;let j=i.getBoundingClientRect(),fe=K.getBoundingClientRect();if(fe.width<2||fe.height<2)return null;se=P,Se();let ce=vo(i.parentElement,S.resolveColor),Ve=getComputedStyle(i),Pe=i.classList.contains("g"),D=S.resolveColor(Pe?Ve.getPropertyValue("--g-tint").trim():Ve.backgroundColor);if(Pe)for(let Be of[0,1,2])ce[Be]=We(ce[Be],D[Be],D[3]);k=[ce[0],ce[1],ce[2]],X=[We(ce[0],D[0],D[3]),We(ce[1],D[1],D[3]),We(ce[2],D[2],D[3])];let oe=getComputedStyle(K);b||(O=oe.color);let ue=zr(P,fe.width,fe.height);(oe.overflowX!=="visible"||oe.overflowY!=="visible")&&(ue=Math.max(ue,zr(K,fe.width,fe.height)));let ge=fe.width,Ce=fe.height;return{x:fe.left-j.left+ge/2,y:fe.top-j.top+Ce/2,w:ge,h:Ce,r:ue>=Math.min(ge,Ce)/2-.5?null:ue}},gt=P=>{let K=O,j=p,fe=Te();if(!(fe&&j&&Math.abs(fe.x-j.x)<.5&&Math.abs(fe.y-j.y)<.5&&Math.abs(fe.w-j.w)<.5&&Math.abs(fe.h-j.h)<.5&&fe.r===j.r)){if(M&&(M=c=!1,clearTimeout(d),m?.cancel(),m=null),!P||ee||!fe||!j||!Re.visible||u.matches){p=fe,b&&!B&&le(),Re.visible||w.clearRect(0,0,f.width,f.height);return}O=K,ke(),p=fe,S.wake()}};e.current=gt,gt(!1);let Fe=0,St=0,rt=!1,ct=P=>P.clientX-i.getBoundingClientRect().left,qe=P=>P.clientY-i.getBoundingClientRect().top,_=()=>{if(h=0,!B||b||!p||!Re.visible)return;let P=L();if(!P.length)return;let K=J??Fe,j=te??St,fe=we(K,j,P);if(!fe)return;y(Z(K,j,P,fe,p.r)),q.x=q.v=0,U.x=1,U.v=0,M=b=!0,J=K,te=j;let ce=i.querySelector("[data-glass-highlight]");m=ce?.animate([{opacity:getComputedStyle(ce).opacity},{opacity:0}],{duration:140,easing:"ease-out",fill:"both"})??null,S.wake()},Ct=()=>{d=0,!(!M||B)&&(c=!0,m?.reverse(),S.wake())},At=null,Ot=P=>{if(P.pointerId!==G)return;let K=ct(P),j=qe(P);if(!rt&&Math.abs(R?j-St:K-Fe)<4)return;rt=!0,R?te=j:J=K,h&&(clearTimeout(h),_());let fe=we(J??pe.x,te??T.x)?.el??null;At&&fe!==At&&vr("selection"),At=fe,S.wake()},Xe=P=>{if(P.pointerId===G){if(G=-1,removeEventListener("pointermove",Ot),removeEventListener("pointerup",Xe),removeEventListener("pointercancel",Xe),clearTimeout(h),h=0,B=!1,rt&&(J!==null||te!==null)&&P.type==="pointerup"){let K=we(J??pe.x,te??T.x);K&&!K.el.querySelector("[data-glass-highlight]")?(K.el.dispatchEvent(new MouseEvent("mousedown",{bubbles:!0,cancelable:!0,button:0})),K.el.click()):M=!1}M&&(P.type==="pointercancel"?Ct():d=window.setTimeout(Ct,Sa)),J=te=null,S.wake()}},It=P=>{if(ee=!1,P.button!==0||G!==-1||u.matches||!p||!Re.visible)return;let K=P.target instanceof Element?P.target.closest('[role="radio"], [role="tab"], [aria-pressed], [data-glass-option]'):null;if(!K)return;clearTimeout(h),clearTimeout(d),c&&le(),Q(),b||(p=Te()??p),B=!0,G=P.pointerId,rt=!1,At=null,Fe=ct(P),St=qe(P),!b&&!K.querySelector("[data-glass-highlight]")&&!K.matches(':disabled, [aria-disabled="true"], [data-disabled]')?h=window.setTimeout(_,ya):ke(),addEventListener("pointermove",Ot),addEventListener("pointerup",Xe),addEventListener("pointercancel",Xe),S.wake()},Pt=()=>{ee=!0},Ft=P=>{G!==-1&&P.preventDefault()};i.addEventListener("pointerdown",It),i.addEventListener("keydown",Pt,{capture:!0}),i.addEventListener("dragstart",Ft);let Et=i.style.touchAction;Q();let bn=new MutationObserver(()=>Q());bn.observe(i,{attributes:!0,attributeFilter:["aria-orientation","data-orientation"]});let et=new IntersectionObserver(([P])=>{Re.visible=P.isIntersecting,!Re.visible&&!B&&(b&&le(),w.clearRect(0,0,f.width,f.height))});et.observe(i);let on=new ResizeObserver(()=>{Q(),b||gt(!1)});return on.observe(i),S.add(Re),()=>{S.remove(Re),w.clearRect(0,0,f.width,f.height),et.disconnect(),on.disconnect(),bn.disconnect(),i.removeEventListener("pointerdown",It),i.removeEventListener("keydown",Pt,{capture:!0}),i.removeEventListener("dragstart",Ft),removeEventListener("pointermove",Ot),removeEventListener("pointerup",Xe),removeEventListener("pointercancel",Xe),clearTimeout(h),clearTimeout(d),m?.cancel(),i.style.touchAction=Et,e.current=null,delete i.dataset.glassMoving,delete i.dataset.glassTraveling}},[t,r]),jn(()=>{e.current?.(!0)},[n]),Zn("f",{children:Zn("canvas",{ref:a,"aria-hidden":!0,style:{position:"absolute",zIndex:30,maxWidth:"none",pointerEvents:"none",width:0,height:0}})})}var Wo=.7;function Ho(){let n=Kn(null);return jn(()=>{let r=n.current,t=r?.parentElement,a=t?.querySelector("input"),e=t?.querySelector("[data-track]"),f=t?.querySelector("[data-knob]"),i=r?.getContext("2d"),w=go();if(!r||!t||!a||!e||!f||!i||!w)return;let S=!1,u=!1,p={x:0,v:0},b={x:0,v:0},R=[1,1,1],B=()=>{let[c,h]=[Number(a.min),Number(a.max)],d=Number(t.dataset.inset??0)*Gn(t);return d+(h>c?xe((Number(a.value)-c)/(h-c)):0)*(t.getBoundingClientRect().width-2*d)},G=()=>{S=u=!1,b.x=b.v=0,r.style.opacity="",delete t.dataset.lens,ee.dirty=!0},ee={canvas:r,ctx:i,dirty:!1,visible:!0,step:(c,h)=>{if(!S)return!1;if(h)return G(),!1;let d=ut(p,B(),nn.drag,c),m=ut(b,u?1:0,nn.press,c);if(!u){if(b.x<.05)return G(),!1;b.x<Wo&&delete t.dataset.lens}return r.style.opacity=String(u?1:xe(b.x/Wo)),d||m},lens:()=>{if(!S)return null;let c=Gn(t);r.style.zoom=String(1/c);let h=t.getBoundingClientRect(),d=xe(b.x,-.1,1.15),m=xe(d),x=34*c,k=We(f.offsetWidth/2,f.offsetWidth/2+11,d)*c,O=We(f.offsetHeight/2,f.offsetHeight/2+7,d)*c,X=vo(t,w.resolveColor);return{left:-x,top:-x,width:h.width+2*x,height:h.height+2*x,unit:O*2/108,cx:x+p.x,cy:x+h.height/2,hx:k,hy:O,radius:999,bodyX:0,bevel:We(34,56,m),shadow:.12,shadowSoftness:30,shadowOffset:14,strength:m,color:R,surface:[X[0],X[1],X[2]],edgeClear:0,refraction:{paint:(V,$)=>{for(let ne of[V,$]){let pe=(T,C)=>{let N=T.getBoundingClientRect();ne.beginPath(),ne.roundRect(x+N.left-h.left,x+N.top-h.top,N.width,N.height,Math.min(C*c,N.width/2,N.height/2)),ne.fillStyle=getComputedStyle(T).backgroundColor,ne.fill()};pe(e,3);for(let T of t.querySelectorAll("i, u"))pe(T,3)}},refract:34*m,magnify:.18*m,dispersion:.12*m,blurCenter:We(4,.35,m),blurEdge:We(4,2.2,m),frost:1-m},cursorLight:!0,screenX:h.left+p.x,screenY:h.top+h.height/2}},drawn:()=>{S&&(u||b.x>=Wo)&&(t.dataset.lens="")},lost:G},J=()=>{u=!0,S||(p.x=B(),p.v=0),S=!0,w.wake()},te=()=>u&&w.wake(),M=()=>{u&&(u=!1,w.wake())};return t.addEventListener("pointerdown",J),a.addEventListener("input",te),addEventListener("pointerup",M),addEventListener("pointercancel",M),w.add(ee),()=>{t.removeEventListener("pointerdown",J),a.removeEventListener("input",te),removeEventListener("pointerup",M),removeEventListener("pointercancel",M),w.remove(ee),delete t.dataset.lens}},[]),Zn("canvas",{ref:n,"aria-hidden":"true",style:{position:"absolute",zIndex:3,maxWidth:"none",pointerEvents:"none",width:0,height:0}})}typeof document>"u"?self.onmessage=n=>{for(let r of n.data.places){let t=uo(r,n.data.density,n.data.lanterns);self.postMessage({place:r,built:t},[t.data.buffer,t.solid.buffer])}}:window.MzApp={places:()=>new Promise(n=>{if(typeof Worker>"u")return n();addEventListener("mz-built",n,{once:!0}),co(["mk","md"],Math.min(screen.width,screen.height)<700?.72:1,!1)}),mountScene:dr,prepareGlassEngine:wr,lens:n=>zo(Ir,n),scrub:n=>zo(Ho,n)({})};})();
