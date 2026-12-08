const posts=[
{id:'reputacao-de-marca-em-90-dias',cat:'Reputação',t:'Como construir reputação de marca em 90 dias',x:'Um roteiro prático para sair do improviso e fazer sua marca ser lembrada pelos motivos certos.',d:'24 nov 2026',r:5,c:['#ff9d4d','#0A2B85'],b:['Reputação não nasce de uma campanha isolada. Ela se forma pela soma de tudo o que o público vê, ouve e vive com a sua marca, e por isso começa com consistência.','## Mês 1: diagnóstico','Mapeie como a marca é percebida hoje, quais pontos de contato existem e o que clientes e parceiros dizem quando você não está na sala. Defina três mensagens centrais e use apenas elas.','## Mês 2: presença','Publique com frequência e com propósito. Cada conteúdo deve responder a uma dúvida real do seu público ou mostrar um resultado concreto.','## Mês 3: prova','Reúna depoimentos, números e casos. Confiança se constrói com evidência, e esse é o momento de transformar o que foi feito em prova pública.']},
{id:'como-escolher-creators',cat:'Creators',t:'Como escolher o creator certo para a sua marca',x:'Seguidores importam, mas alinhamento de valores e qualidade da audiência importam mais.',d:'19 nov 2026',r:4,c:['#6f8cf0','#061a5c'],b:['Muitas parcerias falham porque a escolha parte do tamanho da audiência. O ponto de partida deve ser outro: quem fala com as pessoas que você quer alcançar, e como.','## Três critérios','Alinhamento de valores, qualidade do engajamento e histórico de entregas. Um creator com audiência menor e atenta costuma gerar mais resultado do que um perfil grande e distante.','## Combine antes de publicar','Alinhe objetivo, formato, prazo e métricas por escrito. Parcerias claras rendem conteúdo mais natural e relações que continuam depois da campanha.']},
{id:'metricas-que-importam',cat:'Dados',t:'Métricas que importam na comunicação',x:'Alcance é só o começo. Veja quais números ajudam a decidir o próximo passo.',d:'12 nov 2026',r:6,c:['#F6C99A','#ff8a2b'],b:['Relatório cheio de números não é o mesmo que inteligência analítica. O que importa é ligar cada métrica a uma decisão.','## Do alcance ao resultado','Comece pelo objetivo do projeto. Se é reconhecimento, observe alcance qualificado e menções. Se é relacionamento, acompanhe respostas, salvamentos e o retorno de quem já conhece a marca.','## Um ritual simples','Revise os números todo mês e escolha o que manter, o que ajustar e o que parar. Dados só geram valor quando mudam o plano.']},
{id:'conteudo-estrategico',cat:'Conteúdo',t:'Conteúdo estratégico: do planejamento à publicação',x:'Como organizar ideias, calendário e revisão para entregar com qualidade e sem correria.',d:'05 nov 2026',r:5,c:['#ff9d4d','#6f8cf0'],b:['Criatividade rende mais quando tem estrutura. Um bom processo libera tempo para pensar em ideias em vez de apagar incêndios.','## Pilares de conteúdo','Defina de dois a quatro temas que representam a marca. Todo conteúdo deve se encaixar em um deles, o que mantém a comunicação coerente.','## Calendário e revisão','Planeje com antecedência, deixe espaço para assuntos do momento e reserve uma etapa de revisão antes de publicar.']},
{id:'crise-de-imagem',cat:'Reputação',t:'Como agir nas primeiras horas de uma crise de imagem',x:'Rapidez, transparência e uma voz única fazem mais diferença do que a resposta perfeita.',d:'28 out 2026',r:4,c:['#6f8cf0','#ff8a2b'],b:['Em uma crise, o silêncio costuma ser interpretado como omissão. Mas responder depressa e sem alinhamento também gera ruído.','## Nas primeiras horas','Reúna os fatos, escolha um porta-voz e publique uma primeira posição curta e honesta. Informe quando haverá novas atualizações.','## Depois da tempestade','Corrija o que causou o problema, comunique a mudança e acompanhe a percepção do público nas semanas seguintes.']}
];
const $=s=>document.querySelector(s);
const pages={home:$('#home'),blog:$('#pblog'),post:$('#ppost')};
let cat='Todos';
const card=p=>`<a class="bcard" href="#artigo-${p.id}"><div class="cv" style="--a:${p.c[0]};--b:${p.c[1]}"></div><div class="bm"><span class="tag">${p.cat}</span><h3>${p.t}</h3><p>${p.x}</p><small><span>${p.d}</span><span>${p.r} min de leitura</span></small></div></a>`;
function list(){
 const cats=['Todos',...new Set(posts.map(p=>p.cat))];
 $('#chips').innerHTML=cats.map(c=>`<button type="button" aria-pressed="${c===cat}" data-c="${c}">${c}</button>`).join('');
 $('#bgrid').innerHTML=posts.filter(p=>cat==='Todos'||p.cat===cat).map(card).join('');
}
$('#chips').addEventListener('click',e=>{const b=e.target.closest('button');if(b){cat=b.dataset.c;list()}});
function post(p){
 const rel=posts.filter(x=>x!==p&&x.cat===p.cat).concat(posts.filter(x=>x!==p&&x.cat!==p.cat)).slice(0,2);
 $('#ppost').innerHTML=`<article class="art"><div class="wrap"><a class="back" href="#blog">Voltar ao blog</a><div><span class="tag">${p.cat}</span></div><h1>${p.t}</h1><div class="meta"><span>${p.d}</span><span>${p.r} min de leitura</span></div><div class="cv" style="--a:${p.c[0]};--b:${p.c[1]}"></div>${p.b.map(s=>s.startsWith('## ')?`<h3>${s.slice(3)}</h3>`:`<p>${s}</p>`).join('')}<div class="boxcta"><b>Quer fortalecer a reputação da sua marca?</b><a class="btn" href="#contato">Fale conosco</a></div><div class="rel"><h2>Leia também</h2><div class="bgrid">${rel.map(card).join('')}</div></div></div></article>`;
}
function route(){
 const h=location.hash.slice(1),p=posts.find(x=>'artigo-'+x.id===h);
 for(const k in pages)pages[k].hidden=true;
 if(h==='blog'){pages.blog.hidden=false;list();document.title='Blog — Núcleo 21';scrollTo(0,0)}
 else if(p){post(p);pages.post.hidden=false;document.title=p.t+' — Núcleo 21';scrollTo(0,0)}
 else{pages.home.hidden=false;document.title='Núcleo 21 — Marcas fortes nascem de conexões reais';const e=h&&document.getElementById(h);e?e.scrollIntoView():scrollTo(0,0)}
}
$('#prev').innerHTML=posts.slice(0,3).map(card).join('');
addEventListener('hashchange',route);route();
