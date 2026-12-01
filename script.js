/* ============================================================
   Nuestro Diciembre Juntitos 💗
   JavaScript vanilla · CONFIG editable al inicio del archivo
   ============================================================ */

(function () {
  'use strict';

  /* ------------------------------------------------------------
     1. CONFIGURACIÓN EDITABLE
     ------------------------------------------------------------ */

  const SUNDAY_PLAN = {
    title: 'Nuestro día juntitos',
    emoji: '💗🎮✨',
    message: 'Hoy elegís vos el plan 💗',
    options: [
      {
        id: 'black-clover',
        icon: '⚔️',
        kicker: 'Función 1',
        title: 'Ver Black Clover',
        time: '10:00 AM'
      },
      {
        id: 'roblox',
        icon: '🎮',
        kicker: 'Función 2',
        title: 'Jugar Roblox',
        time: 'La hora que elijamos'
      }
    ],
    hint: 'Tocá tu opción favorita 💗'
  };

  const CONFIG = {
    year: 2026,
    month: 12,
    christmasDay: 25,
    // Horario usado para decidir qué día se puede abrir
    timeZone: 'America/Managua',
    sundayDays: [6, 13, 20, 27],

    sundayContent: {
      title: 'Nuestro día juntitos',
      message: 'Hoy toca disfrutar de nuestro tiempito juntos',
      illustrationPath: 'assets/images/domingo-juntos.png',
      illustrationArt: '👩‍❤️‍👨 🎮 ✨ 📺 💚',
      illustrationCaption: 'Dos pantallas, un mismo corazón y muchas risas compartidas aunque estemos lejitos.',
      roblox: {
        icon: '🎮',
        title: 'Nuestra sesión de Roblox',
        text: 'Elegimos un juego, nos encontramos dentro y convertimos la distancia en una aventura compartida. ¡Guardadito para nuestro domingo!'
      },
      anime: {
        icon: '⚔️',
        title: 'Seguimos viendo Black Clover',
        text: 'Continuamos el episodio donde lo dejamos, con mensajes, risas y comentarios a la vez. Nuestro plan favorito de domingo 💗'
      }
    },

    storageKey: 'nuestroDiciembreJuntitos.progress.v1',

    // Todos los domingos: ella elige el plan (se genera abajo para cada domingo)
    sundayPlans: {},

    // Imagen de fondo de todas las cartas y de las cartas abiertas
    cardBackground: 'assets/images/img01.jpg',

    surprises: {
      1: {
        title: 'El comienzo de algo bonito 💗',
        emoji: '💌',
        message: 'Mi amorcito:\n\n¡Bienvenida a nuestro pequeño calendario de adviento! 🥰💗\n\nQuise preparar algo especial para ti durante estos días, con pequeñas sorpresas, palabras y detallitos que espero puedan sacarte una sonrisita.\n\nCada día encontrarás algo diferente, pero todos tienen algo en común: están hechos pensando en ti y con muchísimo cariño.\n\nEspero que disfrutes cada ventanita tanto como yo disfruté preparándolas. No necesitas esperar algo grande, porque mi intención es recordarte, incluso en los pequeños detalles, lo mucho que te quiero.\n\nAsí que hoy comienza nuestra pequeña cuenta regresiva. Te mando muchos abachitos y un besito enorme.\n\nCon mucho amor, tu noviecito. 💗'
      },
      2: {
        title: 'Cinco cositas que me encantan de vos',
        emoji: '✨',
        message: 'Estas son cinco de ellas:',
        highlights: [
          {
            icon: '🌸',
            title: 'Tu forma de ser',
            text: 'Me encanta tu personalidad, esa combinación tan bonita entre lo tierna, divertida e inteligente que eres.'
          },
          {
            icon: '💗',
            title: 'Tu corazón',
            text: 'Admiro lo mucho que te preocupas por los demás y la dedicación que pones en cuidar a las personas que te rodean.'
          },
          {
            icon: '🧠',
            title: 'Tu inteligencia',
            text: 'Me encanta escucharte hablar de las cosas que te gustan, aprender de ti y descubrir lo mucho que sabes.'
          },
          {
            icon: '🎨',
            title: 'Tu creatividad',
            text: 'Me gusta esa parte de ti que disfruta dibujar, crear cositas y expresar lo que llevas dentro.'
          },
          {
            icon: '😊',
            title: 'Tu manera de hacerme feliz',
            text: 'Me encanta cómo, consigues sacarme una sonrisa y hacer que mis días sean más bonitos.'
          }
        ]
      },
      3: {
        title: 'Una canción dedicada',
        emoji: '🎶',
        gif: { src: 'assets/images/dia3.gif', alt: 'Detallito animado para acompañar la canción' },
        media: { type: 'audio', src: 'assets/audios/audio01.mp3', label: 'Nuestra canción dedicada' }
      },
      4: {
        title: 'Audio mandándote besitos',
        emoji: '😘',
        message: 'Si pudiera, te mandaría un besito a traves de esta pantalla :3',
        media: { type: 'audio', src: 'assets/audios/audio02.mp3', label: 'Besitos en audio' }
      },
      5: {
        title: 'Cupón de abrazos virtuales',
        emoji: '🤗',
        message: 'Canjeable por todos los abrazos virtuales que quieras, cuando los necesites 💗',
        coupon: {
          kicker: 'Vale por',
          heading: 'Abrazos virtuales',
          items: [
            'Abrazo largo',
            'Abrazo de los que no se sueltan',
            'Abrazo para calmar el día'
          ],
          note: 'Válido las 24 horas',
          stub: 'Válido'
        }
      },
      6: { sunday: true },
      7: {
        title: 'Mensaje para motivarte',
        emoji: '🌷',
        message: 'Mi amorcito, quiero recordarte que eres capaz de lograr todo lo que te propongas. Sé cuánto te esfuerzas y lo mucho que das de ti cada día, así que no dudes de lo valiosa y talentosa que eres. Si hoy se pone difícil, ve pasito a pasito, no tienes que poder con todo de golpe. Yo creo muchísimo en ti y siempre voy a estar aquí para apoyarte. ¡Tú puedes, mi niña preciosa! Te amooo 🥰💗'
      },
      8: {
        title: 'Mi motivo de despertarme feliz día a día 💗',
        emoji: '📷',
        message: 'Cada vez que te miro se me queda claro lo hermosa que eres, por dentro y por fuera. Te amo muchísimo y me encanta tener esta foto para recordarlo. 💗',
        media: { type: 'image', src: 'assets/images/img02.jpg', label: 'Una foto de vos', alt: 'Foto de ella' }
      },
      9: {
        title: 'Jugando juntitos 🎮',
        emoji: '🎮',
        message: 'Mi parte favorita: jugar con vos 💗',
        media: { type: 'image', src: 'assets/images/img03.jpg', label: 'Nosotros jugando', alt: 'Foto de nosotros jugando' }
      },
      10: {
        title: 'Mini poesía',
        emoji: '🌙',
        message: 'Si el mundo se vuelve invierno,\n yo me vuelvo tu abrigo;\n si la noche se hace larga,\n me pongo cerquita de vos.\n\nY en cualquier mapa, mi norte\n siempre terminas siendo vos. 💗'
      },
      11: {
        title: 'Una cartita para vos 💌',
        emoji: '💌',
        message: 'Mi amor:\n\nHoy solo quería escribirte algo desde el corazón: gracias por existir, por hacerme reír y por ser mi lugar seguro incluso en la distancia. En cada momento del día pienso en vos y en cómo sería estar a tu lado.\n\nTe quiero muchísimo. 💗'
      },
      12: {
        title: 'Una notita para vos 💌',
        emoji: '💌',
        message: 'Te dejo esta notita 💗',
        media: { type: 'image', src: 'assets/images/img04.avif', label: 'Una notita', alt: 'Notita para vos' }
      },
      13: { sunday: true },
      14: {
        title: 'Diez motivos por los que estoy orgulloso de vos',
        emoji: '🏅',
        highlights: [
          {
            icon: '💪',
            title: 'Tu dedicación',
            text: 'Estoy orgulloso de tu dedicación, porque siempre das lo mejor de ti en todo lo que haces.'
          },
          {
            icon: '💗',
            title: 'Tu corazón',
            text: 'Estoy orgulloso de tu corazón tan bonito, porque siempre buscas la manera de ayudar y cuidar a los demás.'
          },
          {
            icon: '🧠',
            title: 'Tu inteligencia',
            text: 'Estoy orgulloso de lo inteligente que eres y de todas las ganas que tienes de aprender.'
          },
          {
            icon: '🌱',
            title: 'Tu esfuerzo',
            text: 'Estoy orgulloso de tu esfuerzo, incluso en esos días en los que estás cansadita y aun así sigues adelante.'
          },
          {
            icon: '🩺',
            title: 'Tu vocación',
            text: 'Estoy orgulloso de tu vocación, porque pones mucho cariño y responsabilidad en lo que haces por tus pacientes.'
          },
          {
            icon: '✨',
            title: 'Tu creatividad',
            text: 'Estoy orgulloso de tu creatividad y de esa manera tan tuya de expresar lo que llevas dentro.'
          },
          {
            icon: '🎯',
            title: 'Tus metas',
            text: 'Estoy orgulloso de que tengas tus propias metas y de que trabajes poquito a poquito para alcanzarlas.'
          },
          {
            icon: '🛡️',
            title: 'Tu fortaleza',
            text: 'Estoy orgulloso de tu fortaleza, porque aunque a veces las cosas se pongan difíciles, encuentras la manera de continuar.'
          },
          {
            icon: '🌸',
            title: 'Tu camino',
            text: 'Estoy orgulloso de la persona en la que te estás convirtiendo y de todo lo que has conseguido hasta ahora.'
          },
          {
            icon: '💚',
            title: 'Simplemente vos',
            text: 'Estoy orgulloso de ti simplemente por ser tú, por tu forma de ser, por tu ternura y por ese corazón que tanto amo.'
          }
        ]
      },
      15: {
        title: 'Un dibujo hecho para ti 🎨',
        emoji: '🎨',
        message: 'Lo hice pensando en vos 💗',
        media: { type: 'image', src: 'assets/images/img05.jpg', label: 'Dibujo para vos', alt: 'Dibujo hecho para ti' }
      },
      16: {
        title: 'Lo mucho que te amo',
        emoji: '💌',
        message: 'Mi amorcito, quiero que sepas lo feliz que me hace tenerte en mi vida. Desde que llegaste, has llenado mis días de momentos bonitos, sonrisas y mucho amor. Me encanta conocerte cada día un poquito más, descubrir tus ocurrencias y compartir contigo hasta las cositas más sencillas. Eres una personita muy especial para mí y me siento muy afortunado de poder llamarte mi amor. Te amooo muchísimo. 🥰💗'
      },
      17: {
        title: 'Estoy orgulloso de ti',
        emoji: '💌',
        message: 'Mi vida, estoy muy orgulloso de la maravillosa persona que eres. Admiro tu dedicación, tu inteligencia y el cariño que pones en todo lo que haces. Me encanta ver cómo te esfuerzas por alcanzar tus metas y cómo entregas tanto amor a las personas que cuidas. Cada logro tuyo me llena de alegría y me hace admirarte todavía más. Siempre voy a estar feliz de verte crecer y cumplir tus sueños. ¡Te admiro muchísimo, mi doctora preciosa! 🥺💗'
      },
      18: {
        title: 'Lo que más me gusta de ti',
        emoji: '💌',
        message: 'Hay muchísimas cosas que me encantan de ti, amorcito. Me gusta tu ternura, tu manera de expresarte, tu inteligencia y esa personalidad tan bonita que tienes. Me encanta escucharte hablar de tus gustos, tus animes, tus mangas y todas esas cositas que despiertan tu emoción. Me gusta aprender de ti y descubrir cada detalle que te hace única. Eres una personita maravillosa y cada día encuentro una nueva razón para enamorarme más de ti. 🙈💕'
      },
      19: {
        title: 'Para motivarte',
        emoji: '💌',
        message: 'Mi chiquita preciosa, quiero que sigas persiguiendo cada uno de tus sueños con esas ganas tan bonitas que te caracterizan. Tienes muchísimo talento, inteligencia y un corazón enorme. Me emociona imaginar todas las cosas lindas que vas a conseguir y poder acompañarte mientras vas alcanzando cada una de tus metas. Confío muchísimo en ti y sé que tienes todo lo necesario para construir ese futuro tan bonito que deseas. ¡Siempre estaré alentándote, mi amor! 🥰'
      },
      20: { sunday: true },
      21: {
        title: 'Nuestro aniversario',
        emoji: '💗',
        message: 'Mi amorcito precioso, ¡feliz aniversario! 🥺💗\n\nHoy quiero celebrar lo bonito que es tenerte en mi vida y todo lo que hemos construido juntos. Me hace muy feliz recordar nuestros momentos, nuestras conversaciones, nuestras risas y cada una de esas pequeñas cositas que han hecho que nuestra historia sea tan especial.\n\nQuiero que sepas que me siento muy afortunado de tenerte como compañera. Me encanta conocerte cada día más, enamorarme de tus ocurrencias y descubrir nuevas razones para admirarte. Gracias por compartir tu cariño conmigo y por permitirme ser parte de tu vida.\n\nDeseo que sigamos sumando muchísimos aniversarios, llenos de abrazos, besitos, aventuras y recuerdos preciosos. Quiero seguir eligiéndote, cuidando nuestro amor y construyendo muchas historias a tu lado.\n\nTe amo muchísimo, mi Nereycita. ¡Feliz aniversario, mi niña preciosa! 🥰💗'
      },
      22: {
        title: 'Gracias por llegar a mi vida',
        emoji: '💌',
        message: 'Gracias, mi amorcito, por formar parte de mi vida y regalarme tantos momentos bonitos. Gracias por tus mensajitos, tus llamadas, tus audios, tus palabras cariñosas y todas esas pequeñas muestras de amor que me hacen sonreír. Me encanta saber de ti, compartir mis días contigo y sentir que vamos creando nuestra propia historia. Valoro muchísimo cada momento a tu lado y espero seguir coleccionando muchísimos recuerdos contigo. 💗'
      },
      23: {
        title: 'Quiero cuidarte mucho',
        emoji: '💌',
        message: 'Mi Nereycita, así como tú tienes un corazón tan bonito para cuidar y atender a los demás, yo también quiero llenarte de cariño y hacerte sentir muy amada. Quiero ser esa personita con quien puedas compartir tus alegrías, tus preocupaciones y todas las cositas que te sucedan durante el día. Quiero consentirte, escucharte, abrazarte muy fuerte y recordarte lo maravillosa que eres. Me hace muy feliz poder cuidar de tu corazoncito. 🥺💗'
      },
      24: {
        title: 'Tus pequeñas cositas',
        emoji: '💌',
        message: 'Amorcito, me encantan hasta los detalles más pequeñitos de ti. Tus ocurrencias, tus expresiones, la manera en que me cuentas tus cosas, tus audios y esa forma tan tierna que tienes de llamarme. Me hacen feliz tus mensajitos y cada vez que compartes conmigo algo que te emociona. Son esas cositas tan tuyas las que hacen que te quiera cada día más. Nunca dejaré de disfrutar esos pequeños momentos contigo. 🙈💕'
      },
      25: {
        title: 'Nuestra Navidad',
        emoji: '🎄',
        message: 'Mi amorcito, ¡feliz Navidad! 🎄💗\n\nEsta Navidad quiero recordarte lo especial que eres para mí y lo feliz que me hace poder compartir esta fecha contigo. Si hay algo bonito que me ha regalado este año, es tenerte en mi vida y poder disfrutar de tu cariño, tus sonrisas y todas esas pequeñas cosas que tanto amo de ti.\n\nDeseo que esta noche esté llena de alegría, tranquilidad y momentos bonitos para ti y tu familia. Que recibas muchos abrazos, cariñitos y motivos para sonreír, porque mereces cosas preciosas.\n\nOjalá pudiera tenerte cerquita para abrazarte muy fuerte, darte muchos besitos y decirte cuánto te amo mientras compartimos esta Navidad. Por ahora, te mando todo mi amor y un abachito enorme hasta donde estés.\n\nGracias por ser mi regalito más bonito. Te amooo, mi chiquita preciosa. ¡Feliz Navidad! 🥺🎁💗'
      },
      26: {
        title: 'Los recuerdos que quiero crear contigo',
        emoji: '💌',
        message: 'Mi vida, me emociona muchísimo pensar en todos los momentos que todavía nos esperan. Quiero compartir contigo muchísimas risas, paseítos, abrazos, besitos, conversaciones largas y aventuras bonitas. Quiero conocer nuevos lugares contigo, probar cositas ricas y tener muchas anécdotas que después recordemos con una sonrisa. Me ilusiona seguir construyendo nuestra historia y llenar nuestro camino de recuerdos preciosos. 🥰💗'
      },
      27: { sunday: true },
      28: {
        title: 'Nunca dejes de brillar',
        emoji: '💌',
        message: 'Mi niña preciosa, me encanta la personita que eres y todo lo bonito que llevas dentro. Me encanta tu creatividad, tu curiosidad, tus ganas de aprender y esa manera tan especial que tienes de ver las cosas. Sigue dibujando, creando, descubriendo y disfrutando de todo aquello que te apasiona. Nunca dejes de alimentar tus sueños y de compartir con el mundo esa esencia tan linda que te hace ser tú. Siempre voy a admirar tu luz, mi amorcito. ✨💗'
      },
      29: {
        title: 'Mi futuro favorito',
        emoji: '💌',
        message: 'Mi amor, me gusta imaginar todas las experiencias bonitas que podemos vivir juntos. Pienso en más abrazos, más besitos, tardes de películas, saliditas, comiditas ricas y momentos en los que podamos simplemente disfrutar de nuestra compañía. También me emociona acompañarte en tus proyectos y celebrar cada uno de tus logros. Quiero seguir creciendo contigo, aprendiendo juntos y construyendo una relación llena de amor, confianza y complicidad. Me hace mucha ilusión todo lo que nos espera. 💕'
      },
      30: {
        title: 'Mi personita favorita',
        emoji: '💌',
        message: 'Mi amorcito, llegamos a la última cartita y quiero terminar recordándote lo especial que eres para mí. Me enamora tu forma de ser, tu corazón, tu ternura y cada una de esas cositas que te hacen tan única. Me siento muy feliz de compartir mi vida contigo y de tener la oportunidad de amarte, conocerte y acompañarte en cada etapa. Deseo que siempre tengas motivos para sonreír y que nunca te falten abrazos, cariño y mucho amor. Yo quiero seguir siendo parte de tus días y hacerte sentir la personita más querida del mundo. Te amooo con todo mi corazoncito, mi Nereycita preciosa. 🥺💗'
      },
      31: {
        title: 'Nuestro Año Nuevo',
        emoji: '✨',
        message: 'Mi vida, ¡feliz Año Nuevo! 🥰✨\n\nUn añito más llega a su final y no quería comenzar este nuevo capítulo sin decirte lo feliz que me hace tenerte a mi lado. Gracias por cada momento compartido, por tus palabras, tus ocurrencias, tus cariñitos y por todas las sonrisas que me has regalado.\n\nEspero que este nuevo año venga cargadito de cosas bonitas para ti. Que puedas cumplir tus metas, disfrutar de tus logros, aprender cosas nuevas y vivir experiencias que llenen tu corazoncito de felicidad. Deseo de todo corazón que te vaya precioso en cada proyecto que emprendas.\n\nY para nosotros, deseo muchísimos momentos juntitos, más recuerdos, más risas, más besitos y más oportunidades de seguir enamorándonos. Quiero acompañarte en tus sueños y celebrar contigo cada pasito que demos.\n\nGracias por ser parte de mi vida, mi amorcito. Que este sea otro año precioso para nuestra historia. Te amo con todo mi corazoncito. ¡Por nosotros y por todo lo bonito que nos espera! 🥂💗'
      }
    }
  };

  // Todos los domingos comparten el mismo plan de elegir entre Black Clover y Roblox.
  CONFIG.sundayPlans = Object.fromEntries(
    CONFIG.sundayDays.map((day) => [day, SUNDAY_PLAN])
  );

  /* ------------------------------------------------------------
     2. REFERENCIAS Y ESTADO
     ------------------------------------------------------------ */

  const $ = (selector) => document.querySelector(selector);

  const dom = {
    loadingModal: $('#loadingModal'),
    loadingCard: $('#loadingCard'),
    loadingImage: $('#loadingImage'),
    grid: $('#calendarGrid'),
    modal: $('#surpriseModal'),
    modalCard: $('.modal-card'),
    modalContent: $('#modalContent'),
    closeModalBtn: $('#closeModalBtn'),
    toast: $('#toast'),
    canvas: $('#snowCanvas'),
    floatingHearts: $('#floatingHearts')
  };

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // true = todos los días abiertos para verificación.
  // Ahora está desactivado: cada día se abre según la fecha real.
  const VERIFY_ALL = false;

  const state = {
    loadingDismissed: false,
    discovered: loadProgress(),
    plans: loadPlans(),
    lastFocused: null
  };

  const cardElements = new Map();
  let toastTimer = null;
  let snowAnimation = null;

  /* ------------------------------------------------------------
     3. UTILIDADES
     ------------------------------------------------------------ */

  function createEl(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined && text !== null) node.textContent = text;
    return node;
  }

  function loadProgress() {
    try {
      const raw = localStorage.getItem(CONFIG.storageKey);
      if (!raw) return new Set();
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) return new Set();
      return new Set(parsed.filter((n) => Number.isInteger(n) && n >= 1 && n <= 31));
    } catch (error) {
      return new Set();
    }
  }

  function saveProgress() {
    try {
      const days = Array.from(state.discovered).sort((a, b) => a - b);
      localStorage.setItem(CONFIG.storageKey, JSON.stringify(days));
    } catch (error) {
      // Sin localStorage igual funciona durante la sesión.
    }
  }

  function loadPlans() {
    try {
      const raw = localStorage.getItem(CONFIG.storageKey + '.plans');
      const parsed = raw ? JSON.parse(raw) : null;
      return parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? parsed : {};
    } catch (error) {
      return {};
    }
  }

  function savePlan(day, id) {
    try {
      state.plans[day] = id;
      localStorage.setItem(CONFIG.storageKey + '.plans', JSON.stringify(state.plans));
    } catch (error) {
      // Sin localStorage la elección vive solo durante la sesión.
    }
  }

  function isSunday(day) {
    return CONFIG.sundayDays.indexOf(day) !== -1;
  }

  // Fecha actual en Nicaragua (America/Managua), sin importar la zona del dispositivo.
  function getCalendarNow() {
    try {
      const parts = new Intl.DateTimeFormat('en-CA', {
        timeZone: CONFIG.timeZone,
        year: 'numeric',
        month: '2-digit',
        day: '2-digit'
      }).formatToParts(new Date());
      const value = (type) => Number(parts.find((part) => part.type === type).value);
      return { year: value('year'), month: value('month'), day: value('day') };
    } catch (error) {
      const now = new Date();
      return { year: now.getFullYear(), month: now.getMonth() + 1, day: now.getDate() };
    }
  }

  function isCurrentDecember() {
    const now = getCalendarNow();
    return now.year === CONFIG.year && now.month === CONFIG.month;
  }

  function getRealStatus(day) {
    const now = getCalendarNow();
    const current = now.year * 10000 + now.month * 100 + now.day;
    const start = CONFIG.year * 10000 + CONFIG.month * 100 + 1;
    const end = CONFIG.year * 10000 + CONFIG.month * 100 + 31;

    if (current < start) return 'future';
    if (current > end) return 'past';
    return day <= now.day ? 'available' : 'future';
  }

  function canOpenDay(day) {
    return VERIFY_ALL || getRealStatus(day) !== 'future' || state.discovered.has(day);
  }

  function formattedDate(day) {
    const date = new Date(Date.UTC(CONFIG.year, CONFIG.month - 1, day, 12));
    const text = new Intl.DateTimeFormat('es-ES', {
      timeZone: CONFIG.timeZone,
      weekday: 'long', day: 'numeric', month: 'long'
    }).format(date);
    return text.charAt(0).toUpperCase() + text.slice(1);
  }

  function showToast(message) {
    window.clearTimeout(toastTimer);
    dom.toast.textContent = message;
    dom.toast.classList.add('is-visible');
    toastTimer = window.setTimeout(() => dom.toast.classList.remove('is-visible'), 2900);
  }

  function applyCardBackground() {
    if (!CONFIG.cardBackground) return;
    document.documentElement.style.setProperty('--card-bg', `url("${CONFIG.cardBackground}")`);
  }

  /* ------------------------------------------------------------
     4. CALENDARIO
     ------------------------------------------------------------ */

  function buildCalendar() {
    dom.grid.replaceChildren();
    cardElements.clear();

    // Semana empezando en lunes: domingo = 6, lunes = 0
    const firstWeekday = (new Date(Date.UTC(CONFIG.year, CONFIG.month - 1, 1)).getUTCDay() + 6) % 7;
    for (let i = 0; i < firstWeekday; i += 1) {
      dom.grid.appendChild(createEl('div', 'calendar-empty'));
    }

    for (let day = 1; day <= 31; day += 1) {
      const sunday = isSunday(day);
      const card = createEl('button', 'day-card');
      card.type = 'button';
      card.dataset.day = String(day);

      if (sunday) {
        card.appendChild(createEl('span', 'sunday-badge', 'Domingo'));
        card.appendChild(createEl('span', 'sunday-decor', '💚✦'));
      }
      card.appendChild(createEl('span', 'day-number', String(day)));
      card.appendChild(createEl('span', 'day-gift'));
      card.appendChild(createEl('span', 'day-state'));
      cardElements.set(day, card);
      dom.grid.appendChild(card);
      updateCard(day);
    }
  }

  function updateCard(day) {
    const card = cardElements.get(day);
    if (!card) return;

    const sunday = isSunday(day);
    const status = getRealStatus(day);
    const discovered = state.discovered.has(day);
    const open = canOpenDay(day);
    const isToday = isCurrentDecember() && status === 'available' && day === getCalendarNow().day;

    card.classList.toggle('is-sunday', sunday);
    card.classList.toggle('is-locked', !open);
    card.classList.toggle('is-opened', discovered);
    card.classList.toggle('is-today', isToday);

    const gift = card.querySelector('.day-gift');
    if (gift) gift.textContent = !open ? '🔒' : discovered ? '💚' : '🎁';

    const stateLabel = card.querySelector('.day-state');
    if (stateLabel) {
      if (discovered) stateLabel.textContent = 'Ya leída';
      else if (status === 'available') stateLabel.textContent = '¡Hoy!';
      else if (status === 'past') stateLabel.textContent = 'Disponible';
      else if (VERIFY_ALL) stateLabel.textContent = 'Verificación';
      else stateLabel.textContent = 'Pronto 💗';
    }

    card.setAttribute('aria-label',
      `Día ${day} de diciembre. ${sunday ? 'Domingo especial. ' : ''}${open ? 'Sorpresa tapada' : 'Bloqueado'}${discovered ? ', ya abierta' : ''}`
    );
  }

  function nudgeCard(day) {
    const card = cardElements.get(day);
    if (!card) return;
    card.classList.remove('is-nudge');
    void card.offsetWidth;
    card.classList.add('is-nudge');
    window.setTimeout(() => card.classList.remove('is-nudge'), 500);
  }

  /* ------------------------------------------------------------
     5. MODAL DE SORPRESAS
     ------------------------------------------------------------ */

  function renderMedia(media) {
    if (!media) return null;

    const slot = createEl('div', 'media-slot');
    slot.appendChild(createEl('p', 'media-label', media.label || 'Contenido especial'));

    const placeholder = () => {
      const wrap = createEl('div', 'media-placeholder');
      wrap.appendChild(createEl('div', 'media-placeholder-icon',
        media.type === 'video' ? '🎞️' : media.type === 'image' ? '🖼️' : '🎵'
      ));
      const text = createEl('p', 'media-placeholder-text');
      text.appendChild(document.createTextNode('Espacio reservado para tu archivo: '));
      text.appendChild(createEl('code', null, media.src || 'assets/…'));
      text.appendChild(document.createElement('br'));
      text.appendChild(document.createTextNode('Cuando lo agregues a la carpeta assets/, aparecerá acá automáticamente 💗'));
      wrap.appendChild(text);
      return wrap;
    };

    if (!media.src) {
      slot.appendChild(placeholder());
      return slot;
    }

    let element;
    if (media.type === 'image') {
      element = createEl('img');
      element.src = media.src;
      element.alt = media.alt || media.label || 'Ilustración especial';
    } else if (media.type === 'video') {
      element = createEl('video');
      element.src = media.src;
      element.controls = true;
      element.preload = 'none';
      element.playsInline = true;
    } else {
      element = createEl('audio');
      element.src = media.src;
      element.controls = true;
      element.preload = 'none';
    }

    element.addEventListener('error', () => {
      element.remove();
      slot.appendChild(placeholder());
    }, { once: true });

    slot.appendChild(element);
    return slot;
  }

  function selectPlan(day, id, buttons) {
    const plan = CONFIG.sundayPlans[day];
    if (!plan) return;

    buttons.forEach((button) => {
      const selected = button.dataset.plan === id;
      button.classList.toggle('is-selected', selected);
      button.setAttribute('aria-pressed', selected ? 'true' : 'false');
    });

    savePlan(day, id);

    const chosen = (plan.options || []).find((option) => option.id === id);
    if (chosen) showToast(`¡${chosen.title}, entonces! 💗`);
  }

  function renderSundayPlan(fragment, day, plan) {
    fragment.appendChild(createEl('div', 'surprise-emoji', plan.emoji || '💗'));

    const title = createEl('h2', 'surprise-title', plan.title || CONFIG.sundayContent.title);
    title.id = 'modalTitle';
    fragment.appendChild(title);
    fragment.appendChild(createEl('p', 'surprise-message', plan.message || CONFIG.sundayContent.message));

    const wrap = createEl('div', 'plan-tickets');
    const buttons = [];
    const saved = state.plans[day];

    (plan.options || []).forEach((option) => {
      const button = createEl('button', 'plan-ticket');
      button.type = 'button';
      button.dataset.plan = option.id;
      button.setAttribute('aria-pressed', saved === option.id ? 'true' : 'false');
      if (saved === option.id) button.classList.add('is-selected');

      const main = createEl('span', 'plan-ticket-main');
      main.appendChild(createEl('span', 'plan-ticket-kicker', option.kicker || 'Función'));
      main.appendChild(createEl('span', 'plan-ticket-title', option.title || 'Plan'));
      main.appendChild(createEl('span', 'plan-ticket-time', option.time || option.text || ''));

      const stub = createEl('span', 'plan-ticket-stub');
      stub.appendChild(createEl('span', 'plan-ticket-icon', option.icon || '💚'));
      stub.appendChild(createEl('span', 'plan-ticket-label', option.stub || 'Elegir'));

      button.appendChild(main);
      button.appendChild(stub);
      button.appendChild(createEl('span', 'plan-ticket-check', '✓'));

      button.addEventListener('click', () => selectPlan(day, option.id, buttons));
      buttons.push(button);
      wrap.appendChild(button);
    });

    fragment.appendChild(wrap);

    if (plan.hint) {
      fragment.appendChild(createEl('p', 'plan-hint', plan.hint));
    }
  }

  function renderModal(day) {
    const info = CONFIG.surprises[day] || {};
    const fragment = document.createDocumentFragment();

    if (!prefersReducedMotion) {
      for (let i = 0; i < 6; i += 1) {
        const spark = createEl('span', 'sparkle', i % 2 === 0 ? '✦' : '💚');
        spark.style.left = `${15 + Math.random() * 70}%`;
        spark.style.top = `${18 + Math.random() * 55}%`;
        spark.style.setProperty('--sx', `${(Math.random() - 0.5) * 120}px`);
        spark.style.setProperty('--sy', `${-40 - Math.random() * 90}px`);
        spark.style.animationDelay = `${i * 0.08}s`;
        fragment.appendChild(spark);
      }
    }

    fragment.appendChild(createEl('div', 'date-pill', `Día ${day} · ${formattedDate(day)}`));

    const sundayPlan = CONFIG.sundayPlans && CONFIG.sundayPlans[day];

    if (sundayPlan) {
      renderSundayPlan(fragment, day, sundayPlan);
    } else if (isSunday(day)) {
      fragment.appendChild(createEl('div', 'surprise-emoji', '💗🎮✨'));
      const title = createEl('h2', 'surprise-title', CONFIG.sundayContent.title);
      title.id = 'modalTitle';
      fragment.appendChild(title);
      fragment.appendChild(createEl('p', 'surprise-message', CONFIG.sundayContent.message));

      const illustration = createEl('div', 'sunday-illustration');
      const art = createEl('div', 'illustration-art', CONFIG.sundayContent.illustrationArt);
      illustration.appendChild(art);
      illustration.appendChild(createEl('p', 'illustration-caption', CONFIG.sundayContent.illustrationCaption));
      fragment.appendChild(illustration);

      if (CONFIG.sundayContent.illustrationPath) {
        const image = createEl('img');
        image.src = CONFIG.sundayContent.illustrationPath;
        image.alt = 'Ilustración de nuestra pareja jugando y viendo anime a distancia';
        image.style.cssText = 'display:block;width:100%;max-height:220px;object-fit:cover;border-radius:16px;margin-bottom:10px;';
        image.addEventListener('load', () => { art.hidden = true; }, { once: true });
        image.addEventListener('error', () => image.remove(), { once: true });
        illustration.insertBefore(image, art);
      }

      const panels = createEl('div', 'sunday-panels');
      ['roblox', 'anime'].forEach((key) => {
        const data = CONFIG.sundayContent[key];
        const panel = createEl('article', `sunday-panel sunday-panel--${key}`);
        panel.appendChild(createEl('div', 'sunday-panel-icon', data.icon));
        panel.appendChild(createEl('h3', null, data.title));
        panel.appendChild(createEl('p', null, data.text));
        panels.appendChild(panel);
      });
      fragment.appendChild(panels);
    } else {
      if (info.gif && info.gif.src) {
        const gifWrap = createEl('div', 'surprise-gif');
        const gif = createEl('img');
        gif.src = info.gif.src;
        gif.alt = info.gif.alt || 'Detallito animado';
        gif.loading = 'eager';
        gifWrap.appendChild(gif);
        fragment.appendChild(gifWrap);
      } else {
        fragment.appendChild(createEl('div', 'surprise-emoji', info.emoji || '💗'));
      }

      const title = createEl('h2', 'surprise-title', info.title || 'Sorpresita');
      title.id = 'modalTitle';
      fragment.appendChild(title);

      if (info.message) {
        const message = createEl('p', 'surprise-message', info.message);
        if (info.message.length > 260 || info.message.includes('\n')) {
          message.classList.add('is-long');
        }
        fragment.appendChild(message);
      } else if (!info.gif) {
        fragment.appendChild(createEl('p', 'surprise-message', 'Un detallito para vos 💗'));
      }

      if (info.details && info.details.length) {
        fragment.appendChild(createEl('div', 'modal-divider', '✦'));
        const list = createEl('ul', 'detail-list');
        info.details.forEach((detail) => list.appendChild(createEl('li', null, detail)));
        fragment.appendChild(list);
      }

      if (info.highlights && info.highlights.length) {
        fragment.appendChild(createEl('div', 'modal-divider', '✦'));
        const grid = createEl('div', 'highlight-grid');
        info.highlights.forEach((item) => {
          const card = createEl('article', 'highlight-card');
          card.appendChild(createEl('span', 'highlight-icon', item.icon || '💚'));
          card.appendChild(createEl('h3', null, item.title));
          card.appendChild(createEl('p', null, item.text));
          grid.appendChild(card);
        });
        fragment.appendChild(grid);
      }

      if (info.coupon) {
        const ticket = createEl('div', 'cinema-ticket');

        const main = createEl('div', 'ticket-main');
        main.appendChild(createEl('span', 'ticket-kicker', info.coupon.kicker || 'Cupón'));
        main.appendChild(createEl('h3', 'ticket-title', info.coupon.heading || info.title));

        const list = createEl('ul', 'ticket-list');
        (info.coupon.items || []).forEach((item) => {
          const li = createEl('li');
          li.appendChild(createEl('span', 'ticket-check', '✓'));
          li.appendChild(document.createTextNode(item));
          list.appendChild(li);
        });
        main.appendChild(list);

        if (info.coupon.note) {
          main.appendChild(createEl('p', 'ticket-note', info.coupon.note));
        }

        const stub = createEl('div', 'ticket-stub');
        stub.appendChild(createEl('span', 'ticket-stub-icon', '🎟️'));
        stub.appendChild(createEl('span', 'ticket-stub-label', info.coupon.stub || 'Válido'));

        ticket.appendChild(main);
        ticket.appendChild(stub);
        fragment.appendChild(ticket);
      }

      const media = renderMedia(info.media);
      if (media) fragment.appendChild(media);
    }

    fragment.appendChild(createEl('p', 'saved-note', 'Guardadito en nuestro calendario 💚'));
    dom.modalContent.replaceChildren(fragment);
  }

  function openModal(day) {
    state.lastFocused = document.activeElement;
    renderModal(day);
    dom.modal.classList.remove('is-hidden');
    dom.modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    dom.closeModalBtn.focus();
    burstHearts(window.innerWidth / 2, window.innerHeight * 0.42);
  }

  function closeModal() {
    if (dom.modal.classList.contains('is-hidden')) return;
    dom.modal.classList.add('is-hidden');
    dom.modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    dom.modalContent.replaceChildren();
    if (state.lastFocused && typeof state.lastFocused.focus === 'function') {
      state.lastFocused.focus();
    }
  }

  function handleCardClick(event) {
    const card = event.target.closest('.day-card');
    if (!card) return;

    const day = Number(card.dataset.day);
    if (!canOpenDay(day)) {
      nudgeCard(day);
      showToast('Ese día todavía no llegó… ¡esperalo conmigo! ❄️');
      return;
    }

    const normallyOpen = getRealStatus(day) !== 'future' || state.discovered.has(day);
    if (!state.discovered.has(day) && normallyOpen) {
      state.discovered.add(day);
      saveProgress();
      updateCard(day);
    }

    openModal(day);
  }

  function burstHearts(x, y) {
    if (prefersReducedMotion) return;
    const hearts = ['💚', '♡', '✦', '❄', '💚'];
    for (let i = 0; i < 12; i += 1) {
      const heart = createEl('span', 'burst-heart', hearts[i % hearts.length]);
      heart.style.left = `${x}px`;
      heart.style.top = `${y}px`;
      heart.style.setProperty('--bx', `${(Math.random() - 0.5) * 360}px`);
      heart.style.setProperty('--by', `${-60 - Math.random() * 260}px`);
      heart.style.setProperty('--br', `${(Math.random() - 0.5) * 180}deg`);
      heart.style.animationDelay = `${Math.random() * 0.12}s`;
      document.body.appendChild(heart);
      heart.addEventListener('animationend', () => heart.remove(), { once: true });
    }
  }

  /* ------------------------------------------------------------
     6. MODAL DE CARGA
     ------------------------------------------------------------ */

  function dismissLoading() {
    if (state.loadingDismissed) return;
    state.loadingDismissed = true;

    dom.loadingModal.classList.add('is-gone');
    dom.loadingModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';

    window.setTimeout(() => {
      dom.loadingModal.hidden = true;
    }, 850);
  }

  function initLoading() {
    document.body.style.overflow = 'hidden';

    if (dom.loadingImage) {
      dom.loadingImage.addEventListener('error', () => {
        dom.loadingImage.hidden = true;
      }, { once: true });
    }

    dom.loadingCard.addEventListener('click', dismissLoading);
    document.addEventListener('keydown', (event) => {
      if (state.loadingDismissed) return;
      if (event.key === 'Enter' || event.key === ' ' || event.key === 'Escape') {
        event.preventDefault();
        dismissLoading();
      }
    });

    window.setTimeout(dismissLoading, 5000);
    dom.loadingCard.focus();
  }

  /* ------------------------------------------------------------
     7. NIEVE Y CORAZONES FLOTANTES
     ------------------------------------------------------------ */

  function initSnow() {
    if (prefersReducedMotion) return;
    const ctx = dom.canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let flakes = [];

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      dom.canvas.width = width * dpr;
      dom.canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.min(95, Math.max(35, Math.floor(width / 16)));
      flakes = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: 1 + Math.random() * 2.6,
        speed: 0.25 + Math.random() * 0.75,
        drift: (Math.random() - 0.5) * 0.5,
        alpha: 0.25 + Math.random() * 0.55,
        phase: Math.random() * Math.PI * 2
      }));
    }

    function draw() {
      ctx.clearRect(0, 0, width, height);
      flakes.forEach((flake) => {
        flake.y += flake.speed;
        flake.x += flake.drift + Math.sin(flake.phase + flake.y * 0.01) * 0.25;
        flake.phase += 0.01;

        if (flake.y > height + 6) { flake.y = -6; flake.x = Math.random() * width; }
        if (flake.x > width + 6) flake.x = -6;
        if (flake.x < -6) flake.x = width + 6;

        ctx.beginPath();
        ctx.arc(flake.x, flake.y, flake.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${flake.alpha})`;
        ctx.fill();
        ctx.strokeStyle = `rgba(190, 210, 225, ${flake.alpha * 0.5})`;
        ctx.lineWidth = 0.5;
        ctx.stroke();
      });
      snowAnimation = window.requestAnimationFrame(draw);
    }

    resize();
    window.addEventListener('resize', resize);
    draw();
  }

  function spawnFloatingHeart() {
    if (prefersReducedMotion || document.hidden) return;
    const heart = createEl('span', 'floating-heart', Math.random() > 0.7 ? '♡' : '💚');
    heart.style.left = `${Math.random() * 95}%`;
    heart.style.setProperty('--heart-size', `${12 + Math.random() * 18}px`);
    heart.style.setProperty('--heart-duration', `${8 + Math.random() * 6}s`);
    heart.style.setProperty('--heart-drift', `${(Math.random() - 0.5) * 160}px`);
    dom.floatingHearts.appendChild(heart);
    heart.addEventListener('animationend', () => heart.remove(), { once: true });
  }

  function initFloatingHearts() {
    if (prefersReducedMotion) return;
    window.setTimeout(spawnFloatingHeart, 1400);
    window.setInterval(spawnFloatingHeart, 4800);
  }

  /* ------------------------------------------------------------
     8. EVENTOS E INICIALIZACIÓN
     ------------------------------------------------------------ */

  function initModalEvents() {
    dom.closeModalBtn.addEventListener('click', closeModal);
    dom.modal.querySelectorAll('[data-close-modal]').forEach((node) => {
      node.addEventListener('click', closeModal);
    });

    document.addEventListener('keydown', (event) => {
      if (dom.modal.classList.contains('is-hidden')) return;

      if (event.key === 'Escape') {
        closeModal();
        return;
      }

      if (event.key === 'Tab') {
        const focusable = Array.from(dom.modalCard.querySelectorAll('button, audio[controls], video[controls]'))
          .filter((node) => node.offsetParent !== null);
        if (!focusable.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    });
  }

  function init() {
    applyCardBackground();
    buildCalendar();
    initModalEvents();
    initSnow();
    initFloatingHearts();
    initLoading();

    dom.grid.addEventListener('click', handleCardClick);
  }

  init();
})();
