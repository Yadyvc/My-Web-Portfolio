(function () {
  "use strict";

  const EMAIL = "ValentincabanYadielo@gmail.com";
  let currentLang = "en";
  let toastTimer;

  const translations = {
    en: {
      nav_experience: "Experience",
      nav_projects: "Projects",
      nav_skills: "Skills",
      nav_education: "Education",
      nav_contact: "Contact",
      hero_status: "Open to opportunities",
      hero_title: "Tulip Engineer · Information Systems",
      hero_summary:
        "I’m Yadiel, from Añasco, Puerto Rico. I work on turning paper-heavy manufacturing steps into clear digital workflows in Tulip. Outside of work, I build web projects to keep learning and make information easier to use.",
      btn_view_projects: "View Projects",
      btn_copy_email: "Copy Email",
      btn_copy_email_full: "Copy Email (ValentincabanYadielo@gmail.com)",
      bento1_label: "Based in",
      bento1_lang: "Spanish (native) · English (intermediate)",
      bento2_label: "Tools I use",
      bento3_label: "What I enjoy",
      bento3_value: "Making complicated processes easier to follow",
      bento3_note: "From a paper workflow to a useful tool",
      sec_experience: "Experience",
      exp1_role: "Tulip Engineer",
      exp1_date: "July 2026 – Present",
      exp1_b1:
        "Designed a system diagram and built Electronic Batch Records (eBRs) in Tulip for regulated purification and conjugation processes.",
      exp1_b2:
        "Turned paper SOPs into digital workflows using table queries, triggers, and expressions, with step checks, record history, and digital signatures.",
      exp1_b3:
        "Worked with operators, quality teams, and Tulip developers from requirements gathering through deployment.",
      exp2_role: "Web Development Intern",
      exp2_date: "Aug 2025 – Dec 2025",
      exp2_b1:
        "Maintained and updated university website content using WordPress for internal communications.",
      exp2_b2: "Managed databases and organized digital publishing workflows.",
      sec_projects: "Things I’ve built",
      proj1_type: "University project",
      proj1_title: "DulceMomentos E-Commerce Platform",
      proj1_desc:
        "Built a storefront and admin dashboard backed by PostgreSQL (Neon) to manage customer profiles, order status, and inventory.",
      proj1_detail:
        "Added separate customer and admin access, plus simple charts for viewing order activity.",
      proj2_type: "In progress",
      proj2_title: "Ticketing System (In-Progress)",
      proj2_desc:
        "Building a ticket tracker with Node.js and PostgreSQL to keep support requests organized from report to resolution.",
      proj3_type: "Practice projects",
      proj3_title: "Power BI & Financial Modeling Projects",
      proj3_desc:
        "Practiced building Power BI dashboards with Power Query and PostgreSQL data, and made Excel loan calculators and amortization schedules.",
      proj_view_repo: "View Repository",
      proj3_note: "More on my Google Sites portfolio",
      sec_skills: "Tools & skills",
      skill_cat_lang: "Digital manufacturing",
      skill_cat_backend: "Data",
      skill_cat_tools: "Web & IT tools",
      skill_cat_methods: "How I work",
      skill_note_heading: "What I bring to a project",
      skill_note:
        "At work, I talk with operators and quality teams, map the steps, then help turn the process into a clear Tulip workflow.",
      skill_note_2:
        "My web projects are where I keep practicing with JavaScript, Node.js, and PostgreSQL.",
      sec_education: "Education & Certifications",
      edu_label: "University degree",
      edu_degree: "B.S. in Information Systems",
      edu_date: "Graduated: May 2026",
      cert1_issuer: "Tulip Interfaces · Digital Manufacturing",
      cert2_issuer: "Artificial Intelligence & Applied Systems",
      cert3_issuer: "Modern JavaScript & Web Architecture",
      cert4_issuer: "Core 1 · IT Fundamentals",
      badge_certified: "Certified",
      badge_in_progress: "In progress",
      sec_contact: "Get in touch",
      contact_headline: "Have a project or a process to improve?",
      contact_sub:
        "I’m interested in digital manufacturing, information systems, and practical web projects. Send me a note or take a look at what I’m building on GitHub.",
      footer_note: "Made in Puerto Rico · Still learning, still building",
      toast_copied: "Email copied: ValentincabanYadielo@gmail.com",
      toast_copy_failed:
        "Could not copy the email. You can find it in the Contact section.",
      toast_lang: "Language switched to English",
    },
    es: {
      nav_experience: "Experiencia",
      nav_projects: "Proyectos",
      nav_skills: "Habilidades",
      nav_education: "Educación",
      nav_contact: "Contacto",
      hero_status: "Disponible para oportunidades",
      hero_title: "Ingeniero Tulip · Sistemas de Información",
      hero_summary:
        "Soy Yadiel, de Añasco, Puerto Rico. Trabajo convirtiendo pasos de manufactura que dependen del papel en flujos digitales claros en Tulip. Fuera del trabajo, hago proyectos web para seguir aprendiendo y facilitar el uso de la información.",
      btn_view_projects: "Ver proyectos",
      btn_copy_email: "Copiar correo",
      btn_copy_email_full: "Copiar correo (ValentincabanYadielo@gmail.com)",
      bento1_label: "Ubicación",
      bento1_lang: "Español (nativo) · Inglés (intermedio)",
      bento2_label: "Herramientas que uso",
      bento3_label: "Lo que disfruto",
      bento3_value:
        "Hacer que los procesos complicados sean más fáciles de seguir",
      bento3_note: "De un proceso en papel a una herramienta útil",
      sec_experience: "Experiencia",
      exp1_role: "Ingeniero Tulip",
      exp1_date: "Julio 2026 – Presente",
      exp1_b1:
        "Diseñé un diagrama de sistema y creé Electronic Batch Records (eBRs) en Tulip para procesos regulados de purificación y conjugación.",
      exp1_b2:
        "Convertí SOPs en papel en flujos digitales usando consultas, triggers y expresiones, con verificación de pasos, historial y firmas digitales.",
      exp1_b3:
        "Colaboré con operadores, equipos de calidad y desarrolladores de Tulip desde la recopilación de requisitos hasta el despliegue.",
      exp2_role: "Practicante de desarrollo web",
      exp2_date: "Ago 2025 – Dic 2025",
      exp2_b1:
        "Mantuve y actualicé el contenido web universitario en WordPress para comunicaciones internas.",
      exp2_b2:
        "Administré bases de datos y organicé flujos de publicación digital.",
      sec_projects: "Lo que he creado",
      proj1_type: "Proyecto universitario",
      proj1_title: "Plataforma de comercio electrónico DulceMomentos",
      proj1_desc:
        "Creé una tienda en línea y un panel administrativo conectados a PostgreSQL (Neon) para manejar perfiles, pedidos e inventario.",
      proj1_detail:
        "Añadí accesos separados para clientes y administradores, además de gráficos sencillos para ver la actividad de pedidos.",
      proj2_type: "En progreso",
      proj2_title: "Sistema de tickets (en progreso)",
      proj2_desc:
        "Estoy creando un sistema de tickets con Node.js y PostgreSQL para organizar solicitudes de soporte desde que se reportan hasta que se resuelven.",
      proj3_type: "Proyectos de práctica",
      proj3_title: "Proyectos de Power BI y modelado financiero",
      proj3_desc:
        "Practiqué creando dashboards en Power BI con Power Query y datos de PostgreSQL, además de calculadoras de préstamos y tablas de amortización en Excel.",
      proj_view_repo: "Ver repositorio",
      proj3_note: "Más en mi portafolio de Google Sites",
      sec_skills: "Herramientas y habilidades",
      skill_cat_lang: "Manufactura digital",
      skill_cat_backend: "Datos",
      skill_cat_tools: "Herramientas web y de TI",
      skill_cat_methods: "Cómo trabajo",
      skill_note_heading: "Lo que aporto a un proyecto",
      skill_note:
        "En el trabajo, converso con operadores y equipos de calidad, mapeo los pasos y ayudo a convertir el proceso en un flujo claro en Tulip.",
      skill_note_2:
        "En mis proyectos web sigo practicando con JavaScript, Node.js y PostgreSQL.",
      sec_education: "Educación y certificaciones",
      edu_label: "Grado universitario",
      edu_degree: "Bachillerato en Sistemas de Información",
      edu_date: "Graduado: Mayo 2026",
      cert1_issuer: "Tulip Interfaces · Manufactura digital",
      cert2_issuer: "Inteligencia artificial y sistemas aplicados",
      cert3_issuer: "JavaScript moderno y arquitectura web",
      cert4_issuer: "Core 1 · Fundamentos de TI",
      badge_certified: "Certificado",
      badge_in_progress: "En progreso",
      sec_contact: "Contacto",
      contact_headline: "¿Tienes un proyecto o un proceso que mejorar?",
      contact_sub:
        "Me interesan la manufactura digital, los sistemas de información y los proyectos web prácticos. Escríbeme o mira lo que estoy creando en GitHub.",
      footer_note: "Hecho en Puerto Rico · Sigo aprendiendo y creando",
      toast_copied: "Correo copiado: ValentincabanYadielo@gmail.com",
      toast_copy_failed:
        "No se pudo copiar el correo. Puedes encontrarlo en la sección de contacto.",
      toast_lang: "Idioma cambiado a Español",
    },
  };

  const htmlEl = document.documentElement;
  const langToggleBtn = document.getElementById("language-toggle");
  const toastEl = document.getElementById("notification-toast");
  const backToTopBtn = document.getElementById("back-to-top");

  function showToast(message) {
    toastEl.textContent = message;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toastEl.classList.remove("show");
    }, 2800);
  }

  async function copyEmailToClipboard() {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(EMAIL);
      } else {
        const tempInput = document.createElement("textarea");
        tempInput.value = EMAIL;
        tempInput.setAttribute("readonly", "");
        tempInput.style.position = "fixed";
        tempInput.style.opacity = "0";
        document.body.appendChild(tempInput);

        try {
          tempInput.select();
          if (!document.execCommand("copy")) {
            throw new Error("Clipboard copy command was rejected.");
          }
        } finally {
          document.body.removeChild(tempInput);
        }
      }

      showToast(translations[currentLang].toast_copied);
    } catch (error) {
      console.error("Could not copy email to clipboard.", error);
      showToast(translations[currentLang].toast_copy_failed);
    }
  }

  function updateLanguage() {
    htmlEl.setAttribute("lang", currentLang);
    document.querySelectorAll("[data-i18n]").forEach(function (element) {
      const key = element.getAttribute("data-i18n");
      const translation = translations[currentLang][key];
      if (translation !== undefined) {
        element.textContent = translation;
      }
    });
    langToggleBtn.textContent = currentLang === "en" ? "ES" : "EN";
  }

  langToggleBtn.addEventListener("click", function () {
    currentLang = currentLang === "en" ? "es" : "en";
    updateLanguage();
    showToast(translations[currentLang].toast_lang);
  });

  document.querySelectorAll(".copy-email-btn").forEach(function (button) {
    button.addEventListener("click", copyEmailToClipboard);
  });

  backToTopBtn.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  window.addEventListener(
    "scroll",
    function () {
      backToTopBtn.classList.toggle("visible", window.scrollY > 320);
    },
    { passive: true },
  );

  updateLanguage();
})();
