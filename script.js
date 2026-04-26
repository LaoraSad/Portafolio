

/* ----------------------------------------------------------
   UTILIDAD: esperar a que el DOM esté completamente cargado
   antes de ejecutar cualquier código de interactividad.
   ---------------------------------------------------------- */
document.addEventListener("DOMContentLoaded", function () {

  /* ==========================================================
     1. MENÚ 
        Al hacer clic en el botón ☰, se agrega o quita
        la clase .nav--abierto al <nav> para mostrarlo/ocultarlo
        en pantallas pequeñas.
     ========================================================== */
  const  menuToggle = document.getElementById("menuToggle");
  const  mainNav    = document.getElementById("mainNav");

  if (menuToggle && mainNav) {
    menuToggle.addEventListener("click", function () {
      // toggle agrega la clase si no está, la quita si ya está
      mainNav.classList.toggle("nav--abierto");

      // Cambiar el ícono según el estado del menú
      const  estaAbierto = mainNav.classList.contains("nav--abierto");
      menuToggle.textContent = estaAbierto ? "✕" : "☰";
      menuToggle.setAttribute("aria-label", estaAbierto ? "Cerrar menú" : "Abrir menú");
    });

    // Cerrar el menú si el usuario hace clic en un enlace
    mainNav.querySelectorAll("a").forEach(function (enlace) {
      enlace.addEventListener("click", function () {
        mainNav.classList.remove("nav--abierto");
        menuToggle.textContent = "☰";
      });
    });
  }

  /* ==========================================================
     2. MENSAJE DE BIENVENIDA (mostrar / ocultar)
        El botón "👋 Salúdame" muestra un banner de bienvenida.
        El botón ✕ dentro del banner lo cierra.
     ========================================================== */
  const  btnBienvenida   = document.getElementById("btnBienvenida");
  const  bienvenidaMsg   = document.getElementById("bienvenidaMsg");
  const  cerrarBienvenida = document.getElementById("cerrarBienvenida");

  if (btnBienvenida && bienvenidaMsg) {

    // Mostrar el mensaje al hacer clic en el botón
    btnBienvenida.addEventListener("click", function () {
      // Cambiamos display a flex para mostrar el banner
      bienvenidaMsg.style.display = "flex";

      // Hacer scroll suave hacia arriba para que se vea el banner
      window.scrollTo({ top: 0, behavior: "smooth" });
    });

    // Cerrar el mensaje con el botón ✕
    if (cerrarBienvenida) {
      cerrarBienvenida.addEventListener("click", function () {
        bienvenidaMsg.style.display = "none";
      });
    }
  }


  /* ==========================================================
     3. CAMBIAR TEXTO DEL PÁRRAFO "SOBRE MÍ"
        Al hacer clic en el botón "✏️ Leer más sobre mí",
        el texto del párrafo cambia para mostrar más información.
        El botón también cambia su texto para indicar la acción.
     ========================================================== */
  const  btnCambiarTexto = document.getElementById("btnCambiarTexto");
  const  textoSobreMi   = document.getElementById("texto-sobre-mi");

  // Textos que van a alternarse con cada clic
  const  textoCorto = "Soy estudiante de Desarrollo de Software con pasión por crear interfaces web atractivas y funcionales. Me encanta aprender nuevas tecnologías y resolver problemas creativamente. Cuando no estoy programando, disfruto cuidar a mi mascota y maquillarme.";

  const  textoLargo = "Soy estudiante de Desarrollo de Software en Riwi, enfocada en el desarrollo web front-end. Tengo conocimientos en HTML5, CSS3 y JavaScript, y estoy aprendiendo a construir interfaces responsivas accesibles. Me apasiona el diseño de experiencias de usuario y la búsqueda de soluciones creativas a problemas reales. Fuera del código, me encanta el maquillaje, cuidar a mis mascotas y explorar nuevas tendencias de diseño.";

  // Variable para controlar si está expandido o no
  const  expandido = false;

  if (btnCambiarTexto && textoSobreMi) {
    btnCambiarTexto.addEventListener("click", function () {
      if (!expandido) {
        // Mostrar el texto largo
        textoSobreMi.textContent = textoLargo;
        btnCambiarTexto.textContent = "⬆ Mostrar menos";
        expandido = true;
      } else {
        // Volver al texto corto
        textoSobreMi.textContent = textoCorto;
        btnCambiarTexto.textContent = "✏️ Leer más sobre mí";
        expandido = false;
      }
    });
  }


  /* ==========================================================
     4. FORMULARIO DE CONTACTO — Confirmación de envío
        Al hacer submit, se previene el comportamiento por defecto
        (no recarga la página), se muestra un mensaje de éxito
        y se limpia el formulario.
     ========================================================== */
  const  formulario      = document.getElementById("formularioContacto");
  const  formConfirmacion = document.getElementById("formConfirmacion");

  if (formulario && formConfirmacion) {
    formulario.addEventListener("submit", function (e) {
      // Evitar que la página se recargue
      e.preventDefault();

      // Leer el nombre del campo para personalizar el mensaje
      const  nombreUsuario = document.getElementById("nombre").value.trim();

      // Mostrar mensaje de confirmación
      formConfirmacion.textContent = "✅ ¡Gracias, " + nombreUsuario + "! Tu mensaje fue enviado. Te responderé pronto 🚀";
      formConfirmacion.style.color = "#4f46e5";

      // Limpiar el formulario después de 500ms
      setTimeout(function () {
        formulario.reset();
      }, 500);

      // Quitar el mensaje de confirmación después de 5 segundos
      setTimeout(function () {
        formConfirmacion.textContent = "";
      }, 5000);
    });
  }


  /* ==========================================================
     5. CAMBIAR TEXTO DEL HERO (efecto dinámico en el rol)
        El texto del rol en el hero rota automáticamente
        entre varios mensajes cada 3 segundos.
     ========================================================== */
  const  heroRol = document.getElementById("hero-rol");

  // Lista de roles que van a rotar
  const  roles = [
    "Developer in training 💻",
    "Apasionada por HTML & CSS 🎨",
    "Construyendo el futuro, línea por línea ⚡",
    "Estudiante de Riwi 🚀",
    "Amante del diseño UI/UX ✨"
  ];

  const  indiceRol = 0;

  if (heroRol) {
    // Cambiar el rol cada 3 segundos
    setInterval(function () {
      indiceRol = (indiceRol + 1) % roles.length;

      // Efecto: bajar opacidad, cambiar texto, subir opacidad
      heroRol.style.opacity = "0";
      heroRol.style.transition = "opacity 0.4s ease";

      setTimeout(function () {
        heroRol.textContent = roles[indiceRol];
        heroRol.style.opacity = "1";
      }, 400);
    }, 3000);
  }

}); // fin DOMContentLoaded
