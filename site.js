/* ===================== DADOS ===================== */
const DATA = (() => {
const T = (o) => Object.assign({ brazil:false, indie:false, season:null }, o);
return [
T({ id:"mare-alta", titulo:"Maré Alta", ano:2022, sinopse:"Uma pescadora volta à vila onde cresceu para vender o barco da família. A cada noite, a maré sobe um pouco mais e revela o que ficou submerso.", genero:"drama", formato:"Filme", duracao:98, classif:"12", clima:["chorar","reflexão"], brazil:true, indie:true, cores:["#1d4e6b","#F0B35A","#0e2a3a"], padrao:"arcos" }),
T({ id:"quintal-dos-santos", titulo:"O Quintal dos Santos", ano:2023, sinopse:"Três gerações de uma família disputam um terreno no subúrbio carioca e descobrem que a briga é menos sobre a casa do que sobre a memória.", genero:"comédia", formato:"Filme", duracao:87, classif:"10", clima:["rir","leveza"], brazil:true, indie:false, cores:["#7a3b2e","#F0B35A","#3b1f1a"], padrao:"faixas" }),
T({ id:"lanterna-azul", titulo:"Lanterna Azul", ano:2021, sinopse:"Num farol abandonado, um guarda noturno começa a ouvir a própria voz pedindo socorro pelo rádio. Quem está do outro lado?", genero:"suspense", formato:"Série", temporadas:[
{ n:1, eps:[["O sinal","Um chamado vindo de lugar nenhum muda a rotina do farol.",46],["Frequência","O guarda tenta rastrear a transmissão sem sucesso.",44],["Eco","Ele passa a responder ao próprio eco.",47],["Silêncio","Uma noite sem sinal deixa a vila em alerta.",45],["Torre","A torre revela um quarto fechado há décadas.",49]] },
{ n:2, eps:[["Retorno","A vila tenta esquecer, mas o farol continua aceso.",46],["Mapa","Antigos registros mostram um guarda com o mesmo nome.",48],["Ruído","O rádio volta a transmitir, agora em código.",45],["Fundo do mar","O último farolista desapareceu no inverno de 1979.",50]] }
], duracao:null, classif:"14", clima:["tensão","reflexão"], brazil:true, indie:true, cores:["#0f2a4a","#7fb7e6","#05111f"], padrao:"linhas" }),
T({ id:"cafe-com-leite", titulo:"Café com Leite", ano:2024, sinopse:"Um barista de bairro e uma cliente que aparece todo dia às sete começam a conversar sobre nada e acabam falando de tudo.", genero:"romance", formato:"Série", temporadas:[
{ n:1, eps:[["Sete da manhã","Ela pede o mesmo café há três semanas.",24],["Açúcar","Ele erra o pedido de propósito, só para ouvi-la rir.",26],["Chuva","A cafeteria fecha mais cedo e eles caminham juntos.",25],["Receita","Uma receita de família muda o rumo da conversa.",27],["Troco","Um bilhete escondido na xícara.",23]] },
{ n:2, eps:[["Vizinhança","A rua inteira já torce pelo casal.",25],["Dívidas","O negócio atravessa um mês difícil.",26],["Encontro","Ela aparece com outra pessoa no balcão.",24],["Leite","Tudo volta ao começo, com um café simples.",28]] }
], duracao:null, classif:"10", clima:["leveza","chorar"], brazil:true, indie:true, cores:["#8a5a34","#F5E6CC","#3a2416"], padrao:"arcos" }),
T({ id:"sertao-em-chamas", titulo:"Sertão em Chamas", ano:2020, sinopse:"Um documentarista acompanha uma comunidade que luta para salvar a nascente do rio num ano de seca recorde.", genero:"documentário", formato:"Documentário", duracao:112, classif:"L", clima:["reflexão","chorar"], brazil:true, indie:true, cores:["#8f3b1b","#F0B35A","#2b1208"], padrao:"sol" }),
T({ id:"ultimo-bonde", titulo:"O Último Bonde", ano:2019, sinopse:"No dia em que a linha de bonde é desativada, moradores de uma cidade do interior fazem uma última viagem, cada um com um segredo.", genero:"drama", formato:"Filme", duracao:104, classif:"12", clima:["chorar","reflexão"], brazil:true, indie:true, cores:["#3c3f4a","#D9C9A3","#1a1c22"], padrao:"faixas" }),
T({ id:"corredor-14", titulo:"Corredor 14", ano:2023, sinopse:"Um hotel de cinco andares guarda uma porta que não aparece na planta. A recepcionista noturna decide descobrir para onde ela leva.", genero:"terror", formato:"Filme", duracao:91, classif:"16", clima:["tensão","adrenalina"], brazil:false, indie:true, cores:["#4a0f1f","#e0584a","#12050a"], padrao:"linhas" }),
T({ id:"raiz-quadrada", titulo:"Raiz Quadrada", ano:2022, sinopse:"Uma professora de matemática em escola pública transforma uma aula de cálculo numa aventura de detetive para sua turma mais rebelde.", genero:"comédia", formato:"Curta", duracao:12, classif:"L", clima:["rir","leveza"], brazil:true, indie:true, cores:["#2f6b4f","#F0B35A","#0d2a1f"], padrao:"sol" }),
T({ id:"pequeno-universo", titulo:"Pequeno Universo", ano:2021, sinopse:"Dentro de uma caixa de sapatos, um besouro constrói um planeta inteiro com restos de lixo e sonhos de viajar.", genero:"animação", formato:"Curta", duracao:8, classif:"L", clima:["leveza","rir"], brazil:false, indie:true, cores:["#2c4f9c","#f4c26b","#0c1a3a"], padrao:"arcos" }),
T({ id:"fio-de-prata", titulo:"Fio de Prata", ano:2024, sinopse:"Uma costureira de Belém recebe a encomenda de um vestido para um casamento que ninguém na família quer ver acontecer.", genero:"romance", formato:"Curta", duracao:15, classif:"L", clima:["chorar","leveza"], brazil:true, indie:true, cores:["#6b5b95","#d9d2e9","#241c3a"], padrao:"linhas" }),
T({ id:"ponte-dos-ventos", titulo:"A Ponte dos Ventos", ano:2018, sinopse:"Duas cidades separadas por um rio dependem de uma ponte que só abre no inverno. Um menino decide atravessá-la sozinho.", genero:"drama", formato:"Filme", duracao:129, classif:"10", clima:["reflexão","chorar"], brazil:false, indie:false, cores:["#2a5d7c","#bcd9e8","#0f2535"], padrao:"faixas" }),
T({ id:"ultimo-da-fila", titulo:"Último da Fila", ano:2024, sinopse:"Num concurso de filas em repartição pública, cada pessoa conta a história que a trouxe ali. A comédia se revela um retrato do país.", genero:"comédia", formato:"Filme", duracao:82, classif:"12", clima:["rir","reflexão"], brazil:true, indie:true, cores:["#b5552a","#F0B35A","#3d1708"], padrao:"sol" }),
T({ id:"silencio-no-porao", titulo:"Silêncio no Porão", ano:2020, sinopse:"Uma família muda para uma casa antiga e percebe que o porão é o único lugar onde o barulho da cidade não entra.", genero:"suspense", formato:"Filme", duracao:95, classif:"14", clima:["tensão","reflexão"], brazil:false, indie:true, cores:["#1c1c24","#8aa1b8","#07070a"], padrao:"linhas" }),
T({ id:"rota-do-cacau", titulo:"Rota do Cacau", ano:2023, sinopse:"Produtores de cacau da Bahia reconstroem uma fazenda destruída por uma vassoura-de-bruxa e reencontram a própria história.", genero:"documentário", formato:"Documentário", duracao:76, classif:"L", clima:["reflexão"], brazil:true, indie:true, cores:["#5a3217","#c9873e","#22120a"], padrao:"sol" }),
T({ id:"gelo-e-sal", titulo:"Gelo e Sal", ano:2019, sinopse:"Um estudante de oceanografia e um pescador de inverno dividem o mesmo barco durante uma tempestade que dura uma semana.", genero:"drama", formato:"Série", temporadas:[
{ n:1, eps:[["Partida","O barco sai do porto sem previsão de volta.",42],["Vento norte","A tripulação enfrenta a primeira tormenta.",44],["Sal","Um erro de navegação revela segredos.",43],["Madrugada","A rede rompe e tudo muda.",45]] },
{ n:2, eps:[["Ilha","Eles encontram abrigo numa ilha abandonada.",41],["Mapas","Uma carta antiga aponta para o interior.",42],["Terra firme","O retorno traz mais perguntas que respostas.",46]] }
], duracao:null, classif:"12", clima:["tensão","reflexão"], brazil:false, indie:false, cores:["#24485c","#9fd0e0","#0b1a24"], padrao:"arcos" }),
T({ id:"noite-de-feira", titulo:"Noite de Feira", ano:2022, sinopse:"Em uma feira noturna de cidade pequena, um vendedor de pamonha e uma cantora de forró têm uma noite para salvar a festa.", genero:"comédia", formato:"Curta", duracao:25, classif:"L", clima:["rir","leveza"], brazil:true, indie:true, cores:["#c43d3d","#F0B35A","#3a0d0d"], padrao:"faixas" }),
T({ id:"as-cores-do-tempo", titulo:"As Cores do Tempo", ano:2021, sinopse:"Um pintor que perdeu a visão reconstrói seus quadros a partir das lembranças de quem o amou.", genero:"animação", formato:"Filme", duracao:84, classif:"L", clima:["chorar","leveza"], brazil:false, indie:false, cores:["#c26fa3","#f2c6a0","#3a1e35"], padrao:"sol" }),
T({ id:"jardim-de-vidro", titulo:"Jardim de Vidro", ano:2024, sinopse:"Numa estufa esquecida, uma jardineira encontra cartas de amor que nunca foram entregues e decide responder a todas.", genero:"romance", formato:"Filme", duracao:118, classif:"12", clima:["chorar","leveza"], brazil:true, indie:true, cores:["#2f7a6b","#9fe0cf","#0d2b25"], padrao:"linhas" }),
T({ id:"sinal-verde", titulo:"Sinal Verde", ano:2017, sinopse:"Um motorista de aplicativo passa uma noite inteira em 40 corridas, e cada passageiro muda um pouco o rumo da sua vida.", genero:"drama", formato:"Série", temporadas:[
{ n:1, eps:[["Primeira corrida","Ele aceita a viagem mais longa do ano.",28],["Chuva forte","Um passageiro pede para não ir ao destino.",30],["Aeroporto","A madrugada traz uma despedida.",29],["Amanhecer","Ele volta para casa pela primeira vez.",31],["Sem bandeira","O carro quebra e tudo fica em aberto.",27]] },
{ n:2, eps:[["Volta","Ele retoma o volante com medo.",29],["Passageira","Uma mulher quer ser levada até a infância.",30],["Pausa","A rotina pesa mais que o trânsito.",28]] },
{ n:3, eps:[["Destino","A última corrida é para o próprio pai.",32],["Tarifa","A conta final cobra mais que dinheiro.",31],["Bandeira branca","Tudo volta a ser possível.",30],["Sinal verde","Ele aceita uma nova rota.",33]] }
], duracao:null, classif:"14", clima:["reflexão","chorar"], brazil:true, indie:true, cores:["#1f8a54","#F0B35A","#0a2a18"], padrao:"faixas" }),
T({ id:"campo-minado", titulo:"Campo Minado", ano:2024, sinopse:"Num vilarejo que nunca teve luz elétrica, uma professora cria um clube de astronomia e descobre que o céu também é disputado.", genero:"drama", formato:"Curta", duracao:23, classif:"10", clima:["reflexão","leveza"], brazil:true, indie:true, cores:["#3b2a6b","#c9b6f2","#150e2e"], padrao:"arcos" })
,T({ id:"spring", titulo:"Spring", ano:2019, sinopse:"Uma jovem pastora e seu cão enfrentam espíritos ancestrais para que o ciclo das estações continue. Curta de animação de Andy Goralczyk, produzido pelo Blender Animation Studio.", genero:"animação", formato:"Curta", duracao:8, classif:"Sem indicação BR", clima:["leveza","reflexão"], brazil:false, indie:true, cores:["#3e634a","#d3c27c","#1b302a"], padrao:"arcos" })
];
})();

const MOODS = [
{ id:"rir", label:"Quero rir", desc:"Comédias e curtas leves", tipo:"clima", valor:"rir", dot:"#F0B35A" },
{ id:"tempo30", label:"Tenho 30 minutos", desc:"Até 30 minutos de duração", tipo:"duracao", valor:30, dot:"#7fb7e6" },
{ id:"suspense", label:"Um bom suspense", desc:"Tensão do começo ao fim", tipo:"genero", valor:"suspense", dot:"#e0584a" },
{ id:"hora", label:"Só uma horinha", desc:"Entre 30 e 60 minutos", tipo:"duracao", valor:60, dot:"#9fe0cf" },
{ id:"br", label:"Cinema brasileiro", desc:"Produções nacionais", tipo:"origem", valor:"br", dot:"#c9873e" },
{ id:"chorar", label:"Pra chorar", desc:"Histórias que pegam fundo", tipo:"clima", valor:"chorar", dot:"#c26fa3" },
{ id:"leve", label:"Algo leve", desc:"Leveza e bom humor", tipo:"clima", valor:"leveza", dot:"#f4c26b" }
];

/* ===================== STORAGE ===================== */
const STORE_KEY = "sessaoAberta:v2";
const Storage_ = {
load(){
try{
const raw = localStorage.getItem(STORE_KEY);
const d = raw ? JSON.parse(raw) : null;
const saved=Array.isArray(d?.saved)?d.saved.filter(x=>typeof x==="string"&&findTitle(x)):[];
const progress=Object.fromEntries(Object.entries(d?.progress||{}).filter(([k,v])=>/^[a-z0-9-]+(?:\|\d+-\d+)?$/.test(k)&&findTitle(k.split("|")[0])&&Number.isFinite(v?.pos)&&Number.isFinite(v?.dur)&&v.pos>0&&v.pos<v.dur));
return {saved,progress,lastEp:{}};

}catch(e){ return { saved:[], progress:{}, lastEp:{} }; }
},
save(state){
try{ localStorage.setItem(STORE_KEY, JSON.stringify(state)); }catch(e){}
},
state: null,
init(){ this.state = this.load(); },
persist(){ this.save(this.state); }
};

/* ===================== HELPERS ===================== */
const $ = (s, r=document) => r.querySelector(s);
const $$ = (s, r=document) => Array.from(r.querySelectorAll(s));
const esc = (s) => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const pad = (n) => String(n).padStart(2,"0");
const fmtClock = (s) => { s = Math.max(0, Math.floor(s)); const h = Math.floor(s/3600), m = Math.floor((s%3600)/60), ss = s%60; return h ? `${h}:${pad(m)}:${pad(ss)}` : `${pad(m)}:${pad(ss)}`; };
const fmtDur = (t) => t.formato === "Série" ? `${t.temporadas.length} temp. · ${t.temporadas.reduce((a,b)=>a+b.eps.length,0)} ep.` : `${t.duracao} min`;
const fmtDurShort = (t) => t.formato === "Série" ? `${t.temporadas.length} temp.` : `${t.duracao} min`;
const capitalize = (s) => s.charAt(0).toUpperCase() + s.slice(1);
const findTitle = (id) => DATA.find(t => t.id === id);
const epKey = (id, t, e) => `${id}:${t}:${e}`;

function toast(msg){
const host = $("#toastHost");
const el = document.createElement("div");
el.className = "toast";
el.textContent = msg;
host.appendChild(el);
setTimeout(() => { el.style.opacity = "0"; el.style.transition = "opacity .3s"; }, 2600);
setTimeout(() => el.remove(), 3000);
}

/* ===================== ARTE (CSS) ===================== */
function artStyle(t){
const [c1,c2,c3] = t.cores;
return `background:linear-gradient(135deg,${c1} 0%,${c3} 100%)`;
}
function patternHTML(t, big=false){
const [c1,c2,c3] = t.cores;
const p = t.padrao;
let shapes = "";
if (p === "arcos") shapes = `<div style="position:absolute;width:140%;aspect-ratio:1;border-radius:50%;border:${big?'28px':'14px'} solid ${c2};opacity:.35;left:-25%;top:-20%"></div><div style="position:absolute;width:90%;aspect-ratio:1;border-radius:50%;background:${c2};opacity:.22;right:-30%;bottom:-18%"></div>`;
else if (p === "faixas") shapes = `<div style="position:absolute;inset:0;background:repeating-linear-gradient(-22deg,transparent 0 ${big?34:18}px,${c2} ${big?34:18}px ${big?40:21}px);opacity:.28"></div>`;
else if (p === "linhas") shapes = `<div style="position:absolute;inset:0;background:repeating-linear-gradient(0deg,transparent 0 ${big?22:12}px,${c2} ${big?22:12}px ${big?24:13}px);opacity:.18"></div><div style="position:absolute;width:55%;aspect-ratio:1;border-radius:50%;background:${c2};opacity:.45;left:22%;top:18%;filter:blur(${big?30:14}px)"></div>`;
else if (p === "sol") shapes = `<div style="position:absolute;width:70%;aspect-ratio:1;border-radius:50%;background:radial-gradient(circle,${c2} 0%,transparent 70%);opacity:.7;left:15%;top:-10%"></div><div style="position:absolute;left:0;right:0;bottom:0;height:32%;background:linear-gradient(to top,${c3},transparent);opacity:.8"></div>`;
return `<div style="position:absolute;inset:0;overflow:hidden">${shapes}</div>`;
}
function posterHTML(t){
if(t.id==="spring") return '<img class="film-still" src="media/spring.webp" alt="" loading="lazy"><span class="poster-title spring-title">Spring</span>';
return `<div class="poster-art" style="${artStyle(t)}">${patternHTML(t)}</div><div class="poster-grain"></div><span class="poster-tag">${esc(t.formato)}</span><div class="poster-title">${esc(t.titulo)}</div>`;
}
function landArtHTML(t, big=false){
if(t.id==="spring") return '<img class="film-still" src="media/spring.webp" alt="" loading="lazy">';
return `<div class="poster-art" style="${artStyle(t)}">${patternHTML(t, big)}</div><div class="poster-grain"></div>`;
}

/* ===================== RENDER: CARDS ===================== */
function posterCard(t){
return `<button class="item" data-open="${t.id}" aria-label="${esc(t.titulo)}, ${t.ano}, ${esc(t.formato)}">
<div class="poster">${posterHTML(t)}</div>
<div class="card-cap"><strong>${esc(t.titulo)}</strong><span>${t.ano} · ${esc(t.formato)} · ${fmtDurShort(t)}</span></div>
</button>`;
}
function landCard(t, progressPct, remainingTxt){
const p = progressPct != null ? `<div class="progress"><i style="width:${progressPct}%"></i></div>` : "";
const rem = remainingTxt ? `<span>${remainingTxt}</span>` : `<span>${esc(t.formato)} · ${fmtDurShort(t)}</span>`;
return `<button class="land" data-resume="${t.id}" aria-label="${esc(t.titulo)}, ${rem.replace(/<[^>]+>/g,'')}">
<div class="land-art">${landArtHTML(t)}<div class="poster-title" style="position:absolute;left:14px;right:14px;bottom:12px;font-size:1.2rem;font-weight:900;color:#fff;text-shadow:0 2px 10px rgba(0,0,0,.5)">${esc(t.titulo)}</div></div>
${p}
<strong>${esc(t.titulo)}</strong>${rem}
</button>`;
}
function fillRail(id, items){
$("#"+id).innerHTML = items.join("");
}
function renderRails(){
const newest = [...DATA].sort((a,b)=>b.ano-a.ano).slice(0,10);
fillRail("newRail", newest.map(posterCard));
const br = DATA.filter(t=>t.brazil).slice(0,10);
fillRail("brRail", br.map(posterCard));
const shorts = DATA.filter(t=>t.duracao && t.duracao<=25).slice(0,10);
fillRail("shortRail", shorts.map(posterCard));
renderContinue();
}
function renderContinue(){
const st = Storage_.state;
const entries = Object.entries(st.progress || {}).filter(([k,v])=>v && v.pos>=2);
const block = $("#contBlock");
const sub = $("#contSub");
if (!entries.length){
sub.textContent = "Quando você pausar um vídeo, ele aparece aqui para retomar neste navegador.";
fillRail("contRail", []);
return;
}
sub.textContent = "Retome exatamente de onde parou, neste navegador.";
const cards = entries.map(([key, v]) => {
const [id, ep] = key.split("|");
const t = findTitle(id);
if (!t) return "";
const dur = v.dur || (t.duracao ? t.duracao*60 : 2400);
const pct = Math.min(100, Math.round((v.pos/dur)*100));
const remain = Math.max(0, dur - v.pos);
const label = t.formato==="Série" && ep ? `${ep} · ${fmtClock(remain)} restantes` : `${fmtClock(remain)} restantes`;
return landCard(t, pct, label).replace(`data-resume="${id}"`, `data-resume="${key}"`);
}).filter(Boolean);
fillRail("contRail", cards);
}

/* ===================== HOME ===================== */
let heroTitleId = "sertao-em-chamas";
function renderHero(){
const t = findTitle(heroTitleId) || DATA[0];
$("#heroArt").innerHTML = landArtHTML(t, true);
$("#heroTitle").textContent = t.titulo;
$("#heroSyn").textContent = t.sinopse;
const meta = [];
meta.push(`<span class="badge rating">${esc(t.classif)}</span>`);
meta.push(`<span class="badge">${esc(fmtDur(t))}</span>`);
meta.push(`<span class="badge">${capitalize(esc(t.genero))}</span>`);
meta.push(`<span class="badge">${t.ano}</span>`);
if (t.brazil) meta.push(`<span class="badge amber">Produção brasileira</span>`);
$("#heroMeta").innerHTML = meta.join("");
$("#heroPlay").onclick = () => openPlayer(t.id, t.formato==="Série" ? {season:1,ep:1} : null);
$("#heroDetails").onclick = () => { location.hash = `#/titulo/${t.id}`; };
}
function renderMoods(){
$("#moodGrid").innerHTML = MOODS.map(m => `<button class="mood" data-mood="${m.id}" aria-label="${esc(m.label)}: ${esc(m.desc)}">
<span class="mood-dot" style="background:${m.dot}" aria-hidden="true"></span>
<b>${esc(m.label)}</b><small>${esc(m.desc)}</small></button>`).join("");
}

/* ===================== FILTROS / EXPLORAR ===================== */
const filters = { q:"", genero:"", formato:"", duracao:"", clima:[], origem:false, extras:[] };
function readFilterUI(){
filters.q = $("#exploreSearch").value.trim().toLowerCase();
filters.genero = $("#genreSelect").value;
filters.formato = $("#formatSelect").value;
filters.duracao = $("#durSelect").value;
}
function applyFilters(){
const res = DATA.filter(t => {
if (filters.q && !t.titulo.toLowerCase().includes(filters.q)) return false;
if (filters.genero && t.genero !== filters.genero) return false;
if (filters.formato && t.formato !== filters.formato) return false;
if (filters.duracao){
const d = t.formato==="Série" ? 9999 : (t.duracao||0);
const lim = Number(filters.duracao);
if (filters.duracao==="30" && d>30) return false;
if (filters.duracao==="60" && (d<=30 || d>60)) return false;
if (filters.duracao==="100" && (d<=60 || d>100)) return false;
if (filters.duracao==="999" && (t.formato==="Série" ? false : d<=100)) return false;
}
if (filters.clima.length && !filters.clima.every(c => t.clima.includes(c))) return false;
if (filters.origem && !t.brazil) return false;
return true;
});
return res;
}
function renderExplore(){
readFilterUI();
const res = applyFilters();
$("#resultCount").textContent = `${res.length} ${res.length===1?"título":"títulos"}`;
$("#exploreGrid").innerHTML = res.map(posterCard).join("");
$("#emptyState").hidden = res.length > 0;
$("#exploreGrid").hidden = res.length === 0;
renderActiveFilters();
renderMoodChipsState();
}
function renderActiveFilters(){
const chips = [];
if (filters.q) chips.push(["q", `Busca: “${filters.q}”`]);
if (filters.genero) chips.push(["genero", `Gênero: ${capitalize(filters.genero)}`]);
if (filters.formato) chips.push(["formato", `Formato: ${filters.formato}`]);
if (filters.duracao) chips.push(["duracao", `Duração: ${$("#durSelect option:checked").textContent}`]);
filters.clima.forEach(c => chips.push(["clima:"+c, `Clima: ${c}`]));
if (filters.origem) chips.push(["origem", "Cinema brasileiro"]);
$("#activeFilters").innerHTML = chips.map(([k,l]) => `<span class="removable">${esc(l)}<button data-remove="${k}" aria-label="Remover filtro ${esc(l)}">×</button></span>`).join("");
}
function renderMoodChipsState(){
$$("#moodFilters .chip").forEach(b => b.setAttribute("aria-pressed", filters.clima.includes(b.dataset.clima) ? "true":"false"));
}
function buildMoodChips(){
const climas = ["rir","leveza","chorar","reflexão","tensão","adrenalina"];
$("#moodFilters").innerHTML = `<label>Clima</label>` + climas.map(c => `<button class="chip" data-clima="${c}" aria-pressed="false">${capitalize(c)}</button>`).join("");
}
function clearFilters(){
filters.q=""; filters.genero=""; filters.formato=""; filters.duracao=""; filters.clima=[]; filters.origem=false;
$("#exploreSearch").value=""; $("#genreSelect").value=""; $("#formatSelect").value=""; $("#durSelect").value="";
renderExplore();
toast("Filtros limpos");
}
function setFiltersFromMood(m){
filters.q=""; filters.genero=""; filters.formato=""; filters.duracao=""; filters.clima=[]; filters.origem=false;
$("#exploreSearch").value=""; $("#genreSelect").value=""; $("#formatSelect").value=""; $("#durSelect").value="";
if (m.tipo==="clima"){ filters.clima=[m.valor]; }
if (m.tipo==="duracao"){ $("#durSelect").value = String(m.valor); }
if (m.tipo==="genero"){ $("#genreSelect").value = m.valor; }
if (m.tipo==="origem"){ filters.origem = true; }
if (m.id==="leve"){ filters.clima=["leveza"]; }
renderExplore();
}

/* ===================== TÍTULO ===================== */
let currentTitleId = null;
let currentSeason = 1;
function renderTitle(id){
const t = findTitle(id);
if (!t){ $("#titleWrap").innerHTML = `<div class="empty"><h3>Título não encontrado</h3><p>Volte ao catálogo para escolher outro título.</p><div style="margin-top:16px"><a class="btn btn-primary btn-sm" href="#/explorar">Ir para Explorar</a></div></div>`; return; }
currentTitleId = id;
const inList = Storage_.state.saved.includes(id);
const isSerie = t.formato === "Série";
const tags = [`<span class="badge">${esc(t.genero)}</span>`, `<span class="badge">${esc(t.formato)}</span>`, `<span class="badge">${t.ano}</span>`, `<span class="badge">${esc(fmtDur(t))}</span>`, `<span class="badge rating">${esc(t.classif)}</span>`];
if (t.brazil) tags.push(`<span class="badge amber">Produção brasileira</span>`);
if (t.indie) tags.push(`<span class="badge amber">Independente</span>`);
t.clima.forEach(c => tags.push(`<span class="badge">${esc(c)}</span>`));
const seasonBlock = isSerie ? `
<div class="ep-head">
<div><h2 style="margin:0;font-size:1.3rem">Episódios</h2><p class="helper">Escolha a temporada. Uma vinheta da série demonstra a troca de episódios.</p></div>
<label class="sr-only" for="seasonSel">Temporada</label>
<select id="seasonSel" class="input season">${t.temporadas.map(s=>`<option value="${s.n}">Temporada ${s.n} · ${s.eps.length} episódios</option>`).join("")}</select>
</div>
<div class="ep-list" id="epList"></div>` : "";
$("#titleWrap").innerHTML = `
<div class="title-hero">
<div class="poster" style="cursor:default">${posterHTML(t)}</div>
<div>
<span class="badge amber">${isSerie?"Série":"Título"} em destaque</span>
<h1>${esc(t.titulo)}</h1>
<div class="tags">${tags.join("")}</div>
<p class="syn-full" style="margin-top:16px">${esc(t.sinopse)} Uma história de ${esc(t.genero)} com clima de ${t.clima.map(esc).join(" e ")}, pensada para ser vista ${t.formato==="Curta"?"numa pausa do dia":"com calma, sem pressa"}.</p>
${t.id==="spring" ? '<p class="helper">Curta completo · © Blender Foundation · <a href="https://studio.blender.org/projects/spring/pages/about/">Créditos</a> · <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a></p>' : '<p class="helper">Título fictício. Vídeo disponível: vinheta original de 24 segundos.</p>'}
<div class="title-actions">
<button class="btn btn-primary" id="tAssistir">${t.id==="spring"?"Assistir ao curta":"Assistir à prévia"}</button>
<button class="btn btn-ghost" id="tSalvar" aria-pressed="${inList}">${inList?"Na minha lista":"Salvar em Minha lista"}</button>
<button class="btn btn-ghost" id="tTrailer">Ver prévia</button>
</div>
<p class="helper">${inList?"Este título está na sua lista neste navegador.":"Salve para encontrar depois em Minha lista."}</p>
</div>
</div>
${seasonBlock}
<section class="block" style="padding-top:34px" aria-labelledby="simTitle">
<div class="section-head"><div><h2 id="simTitle">Títulos parecidos</h2><p>Sugestões do mesmo gênero e clima.</p></div></div>
<div class="grid" id="similarGrid" style="grid-template-columns:repeat(auto-fill,minmax(150px,1fr))"></div>
</section>`;
if (isSerie){
currentSeason = 1;
$("#seasonSel").addEventListener("change", e => { currentSeason = Number(e.target.value); renderEpisodes(t); });
renderEpisodes(t);
}
const sims = DATA.filter(x => x.id!==t.id && (x.genero===t.genero || x.clima.some(c=>t.clima.includes(c)))).slice(0,6);
$("#similarGrid").innerHTML = sims.map(posterCard).join("");
$("#tAssistir").onclick = () => openPlayer(t.id, isSerie ? {season:1, ep:1} : null);
$("#tSalvar").onclick = () => toggleSaved(t.id);
$("#tTrailer").onclick = () => openTrailer(t);
}
function renderEpisodes(t){
const season = t.temporadas.find(s => s.n === currentSeason) || t.temporadas[0];
const st = Storage_.state;
$("#epList").innerHTML = season.eps.map((e, i) => {
const n = i+1;
const key = `${t.id}|${season.n}-${n}`;
const pr = st.progress[key];
const dur = pr?.dur || 24;
const pct = pr ? Math.min(100, Math.round(pr.pos/dur*100)) : 0;
return `<div class="ep">
<span class="ep-num">${season.n}.${n}</span>
<div class="ep-info"><strong>${esc(e[0])}</strong><span>${esc(e[1])}</span>${pr?`<div class="ep-prog"><i style="width:${pct}%"></i></div>`:""}</div>
<span class="ep-dur">${e[2]} min</span>
<button class="btn btn-primary btn-sm" data-play-ep="${season.n}|${n}" aria-label="Reproduzir ${esc(e[0])}">Ver prévia</button>
</div>`;
}).join("");
}

/* ===================== MINHA LISTA ===================== */
let listTab = "saved";
function toggleSaved(id){
const st = Storage_.state;
const i = st.saved.indexOf(id);
if (i>=0){ st.saved.splice(i,1); toast("Removido da sua lista"); }
else { st.saved.unshift(id); toast("Salvo em Minha lista"); }
Storage_.persist();
if (currentTitleId===id) renderTitle(id);
}
function renderMyList(){
const st = Storage_.state;
const savedTitles = st.saved.map(findTitle).filter(Boolean);
const progEntries = Object.entries(st.progress).filter(([k,v]) => v && v.pos>=2 && findTitle(k.split("|")[0]));
let totalSec = 0;
Object.values(st.progress).forEach(v => { if (v) totalSec += v.pos; });
$("#statSaved").textContent = savedTitles.length;
$("#statProg").textContent = progEntries.length;
$("#statMin").textContent = `${Math.round(totalSec/60)} min`;
$("#panelSaved").innerHTML = savedTitles.length ? savedTitles.map(t => listItem(t, false)).join("") :
`<div class="empty"><div class="art" aria-hidden="true"></div><h3>Sua lista está vazia</h3><p>Salve filmes e séries que quer ver depois. Eles aparecem aqui e ficam guardados neste navegador.</p><div style="margin-top:16px"><a class="btn btn-primary btn-sm" href="#/explorar">Explorar o catálogo</a></div></div>`;
$("#panelProg").innerHTML = progEntries.length ? progEntries.map(([k,v]) => {
const [id, ep] = k.split("|");
return listItem(findTitle(id), true, k, v, ep);
}).join("") :
`<div class="empty"><div class="art" aria-hidden="true"></div><h3>Nada em andamento</h3><p>Quando você começar a assistir e sair no meio, o ponto onde parou aparece aqui para continuar depois.</p><div style="margin-top:16px"><a class="btn btn-primary btn-sm" href="#/explorar">Escolher algo para assistir</a></div></div>`;
}
function listItem(t, prog, key, v, ep){
const dur = v ? (v.dur || (t.duracao?t.duracao*60:2400)) : 0;
const pct = v ? Math.min(100, Math.round(v.pos/dur*100)) : 0;
const rem = v ? fmtClock(dur - v.pos) : "";
const sub = prog ? `${ep && t.formato==="Série" ? "Episódio "+ep.replace("-",".")+" · " : ""}${rem} restantes` : `${t.ano} · ${esc(t.formato)} · ${fmtDurShort(t)}`;
const actions = prog
? `<button class="btn btn-primary btn-sm" data-resume="${key}">Continuar</button><button class="btn btn-danger btn-sm" data-rm-prog="${key}">Remover</button>`
: `<button class="btn btn-primary btn-sm" data-open-play="${t.id}">Assistir</button><button class="btn btn-danger btn-sm" data-rm-saved="${t.id}">Remover</button>`;
return `<div class="list-item">
<div class="thumb">${landArtHTML(t)}</div>
<div class="info"><strong>${esc(t.titulo)}</strong><span>${esc(sub)}</span>${prog?`<div class="progress" style="width:100%;max-width:340px"><i style="width:${pct}%"></i></div>`:""}</div>
<div class="list-actions">${actions}</div>
</div>`;
}

/* ===================== PLAYER ===================== */
const pEl=$("#player"), video=$("#media"), previewVideo=$("#trailerVideo");
const player={open:false,id:null,ep:null,resume:0,lastSave:0,finished:false};
let focusBeforePlayer;
function getEpisodeInfo(t, ep){
 if(!ep||!t.temporadas) return null;
 return t.temporadas.find(x=>x.n===ep.season)?.eps[ep.ep-1] || null;
}
function getNextEp(t,ep){
 if(!ep) return null;
 const at=t.temporadas.findIndex(x=>x.n===ep.season);
 const cur=t.temporadas[at], next=t.temporadas[at+1];
 if(ep.ep<cur.eps.length)return {season:cur.n,ep:ep.ep+1};
 return next?{season:next.n,ep:1}:null;
}
function progressKey(){return player.ep?player.id+"|"+player.ep.season+"-"+player.ep.ep:player.id;}
function mediaPath(id){return "media/"+id+".mp4";}
function addTrack(node,id){
 node.replaceChildren();
 if(id==="spring")return;
 const track=document.createElement("track");
 track.kind="captions"; track.label="Português (sons)";
 track.srclang="pt-BR"; track.src="media/"+id+".vtt";
 node.append(track);
}
function openPlayer(id,ep){
 const t=findTitle(id);
 if(!t)return;
 const info=getEpisodeInfo(t,ep);
 if(ep&&!info)return;
 if(player.open){ saveProgress(false);video.pause(); }
 else focusBeforePlayer=document.activeElement;
 player.id=id;player.ep=ep;player.open=true;player.finished=false;player.lastSave=0;
 player.resume=Storage_.state.progress[progressKey()]?.pos||0;
 $("#playerTitle").textContent=info?t.titulo+" · T"+ep.season+" E"+ep.ep+": "+info[0]:t.titulo;
 $("#playerSub").textContent=info?info[1]:t.ano+" · "+t.formato+" · "+t.genero;
 $("#playerNotice").textContent=id==="spring"?"Curta completo · © Blender Foundation · CC BY 4.0":ep?"Prévia da série · vinheta original de 24 segundos":"Prévia original · 24 segundos";
 $("#mediaStatus").textContent="";
 $("#nextEpBtn").hidden=!getNextEp(t,ep);
 addTrack(video,id);
 if(id==="spring")video.poster="media/spring.webp";
 else video.removeAttribute("poster");
 video.preload="metadata";
 video.src=mediaPath(id);
 if(!pEl.open)pEl.showModal();
}
function saveProgress(finished){
 if(!player.open||!Number.isFinite(video.duration))return;
 const pos=video.currentTime, dur=video.duration, key=progressKey();
 const st=Storage_.state;
 if(finished||player.finished||pos>=dur-1)delete st.progress[key];
 else if(pos>=2)st.progress[key]={pos,dur,at:Date.now()};
 else if(player.resume===0)delete st.progress[key];
 Storage_.persist();
}
video.addEventListener("loadedmetadata",()=>{
 const n=player.resume;
 if(player.open&&n>=2&&n<video.duration-1){
  video.currentTime=n;
  $("#mediaStatus").textContent="Retomando de "+fmtClock(n);
 }
 player.resume=0;
});
video.addEventListener("timeupdate",()=>{
 if(Date.now()-player.lastSave>1600){player.lastSave=Date.now();saveProgress(false);}
});
video.addEventListener("pause",()=>saveProgress(false));
video.addEventListener("play",()=>{player.finished=false;});
video.addEventListener("ended",()=>{player.finished=true;saveProgress(true);$("#mediaStatus").textContent="Fim do vídeo.";});
video.addEventListener("error",()=>{if(player.open)$("#mediaStatus").textContent="Não foi possível carregar o vídeo. Feche e tente novamente.";});
window.addEventListener("pagehide",()=>saveProgress(false));
function closePlayer(){if(pEl.open) pEl.close();}
pEl.addEventListener("close",()=>{
 saveProgress(false);player.open=false;
 video.pause();video.removeAttribute("src");video.load();
 renderContinue();renderMyList();
 const t=findTitle(currentTitleId);
 if(t?.temporadas&&$("#epList"))renderEpisodes(t);
 if(focusBeforePlayer?.isConnected)focusBeforePlayer.focus();
 else if($("#tAssistir")?.offsetParent)$("#tAssistir").focus();
 else $("#heroPlay")?.focus();
});
function nextEpisode(){
 const next=getNextEp(findTitle(player.id),player.ep);
 if(next)openPlayer(player.id,next);
}
function openTrailer(t){
 const isSpring=t.id==="spring";
 $("#trailerTitle").textContent="Prévia · "+t.titulo;
 addTrack(previewVideo,t.id);
 previewVideo.src=isSpring?"media/spring-previa.mp4":mediaPath(t.id);
 $("#trailerDlg").showModal();
}
$("#trailerDlg").addEventListener("close",()=>{
 previewVideo.pause();previewVideo.removeAttribute("src");previewVideo.load();
});

/* ===================== ROUTER ===================== */
const VIEWS = ["inicio","explorar","titulo","minha-lista"];
function showView(name){
VIEWS.forEach(v => $("#view-"+v).classList.toggle("active", v===name));
$$(".nav-links a").forEach(a => a.removeAttribute("aria-current"));
const nav = $(`.nav-links a[data-nav="${name}"]`);
if (nav) nav.setAttribute("aria-current","page");
window.scrollTo({top:0, behavior:"instant"});
}
function route(){
const hash = location.hash || "#/inicio";
if (hash.startsWith("#/titulo/")){
const id = hash.split("/")[2];
showView("titulo");
renderTitle(id);
} else if (hash.startsWith("#/explorar")){
showView("explorar");
const q = new URLSearchParams(hash.split("?")[1] || "").get("q");
if (q != null) $("#exploreSearch").value = q;
renderExplore();
} else if (hash.startsWith("#/minha-lista")){
showView("minha-lista");
renderMyList();
} else {
showView("inicio");
renderRails();
}
}

/* ===================== EVENTOS ===================== */
function bindEvents(){
// header shadow
const hdr = $("#siteHeader");
const onScroll = () => hdr.classList.toggle("scrolled", window.scrollY > 30);
window.addEventListener("scroll", onScroll, {passive:true}); onScroll();

// header search
$("#headerSearchForm").addEventListener("submit", e => { e.preventDefault(); goExplore($("#headerSearch").value.trim()); });
$("#headerSearch").addEventListener("focus", () => { if (location.hash !== "#/explorar") goExplore($("#headerSearch").value.trim()); });
function goExplore(q){
location.hash = "#/explorar" + (q ? "?q="+encodeURIComponent(q) : "");
if (location.hash.startsWith("#/explorar") && q){ $("#exploreSearch").value=q; renderExplore(); }
}

// mood grid
$("#moodGrid").addEventListener("click", e => {
const b = e.target.closest("[data-mood]"); if (!b) return;
const m = MOODS.find(x=>x.id===b.dataset.mood);
setFiltersFromMood(m);
location.hash = "#/explorar";
toast(`Filtro aplicado: ${m.label}`);
});

// global click delegation
document.addEventListener("click", e => {
const open = e.target.closest("[data-open]");
if (open){ location.hash = `#/titulo/${open.dataset.open}`; return; }
const resume = e.target.closest("[data-resume]");
if (resume){
const key = resume.dataset.resume;
if (key.includes("|")){
const [id, ep] = key.split("|");
const [s, n] = ep.split("-").map(Number);
const t = findTitle(id);
if (!t){ return; }
const sv = Storage_.state.progress[key];
openPlayer(id, {season:s, ep:n});
if (!sv && id==="sertao-em-chamas") { }
} else {
const t = findTitle(key);
if (key==="sertao-em-chamas" && !Storage_.state.progress[key]){ openPlayer(key, null); }
else openPlayer(key, t && t.formato==="Série" ? {season:1, ep:1} : null);
}
return;
}
const op = e.target.closest("[data-open-play]");
if (op){ const t=findTitle(op.dataset.openPlay); openPlayer(t.id, t.formato==="Série"?{season:1,ep:1}:null); return; }
const rmS = e.target.closest("[data-rm-saved]");
if (rmS){ const id=rmS.dataset.rmSaved; Storage_.state.saved = Storage_.state.saved.filter(x=>x!==id); Storage_.persist(); renderMyList(); toast("Removido da sua lista"); return; }
const rmP = e.target.closest("[data-rm-prog]");
if (rmP){ delete Storage_.state.progress[rmP.dataset.rmProg]; Storage_.persist(); renderMyList(); renderContinue(); toast("Progresso removido"); return; }
const plEp = e.target.closest("[data-play-ep]");
if (plEp){
const [s,n] = plEp.dataset.playEp.split("|").map(Number);
openPlayer(currentTitleId, {season:s, ep:n});
return;
}
const rm = e.target.closest("[data-remove]");
if (rm){
const k = rm.dataset.remove;
if (k==="q"){ $("#exploreSearch").value=""; }
else if (k==="genero"){ $("#genreSelect").value=""; }
else if (k==="formato"){ $("#formatSelect").value=""; }
else if (k==="duracao"){ $("#durSelect").value=""; }
else if (k==="origem"){ filters.origem=false; }
else if (k.startsWith("clima:")){ filters.clima = filters.clima.filter(x=>x!==k.slice(6)); }
renderExplore();
return;
}
const chip = e.target.closest("[data-clima]");
if (chip && chip.closest("#moodFilters")){
const c = chip.dataset.clima;
filters.clima = filters.clima.includes(c) ? filters.clima.filter(x=>x!==c) : [...filters.clima, c];
renderExplore();
return;
}
const tab = e.target.closest("[data-tab]");
if (tab){
listTab = tab.dataset.tab;
$$(".tab").forEach(b => b.setAttribute("aria-selected", String(b===tab)));
$("#panelSaved").hidden = listTab!=="saved";
$("#panelProg").hidden = listTab!=="prog";
return;
}
const close = e.target.closest("[data-close]");
if (close){ close.closest("dialog").close(); return; }
});

// arrows
document.addEventListener("click", e => {
const btn = e.target.closest(".arrows button"); if (!btn) return;
const rail = $("#"+btn.parentElement.dataset.for) || btn.closest(".block, section").querySelector(".rail");
if (!rail) return;
const dir = btn.dataset.dir === "prev" ? -1 : 1;
rail.scrollBy({left: dir * rail.clientWidth * 0.8, behavior:"smooth"});
});
$$(".arrows").forEach(a => {
a.innerHTML = `<button aria-label="Rolar para a esquerda" data-dir="prev"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M15 6l-6 6 6 6"/></svg></button><button aria-label="Rolar para a direita" data-dir="next"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 6l6 6-6 6"/></svg></button>`;
});

// hero details / play use dynamic handler set in renderHero

// explore filters
["#exploreSearch","#genreSelect","#formatSelect","#durSelect"].forEach(s => $(s).addEventListener("input", renderExplore));
["#genreSelect","#formatSelect","#durSelect"].forEach(s => $(s).addEventListener("change", renderExplore));
$("#clearFilters").addEventListener("click", clearFilters);
$("#emptyClear").addEventListener("click", clearFilters);

// title hero actions done in renderTitle

// trailer dialog
$("#trailerDlg").addEventListener("click", e => { if (e.target === e.currentTarget) e.currentTarget.close(); });

// player controls
$("#btnClose").addEventListener("click",closePlayer);
$("#nextEpBtn").addEventListener("click",nextEpisode);

// tabs keyboard
$$(".tabs-row .tab").forEach((t,i,arr) => t.addEventListener("keydown", e => {
if (e.key==="ArrowRight" || e.key==="ArrowLeft"){
const next = arr[(i + (e.key==="ArrowRight"?1:-1) + arr.length) % arr.length];
next.focus(); next.click();
}
}));

// nav hash
window.addEventListener("hashchange", () => {
if (player.open) closePlayer();
route();
});
}

/* ===================== INIT ===================== */
document.addEventListener("DOMContentLoaded", () => {
Storage_.init();
renderHero();
renderMoods();
buildMoodChips();
renderRails();
bindEvents();
route();
$("#contRail").addEventListener("click", e => {});
});
