// Xưởng poster: người chơi chọn nhân vật, nền, câu nói, ký tên rồi lưu ảnh 1080 × 1920.
globalThis.H7Poster=function(E,stories){
  const {act,DUM,KING,KING_MAT,PHONE,CU,VUA,VUA_MAT,DEP,CINE:C}=E.game.kit;
  const {rect:r,center:mid,textC:txt,mix:M,sprS:sp,glow}=E,ink='#0a0818',white='#fff6df',gold='#ffd46e';
  const cast=[
    {name:'BÀ TƯ',c:'#cf8cff',ranks:['TRÙM CUỐI HẺM 7','DÉP BAY LÀ TRÚNG','HẾT PIN CHỨ KHÔNG HẾT LÌ'],draw:t=>act.put(1,'nhay',86,232+t,5.2)},
    {name:'CÔ BA',c:'#ff86ad',ranks:['CHỐT ĐƠN XUYÊN ĐÊM','XÔI DÍNH KHÔNG THOÁT','BÁN XÔI, CỨU THẾ GIỚI'],draw:t=>act.put(2,'nem',82,232+t,5.2)},
    {name:'CHÚ SÁU',c:'#62e08a',ranks:['CHẠY XE BẰNG NIỀM TIN','TỚI LIỀN, HAI PHÚT','VUA ĐƯỜNG TẮT'],draw:t=>act.put(3,'nhay',90,232+t,4.6)},
    {name:'ÔNG CHÍN',c:'#86b2ff',ranks:['TUÝT MỘT CÁI LÀ IM','GÁC HẺM 30 NĂM','NGỦ GỤC CÓ TỔ CHỨC'],draw:t=>act.put(4,'danh',88,232+t,5.2)},
    {name:'CẢ HẺM',c:'#8dffc4',ranks:['ĐỦ MẶT 9/9','CẢ HẺM CHỐNG LƯNG','CÒN THIẾU BẠN'],draw:t=>C.crew(9,t*9+40,232)},
    {name:'VUA HẾT PIN',c:'#ff8a4f',ranks:['CÒN 1% VẪN ĐÒI LÀM VUA','CHÚA TỂ SẬP NGUỒN','MỆT NHƯNG MÀ NGẦU'],draw:t=>{glow(90,150,80,78,'#ff7a3d',.4);sp(KING.danh,21,106+t,3);}},
    {name:'VUA MẤT SÓNG',c:'#5fe08a',ranks:['MỘT VẠCH CŨNG LÀ SÓNG','LAG LÀ NGHỆ THUẬT','ĐANG TẢI TÍNH CÁCH'],draw:t=>{glow(90,150,80,78,'#54c264',.35);sp(VUA,34,80+t,2);}},
    {name:'MÁY CŨ',c:'#ffb98a',ranks:['XIN NGHỈ MỘT BỮA','PIN CHAI, TIM KHÔNG CHAI','ĐỪNG RÚT SẠC EM'],draw:t=>{glow(90,160,70,74,'#ffb36b',.45);sp(PHONE.met,51,114+t,6);}},
    {name:'TIẾN SĨ ĐÙM',c:'#7dff9a',ranks:['HAI NGÓN LÀ ĐỦ','ĐÙM CẢ THẾ GIỚI','SỢ ĐÚNG MỘT CHIẾC DÉP'],draw:t=>{glow(90,150,80,78,'#5dff9a',.4);sp(DUM.danh,21,106+t,3);}}
  ];
  const quotes=['CÒN 1% LÀ CÒN CHIẾN!','MỆT THÌ SẠC. SẠC XONG QUẬY TIẾP.','HẾT PIN XÃ HỘI, XIN PHÉP VỀ TRƯỚC.','ĐỪNG GỌI. ĐANG SẠC.',
    'CHƯA ĂN XÔI THÌ KHOAN CỨU THẾ GIỚI.','AI TẮT WI-FI CỦA BÀ?','HẺM NHỎ MÀ CÁI GÌ CŨNG CÓ.','NGHỈ MỘT BỮA CHỨ CÓ NGHỈ LUÔN ĐÂU.','DÉP THÌ CÓ, KIÊN NHẪN THÌ HẾT.',
    'ĐI ĐÂU? HAI CHỤC!','NHÀ BAO VIỆC MÀ VẪN ĐI CỨU HẺM.','TÔI KHÔNG TRỄ. TÔI ĐANG CẬP NHẬT.','NGỦ SỚM CŨNG LÀ SIÊU NĂNG LỰC.','MẤT SÓNG CHỨ KHÔNG MẤT CHẤT.'];
  const skies=[['#1a0b38','#8c2f6a','#ff9a5c'],['#071a30','#11606d','#5fe0b0'],['#22061c','#a81f4a','#ffb36b'],['#0a1038','#4455c8','#b9d4ff'],['#1c1406','#a8741d','#ffe59a'],['#160a2a','#6a35b8','#ff9ad6']];
  const store={get(k){try{return localStorage.getItem(k)||'';}catch{return '';}},set(k,v){try{localStorage.setItem(k,v);}catch{}}};
  // Chỉ nhận chữ, số và dấu câu có trong bộ chữ pixel.
  const clean=(str,n)=>String(str||'').normalize('NFC').toUpperCase().replace(/[^A-ZÀ-ỸĐ0-9 .,!?:%\/+\-"()]/g,'').replace(/\s+/g,' ').trim().slice(0,n).trim();
  const st={who:0,rank:0,sky:0,quote:0,own:'',draft:'',name:clean(store.get('h7-ten'),14)};
  const next=(k,n)=>{st[k]=(st[k]+1)%n;};
  function fit(str,y,c,big,width=168){
    const k=E.typeWidth(str,big)<=width?big:E.typeWidth(str,2)<=width?2:1;
    mid(str,91,y+1.5,ink,k);mid(str,90,y,c,k);return k;
  }
  // Tách danh hiệu thành hai dòng cân nhau, tránh rớt một chữ lẻ.
  function halves(str){
    const w=str.split(' ');let best=null,min=1e9;
    for(let i=1;i<w.length;i++){
      const pair=[w.slice(0,i).join(' '),w.slice(i).join(' ')],n=Math.max(...pair.map(s=>E.typeWidth(s,2)));
      if(n<min){min=n;best=pair;}
    }
    return best;
  }
  // Chữ dài không có dấu cách (kiểu HAHAHA...) được bẻ dòng để không tràn mép.
  function wrap(str){
    const out=[];
    for(let word of str.split(' ')){
      while(E.typeWidth(word)>156){let n=word.length;while(E.typeWidth(word.slice(0,n))>156)n--;out.push(word.slice(0,n));word=word.slice(n);}
      out.push(word);
    }
    while(out.length>1&&E.lines(out.join(' '),160).length>3)out.pop();
    return out.join(' ');
  }
  function draw(t){
    const who=cast[st.who],sky=skies[st.sky],z=Math.sin(t/18)*1.2;
    E.awake=true;E.off(0,0);E.grad(0,320,[ink,sky[0],sky[1],sky[2],sky[1],sky[0],ink]);
    // Tia sáng toả từ sau lưng nhân vật.
    for(let i=0;i<18;i++){const a=i*.349+.1,c=M(sky[2],white,.25);for(let q=30;q<190;q+=2.2)for(let d=-1;d<=1;d++){const e=a+d*.03,X=90+Math.cos(e)*q,Y=150+Math.sin(e)*q;if(Y>60&&Y<232&&((q*1.3|0)+i)%3)E.rect(X,Y,1,1,c);}}
    glow(90,150,88,80,sky[2],.6);
    for(let i=0;i<14;i++){const w=9+i*7%8,h=14+i*29%34;r(i*13-3,234-h,w+4,h,M(sky[0],ink,.25));for(let j=0;j<3;j++)if((i+j)%3)r(i*13,238-h+j*7,2,3,M(gold,sky[0],.35));}
    r(0,232,180,88,'#0d0a20');r(0,232,180,1.5,who.c);
    who.draw(z);
    E.grad(0,14,[ink,ink]);for(let y=14;y<62;y+=.5)for(let x=(y*2)%2/2;x<180;x+=1)if(y<54||(x+y)%2)E.fine(x,y,ink);
    r(0,62,180,1.5,who.c);
    txt('HẺM 7 AVENJER',90,8,who.c);
    const rank=who.ranks[st.rank%who.ranks.length],one=E.typeWidth(rank,2)<=170,rows=one?[rank]:halves(rank);
    rows.forEach((row,i)=>mid(row,91,(one?34:26)+i*20+1.5,M(who.c,ink,.5),2));
    rows.forEach((row,i)=>mid(row,90,(one?34:26)+i*20,dy=>dy<3?white:gold,2));
    const words=E.lines(st.own||quotes[st.quote],160);
    words.slice(0,3).forEach((row,i)=>mid(row,90,248-(words.length>2?4:0)+i*14,white));
    const y=284;r(12,y-6,156,1,'#4a4064');
    fit(st.name||who.name,y,who.c,2);
    txt((st.name?'THÀNH VIÊN THỨ 10  /  ':'')+'NGÀY HẾT PIN',90,308,'#b7a9cf');E.awake=false;
  }
  return {draw,cast,quotes,state:st,
    who(){next('who',cast.length);st.rank=0;},rank(){st.rank=(st.rank+1)%cast[st.who].ranks.length;},sky(){next('sky',skies.length);},
    quote(){st.own='';next('quote',quotes.length);},
    shuffle(rand=Math.random){st.who=rand()*cast.length|0;st.rank=rand()*3|0;st.sky=rand()*skies.length|0;st.quote=rand()*quotes.length|0;},
    setName(v){st.name=clean(v,14);store.set('h7-ten',st.name);},setQuote(v){st.own=wrap(clean(v,60));st.draft=st.own;},clean
  };
};
