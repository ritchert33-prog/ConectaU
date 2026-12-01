(() => {
  "use strict";
  const CLAVE = "conectau.frontend.v2";
  const $ = (selector, raiz=document) => raiz.querySelector(selector);
  const $$ = (selector, raiz=document) => [...raiz.querySelectorAll(selector)];
  const escapar = (valor="") => String(valor).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const hoyISO = () => new Date().toISOString().slice(0,10);
  const fechaHoraLocal = (fecha) => {
    const d = new Date(fecha.getTime() - fecha.getTimezoneOffset()*60000);
    return d.toISOString().slice(0,16);
  };
  const formatoFecha = valor => new Date(valor).toLocaleDateString("es-PE",{weekday:"short",day:"2-digit",month:"short"});
  const formatoHora = valor => new Date(valor).toLocaleTimeString("es-PE",{hour:"2-digit",minute:"2-digit"});
  const id = prefijo => `${prefijo}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,7)}`;
  // Puntos de encuentro públicos del campus (solo el nombre del lugar).
  const PUNTOS_CAMPUS = ["Biblioteca","Comedor","Patio central","Puerta principal"];
  const RENOMBRES_LUGARES = {"Cafetería":"Comedor","Áreas deportivas":"Puerta principal","Rotonda":"Patio central","Mario Kart en la rotonda":"Mario Kart entre clases","Vóley en la losa":"Vóley amistoso"};
  const renombrarLugares = texto => String(texto).replace(/Cafetería|Áreas deportivas|Rotonda|Mario Kart en la rotonda|Vóley en la losa/g, x => RENOMBRES_LUGARES[x] || x);
  const puntosCampus = PUNTOS_CAMPUS;
  const intereses = ["Deportes","Videojuegos","Música","Lectura","Tecnología","Estudio","Cine","Fotografía","Arte","Idiomas","Cocina","Viajes"];
  const actividades = ["Estudiar","Conversar","Tomar café","Almorzar","Deporte","Videojuegos"];
  const estilos = ["Tranquilo","Conversador","Reservado","Enfocado"];
  const dias = ["Lunes","Martes","Miércoles","Jueves","Viernes","Sábado","Domingo"];

  // response: cómo responde esa persona cuando le envías una solicitud ("accept", "reject" o "none" = nunca responde)
  const perfilesEjemplo = [
    {id:"p-lucia",name:"Lucía Torres",career:"Comunicaciones",cycle:"6.º ciclo",interests:["Música","Estudio","Cine","Lectura"],style:["Tranquilo","Conversador"],activities:["Estudiar","Tomar café"],zone:"Biblioteca",available:true,verified:true,photo:"",bio:"Me gusta estudiar en grupo y descubrir rincones nuevos del campus.",freeUntil:65,response:"accept"},
    {id:"p-carlos",name:"Carlos Vega",career:"Administración",cycle:"5.º ciclo",interests:["Deportes","Videojuegos","Música"],style:["Conversador"],activities:["Deporte","Videojuegos"],zone:"Puerta principal",available:true,verified:true,photo:"",bio:"Fan del vóley y de los videojuegos.",freeUntil:40,response:"accept"},
    {id:"p-mario",name:"Mario Ríos",career:"Ingeniería de Sistemas",cycle:"4.º ciclo",interests:["Tecnología","Videojuegos","Estudio"],style:["Enfocado","Reservado"],activities:["Estudiar","Videojuegos"],zone:"Comedor",available:true,verified:true,photo:"",bio:"Me interesan la programación y los juegos de estrategia.",freeUntil:55,response:"accept"},
    {id:"p-ana",name:"Andrea Paredes",career:"Psicología",cycle:"3.º ciclo",interests:["Lectura","Arte","Música","Cine"],style:["Tranquilo"],activities:["Conversar","Tomar café"],zone:"Patio central",available:true,verified:true,photo:"",bio:"Disfruto conversar, leer y conocer gente nueva.",freeUntil:30,response:"reject"},
    {id:"p-diego",name:"Diego Salas",career:"Ingeniería Industrial",cycle:"7.º ciclo",interests:["Deportes","Tecnología","Cocina"],style:["Conversador","Enfocado"],activities:["Deporte","Almorzar"],zone:"Puerta principal",available:false,verified:true,photo:"",bio:"Me gusta organizar partidos y compartir ideas.",freeUntil:0,response:"reject"},
    {id:"p-sofia",name:"Sofía Quispe",career:"Arquitectura",cycle:"2.º ciclo",interests:["Arte","Fotografía","Viajes","Música"],style:["Tranquilo","Conversador"],activities:["Conversar","Tomar café"],zone:"Patio central",available:true,verified:true,photo:"",bio:"Salgo con mi cámara a buscar rincones bonitos del campus.",freeUntil:50,response:"accept"},
    {id:"p-jorge",name:"Jorge Medina",career:"Derecho",cycle:"8.º ciclo",interests:["Lectura","Idiomas","Estudio"],style:["Enfocado","Reservado"],activities:["Estudiar","Conversar"],zone:"Biblioteca",available:true,verified:true,photo:"",bio:"Estudio mejor acompañado. Practico inglés y francés.",freeUntil:80,response:"none"},
    {id:"p-valeria",name:"Valeria Campos",career:"Administración y Marketing",cycle:"5.º ciclo",interests:["Cine","Fotografía","Música","Viajes"],style:["Conversador"],activities:["Tomar café","Almorzar"],zone:"Comedor",available:true,verified:true,photo:"",bio:"Siempre tengo una recomendación de serie o película.",freeUntil:45,response:"accept"},
    {id:"p-andres",name:"Andrés Huamán",career:"Ingeniería Civil",cycle:"6.º ciclo",interests:["Deportes","Tecnología","Cocina"],style:["Conversador"],activities:["Deporte","Almorzar"],zone:"Puerta principal",available:true,verified:true,photo:"",bio:"Pichanga, gimnasio y buena comida.",freeUntil:60,response:"reject"},
    {id:"p-camila",name:"Camila Rojas",career:"Diseño Profesional Gráfico",cycle:"3.º ciclo",interests:["Arte","Fotografía","Cine","Videojuegos"],style:["Reservado","Tranquilo"],activities:["Videojuegos","Conversar"],zone:"Patio central",available:true,verified:true,photo:"",bio:"Diseño ilustraciones y juego en mis tiempos libres.",freeUntil:35,response:"accept"},
    {id:"p-gabriel",name:"Gabriel Soto",career:"Ingeniería de Software",cycle:"2.º ciclo",interests:["Tecnología","Videojuegos","Música","Estudio"],style:["Conversador"],activities:["Videojuegos","Estudiar"],zone:"Comedor",available:true,verified:true,photo:"",bio:"Recién entré y busco con quién armar equipo para los proyectos.",freeUntil:70,response:"accept"},
    {id:"p-fiorella",name:"Fiorella Díaz",career:"Economía",cycle:"7.º ciclo",interests:["Lectura","Idiomas","Estudio","Cocina"],style:["Enfocado"],activities:["Estudiar","Tomar café"],zone:"Biblioteca",available:true,verified:true,photo:"",bio:"Me gusta resolver ejercicios en grupo y tomar café después.",freeUntil:40,response:"reject"},
    {id:"p-daniela",name:"Daniela Flores",career:"Psicología",cycle:"1.º ciclo",interests:["Lectura","Música","Cine"],style:["Tranquilo"],activities:["Conversar","Tomar café"],zone:"Comedor",available:true,verified:true,photo:"",bio:"Estoy en primer ciclo y busco con quién almorzar y conocer el campus.",freeUntil:45,response:"accept"},
    {id:"p-luis",name:"Luis Mendoza",career:"Ingeniería Civil",cycle:"3.º ciclo",interests:["Deportes","Música","Viajes"],style:["Conversador"],activities:["Deporte","Almorzar"],zone:"Puerta principal",available:true,verified:true,photo:"",bio:"Juego fútbol cuando puedo y me encanta conocer gente nueva.",freeUntil:50,response:"accept"},
    {id:"p-karen",name:"Karen Alvarado",career:"Marketing",cycle:"4.º ciclo",interests:["Cocina","Fotografía","Viajes"],style:["Conversador","Tranquilo"],activities:["Almorzar","Conversar"],zone:"Comedor",available:true,verified:true,photo:"",bio:"Siempre encuentro el mejor menú del día.",freeUntil:40,response:"accept"},
    {id:"p-sebastian",name:"Sebastián Cruz",career:"Ciencias de la Computación",cycle:"6.º ciclo",interests:["Tecnología","Videojuegos","Estudio","Idiomas"],style:["Enfocado"],activities:["Estudiar","Videojuegos"],zone:"Biblioteca",available:true,verified:true,photo:"",bio:"Programo, juego y practico inglés. Busco equipo para proyectos.",freeUntil:75,response:"accept"},
    {id:"p-milagros",name:"Milagros Paredes",career:"Derecho",cycle:"5.º ciclo",interests:["Lectura","Idiomas","Arte"],style:["Tranquilo","Reservado"],activities:["Estudiar","Conversar"],zone:"Biblioteca",available:true,verified:true,photo:"",bio:"Prefiero los grupos pequeños y los espacios silenciosos.",freeUntil:60,response:"none"},
    {id:"p-joaquin",name:"Joaquín Ramos",career:"Administración",cycle:"2.º ciclo",interests:["Deportes","Música","Cocina"],style:["Conversador"],activities:["Deporte","Tomar café"],zone:"Patio central",available:true,verified:true,photo:"",bio:"Siempre con ganas de un partido o de un café entre clases.",freeUntil:35,response:"accept"},
    {id:"p-alejandra",name:"Alejandra Chávez",career:"Arquitectura",cycle:"4.º ciclo",interests:["Arte","Fotografía","Cine"],style:["Reservado"],activities:["Conversar","Tomar café"],zone:"Patio central",available:true,verified:true,photo:"",bio:"Dibujo en mi cuaderno y converso con calma.",freeUntil:55,response:"reject"},
    {id:"p-bruno",name:"Bruno Castillo",career:"Ingeniería Industrial",cycle:"8.º ciclo",interests:["Tecnología","Estudio","Deportes"],style:["Enfocado","Conversador"],activities:["Estudiar","Almorzar"],zone:"Comedor",available:true,verified:true,photo:"",bio:"Puedo ayudarte con cursos de cálculo y estadística.",freeUntil:30,response:"accept"},
    {id:"p-rocio",name:"Rocío Gutiérrez",career:"Comunicaciones",cycle:"3.º ciclo",interests:["Música","Cine","Viajes"],style:["Conversador"],activities:["Conversar","Tomar café"],zone:"Puerta principal",available:true,verified:true,photo:"",bio:"Hago podcast y me gusta escuchar historias de otras carreras.",freeUntil:45,response:"accept"},
    {id:"p-mateo",name:"Mateo Vargas",career:"Ingeniería de Sistemas",cycle:"5.º ciclo",interests:["Videojuegos","Tecnología","Música"],style:["Tranquilo"],activities:["Videojuegos","Estudiar"],zone:"Patio central",available:true,verified:true,photo:"",bio:"Juegos de estrategia y proyectos de programación.",freeUntil:65,response:"accept"},
    {id:"p-valentina",name:"Valentina Ortiz",career:"Psicología",cycle:"7.º ciclo",interests:["Lectura","Arte","Idiomas"],style:["Tranquilo","Conversador"],activities:["Conversar","Estudiar"],zone:"Biblioteca",available:true,verified:true,photo:"",bio:"Leo mucho y siempre tengo un libro para recomendar.",freeUntil:50,response:"reject"},
    {id:"p-hugo",name:"Hugo Palacios",career:"Economía",cycle:"6.º ciclo",interests:["Deportes","Cocina","Viajes"],style:["Conversador"],activities:["Deporte","Almorzar"],zone:"Puerta principal",available:false,verified:true,photo:"",bio:"Ahora estoy en clase, pero me gusta organizar salidas.",freeUntil:0,response:"reject"}
  ];

  const estadoInicial = () => {
    const ahora = Date.now();
    return {
      users: {
        "demo@upc.edu.pe": {
          email:"demo@upc.edu.pe",password:"ConectaU123",verified:true,
          profile:{name:"Ana Pérez",career:"Ingeniería de Sistemas",cycle:"4.º ciclo",photo:"",interests:["Tecnología","Estudio","Videojuegos"],style:["Tranquilo"],activities:["Estudiar","Tomar café"],bio:"Me gusta aprender, programar y compartir un buen café.",complete:true},
          privacy:{photo:true,career:true,cycle:true,location:"connections"}
        }
      },
      currentUser:null, route:"landing", pendingEmail:null, verifyCode:"123456", verifyExpires:ahora+600000, verifyResendAt:ahora+60000,
      profiles:perfilesEjemplo,
      requests:[{id:"req-seed",from:"p-lucia",message:"¡Hola! Vi que también te interesa estudiar en grupo. ¿Conectamos?",status:"pending",createdAt:ahora-60000}],
      connections:[],
      chats:{},
      schedule:[],
      availability:{active:false,zone:"Biblioteca",until:null,scheduled:[]},
      userActivities:[],
      activities:[],
      notifications:[{id:"n-seed",title:"Nueva solicitud de conexión",body:"Lucía Torres quiere conectar contigo.",kind:"request",read:false,createdAt:ahora-50000}],
      reports:[], filters:{interest:"",activity:"",style:""}, chatWith:null, toast:null
    };
  };
  let estado;
  try { estado = JSON.parse(localStorage.getItem(CLAVE)) || estadoInicial(); } catch { estado = estadoInicial(); }
  if (!estado.profiles || !estado.users) estado = estadoInicial();
  // Agrega/actualiza las personas de ejemplo aunque el navegador ya tenga datos guardados.
  perfilesEjemplo.forEach(sp => {
    const existente = estado.profiles.find(p => p.id === sp.id);
    if (existente) Object.assign(existente, sp); else estado.profiles.push({...sp});
  });
  estado.chats = estado.chats || {};

  // Tres actividades de ejemplo para que la sección Actividades tenga contenido.
  // Si ya existen pero quedaron en el pasado, se actualizan para la demostración.
  estado.activities = Array.isArray(estado.activities) ? estado.activities : [];
  const actividadesDemostracion = [
    {id:"act-seed-1",title:"Estudiar para Cálculo",type:"Estudiar",offset:55,duration:60,point:"Biblioteca",capacity:4,creator:"p-lucia",participants:["p-lucia","p-jorge"],description:"Repasaremos ejercicios antes de la práctica."},
    {id:"act-seed-2",title:"Café y conversación",type:"Tomar café",offset:95,duration:45,point:"Comedor",capacity:4,creator:"p-ana",participants:["p-ana","p-valeria"],description:"Un descanso entre clases para conversar."},
    {id:"act-seed-3",title:"Vóley amistoso",type:"Deporte",offset:130,duration:60,point:"Puerta principal",capacity:6,creator:"p-carlos",participants:["p-carlos","p-mario","p-andres"],description:"Partido amistoso. ¡Únete!"},
    {id:"act-seed-4",title:"Torneo de FIFA",type:"Videojuegos",offset:75,duration:60,point:"Patio central",capacity:4,creator:"p-gabriel",participants:["p-gabriel","p-camila"],description:"Torneo rápido por eliminación. Traigan su control si tienen."},
    {id:"act-seed-5",title:"Almuerzo entre clases",type:"Almorzar",offset:45,duration:60,point:"Comedor",capacity:5,creator:"p-sofia",participants:["p-sofia","p-fiorella"],description:"Almorzamos juntos y conocemos gente de otras carreras."},
    {id:"act-seed-6",title:"Repaso de Estadística",type:"Estudiar",offset:180,duration:90,point:"Biblioteca",capacity:5,creator:"p-fiorella",participants:["p-fiorella"],description:"Resolvemos la guía de la semana en grupo."},
    {id:"act-seed-7",title:"Paseo y fotos por el campus",type:"Conversar",offset:110,duration:45,point:"Patio central",capacity:5,creator:"p-sofia",participants:["p-sofia","p-camila"],description:"Caminamos, conversamos y sacamos fotos. Cualquier celular sirve."},
    {id:"act-seed-8",title:"Pichanga de fútbol",type:"Deporte",offset:240,duration:60,point:"Puerta principal",capacity:6,creator:"p-andres",participants:["p-andres","p-diego","p-carlos"],description:"Partido 3 contra 3. Faltan jugadores."},
    {id:"act-seed-9",title:"Club de lectura",type:"Conversar",offset:160,duration:60,point:"Biblioteca",capacity:4,creator:"p-jorge",participants:["p-jorge","p-sofia"],description:"Compartimos lo que estamos leyendo, sea libro, artículo o cómic."},
    {id:"act-seed-10",title:"Mario Kart entre clases",type:"Videojuegos",offset:200,duration:60,point:"Patio central",capacity:3,creator:"p-mario",participants:["p-mario","p-gabriel","p-camila"],description:"Ya estamos completos, pero puedes ver quiénes juegan."}
  ];
  actividadesDemostracion.forEach(ejemplo => {
    const existente = estado.activities.find(actividad => actividad.id === ejemplo.id);
    if (!existente) {
      const {offset: desfase,...actividad} = ejemplo;
      estado.activities.push({...actividad,start:Date.now()+desfase*60000});
    } else {
      existente.title = ejemplo.title; existente.point = ejemplo.point; existente.description = ejemplo.description;
      if (existente.start <= Date.now()-60*60000) existente.start = Date.now()+ejemplo.offset*60000;
    }
  });

  // Migración: datos guardados antes del cambio de lugares (Cafetería, Áreas deportivas, Rotonda) y de la distancia.
  estado.activities.forEach(a => { a.point = renombrarLugares(a.point); a.title = renombrarLugares(a.title); });
  if (estado.availability) {
    if (estado.availability.zone) estado.availability.zone = renombrarLugares(estado.availability.zone);
    (estado.availability.scheduled || []).forEach(x => { x.zone = renombrarLugares(x.zone); });
  }
  Object.values(estado.chats).forEach(lista => (lista || []).forEach(m => { if (typeof m.text === "string") m.text = renombrarLugares(m.text); }));
  (estado.notifications || []).forEach(n => { n.title = renombrarLugares(n.title); n.body = renombrarLugares(n.body); });
  estado.filters = estado.filters || {};
  delete estado.filters.distance; delete estado.gpsEnabled;
  if (!estado.currentUser && !["register","verify","forgot","forgot-code"].includes(estado.route)) estado.route = "landing";
  estado.a11y = Object.assign({text:"normal",contrast:false,motion:false,touch:false}, estado.a11y || {});
  estado.blocked = estado.blocked || [];
  estado.blockedActivities = estado.blockedActivities || [];
  const guardar = () => { try { localStorage.setItem(CLAVE,JSON.stringify(estado)); } catch {} };
  // ======================= Accesibilidad según la situación de la persona =======================
  const aplicarAccesibilidad = () => {
    const c = document.documentElement.classList, a = estado.a11y;
    c.toggle("accesibilidad-texto-grande", a.text === "large"); c.toggle("accesibilidad-texto-muygrande", a.text === "xlarge");
    c.toggle("accesibilidad-contraste", !!a.contrast); c.toggle("accesibilidad-reducir-movimiento", !!a.motion); c.toggle("accesibilidad-tactil", !!a.touch);
  };
  const reducirMovimiento = () => !!estado.a11y.motion || (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches);
  aplicarAccesibilidad();
  function htmlPanelAccesibilidad() {
    const a = estado.a11y;
    const interruptor = (clave,etiqueta,ayuda) => `<div class="accesibilidad-opcion"><div><strong id="accesibilidad-${clave}-l">${etiqueta}</strong><small>${ayuda}</small></div><button type="button" class="alternar" aria-pressed="${!!a[clave]}" aria-labelledby="accesibilidad-${clave}-l" data-accion="alternar-accesibilidad" data-clave="${clave}"></button></div>`;
    return `<div class="pila accesibilidad-panel">
      <p class="apagado pequeno">Una misma persona puede usar ConectaU en un pasillo con ruido, bajo el sol, caminando con una sola mano o con poco tiempo. Elige lo que te ayude hoy; puedes cambiarlo cuando quieras.</p>
      <fieldset class="accesibilidad-opcion accesibilidad-grupo-campos"><legend><strong>Tamaño del texto</strong></legend><small>Útil si estás cansado, sin lentes o con la pantalla pequeña.</small>
        <div class="fichas">${[["normal","Normal"],["large","Grande"],["xlarge","Muy grande"]].map(([v,l])=>`<label class="ficha"><input type="radio" name="a11yText" value="${v}" ${a.text===v?"checked":""}>${l}</label>`).join("")}</div></fieldset>
      ${interruptor("contrast","Alto contraste","Texto más oscuro y bordes marcados para leer a pleno sol o con poca luz.")}
      ${interruptor("touch","Botones grandes","Más espacio para tocar con precisión mientras caminas o usas una sola mano.")}
      ${interruptor("motion","Reducir movimiento","Sin animaciones ni desplazamientos suaves para concentrarte mejor.")}
      <div class="alerta">Los datos importantes (hora, lugar, cupos, quiénes van) siempre se muestran escritos, no solo con colores o íconos. Estas opciones se guardan en este dispositivo.</div>
    </div>`;
  }
  function abrirAccesibilidad() { mostrarModal("Configuración y comodidad", htmlPanelAccesibilidad()); }
  const icono = (nombre,clase="") => `<img class="icono ${clase}" src="iconos/${nombre}.svg" alt="">`;
  // Estado automatico: libre si ahora no tienes clase ni trabajo en "Mi horario"
  const estadoActual = () => {
    const d=new Date(), dia=dias[(d.getDay()+6)%7], m=d.getHours()*60+d.getMinutes();
    const bloques=(estado.schedule||[]).filter(x=>x.day===dia).sort((a,b)=>a.start.localeCompare(b.start));
    const actual=bloques.find(x=>m>=aMinutos(x.start)&&m<aMinutos(x.end))||null;
    const siguiente=bloques.find(x=>aMinutos(x.start)>m)||null;
    return {free:!actual,current: actual,next: siguiente};
  };
  const aMinutos = t => { const [h,m]=String(t).split(":").map(Number); return h*60+m; };
  // Devuelve el bloque del horario de la universidad que choca con la hora indicada (o null)
  const choqueHorario = (inicio,duracion) => {
    const d=new Date(inicio), nombreDia=dias[(d.getDay()+6)%7];
    const s0=d.getHours()*60+d.getMinutes(), e0=s0+Number(duracion||60);
    return (estado.schedule||[]).find(x=>x.day===nombreDia&&s0<aMinutos(x.end)&&e0>aMinutos(x.start))||null;
  };
  const usuario = () => estado.users[estado.currentUser] || null;
  const perfil = () => usuario()?.profile || {};
  const nombreUsuarioActual = () => perfil().name || "Estudiante";
  const iniciales = nombre => (nombre||"U").split(" ").map(x=>x[0]).slice(0,2).join("").toUpperCase();
  const avatar = (nombre,foto="",tamano="") => `<div class="avatar ${tamano}">${foto?`<img src="${foto}" alt="Foto de ${escapar(nombre)}">`:escapar(iniciales(nombre))}</div>`;
  const obtenerPersona = idPersona => estado.profiles.find(p=>p.id===idPersona) || {id:idPersona,name:"Estudiante",career:"Universidad",interests:[],style:[],activities:[],zone:"Campus",available:false,verified:true};
  const idsConexionesActivas = () => estado.connections.map(c=>c.personId);
  const agregarNotificacion = (titulo,cuerpo,variante="info") => {
    estado.notifications.unshift({id:id("n"),title: titulo,body: cuerpo,kind: variante,read:false,createdAt:Date.now()});
    guardar();
  };
  const emergente = (mensaje,tipo="exito") => {
    let envoltorio=$(".emergente-envoltorio"); if(!envoltorio){envoltorio=document.createElement("div");envoltorio.className="emergente-envoltorio";envoltorio.setAttribute("role","status");envoltorio.setAttribute("aria-live","polite");document.body.append(envoltorio);}
    const nodo=document.createElement("div");nodo.className=`emergente ${tipo}`;nodo.textContent=(tipo==="error"?"Atención: ":"")+mensaje;nodo.title="Toca para cerrar";envoltorio.append(nodo);
    let temporizador=setTimeout(()=>nodo.remove(),8000);   // más tiempo para leer; se detiene al pasar el cursor o enfocar
    nodo.addEventListener("mouseenter",()=>clearTimeout(temporizador));
    nodo.addEventListener("mouseleave",()=>{temporizador=setTimeout(()=>nodo.remove(),4000);});
    nodo.addEventListener("click",()=>nodo.remove());
  };
  const establecerRuta = ruta => { estado.route=ruta; guardar(); dibujar(); window.scrollTo({top:0,behavior:reducirMovimiento()?"auto":"smooth"}); };
  const tituloRuta = {home:"Inicio",discover:"Descubrir",availability:"Disponibilidad",activities:"Actividades",connections:"Conexiones",chat:"Mensajes",profile:"Mi perfil",privacy:"Privacidad",notifications:"Notificaciones",schedule:"Mi horario",settings:"Ajustes"};
  const nombrePersona = valorId => valorId?.startsWith("p-") ? obtenerPersona(valorId).name : (estado.users[valorId]?.profile?.name || "Tú");


  // ======================= Utilidades de personas / relaciones =======================
  const nombreDe = idPers => idPers === estado.currentUser ? nombreUsuarioActual() : obtenerPersona(idPers).name;
  const primerNombre = n => String(n || "").split(" ")[0];
  const esClaveGrupo = k => String(k || "").startsWith("act-");
  const misGrupos = () => estado.activities.filter(a => a.participants.includes(estado.currentUser) && !estado.blockedActivities.includes(a.id)).sort((x, y) => x.start - y.start);
  // Relación con otra persona: connected | incoming | pending | rejected | none
  const relacion = idPers => {
    if (estado.connections.some(c => c.personId === idPers)) return "connected";
    if (estado.requests.some(r => r.from === idPers && r.status === "pending")) return "incoming";
    const enviadas = estado.requests.filter(r => r.from === estado.currentUser && r.to === idPers).pop();
    if (enviadas && enviadas.status === "sent") return "pending";
    if (enviadas && enviadas.status === "rejected") return "rejected";
    return "none";
  };
  const iu = { actFilter: "", notifAt: {} };
  const elegir = arreglo => arreglo[Math.floor(Math.random() * arreglo.length)];

  const formatoMinutos = minimo => minimo < 60 ? `${minimo} min` : `${Math.floor(minimo / 60)} h${minimo % 60 ? ` ${minimo % 60} min` : ""}`;
  // La actividad desaparece de las listas 12 horas después de terminar. El chat del grupo se conserva.
  const HORAS_VISIBLE_TRAS_FIN = 12;
  const actividadVigente = a => Date.now() < a.start + a.duration * 60000 + HORAS_VISIBLE_TRAS_FIN * 3600000;
  function textoEmpiezaEn(a) {
    const minutos = Math.round((a.start - Date.now()) / 60000);
    if (minutos > 0) return `Empieza en ${formatoMinutos(minutos)}`;
    return a.start + a.duration * 60000 > Date.now() ? "En curso" : "Finalizada";
  }

  // ======================= Fotos y videos en los chats =======================
  // Los archivos se guardan en IndexedDB de este navegador (no se suben a ningún servidor).
  const LIMITES_MULTIMEDIA = { image: 10 * 1024 * 1024, video: 30 * 1024 * 1024 };
  const multimedia = { db: null, mem: new Map(), urls: new Map() };
  const bdMultimedia = () => new Promise(resolver => {
    if (multimedia.db) return resolver(multimedia.db);
    if (!window.indexedDB) return resolver(null);
    try {
      const solicitud = indexedDB.open("conectau-media", 1);
      solicitud.onupgradeneeded = () => solicitud.result.createObjectStore("files");
      solicitud.onsuccess = () => { multimedia.db = solicitud.result; resolver(solicitud.result); };
      solicitud.onerror = () => resolver(null);
    } catch { resolver(null); }
  });
  async function guardarMultimedia(idMsj, archivo) {
    multimedia.mem.set(idMsj, archivo);
    const bd = await bdMultimedia(); if (!bd) return false;
    return new Promise(resultado => { try { const tx = bd.transaction("files", "readwrite"); tx.objectStore("files").put(archivo, idMsj); tx.oncomplete = () => resultado(true); tx.onerror = () => resultado(false); } catch { resultado(false); } });
  }
  async function cargarMultimedia(idMsj) {
    if (multimedia.mem.has(idMsj)) return multimedia.mem.get(idMsj);
    const bd = await bdMultimedia(); if (!bd) return null;
    return new Promise(resultado => { try { const r = bd.transaction("files").objectStore("files").get(idMsj); r.onsuccess = () => resultado(r.result || null); r.onerror = () => resultado(null); } catch { resultado(null); } });
  }
  async function urlMultimedia(idMsj) {
    if (multimedia.urls.has(idMsj)) return multimedia.urls.get(idMsj);
    const blob = await cargarMultimedia(idMsj); if (!blob) return null;
    const u = URL.createObjectURL(blob); multimedia.urls.set(idMsj, u); return u;
  }
  function conectarMultimedia(raiz = document) {
    $$("[data-multimedia]", raiz).forEach(async nodo => {
      if (nodo.dataset.listo) return; nodo.dataset.listo = "1";
      const u = await urlMultimedia(nodo.dataset.multimedia);
      if (u) { nodo.src = u; $$(`[data-descarga-multimedia="${nodo.dataset.multimedia}"]`, nodo.parentElement).forEach(a => a.href = u); }
      else nodo.closest(".msj-figura")?.replaceChildren(Object.assign(document.createElement("em"), { textContent: "Este archivo ya no está disponible en este dispositivo." }));
    });
  }
  const formatoTamano = b => b < 1048576 ? `${Math.max(1, Math.round(b / 1024))} KB` : `${(b / 1048576).toFixed(1)} MB`;
  function htmlMultimedia(m, quien) {
    const md = m.media; if (!md) return "";
    const esVideo = md.type === "video", etiqueta = `${esVideo ? "Video" : "Foto"} enviado por ${quien}`;
    const el = esVideo
      ? `<video class="msj-multimedia" data-multimedia="${escapar(md.id)}" controls preload="metadata" playsinline aria-label="${escapar(md.alt ? `${etiqueta}: ${md.alt}` : etiqueta)}"></video>`
      : `<img class="msj-multimedia" data-multimedia="${escapar(md.id)}" alt="${escapar(md.alt || etiqueta)}" loading="lazy">`;
    // Alternativa comparable: la descripción escrita siempre es visible; el archivo se puede descargar si no se puede reproducir.
    return `<figure class="msj-figura">${el}${md.alt ? `<figcaption><b>${esVideo ? "Descripción del video" : "Descripción de la foto"}:</b> ${escapar(md.alt)}</figcaption>` : ""}<a class="msj-descarga" data-descarga-multimedia="${escapar(md.id)}" download="${escapar(md.name || (esVideo ? "video" : "foto"))}">Descargar ${esVideo ? "video" : "foto"} (${formatoTamano(md.size || 0)})</a></figure>`;
  }
  const camposRedactar = (marcadorPosicion, etiqueta) => `<div class="adjunto-vista-previa" aria-live="polite"></div>
      <input name="message" maxlength="500" autocomplete="off" placeholder="${marcadorPosicion}" aria-label="${etiqueta}">
      <input type="file" class="chat-archivo" name="attachment" accept="image/*,video/*" hidden tabindex="-1">
      <button class="boton secundario adjunto-boton" type="button" data-accion="elegir-adjunto" aria-label="Adjuntar foto o video">Foto o video</button>
      <button class="boton" type="submit">Enviar</button>`;
  function limpiarAdjunto(formulario) {
    const entrada = formulario?.querySelector(".chat-archivo"); if (entrada) entrada.value = "";
    const caja = formulario?.querySelector(".adjunto-vista-previa"); if (caja) caja.innerHTML = "";
  }
  function alCambiarAdjunto(entrada) {
    const formulario = entrada.closest("form"), archivo = entrada.files && entrada.files[0];
    if (!archivo) { limpiarAdjunto(formulario); return; }
    const tipo = archivo.type.startsWith("image/") ? "image" : archivo.type.startsWith("video/") ? "video" : "";
    if (!tipo) { emergente("Solo puedes adjuntar fotos o videos.", "error"); limpiarAdjunto(formulario); return; }
    if (archivo.size > LIMITES_MULTIMEDIA[tipo]) { emergente(`${tipo === "image" ? "La foto" : "El video"} pesa ${formatoTamano(archivo.size)}. El máximo es ${formatoTamano(LIMITES_MULTIMEDIA[tipo])}.`, "error"); limpiarAdjunto(formulario); return; }
    const miniatura = tipo === "image" ? `<img src="${URL.createObjectURL(archivo)}" alt="">` : `<span aria-hidden="true">VIDEO</span>`;
    formulario.querySelector(".adjunto-vista-previa").innerHTML = `<div class="adjunto-elemento"><span class="adjunto-miniatura">${miniatura}</span><div class="adjunto-informacion"><strong>${escapar(archivo.name)}</strong><small>${tipo === "image" ? "Foto" : "Video"} · ${formatoTamano(archivo.size)}</small></div><button type="button" class="boton fantasma pequeno-boton" data-accion="limpiar-adjunto">Quitar</button></div>
      <div class="campo"><label for="adjuntoAlternativo">Descripción para quien no pueda ver o escuchar el archivo (opcional)</label><input id="adjuntoAlternativo" name="alt" maxlength="160" autocomplete="off" placeholder="${tipo === "image" ? "Ej. Grupo de estudio en la mesa de la biblioteca" : "Ej. Video corto del partido; se escucha música de fondo"}"></div>`;
  }
  // Valida y guarda el adjunto del formulario; devuelve {ok, media}
  async function leerAdjunto(fd) {
    const archivo = fd.get("attachment");
    if (!(archivo instanceof File) || !archivo.size) return { ok: true, media: null };
    const tipo = archivo.type.startsWith("image/") ? "image" : archivo.type.startsWith("video/") ? "video" : "";
    if (!tipo) { emergente("Solo puedes adjuntar fotos o videos.", "error"); return { ok: false }; }
    if (archivo.size > LIMITES_MULTIMEDIA[tipo]) { emergente(`El archivo supera el máximo de ${formatoTamano(LIMITES_MULTIMEDIA[tipo])}.`, "error"); return { ok: false }; }
    const idMsj = id("media"); await guardarMultimedia(idMsj, archivo);
    return { ok: true, media: { id: idMsj, type: tipo, name: archivo.name, size: archivo.size, alt: String(fd.get("alt") || "").trim() } };
  }
  const respuestasMultimedia = ["qué buena foto!", "jaja buenísimo", "gracias por compartirlo", "lo vi, genial"];

  // ======================= Chats de grupo de cada actividad =======================
  const saludoGrupo = ["hola a todos!", "buenas! ahí estaré", "yo llego unos minutos antes", "dale, nos vemos", "confirmado de mi parte"];
  const saludoUnion = ["hola! ya me uní", "buenas a todos", "hola hola, qué bueno que hay cupo", "me avisan si llevo algo?"];
  function asegurarChatGrupo(a) {
    if (estado.chats[a.id]) return;
    const t = Date.now(), creadorEsPersona = String(a.creator).startsWith("p-");
    const mensajes = [{ system: true, from: a.creator, text: `${creadorEsPersona ? obtenerPersona(a.creator).name : "El organizador"} creó la actividad`, time: t - 40 * 60000 }];
    if (creadorEsPersona) mensajes.push({ from: a.creator, text: `Hola! Los espero en ${a.point}. Cualquier cosa me avisan por aquí`, time: t - 38 * 60000 });
    a.participants.filter(p => p !== a.creator && String(p).startsWith("p-")).slice(0, 2).forEach((idPers, i) => {
      mensajes.push({ system: true, from: idPers, text: `${obtenerPersona(idPers).name} se unió al grupo`, time: t - (30 - i * 8) * 60000 });
      mensajes.push({ from: idPers, text: saludoGrupo[(i + a.title.length) % saludoGrupo.length], time: t - (29 - i * 8) * 60000 });
    });
    estado.chats[a.id] = mensajes;
  }
  function htmlMensajeGrupo(m) {
    if (m.system) return `<div class="mensaje sistema">${escapar(m.text)}</div>`;
    const mio = m.from === estado.currentUser, quien = mio ? "Tú" : primerNombre(nombreDe(m.from));
    return `<div class="mensaje ${mio ? "mio" : ""}">${mio ? `<span class="lectores-solo">Tú: </span>` : `<b class="msj-autor">${escapar(quien)}</b><span class="lectores-solo">: </span>`}${htmlMultimedia(m, quien)}${m.text ? `<span class="msj-texto">${escapar(m.text)}</span>` : ""}<time>${formatoHora(m.time)}</time></div>`;
  }
  const textoDatosGrupo = a => `${a.participants.length} participantes · ${a.point} · ${formatoFecha(a.start)} ${formatoHora(a.start)}`;
  function refrescarCabeceraGrupo() {
    if (estado.route !== "chat" || !esClaveGrupo(estado.chatWith)) return;
    const a = estado.activities.find(x => x.id === estado.chatWith); if (!a) return;
    const datos = $("#grupoDatos"); if (datos) datos.textContent = textoDatosGrupo(a);
    if (a.participants.length > 1) $("#grupoSoloAlerta")?.remove();
  }
  function enviarMensajeGrupo(idAct, desde, texto, sistema = false, adjunto = null) {
    estado.chats[idAct] = estado.chats[idAct] || [];
    const m = { from: desde, text: texto, time: Date.now(), system: sistema }; if (adjunto) m.media = adjunto;
    estado.chats[idAct].push(m);
    const viendo = estado.route === "chat" && estado.chatWith === idAct;
    if (viendo) {
      const caja = $("#chatMensajes");
      if (caja) { caja.querySelector(".vacio")?.remove(); caja.insertAdjacentHTML("beforeend", htmlMensajeGrupo(m)); conectarMultimedia(caja); caja.scrollTop = caja.scrollHeight; }
    } else if (!sistema && Date.now() - (iu.notifAt[idAct] || 0) > 30000) {
      iu.notifAt[idAct] = Date.now();
      const a = estado.activities.find(x => x.id === idAct);
      agregarNotificacion(`Mensaje en "${a ? a.title : "tu grupo"}"`, `${primerNombre(nombreDe(desde))}: ${texto || (adjunto ? (adjunto.type === "video" ? "envió un video" : "envió una foto") : "")}`, "message");
    }
    guardar();
  }
  function textoRespuestaGrupo(a, texto) {
    const t = texto.toLowerCase(), yo = primerNombre(nombreUsuarioActual());
    if (/\b(hola|buenas|hey|holi)\b/.test(t)) return elegir([`hola ${yo}!`, `buenas ${yo}, qué bueno que estés`, "hola hola!"]);
    if (/\b(hora|cuando|cuándo)\b/.test(t)) return elegir([`empezamos a las ${formatoHora(a.start)}`, "yo llego unos 5 min antes", `a las ${formatoHora(a.start)}, no falten`]);
    if (/(dónde|donde|lugar|punto|ubicaci|como llego|cómo llego)/.test(t)) return elegir([`en ${a.point}`, `nos vemos en ${a.point}, yo ya voy para allá`, `${a.point}, cerca de la entrada`]);
    if (/(llev|traer|necesit)/.test(t)) return elegir(["yo llevo lo mío, no se preocupen", "con lo básico está bien", "yo llevo agua para todos jaja"]);
    if (/gracias/.test(t)) return elegir(["de nada!", "para eso estamos", "a ti!"]);
    if (/\?/.test(t)) return elegir(["buena pregunta jaja", "yo creo que sí", "mmm no estoy seguro, lo vemos allá"]);
    return elegir(["jaja si", "dale, perfecto", "buena idea", "ahí nos vemos!", "yo también estoy libre a esa hora", "listo, anotado"]);
  }
  function programarRespuestasGrupo(a, texto, multimedia = null) {
    const otros = a.participants.filter(p => p !== estado.currentUser && !estado.blocked.includes(p));
    if (!otros.length) return;
    const elegido = [...otros].sort(() => Math.random() - .5).slice(0, Math.min(otros.length, 1 + Math.floor(Math.random() * 2)));
    const usado = [];
    elegido.forEach((idPers, i) => {
      const generar = () => (!texto && multimedia) ? elegir(respuestasMultimedia) : textoRespuestaGrupo(a, texto);
      let respuesta = generar();
      for (let k = 0; k < 6 && usado.includes(respuesta); k++) respuesta = generar();   // que no respondan lo mismo
      usado.push(respuesta);
      setTimeout(() => {
        if (!estado.currentUser || !a.participants.includes(estado.currentUser) || !a.participants.includes(idPers)) return;
        enviarMensajeGrupo(a.id, idPers, respuesta);
      }, 1800 + i * 2500 + Math.random() * 2000);
    });
  }
  function htmlMiembros(a) {
    return a.participants.map(idPers => {
      const yo = idPers === estado.currentUser;
      const p = yo ? { name: nombreUsuarioActual(), photo: perfil().photo, career: perfil().career, cycle: perfil().cycle } : obtenerPersona(idPers);
      const rel = yo ? "" : relacion(idPers);
      const insignias = [idPers === a.creator ? `<span class="insignia">Organiza</span>` : "", yo ? `<span class="insignia verde">Tú</span>` : "", rel === "connected" ? `<span class="insignia verde">Conectados</span>` : ""].join(" ");
      return `<div class="lista-fila">${avatar(p.name, p.photo, "chico")}<div class="fila-principal"><strong>${escapar(p.name)} ${insignias}</strong><small>${escapar(p.career || "Estudiante")}${p.cycle ? ` · ${escapar(p.cycle)}` : ""}</small></div>${yo ? "" : `<button class="boton secundario pequeno-boton" data-accion="ver-persona" data-id="${escapar(idPers)}" data-volver="${a.id}">Ver perfil</button>`}</div>`;
    }).join("");
  }

  // ======================= Respuestas simuladas a solicitudes de conexión =======================
  function simularSolicitud() {
    if (!estado.currentUser) return;
    let cambiado = false;
    estado.requests.forEach(r => {
      if (r.status !== "sent" || !r.respondAt || r.respondAt > Date.now()) return;
      const p = obtenerPersona(r.to);
      if (r.willAccept) {
        r.status = "accepted";
        if (!estado.connections.some(c => c.personId === r.to)) estado.connections.push({ personId: r.to, createdAt: Date.now() });
        agregarNotificacion("¡Aceptó tu solicitud!", `${p.name} aceptó conectar contigo. Ya pueden chatear.`, "request");
        emergente(`${p.name} aceptó tu solicitud. Ya puedes chatear.`);
        programarRespuesta(r.to, elegir(["hola! gracias por conectar", "hola! qué bueno conocerte", "hola, qué tal?"]));
      } else {
        r.status = "rejected";
        agregarNotificacion("Solicitud no aceptada", `${p.name} no aceptó tu solicitud de conexión.`, "info");
        emergente(`${p.name} no aceptó tu solicitud.`, "error");
      }
      cambiado = true;
    });
    if (cambiado) { guardar(); if (!$("#modalRaiz") && ["discover", "connections", "home", "notifications"].includes(estado.route)) dibujar(); }
  }
  setInterval(simularSolicitud, 2000);

  function estructuraAcceso(contenido,lema="Conoce estudiantes con intereses y horarios compatibles.") {
    return obtenerHtmlPlantilla("autenticacion-estructura-plantilla", {
      PUBLIC_HEADER: dibujarCabeceraPublica("auth"),
      TAGLINE: escapar(lema),
      AUTH_CONTENT: contenido,
      PUBLIC_FOOTER: dibujarPieAplicacion()
    });
  }

  function dibujarIngreso() {
    return estructuraAcceso(`<p class="sobretitulo">Bienvenido de vuelta</p><h2>Inicia sesión</h2><p>Ingresa con tu correo institucional para continuar.</p>
      <form class="autenticacion-formulario" id="ingresoFormulario">
        <div class="campo"><label for="ingresoCorreo">Correo institucional</label><input id="ingresoCorreo" name="email" type="email" placeholder="usuario@upc.edu.pe" required autocomplete="username"></div>
        <div class="campo"><label for="ingresoContrasena">Contraseña</label><input id="ingresoContrasena" name="password" type="password" placeholder="Tu contraseña" required autocomplete="current-password"></div>
        <div class="entre"><span></span><button class="boton enlace-boton" type="button" data-accion="olvido-contrasena">¿Olvidaste tu contraseña?</button></div>
        <button class="boton bloque" type="submit">Iniciar sesión</button>
      </form>
      <div class="autenticacion-cambio">¿Aún no tienes cuenta? <button type="button" data-accion="registro">Regístrate</button></div>
      <div class="demostracion-caja"><strong>Acceso de demostración</strong><br>Correo: demo@upc.edu.pe<br>Contraseña: ConectaU123<br><button class="boton secundario pequeno-boton" style="margin-top:9px" type="button" data-accion="entrar-demostracion">Entrar como demo</button></div>`);
  }
  function dibujarRegistro() {
    return estructuraAcceso(`<p class="sobretitulo">Únete a la comunidad</p><h2>Crea tu cuenta</h2><p>Regístrate con tu correo institucional de UPC.</p>
      <form class="autenticacion-formulario" id="registroFormulario">
        <div class="campo"><label for="registroNombre">Nombres y apellidos</label><input id="registroNombre" name="name" required minlength="2" placeholder="Ej. Ana Pérez" autocomplete="name"></div>
        <div class="campo"><label for="registroCorreo">Correo institucional</label><input id="registroCorreo" name="email" type="email" required placeholder="usuario@upc.edu.pe" autocomplete="email"><span class="pista">Solo se aceptan correos con dominio @upc.edu.pe.</span></div>
        <div class="campo"><label for="registroContrasena">Contraseña</label><input id="registroContrasena" name="password" type="password" required minlength="8" placeholder="Mínimo 8 caracteres y un número"><span class="pista">Debe incluir al menos 8 caracteres, una letra y un número.</span></div>
        <label class="casilla-fila"><input type="checkbox" name="terms" required><span>Acepto los <button class="boton enlace-boton" type="button" data-accion="terminos">Términos y Condiciones</button> y la <button class="boton enlace-boton" type="button" data-accion="politica-privacidad">Política de Privacidad</button>.</span></label>
        <button class="boton bloque" type="submit">Registrarme</button>
      </form>
      <div class="autenticacion-cambio">¿Ya tienes una cuenta? <button type="button" data-accion="ingreso">Inicia sesión</button></div>`);
  }
  function dibujarVerificacion() {
    const espera=Math.max(0,Math.ceil(((estado.verifyResendAt||0)-Date.now())/1000));
    return estructuraAcceso(`<p class="sobretitulo">Verificación institucional</p><h2>Revisa tu correo</h2><p>Ingresa el código de 6 dígitos para activar tu cuenta <strong>${escapar(estado.pendingEmail||"")}</strong>.</p>
      <form class="autenticacion-formulario" id="verificarFormulario">
        <div class="campo"><label for="verificarCodigo">Código de verificación</label><input id="verificarCodigo" name="code" inputmode="numeric" maxlength="6" pattern="[0-9]{6}" required placeholder="123456"></div>
        <div class="alerta">Modo demostración: el código enviado se simula como <strong>123456</strong>. La integración real de correo requiere backend.</div>
        <button class="boton bloque" type="submit">Verificar cuenta</button>
      </form>
      <div class="autenticacion-cambio"><button type="button" data-accion="reenviar-codigo" id="reenviarCodigoBoton" ${espera>0?"disabled":""}>${espera>0?`Reenviar código (${espera} s)`:"Reenviar código"}</button> · <button type="button" data-accion="ingreso">Volver al inicio</button></div>`);
  }
  function dibujarOlvidoContrasena() {
    return estructuraAcceso(`<p class="sobretitulo">Recuperar acceso</p><h2>Restablece tu contraseña</h2><p>Escribe el correo institucional asociado a tu cuenta.</p>
      <form class="autenticacion-formulario" id="olvidoFormulario"><div class="campo"><label for="olvidoCorreo">Correo institucional</label><input id="olvidoCorreo" name="email" type="email" required placeholder="usuario@upc.edu.pe"></div><div class="campo"><label for="nuevaContrasena">Nueva contraseña</label><input id="nuevaContrasena" name="password" type="password" minlength="8" required placeholder="Mínimo 8 caracteres y un número" autocomplete="new-password"></div><button class="boton bloque" type="submit">Guardar nueva contraseña</button></form>
      <div class="autenticacion-cambio"><button type="button" data-accion="ingreso">Volver a iniciar sesión</button></div><div class="demostracion-caja">Restablecimiento local de demostración. No se envía un correo real.</div>`);
  }

  let reinicioPendiente = null; // { correo, contrasena } hasta confirmar el código
  function dibujarCodigoContrasena() {
    return estructuraAcceso(`<p class="sobretitulo">Recuperar acceso</p><h2>Confirma que eres tú</h2><p>Ingresa el código de seguridad para cambiar la contraseña de <strong>${escapar(reinicioPendiente?.correo||"")}</strong>.</p>
      <form class="autenticacion-formulario" id="olvidoCodigoFormulario"><div class="campo"><label for="olvidoCodigo">Código de seguridad</label><input id="olvidoCodigo" name="code" inputmode="numeric" maxlength="6" pattern="[0-9]{6}" required placeholder="123456" autocomplete="one-time-code"></div><button class="boton bloque" type="submit">Confirmar código</button></form>
      <div class="autenticacion-cambio"><button type="button" data-accion="olvido-contrasena">Volver</button></div>`);
  }

  const elementosNavegacion = [
    ["home","","Inicio"],
    ["discover","","Descubrir"],
    ["activities","","Actividades"],
    ["chat","","Chats"],
    ["games","","Juegos"],
    ["profile","","Perfil"]
  ];



  function obtenerHtmlPlantilla(idPlantilla, reemplazos = {}) {
    const plantilla = document.getElementById(idPlantilla);
    if (!plantilla) {
      console.error(`No se encontró la plantilla HTML: ${idPlantilla}`);
      return "";
    }
    let html = plantilla.innerHTML;
    for (const [clave, valor] of Object.entries(reemplazos)) {
      html = html.split(`{{${clave}}}`).join(String(valor ?? ""));
    }
    return html;
  }

  function dibujarCabeceraPublica(modo="landing") {
    const esApp = modo === "app";
    const esAcceso = modo === "auth";
    const rutaActiva = estado.route === "edit-profile" || ["privacy","settings"].includes(estado.route) ? "profile"
      : ["connections","chat"].includes(estado.route) ? "chat"
      : ["availability","schedule","notifications"].includes(estado.route) ? "home"
      : estado.route;
    const marcadoNavegacion = esApp
      ? elementosNavegacion.map(([clave,iconoElegido,etiqueta])=>`<button type="button" class="publico-navegacion-boton ${rutaActiva===clave?"activo":""}" data-navegacion="${clave}" ${rutaActiva===clave?'aria-current="page"':""}>${etiqueta}</button>`).join("")
      : esAcceso
        ? `<button type="button" class="publico-navegacion-boton" data-seccion-acceso="portada-inicio">Inicio</button>
           <button type="button" class="publico-navegacion-boton" data-seccion-acceso="publico-descubrir">Descubrir</button>
           <button type="button" class="publico-navegacion-boton" data-seccion-acceso="publico-actividades">Actividades</button>
           <button type="button" class="publico-navegacion-boton" data-seccion-acceso="publico-chats">Chats</button>
           <button type="button" class="publico-navegacion-boton" data-seccion-acceso="publico-perfil">Perfil</button>`
        : `<a href="#portada-inicio">Inicio</a>
           <a href="#publico-descubrir">Descubrir</a>
           <a href="#publico-actividades">Actividades</a>
           <a href="#publico-chats">Chats</a>
           <a href="#publico-perfil">Perfil</a>`;
    const accionDerecha = esApp
      ? `<div class="publico-cuenta-acciones"><button type="button" class="campana-boton" data-navegacion="notifications" aria-label="Notificaciones${estado.notifications.filter(n=>!n.read).length?`, ${estado.notifications.filter(n=>!n.read).length} sin leer`:""}">${icono("campana")}${estado.notifications.filter(n=>!n.read).length?`<span class="campana-contador">${estado.notifications.filter(n=>!n.read).length}</span>`:""}</button>${avatar(nombreUsuarioActual(),perfil().photo,"chico")}<button class="publico-ingreso" type="button" data-accion="cerrar-sesion">Cerrar sesión</button></div>`
      : esAcceso
        ? `<button class="publico-ingreso" type="button" data-accion="volver-portada">Volver al inicio</button>`
        : `<button class="publico-ingreso" type="button" data-accion="ingreso">Iniciar sesión</button>`;
    return obtenerHtmlPlantilla("publico-cabecera-plantilla", {
      NAV_MARKUP: marcadoNavegacion,
      ACTION_MARKUP: accionDerecha
    });
  }
  function dibujarPieAplicacion() {
    return obtenerHtmlPlantilla("publico-aplicacion-pie-plantilla", {
      YEAR: new Date().getFullYear()
    });
  }

  function dibujarPortada() {
    return obtenerHtmlPlantilla("portada-pagina-plantilla", {
      PUBLIC_HEADER: dibujarCabeceraPublica("landing"),
      YEAR: new Date().getFullYear()
    });
  }

  function dibujarEstructura(ver) {
    return obtenerHtmlPlantilla("aplicacion-estructura-plantilla", {
      PUBLIC_HEADER: dibujarCabeceraPublica("app"),
      APP_VIEW: ver,
      PUBLIC_FOOTER: dibujarPieAplicacion()
    });
  }

  function dibujarInicio() {
    const entrante=estado.requests.filter(r=>r.status==="pending").length;
    const unido=estado.activities.filter(a=>actividadVigente(a)&&a.participants.includes(estado.currentUser)).length;
    const st=estadoActual();
    const sugerencias=sugerenciasOrdenadas().slice(0,3);
    const proximas=estado.activities.filter(a=>actividadVigente(a)&&(a.participants.includes(estado.currentUser)||a.creator===estado.currentUser)).sort((a,b)=>a.start-b.start).slice(0,2);
    return `<section class="bienvenida-cartel"><div><p class="sobretitulo">Tu comunidad te espera</p><h1>Hola, ${escapar((nombreUsuarioActual().split(" ")[0]||"estudiante"))}</h1><p>Encuentra personas compatibles y comparte tus momentos libres.</p></div><div class="bienvenida-arte">${icono("personas","icono-grande")}</div></section>
      <div class="cuadricula-3" style="margin-top:15px">
        <div class="indicador"><strong>${sugerencias.length}</strong><span>Personas compatibles para explorar</span></div>
        <div class="indicador"><strong>${entrante}</strong><span>Solicitudes pendientes</span></div>
        <div class="indicador"><strong>${unido}</strong><span>Actividades en tu agenda</span></div>
      </div>
      <div class="cuadricula-2" style="margin-top:17px;align-items:start">
        <section class="tarjeta tarjeta-relleno">
          <div class="tarjeta-encabezado"><div><h2>Tu disponibilidad</h2><p>Se calcula con tu horario de clases.</p></div><span class="insignia ${st.free?"verde":"gris"}">${st.free?"Libre ahora":"Ocupado"}</span></div>
          <strong>${st.free?"Ahora no tienes clase":`Estás en ${escapar(st.current.title)}`}</strong>
          <p class="apagado pequeno">${st.free?(st.next?`Tu próximo bloque es ${escapar(st.next.title)} a las ${st.next.start}. Mientras tanto otros estudiantes te ven como disponible.`:"No tienes más bloques hoy. Otros estudiantes te ven como disponible."):`Terminas a las ${st.current.end}.`}</p>
          <div class="divisor"></div><button class="boton secundario pequeno-boton" data-navegacion="schedule">Ver o editar mi horario</button>
        </section>
        <section class="tarjeta tarjeta-relleno">
          <div class="tarjeta-encabezado"><div><h2>Completa tu perfil</h2><p>Actualiza tus intereses para mejorar las coincidencias.</p></div><span class="insignia verde">Perfil activo</span></div>
          <div class="fila">${avatar(nombreUsuarioActual(),perfil().photo,"grande")}<div><strong>${escapar(nombreUsuarioActual())}</strong><div class="apagado pequeno">${escapar(perfil().career||"Carrera pendiente")} · ${escapar(perfil().cycle||"Ciclo pendiente")}</div><div class="apagado diminuto">${(perfil().interests||[]).length} intereses seleccionados</div></div></div>
          <div style="margin-top:12px"><button class="boton secundario pequeno-boton" data-navegacion="profile">Editar mi perfil</button></div>
        </section>
      </div>
      <section style="margin-top:24px"><div class="tarjeta-encabezado"><div><h2>Personas que podrían conectar contigo</h2><p>Compatibilidad basada en intereses y disponibilidad.</p></div><button class="boton enlace-boton" data-navegacion="discover">Ver todas</button></div>
        <div class="cuadricula-3">${sugerencias.map(tarjetaPersona).join("")||`<div class="tarjeta vacio">Aún no hay coincidencias.</div>`}</div></section>
      <section style="margin-top:24px"><div class="tarjeta-encabezado"><div><h2>Tu próxima actividad</h2><p>Encuentros que ya tienes en tu agenda.</p></div><button class="boton enlace-boton" data-navegacion="activities">Explorar actividades</button></div>
        <div class="cuadricula-2">${proximas.map(tarjetaActividad).join("")||`<div class="tarjeta vacio">Todavía no tienes actividades. Explora opciones cerca de ti.</div>`}</div></section>`;
  }

  function sugerenciasOrdenadas() {
    const yo=perfil(), misIntereses=yo.interests||[];
    return estado.profiles.filter(p=>p.verified&&p.available&&!estado.blocked.includes(p.id)&&!estado.connections.some(c=>c.personId===p.id)&&!estado.requests.some(r=>r.from===p.id&&r.status==="pending"))
      .map(p=>({...p,common: p.interests.filter(x=>misIntereses.includes(x)),score: Math.round((p.interests.filter(x=>misIntereses.includes(x)).length/Math.max(1,Math.min(4,misIntereses.length)))*75 + (p.available?15:0) + Math.min(10,Math.round((p.freeUntil||0)/8)))}))
      .sort((a,b)=>b.score-a.score);
  }
  function tarjetaPersona(p) {
    const motivos=p.common?.length?p.common:["Disponibilidad compatible",p.zone];
    const rel=relacion(p.id);
    const insigniaRelacion=rel==="pending"?`<span class="insignia ambar">Solicitud enviada · esperando respuesta</span>`:rel==="rejected"?`<span class="insignia gris">No aceptó tu solicitud</span>`:"";
    return `<article class="perfil-tarjeta"><button class="boton enlace-boton" style="padding:0" data-accion="ver-persona" data-id="${escapar(p.id)}" aria-label="Ver perfil de ${escapar(p.name)}">${avatar(p.name,p.photo)}</button><div class="perfil-datos"><div class="entre"><strong>${escapar(p.name)} <span class="insignia verde">Verificado</span></strong><span class="coincidencia-puntaje">${Math.min(99,p.score||70)}%</span></div><span>${escapar(p.career)} · ${escapar(p.cycle||"Estudiante")}</span><div class="coincidencia-motivos">${motivos.slice(0,3).map(x=>`<span>${escapar(x)}</span>`).join("")}</div><span class="diminuto apagado">${p.available?`<span class="punto"></span> Libre · ${escapar(p.zone)}`:"No disponible ahora"}</span>${insigniaRelacion?`<div>${insigniaRelacion}</div>`:""}</div><button class="boton secundario pequeno-boton" data-accion="ver-persona" data-id="${escapar(p.id)}">Ver perfil</button></article>`;
  }

  function dibujarDescubrir() {
    const lista=sugerenciasOrdenadas().filter(p=>{
      const f=estado.filters;
      return (!f.interest||p.interests.includes(f.interest))&&(!f.activity||p.activities.includes(f.activity))&&(!f.style||p.style.includes(f.style));
    });
    return `<div class="pagina-titulo"><div><p class="sobretitulo">Encuentra tu comunidad</p><h1>Descubrir estudiantes</h1><p>Conoce personas verificadas con intereses y horarios compatibles.</p></div><button class="boton secundario" data-navegacion="connections">Mis conexiones</button></div>
      <section class="tarjeta tarjeta-relleno" style="margin-bottom:16px"><div class="tarjeta-encabezado"><div><h2>Filtros de búsqueda</h2><p>Combina criterios para encontrar personas afines.</p></div><span class="insignia">${Object.values(estado.filters).filter(Boolean).length} filtros</span></div>
        <form id="filtroFormulario" class="formulario-cuadricula">
          <div class="campo"><label for="filtroInteres">Interés</label><select id="filtroInteres" name="interest"><option value="">Todos los intereses</option>${intereses.map(x=>`<option ${estado.filters.interest===x?"selected":""}>${x}</option>`).join("")}</select></div>
          <div class="campo"><label for="filtroActividad">Actividad</label><select id="filtroActividad" name="activity"><option value="">Cualquier actividad</option>${actividades.map(x=>`<option ${estado.filters.activity===x?"selected":""}>${x}</option>`).join("")}</select></div>
          <div class="campo"><label for="filtroEstilo">Estilo de interacción</label><select id="filtroEstilo" name="style"><option value="">Cualquier estilo</option>${estilos.map(x=>`<option ${estado.filters.style===x?"selected":""}>${x}</option>`).join("")}</select></div>
          <div class="campo completo fila"><button class="boton" type="submit">Aplicar filtros</button><button class="boton fantasma" type="button" data-accion="limpiar-filtros">Limpiar filtros</button></div>
        </form>
      </section>
      <div class="tarjeta-encabezado"><div><h2>Sugerencias para ti</h2><p>${lista.length} estudiantes disponibles y compatibles.</p></div><span class="insignia verde">Verificación institucional</span></div>
      <div class="cuadricula-2">${lista.map(tarjetaPersona).join("")||`<div class="tarjeta vacio"><div class="vacio-icono">${icono("buscar")}</div><strong>No encontramos coincidencias</strong><p>Prueba ampliar tus filtros o revisa tus intereses.</p><button class="boton secundario pequeno-boton" data-accion="limpiar-filtros">Limpiar filtros</button></div>`}</div>`;
  }

  function dibujarPerfil(editar=false) {
    const p=perfil();
    return `<div class="pagina-titulo"><div><p class="sobretitulo">Tu identidad en la comunidad</p><h1>${editar?"Editar perfil":"Mi perfil"}</h1><p>Completa tus datos e intereses para mejorar tus conexiones.</p></div>${!editar?`<div class="fila"><button class="boton secundario" data-navegacion="settings">Configuración</button><button class="boton" data-accion="editar-perfil">Editar perfil</button></div>`:""}</div>
      ${editar?`<form id="perfilFormulario" class="tarjeta tarjeta-relleno pila">
        <div class="fila">${avatar(nombreUsuarioActual(),p.photo,"grande")}<div><strong>Información personal</strong><div class="apagado diminuto">La foto es opcional.</div></div></div>
        <div class="formulario-cuadricula">
          <div class="campo"><label for="perfilNombre">Nombre completo *</label><input id="perfilNombre" name="name" required value="${escapar(p.name||"")}"></div>
          <div class="campo"><label for="perfilCarrera">Carrera *</label><input id="perfilCarrera" name="career" required value="${escapar(p.career||"")}"></div>
          <div class="campo"><label for="perfilCiclo">Ciclo académico *</label><select id="perfilCiclo" name="cycle" required><option value="">Selecciona tu ciclo</option>${Array.from({length:12},(_,i)=>`${i+1}.º ciclo`).map(x=>`<option ${p.cycle===x?"selected":""}>${x}</option>`).join("")}</select></div>
          <div class="campo"><label for="perfilFoto">Foto de perfil (opcional)</label><input id="perfilFoto" name="photo" type="file" accept="image/*"><span class="pista">La imagen se guarda localmente en este navegador.</span></div>
          <div class="campo completo"><label for="perfilBiografia">Sobre mí</label><textarea id="perfilBiografia" name="bio" maxlength="220" placeholder="Cuéntales algo sobre ti...">${escapar(p.bio||"")}</textarea></div>
          ${[["interests","Mis intereses",intereses],["style","Estilo de interacción",estilos],["activities","Actividades que disfruto",actividades]].map(([k,l,lista])=>`<div class="campo completo"><span class="campo-etiqueta">${l}</span><div class="fichas">${lista.map(x=>`<label class="ficha"><input type="checkbox" name="${k}" value="${escapar(x)}" ${(p[k]||[]).includes(x)?"checked":""}>${escapar(x)}</label>`).join("")}</div></div>`).join("")}
        </div>
        <div class="fila"><button class="boton" type="submit">Guardar cambios</button><button class="boton fantasma" type="button" data-navegacion="profile">Cancelar</button></div>
      </form>`:`<div class="cuadricula-2" style="align-items:start">
        <section class="tarjeta tarjeta-relleno"><div class="fila">${avatar(p.name,p.photo,"grande")}<div><h2>${escapar(p.name||"Estudiante")}</h2><span class="insignia verde">Correo verificado</span><p class="apagado pequeno" style="margin:5px 0 0">${escapar(p.career||"Carrera")} · ${escapar(p.cycle||"Ciclo")}</p></div></div><div class="divisor"></div><h3>Sobre mí</h3><p class="apagado pequeno">${escapar(p.bio||"Aún no agregaste una descripción.")}</p><h3 style="margin-top:18px">Mis intereses</h3><div class="fichas">${(p.interests||[]).map(x=>`<span class="ficha seleccionado">${escapar(x)}</span>`).join("")}</div><h3 style="margin-top:18px">Estilo de interacción</h3><div class="fichas">${(p.style||[]).map(x=>`<span class="ficha seleccionado">${escapar(x)}</span>`).join("")||`<span class="apagado pequeno">Sin preferencias indicadas.</span>`}</div><h3 style="margin-top:18px">Actividades que disfruto</h3><div class="fichas">${(p.activities||[]).map(x=>`<span class="ficha seleccionado">${escapar(x)}</span>`).join("")}</div></section>
        <section class="tarjeta tarjeta-relleno"><h2>Vista pública del perfil</h2><p class="apagado pequeno">Así se presenta tu información a otros estudiantes, según tus ajustes de privacidad.</p>${tarjetaPerfilPublico({id:estado.currentUser,name:p.name,career:p.career,cycle:p.cycle,interests:p.interests,verified:true},true)}<div class="divisor"></div><button class="boton secundario bloque" data-navegacion="privacy">Configurar visibilidad</button></section>
      </div>`}`;
  }
  function tarjetaPerfilPublico(p,esPropio=false) {
    const privacidad=usuario()?.privacy||{photo:true,career:true,cycle:true};
    return `<div class="perfil-tarjeta">${avatar(p.name,esPropio&&privacidad.photo===false?"":p.photo||"")}<div class="perfil-datos"><strong>${escapar(p.name)} <span class="insignia verde">Verificado</span></strong><span>${esPropio&&privacidad.career===false?"Carrera oculta":escapar(p.career||"Estudiante")}${esPropio&&privacidad.cycle===false?" · Ciclo oculto":p.cycle?` · ${escapar(p.cycle)}`:""}</span><div class="coincidencia-motivos">${(p.interests||[]).slice(0,4).map(x=>`<span>${escapar(x)}</span>`).join("")}</div></div></div>`;
  }

  function dibujarHorario() {
    const horario=estado.schedule||[];
    return `<div class="pagina-titulo"><div><p class="sobretitulo">Organiza tu semana</p><h1>Mi horario</h1><p>Registra clases y trabajo para identificar tus espacios libres.</p></div></div>
      <div class="cuadricula-2" style="align-items:start">
        <form id="horarioFormulario" class="tarjeta tarjeta-relleno pila"><div><h2>Agregar bloque</h2><p class="apagado pequeno">Los bloques no pueden superponerse.</p></div>
          <div class="campo"><label for="horarioTitulo">Nombre del bloque</label><input id="horarioTitulo" name="title" required placeholder="Ej. Matemática discreta"></div>
          <div class="formulario-cuadricula"><div class="campo"><label for="horarioTipo">Tipo</label><select id="horarioTipo" name="type"><option>Clase</option><option>Trabajo</option></select></div><div class="campo"><label for="horarioDia">Día</label><select id="horarioDia" name="day">${dias.map(x=>`<option>${x}</option>`).join("")}</select></div>
          <div class="campo"><label for="horarioInicio">Hora de inicio</label><input id="horarioInicio" name="start" type="time" required></div><div class="campo"><label for="horarioFin">Hora de fin</label><input id="horarioFin" name="end" type="time" required></div></div>
          <button class="boton bloque" type="submit">Guardar bloque</button>
        </form>
        <section class="tarjeta tarjeta-relleno"><div class="tarjeta-encabezado"><div><h2>Vista semanal</h2><p>Tu disponibilidad se calcula a partir de estos bloques.</p></div><span class="insignia">${horario.length} bloques</span></div>
          <div class="semana-cuadricula">${dias.map(dia=>{const bloques=horario.filter(x=>x.day===dia).sort((a,b)=>a.start.localeCompare(b.start));const huecos=bloques.slice(0,-1).map((b,i)=>({start:b.end,end:bloques[i+1].start})).filter(g=>g.end>g.start);return `<div class="dia-columna"><strong>${dia.slice(0,3).toUpperCase()}</strong>${bloques.map(x=>`<div class="hora-bloque ${x.type==="Trabajo"?"trabajo":""}"><strong>${escapar(x.title)}</strong><br>${x.start}–${x.end}<button class="boton enlace-boton diminuto" style="display:block;margin-top:3px" data-accion="quitar-bloque-horario" data-id="${x.id}">Eliminar</button></div>`).join("")||`<span class="diminuto apagado">Sin bloques</span>`}${huecos.map(g=>`<div class="hora-bloque" style="background:#eef2f1;color:#414f4c">Libre<br>${g.start}–${g.end}</div>`).join("")}</div>`}).join("")}</div>
        </section>
      </div>`;
  }

  function dibujarDisponibilidad() {
    const a=estado.availability;
    const restantes=a.active&&a.until?Math.max(0,Math.ceil((a.until-Date.now())/60000)):0;
    return `<div class="pagina-titulo"><div><p class="sobretitulo">Comparte tus momentos libres</p><h1>Disponibilidad</h1><p>Controla cuándo y dónde pueden encontrarte otros estudiantes.</p></div></div>
      <div class="cuadricula-2" style="align-items:start">
        <section class="tarjeta tarjeta-relleno pila"><div class="entre"><div><h2>Estoy libre ahora</h2><p class="apagado pequeno">Activa tu disponibilidad para aparecer en sugerencias cercanas.</p></div><button class="alternar" aria-pressed="${a.active}" data-accion="activar-libre" aria-label="Activar disponibilidad"></button></div>
          <div class="alerta ${a.active?"exito":""}">${a.active?`Tu disponibilidad está activa. Tiempo restante: <strong>${restantes} minutos</strong>.`:"Tu estado está desactivado. Puedes activarlo cuando tengas tiempo."}</div>
          <form id="disponibilidadFormulario" class="pila">
            <div class="campo"><label for="libreDuracion">¿Cuánto tiempo tienes?</label><select id="libreDuracion" name="duration"><option value="15">15 minutos</option><option value="30" selected>30 minutos</option><option value="45">45 minutos</option><option value="60">60 minutos</option><option value="90">90 minutos</option><option value="custom">Personalizado (hasta 3 horas)</option></select></div>
            <div class="campo oculto" id="personalizadoDuracionCampo"><label for="personalizadoDuracion">Duración personalizada (minutos)</label><input id="personalizadoDuracion" name="customDuration" type="number" min="1" max="180" value="120"></div>
            <div class="campo"><label for="libreZona">Zona aproximada del campus</label><select id="libreZona" name="zone">${puntosCampus.map(x=>`<option ${a.zone===x?"selected":""}>${x}</option>`).join("")}</select><span class="pista">No se comparte tu ubicación exacta.</span></div>
            <button class="boton bloque" type="submit">${a.active?"Actualizar disponibilidad":"Activar disponibilidad"}</button>
          </form>
          ${a.active?`<button class="boton peligro bloque" data-accion="desactivar-libre">Desactivar disponibilidad ahora</button>`:""}
        </section>
        <section class="tarjeta tarjeta-relleno"><h2>Programar disponibilidad futura</h2><p class="apagado pequeno">Elige un espacio libre de tu horario para más tarde.</p>
          <form id="futuroFormulario" class="pila"><div class="campo"><label for="futuroFecha">Fecha y hora de inicio</label><input id="futuroFecha" name="start" type="datetime-local" min="${fechaHoraLocal(new Date(Date.now()+60000))}" required></div>
            <div class="campo"><label for="futuroFin">Hora de fin</label><input id="futuroFin" name="end" type="datetime-local" required></div>
            <div class="campo"><label for="futuroActividad">Actividad</label><select id="futuroActividad" name="activity">${actividades.map(x=>`<option>${x}</option>`).join("")}</select></div>
            <div class="campo"><label for="futuroZona">Punto aproximado</label><select id="futuroZona" name="zone">${puntosCampus.map(x=>`<option>${x}</option>`).join("")}</select></div>
            <button class="boton bloque" type="submit">Guardar bloque</button></form>
          <div class="divisor"></div><h3>Disponibilidad programada</h3>${a.scheduled?.length?a.scheduled.map(x=>`<div class="lista-fila"><div class="fila-principal"><strong>${escapar(x.activity)}</strong><small>${formatoFecha(x.start)} · ${formatoHora(x.start)}–${formatoHora(x.end)} · ${escapar(x.zone)}</small></div><button class="boton fantasma pequeno-boton" data-accion="quitar-bloque-futuro" data-id="${x.id}">Quitar</button></div>`).join(""):`<div class="vacio">Todavía no has programado bloques.</div>`}
        </section>
      </div>`;
  }

  function pilaParticipantes(a) {
    const mostrado = a.participants.slice(0, 5), extra = a.participants.length - mostrado.length;
    return `<div class="avatar-pila">${mostrado.map(idPers => {
      const p = idPers === estado.currentUser ? { name: nombreUsuarioActual(), photo: perfil().photo } : obtenerPersona(idPers);
      return `<span class="pila-elemento" title="${escapar(p.name)}">${avatar(p.name, p.photo, "chico")}</span>`;
    }).join("")}${extra > 0 ? `<span class="avatar-mas">+${extra}</span>` : ""}</div>`;
  }
  function resumenParticipantes(a) {
    const nombres = a.participants.map(idPers => idPers === estado.currentUser ? "Tú" : primerNombre(nombreDe(idPers)));
    return nombres.length > 3 ? `${nombres.slice(0, 3).join(", ")} y ${nombres.length - 3} más` : nombres.join(", ");
  }
  function tarjetaActividad(a) {
    const creador = a.creator === estado.currentUser ? nombreUsuarioActual() : obtenerPersona(a.creator).name;
    const contador = a.participants.length, restantes = a.capacity - contador;
    const unido = a.participants.includes(estado.currentUser);
    return `<article class="actividad-tarjeta"><div class="entre"><span class="insignia">${escapar(a.type)}</span><span class="insignia ${restantes > 0 ? "verde" : "gris"}">${restantes > 0 ? `${restantes} ${restantes === 1 ? "cupo" : "cupos"}` : "Completa"}</span></div><h3>${escapar(a.title)}</h3>
      <div class="actividad-datos"><span>${icono("reloj")} ${formatoFecha(a.start)} · ${formatoHora(a.start)} · ${textoEmpiezaEn(a)}</span><span>${icono("ubicacion")} ${escapar(a.point)}</span></div>
      <p>${escapar(a.description || "Actividad universitaria para compartir tiempo libre.")}</p>
      <div class="actividad-personas">${pilaParticipantes(a)}<span><strong>Van:</strong> ${escapar(resumenParticipantes(a))}</span></div>
      <div class="actividad-datos"><span>Organiza: ${escapar(creador)}</span><span>Participantes: ${contador}/${a.capacity}</span></div>
      <div class="tarjeta-acciones"><button class="boton secundario pequeno-boton" data-accion="detalle-actividad" data-id="${a.id}">Ver quiénes van</button>${unido ? `<button class="boton pequeno-boton" data-accion="abrir-chat" data-id="${a.id}">Abrir chat del grupo</button>` : restantes > 0 ? `<button class="boton pequeno-boton" data-accion="unirse-actividad" data-id="${a.id}">Unirme</button>` : `<button class="boton pequeno-boton" disabled>Sin cupos</button>`}${a.creator !== estado.currentUser ? `<button class="boton fantasma pequeno-boton" data-accion="reportar-actividad" data-id="${a.id}">Reportar</button><button class="boton fantasma pequeno-boton" data-accion="bloquear-actividad" data-id="${a.id}">Bloquear</button>` : ""}</div></article>`;
  }
  function actividadesVisibles() {
    const lista = estado.activities.filter(a => a.start + a.duration * 60000 > Date.now() && !estado.blockedActivities.includes(a.id) && (!iu.actFilter || a.type === iu.actFilter));
    return lista.sort((x, y) => x.start - y.start);
  }
  function refrescarListaActividades() {
    const lista = actividadesVisibles(), caja = $("#actividadLista");
    if (caja) caja.innerHTML = lista.map(tarjetaActividad).join("") || `<div class="tarjeta vacio">No hay actividades de este tipo por ahora. ¡Puedes crear una!</div>`;
    const c = $("#actividadContador"); if (c) c.textContent = `${lista.length} ${lista.length === 1 ? "actividad" : "actividades"} · ordenadas por hora de inicio`;
  }
  function dibujarActividades() {
    const lista = actividadesVisibles();
    return `<div class="pagina-titulo"><div><p class="sobretitulo">Planes dentro del campus</p><h1>Actividades</h1><p>Mira quiénes van, únete y conversa con el grupo. Crea la tuya si no encuentras una.</p></div><button class="boton" data-accion="crear-actividad">+ Nueva actividad</button></div>
      <div class="tarjeta-encabezado"><div><h2>Actividades disponibles</h2><p id="actividadContador">${lista.length} ${lista.length === 1 ? "actividad" : "actividades"} · ordenadas por hora de inicio</p></div>
        <div class="actividad-barra-herramientas"><select id="actividadFiltro" class="busqueda-entrada" style="width:auto" aria-label="Filtrar por tipo"><option value="">Todos los tipos</option>${actividades.map(x => `<option ${iu.actFilter === x ? "selected" : ""}>${x}</option>`).join("")}</select></div></div>
      <div class="cuadricula-2" id="actividadLista" style="align-items:start">${lista.map(tarjetaActividad).join("") || `<div class="tarjeta vacio">No hay actividades próximas. ¡Puedes crear la primera!</div>`}</div>`;
  }

  function dibujarConexiones() {
    const entrante=estado.requests.filter(r=>r.status==="pending"&&!estado.blocked.includes(r.from));
    const conexiones=estado.connections;
    const solicitudesEnviadas=estado.requests.filter(r=>r.from===estado.currentUser&&r.to).sort((x,y)=>y.createdAt-x.createdAt);
    return `<div class="pagina-titulo"><div><p class="sobretitulo">Personas con las que conectas</p><h1>Conexiones</h1><p>Administra solicitudes y abre conversaciones con tus conexiones aceptadas.</p></div></div>
      <div class="cuadricula-2" style="align-items:start"><section class="tarjeta tarjeta-relleno"><div class="tarjeta-encabezado"><div><h2>Solicitudes recibidas</h2><p>Decide con quién quieres interactuar.</p></div><span class="insignia">${entrante.length} pendientes</span></div>
        ${entrante.map(r=>{const p=obtenerPersona(r.from);return `<div class="lista-fila">${avatar(p.name,p.photo)}<div class="fila-principal"><strong>${escapar(p.name)}</strong><small>${escapar(r.message||"Quiere conectar contigo.")}</small></div><button class="boton exito pequeno-boton" data-accion="aceptar-solicitud" data-id="${r.id}">Aceptar</button><button class="boton fantasma pequeno-boton" data-accion="rechazar-solicitud" data-id="${r.id}">Rechazar</button></div>`}).join("")||`<div class="vacio">No tienes solicitudes pendientes.</div>`}
      </section><section class="tarjeta tarjeta-relleno"><div class="tarjeta-encabezado"><div><h2>Mis conexiones</h2><p>Personas con las que ya conectaste.</p></div><span class="insignia verde">${conexiones.length}</span></div>
        ${conexiones.map(c=>{const p=obtenerPersona(c.personId);return `<div class="lista-fila">${avatar(p.name,p.photo)}<div class="fila-principal"><strong>${escapar(p.name)}</strong><small>${escapar(p.career)}</small></div><button class="boton secundario pequeno-boton" data-accion="abrir-chat" data-id="${p.id}">Enviar mensaje</button></div>`}).join("")||`<div class="vacio">Aún no tienes conexiones. Descubre estudiantes y envía una solicitud.</div>`}
        <button class="boton secundario bloque" data-navegacion="discover">Descubrir estudiantes</button></section></div>
      <section class="tarjeta tarjeta-relleno" style="margin-top:14px"><div class="tarjeta-encabezado"><div><h2>Solicitudes enviadas</h2><p>Aquí ves quién ya te respondió.</p></div><span class="insignia">${solicitudesEnviadas.length}</span></div>
        ${solicitudesEnviadas.map(r=>{const p=obtenerPersona(r.to);const st=r.status==="accepted"?`<span class="insignia verde">Aceptó</span><button class="boton secundario pequeno-boton" data-accion="abrir-chat" data-id="${p.id}">Enviar mensaje</button>`:r.status==="rejected"?`<span class="insignia gris">No aceptó</span>`:`<span class="insignia ambar">Pendiente</span>`;return `<div class="lista-fila">${avatar(p.name,p.photo)}<div class="fila-principal"><strong>${escapar(p.name)}</strong><small>${escapar(p.career)} · enviada ${formatoHora(r.createdAt)}</small></div>${st}</div>`}).join("")||`<div class="vacio">Todavía no enviaste solicitudes. Ve a Descubrir y conecta con alguien.</div>`}
      </section>`;
  }

  function barraLateralChat(grupos, conexiones, elegido) {
    return `<aside class="chat-lista"><h3>Grupos de actividades</h3>${grupos.map(g => `<button class="lista-fila chat-elemento ${g.id === elegido ? "activo" : ""}" data-accion="abrir-chat" data-id="${g.id}"><span>${icono("personas")}</span><span class="fila-principal"><strong>${escapar(g.title)}</strong><small>${g.participants.length} participantes · ${formatoHora(g.start)}</small></span></button>`).join("") || `<p class="apagado pequeno">Únete a una actividad para chatear con su grupo.</p>`}
      <h3 style="margin-top:18px">Conexiones</h3>${conexiones.map(c => { const q = obtenerPersona(c.personId); return `<button class="lista-fila chat-elemento ${q.id === elegido ? "activo" : ""}" data-accion="abrir-chat" data-id="${q.id}">${avatar(q.name, q.photo, "chico")}<span class="fila-principal"><strong>${escapar(q.name)}</strong><small>${estado.blocked.includes(q.id) ? "Bloqueado" : "Conexión aceptada"}</small></span></button>`; }).join("") || `<p class="apagado pequeno">Aún no tienes conexiones aceptadas.</p>`}</aside>`;
  }
  function ventanaChatGrupo(a) {
    const mensajes = estado.chats[a.id] || [];
    return `<div class="chat-ventana"><div class="tarjeta-encabezado" style="padding:14px 16px;margin:0;border-bottom:1px solid var(--linea)"><div style="flex:1;min-width:0"><strong>${escapar(a.title)}</strong><div class="diminuto apagado" id="grupoDatos">${escapar(textoDatosGrupo(a))}</div></div><button class="boton fantasma pequeno-boton" data-accion="miembros-grupo" data-id="${a.id}">Ver participantes</button><button class="boton fantasma pequeno-boton" data-accion="detalle-actividad" data-id="${a.id}">Ver actividad</button></div>
      <div class="chat-mensajes" id="chatMensajes" role="log" aria-live="polite" aria-label="Mensajes de la conversación">${mensajes.map(htmlMensajeGrupo).join("") || `<div class="vacio">Todavía no hay mensajes. Escribe algo para saludar al grupo.</div>`}</div>
      ${a.participants.length <= 1 ? `<div class="alerta" id="grupoSoloAlerta" style="border-radius:0">Por ahora eres la única persona del grupo. Cuando alguien se una, podrán conversar aquí.</div>` : ""}
      <form class="chat-redactar" id="grupoMensajeFormulario" data-actividad="${a.id}">${camposRedactar("Escribe un mensaje al grupo","Mensaje para el grupo")}</form></div>`;
  }
  function dibujarChat() {
    const conexiones = estado.connections, grupos = misGrupos();
    let elegido = estado.chatWith;
    const valido = k => esClaveGrupo(k) ? grupos.some(g => g.id === k) : conexiones.some(c => c.personId === k);
    if (!valido(elegido)) elegido = conexiones[0]?.personId || grupos[0]?.id || null;
    estado.chatWith = elegido;
    if (!elegido) return `<div class="pagina-titulo"><div><p class="sobretitulo">Comunicación</p><h1>Mensajes</h1><p>Chatea con tus conexiones aceptadas y con los grupos de tus actividades.</p></div></div>
      <div class="como-chat-aplicacion">
        <div class="tarjeta tarjeta-relleno">
          <h2>Aún no tienes conversaciones</h2>
          <p class="apagado">Así funcionan los chats en ConectaU:</p>
          <ol class="como-chat"><li>Busca a alguien en Descubrir y mándale una solicitud.</li><li>Si la acepta, aparece en tu lista de conexiones y pueden chatear.</li><li>Únete a una actividad o crea una: cada actividad tiene su chat de grupo.</li><li>Usa el botón Reportar si alguien te incomoda.</li></ol>
          <div class="fila"><button class="boton" data-navegacion="discover">Descubrir estudiantes</button><button class="boton secundario" data-navegacion="activities">Ver actividades</button></div>
        </div>
        <div class="mini-chat">
          <div class="mini-chat-superior"><div class="mini-foto">LT</div><div><strong>Lucía Torres</strong><small>Ejemplo de chat</small></div></div>
          <div class="mini-chat-cuerpo">
            <div class="msj">hola! vi q tambien estudias para calculo<small>10:02</small></div>
            <div class="msj yo">sii, mañana es la practica jaja<small>10:04</small></div>
            <div class="msj">quieres estudiar juntos? yo tengo libre a las 3<small>10:05</small></div>
            <div class="msj yo">dale, en la biblioteca?<small>10:06</small></div>
          </div>
          <div class="mini-chat-entrada"><span>Escribe un mensaje...</span><b>Enviar</b></div>
        </div>
      </div>`;
    const barraLateral = barraLateralChat(grupos, conexiones, elegido);
    if (esClaveGrupo(elegido)) {
      const a = estado.activities.find(x => x.id === elegido);
      return `<div class="pagina-titulo"><div><p class="sobretitulo">Chat de grupo</p><h1>Mensajes</h1><p>Conversa con las personas que se unieron a la actividad.</p></div></div>
        <section class="tarjeta chat-disposicion">${barraLateral}${ventanaChatGrupo(a)}</section>`;
    }
    const p = obtenerPersona(elegido), mensajes = estado.chats[elegido] || [], bloqueado = estado.blocked.includes(elegido);
    return `<div class="pagina-titulo"><div><p class="sobretitulo">Comunicación entre conexiones</p><h1>Mensajes</h1><p>Solo puedes conversar con estudiantes que aceptaron tu conexión.</p></div></div>
      <section class="tarjeta chat-disposicion">${barraLateral}
      <div class="chat-ventana"><div class="tarjeta-encabezado" style="padding:14px 16px;margin:0;border-bottom:1px solid var(--linea)">${avatar(p.name, p.photo, "chico")}<div style="flex:1"><strong>${escapar(p.name)}</strong><div class="diminuto apagado">Conexión aceptada · ${escapar(p.career)}</div></div><button class="boton fantasma pequeno-boton" data-accion="reportar-persona" data-id="${p.id}">Reportar</button><button class="boton fantasma pequeno-boton" data-accion="${bloqueado ? "desbloquear-persona" : "bloquear-persona"}" data-id="${p.id}">${bloqueado ? "Desbloquear" : "Bloquear"}</button></div>
      <div class="chat-mensajes" id="chatMensajes" role="log" aria-live="polite" aria-label="Mensajes de la conversación">${mensajes.map(htmlMensaje).join("") || `<div class="vacio">Todavía no hay mensajes. Escríbele algo para empezar.</div>`}</div>
      ${bloqueado ? `<div class="chat-bloqueado"><span>Bloqueaste a ${escapar(p.name)}. No puedes enviarle mensajes ni recibir los suyos.</span><button class="boton secundario pequeno-boton" data-accion="desbloquear-persona" data-id="${p.id}">Desbloquear</button></div>` : `<form class="chat-redactar" id="mensajeFormulario" data-persona="${elegido}">${camposRedactar("Escribe un mensaje","Mensaje")}</form>`}</div></section>`;
  }

  function htmlMensaje(m) {
    const mio = m.from === estado.currentUser, quien = mio ? "Tú" : primerNombre(nombreDe(m.from));
    return `<div class="mensaje ${mio?"mio":""}"><span class="lectores-solo">${escapar(quien)}: </span>${htmlMultimedia(m, quien)}${m.text ? `<span class="msj-texto">${escapar(m.text)}</span>` : ""}<time>${formatoHora(m.time)}</time></div>`;
  }
  const respuestasCasuales=["jaja si","ya dale","a que hora?","yo tambien estoy libre","buena idea","mmm no se, depende de mi horario","ok, ahi nos vemos","si, yo voy"];
  function enviarEntrante(idPersona,texto) {
    estado.chats[idPersona]=estado.chats[idPersona]||[];
    const m={from:idPersona,text: texto,time:Date.now()};estado.chats[idPersona].push(m);
    const viendo=estado.route==="chat"&&(estado.chatWith||estado.connections[0]?.personId)===idPersona;
    if(viendo){const caja=$("#chatMensajes");if(caja){caja.querySelector(".vacio")?.remove();caja.insertAdjacentHTML("beforeend",htmlMensaje(m));conectarMultimedia(caja);caja.scrollTop=caja.scrollHeight;}guardar();}
    else agregarNotificacion("Mensaje nuevo",`${obtenerPersona(idPersona).name} te escribió.`,"message");
  }
  function programarRespuesta(idPersona,texto) {
    setTimeout(()=>{
      if(!estado.currentUser||estado.blocked.includes(idPersona)||!idsConexionesActivas().includes(idPersona))return;
      enviarEntrante(idPersona,texto||respuestasCasuales[Math.floor(Math.random()*respuestasCasuales.length)]);
    },3000+Math.random()*3000);
  }
  function elegirParticipantes(a) {
    const reserva=estado.profiles.filter(p=>p.verified&&!estado.blocked.includes(p.id)&&!a.participants.includes(p.id));
    reserva.sort((x,y)=>((y.activities||[]).includes(a.type)?1:0)-((x.activities||[]).includes(a.type)?1:0)||Math.random()-.5);
    const n=Math.min(reserva.length,a.capacity-1,2+Math.floor(Math.random()*2));
    return reserva.slice(0,n).map((p,i)=>({personId:p.id,at:Date.now()+(7+i*10)*1000}));
  }
  function simularUnion() {
    if(!estado.currentUser)return;let cambiado=false;
    estado.activities.forEach(a=>{
      if(!a.simQueue||!a.simQueue.length)return;
      a.simQueue=a.simQueue.filter(q=>{
        if(q.at>Date.now())return true;
        if(a.participants.length<a.capacity&&!estado.blocked.includes(q.personId)&&!a.participants.includes(q.personId)&&!estado.blockedActivities.includes(a.id)){
          a.participants.push(q.personId);cambiado=true;
          const nm=obtenerPersona(q.personId).name;
          agregarNotificacion("Se unieron a tu actividad",`${nm} se unió a "${a.title}" (${a.participants.length}/${a.capacity}).`,"activity");
          emergente(`${nm} se unió a tu actividad.`);
          asegurarChatGrupo(a);
          enviarMensajeGrupo(a.id,q.personId,`${nm} se unió al grupo`,true);
          setTimeout(()=>{ if(estado.currentUser&&a.participants.includes(q.personId)&&a.participants.includes(estado.currentUser)) enviarMensajeGrupo(a.id,q.personId,elegir(saludoUnion)); },2500+Math.random()*2500);
        }
        return false;
      });
    });
    if(cambiado){guardar();refrescarCabeceraGrupo();if(!$("#modalRaiz")&&["activities","home","notifications","connections"].includes(estado.route))dibujar();}
  }
  setInterval(simularUnion,2000);
  function reporteHecho(nombre,esActividad) {
    mostrarModal("Reporte enviado",`<div class="pila"><p>Recibimos tu reporte ${esActividad?"de la actividad":"sobre"} <strong>${escapar(nombre)}</strong>.</p><p class="apagado pequeno">Vamos a analizar ${esActividad?"esta actividad":"a esta persona"} para revisar lo que pasó. Si es necesario, se tomarán medidas.</p><div class="alerta">Mientras tanto puedes bloquear ${esActividad?"la actividad":"a la persona"} para no recibir más cosas de ${esActividad?"esa actividad":"esa persona"}.</div><button class="boton bloque" data-accion="cerrar-modal">Entendido</button></div>`);
  }

  function dibujarPrivacidad() {
    const htmlBloqueados=[
      ...estado.blocked.map(idPers=>`<div class="lista-fila"><div class="fila-principal"><strong>${escapar(obtenerPersona(idPers).name)}</strong><small>Persona</small></div><button class="boton secundario pequeno-boton" data-accion="desbloquear-persona" data-id="${idPers}">Desbloquear</button></div>`),
      ...estado.blockedActivities.map(idActiv=>{const a=estado.activities.find(x=>x.id===idActiv);return `<div class="lista-fila"><div class="fila-principal"><strong>${escapar(a?a.title:"Actividad")}</strong><small>Actividad</small></div><button class="boton secundario pequeno-boton" data-accion="desbloquear-actividad" data-id="${idActiv}">Desbloquear</button></div>`;})
    ].join("")||`<div class="vacio">No has bloqueado a nadie.</div>`;
    const p=usuario().privacy||{photo:true,career:true,cycle:true,location:"connections"};
    return `<div class="pagina-titulo"><div><p class="sobretitulo">Control de tu información</p><h1>Privacidad y seguridad</h1><p>Decide qué información compartes y reporta comportamientos incómodos.</p></div></div>
      <div class="cuadricula-2" style="align-items:start"><section class="tarjeta tarjeta-relleno pila"><h2>Visibilidad del perfil</h2><p class="apagado pequeno">Tu nombre y la insignia de verificado siempre serán visibles para generar confianza.</p>
        ${[["photo","Mostrar foto de perfil"],["career","Mostrar carrera"],["cycle","Mostrar ciclo académico"]].map(([clave,etiqueta])=>`<div class="entre"><span>${etiqueta}</span><button class="alternar" aria-pressed="${p[clave]!==false}" data-accion="alternar-privacidad" data-clave="${clave}" aria-label="${etiqueta}"></button></div>`).join("")}
        <div class="divisor"></div><div class="campo"><label for="ubicacionPrivacidad">Compartir ubicación aproximada con</label><select id="ubicacionPrivacidad"><option value="connections" ${p.location==="connections"?"selected":""}>Solo conexiones aceptadas</option><option value="verified" ${p.location==="verified"?"selected":""}>Estudiantes verificados</option><option value="nobody" ${p.location==="nobody"?"selected":""}>Nadie</option></select></div><button class="boton bloque" data-accion="guardar-privacidad-ubicacion">Guardar privacidad</button><div class="alerta">ConectaU no usa el GPS de tu dispositivo: solo muestras la zona aproximada del campus que tú eliges.</div>
      </section><section class="tarjeta tarjeta-relleno pila"><h2>Seguridad de la comunidad</h2><p class="apagado pequeno">Si una persona te hace sentir incómodo, puedes reportarla para que se revise su comportamiento.</p><button class="boton secundario bloque" data-accion="abrir-reporte">Reportar un usuario</button><div class="alerta">Cuando envías un reporte, se analiza a la persona o actividad reportada. En este prototipo el reporte se guarda solo en este navegador.</div><h3>Bloqueados</h3>${htmlBloqueados}<h3>Reportes enviados</h3>${estado.reports.length?estado.reports.map(r=>`<div class="lista-fila"><div class="fila-principal"><strong>${escapar(r.reason)}</strong><small>${escapar(r.personName)} · ${formatoFecha(r.createdAt)}</small></div><span class="insignia ambar">En análisis</span></div>`).join(""):`<div class="vacio">No has enviado reportes.</div>`}</section></div>`;
  }

  function dibujarNotificaciones() {
    const lista=estado.notifications;
    return `<div class="pagina-titulo"><div><p class="sobretitulo">Mantente al día</p><h1>Notificaciones</h1><p>Solicitudes de conexión y mensajes nuevos.</p></div><button class="boton secundario" data-accion="leer-todas">Marcar todas como leídas</button></div>
      <section class="tarjeta tarjeta-relleno">${lista.map(n=>`<div class="lista-fila">${`<span class="insignia ${n.kind==="request"?"verde":n.kind==="message"?"":"gris"}">${icono(n.kind==="request"?"usuario-mas":n.kind==="message"?"mensaje":n.kind==="activity"?"calendario":"info")}</span>`}<div class="fila-principal"><strong>${escapar(n.title)}</strong><small>${escapar(n.body)} · ${formatoHora(n.createdAt)}</small></div>${n.read?`<span class="insignia gris">Leída</span>`:`<span class="insignia">Nueva</span>`}</div>`).join("")||`<div class="vacio">No tienes notificaciones.</div>`}</section>`;
  }

  function dibujarAjustes() {
    return `<div class="pagina-titulo"><div><p class="sobretitulo">Tu cuenta</p><h1>Ajustes</h1><p>Gestiona tu cuenta y la sesión de este dispositivo.</p></div></div><section class="tarjeta tarjeta-relleno" style="margin-bottom:14px"><div class="tarjeta-encabezado"><div><h2>Configuración y comodidad</h2><p>Adapta ConectaU a tu situación de hoy.</p></div></div>${htmlPanelAccesibilidad()}</section><div class="tarjeta tarjeta-relleno pila"><div class="entre"><div><h3>Cuenta institucional</h3><p class="apagado pequeno">${escapar(estado.currentUser)}</p></div><span class="insignia verde">Verificada</span></div><button class="boton secundario" data-accion="olvido-contrasena">Cambiar o recuperar contraseña</button><div class="divisor"></div><button class="boton peligro" data-accion="cerrar-sesion">Cerrar sesión</button><p class="diminuto apagado">La sesión local se cierra en este navegador.</p></div>`;
  }

  function dibujar() {
    if (!estado.currentUser) {
      const ver = estado.route === "landing"
        ? dibujarPortada()
        : ({login:dibujarIngreso,register:dibujarRegistro,verify:dibujarVerificacion,forgot:dibujarOlvidoContrasena,"forgot-code":dibujarCodigoContrasena}[estado.route]||dibujarPortada)();
      $("#aplicacion").innerHTML=ver;
      return;
    }
    if (!usuario()?.verified) { estado.currentUser=null; estado.route="login"; guardar(); dibujar(); return; }
    let ver="";
    switch(estado.route){
      case "home":ver=dibujarInicio();break;
      case "discover":ver=dibujarDescubrir();break;
      case "profile":ver=dibujarPerfil(false);break;
      case "edit-profile":ver=dibujarPerfil(true);break;
      case "schedule":ver=dibujarHorario();break;
      case "availability":estado.route="schedule";ver=dibujarHorario();break;
      case "activities":ver=dibujarActividades();break;
      case "connections":ver=dibujarConexiones();break;
      case "chat":ver=dibujarChat();break;
      case "privacy":ver=dibujarPrivacidad();break;
      case "notifications":ver=dibujarNotificaciones();break;
      case "games":ver=dibujarJuegos();break;
      case "settings":ver=dibujarAjustes();break;
      default:estado.route="home";ver=dibujarInicio();
    }
    $("#aplicacion").innerHTML=dibujarEstructura(ver);
    conectarMultimedia();
    const cajaChat=$("#chatMensajes"); if(cajaChat) cajaChat.scrollTop=cajaChat.scrollHeight;
    const personalizado=$("#personalizadoDuracionCampo"); if(personalizado) personalizado.classList.toggle("oculto",$("#libreDuracion")?.value!=="custom");
  }

  function mostrarModal(titulo,cuerpo,pie="") {
    const anterior=$("#modalRaiz"); if(anterior)anterior.remove();
    const raiz=document.createElement("div");raiz.id="modalRaiz";raiz.className="modal-fondo";
    raiz.innerHTML=`<section class="modal" role="dialog" aria-modal="true" aria-labelledby="modalTitulo"><div class="modal-encabezado"><div><p class="sobretitulo">ConectaU</p><h2 id="modalTitulo">${titulo}</h2></div><button class="icono-boton" data-accion="cerrar-modal" aria-label="Cerrar">×</button></div>${cuerpo}${pie}</section>`;
    document.body.append(raiz);$('[data-accion="cerrar-modal"]',raiz).focus();
    raiz.addEventListener("click",e=>{if(e.target===raiz)raiz.remove();});
  }
  function formularioReporte(idPersona="") {
    const p=idPersona?obtenerPersona(idPersona):null;
    mostrarModal("Reportar usuario",`<form id="formularioReporte" data-persona="${escapar(idPersona)}" class="pila"><p class="apagado pequeno">${p?`Estás reportando a ${escapar(p.name)}.`:"Selecciona el perfil que deseas reportar."}</p>${p?"":`<div class="campo"><label for="reportePersona">Usuario</label><select id="reportePersona" name="person"><option value="">Selecciona un estudiante</option>${estado.profiles.map(x=>`<option value="${x.id}">${escapar(x.name)}</option>`).join("")}</select></div>`}<div class="campo"><label for="reporteMotivo">Motivo *</label><select id="reporteMotivo" name="reason" required><option value="">Selecciona un motivo</option><option>Acoso</option><option>Comportamiento inapropiado</option><option>Perfil falso</option><option>Otro</option></select></div><div class="campo"><label for="reporteDescripcion">Descripción opcional (máximo 300 caracteres)</label><textarea id="reporteDescripcion" name="description" maxlength="300" placeholder="Cuéntanos qué ocurrió..."></textarea></div><button class="boton peligro bloque" type="submit">Enviar reporte</button></form>`);
  }
  function modalCrearActividad() {
    const maximo=new Date(Date.now()+3*3600000);
    mostrarModal("Crear una actividad rápida",`<form id="crearActividadFormulario" class="pila">
      <div class="campo"><label for="actTitulo">Título de la actividad *</label><input id="actTitulo" name="title" required maxlength="55" placeholder="Ej. Estudiar para Cálculo"></div>
      <div class="formulario-cuadricula"><div class="campo"><label for="actTipo">Tipo de actividad *</label><select id="actTipo" name="type">${actividades.map(x=>`<option>${x}</option>`).join("")}</select></div><div class="campo"><label for="actInicio">Hora de inicio *</label><input id="actInicio" name="start" type="datetime-local" min="${fechaHoraLocal(new Date(Date.now()+60000))}" max="${fechaHoraLocal(maximo)}" required></div>
      <div class="campo"><label for="actDuracion">Duración</label><select id="actDuracion" name="duration"><option value="30">30 minutos</option><option value="45">45 minutos</option><option value="60" selected>1 hora</option><option value="90">90 minutos</option></select></div>
      <div class="campo"><label for="actCapacidad">Participantes (2 a 6)</label><select id="actCapacidad" name="capacity">${[2,3,4,5,6].map(x=>`<option ${x===4?"selected":""}>${x}</option>`).join("")}</select></div>
      <div class="campo completo"><label for="actPunto">Punto de encuentro *</label><select id="actPunto" name="point">${puntosCampus.map(x=>`<option>${x}</option>`).join("")}</select></div>
      <div class="campo completo"><label for="actDescripcion">Descripción (opcional)</label><textarea id="actDescripcion" name="description" maxlength="180" placeholder="Comparte más detalles..."></textarea></div></div>
      <div class="alerta">La actividad debe iniciar dentro de las próximas 3 horas y realizarse en un punto público del campus. No puedes crearla en una hora en la que tengas clases o trabajo registrados en tu horario.</div><button class="boton bloque" type="submit">Publicar actividad</button></form>`);
  }
  function modalPersona(idPersona, volver) {
    const p=obtenerPersona(idPersona), yo=perfil();
    const comun=p.interests.filter(x=>(yo.interests||[]).includes(x));
    const puntaje=Math.min(99,Math.round(comun.length/Math.max(1,Math.min(4,(yo.interests||[]).length))*75+15));
    const rel=relacion(idPersona);
    mostrarModal("Perfil de estudiante",`${tarjetaPerfilPublico(p)}<div class="divisor"></div><p class="apagado pequeno">${escapar(p.bio||"Estudiante de la comunidad ConectaU.")}</p><div class="entre"><strong>Compatibilidad</strong><span class="insignia">${puntaje}%</span></div><div class="coincidencia-motivos">${comun.map(x=>`<span>${escapar(x)}</span>`).join("")||`<span>Disponibilidad y cercanía</span>`}</div><p class="diminuto apagado" style="margin-top:10px">Coinciden en ${comun.length} intereses${comun.length?`: ${comun.join(", ")}`:""}. ${p.available?`Está disponible en ${p.zone}.`:"No está disponible ahora."}</p>
      ${rel==="connected"?`<div class="alerta exito">Ya están conectados. Pueden chatear cuando quieran.</div><button class="boton bloque" style="margin-top:10px" data-accion="abrir-chat" data-id="${idPersona}">Enviar mensaje</button>`:rel==="incoming"?`<div class="alerta">Esta persona ya te envió una solicitud. Puedes responder desde Conexiones.</div>`:rel==="pending"?`<div class="alerta">Ya enviaste tu solicitud. Estamos esperando la respuesta de ${escapar(p.name)}.</div>`:rel==="rejected"?`<div class="alerta advertencia">${escapar(p.name)} no aceptó tu solicitud por ahora.</div>`:`<form id="conectarFormulario" data-persona="${idPersona}" class="pila" style="margin-top:15px"><div class="campo"><label for="conectarMensaje">Mensaje de invitación (opcional · 140 caracteres)</label><textarea id="conectarMensaje" name="message" maxlength="140" placeholder="¡Hola! Vi que compartimos intereses..."></textarea></div><div class="fichas">${["¿Te animas a estudiar juntos?","¡También me gusta ese tema!","¿Tomamos un café entre clases?"].map(x=>`<button class="ficha" type="button" data-accion="usar-invitacion" data-texto="${escapar(x)}">${escapar(x)}</button>`).join("")}</div><button class="boton bloque" type="submit">Enviar solicitud de conexión</button></form>`}
      <div class="divisor"></div><div class="fila"><button class="boton fantasma" data-accion="reportar-persona" data-id="${idPersona}">${icono("bandera")} Reportar usuario</button><button class="boton fantasma" data-accion="bloquear-persona" data-id="${idPersona}">${icono("bloquear")} Bloquear usuario</button></div>${volver?`<button class="boton secundario bloque" style="margin-top:12px" data-accion="detalle-actividad" data-id="${volver}">Volver a la actividad</button>`:""}`);
  }
  function detalleActividad(idActividad) {
    const a=estado.activities.find(x=>x.id===idActividad);if(!a)return;
    const unido=a.participants.includes(estado.currentUser),izquierda=a.capacity-a.participants.length;
    mostrarModal("Detalle de actividad",`<span class="insignia">${escapar(a.type)}</span><h2 style="margin-top:10px">${escapar(a.title)}</h2><p class="apagado pequeno">${escapar(a.description||"Actividad para compartir tiempo libre.")}</p>
      <div class="pila"><div class="lista-fila"><span>${icono("reloj")}</span><div class="fila-principal"><strong>${formatoFecha(a.start)} · ${formatoHora(a.start)}</strong><small>Duración: ${a.duration} minutos · ${textoEmpiezaEn(a)}</small></div></div>
      <div class="lista-fila"><span>${icono("ubicacion")}</span><div class="fila-principal"><strong>${escapar(a.point)}</strong><small>Punto público y concurrido del campus</small></div></div></div>
      <div class="entre" style="margin-top:16px"><h3 style="margin:0">Quiénes van</h3><span class="insignia ${izquierda>0?"verde":"gris"}">${a.participants.length}/${a.capacity} · ${izquierda>0?`${izquierda} cupos`:"completa"}</span></div>
      <div class="miembros-lista">${htmlMiembros(a)}</div>
      ${unido?`<div class="alerta exito" style="margin-top:12px">Tu participación está registrada.</div><button class="boton bloque" style="margin-top:12px" data-accion="abrir-chat" data-id="${a.id}">Abrir chat del grupo</button>${(a.confirmed||[]).includes(estado.currentUser)?`<span class="insignia verde" style="margin-top:10px">Asistencia confirmada</span>`:`<button class="boton secundario bloque" style="margin-top:8px" data-accion="confirmar-asistencia" data-id="${a.id}">Confirmar asistencia</button>`}<button class="boton fantasma bloque" style="margin-top:8px" data-accion="cancelar-asistencia" data-id="${a.id}">Cancelar participación</button>`:izquierda>0?`<button class="boton bloque" style="margin-top:14px" data-accion="unirse-actividad" data-id="${a.id}">Unirme y entrar al chat</button><p class="diminuto apagado" style="margin:8px 0 0">Al unirte podrás conversar con las personas del grupo.</p>`:`<div class="alerta advertencia" style="margin-top:12px">Esta actividad ya no tiene cupos.</div>`}
      ${a.creator!==estado.currentUser?`<div class="fila" style="margin-top:12px"><button class="boton fantasma pequeno-boton" data-accion="reportar-actividad" data-id="${a.id}">${icono("bandera")} Reportar actividad</button><button class="boton fantasma pequeno-boton" data-accion="bloquear-actividad" data-id="${a.id}">${icono("bloquear")} Bloquear actividad</button></div>`:""}`);
  }

  // Formularios
  document.addEventListener("submit",e=>{
    const formulario=e.target;if(!(formulario instanceof HTMLFormElement))return;
    const fd=new FormData(formulario);
    if(formulario.id==="ingresoFormulario"){
      e.preventDefault();const correo=String(fd.get("email")).trim().toLowerCase(),contrasena=String(fd.get("password"));
      const u=estado.users[correo];
      if(!u||u.password!==contrasena){emergente("Correo o contraseña incorrectos.","error");return;}
      if(!u.verified){estado.pendingEmail=correo;estado.route="verify";guardar();dibujar();emergente("Primero verifica tu correo institucional.","error");return;}
      estado.currentUser=correo;estado.route="home";guardar();dibujar();emergente("¡Bienvenido a ConectaU!");return;
    }
    if(formulario.id==="registroFormulario"){
      e.preventDefault();const nombre=String(fd.get("name")).trim(),correo=String(fd.get("email")).trim().toLowerCase(),contrasena=String(fd.get("password"));
      if(!correo.endsWith("@upc.edu.pe")){emergente("Debes usar tu correo institucional @upc.edu.pe.","error");return;}
      if(estado.users[correo]){emergente("Este correo ya tiene una cuenta. Inicia sesión.","error");return;}
      if(contrasena.length<8||!/[A-Za-zÁÉÍÓÚÜÑ]/.test(contrasena)||!/[0-9]/.test(contrasena)){emergente("La contraseña debe tener 8 caracteres, una letra y un número.","error");return;}
      estado.users[correo]={email: correo,password:contrasena,verified:false,profile:{name: nombre,career:"",cycle:"",photo:"",interests:[],style:[],activities:[],bio:"",complete:false},privacy:{photo:true,career:true,cycle:true,location:"connections"}};
      estado.pendingEmail=correo;estado.verifyCode="123456";estado.verifyExpires=Date.now()+600000;estado.verifyResendAt=Date.now()+60000;estado.route="verify";guardar();dibujar();emergente("Cuenta creada. Ingresa el código de demostración 123456.");return;
    }
    if(formulario.id==="verificarFormulario"){
      e.preventDefault();if(String(fd.get("code"))!==estado.verifyCode){emergente("El código no es correcto.","error");return;}
      if(Date.now()>estado.verifyExpires){emergente("El código expiró. Solicita uno nuevo.","error");return;}
      const u=estado.users[estado.pendingEmail];if(!u){emergente("No encontramos la cuenta.","error");return;}
      u.verified=true;estado.currentUser=estado.pendingEmail;estado.route="edit-profile";guardar();dibujar();emergente("Correo verificado. Completa tu perfil.");return;
    }
    if(formulario.id==="olvidoFormulario"){
      e.preventDefault();const correo=String(fd.get("email")).trim().toLowerCase(),contrasena=String(fd.get("password"));
      if(!estado.users[correo]){emergente("No se pudo procesar la solicitud. Verifica tus datos.","error");return;}
      if(contrasena.length<8||!/[A-Za-zÁÉÍÓÚÜÑ]/.test(contrasena)||!/[0-9]/.test(contrasena)){emergente("La nueva contraseña debe tener 8 caracteres, una letra y un número.","error");return;}
      reinicioPendiente={correo,contrasena};estado.route="forgot-code";dibujar();return;
    }
    if(formulario.id==="olvidoCodigoFormulario"){
      e.preventDefault();
      if(!reinicioPendiente||!estado.users[reinicioPendiente.correo]){estado.route="forgot";dibujar();return;}
      if(String(fd.get("code")).trim()!=="123456"){emergente("El código de seguridad no es correcto.","error");return;}
      estado.users[reinicioPendiente.correo].password=reinicioPendiente.contrasena;reinicioPendiente=null;guardar();estado.route="login";dibujar();emergente("Contraseña actualizada correctamente.");return;
    }
    if(formulario.id==="perfilFormulario"){
      e.preventDefault();
      const p=perfil();p.name=String(fd.get("name")).trim();p.career=String(fd.get("career")).trim();p.cycle=String(fd.get("cycle"));p.bio=String(fd.get("bio")).trim();p.interests=fd.getAll("interests").map(String);p.style=fd.getAll("style").map(String);p.activities=fd.getAll("activities").map(String);p.complete=true;
      const archivo=$("#perfilFoto")?.files?.[0];
      if(archivo){if(archivo.size>900000){emergente("La imagen debe pesar menos de 900 KB.","error");return;}const lector=new FileReader();lector.onload=()=>{p.photo=lector.result;guardar();estado.route="profile";dibujar();emergente("Perfil actualizado.");};lector.readAsDataURL(archivo);return;}
      guardar();estado.route="profile";dibujar();emergente("Perfil actualizado correctamente.");return;
    }
    if(formulario.id==="horarioFormulario"){
      e.preventDefault();const elemento={id:id("sch"),title:String(fd.get("title")).trim(),type:String(fd.get("type")),day:String(fd.get("day")),start:String(fd.get("start")),end:String(fd.get("end"))};
      if(elemento.end<=elemento.start){emergente("La hora de fin debe ser posterior al inicio.","error");return;}
      const conflicto=estado.schedule.some(x=>x.day===elemento.day&&elemento.start<x.end&&elemento.end>x.start);
      if(conflicto){emergente("Este bloque se superpone con otro horario.","error");return;}
      estado.schedule.push(elemento);guardar();dibujar();emergente("Bloque agregado a tu horario.");return;
    }
    if(formulario.id==="disponibilidadFormulario"){
      e.preventDefault();let duracion=fd.get("duration")==="custom"?Number(fd.get("personalizadoDuracion")):Number(fd.get("duration"));
      if(!duracion||duracion<1||duracion>180){emergente("La duración debe ser de hasta 180 minutos.","error");return;}
      estado.availability.active=true;estado.availability.zone=String(fd.get("zone"));estado.availability.until=Date.now()+duracion*60000;guardar();dibujar();emergente(`Disponibilidad activada por ${duracion} minutos.`);return;
    }
    if(formulario.id==="futuroFormulario"){
      e.preventDefault();const inicio=new Date(String(fd.get("start"))).getTime(),fin=new Date(String(fd.get("end"))).getTime();
      if(!inicio||!fin||fin<=inicio||inicio<Date.now()){emergente("Revisa la fecha y las horas seleccionadas.","error");return;}
      const programado={id:id("future"),start: inicio,end: fin,activity:String(fd.get("activity")),zone:String(fd.get("zone"))};
      const nombreDia=dias[(new Date(inicio).getDay()+6)%7];
      const horaInicio=new Date(inicio).toTimeString().slice(0,5),horaFin=new Date(fin).toTimeString().slice(0,5);
      if(estado.schedule.some(x=>x.day===nombreDia&&horaInicio<x.end&&horaFin>x.start)){emergente("Ese bloque coincide con una clase o trabajo registrado.","error");return;}
      estado.availability.scheduled.push(programado);guardar();dibujar();emergente("Disponibilidad futura programada.");return;
    }
    if(formulario.id==="filtroFormulario"){
      e.preventDefault();estado.filters={interest:String(fd.get("interest")),activity:String(fd.get("activity")),style:String(fd.get("style"))};guardar();dibujar();emergente("Filtros aplicados.");return;
    }
    if(formulario.id==="crearActividadFormulario"){
      e.preventDefault();const inicio=new Date(String(fd.get("start"))).getTime(),ahora=Date.now();
      if(!inicio||inicio<=ahora||inicio>ahora+3*3600000){emergente("La actividad debe iniciar dentro de las próximas 3 horas.","error");return;}
      const capacidad=Number(fd.get("capacity"));if(capacidad<2||capacidad>6){emergente("El cupo debe estar entre 2 y 6 participantes.","error");return;}
      const choque=choqueHorario(inicio,Number(fd.get("duration")));
      if(choque){emergente(`No puedes crear esta actividad: coincide con tu horario (${choque.title}, ${choque.day} de ${choque.start} a ${choque.end}).`,"error");return;}
      const solapado=estado.activities.some(x=>x.participants.includes(estado.currentUser)&&Math.abs(x.start-inicio)<(x.duration+Number(fd.get("duration")))*30000);
      if(solapado){emergente("Ya tienes otra actividad a esa hora.","error");return;}
      const a={id:id("act"),title:String(fd.get("title")).trim(),type:String(fd.get("type")),start: inicio,duration:Number(fd.get("duration")),point:String(fd.get("point")),capacity: capacidad,creator:estado.currentUser,participants:[estado.currentUser],description:String(fd.get("description")).trim()};
      a.simQueue=elegirParticipantes(a);estado.activities.unshift(a);estado.chats[a.id]=[{system:true,from:estado.currentUser,text:"Creaste la actividad. Cuando otros estudiantes se unan, podrán conversar aquí.",time:Date.now()}];estado.userActivities.push(a.id);agregarNotificacion("Actividad publicada",`Tu actividad "${a.title}" ya está visible para otros estudiantes.`,"activity");guardar();$("#modalRaiz")?.remove();dibujar();emergente("Actividad publicada. Usa \"Abrir chat del grupo\" en su tarjeta para ver quién se une.");return;
    }
    if(formulario.id==="conectarFormulario"){
      e.preventDefault();const idPersona=formulario.dataset.persona,msj=String(fd.get("message")||"").trim();
      if(msj.length>140){emergente("La invitación no puede superar 140 caracteres.","error");return;}
      if(["sent","rejected","accepted"].includes(estado.requests.find(r=>r.to===idPersona&&r.from===estado.currentUser)?.status)){emergente("Ya enviaste una solicitud a esta persona.","error");return;}
      const resp=obtenerPersona(idPersona).response||"accept";
      estado.requests.push({id:id("req"),from:estado.currentUser,to:idPersona,message:msj,status:"sent",createdAt:Date.now(),willAccept:resp==="accept",respondAt:resp==="none"?null:Date.now()+4000+Math.random()*5000});guardar();$("#modalRaiz")?.remove();dibujar();emergente("Solicitud enviada. Te avisaremos cuando respondan.");return;
    }
    if(formulario.id==="mensajeFormulario"){
      e.preventDefault();const idPersona=formulario.dataset.persona,msj=String(fd.get("message")||"").trim(),tieneArchivo=fd.get("attachment") instanceof File&&fd.get("attachment").size>0;
      if(!msj&&!tieneArchivo){emergente("Escribe un mensaje o adjunta una foto o un video.","error");return;}
      if(msj.length>500){emergente("El mensaje no puede superar 500 caracteres.","error");return;}
      if(estado.blocked.includes(idPersona)){emergente("Bloqueaste a esta persona. Desbloquéala para escribirle.","error");return;}
      if(!idsConexionesActivas().includes(idPersona)){emergente("El chat solo está disponible con conexiones aceptadas.","error");return;}
      leerAdjunto(fd).then(r=>{
        if(!r.ok)return;
        estado.chats[idPersona]=estado.chats[idPersona]||[];const m={from:estado.currentUser,text:msj,time:Date.now()};if(r.media)m.media=r.media;estado.chats[idPersona].push(m);
        guardar();dibujar();const caja=$("#chatMensajes");if(caja)caja.scrollTop=caja.scrollHeight;$("#mensajeFormulario input[name=message]")?.focus();
        programarRespuesta(idPersona,!msj&&r.media?elegir(respuestasMultimedia):undefined);
      });return;
    }
    if(formulario.id==="grupoMensajeFormulario"){
      e.preventDefault();const a=estado.activities.find(x=>x.id===formulario.dataset.actividad),msj=String(fd.get("message")||"").trim(),tieneArchivo=fd.get("attachment") instanceof File&&fd.get("attachment").size>0;
      if(!a||!a.participants.includes(estado.currentUser)){emergente("Solo quienes se unieron pueden escribir en el grupo.","error");return;}
      if(!msj&&!tieneArchivo){emergente("Escribe un mensaje o adjunta una foto o un video.","error");return;}
      if(msj.length>500){emergente("El mensaje no puede superar 500 caracteres.","error");return;}
      leerAdjunto(fd).then(r=>{
        if(!r.ok)return;
        enviarMensajeGrupo(a.id,estado.currentUser,msj,false,r.media);formulario.reset();limpiarAdjunto(formulario);formulario.querySelector("input[name=message]")?.focus();programarRespuestasGrupo(a,msj,r.media);
      });return;
    }
    if(formulario.id==="formularioReporte"){
      e.preventDefault();const idPersona=formulario.dataset.persona||String(fd.get("person")),persona=idPersona?obtenerPersona(idPersona):null,motivo=String(fd.get("reason")),descripcion=String(fd.get("description")||"");
      if(!idPersona){emergente("Selecciona un usuario.","error");return;}
      if(!motivo){emergente("Selecciona un motivo para el reporte.","error");return;}
      estado.reports.unshift({id:id("report"),personId: idPersona,personName:persona.name,reason: motivo,description: descripcion,createdAt:Date.now()});agregarNotificacion("Reporte enviado",`Vamos a analizar a ${persona.name}.`,"info");guardar();$("#modalRaiz")?.remove();dibujar();reporteHecho(persona.name,false);return;
    }
  });

  document.addEventListener("change",e=>{
    if(e.target.classList?.contains("chat-archivo")){alCambiarAdjunto(e.target);return;}
    if(e.target.name==="a11yText"){estado.a11y.text=e.target.value;guardar();aplicarAccesibilidad();return;}
    if(e.target.id==="libreDuracion")$("#personalizadoDuracionCampo")?.classList.toggle("oculto",e.target.value!=="custom");
    if(e.target.id==="actividadFiltro"){iu.actFilter=e.target.value;refrescarListaActividades();}
    if(e.target.id==="ubicacionPrivacidad"){estado._newLocationPrivacy=e.target.value;}
  });

  document.addEventListener("click",e=>{
    const autenticacionSeccion=e.target.closest("[data-seccion-acceso]");
    if(autenticacionSeccion){
      const objetivo=autenticacionSeccion.dataset.seccionAcceso;
      estado.route="landing";guardar();dibujar();
      window.setTimeout(()=>document.getElementById(objetivo)?.scrollIntoView({behavior:"smooth",block:"start"}),80);
      return;
    }
    const alternarPublico=e.target.closest(".publico-menu-alternar");
    if(alternarPublico){
      const navegacion=$(".publico-navegacion");
      const abierto=alternarPublico.getAttribute("aria-expanded")==="true";
      alternarPublico.setAttribute("aria-expanded",String(!abierto));
      alternarPublico.setAttribute("aria-label",abierto?"Abrir menú":"Cerrar menú");
      navegacion?.classList.toggle("es-abierto",!abierto);
      return;
    }
    const anclaPublica=e.target.closest(".publico-navegacion a");
    if(anclaPublica){
      $(".publico-navegacion")?.classList.remove("es-abierto");
      $(".publico-menu-alternar")?.setAttribute("aria-expanded","false");
      // Se mantiene la navegación nativa por anclas para que funcione tanto en localhost como en GitHub Pages.
      return;
    }
    const navegacion=e.target.closest("[data-navegacion]");if(navegacion){e.preventDefault();establecerRuta(navegacion.dataset.navegacion);return;}
    const el=e.target.closest("[data-accion]");if(!el)return;
    const accion=el.dataset.accion;
    if(accion==="registro"){estado.route="register";dibujar();window.scrollTo(0,0);}
    if(accion==="ingreso"){estado.route="login";dibujar();window.scrollTo(0,0);}
    if(accion==="volver-portada"){estado.route="landing";dibujar();window.scrollTo(0,0);}
    if(accion==="modulo-publico"){
      const ruta=el.dataset.ruta;
      if(estado.currentUser){establecerRuta(ruta);return;}
      const nombres={discover:"Descubrir estudiantes",activities:"Actividades universitarias",chat:"Chats y conexiones",profile:"Tu perfil"};
      mostrarModal(nombres[ruta]||"ConectaU",`<div class="pila"><p class="apagado pequeno">Esta sección forma parte de la plataforma ConectaU. Para utilizar sus funciones, primero necesitas ingresar con tu cuenta institucional.</p><div class="alerta">Puedes registrarte con tu correo @upc.edu.pe o entrar con una cuenta existente.</div><div class="fila"><button class="boton" type="button" data-accion="registro">Crear cuenta</button><button class="boton secundario" type="button" data-accion="ingreso">Iniciar sesión</button></div></div>`);
    }
    if(accion==="olvido-contrasena"){estado.route="forgot";dibujar();}
    if(accion==="entrar-demostracion"){estado.currentUser="demo@upc.edu.pe";estado.route="home";guardar();dibujar();emergente("Sesión de demostración iniciada.");}
    if(accion==="reenviar-codigo"){
      const espera=Math.ceil(((estado.verifyResendAt||0)-Date.now())/1000);
      if(espera>0){emergente(`Podrás reenviar el código en ${espera} segundos.`,"error");return;}
      estado.verifyCode="123456";estado.verifyExpires=Date.now()+600000;estado.verifyResendAt=Date.now()+60000;guardar();dibujar();emergente("Código de demostración reenviado: 123456.");
    }
    if(accion==="terminos"||accion==="politica-privacidad"){mostrarModal(accion==="terminos"?"Términos y Condiciones":"Política de Privacidad",`<div class="pila"><p class="apagado pequeno">ConectaU es un prototipo académico que busca facilitar conexiones entre estudiantes universitarios a partir de intereses, disponibilidad y cercanía.</p><p class="apagado pequeno">Los datos ingresados en esta versión se almacenan únicamente en el almacenamiento local del navegador. No se envían a servidores ni se comparten con terceros.</p><p class="apagado pequeno">ConectaU no usa el GPS de tu dispositivo. El usuario puede controlar la visibilidad de algunos datos del perfil.</p><p class="apagado pequeno">Esta versión no implementa verificación institucional por correo real, autenticación de servidor ni moderación centralizada.</p></div>`);}
    if(accion==="cerrar-sesion"){estado.currentUser=null;estado.route="landing";guardar();dibujar();emergente("Sesión cerrada.");}
    if(accion==="editar-perfil"){estado.route="edit-profile";dibujar();}
    if(accion==="alternar-libre"){if(estado.availability.active){estado.availability.active=false;estado.availability.until=null;guardar();dibujar();emergente("Disponibilidad desactivada.");}else{estado.route="availability";dibujar();}}
    if(accion==="activar-libre"){estado.availability.active=true;estado.availability.zone=estado.availability.zone||"Biblioteca";estado.availability.until=Date.now()+30*60000;guardar();dibujar();emergente("Disponibilidad activada por 30 minutos.");}
    if(accion==="desactivar-libre"){estado.availability.active=false;estado.availability.until=null;guardar();dibujar();emergente("Ya no apareces como disponible.");}
    if(accion==="quitar-bloque-horario"){estado.schedule=estado.schedule.filter(x=>x.id!==el.dataset.id);guardar();dibujar();emergente("Bloque eliminado.");}
    if(accion==="quitar-bloque-futuro"){estado.availability.scheduled=estado.availability.scheduled.filter(x=>x.id!==el.dataset.id);guardar();dibujar();emergente("Bloque programado eliminado.");}
    if(accion==="limpiar-filtros"){estado.filters={interest:"",activity:"",style:""};guardar();dibujar();emergente("Filtros limpiados.");}
    if(accion==="ver-persona"){modalPersona(el.dataset.id,el.dataset.volver);}
    if(accion==="usar-invitacion"){const entrada=$("#conectarMensaje");if(entrada)entrada.value=el.dataset.texto;}
    if(accion==="aceptar-solicitud"||accion==="rechazar-solicitud"){
      const r=estado.requests.find(x=>x.id===el.dataset.id);if(!r)return;
      r.status=accion==="aceptar-solicitud"?"accepted":"rejected";
      if(accion==="aceptar-solicitud"){const idPersona=r.from; if(!estado.connections.some(c=>c.personId===idPersona))estado.connections.push({personId: idPersona,createdAt:Date.now()});agregarNotificacion("Conexión creada",`Ahora puedes conversar con ${obtenerPersona(idPersona).name}.`,"info");emergente("Solicitud aceptada. Chat habilitado.");programarRespuesta(idPersona,"hola! gracias por aceptar");}
      else emergente("Solicitud rechazada.");
      guardar();dibujar();
    }
    if(accion==="crear-actividad"){modalCrearActividad();}
    if(accion==="detalle-actividad"){detalleActividad(el.dataset.id);}
    if(accion==="unirse-actividad"){
      const a=estado.activities.find(x=>x.id===el.dataset.id);if(!a)return;
      if(a.participants.includes(estado.currentUser)){emergente("Ya estás inscrito en esta actividad.");return;}
      if(a.participants.length>=a.capacity){emergente("La actividad ya no tiene cupos.","error");return;}
      const choqueUnirse=choqueHorario(a.start,a.duration);
      if(choqueUnirse){emergente(`No puedes unirte: coincide con tu horario (${choqueUnirse.title}, ${choqueUnirse.start} a ${choqueUnirse.end}).`,"error");return;}
      const conflicto=estado.activities.some(x=>x.id!==a.id&&x.participants.includes(estado.currentUser)&&Math.abs(x.start-a.start)<(x.duration+a.duration)*30000);
      if(conflicto){emergente("Esta actividad se cruza con otra que ya confirmaste.","error");return;}
      a.participants.push(estado.currentUser);agregarNotificacion("Te uniste a una actividad",`Quedaste inscrito en "${a.title}" (${formatoFecha(a.start)}, ${formatoHora(a.start)}, ${a.point}).`,"activity");
      asegurarChatGrupo(a);
      enviarMensajeGrupo(a.id,estado.currentUser,`${nombreUsuarioActual()} se unió al grupo`,true);
      if(a.creator!==estado.currentUser&&!estado.blocked.includes(a.creator)) setTimeout(()=>{ if(estado.currentUser&&a.participants.includes(estado.currentUser)) enviarMensajeGrupo(a.id,a.creator,`hola ${primerNombre(nombreUsuarioActual())}! qué bueno que te uniste, te esperamos en ${a.point}`); },2500);
      guardar();$("#modalRaiz")?.remove();estado.chatWith=a.id;estado.route="chat";dibujar();window.scrollTo(0,0);emergente("Te uniste. Ya puedes conversar con el grupo.");
    }
    if(accion==="confirmar-asistencia"){
      const a=estado.activities.find(x=>x.id===el.dataset.id);
      if(a){a.confirmed=a.confirmed||[];if(!a.confirmed.includes(estado.currentUser))a.confirmed.push(estado.currentUser);guardar();$("#modalRaiz")?.remove();detalleActividad(a.id);emergente("Tu asistencia quedó confirmada.");}
    }
    if(accion==="cancelar-asistencia"){
      const a=estado.activities.find(x=>x.id===el.dataset.id);if(!a)return;
      if(a.start-Date.now()<10*60000){emergente("No puedes cancelar desde la aplicación a menos de 10 minutos del inicio.","error");return;}
      mostrarModal("Cancelar participación",`<form id="cancelarFormulario" data-id="${a.id}" class="pila"><p class="apagado pequeno">El cupo se liberará para otro estudiante. Puedes indicar un motivo opcional.</p><div class="campo"><label for="cancelarMotivo">Motivo opcional</label><textarea id="cancelarMotivo" name="reason" maxlength="160"></textarea></div><button class="boton peligro bloque" type="submit">Confirmar cancelación</button></form>`);
    }
    if(accion==="miembros-grupo"){const a=estado.activities.find(x=>x.id===el.dataset.id);if(a)mostrarModal("Participantes",`<p class="apagado pequeno">${escapar(a.title)} · ${a.participants.length}/${a.capacity} personas</p><div class="miembros-lista">${htmlMiembros(a)}</div>`);}
    if(accion==="elegir-adjunto"){el.closest("form")?.querySelector(".chat-archivo")?.click();return;}
    if(accion==="limpiar-adjunto"){const f=el.closest("form");limpiarAdjunto(f);f?.querySelector("input[name=message]")?.focus();return;}
    if(accion==="abrir-accesibilidad"){abrirAccesibilidad();return;}
    if(accion==="alternar-accesibilidad"){const k=el.dataset.clave;estado.a11y[k]=!estado.a11y[k];el.setAttribute("aria-pressed",String(!!estado.a11y[k]));guardar();aplicarAccesibilidad();emergente(`${{contrast:"Alto contraste",touch:"Botones grandes",motion:"Reducir movimiento"}[k]} ${estado.a11y[k]?"activado":"desactivado"}.`);return;}
    if(accion==="abrir-chat"){estado.chatWith=el.dataset.id;estado.route="chat";$("#modalRaiz")?.remove();guardar();dibujar();window.scrollTo(0,0);}
    if(accion==="simular-respuesta"){
      const idPersona=el.dataset.id;
      if(!idsConexionesActivas().includes(idPersona)){emergente("Primero acepta la solicitud de conexión.","error");return;}
      const p=obtenerPersona(idPersona),respuesta="¡Hola! Vi que compartimos intereses. ¿Qué te gustaría hacer esta semana?";
      estado.chats[idPersona]=estado.chats[idPersona]||[];estado.chats[idPersona].push({from:idPersona,text:respuesta,time:Date.now()});
      agregarNotificacion("Mensaje nuevo",`${p.name} te envió un mensaje.`,"message");estado.chatWith=idPersona;estado.route="chat";guardar();dibujar();emergente("Mensaje de demostración recibido.");
    }
    if(accion==="reportar-persona"){const idPers=el.dataset.id||"";$("#modalRaiz")?.remove();formularioReporte(idPers);}
    if(accion==="bloquear-persona"){const p=obtenerPersona(el.dataset.id);$("#modalRaiz")?.remove();mostrarModal("Bloquear usuario",`<div class="pila"><p>Si bloqueas a <strong>${escapar(p.name)}</strong>, no te podrá enviar mensajes ni solicitudes, y tú tampoco podrás escribirle.</p><p class="apagado pequeno">Puedes desbloquear cuando quieras desde el chat o desde Privacidad.</p><div class="fila"><button class="boton peligro" data-accion="confirmar-bloqueo" data-id="${p.id}">Sí, bloquear</button><button class="boton fantasma" data-accion="cerrar-modal">Cancelar</button></div></div>`);}
    if(accion==="confirmar-bloqueo"){const idPers=el.dataset.id;if(!estado.blocked.includes(idPers))estado.blocked.push(idPers);estado.requests.forEach(r=>{if(r.from===idPers&&r.status==="pending")r.status="rejected";});guardar();$("#modalRaiz")?.remove();dibujar();emergente(`Bloqueaste a ${obtenerPersona(idPers).name}. Ya no te puede escribir.`);}
    if(accion==="desbloquear-persona"){estado.blocked=estado.blocked.filter(x=>x!==el.dataset.id);guardar();dibujar();emergente("Persona desbloqueada.");}
    if(accion==="bloquear-actividad"){const a=estado.activities.find(x=>x.id===el.dataset.id);if(!a)return;$("#modalRaiz")?.remove();mostrarModal("Bloquear actividad",`<div class="pila"><p>Si bloqueas <strong>${escapar(a.title)}</strong>, ya no la verás en la lista${a.participants.includes(estado.currentUser)?" y saldrás de ella":""}.</p><p class="apagado pequeno">Puedes desbloquearla desde Privacidad.</p><div class="fila"><button class="boton peligro" data-accion="confirmar-bloqueo-actividad" data-id="${a.id}">Sí, bloquear</button><button class="boton fantasma" data-accion="cerrar-modal">Cancelar</button></div></div>`);}
    if(accion==="confirmar-bloqueo-actividad"){const a=estado.activities.find(x=>x.id===el.dataset.id);if(!a)return;if(!estado.blockedActivities.includes(a.id))estado.blockedActivities.push(a.id);if(a.creator!==estado.currentUser)a.participants=a.participants.filter(x=>x!==estado.currentUser);guardar();$("#modalRaiz")?.remove();dibujar();emergente("Actividad bloqueada. Ya no la verás.");}
    if(accion==="desbloquear-actividad"){estado.blockedActivities=estado.blockedActivities.filter(x=>x!==el.dataset.id);guardar();dibujar();emergente("Actividad desbloqueada.");}
    if(accion==="abrir-reporte"){formularioReporte();}
    if(accion==="alternar-privacidad"){
      const clave=el.dataset.clave;const p=usuario().privacy;p[clave]=p[clave]===false?true:false;guardar();dibujar();emergente("Preferencia de visibilidad actualizada.");
    }
    if(accion==="guardar-privacidad-ubicacion"){usuario().privacy.location=$("#ubicacionPrivacidad")?.value||"connections";guardar();dibujar();emergente("Privacidad de ubicación guardada.");}
    if(accion==="leer-todas"){estado.notifications.forEach(n=>n.read=true);guardar();dibujar();emergente("Notificaciones marcadas como leídas.");}
    if(accion==="cerrar-modal")$("#modalRaiz")?.remove();
    if(accion==="reportar-actividad"){const a=estado.activities.find(x=>x.id===el.dataset.id);if(!a)return;mostrarModal("Reportar actividad",`<form id="reporteActividadFormulario" data-id="${a.id}" class="pila"><p class="apagado pequeno">Reporta una actividad que consideres insegura o engañosa.</p><div class="campo"><label for="actividadReporteMotivo">Motivo</label><select id="actividadReporteMotivo" name="reason" required><option value="">Selecciona</option><option>Lugar inseguro</option><option>Conducta inapropiada</option><option>Actividad engañosa</option></select></div><div class="campo"><label for="actividadReporteDescripcion">Descripción opcional</label><textarea id="actividadReporteDescripcion" name="description"></textarea></div><button class="boton peligro bloque" type="submit">Enviar reporte</button></form>`);}
  });

  document.addEventListener("submit",e=>{
    if(e.target.id==="cancelarFormulario"){
      e.preventDefault();const a=estado.activities.find(x=>x.id===e.target.dataset.id);if(a){enviarMensajeGrupo(a.id,estado.currentUser,`${nombreUsuarioActual()} salió del grupo`,true);a.participants=a.participants.filter(x=>x!==estado.currentUser);if(estado.chatWith===a.id)estado.chatWith=null;guardar();$("#modalRaiz")?.remove();dibujar();emergente("Cancelaste tu participación y el cupo fue liberado.");}
    }
    if(e.target.id==="reporteActividadFormulario"){
      e.preventDefault();const fd=new FormData(e.target),a=estado.activities.find(x=>x.id===e.target.dataset.id);estado.reports.unshift({id:id("report"),personId:a?.creator,personName:a?.title,reason:String(fd.get("reason")),description:String(fd.get("description")),createdAt:Date.now(),type:"activity"});agregarNotificacion("Reporte enviado",`Vamos a analizar la actividad "${a?.title||""}".`,"info");guardar();$("#modalRaiz")?.remove();dibujar();reporteHecho(a?.title||"la actividad",true);
    }
  });

  setInterval(()=>{
    if(!estado.currentUser&&estado.route==="verify"){
      const boton=$("#reenviarCodigoBoton");
      if(boton){
        const espera=Math.max(0,Math.ceil(((estado.verifyResendAt||0)-Date.now())/1000));
        boton.disabled=espera>0;
        boton.textContent=espera>0?`Reenviar código (${espera} s)`:"Reenviar código";
      }
    }
    if(estado.currentUser&&estado.availability.active&&estado.availability.until&&Date.now()>=estado.availability.until){
      estado.availability.active=false;estado.availability.until=null;guardar();
      if(estado.route==="availability"||estado.route==="home")dibujar();
      emergente("Tu disponibilidad terminó automáticamente.");
    }
  },15000);

  

  // ======================= Pestaña «Juegos» (para jugar mientras empieza la actividad) =======================
  estado.games = estado.games || { memBest: null };
  const PARES_JUEGO = [["📚","Libros"],["☕","Café"],["⚽","Balón"],["🎧","Música"],["🎮","Videojuegos"],["🍽️","Almuerzo"],["💻","Laptop"],["🎨","Arte"]];
  const jgo = { tab: "memory", mem: null, ttt: null, lock: false, score: { yo: 0, pc: 0, emp: 0 } };
  const mezclar = arreglo => { const a = [...arreglo]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const nuevaMemoria = () => ({ cards: mezclar([...PARES_JUEGO, ...PARES_JUEGO].map(([emoji, nombre]) => ({ emo: emoji, name: nombre, done: false }))), up: [], moves: 0, found: 0, msg: "Toca dos cartas para encontrar su pareja." });
  const nuevoTresEnRaya = () => ({ b: Array(9).fill(""), over: false, msg: "Tu turno: juegas con X." });
  const LINEAS = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
  const ganadorTresEnRaya = b => { for (const [x, y, z] of LINEAS) if (b[x] && b[x] === b[y] && b[x] === b[z]) return b[x]; return b.every(Boolean) ? "E" : ""; };
  function movimientoComputadoraTresEnRaya(b) {
    const libre = b.map((v, i) => v ? -1 : i).filter(i => i >= 0);
    const probarLinea = quien => { for (const l of LINEAS) { const valores = l.map(i => b[i]); if (valores.filter(v => v === quien).length === 2 && valores.includes("")) return l[valores.indexOf("")]; } return -1; };
    let m = probarLinea("O"); if (m < 0) m = probarLinea("X");
    if (m < 0 && !b[4]) m = 4;
    if (m < 0) { const c = [0,2,6,8].filter(i => !b[i]); if (c.length) m = elegir(c); }
    return m < 0 ? elegir(libre) : m;
  }
  function htmlTarjetaEspera() {
    const a = misGrupos().find(x => x.start + x.duration * 60000 > Date.now());
    if (!a) return `<section class="tarjeta tarjeta-relleno espera-tarjeta"><h2>Mientras esperas</h2><p class="apagado pequeno">Todavía no estás inscrito en ninguna actividad. Únete a una y juega aquí mientras empieza.</p><button class="boton secundario pequeno-boton" data-navegacion="activities">Ver actividades</button></section>`;
    return `<section class="tarjeta tarjeta-relleno espera-tarjeta"><div class="tarjeta-encabezado"><div><h2>Tu próxima actividad</h2><p>Juega un rato mientras llega la hora.</p></div><span class="insignia verde" data-espera="${escapar(a.id)}">${textoEmpiezaEn(a)}</span></div><strong>${escapar(a.title)}</strong><div class="apagado pequeno">${icono("ubicacion")} ${escapar(a.point)} · ${formatoFecha(a.start)} · ${formatoHora(a.start)}</div><div style="margin-top:10px"><button class="boton secundario pequeno-boton" data-accion="abrir-chat" data-id="${escapar(a.id)}">Abrir chat del grupo</button></div></section>`;
  }
  function htmlMemoria() {
    const m = jgo.mem, mejor = estado.games.memBest;
    return `<div class="juego-barra"><span>Intentos: <strong>${m.moves}</strong></span><span>Parejas: <strong>${m.found}/${PARES_JUEGO.length}</strong></span><span>Mejor: <strong>${mejor ? mejor + " intentos" : "—"}</strong></span><button type="button" class="boton secundario pequeno-boton" data-juego="reiniciar-memoria">Reiniciar</button></div>
      <p class="juego-estado" role="status" aria-live="polite">${escapar(m.msg)}</p>
      <div class="memoria-cuadricula" role="group" aria-label="Cartas del juego de memoria">${m.cards.map((c, i) => { const arriba = m.up.includes(i) || c.done; return `<button type="button" class="memoria-tarjeta ${arriba ? "arriba" : ""} ${c.done ? "hecho" : ""}" data-juego="voltear-carta" data-i="${i}" ${c.done ? 'aria-disabled="true"' : ""} aria-label="${arriba ? `Carta ${i + 1}: ${escapar(c.name)}${c.done ? ", pareja encontrada" : ""}` : `Carta ${i + 1}, boca abajo`}">${arriba ? `<span aria-hidden="true">${c.emo}</span><small>${escapar(c.name)}</small>` : `<span aria-hidden="true">?</span>`}</button>`; }).join("")}</div>`;
  }
  function htmlTresEnRaya() {
    const t = jgo.ttt, sc = jgo.score;
    return `<div class="juego-barra"><span>Tú (X): <strong>${sc.yo}</strong></span><span>Computadora (O): <strong>${sc.pc}</strong></span><span>Empates: <strong>${sc.emp}</strong></span><button type="button" class="boton secundario pequeno-boton" data-juego="reiniciar-tresenraya">Nueva partida</button></div>
      <p class="juego-estado" role="status" aria-live="polite">${escapar(t.msg)}</p>
      <div class="tresenraya-cuadricula" role="group" aria-label="Tablero de tres en raya">${t.b.map((v, i) => `<button type="button" class="tresenraya-celda" data-juego="jugar-tresenraya" data-i="${i}" ${v || t.over ? 'aria-disabled="true"' : ""} aria-label="Fila ${Math.floor(i / 3) + 1}, columna ${i % 3 + 1}: ${v || "vacía"}">${v}</button>`).join("")}</div>`;
  }
  function dibujarJuego(selectorEnfoque) {
    const area = $("#juegoArea"); if (!area) return;
    if (!jgo.mem) jgo.mem = nuevaMemoria();
    if (!jgo.ttt) jgo.ttt = nuevoTresEnRaya();
    area.innerHTML = jgo.tab === "memory" ? htmlMemoria() : htmlTresEnRaya();
    $$("[data-pestana-juego]").forEach(b => { b.setAttribute("aria-pressed", String(b.dataset.pestanaJuego === jgo.tab)); b.classList.toggle("activo", b.dataset.pestanaJuego === jgo.tab); });
    if (selectorEnfoque) area.querySelector(selectorEnfoque)?.focus();
  }
  function dibujarJuegos() {
    return `<div class="pagina-titulo"><div><p class="sobretitulo">Para pasar el rato</p><h1>Juegos</h1><p>Juega mientras esperas que empiece tu actividad. Todos los juegos se pueden usar con teclado y no tienen límite de tiempo.</p></div></div>
      ${htmlTarjetaEspera()}
      <section class="tarjeta tarjeta-relleno" style="margin-top:16px">
        <div class="juego-pestanas" role="group" aria-label="Elige un juego"><button type="button" class="boton secundario pequeno-boton" data-pestana-juego="memory" aria-pressed="${jgo.tab === "memory"}">Memoria de parejas</button><button type="button" class="boton secundario pequeno-boton" data-pestana-juego="ttt" aria-pressed="${jgo.tab === "ttt"}">Tres en raya</button></div>
        <div id="juegoArea">${(jgo.mem = jgo.mem || nuevaMemoria(), jgo.ttt = jgo.ttt || nuevoTresEnRaya(), jgo.tab === "memory" ? htmlMemoria() : htmlTresEnRaya())}</div>
      </section>`;
  }
  document.addEventListener("click", e => {
    const pestana = e.target.closest("[data-pestana-juego]");
    if (pestana) { jgo.tab = pestana.dataset.pestanaJuego; dibujarJuego(); pestana.focus(); return; }
    const g = e.target.closest("[data-juego]"); if (!g) return;
    const act = g.dataset.juego, i = Number(g.dataset.i);
    if (act === "reiniciar-memoria") { jgo.mem = nuevaMemoria(); jgo.lock = false; dibujarJuego('[data-juego="voltear-carta"]'); return; }
    if (act === "reiniciar-tresenraya") { jgo.ttt = nuevoTresEnRaya(); jgo.lock = false; dibujarJuego('[data-juego="jugar-tresenraya"]'); return; }
    if (act === "voltear-carta") {
      const m = jgo.mem, c = m.cards[i];
      if (jgo.lock || c.done || m.up.includes(i)) return;
      m.up.push(i);
      if (m.up.length === 1) { m.msg = `Carta ${i + 1}: ${c.name}. Busca su pareja.`; dibujarJuego(`[data-i="${i}"]`); return; }
      m.moves++; const [a, b] = m.up;
      if (m.cards[a].name === m.cards[b].name) {
        m.cards[a].done = m.cards[b].done = true; m.up = []; m.found++;
        if (m.found === PARES_JUEGO.length) {
          const mejora = !estado.games.memBest || m.moves < estado.games.memBest;
          if (mejora) { estado.games.memBest = m.moves; guardar(); }
          m.msg = `¡Completaste el juego en ${m.moves} intentos!${mejora ? " Es tu mejor marca." : ""}`;
        } else m.msg = `¡Pareja encontrada: ${c.name}!`;
        dibujarJuego(`[data-i="${i}"]`);
      } else {
        m.msg = `No coinciden: ${m.cards[a].name} y ${m.cards[b].name}. Se volverán a tapar.`; jgo.lock = true; dibujarJuego(`[data-i="${i}"]`);
        setTimeout(() => { m.up = []; jgo.lock = false; if ($("#juegoArea") && jgo.tab === "memory" && jgo.mem === m) dibujarJuego(`[data-i="${i}"]`); }, 1600);
      }
      return;
    }
    if (act === "jugar-tresenraya") {
      const t = jgo.ttt;
      if (jgo.lock || t.over || t.b[i]) return;
      t.b[i] = "X"; let w = ganadorTresEnRaya(t.b);
      const terminar = quien => {
        t.over = true;
        if (quien === "X") { jgo.score.yo++; t.msg = "¡Ganaste!"; } else if (quien === "O") { jgo.score.pc++; t.msg = "Ganó la computadora. ¡Revancha!"; } else { jgo.score.emp++; t.msg = "Empate."; }
      };
      if (w) { terminar(w); dibujarJuego(`[data-i="${i}"]`); return; }
      t.msg = "Turno de la computadora…"; jgo.lock = true; dibujarJuego(`[data-i="${i}"]`);
      setTimeout(() => {
        jgo.lock = false; if (jgo.ttt !== t) return;
        const mv = movimientoComputadoraTresEnRaya(t.b); t.b[mv] = "O"; w = ganadorTresEnRaya(t.b);
        if (w) terminar(w); else t.msg = `La computadora jugó en fila ${Math.floor(mv / 3) + 1}, columna ${mv % 3 + 1}. Tu turno.`;
        if ($("#juegoArea") && jgo.tab === "ttt") dibujarJuego(`[data-i="${i}"]`);
      }, 700);
    }
  });
  setInterval(() => $$("[data-espera]").forEach(n => { const a = estado.activities.find(x => x.id === n.dataset.espera); if (a) n.textContent = textoEmpiezaEn(a); }), 20000);

  // ======================= Asistente conversacional (orienta al usuario) =======================
  const asistente = { open: false, started: false, msgs: [] };
  const etiquetaRuta = { home: "Inicio", discover: "Descubrir", activities: "Actividades", chat: "Chats", games: "Juegos", profile: "Perfil", schedule: "Mi horario", privacy: "Privacidad", settings: "Ajustes", notifications: "Notificaciones", connections: "Conexiones" };
  const navegacion = (ruta, etiqueta) => ({ label: etiqueta, nav: ruta });
  const TEMAS_ASISTENTE = [
    { re: /(^|\W)(hola|buenas|hey|ayuda|ayudame|ayúdame|qué puedes|que puedes)(\W|$)/, f: () => ({ text: "¡Hola! Soy el asistente de ConectaU. Puedo explicarte cómo registrarte, conectar con estudiantes, unirte a actividades, usar el chat, cambiar la configuración o jugar mientras esperas. ¿Qué necesitas?" }) },
    { re: /(qué es|que es|para qué sirve|para que sirve|conectau)/, f: () => ({ text: "ConectaU conecta estudiantes de la universidad según sus intereses y su tiempo libre. Puedes descubrir compañeros, unirte a actividades en puntos públicos del campus y chatear con quienes aceptan tu solicitud." }) },
    { re: /(regist|crear cuenta|cuenta nueva|inscribir|sign ?up)/, f: () => ({ text: "Para registrarte usa tu correo institucional @upc.edu.pe, una contraseña de 8 caracteres con al menos una letra y un número, y escribe el código de verificación (en esta demostración es 123456).", actions: estado.currentUser ? [] : [{ label: "Crear mi cuenta", act: "register" }] }) },
    { re: /(iniciar|sesión|sesion|login|entrar|contraseña|contrasena|olvid)/, f: () => ({ text: "Entra con tu correo institucional y tu contraseña. Para probar la demo usa demo@upc.edu.pe y ConectaU123. Si olvidaste la contraseña, en la pantalla de acceso hay una opción para restablecerla; te pedirá un código de seguridad (en esta demostración es 123456).", actions: estado.currentUser ? [] : [{ label: "Iniciar sesión", act: "login" }] }) },
    { re: /(perfil|interes|interés|foto de perfil|carrera|ciclo)/, f: () => ({ text: "En Perfil puedes editar tu carrera, ciclo, intereses, estilo de interacción y foto (opcional). Mientras más completo, mejores serán tus coincidencias.", actions: [navegacion("profile", "Ir a mi perfil")] }) },
    { re: /(descubr|compatib|conectar|conexi|solicitud|amigo|conocer)/, f: () => ({ text: "En Descubrir verás estudiantes compatibles. Abre su perfil y envía una solicitud con un mensaje corto. Cuando la acepten, podrán chatear. Si no responden o la rechazan, puedes conectar con otras personas.", actions: [navegacion("discover", "Ir a Descubrir"), navegacion("connections", "Ver mis conexiones")] }) },
    { re: /(crear.*actividad|nueva actividad|organizar|unirme|unirse|actividad|cupo)/, f: () => ({ text: "En Actividades puedes unirte a planes del campus o crear el tuyo con «+ Nueva actividad»: elige tipo, hora (dentro de las próximas 3 horas), duración, cupos y punto de encuentro. Al unirte se abre el chat del grupo.", actions: [navegacion("activities", "Ir a Actividades")] }) },
    { re: /(lugar|punto de encuentro|dónde|donde|biblioteca|comedor|patio|puerta)/, f: () => ({ text: "Los puntos de encuentro son públicos: Biblioteca, Comedor, Patio central y Puerta principal de la universidad." }) },
    { re: /(chat|mensaj|foto|video|vídeo|escribir|adjunt)/, f: () => ({ text: "Puedes chatear con tus conexiones y con el grupo de cada actividad. Con el botón «Foto o video» envías archivos y puedes añadir una descripción escrita para quien no pueda verlos o escucharlos.", actions: [navegacion("chat", "Ir a Chats")] }) },
    { re: /(horario|disponib|libre|clase)/, f: () => ({ text: "En Mi horario registras tus clases o trabajo y ConectaU calcula cuándo estás libre. No podrás crear actividades en horas en que tengas clase.", actions: [navegacion("schedule", "Ir a Mi horario")] }) },
    { re: /(privacidad|bloque|report|seguridad|acoso|incomod)/, f: () => ({ text: "Si alguien te incomoda puedes reportarlo o bloquearlo desde su perfil o desde el chat. En Privacidad decides qué datos mostrar. Tu seguridad es lo primero: reúnete siempre en puntos públicos.", actions: [navegacion("privacy", "Ir a Privacidad")] }) },
    { re: /(accesib|configur|texto grande|letra|contraste|botones grandes|movimiento|ver mejor|no veo|sol)/, f: () => ({ text: "Puedes adaptar la app a tu situación: texto grande o muy grande, alto contraste (útil a pleno sol), botones grandes (útil caminando o con una mano) y reducir movimiento.", actions: [{ label: "Abrir configuración", act: "a11y" }] }) },
    { re: /(jug|juego|esperar|espera|aburr|memoria|tres en raya)/, f: () => ({ text: "En la pestaña Juegos hay memoria de parejas y tres en raya para pasar el rato mientras empieza tu actividad. No tienen límite de tiempo.", actions: [navegacion("games", "Ir a Juegos")] }) },
    { re: /(notific|aviso)/, f: () => ({ text: "Las solicitudes, mensajes y avisos de actividades llegan a Notificaciones (la campana del menú).", actions: [navegacion("notifications", "Ver notificaciones")] }) },
    { re: /(gracias|genial|perfecto|ok)/, f: () => ({ text: "¡De nada! Si necesitas algo más, aquí estoy." }) }
  ];
  const fichasAsistente = () => estado.currentUser
    ? ["¿Cómo creo una actividad?", "¿Cómo conecto con alguien?", "Quiero jugar mientras espero", "Cambiar tamaño del texto"]
    : ["¿Qué es ConectaU?", "¿Cómo me registro?", "Configuración", "¿Es seguro?"];
  function respuestaAsistente(q) {
    const t = q.toLowerCase();
    if (/(es seguro|seguro)/.test(t) && !/(seguridad)/.test(t)) return { text: "ConectaU usa perfiles verificados con correo institucional, puntos de encuentro públicos, reportes y bloqueos. Tú decides qué información mostrar." , actions: estado.currentUser ? [navegacion("privacy", "Ir a Privacidad")] : [] };
    const acierto = TEMAS_ASISTENTE.find(x => x.re.test(t));
    if (acierto) return acierto.f();
    return { text: "No estoy seguro de entender esa pregunta. Prueba con una de las ayudas rápidas o pregunta, por ejemplo, por actividades, chats, privacidad, accesibilidad o juegos." };
  }
  function htmlMensajeAsistente(m) {
    const acciones = (m.actions || []).map(a => `<button type="button" class="boton secundario pequeno-boton" ${a.nav ? `data-navegar-asistente="${a.nav}"` : `data-hacer-asistente="${a.act}"`}>${escapar(a.label)}</button>`).join("");
    return `<div class="asistente-msj ${m.me ? "propio" : ""}"><span class="lectores-solo">${m.me ? "Tú" : "Asistente"}: </span>${escapar(m.text)}${acciones ? `<div class="asistente-acciones">${acciones}</div>` : ""}</div>`;
  }
  function enviarAsistente(m) {
    asistente.msgs.push(m);
    const registro = $("#asistenteRegistro"); if (!registro) return;
    registro.insertAdjacentHTML("beforeend", htmlMensajeAsistente(m)); registro.scrollTop = registro.scrollHeight;
  }
  function dibujarFichasAsistente() { const c = $("#fichasAsistente"); if (c) c.innerHTML = fichasAsistente().map(x => `<button type="button" class="ficha" data-preguntar-asistente="${escapar(x)}">${escapar(x)}</button>`).join(""); }
  function saludoAsistente() {
    const nombre = estado.currentUser ? `, ${primerNombre(nombreUsuarioActual())}` : "";
    const donde = estado.currentUser && etiquetaRuta[estado.route] ? ` Estás en «${etiquetaRuta[estado.route]}».` : "";
    return { text: `¡Hola${nombre}! Soy el asistente de ConectaU (respondo con mensajes automáticos).${donde} ¿En qué te ayudo?` };
  }
  function abrirCerrarAsistente(abierto) {
    asistente.open = abierto;
    const panel = $("#asistentePanel"), flotante = $("#asistenteFlotante"); if (!panel) return;
    panel.hidden = !abierto; flotante.setAttribute("aria-expanded", String(abierto));
    if (abierto) {
      if (!asistente.started) { asistente.started = true; $("#asistenteRegistro").innerHTML = ""; enviarAsistente(saludoAsistente()); }
      dibujarFichasAsistente(); $("#asistenteEntrada")?.focus();
    } else flotante.focus();
  }
  function preguntarAsistente(q) {
    q = String(q || "").trim(); if (!q) return;
    enviarAsistente({ me: true, text: q });
    setTimeout(() => enviarAsistente(respuestaAsistente(q)), 450);
  }
  function montarComplementos() {
    if ($("#flotanteHerramientas")) return;
    document.body.insertAdjacentHTML("beforeend", `<div id="flotanteHerramientas">
      <button type="button" id="accesibilidadFlotante" class="flotante-flotante flotante-izquierda" data-accion="abrir-accesibilidad" aria-label="Abrir configuración">Configuración</button>
      <button type="button" id="asistenteFlotante" class="flotante-flotante flotante-derecha" aria-expanded="false" aria-controls="asistentePanel">Asistente</button>
      <section id="asistentePanel" class="asistente-panel" role="dialog" aria-label="Asistente de ConectaU" hidden>
        <header><div><strong>Asistente ConectaU</strong><small>Asistente automático · responde dudas frecuentes</small></div><button type="button" class="icono-boton" id="asistenteCerrar" aria-label="Cerrar asistente">×</button></header>
        <div id="asistenteRegistro" class="asistente-registro" role="log" aria-live="polite" aria-label="Conversación con el asistente"></div>
        <div id="fichasAsistente" class="fichas asistente-fichas" aria-label="Ayudas rápidas"></div>
        <form id="asistenteFormulario" class="asistente-formulario"><label class="lectores-solo" for="asistenteEntrada">Escribe tu pregunta</label><input id="asistenteEntrada" maxlength="200" autocomplete="off" placeholder="Escribe tu pregunta…"><button class="boton" type="submit">Enviar</button></form>
      </section></div>`);
  }
  montarComplementos();
  document.addEventListener("click", e => {
    if (e.target.closest("#asistenteFlotante")) { abrirCerrarAsistente(!asistente.open); return; }
    if (e.target.closest("#asistenteCerrar")) { abrirCerrarAsistente(false); return; }
    const preguntar = e.target.closest("[data-preguntar-asistente]"); if (preguntar) { preguntarAsistente(preguntar.dataset.preguntarAsistente); return; }
    const ir = e.target.closest("[data-navegar-asistente]");
    if (ir) {
      if (!estado.currentUser) { enviarAsistente({ text: "Para entrar a esa sección primero inicia sesión.", actions: [{ label: "Iniciar sesión", act: "login" }] }); return; }
      abrirCerrarAsistente(false); establecerRuta(ir.dataset.navegarAsistente); return;
    }
    const hacerlo = e.target.closest("[data-hacer-asistente]");
    if (hacerlo) {
      const d = hacerlo.dataset.hacerAsistente;
      if (d === "a11y") abrirAccesibilidad();
      else { abrirCerrarAsistente(false); estado.route = d; guardar(); dibujar(); window.scrollTo(0, 0); }
    }
  });
  document.addEventListener("submit", e => {
    if (e.target.id !== "asistenteFormulario") return;
    e.preventDefault(); const i = $("#asistenteEntrada"); preguntarAsistente(i.value); i.value = ""; i.focus();
  });
  document.addEventListener("keydown", e => { if (e.key === "Escape" && asistente.open && !$("#modalRaiz")) abrirCerrarAsistente(false); });

  estado.activities.forEach(asegurarChatGrupo);
  estado.currentUser = null;
  estado.route = "landing";
  guardar();
  dibujar();
})();