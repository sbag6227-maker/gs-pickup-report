// GS PICK — three-slide design review.
// Visual direction: Alexandra Fokina, Online banking platform, Behance 218851657.
// Body, chart and interface content remains editable in the native deck.
export function build(p,hero){
 const C={bg:'#F5F6F4',white:'#FFFFFF',ink:'#111C22',muted:'#67747B',blue:'#0072CE',teal:'#009B96',mint:'#BCEFE3',line:'#DDE4E3',sky:'#DDECFA'};
 const F='Noto Sans KR',HF='GS 혜자로운 TTF';
 const no={style:'solid',fill:'none',width:0};
 function box(s,x,y,w,h,fill,r=0,stroke='none',sw=1,name='Panel'){
  return s.shapes.add({name,geometry:'rect',position:{left:x,top:y,width:w,height:h},fill,borderRadius:r,line:{style:'solid',fill:stroke,width:stroke==='none'?0:sw}});
 }
 function txt(s,t,x,y,w,h,sz=20,col=C.ink,bold=false,name='Body',font=F,align='left'){
  const q=s.shapes.add({name,geometry:'textbox',position:{left:x,top:y,width:w,height:h},fill:'none',line:no});
  q.text=t;q.text.style={typeface:font,fontSize:sz,color:col,bold,insets:0,verticalAlignment:'top',alignment:align,wrap:true};return q;
 }
 function dot(s,x,y,d,c){return s.shapes.add({geometry:'ellipse',position:{left:x,top:y,width:d,height:d},fill:c,line:no});}
 function path(s,pts,c=C.ink,width=2){const xs=pts.map(v=>v[0]),ys=pts.map(v=>v[1]),x=Math.min(...xs),y=Math.min(...ys),w=Math.max(1,Math.max(...xs)-x),h=Math.max(1,Math.max(...ys)-y);return s.shapes.add({geometry:'custom',position:{left:x,top:y,width:w,height:h},fill:'none',line:{style:'solid',fill:c,width},customPaths:[{width:w,height:h,commands:pts.map((a,i)=>i?{lineTo:{x:a[0]-x,y:a[1]-y}}:{moveTo:{x:a[0]-x,y:a[1]-y}})}]});}
 function pill(s,t,x,y,w,fill=C.ink,color=C.white){box(s,x,y,w,27,fill,14);txt(s,t,x+13,y+6,w-26,18,10.5,color,true);}
 function note(s,cue,sources=[]){s.speakerNotes.text=[{runs:[{run:'Notes',style:{bold:true}}]},{runs:[{run:cue}]},{runs:[]},{runs:[]},{runs:[{run:'Sources',style:{bold:true}}]},...sources.map(run=>({runs:[{run}]}))];}
 function foot(s,n,col=C.muted){txt(s,'GS PICK',56,676,150,20,12,col,true);txt(s,String(n).padStart(2,'0'),1190,676,35,20,12,col,false,'Page number',F,'right');}
 function check(s,x,y,z,c){path(s,[[x,y+5*z],[x+5*z,y+10*z],[x+15*z,y]],c,2.6*z);}
 function phone(s,x,y,z,mode){
  const R=(a,b,w,h,c,r=0,lc='none',sw=1)=>box(s,x+a*z,y+b*z,w*z,h*z,c,r*z,lc,sw*z,'Interface');
  const T=(t,a,b,w,h,sz=15,c=C.ink,bf=false,al='left')=>txt(s,t,x+a*z,y+b*z,w*z,h*z,sz*z,c,bf,'Interface text',F,al);
  const D=(a,b,d,c)=>dot(s,x+a*z,y+b*z,d*z,c);
  const P=(pts,c,w)=>path(s,pts.map(([a,b])=>[x+a*z,y+b*z]),c,w*z);
  let shell=R(0,0,300,586,'#213137',35);shell.shadow='8px 13px 24px #003A70/24';
  R(4,4,292,578,'#D9E0E2',32);R(7,7,286,572,C.white,29);
  R(111,15,78,18,'#172126',10);T('9:41',24,21,70,17,10,C.ink,true);T('▰',252,21,32,16,10,C.ink);
  T('‹',21,58,25,30,24,C.ink);T('퇴근길 픽업',52,63,205,28,16,C.ink,true);
  R(19,102,262,31,'#F1F5F5',8);D(29,112,8,C.teal);T('집까지 도착 18:40',45,111,190,18,10.5,C.muted);
  if(mode==='candidate'){
   T('집에 가는 길,\n여기서 픽업해요',22,154,260,66,24,C.ink,true);
   R(18,237,264,127,'#EAF1F2',15);R(196,248,66,36,'#D8E9DB',9);R(31,313,56,35,'#D8E9DB',8);
   for(let i=0;i<4;i++)P([[28+i*64,238],[70+i*64,363]],C.white,10);
   P([[22,280],[279,280]],C.white,12);P([[22,333],[279,333]],C.white,8);
   P([[35,331],[115,331],[115,279],[231,279]],C.blue,4);
   D(28,324,14,C.white);D(32,328,6,C.blue);D(219,267,24,C.teal);T('B',224,272,18,20,11,C.white,true);
   R(18,381,264,108,C.white,14,'#DCE7E6');T('GS25 B점',32,395,168,29,18,C.ink,true);T('우회 2분',209,400,65,20,10.5,C.teal,true);
   T('3개 남음',32,435,142,28,18,C.teal,true);T('30초 전 갱신',177,441,100,19,10,C.muted);T('선택한 상품 1개 픽업 가능',32,470,220,19,10,C.muted);
   R(18,508,264,43,C.teal,11);T('B점 조건 확인하기',27,522,246,25,13,C.white,true,'center');
  }
  if(mode==='confirm'){
   T('선택한 조건을\n한 번 더 확인해요',22,154,260,66,24,C.ink,true);
   R(18,240,264,101,'#F3F7F7',15);D(33,256,28,C.teal);T('B',42,263,18,20,11,C.white,true);T('GS25 B점',74,257,190,26,18,C.ink,true);T('퇴근 동선에서 우회 2분',34,309,230,20,12,C.muted);
   T('픽업 상품',22,368,250,20,11,C.muted);T('요거트 찹쌀떡',22,401,240,27,19,C.ink,true);T('수량',22,444,100,22,13,C.muted);T('1개',235,443,44,23,14,C.ink,true,'right');R(22,480,256,1,'#E0E7E7');T('결제 전 재고를 다시 확인해요',22,493,254,21,10.5,C.teal);
   R(18,527,264,35,C.teal,11);T('재고 확인 후 결제하기',27,538,246,24,12,C.white,true,'center');
  }
  if(mode==='success'){
   D(112,168,76,C.mint);check(s,x+135*z,y+194*z,1.7*z,C.teal);
   T('결제가 완료됐어요',21,277,262,37,24,C.ink,true,'center');T('매장에서 픽업을 준비 중이에요',22,327,256,28,12,C.muted,false,'center');
   R(18,382,264,109,'#F3F7F7',15);T('GS25 B점',32,397,232,27,17,C.ink,true);T('요거트 찹쌀떡 1개',32,433,232,21,12,C.muted);T('준비가 끝나면 알림을 보내드려요',32,465,240,20,10,C.teal);
   R(18,516,264,43,C.teal,11);T('주문 내역 보기',27,531,246,22,13,C.white,true,'center');
  }
  R(111,570,78,4,C.ink,2);
 }
 let s=p.slides.items[0];s.shapes.deleteAll();s.background.fill=C.bg;
 // 01 / cover. Photo crosses a single rounded field, as in the selected reference.
 pill(s,'SERVICE DESIGN / CASE STUDY',56,35,242);
 txt(s,'2026.12',1120,41,105,20,12,C.muted,false,'Date',F,'right');
 box(s,57,186,522,91,C.mint,45);
 txt(s,'헛걸음 없는',65,189,610,105,76,C.ink,true,'Title',HF);
 txt(s,'퇴근길 픽업',60,287,645,105,76,C.ink,true,'Title',HF);
 txt(s,'우리동네GS 재고찾기·픽업 서비스 개선 설계',63,431,610,35,20,C.ink,false,'Subtitle');
 txt(s,'재고를 찾는 순간부터\n매장에서 상품을 받는 순간까지',63,493,540,74,24,C.muted);
 box(s,721,159,503,486,C.blue,52);
 box(s,1123,155,102,146,C.mint,45);
 s.images.add({path:hero,fit:'contain',position:{left:734,top:65,width:466,height:620},alt:'박보검을 표현한 합성 이미지. GS25 봉투와 휴대폰을 든 표지 시안'});
 const badge=box(s,687,522,291,88,C.white,23);badge.shadow='2px 8px 24px #153B50/12';dot(s,707,545,38,C.mint);check(s,718,557,1,C.teal);
 txt(s,'주문을 접수했어요',760,540,200,25,19,C.ink,true);txt(s,'GS25 B점에서 준비 중',760,572,200,21,12,C.muted);
 txt(s,'황지현  김지운  조성훈  박시현',63,652,585,23,13,C.muted);
 txt(s,'인물은 합성 이미지',1061,678,163,17,10,C.muted,false,'Image disclosure',F,'right');
 note(s,'우리동네GS의 재고 조회와 실제 구매 사이에서 발생하는 문제를 분석하고, 픽업 실패 대응을 설계한 팀 프로젝트다. 표지 인물은 사용자가 요청한 박보검의 합성 이미지이며 실제 촬영 또는 광고 계약을 의미하지 않는다.',[
 '프로젝트 최종명세서: https://golden-elf-45c3cc.netlify.app/',
 '선택한 디자인 레퍼런스: Alexandra Fokina, Online banking platform | Presentation design, https://www.behance.net/gallery/218851657/Online-banking-platform-Presentation-design',
 '이미지: 사용자 요청에 따라 생성한 인물 합성 시안. GS25 봉투 시각 참고: https://mbnmoney.mbn.co.kr/news/view?news_no=MM1004432034'
 ]);
 // 02 / research. Editable comparison chart plus a single dominant ratio.
 s=p.slides.add();s.background.fill=C.bg;pill(s,'01 / RESEARCH',56,35,151);
 txt(s,'편의점 앱 이용 규모는 GS가 가장 크다',56,102,1168,66,42,C.ink,true,'Title');
 txt(s,'2025년 12월 월간 활성 이용자 비교',59,174,1100,32,18,C.muted,false,'Subtitle');
 txt(s,'단위: 만 명',62,237,300,23,12,C.muted);
 const ch=s.charts.add('bar',{position:{left:45,top:276,width:840,height:286},categories:['세븐일레븐','포켓CU','우리동네GS'],series:[{name:'월간 활성 이용자 수 (만 명)',values:[54.1455,215.8817,415.7493],fill:C.blue}],hasLegend:false,barOptions:{direction:'bar',grouping:'clustered',gapWidth:90},chartFill:C.bg,plotAreaFill:C.bg,chartLine:no,plotAreaLine:no,xAxis:{textStyle:{typeface:F,fontSize:19,bold:true,fill:C.ink},line:no,majorGridlines:null},yAxis:{min:0,max:500,majorUnit:100,numberFormatCode:'0',textStyle:{typeface:F,fontSize:12,fill:C.muted},line:no,majorGridlines:{style:'solid',fill:C.line,width:1}},dataLabels:{showValue:true,position:'outEnd',numberFormatCode:'0.0',textStyle:{typeface:F,fontSize:25,bold:true,fill:C.ink}}});
 ch.series.getItemAt(0).apply({name:'월간 활성 이용자 수 (만 명)',points:[{idx:0,fill:'#C0D4DC'},{idx:1,fill:C.teal},{idx:2,fill:C.blue}]});
 box(s,934,235,290,360,C.mint,30);txt(s,'1.93',959,268,220,110,83,C.ink,true,'Metric');txt(s,'배',1144,322,50,57,32,C.ink,true);txt(s,'우리동네GS / 포켓CU',961,396,235,31,16,C.ink,true);
 box(s,962,453,232,1,'#8FCFBE');txt(s,'재고 정확성은\n별도 검증이 필요하다',962,480,232,80,18,C.ink);
 txt(s,'출처: 헤럴드경제, 2026.01.15.  GS 4,157,493명 / CU 2,158,817명 / 세븐일레븐 541,455명',59,624,1155,29,11,C.muted);
 foot(s,2);note(s,'기사에 제시된 동일 기준월 MAU를 비교한다. GS/CU 비율은 4,157,493 ÷ 2,158,817 = 약 1.9258로 1.93배로 반올림했다. 앱 이용자 수로 재고 오류율이나 피해자 수를 추정하지 않는다. 이마트24의 정확한 12월 수치는 인용 기사에 없어 같은 막대로 비교하지 않았다.',['https://biz.heraldcorp.com/article/10655982']);
 // 03 / interface. Colour-block slide creates contrast with the analytical page.
 s=p.slides.add();s.background.fill=C.blue;pill(s,'02 / INTERFACE DESIGN',56,35,222,C.white,C.ink);
 txt(s,'추천부터 결제까지, 다음 행동이 보이도록',56,102,1168,65,42,C.white,true,'Title');
 txt(s,'매장별 조건을 비교하고, 주문 결과를 확인하는 화면 흐름',59,174,1150,31,18,'#D9ECFA',false,'Subtitle');
 txt(s,'정보를 모으고',58,282,290,40,26,C.white,true,'Panel heading');txt(s,'매장별 재고와 우회 시간을\n같은 화면에서 비교',59,338,280,70,19,'#E0EFFA');
 box(s,59,441,245,1,'#5FA6DB');txt(s,'결과를 확인하고',58,479,290,40,26,C.white,true,'Panel heading');txt(s,'결제 상태와 픽업 준비 상황을\n명확하게 안내',59,535,285,70,19,'#E0EFFA');
 const xs=[439,706,973],modes=['candidate','confirm','success'],labels=['01   매장 추천','02   조건 확인','03   결제 완료'];
 xs.forEach((x,i)=>{txt(s,labels[i],x,230,235,25,14,C.white,true);phone(s,x,270,.77,modes[i]);});
 txt(s,'팀 제안 화면\n매장·재고·상품 정보는 설명용 예시',59,628,283,35,10.5,'#D9ECFA');txt(s,'GS PICK',56,676,150,20,12,'#D9ECFA',true);
 note(s,'본 프로젝트의 팀 제안 UX다. GS의 실제 앱 화면 또는 실제 운영 정책으로 제시하지 않는다. 매장 추천, 선택 조건 확인, 결제 결과를 구분한다. 지도는 실제 지리가 아닌 경로 설명용 개념도이며 매장·수량은 예시다. 준비 완료와 결제 완료를 혼동하지 않도록 결제 완료 화면에서 준비 중 상태를 안내한다.',['프로젝트 최종명세서: https://golden-elf-45c3cc.netlify.app/']);
 return {count:p.slides.items.length,charts:1,reviewOnly:true};
}
