document.addEventListener("DOMContentLoaded", () => {
  const projects = [
    {
      tag: "APLICACIÓN WEB · API OPEN-METEO",
      title: "Consulta del Clima (app-clima)",
      desc: "Aplicación web desarrollada con HTML5, CSS3 y JavaScript (fetch y async/await) para consultar el clima actual de cualquier ciudad en tiempo real usando la API pública de Open-Meteo.",
      img: "assets/img/app-clima.png",
      alt: "Vista previa de Consulta del Clima con Open-Meteo",
      urlLabel: "https://github.com/jgonsaza2017-oss/app-clima",
      repoUrl: "https://github.com/jgonsaza2017-oss/app-clima",
      stack: ["HTML5", "CSS3", "JavaScript", "Open-Meteo API", "Git & GitHub"]
    },
    {
      tag: "PROYECTO COHORTE 15 · AGENDA & DASHBOARD",
      title: "Planificador de Tareas (planificador-tareas)",
      desc: "Aplicación web interactiva para gestión y planificación de tareas de forma incremental en la Cohorte 15 de Generation Colombia, con agenda dual, métricas de avance y estados.",
      img: "assets/img/planificador-tareas.png",
      alt: "Vista previa del Planificador de Tareas",
      urlLabel: "https://github.com/jgonsaza2017-oss/planificador-tareas",
      repoUrl: "https://github.com/jgonsaza2017-oss/planificador-tareas",
      stack: ["HTML5", "CSS3", "JavaScript", "LocalStorage", "Git & GitHub"]
    },
    {
      tag: "APLICACIÓN WEB · API NASA",
      title: "Explorador APOD de la NASA",
      desc: "Aplicación web conectada a la API APOD de la NASA para consultar la imagen astronómica por fecha y gestionar favoritos en el navegador.",
      img: "assets/img/apod-nasa.png",
      alt: "Vista previa del Explorador APOD de la NASA",
      urlLabel: "https://jgonsaza2017-oss.github.io/laboratorio-apod-nasa/",
      repoUrl: "https://github.com/jgonsaza2017-oss/laboratorio-apod-nasa",
      stack: ["HTML5", "CSS3", "JavaScript", "Fetch API", "GitHub Pages"]
    },
    {
      tag: "SISTEMA DE AUDITORÍA · COHORTE 15",
      title: "HTE AuditPro (comite-htc)",
      desc: "Proyecto estructurado en módulos, pestañas y vistas de control con organización de ramas y respaldo de versiones en Git y GitHub.",
      img: "assets/img/comite-htc.png",
      alt: "Vista previa de HTE AuditPro",
      urlLabel: "https://github.com/jgonsaza2017-oss/comite-htc",
      repoUrl: "https://github.com/jgonsaza2017-oss/comite-htc",
      stack: ["HTML5", "CSS3", "JavaScript", "Arquitectura Modular", "Git & GitHub"]
    },
    {
      tag: "BLOG WEB · GENERATION CH15",
      title: "Colombia Viajera (BlogDeAgenciaDeViajes)",
      desc: "Sitio web de destinos turísticos de Colombia con navegación por secciones y tarjetas informativas desarrollado en trabajo colaborativo con Git.",
      img: "assets/img/colombia-viajera.png",
      alt: "Vista previa de Colombia Viajera",
      urlLabel: "https://github.com/jgonsaza2017-oss/BlogDeAgenciaDeViajes",
      repoUrl: "https://github.com/jgonsaza2017-oss/BlogDeAgenciaDeViajes",
      stack: ["HTML5", "CSS3", "JavaScript", "Git & GitHub"]
    },
    {
      tag: "PROYECTO FINAL EQUIPO 8 · FRONTEND",
      title: "Borovino (FrontEndProyectoFinalEquipo8)",
      desc: "Interfaz frontend desarrollada en equipo para catálogo de vinos y navegación por secciones con control de versiones en Git y GitHub.",
      img: "assets/img/borovino.png",
      alt: "Vista previa de Borovino",
      urlLabel: "https://github.com/soymichalle/FrontEndProyectoFinalEquipo8",
      repoUrl: "https://github.com/soymichalle/FrontEndProyectoFinalEquipo8",
      stack: ["HTML5", "CSS3", "JavaScript", "Git & GitHub"]
    }
  ];

  let currentIndex = 0;

  const imgEl = document.getElementById("project-img");
  const urlEl = document.getElementById("project-url");
  const tagEl = document.getElementById("project-tag");
  const titleEl = document.getElementById("project-title");
  const descEl = document.getElementById("project-desc");
  const stackEl = document.getElementById("project-stack");
  const repoLinkEl = document.getElementById("project-repo-link");
  const counterEl = document.getElementById("project-counter");
  const prevBtn = document.getElementById("prev-project");
  const nextBtn = document.getElementById("next-project");

  const formatNum = (num) => String(num).padStart(2, "0");

  function renderProject(index) {
    if (!imgEl || !titleEl) return;
    const project = projects[index];
    imgEl.src = project.img;
    imgEl.alt = project.alt;
    urlEl.textContent = project.urlLabel;
    tagEl.textContent = project.tag;
    titleEl.textContent = project.title;
    descEl.textContent = project.desc;
    repoLinkEl.href = project.repoUrl;

    imgEl.onerror = () => {
      console.error("No se encontró la imagen en:", project.img);
      urlEl.textContent = "ERROR DE RUTA -> " + project.img;
    };

    stackEl.innerHTML = project.stack
      .map((tech) => `<span class="tool-badge">${tech}</span>`)
      .join("");

    counterEl.textContent = `${formatNum(index + 1)} / ${formatNum(projects.length)}`;
  }

  if (prevBtn && nextBtn) {
    prevBtn.addEventListener("click", () => {
      currentIndex = (currentIndex - 1 + projects.length) % projects.length;
      renderProject(currentIndex);
    });

    nextBtn.addEventListener("click", () => {
      currentIndex = (currentIndex + 1) % projects.length;
      renderProject(currentIndex);
    });
  }

  renderProject(currentIndex);

  // Pasarela difuminada una a una
  const carouselEl = document.getElementById("pillars-carousel");
  if (carouselEl) {
    const slides = Array.from(carouselEl.querySelectorAll(".fade-slide"));
    const dots = Array.from(carouselEl.querySelectorAll(".carousel-dot"));
    let pillarIndex = 0;
    let timerId = null;
    const intervalMs = 4000;

    function setActivePillar(idx) {
      pillarIndex = (idx + slides.length) % slides.length;
      slides.forEach((slide, i) => {
        slide.classList.toggle("is-active", i === pillarIndex);
      });
      dots.forEach((dot, i) => {
        dot.classList.toggle("is-active", i === pillarIndex);
      });
    }

    function startAutoPlay() {
      stopAutoPlay();
      timerId = setInterval(() => {
        setActivePillar(pillarIndex + 1);
      }, intervalMs);
    }

    function stopAutoPlay() {
      if (timerId) {
        clearInterval(timerId);
        timerId = null;
      }
    }

    dots.forEach((dot) => {
      dot.addEventListener("click", () => {
        const targetIdx = Number(dot.dataset.slide);
        setActivePillar(targetIdx);
        startAutoPlay();
      });
    });

    carouselEl.addEventListener("mouseenter", stopAutoPlay);
    carouselEl.addEventListener("mouseleave", startAutoPlay);

    setActivePillar(0);
    startAutoPlay();
  }
});