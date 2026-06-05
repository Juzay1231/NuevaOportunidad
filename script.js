document.addEventListener('DOMContentLoaded', function () {
  var btn = document.querySelector('.btn-amor');
  var pantallaInicio = document.getElementById('pantalla-inicio');
  var pantallaMensaje = document.getElementById('pantalla-mensaje');
  var imagenMujer = document.getElementById('imagen-mujer');
  var contenedorBotones = document.getElementById('contenedor-botones');
  var cancionFondo = document.getElementById('cancion-fondo');
  var canvas = document.getElementById('corazones');
  var ctx = canvas && canvas.getContext('2d');
  var particulas = [];
  var animacionActiva = false;
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var mensajeCompleto =
    'Ayer, el 4 de junio,\ntú me perdonaste.\n\nY hoy quiero que sepas\nque no voy a defraudar\nesa fe que depositaste\nen nosotros otra vez.\n\nTe amo.\nMi corazón ya te eligió.\n\nQuiero envejecer contigo,\nser tu hombre,\ntu esposo,\nel padre de tus hijos.\n\nY nunca más volver\na ser esa versión de mí\nque te hizo daño.';

  function ajustarCanvas() {
    if (!canvas) return;
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  function crearParticula() {
    var colores = ['#ff8fab', '#ff6b9d', '#e8437a', '#ffb3c6', '#ffc2d4'];
    return {
      x: Math.random() * canvas.width,
      y: canvas.height + 20,
      size: Math.random() * 14 + 6,
      speedY: Math.random() * 1.2 + 0.4,
      speedX: (Math.random() - 0.5) * 0.6,
      rotacion: Math.random() * Math.PI * 2,
      rotSpeed: (Math.random() - 0.5) * 0.04,
      opacidad: Math.random() * 0.35 + 0.15,
      color: colores[Math.floor(Math.random() * colores.length)]
    };
  }

  function dibujarCorazon(x, y, size, rotacion, color, opacidad) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rotacion);
    ctx.globalAlpha = opacidad;
    ctx.fillStyle = color;
    ctx.beginPath();
    var s = size / 50;
    ctx.moveTo(0, -8 * s);
    ctx.bezierCurveTo(-25 * s, -30 * s, -50 * s, -5 * s, 0, 22 * s);
    ctx.bezierCurveTo(50 * s, -5 * s, 25 * s, -30 * s, 0, -8 * s);
    ctx.fill();
    ctx.restore();
  }

  function animarCorazones() {
    if (!ctx || !animacionActiva) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    if (particulas.length < 28 && Math.random() > 0.92) {
      particulas.push(crearParticula());
    }

    for (var i = particulas.length - 1; i >= 0; i--) {
      var p = particulas[i];
      p.y -= p.speedY;
      p.x += p.speedX;
      p.rotacion += p.rotSpeed;
      dibujarCorazon(p.x, p.y, p.size, p.rotacion, p.color, p.opacidad);
      if (p.y < -30) {
        particulas.splice(i, 1);
      }
    }

    requestAnimationFrame(animarCorazones);
  }

  function iniciarCorazonesFlotantes() {
    if (!canvas || reduceMotion) return;
    ajustarCanvas();
    animacionActiva = true;
    animarCorazones();
    window.addEventListener('resize', ajustarCanvas);
  }

  function lanzarConfeti() {
    if (reduceMotion) return;
    var colores = ['#ff8fab', '#ff6b9d', '#e8437a', '#ffd6e0', '#fff'];
    for (var i = 0; i < 48; i++) {
      (function (index) {
        setTimeout(function () {
          var pieza = document.createElement('span');
          pieza.className = 'confeti';
          pieza.style.left = Math.random() * 100 + 'vw';
          pieza.style.top = '-12px';
          pieza.style.width = Math.random() * 8 + 4 + 'px';
          pieza.style.height = Math.random() * 12 + 6 + 'px';
          pieza.style.background = colores[Math.floor(Math.random() * colores.length)];
          pieza.style.animationDuration = Math.random() * 2 + 2.5 + 's';
          document.body.appendChild(pieza);
          setTimeout(function () {
            pieza.remove();
          }, 5000);
        }, index * 25);
      })(i);
    }
  }

  function efectoEscritura(contenedor, texto, velocidad, callback) {
    if (!contenedor) return;
    var typed = contenedor.querySelector('.texto-typed') || contenedor.querySelector('.titulo-typed');
    if (!typed) return;

    contenedor.classList.remove('efecto-terminado');
    typed.textContent = '';
    var i = 0;

    function escribir() {
      if (i < texto.length) {
        typed.textContent += texto.charAt(i);
        i++;
        setTimeout(escribir, velocidad);
      } else {
        contenedor.classList.add('efecto-terminado');
        if (callback) callback();
      }
    }

    escribir();
  }

  function iniciarSecuenciaMensaje() {
    var titulo = document.getElementById('titulo-mensaje');
    if (!titulo) return;
    var textoTitulo = titulo.getAttribute('data-texto') || '';

    efectoEscritura(titulo, textoTitulo, 90, function () {
      setTimeout(function () {
        var textoMensaje = document.getElementById('texto-mensaje');
        efectoEscritura(textoMensaje, mensajeCompleto, 48, function () {
          if (contenedorBotones) {
            contenedorBotones.classList.add('visible');
          }
        });
      }, 400);
    });
  }

  if (btn && pantallaInicio && pantallaMensaje) {
    btn.addEventListener('click', function () {
      pantallaInicio.classList.add('oculta');
      pantallaInicio.setAttribute('aria-hidden', 'true');
      pantallaMensaje.classList.remove('oculta');
      pantallaMensaje.setAttribute('aria-hidden', 'false');

      if (cancionFondo) {
        cancionFondo.volume = 0.35;
        cancionFondo.play().catch(function () {});
      }

      lanzarConfeti();
      iniciarCorazonesFlotantes();
      iniciarSecuenciaMensaje();

      if (imagenMujer) {
        requestAnimationFrame(function () {
          requestAnimationFrame(function () {
            imagenMujer.classList.add('animar-entrada');
          });
        });
      }
    });
  }

  function abrirModal(id) {
    var modal = document.getElementById(id);
    if (!modal) return;
    modal.classList.remove('oculta');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function cerrarModal(id) {
    var modal = document.getElementById(id);
    if (!modal) return;
    modal.classList.add('oculta');
    modal.setAttribute('aria-hidden', 'true');

    var modalesAbiertos = document.querySelectorAll('.modal:not(.oculta)');
    if (modalesAbiertos.length === 0) {
      document.body.style.overflow = '';
    }
  }

  document.querySelectorAll('[data-cerrar]').forEach(function (el) {
    el.addEventListener('click', function () {
      cerrarModal(el.getAttribute('data-cerrar'));
    });
  });

  var btnCarta = document.getElementById('btn-carta');
  var btnPromesas = document.getElementById('btn-promesas');
  var btnFuturo = document.getElementById('btn-futuro');
  var btnVideo = document.getElementById('btn-video');
  var videoAmor = document.getElementById('video-amor');
  var videoAviso = document.getElementById('video-aviso');

  if (btnCarta) {
    btnCarta.addEventListener('click', function () {
      abrirModal('modal-carta');
    });
  }

  if (btnPromesas) {
    btnPromesas.addEventListener('click', function () {
      abrirModal('modal-promesas');
    });
  }

  if (btnFuturo) {
    btnFuturo.addEventListener('click', function () {
      abrirModal('modal-futuro');
    });
  }

  if (btnVideo) {
    btnVideo.addEventListener('click', function () {
      if (cancionFondo) {
        cancionFondo.pause();
      }
      abrirModal('modal-video');
      if (videoAmor) {
        videoAmor.play().catch(function () {
          if (videoAviso) {
            videoAviso.classList.add('visible');
          }
        });
      }
    });
  }

  if (videoAmor) {
    videoAmor.addEventListener('error', function () {
      if (videoAviso) {
        videoAviso.classList.add('visible');
      }
    });
  }

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      document.querySelectorAll('.modal:not(.oculta)').forEach(function (modal) {
        cerrarModal(modal.id);
        if (modal.id === 'modal-video' && videoAmor) {
          videoAmor.pause();
          if (cancionFondo) {
            cancionFondo.play().catch(function () {});
          }
        }
      });
    }
  });

  document.querySelectorAll('.modal__cerrar, .modal__overlay').forEach(function (el) {
    el.addEventListener('click', function () {
      var modal = el.closest('.modal');
      if (!modal) return;
      if (modal.id === 'modal-video' && videoAmor) {
        videoAmor.pause();
        if (cancionFondo) {
          cancionFondo.play().catch(function () {});
        }
      }
    });
  });
});
