(function(){
  var root=document.getElementById('faq'); if(!root) return;
  var items=[].slice.call(root.querySelectorAll('details'));
  var KEY='n21_faq_v2', TOTAL=items.length, XP_LEVEL=50;
  var ENDPOINT=window.N21_FAQ_ENDPOINT||'';

  var st={seen:[],xp:0,asked:0,unanswered:[]};
  try{Object.assign(st,JSON.parse(localStorage.getItem(KEY)||'{}'))}catch(e){}
  function save(){try{localStorage.setItem(KEY,JSON.stringify(st))}catch(e){}}

  var $=function(id){return document.getElementById(id)};
  var lv=$('fqLv'),bar=$('fqBar'),xp=$('fqXp'),cnt=$('fqCount'),chat=$('fqChat'),form=$('fqForm'),input=$('fqInput'),reward=$('fqReward');
  var btn=form.querySelector('button');
  var badges=[].slice.call(root.querySelectorAll('.fq-badges span'));
  var history=[];

  /* ---------- Busca ---------- */
  function norm(s){return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9 ]/g,' ')}
  var STOP=('a o as os de da do das dos e em um uma que para por com como voce voces nos se na no nas ao qual quais quando onde sao ser tem '+
            'quero gostaria preciso posso fazer faz fazem voces ola oi bom dia sobre mais muito pode podem esta estao').split(' ');
  var BRAND=['nucleo']; // o nome da marca não ajuda a achar resposta
  function tokens(s){return norm(s).split(/\s+/).filter(function(w){return w.length>2&&STOP.indexOf(w)<0&&BRAND.indexOf(w)<0})}
  function stems(s){return tokens(s).map(function(w){return w.slice(0,5)})}

  // Itens do FAQ (abrem o <details> correspondente)
  var faq=items.map(function(d,i){
    return {type:'faq',i:i,el:d,
      st:stems((d.getAttribute('data-k')||'')+' '+d.querySelector('summary').textContent),
      a:d.querySelector('p').textContent};
  });

  // Base local: usada quando a IA não está disponível
  var KB=[
    {k:'contratar contratação contrato orçamento proposta preço valor quanto custa investimento serviço trabalhar parceria',
     a:'Não trabalhamos com pacotes fechados: cada projeto começa com uma conversa para entender o momento e os desafios da sua marca. A partir daí montamos um planejamento sob medida. O caminho mais rápido é clicar em "Fale conosco" e contar o que você precisa.'},
    {k:'reputação reputacao imagem marca confiança credibilidade percepção construir fortalecer melhorar posicionamento',
     a:'Reputação é o que o público pensa e sente sobre a sua marca, e ela se constrói com consistência: posicionamento claro, comunicação transparente, bom relacionamento com os públicos e entrega do que se promete. Ela pode ser acompanhada com monitoramento de menções, pesquisa de percepção e análise de sentimento.'},
    {k:'crise crises gestão gerenciar lidar comunicado polêmica problema cancelamento negativa ataque escândalo vazamento',
     a:'Numa crise, os primeiros passos são:\n• Monitorar o que está sendo dito e medir o tamanho do problema\n• Reunir a liderança e definir um porta-voz\n• Responder rápido, com transparência e sem apagar críticas\n• Acompanhar o impacto e agir na recuperação da imagem\nSe a crise está acontecendo agora, fale com a nossa equipe pelo botão "Fale conosco".'},
    {k:'prevenir prevenção evitar plano risco riscos preparar preparação treinamento simulação protocolo',
     a:'A melhor gestão de crise acontece antes dela: mapear riscos, ter um plano com responsáveis e canais definidos, preparar porta-vozes e deixar mensagens-base prontas. Marcas que se preparam respondem mais rápido e com menos desgaste.'},
    {k:'monitoramento monitorar menções redes sociais métricas medir sentimento acompanhar escuta',
     a:'Monitorar a reputação é acompanhar menções à marca em redes, imprensa e sites de avaliação, observar o sentimento e identificar sinais de problema cedo. Isso permite agir antes que um incômodo vire crise.'}
  ].map(function(e){e.type='kb';e.st=stems(e.k);return e});

  function score(entry,qs){
    var sc=0;qs.forEach(function(w){if(entry.st.indexOf(w)>-1)sc++});return sc;
  }
  function pick(list,q){
    var qs=stems(q),top=null,max=0;
    list.forEach(function(e){var s=score(e,qs);if(s>max){max=s;top=e}});
    // pergunta curta basta com 1 acerto; pergunta longa exige 2
    var need=qs.length<=2?1:2;
    return max>=need?top:null;
  }

  /* ---------- Gamificação ---------- */
  function render(){
    var level=Math.floor(st.xp/XP_LEVEL)+1;
    lv.textContent=level;
    bar.style.width=((st.xp%XP_LEVEL)/XP_LEVEL*100)+'%';
    xp.textContent=st.xp;
    cnt.textContent=st.seen.length;
    badges.forEach(function(b){
      var on=st.seen.length>=+b.getAttribute('data-b');
      if(on&&!b.classList.contains('on')&&b.dataset.ready) burst();
      b.classList.toggle('on',on);
    });
    setTimeout(function(){badges.forEach(function(b){b.dataset.ready=1})},50);
    items.forEach(function(d,i){d.classList.toggle('done',st.seen.indexOf(i)>-1)});
    reward.hidden=st.seen.length<TOTAL;
  }
  function popXP(txt,el){
    var r=(el||root).getBoundingClientRect();
    var p=document.createElement('div');
    p.className='fq-xp-pop';p.textContent=txt;
    p.style.left=Math.min(r.right-70,innerWidth-90)+'px';
    p.style.top=Math.max(r.top+10,80)+'px';
    document.body.appendChild(p);setTimeout(function(){p.remove()},1000);
  }
  function burst(){
    var em=['🎉','✨','🧡','⭐'];
    for(var i=0;i<14;i++){(function(i){
      var p=document.createElement('div');
      p.className='fq-xp-pop';p.textContent=em[i%4];
      p.style.left=(30+Math.random()*40)+'vw';
      p.style.top=(40+Math.random()*20)+'vh';
      p.style.animationDelay=(i*40)+'ms';
      document.body.appendChild(p);setTimeout(function(){p.remove()},1400);
    })(i)}
  }
  function award(i,amount,el){
    if(st.seen.indexOf(i)>-1) return;
    st.seen.push(i);st.xp+=amount;save();
    popXP('+'+amount+' XP',el);render();
  }
  items.forEach(function(d,i){
    d.addEventListener('toggle',function(){if(d.open)award(i,10,d)});
  });
  function bonusXP(n){
    if(st.asked>10) return; // limite para não virar farm de XP
    st.xp+=n;save();popXP('+'+n+' XP',form);render();
  }

  /* ---------- Chat ---------- */
  function say(text,who,html){
    var m=document.createElement('div');m.className='fq-m '+who;
    if(html)m.innerHTML=html;else m.textContent=text;
    chat.appendChild(m);return m;
  }
  function pushHistory(role,content){
    history.push({role:role,content:content});
    if(history.length>8)history.shift();
  }
  function noAnswer(q){
    if(st.unanswered.indexOf(q)<0){st.unanswered.push(q);save()}
    return 'Essa eu prefiro responder com calma. Fale direto com a nossa equipe e conte o seu caso: <a href="#contato">Fale conosco</a>';
  }

  function showFaq(hit,bubble){
    bubble.textContent=hit.a;
    hit.el.open=true;
    hit.el.classList.add('hit');
    hit.el.scrollIntoView({behavior:'smooth',block:'center'});
    setTimeout(function(){hit.el.classList.remove('hit')},1300);
    if(st.seen.indexOf(hit.i)>-1) bonusXP(5);
  }

  function askAI(q){
    var ctrl=('AbortController' in window)?new AbortController():null;
    var timer=setTimeout(function(){if(ctrl)ctrl.abort()},20000);
    return fetch(ENDPOINT,{
      method:'POST',
      headers:{'Content-Type':'application/json'},
      body:JSON.stringify({question:q,history:history}),
      signal:ctrl?ctrl.signal:undefined
    }).then(function(r){
      clearTimeout(timer);
      if(!r.ok)throw new Error('http');
      return r.json();
    }).then(function(d){
      if(!d.answer)throw new Error('empty');
      return d.answer;
    });
  }

  form.addEventListener('submit',function(e){
    e.preventDefault();
    var q=input.value.trim();if(!q)return;
    input.value='';
    say(q,'u');
    var bubble=say('','b','<span class="fq-dots"><i></i><i></i><i></i></span>');
    input.disabled=true;btn.disabled=true;
    st.asked++;

    function done(){input.disabled=false;btn.disabled=false;input.focus({preventScroll:true});save()}
    function local(){
      var hit=pick(KB,q);
      if(hit){bubble.textContent=hit.a;pushHistory('user',q);pushHistory('assistant',hit.a);bonusXP(5)}
      else{bubble.innerHTML=noAnswer(q)}
      done();
    }

    // 1) pergunta que bate com um item do FAQ → abre o item
    var faqHit=pick(faq,q);
    if(faqHit){
      setTimeout(function(){showFaq(faqHit,bubble);pushHistory('user',q);pushHistory('assistant',faqHit.a);done()},700);
      return;
    }
    // 2) IA (perguntas abertas sobre reputação, crise etc.)
    if(ENDPOINT){
      askAI(q).then(function(ans){
        bubble.textContent=ans;
        pushHistory('user',q);pushHistory('assistant',ans);
        bonusXP(5);done();
      }).catch(local); // 3) se a IA falhar, usa a base local
      return;
    }
    // sem endpoint: só base local
    setTimeout(local,700);
  });

  render();
})();