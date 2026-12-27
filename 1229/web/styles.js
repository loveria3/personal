/* 스타일 고르기: 견본을 누르면 프롬프트의 [data-s] 칸이 바뀜 */
(function(){
  function cup(b,c,l,x){return '<svg viewBox="0 0 240 150" aria-hidden="true">'+(x||'')+'<rect width="240" height="150" fill="'+b+'"/>'+c+'</svg>';}
  // 같은 장면(카페 직원)을 스타일만 달리 그린 견본
  var body='M76 150c0-34 18-50 44-50s44 16 44 50z',hair='M97 60c-2-26 10-36 24-36s25 11 22 36c-3-12-9-17-22-17s-20 5-24 17z';
  var I=[
   ['실제 사진 느낌','오늘 예시','실물과 바로 이어져요','실제 사진 같은 사실적인 이미지(가상 인물), 자연광, 배경은 흐리게, 물건은 또렷하게',
    cup('#8f7a66','<defs><filter id="sb"><feGaussianBlur stdDeviation="7"/></filter><radialGradient id="sf" cx=".4" cy=".35" r=".8"><stop offset="0" stop-color="#f3cdb0"/><stop offset="1" stop-color="#bb8059"/></radialGradient><linearGradient id="sw" x1="0" x2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#c5c1ba"/></linearGradient></defs><g filter="url(#sb)"><rect x="-10" y="-10" width="80" height="170" fill="#d8c3a4"/><circle cx="196" cy="34" r="22" fill="#ffe9bd"/><circle cx="222" cy="78" r="15" fill="#f3cf96"/><rect x="150" y="104" width="100" height="60" fill="#5d4736"/></g><path d="'+body+'" fill="url(#sw)"/><path d="M96 114q24-8 48 0v36H96z" fill="#2c4c3f"/><path d="M112 82h16v20q-8 8-16 0z" fill="#b27b56"/><ellipse cx="120" cy="65" rx="21" ry="26" fill="url(#sf)"/><path d="'+hair+'" fill="#1f1a18"/><ellipse cx="112" cy="67" rx="2.6" ry="1.8" fill="#2b2017"/><ellipse cx="128" cy="67" rx="2.6" ry="1.8" fill="#2b2017"/><path d="M113 78q7 4 14 0" fill="none" stroke="#8e4a3a" stroke-width="2" stroke-linecap="round"/>')],
   ['평평한 일러스트','','단순해서 눈에 잘 들어와요','어른용 안내 책자 같은 단순하고 평평한 그림, 차분한 색, 깨끗한 배경',
    cup('#dfe9e4','<path d="'+body+'" fill="#fff"/><path d="M96 112h48v38H96z" fill="#24483A"/><rect x="112" y="80" width="16" height="24" fill="#eab892"/><ellipse cx="120" cy="65" rx="22" ry="26" fill="#f3c7a3"/><path d="'+hair+'" fill="#2b2623"/><circle cx="112" cy="67" r="2.2" fill="#2b2623"/><circle cx="128" cy="67" r="2.2" fill="#2b2623"/><path d="M113 77q7 6 14 0" fill="none" stroke="#a4503c" stroke-width="2.4" stroke-linecap="round"/>')],
   ['픽토그램','쉬운 글에 잘 맞음','뜻만 또렷하게 남겨요','보완대체의사소통 그림 상징처럼 굵은 검은 선과 단색으로 핵심 동작 하나만 그린 픽토그램, 흰 배경',
    cup('#fff','<circle cx="100" cy="52" r="20" fill="#fff" stroke="#111" stroke-width="7"/><path d="M68 140v-26q0-28 32-28t32 28v26" fill="#fff" stroke="#111" stroke-width="7" stroke-linecap="round"/><path d="M130 104l26-32" stroke="#111" stroke-width="7" stroke-linecap="round"/><path d="M166 38q12 8 10 24M180 28q18 13 15 38" fill="none" stroke="#1858d3" stroke-width="7" stroke-linecap="round"/>')],
   ['부드러운 3D','','입체감이 있어 주목돼요','부드러운 점토 질감의 3D 일러스트, 은은한 조명, 단순한 배경, 귀엽지 않고 단정하게',
    cup('#e4ebf8','<defs><radialGradient id="d1" cx=".35" cy=".28" r=".85"><stop offset="0" stop-color="#ffe3cb"/><stop offset="1" stop-color="#dd9f77"/></radialGradient><radialGradient id="d2" cx=".35" cy=".2" r="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#c2cde3"/></radialGradient><linearGradient id="d3" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#4b8b72"/><stop offset="1" stop-color="#1f4235"/></linearGradient></defs><ellipse cx="124" cy="146" rx="66" ry="9" fill="#b9c6e0"/><path d="M72 146c-2-34 20-48 48-48s50 14 48 48z" fill="url(#d2)"/><rect x="94" y="110" width="52" height="40" rx="12" fill="url(#d3)"/><ellipse cx="120" cy="65" rx="26" ry="28" fill="url(#d1)"/><path d="M93 62c-3-30 12-40 28-40s30 12 27 40c-5-13-14-17-28-17s-22 5-27 17z" fill="#40332d"/><circle cx="111" cy="68" r="3" fill="#2b2623"/><circle cx="129" cy="68" r="3" fill="#2b2623"/><path d="M112 79q8 6 16 0" fill="none" stroke="#a85540" stroke-width="3" stroke-linecap="round"/>')],
   ['맑은 수채화','','따뜻하고 편안해요','맑고 옅은 수채화, 부드러운 가장자리, 흰 여백이 많은 배경, 인물과 물건은 또렷하게',
    cup('#fffdf8','<defs><filter id="wc" x="-20%" y="-20%" width="140%" height="140%"><feTurbulence type="fractalNoise" baseFrequency=".035" numOctaves="3" seed="4"/><feDisplacementMap in="SourceGraphic" scale="9"/><feGaussianBlur stdDeviation=".7"/></filter></defs><g filter="url(#wc)"><ellipse cx="120" cy="86" rx="98" ry="58" fill="#cfe3dc" opacity=".6"/><ellipse cx="174" cy="58" rx="42" ry="30" fill="#f6dcc4" opacity=".6"/><path d="'+body+'" fill="#f3f6f7" stroke="#a9bfc2" stroke-width="1.5"/><path d="M96 112h48v38H96z" fill="#5f9480" opacity=".85"/><path d="M106 116h16v34h-16z" fill="#3f7561" opacity=".4"/><rect x="112" y="82" width="16" height="22" fill="#eec3a2"/><ellipse cx="120" cy="65" rx="21" ry="25" fill="#f7d3b8"/><path d="'+hair+'" fill="#6b574b" opacity=".9"/></g><circle cx="112" cy="67" r="2" fill="#4a3b33"/><circle cx="128" cy="67" r="2" fill="#4a3b33"/><path d="M114 77q6 4 12 0" fill="none" stroke="#b3664f" stroke-width="2" stroke-linecap="round"/>')],
   ['깔끔한 선 그림','','인쇄해서 쓰기 좋아요','가는 검은 선으로 그린 선화에 포인트 색 한 가지만, 흰 배경, 인쇄해도 또렷하게',
    cup('#fff','<g fill="none" stroke="#1f2a26" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M78 148c0-32 18-46 34-48h16c16 2 34 16 34 48" fill="#fff"/><path d="M98 114h44v36H98z" fill="#bcdccf"/><path d="M104 114V102M136 114V102"/><path d="M112 88v12q8 7 16 0V88"/><ellipse cx="120" cy="65" rx="21" ry="25" fill="#fff"/><path d="'+hair+'" fill="#1f2a26"/><path d="M113 77q7 5 14 0"/></g><circle cx="112" cy="67" r="2" fill="#1f2a26"/><circle cx="128" cy="67" r="2" fill="#1f2a26"/>')]
  ];
  // 웹교안 디자인 견본: 바탕, 주색, 옅은 색, 글자
  function page(o){var b=o[0],m=o[1],l=o[2],t=o[3],k=o[4],h='<svg viewBox="0 0 240 150" aria-hidden="true"><rect width="240" height="150" fill="'+b+'"/>';
    function R(x,y,w,e,f,r,s){return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+e+'" rx="'+(r==null?3:r)+'" fill="'+f+'"'+(s?' stroke="'+s+'" stroke-width="2.5"':'')+'/>';}
    if(k=='bento')h+=R(14,14,130,72,m,12)+R(26,28,70,10,'#fff')+R(26,44,48,6,'#fff',3)+R(152,14,74,34,'#fff',10)+R(152,54,74,32,l,10)+R(14,94,64,42,'#fff',10)+R(86,94,64,42,l,10)+R(158,94,68,42,'#fff',10)+R(162,24,40,6,t)+R(24,106,36,6,t)+R(168,106,36,6,t);
    else if(k=='band')h+=R(0,0,240,50,m,0)+R(16,16,70,12,'#fff')+R(16,34,44,6,l)+R(140,0,100,50,'#8fb3a0',0)+R(0,50,240,34,b,0)+R(16,58,44,18,'#fff',5)+R(68,58,44,18,'#fff',5)+R(120,58,44,18,'#fff',5)+R(172,58,44,18,'#fff',5)+R(0,84,240,33,l,0)+R(16,90,70,9,m,4)+R(120,103,80,9,'#fff',4)+R(0,117,240,33,'#fff0c2',0)+R(16,124,50,19,'#f5c842',5)+R(76,124,44,19,'#fff',5)+R(128,124,44,19,'#fff',5)+R(180,124,44,19,'#fff',5);
    else if(k=='steps')h+=R(16,16,96,12,t)+R(16,34,60,6,'#9aa3b5')+R(16,54,64,82,'#e4efff',12)+R(88,54,64,82,'#fdeedd',12)+R(160,54,64,82,'#e3f5ea',12)+R(26,64,16,16,'#2f6bd8',8)+R(98,64,16,16,'#c86a1b',8)+R(170,64,16,16,'#24804f',8)+R(26,110,42,7,t)+R(98,110,42,7,t)+R(170,110,42,7,t);
    else if(k=='contrast')h+=R(0,0,240,46,m,0)+R(16,17,104,13,'#fff')+R(16,60,208,34,'#fff',6,t)+R(16,102,208,34,l,6,t)+R(28,71,12,12,t)+R(52,73,110,9,t)+R(28,113,12,12,t)+R(52,115,130,9,t);
    else if(k=='app')h+=R(64,8,112,142,'#fff',16)+R(78,24,60,11,t)+R(78,41,42,6,'#9aa3b5')+R(78,56,84,26,l,9)+R(86,65,40,7,m)+R(78,88,84,22,'#f2f4f7',9)+R(86,96,48,6,t)+R(78,120,84,20,m,9)+R(104,127,32,6,'#fff');
    else if(k=='warm')h+=R(16,20,92,13,t)+R(16,40,66,7,'#a18d7d')+R(16,62,52,18,m,9)+R(124,16,100,68,l,34)+R(16,100,208,1.6,'#dbcdbb',0)+R(16,112,56,8,t)+R(92,112,56,8,t)+R(168,112,56,8,t)+R(16,126,40,5,'#b7a493')+R(92,126,40,5,'#b7a493')+R(168,126,40,5,'#b7a493');
    else h+=R(16,20,86,14,t)+R(16,42,58,7,'#93a19b')+R(16,60,90,5,l)+R(16,60,34,5,m)+R(124,16,100,62,l,10)+R(16,92,64,44,l,8)+R(88,92,64,44,l,8)+R(160,92,64,44,l,8)+R(24,122,36,6,m)+R(96,122,36,6,m)+R(168,122,36,6,m);
    return h+'</svg>';}
  function css(a){return '바탕 '+a[0]+', 주색 '+a[1]+', 옅은 색 '+a[2]+', 글자 '+a[3];}
  var W=[
   ['활동마다 다른 배경','오늘 예시','어디까지가 한 활동인지 보여요','어른용 안내 책자처럼 차분하게. 배경은 표지와 마무리 짙은 초록 #1E3A2B, 순서 카드 크림색 #FBF8EF, 역할극 연두색 #DDEEE1, 듣기 게임 연노랑 #FFF0C2, 퀴즈 흰색',['#FBF8EF','#1E3A2B','#DDEEE1','#1E3A2B','band']],
   ['휴대폰 앱처럼','','큰 글자와 큰 단추','휴대폰 앱처럼 옅은 회색 바탕 위 흰 카드, 아주 큰 제목, 화면 아래에 넓은 단추 하나',['#EEF1F6','#1B64DA','#E8F1FF','#191F28','app']],
   ['카드 모음','','한 화면에 나눠 보여요','크기가 다른 둥근 카드를 가지런히 모은 벤토 배치, 카드마다 내용 하나, 간격은 일정하게',['#F1F2F6','#3B3FA8','#E3E4FA','#1E2030','bento']],
   ['단계마다 다른 색','순서 익히기','몇 번째인지 색으로 알아요','흰 바탕에 순서 카드마다 옅은 색을 다르게(파랑, 주황, 초록), 번호 동그라미는 같은 계열의 진한 색',['#FFFFFF','#2F6BD8','#E4EFFF','#1D2433','steps']],
   ['또렷한 고대비','잘 보이게','글자와 단추가 분명해요','흰 바탕에 검은 글자, 단추와 카드에 굵은 테두리, 옅은 회색 글자는 쓰지 않는 고대비 디자인. 명암비 7:1 이상',['#FFFFFF','#0B2A5B','#FFE680','#111111','contrast']],
   ['따뜻한 크림','','종이 책자 같은 느낌','크림색 바탕에 갈색 글자, 둥근 그림, 가는 선으로 칸을 나눈 책자 같은 편집 디자인',['#FBF6EE','#9A4A2B','#F1E2D0','#3A2A20','warm']]
  ];
  // PPT 디자인 견본: 단계 장 한 장을 배치만 달리 그린 것
  function ppt(b,c){return '<svg viewBox="0 0 240 135" aria-hidden="true"><rect width="240" height="135" fill="'+b+'"/>'+c+'</svg>';}
  function man(x,y,k,a){return '<g transform="translate('+x+' '+y+') scale('+k+')"><path d="M-44 90c0-34 18-50 44-50s44 16 44 50z" fill="#fff"/><path d="M-24 54h48v36h-48z" fill="'+a+'"/><path d="M-8 22h16v22q-8 6-16 0z" fill="#e3b08a"/><ellipse cy="6" rx="21" ry="25" fill="#f3c7a3"/><path d="M-23 2c-2-26 10-36 24-36s25 11 22 36c-3-12-9-17-22-17s-20 5-24 17z" fill="#2b2623"/></g>';}
  function B(x,y,w,h,f,r){return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+(r==null?3:r)+'" fill="'+f+'"/>';}
  var PP=[
   ['사진 크게','오늘 예시','그림이 화면 끝까지 차요','그림을 화면 끝까지 크게, 진한 초록(#24483A) 면과 흰 면을 나눠 쓰는 잡지 같은 배치. 강조색은 벽돌색(#B4512F) 하나',
    ppt('#fff',B(0,0,124,135,'#cfe0d8',0)+man(62,45,1,'#24483A')+B(140,22,18,18,'#24483A',9)+B(164,25,54,12,'#24483A')+B(140,52,66,7,'#8b9a94')+B(140,70,84,36,'#fbede6',9)+B(156,84,52,8,'#1f2a26'))],
   ['진한 배경','TV에서 또렷하게','어두운 바탕에 큰 글자','모든 장을 진한 남색(#14233F) 바탕에 흰 글자로, 강조는 밝은 노랑(#FFD166) 하나. 그림은 둥근 모서리로 크게',
    ppt('#14233f',B(14,14,110,107,'#31466e',12)+man(69,48,.8,'#24483A')+B(140,24,18,18,'#ffd166',9)+B(164,27,56,12,'#fff')+B(140,54,70,7,'#a9b7d3')+B(140,74,86,34,'#ffd166',9)+B(156,87,54,8,'#14233f'))],
   ['단계마다 다른 색','순서 익히기','몇 번째인지 색으로 알아요','단계 세 장의 바탕을 옅은 파랑(#E4EFFF), 옅은 주황(#FDEEDD), 옅은 초록(#E3F5EA)으로 다르게 하고 번호와 말풍선은 같은 계열의 진한 색. 순서 카드에도 같은 색을 써줘',
    ppt('#fff',B(0,0,80,135,'#e4efff',0)+B(80,0,80,135,'#fdeedd',0)+B(160,0,80,135,'#e3f5ea',0)+man(40,42,.6,'#2f6bd8')+man(120,42,.6,'#c86a1b')+man(200,42,.6,'#24804f')+B(16,104,48,16,'#2f6bd8',8)+B(96,104,48,16,'#c86a1b',8)+B(176,104,48,16,'#24804f',8))],
   ['카드로 나누기','','내용이 가지런히 모여요','옅은 회색(#F1F2F6) 바탕 위에 크기가 다른 흰 둥근 카드를 가지런히 놓는 벤토 배치. 그림 카드를 가장 크게, 주색은 파랑(#1858D3)',
    ppt('#f1f2f6',B(12,12,118,111,'#d6e3fa',12)+man(71,50,.8,'#1858d3')+B(138,12,90,46,'#fff',12)+B(148,24,18,18,'#1858d3',9)+B(172,28,44,10,'#1e2030')+B(138,66,90,57,'#1858d3',12)+B(152,84,62,8,'#fff')+B(152,98,42,8,'#fff'))],
   ['또렷한 고대비','잘 보이게','글자와 그림만 남겨요','흰 바탕에 검은 글자, 굵은 검은 테두리, 노랑(#FFE680) 강조. 옅은 회색 글자는 쓰지 않고 명암비 7:1 이상, 글자는 한 단계 더 크게',
    ppt('#fff','<rect x="12" y="12" width="108" height="111" rx="6" fill="#eef2f7" stroke="#111" stroke-width="4"/>'+man(66,50,.8,'#111')+B(136,18,24,24,'#111',4)+B(168,22,58,16,'#111')+'<rect x="136" y="62" width="92" height="56" rx="6" fill="#ffe680" stroke="#111" stroke-width="4"/>'+B(150,84,64,12,'#111'))],
   ['따뜻한 책자','','종이 책자처럼 편안해요','크림색(#FBF6EE) 바탕에 갈색(#3A2A20) 글자, 그림은 위가 둥근 아치 모양으로 크게, 가는 선으로 칸을 나눈 책자 같은 배치. 주색은 적갈색(#9A4A2B)',
    ppt('#fbf6ee','<path d="M18 135V66a50 50 0 0 1 100 0v69z" fill="#ecd9c4"/>'+man(68,50,.85,'#9a4a2b')+B(140,24,58,13,'#3a2a20')+B(140,48,86,1.6,'#c9b49c',0)+B(140,60,70,7,'#a18d7d')+B(140,80,84,32,'#9a4a2b',16)+B(156,92,52,8,'#fbf6ee'))]
  ];
  function make(id,list,pick){var w=document.getElementById(id);if(!w)return;
    list.forEach(function(d,i){var b=document.createElement('button');b.type='button';b.setAttribute('aria-pressed',i?'false':'true');
      b.innerHTML=(typeof d[4]=='string'?d[4]:page(d[4]))+'<b>'+d[0]+(d[1]?'<em>'+d[1]+'</em>':'')+'</b><span>'+d[2]+'</span>';
      b.onclick=function(){[].forEach.call(w.children,function(x){x.setAttribute('aria-pressed',x===b?'true':'false')});pick(d)};
      w.appendChild(b);});pick(list[0]);}
  function put(k,v){[].forEach.call(document.querySelectorAll('[data-s="'+k+'"]'),function(e){e.textContent=k=='img'?v:'['+v+']'});}
  make('imgStyles',I,function(d){put('img',d[3])});
  make('pptStyles',PP,function(d){put('ppt',d[3])});
  make('webStyles',W,function(d){put('web',d[3]);put('css',css(d[4]))});
})();
