/* SECCIÓN: UTILIDADES */
function pad2(n){ return String(n).padStart(2,'0'); }
function formatoFecha(d){ return `${pad2(d.getDate())}/${pad2(d.getMonth()+1)}/${d.getFullYear()}`; }
function formatoHoraMin(d){ return `${pad2(d.getHours())}:${pad2(d.getMinutes())}`; }

const fallbackImg =
  "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='1200' height='675'><defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'><stop stop-color='%230b1220'/><stop offset='1' stop-color='%23111827'/></linearGradient></defs><rect width='100%25' height='100%25' fill='url(%23g)'/></svg>";

function safeImg(el, src){
  if(!el) return;
  el.src = src || fallbackImg;
  el.onerror = function(){ el.onerror=null; el.src=fallbackImg; };
}

function parseDDMMYYYY(s){
  const parts = String(s||"").split("/");
  if(parts.length !== 3) return new Date(0);
  const dd = Number(parts[0]), mm = Number(parts[1]) - 1, yy = Number(parts[2]);
  const d = new Date(yy, mm, dd);
  return Number.isNaN(d.getTime()) ? new Date(0) : d;
}
function ordenarPorFechaDesc(arr){
  return [...arr].sort((a,b)=> parseDDMMYYYY(b.fecha) - parseDDMMYYYY(a.fecha));
}

/* SECCIÓN: NOTICIAS (contenido de referencia, completo y legible) */
let articulos = [
  { titulo:"Semiconductores: acceso a cómputo avanzado y estrategia tecnológica", categoria:"Tecnología",
    texto:"Capacidad de cómputo, suministro y disponibilidad de hardware influyen en planificación, continuidad y arquitectura de sistemas.",
    fecha:"24/05/2026",
    img:"https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1600&q=60" },
  { titulo:"IA explicable: trazabilidad y confianza para decisiones críticas", categoria:"Informática",
    texto:"Explicabilidad mejora auditoría y adopción en ámbitos regulados y de misión crítica.",
    fecha:"23/05/2026",
    img:"https://images.unsplash.com/photo-1555949963-aa79dcee981c?auto=format&fit=crop&w=1600&q=60" },
  { titulo:"Infraestructura: eficiencia térmica y observabilidad en data centers", categoria:"Infraestructura",
    texto:"Telemetría y optimización energética sostienen cargas intensivas sin degradación del servicio.",
    fecha:"22/05/2026",
    img:"https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1600&q=60" },
  { titulo:"Ciberseguridad: identidad y respuesta como estándar mínimo", categoria:"Ciberseguridad",
    texto:"MFA, segmentación y detección temprana reducen impacto de incidentes y mejoran continuidad.",
    fecha:"21/05/2026",
    img:"https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1600&q=60" }
];

let articulosDeporte = [
  { titulo:"Analítica deportiva: sensores y métricas para rendimiento", categoria:"Tecnología",
    texto:"Datos en tiempo real permiten entrenamiento con retroalimentación y prevención de lesiones.",
    fecha:"23/05/2026",
    img:"https://images.unsplash.com/photo-1552674605-db6ffd4facb5?auto=format&fit=crop&w=1600&q=60" },
  { titulo:"Drones autónomos: navegación y control en condiciones variables", categoria:"Ingeniería",
    texto:"Visión artificial y control robusto elevan estabilidad y seguridad con obstáculos.",
    fecha:"20/05/2026",
    img:"https://images.unsplash.com/photo-1508610048659-a06b669e3321?auto=format&fit=crop&w=1600&q=60" },
  { titulo:"Robótica educativa: programación y diseño reproducible", categoria:"Educación",
    texto:"Competencias promueven pensamiento computacional, pruebas y mejora iterativa.",
    fecha:"18/05/2026",
    img:"https://images.unsplash.com/photo-1581090700227-1e37b190418e?auto=format&fit=crop&w=1600&q=60" }
];

let articulosNegocios = [
  { titulo:"FinOps: gobernanza de costes para escalar en nube híbrida", categoria:"Tecnología",
    texto:"Observabilidad de gasto y arquitectura modular sostienen crecimiento sin pérdida de control.",
    fecha:"22/05/2026",
    img:"https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1600&q=60" },
  { titulo:"Servicios gestionados: SOC y respuesta por demanda", categoria:"Informática",
    texto:"Operación continua, métricas y SLA elevan madurez y reducen tiempos de reacción.",
    fecha:"19/05/2026",
    img:"https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1600&q=60" },
  { titulo:"Software predictivo: mantenimiento y reducción de fallas", categoria:"Emprendimiento",
    texto:"Modelos predictivos permiten anticipar fallas, reducir paradas y optimizar recursos.",
    fecha:"16/05/2026",
    img:"https://images.unsplash.com/photo-1521791055366-0d553872125f?auto=format&fit=crop&w=1600&q=60" }
];

let articulosOpinion = [
  { titulo:"Rigor ingenieril: requisitos, evidencia y calidad", categoria:"Opinión",
    texto:"Excelencia nace de trazabilidad, pruebas y criterios de aceptación verificables.",
    fecha:"21/05/2026",
    img:"https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=1600&q=60" },
  { titulo:"Arquitectura limpia: límites claros para evolucionar", categoria:"Opinión",
    texto:"Separar responsabilidades y contratos estables mejora mantenibilidad y velocidad.",
    fecha:"17/05/2026",
    img:"https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1600&q=60" },
  { titulo:"Ciberhigiene ejecutiva: impacto grande con decisiones pequeñas", categoria:"Opinión",
    texto:"MFA y mínimos privilegios reducen riesgo sin frenar productividad.",
    fecha:"14/05/2026",
    img:"https://images.unsplash.com/photo-1553484771-371a605b060b?auto=format&fit=crop&w=1600&q=60" }
];

let articulosCiencia = [
  { titulo:"Medición reproducible: método científico aplicado a datos", categoria:"Ciencia",
    texto:"Definir métricas comparables permite mejora verificable y decisiones basadas en evidencia.",
    fecha:"20/05/2026",
    img:"https://images.unsplash.com/photo-1530971013997-e06bb52a2372?auto=format&fit=crop&w=1600&q=60" },
  { titulo:"Computación científica: simulación, validación y control de error", categoria:"Ciencia",
    texto:"Modelos robustos y análisis de incertidumbre elevan interpretabilidad de resultados.",
    fecha:"15/05/2026",
    img:"https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?auto=format&fit=crop&w=1600&q=60" },
  { titulo:"Eficiencia y fiabilidad: diseño en infraestructura digital", categoria:"Ciencia",
    texto:"Trade-offs entre energía, disponibilidad y mantenibilidad mejoran resultados.",
    fecha:"12/05/2026",
    img:"https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1600&q=60" }
];

let articulosChile = [
  { titulo:"Chile: talento digital y estándares para datos y ciberseguridad", categoria:"Chile",
    texto:"Formación aplicada y evaluación técnica fortalecen continuidad y capacidad de respuesta.",
    fecha:"23/05/2026",
    img:"https://images.unsplash.com/photo-1556155092-490a1ba16284?auto=format&fit=crop&w=1600&q=60" },
  { titulo:"Chile: innovación aplicada con foco regional", categoria:"Chile",
    texto:"Vinculación regional acelera prototipado y adopción de soluciones informáticas.",
    fecha:"21/05/2026",
    img:"https://images.unsplash.com/photo-1559136555-9303baea8ebd?auto=format&fit=crop&w=1600&q=60" },
  { titulo:"Chile: infraestructura digital y eficiencia para cargas intensivas", categoria:"Chile",
    texto:"Resiliencia, telemetría y eficiencia térmica mejoran servicios en alta demanda.",
    fecha:"18/05/2026",
    img:"https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1600&q=60" }
];

/* SECCIÓN: AVISOS (métricas + titulares) */
const indicadores = {
  usd:{label:"USD/CLP",value:"—"},
  eur:{label:"EUR/CLP",value:"—"},
  ipsa:{label:"IPSA",value:"—"},
  cu:{label:"Cu",value:"—"}
};

let breves = [
  "Semiconductores y cómputo: capacidad y suministro condicionan estrategia.",
  "Ciberseguridad: identidad, segmentación y respuesta como estándar mínimo.",
  "Infraestructura: eficiencia térmica y observabilidad para cargas intensivas.",
  "IA aplicada: trazabilidad, evaluación y control de calidad de datos.",
  "Datos: replicación, rendimiento y gobernanza a escala."
];

function renderIndicadores(){
  document.getElementById("mUsd").textContent  = `${indicadores.usd.label}: ${indicadores.usd.value}`;
  document.getElementById("mEur").textContent  = `${indicadores.eur.label}: ${indicadores.eur.value}`;
  document.getElementById("mIpsa").textContent = `${indicadores.ipsa.label}: ${indicadores.ipsa.value}`;
  document.getElementById("mCu").textContent   = `${indicadores.cu.label}: ${indicadores.cu.value}`;
}

let idxBreve=0;
function rotarBreve(){
  document.getElementById("headlineAviso").textContent = breves[idxBreve % breves.length];
  idxBreve++;
}

/* SECCIÓN: RELOJ */
function actualizarReloj(){
  const ahora = new Date();
  document.getElementById("reloj").textContent =
    ahora.toLocaleDateString("es-ES") + " " + ahora.toLocaleTimeString("es-ES");
  document.getElementById("tsAvisos").textContent =
    formatoFecha(ahora) + " " + formatoHoraMin(ahora);
}

/* SECCIÓN: CONTADORES */
function actualizarContadores(){
  const cGen=articulos.length, cDep=articulosDeporte.length, cNeg=articulosNegocios.length;
  const total=cGen+cDep+cNeg+articulosOpinion.length+articulosCiencia.length+articulosChile.length;

  document.getElementById("contador").textContent=String(cGen);
  document.getElementById("contador-deporte").textContent=String(cDep);
  document.getElementById("contador-negocios").textContent=String(cNeg);

  document.getElementById("contador-total").textContent="Artículos en el sitio: "+String(total);
  document.getElementById("contador-total-footer").textContent=String(total);
}

/* SECCIÓN: DESTACADOS */
function cargarDestacados(){
  const ord=ordenarPorFechaDesc(articulos);
  const top=ord[0];

  safeImg(document.getElementById("imgDestacado"), top?.img);
  safeImg(document.getElementById("imgFeature"), top?.img);

  document.getElementById("catDestacado").textContent  = top?.categoria || "—";
  document.getElementById("fechaDestacado").textContent= top?.fecha || "—";
  document.getElementById("tituloDestacado").textContent= top?.titulo || "—";
  document.getElementById("textoDestacado").textContent = top?.texto || "—";

  document.getElementById("catFeature").textContent  = top?.categoria || "—";
  document.getElementById("fechaFeature").textContent= top?.fecha || "—";
  document.getElementById("tituloFeature").textContent= top?.titulo || "—";
  document.getElementById("textoFeature").textContent = top?.texto || "—";

  const secundarios=ord.slice(1,4);
  const cont=document.getElementById("listaSecundarios");
  cont.innerHTML="";

  secundarios.forEach(a=>{
    const card=document.createElement("div");
    card.className="card faro-card mb-4";
    card.innerHTML=`
      <div class="card-content">
        <div class="is-flex is-justify-content-space-between is-align-items-center" style="gap:.5rem; flex-wrap:wrap;">
          <span class="tag is-light">${a.fecha}</span>
          <span class="tag is-info is-light">${a.categoria}</span>
        </div>
        <p class="title is-6 mt-2">${a.titulo}</p>
        <p class="content">${a.texto}</p>
      </div>`;
    cont.appendChild(card);
  });
}

/* SECCIÓN: RENDER CARDS */
function renderCards(containerId, arr){
  const cont=document.getElementById(containerId);
  cont.innerHTML="";
  ordenarPorFechaDesc(arr).forEach(a=>{
    const col=document.createElement("div");
    col.className="column is-4";
    col.innerHTML=`
      <div class="card faro-card">
        <div class="card-image">
          <figure class="image is-16by9 is-cover">
            <img src="${a.img}" alt="Imagen ${a.titulo}" loading="lazy" decoding="async" referrerpolicy="no-referrer"
                 onerror="this.onerror=null;this.src='${fallbackImg}';">
          </figure>
        </div>
        <div class="card-content">
          <div class="is-flex is-justify-content-space-between is-align-items-center" style="gap:.5rem; flex-wrap:wrap;">
            <span class="tag is-info is-light">${a.categoria}</span>
            <span class="tag is-light">${a.fecha}</span>
          </div>
          <p class="title is-5 mt-2">${a.titulo}</p>
          <p class="content">${a.texto}</p>
        </div>
      </div>`;
    cont.appendChild(col);
  });
}

/* SECCIÓN: MULTIMEDIA (YouTube preview) */
function ytIdFromUrl(url){
  const m = String(url||"").match(/(?:v=|youtu\.be\/)([A-Za-z0-9_-]{11})/);
  return m ? m[1] : "";
}
function renderYouTubePreview(slotId, titleId, metaId){
  const slot = document.getElementById(slotId);
  if(!slot) return;

  const url = slot.dataset.yt || "";
  const id = ytIdFromUrl(url);
  if(!id){ slot.innerHTML=""; return; }

  const thumb = `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
  slot.innerHTML = `
    <a class="yt-preview" href="${url}" target="_blank" rel="noopener"
       style="background-image:url('${thumb}');">
      <span class="yt-play" aria-hidden="true">
        <svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
      </span>
      <span class="yt-badge">Vista previa</span>
    </a>`;

  document.getElementById(titleId).textContent = "Vídeo (YouTube)";
  document.getElementById(metaId).textContent = "Abrir en YouTube (pestaña nueva)";
}

/* SECCIÓN: AJAX (opcional, integra apunte; actualiza métricas/titulares) */
function loadTopbarJson(){
  const xhttp = new XMLHttpRequest(); /* 【2-83289e】 */
  xhttp.onreadystatechange = function(){
    if (this.readyState === 4) { /* 【2-83289e】 */
      if (this.status === 200) { /* 【2-83289e】 */
        const data = JSON.parse(this.responseText);
        if (data.metrics) {
          indicadores.usd.value = data.metrics.usdclp ?? "—";
          indicadores.eur.value = data.metrics.eurclp ?? "—";
          indicadores.ipsa.value = data.metrics.ipsa ?? "—";
          indicadores.cu.value = data.metrics.cu ?? "—";
        }
        if (Array.isArray(data.headlines) && data.headlines.length) {
          breves = data.headlines;
          idxBreve = 0;
        }
        renderIndicadores();
        rotarBreve();
      }
    }
  };
  xhttp.open("GET", "assets/data/content.json", true); /* 【2-83289e】 */
  xhttp.send();
}

/* SECCIÓN: EVENTOS */
document.addEventListener("DOMContentLoaded", ()=>{
  document.querySelectorAll(".navbar-burger").forEach(el=>{
    el.addEventListener("click", ()=>{
      const target = el.dataset.target;
      const menu = document.getElementById(target);
      el.classList.toggle("is-active");
      menu.classList.toggle("is-active");
    });
  });

  document.getElementById("form-articulo").addEventListener("submit", function(e){
    e.preventDefault();
    const titulo=String(document.getElementById("titulo").value).trim();
    const texto=String(document.getElementById("texto").value).trim();

    if(titulo.length < 3 || texto.length < 10){
      document.getElementById("msgArticulo").textContent = "Título ≥ 3 y descripción ≥ 10 caracteres.";
      return;
    }

    articulos.push({
      titulo,
      categoria: "General",
      texto,
      fecha: formatoFecha(new Date()),
      img: "https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?auto=format&fit=crop&w=1600&q=60"
    });

    cargarDestacados();
    actualizarContadores();
    document.getElementById("msgArticulo").textContent = "Artículo agregado correctamente.";
    this.reset();
  });

  document.getElementById("contacto-form").addEventListener("submit", function(e){
    e.preventDefault();
    const nombre=String(document.getElementById("nombre").value).trim();
    const mensaje=String(document.getElementById("mensaje").value).trim();

    if(nombre.length < 2 || mensaje.length < 5){
      document.getElementById("msgContacto").textContent = "Completa nombre y mensaje.";
      return;
    }
    document.getElementById("msgContacto").textContent = `Gracias, ${nombre}. Mensaje enviado.`;
    this.reset();
  });

  renderIndicadores();
  rotarBreve();
  setInterval(rotarBreve, 7000);

  setInterval(actualizarReloj, 1000);
  actualizarReloj();

  cargarDestacados();
  renderCards("cardsOpinion", articulosOpinion);
  renderCards("cardsCiencia", articulosCiencia);
  renderCards("cardsChile", articulosChile);
  renderCards("cardsDeporte", articulosDeporte);
  renderCards("cardsNegocios", articulosNegocios);

  actualizarContadores();
  renderYouTubePreview("ytSlot1","ytTitle1","ytMeta1");
  renderYouTubePreview("ytSlot2","ytTitle2","ytMeta2");

  document.getElementById("btnRecargar").addEventListener("click", loadTopbarJson);
  loadTopbarJson();
});
