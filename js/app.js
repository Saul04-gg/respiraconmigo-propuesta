/* ==========================================================================
   Clínica Respira Conmigo · MedicAer Canarias
   Router, renderizado de vistas y catálogo informativo interactivo
   ========================================================================== */

(function () {
  const appView = document.getElementById("app-view");
  const header = document.getElementById("site-header");
  const mobileDrawer = document.getElementById("mobile-drawer");
  const mobileToggle = document.getElementById("mobile-toggle");
  const mobileClose = document.getElementById("mobile-close");

  // Modals
  const productModal = document.getElementById("product-modal");
  const consultModal = document.getElementById("consult-modal");
  const lightboxModal = document.getElementById("lightbox-modal");

  const WHATSAPP_BASE = "https://api.whatsapp.com/send?phone=34680968442&text=";

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function getCategoryLabel(catId) {
    const found = (window.CATALOG_CATEGORIES || []).find((c) => c.id === catId);
    return found ? found.label : "MedicAer";
  }

  function arrowSvg() { return ""; }

  function chevronSvg() {
    return `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>`;
  }

  function fallbackIconSvg() {
    return `<div class="product-img-fallback" aria-hidden="true">
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
        <path d="M12 22c4-4 6-7.5 6-11a6 6 0 1 0-12 0c0 3.5 2 7 6 11z"/>
        <circle cx="12" cy="11" r="2"/>
      </svg>
    </div>`;
  }

  // ========================================================================
  // Product Card Builder (Shared by Home Preview & Full Catalog)
  // ========================================================================
  function renderProductCard(p) {
    const imgHtml = p.images && p.images.length
      ? `<img src="${escapeHtml(p.images[0])}" alt="${escapeHtml(p.name)}" loading="lazy" />`
      : fallbackIconSvg();
    const catLabel = getCategoryLabel(p.category);
    const varBadge = p.variants && p.variants.length
      ? `<span class="product-variants-count">${p.variants.length} opciones</span>`
      : `<span class="product-variants-count">Información y asesoramiento</span>`;

    return `
      <article class="product-card" data-product-id="${escapeHtml(p.id)}">
        <div class="product-card-img" data-open-product="${escapeHtml(p.id)}" role="button" tabindex="0" aria-label="Ver ficha de ${escapeHtml(p.name)}">
          <span class="product-cat-pill">${escapeHtml(catLabel)}</span>
          ${imgHtml}
        </div>
        <div class="product-card-body">
          <h3 class="product-card-title" data-open-product="${escapeHtml(p.id)}">${escapeHtml(p.name)}</h3>
          <p class="product-card-summary">${escapeHtml(p.summary)}</p>
          <div class="product-card-meta">
            <span class="product-price">${escapeHtml(p.price_display)}</span>
            ${varBadge}
          </div>
          <div class="product-card-actions">
            <button type="button" class="btn btn-medicaer" data-consult-product="${escapeHtml(p.id)}" data-consult-intent="disponibilidad">Consultar disponibilidad</button>
            <button type="button" class="btn btn-outline-medicaer" data-open-product="${escapeHtml(p.id)}" title="Ver ficha completa">Ficha</button>
          </div>
        </div>
      </article>
    `;
  }

  // ========================================================================
  // HOME VIEW (12 Bloques del Plan Maestro + Textos Definitivos Sección 25)
  // ========================================================================
  function renderHome() {
    const featuredProducts = (window.CATALOG_PRODUCTS || []).filter((p) => p.featured).slice(0, 4);
    const galleryPreview = (window.CLINIC_GALLERY || []).slice(0, 4);

    return `
      <div class="home-editorial">
      <!-- BLOQUE 1: ENTRADA DUAL -->
      <section class="hero-dual">
        <div class="container">
          <div class="hero-editorial-grid"><div class="hero-top-intro">
            <div class="hero-pill-location">
              <span class="hero-pill-dot" aria-hidden="true"></span>
              <span>Santa Cruz de Tenerife</span>
            </div>
            <span class="hero-kicker">Cuidamos tu forma de respirar</span><h1 class="hero-main-title">Respirar bien<br><strong>lo cambia todo.</strong></h1>
            <p class="hero-main-subtitle">
              En Tenerife, dos áreas especializadas para acompañarte en el cuidado de tu respiración. Atención individualizada para bebés, niños y adultos.
            </p>
          </div>

          <div class="hero-image-composition">
            <img class="breath-drawing" src="assets/brand/trazo-respiracion.svg" alt="" aria-hidden="true">
            <figure class="hero-real-photo"><img src="assets/clinic/sala-tratamiento-1.jpg" alt="Sala de tratamiento de Clínica Respira Conmigo" width="1500" height="1194" fetchpriority="high"><figcaption>Un espacio para cuidarte, en Tenerife.</figcaption></figure>
            <figure class="hero-detail-photo"><img src="assets/clinic/sala-consulta.jpg" alt="Espacio de valoración respiratoria de la clínica" width="600" height="600"><figcaption>Primero, te escuchamos.</figcaption></figure>
            <a class="hero-photo-caption" href="#/la-clinica">Dentro de nuestra clínica</a>
          </div></div>
          <div class="dual-portal-grid">
            <!-- Acceso Clínica Respira Conmigo -->
            <article class="portal-card portal-card-clinical">
              <div>
                <div class="portal-brand-row">
                  <img src="assets/brand/logo-respira-conmigo.png" alt="Clínica Respira Conmigo" class="portal-logo-rc" />
                  <span class="badge badge-clinical">Área Clínica</span>
                </div>
                <h2>Clínica Respira Conmigo</h2>
                <p>
                  Fisioterapia respiratoria para bebés, niños y adultos. Valoramos, tratamos y entrenamos contigo.
                </p>
                <div class="portal-highlights">
                  <span class="portal-chip">Pediatría y bebés</span>
                  <span class="portal-chip">Adultos y EPOC</span>
                  <span class="portal-chip">Vía aérea superior</span>
                  <span class="portal-chip">PIM / PEM y ejercicio</span>
                </div>
              </div>
              <div class="portal-actions">
                <button type="button" class="btn btn-primary btn-lg" data-open-consult="cita">Pedir cita</button>
                <a href="#/fisioterapia-respiratoria-tenerife" class="btn btn-outline-primary">Explorar área clínica</a>
              </div>
            </article>

            <!-- Acceso MedicAer Canarias -->
            <article class="portal-card portal-card-medicaer">
              <div>
                <div class="portal-brand-row">
                  <img src="assets/brand/logo-medicaer.png" alt="MedicAer Tecnología Respiratoria" class="portal-logo-ma" />
                  <span class="badge badge-medicaer">Sueño y dispositivos</span>
                </div>
                <h2>MedicAer Canarias</h2>
                <p>
                  Sueño, CPAP y dispositivos respiratorios. Te acompañamos para encontrar la solución adecuada.
                </p>
                <div class="portal-highlights">
                  <span class="portal-chip">Sueño y CPAP</span>
                  <span class="portal-chip">Alquiler AutoCPAP</span>
                  <span class="portal-chip">Mascarillas y filtros</span>
                  <span class="portal-chip">Catálogo informativo</span>
                </div>
              </div>
              <div class="portal-actions">
                <a href="#/medicaer" class="btn btn-medicaer btn-lg">Conocer MedicAer</a>
                <a href="#/catalogo" class="btn btn-outline-medicaer">Explorar catálogo</a>
              </div>
            </article>
          </div>
        </div>
      </section>

      <!-- BLOQUE 2: MÉTODO -->
      <section class="section section-lavender method-editorial">
        <div class="container">
          <div class="section-header centered">
            <span class="eyebrow">Nuestro Método Clínico</span>
            <h2 class="section-title">Respirar es mucho más que mover aire.</h2>
            <p class="section-lead">
              La valoración precede siempre a la técnica, al ejercicio y al uso de dispositivos. Comprender qué ocurre nos permite establecer objetivos realistas y decidir qué puede aportar realmente la fisioterapia respiratoria.
            </p>
            <figure class="method-photo"><img src="assets/clinic/sala-consulta.jpg" alt="Sala de valoración de Clínica Respira Conmigo" loading="lazy"><figcaption>El punto de partida: conocer qué necesitas.</figcaption></figure>
          </div>
          <div class="method-strip">
            <div class="method-step">
              <div class="method-num">01</div>
              <h3>Valoramos</h3>
              <p>Escuchamos qué te preocupa y revisamos síntomas y antecedentes. Exploramos tu respiración según tus necesidades.</p><p class="method-example">Por ejemplo, conocer cómo te encuentras al caminar o cómo manejas las secreciones.</p>
            </div>
            <div class="method-step">
              <div class="method-num">02</div>
              <h3>Tratamos</h3>
              <p>Elegimos las técnicas según la valoración, tu edad y tu situación. No todas las personas necesitan el mismo tratamiento.</p><p class="method-example">El tratamiento se adapta también a bebés y niños, cuando existe indicación.</p>
            </div>
            <div class="method-step">
              <div class="method-num">03</div>
              <h3>Entrenamos</h3>
              <p>Cuando está indicado, incorporamos entrenamiento respiratorio y ejercicio adaptado, con una progresión individualizada.</p><p class="method-example">La fuerza respiratoria puede medirse antes de decidir si necesitas un dispositivo.</p>
            </div>
            <div class="method-step">
              <div class="method-num">04</div>
              <h3>Reevaluamos</h3>
              <p>Revisamos tu evolución y ajustamos el plan. Te enseñamos pautas para que ganes autonomía en tu día a día.</p><p class="method-example">La frecuencia de las sesiones depende de tus objetivos y de la respuesta al tratamiento.</p>
            </div>
          </div>
          <div class="first-visit-note"><strong>¿Qué ocurre en la primera valoración?</strong><p>Revisamos tus síntomas, antecedentes y objetivos. Según el caso, valoramos la respiración, la tos, la fuerza muscular o la tolerancia al esfuerzo. Después te explicamos el siguiente paso.</p><a href="#/fisioterapia-respiratoria-tenerife">Conocer la valoración respiratoria</a></div>
        </div>
      </section>

      <!-- BLOQUE 3: ÁREAS CLÍNICAS -->
      <section class="section specialties-editorial">
        <div class="container">
          <div class="section-header">
            <span class="eyebrow">Especialidades Respira Conmigo</span>
            <h2 class="section-title">Áreas de atención clínica</h2>
            <p class="section-lead">Abordaje especializado en Santa Cruz de Tenerife para cada etapa vital y necesidad respiratoria.</p>
          </div>
          <div class="clinical-grid">
            <a href="#/pediatria" class="clinical-card">
              <div class="clinical-card-media">
                <img src="assets/clinic/pediatria-bebes.jpg" alt="Fisioterapia respiratoria pediátrica" loading="lazy" />
              </div>
              <div class="clinical-card-body">
                <h3>Pediatría y Prematuridad</h3>
                <p>Bebés, niños y adolescentes. Secreciones, procesos recurrentes, prematuridad y educación familiar. No todos los catarros requieren tratamiento.</p>
                <span class="card-link-arrow">Ver Pediatría ${arrowSvg()}</span>
              </div>
            </a>

            <a href="#/adultos" class="clinical-card">
              <div class="clinical-card-media">
                <img src="assets/clinic/adultos-caminata.jpg" alt="Fisioterapia respiratoria en adultos" loading="lazy" />
              </div>
              <div class="clinical-card-body">
                <h3>Adultos y Readaptación</h3>
                <p>EPOC, asma, enfermedad intersticial, patología neuromuscular, disnea y secuelas tras neumonía u hospitalización.</p>
                <span class="card-link-arrow">Ver Adultos ${arrowSvg()}</span>
              </div>
            </a>

            <a href="#/bronquiectasias" class="clinical-card">
              <div class="clinical-card-media">
                <img src="assets/clinic/sala-tratamiento-2.jpg" alt="Manejo de secreciones y bronquiectasias" loading="lazy" />
              </div>
              <div class="clinical-card-body">
                <h3>Bronquiectasias</h3>
                <p>Técnicas de aclaramiento (drenaje autógeno, ELTGOL, huffing), dispositivos OPEP indicados y educación para tu autonomía.</p>
                <span class="card-link-arrow">Ver Bronquiectasias ${arrowSvg()}</span>
              </div>
            </a>

            <a href="#/via-aerea-superior" class="clinical-card">
              <div class="clinical-card-media">
                <img src="assets/clinic/pediatria-nebulizaciones.jpg" alt="Vía aérea superior e higiene nasal" loading="lazy" />
              </div>
              <div class="clinical-card-body">
                <h3>Vía Aérea Superior</h3>
                <p>Rinitis, sinusitis, congestión u obstrucción nasal. Higiene nasal adaptada, aerosolterapia y coordinación con ORL o Alergología.</p>
                <span class="card-link-arrow">Ver Vía Aérea Superior ${arrowSvg()}</span>
              </div>
            </a>

            <a href="#/musculatura-respiratoria" class="clinical-card">
              <div class="clinical-card-media">
                <img src="assets/clinic/tecnologia-respiratoria.jpg" alt="Medición PIM y PEM" loading="lazy" />
              </div>
              <div class="clinical-card-body">
                <h3>Musculatura Respiratoria</h3>
                <p>Medición de fuerza inspiratoria y espiratoria (PIM y PEM) para prescribir cargas individualizadas y reevaluar el progreso.</p>
                <span class="card-link-arrow">Ver Musculatura (PIM/PEM) ${arrowSvg()}</span>
              </div>
            </a>

            <a href="#/prehabilitacion" class="clinical-card">
              <div class="clinical-card-media">
                <img src="assets/clinic/instalaciones-equipo.jpg" alt="Prehabilitación quirúrgica y oncología" loading="lazy" />
              </div>
              <div class="clinical-card-body">
                <h3>Prehabilitación y Oncología</h3>
                <p>Preparación antes de cirugía torácica o abdominal y recuperación funcional postoperatoria o tras tratamientos oncológicos.</p>
                <span class="card-link-arrow">Ver Prehabilitación ${arrowSvg()}</span>
              </div>
            </a>
          </div>
        </div>
      </section>

      <!-- BLOQUE 4: EJERCICIO ADAPTADO -->
      <section class="section section-lavender">
        <div class="container">
          <div class="split-feature">
            <div>
              <span class="eyebrow">Rehabilitación Pulmonar y Ejercicio</span>
              <h2 class="section-title">Ejercicio adaptado y monitorizado</h2>
              <p>
                Programas individualizados, progresivos y monitorizados para mejorar la fuerza, la resistencia y la seguridad al esfuerzo, con opciones individuales o en grupos reducidos tras valoración previa.
              </p>
              <blockquote class="split-quote">
                “No se trata solo de hacer ejercicio. Se trata de saber qué ejercicio necesita cada persona, cuánto y cómo progresarlo.”
              </blockquote>
              <div class="metric-pills">
                <span class="metric-pill">Control de saturación (SpO₂)</span>
                <span class="metric-pill">Frecuencia cardiaca</span>
                <span class="metric-pill">Escala de disnea y fatiga</span>
                <span class="metric-pill">Tolerancia al esfuerzo</span>
              </div>
              <div class="portal-actions">
                <a href="#/ejercicio-adaptado" class="btn btn-primary">Consultar programas</a>
                <button type="button" class="btn btn-outline-primary" data-open-consult="cita">Solicitar valoración</button>
              </div>
            </div>
            <div class="split-media">
              <div class="split-media-frame">
                <img src="assets/clinic/ejercicio-esfuerzo.jpg" alt="Ejercicio adaptado y monitorizado en Clínica Respira Conmigo" loading="lazy" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- BLOQUE 5: ISABEL ZALDÚA PONCE -->
      <section class="section">
        <div class="container">
          <div class="split-feature reversed">
            <div>
              <span class="eyebrow">Dirección Clínica</span>
              <h2 class="section-title">Más de 20 años dedicados a la Fisioterapia Respiratoria</h2>
              <p>
                <strong>Isabel Zaldúa Ponce</strong> es enfermera y fisioterapeuta respiratoria, directora de Clínica Respira Conmigo. Su forma de trabajar une experiencia clínica en bebés, niños y adultos con la docencia sanitaria, partiendo siempre de la valoración y el razonamiento clínico.
              </p>
              <div class="isabel-badges">
                <div class="isabel-badge-card">
                  <strong>Universidad Europea de Canarias</strong>
                  <span>Tutora de prácticas clínicas del Grado en Fisioterapia</span>
                </div>
                <div class="isabel-badge-card">
                  <strong>Beca SEPAR Solidaria 2014</strong>
                  <span>Participación docente en Nicaragua con sanitarios</span>
                </div>
                <div class="isabel-badge-card">
                  <strong>Docencia Sanitaria</strong>
                  <span>Actividades en SCS, Atención Primaria, Colegio y ESSSCAN</span>
                </div>
                <div class="isabel-badge-card">
                  <strong>Atención Integral</strong>
                  <span>Pediatría, crónicos, vía aérea, cirugía y readaptación</span>
                </div>
              </div>
              <div class="portal-actions">
                <a href="#/isabel-zaldua" class="btn btn-primary">Conocer mi trayectoria</a>
                <button type="button" class="btn btn-outline-primary" data-open-consult="cita">Pedir cita con la clínica</button>
              </div>
            </div>
            <div class="split-media">
              <div class="split-media-frame">
                <img src="assets/clinic/isabel-zaldua.jpg" alt="Isabel Zaldúa Ponce y equipo en Clínica Respira Conmigo" loading="lazy" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- BLOQUE 6: LA CLÍNICA -->
      <section class="section section-lavender gallery-editorial">
        <div class="container">
          <div class="medicaer-header-flex">
            <div>
              <span class="eyebrow">Instalaciones en Santa Cruz de Tenerife</span>
              <h2 class="section-title">Una clínica pensada para cuidar la respiración</h2>
              <p class="section-lead">“Primero valoramos. Después decidimos qué necesitamos.”</p>
            </div>
            <a href="#/la-clinica" class="btn btn-outline-primary">Ver todas las instalaciones</a>
          </div>
          <div class="clinic-gallery-grid">
            ${galleryPreview.map((g) => `
              <button type="button" class="gallery-tile" data-lightbox-src="${escapeHtml(g.src)}" data-lightbox-cap="${escapeHtml(g.title + " — " + g.caption)}">
                <img src="${escapeHtml(g.src)}" alt="${escapeHtml(g.title)}" loading="lazy" />
                <div class="gallery-tile-cap">
                  <strong>${escapeHtml(g.title)}</strong>
                  <span>${escapeHtml(g.caption)}</span>
                </div>
              </button>
            `).join("")}
          </div>
        </div>
      </section>

      <!-- BLOQUE 7: FOTOBIOMODULACIÓN -->
      <section class="section">
        <div class="container">
          <div class="complementary-banner">
            <div>
              <span class="eyebrow">Recurso Terapéutico Seleccionado</span>
              <h2 class="section-title">Fotobiomodulación: una herramienta complementaria</h2>
              <p>
                La fotobiomodulación de baja intensidad puede formar parte de un plan terapéutico individualizado en casos seleccionados, tras valoración clínica y revisando evidencia y contraindicaciones. No sustituye el diagnóstico ni el tratamiento médico.
              </p>
              <div class="complementary-tags">
                <span>Rinitis y sinusitis seleccionadas</span>
                <span>Cicatrices tras cirugía torácica</span>
                <span>Dolor y sensibilidad postquirúrgica</span>
                <span>Recuperación funcional tisular</span>
              </div>
              <a href="#/fotobiomodulacion" class="btn btn-outline-primary">Consultar indicación</a>
            </div>
            <div class="complementary-aside">
              <p style="font-weight:700; color:var(--rc-primary-dark); margin-bottom:0.45rem;">Criterio clínico ante todo</p>
              <p style="font-size:0.92rem; color:var(--ink-secondary); margin:0;">
                “La tecnología es una herramienta. La valoración clínica sigue siendo lo más importante.”
              </p>
            </div>
          </div>
        </div>
      </section>

      <!-- BLOQUE 8 & 9: MEDICAER + CATÁLOGO PREVIEW -->
      <section class="section section-ice medicaer-editorial">
        <div class="container">
          <div class="medicaer-header-flex">
            <div>
              <div class="medicaer-logo-box">
                <img src="assets/brand/logo-medicaer.png" alt="MedicAer Canarias" />
                <span class="badge badge-medicaer">Sueño y cuidado respiratorio</span>
              </div>
              <h2 class="section-title">Sueño, CPAP y soluciones respiratorias</h2>
              <p class="section-lead">
                Te orientamos en la elección, adaptación y cuidado de equipos, mascarillas y dispositivos. Explora el catálogo y consúltanos qué necesitas.
              </p>
            </div>
            <div class="portal-actions">
              <a href="#/medicaer" class="btn btn-medicaer">Conocer MedicAer</a>
              <button type="button" class="btn btn-outline-medicaer" data-open-consult="medicaer">Solicitar asesoramiento</button>
            </div>
          </div>

          <div class="medicaer-access-grid">
            <a href="#/medicaer" class="medicaer-tile">
              <div>
                <h3>Sueño y CPAP</h3>
                <p>Acompañamiento en adaptación a CPAP/AutoCPAP, ajuste de mascarilla, fugas, sequedad y confort nocturno.</p>
              </div>
              <span class="medicaer-tile-link">Solicitar asesoramiento</span>
            </a>
            <a href="#/alquiler-autocpap" class="medicaer-tile">
              <div>
                <h3>Alquiler AutoCPAP</h3>
                <p>Solución temporal sujeta a disponibilidad y prescripción médica. Consulta duración, inclusiones y condiciones.</p>
              </div>
              <span class="medicaer-tile-link">Consultar disponibilidad</span>
            </a>
            <a href="#/catalogo?cat=sueno-cpap" class="medicaer-tile">
              <div>
                <h3>Mascarillas, filtros y circuitos</h3>
                <p>Interfaces nasales y oronasales, arneses, almohadillas, humidificadores y filtros compatibles.</p>
              </div>
              <span class="medicaer-tile-link">Ver referencias CPAP</span>
            </a>
            <a href="#/catalogo?cat=musculatura" class="medicaer-tile">
              <div>
                <h3>Dispositivos de entrenamiento y OPEP</h3>
                <p>POWERbreathe, EX1-EMT, Shaker, Flow-Ball y nebulización PARI Sinus seleccionados con criterio.</p>
              </div>
              <span class="medicaer-tile-link">Explorar dispositivos</span>
            </a>
            <a href="#/medicaer#servicios-medicaer" class="medicaer-tile">
              <div>
                <h3>Poligrafía y MedicAer Care</h3>
                <p>Estudio respiratorio del sueño domiciliario y seguimiento continuo del estado de tu equipo CPAP.</p>
              </div>
              <span class="medicaer-tile-link">Consultar servicios</span>
            </a>
            <a href="#/catalogo" class="medicaer-tile">
              <div>
                <h3>Catálogo completo MedicAer</h3>
                <p>Consulta las ${(window.CATALOG_PRODUCTS || []).length} referencias oficiales con ficha técnica e información de compatibilidad.</p>
              </div>
              <span class="medicaer-tile-link">Abrir catálogo completo</span>
            </a>
          </div>

          <div class="catalog-notice-strip">
            <div>
              <strong>Antes de elegir:</strong> “No todos los dispositivos respiratorios son adecuados para todas las personas. Si tienes dudas, podemos orientarte antes de elegir.”
            </div>
            <a href="#/catalogo" class="btn btn-medicaer btn-sm">Ver todo el catálogo</a>
          </div>

          <div class="catalog-grid">
            ${featuredProducts.map(renderProductCard).join("")}
          </div>
        </div>
      </section>

      <!-- BLOQUE 10: CÓMO EMPEZAMOS -->
      <section class="section">
        <div class="container">
          <div class="section-header centered">
            <span class="eyebrow">Primera Consulta</span>
            <h2 class="section-title">Cómo empezamos</h2>
            <p class="section-lead">Cuatro pasos claros para orientar tu consulta y ofrecerte la respuesta más adecuada.</p>
          </div>
          <div class="onboarding-flow">
            <div class="flow-card">
              <div class="flow-step-tag">Paso 1</div>
              <h3>Valoración</h3>
              <p>Escuchamos tus síntomas, antecedentes y pruebas previas, y realizamos la exploración respiratoria necesaria.</p>
            </div>
            <div class="flow-card">
              <div class="flow-step-tag">Paso 2</div>
              <h3>Objetivos</h3>
              <p>Definimos metas realistas y decidimos si conviene fisioterapia, ejercicio, un dispositivo o coordinación médica.</p>
            </div>
            <div class="flow-card">
              <div class="flow-step-tag">Paso 3</div>
              <h3>Tratamiento</h3>
              <p>Aplicamos las técnicas adaptadas y te enseñamos pautas prácticas y seguras para tu día a día.</p>
            </div>
            <div class="flow-card">
              <div class="flow-step-tag">Paso 4</div>
              <h3>Seguimiento</h3>
              <p>Reevaluamos tu evolución y ajustamos el plan o el dispositivo según tu respuesta clínica.</p>
            </div>
          </div>
        </div>
      </section>

      <!-- BLOQUE 11: RECURSOS EDUCATIVOS -->
      <section class="section section-lavender resources-editorial">
        <div class="container">
          <div class="medicaer-header-flex">
            <div>
              <span class="eyebrow">Guías Prácticas</span>
              <h2 class="section-title">Recursos para cuidar tu respiración</h2>
              <p class="section-lead">Contenidos claros sobre pediatría, vía aérea superior, bronquiectasias, musculatura, cirugía y sueño.</p>
            </div>
            <a href="#/recursos" class="btn btn-outline-primary">Ver todos los recursos</a>
          </div>
          <div class="resources-grid">
            ${(window.EDUCATIONAL_RESOURCES || []).slice(0, 6).map((r) => `
              <article class="resource-card">
                <div>
                  <div class="resource-topic">${escapeHtml(r.topic)}</div>
                  <h3>${escapeHtml(r.title)}</h3>
                  <p>${escapeHtml(r.excerpt)}</p>
                </div>
                <a href="#/recursos?art=${escapeHtml(r.id)}" class="card-link-arrow">Leer artículo ${arrowSvg()}</a>
              </article>
            `).join("")}
          </div>
        </div>
      </section>

      <!-- BLOQUE 12: REPUTACIÓN, FAQS Y CIERRE -->
      <section class="section">
        <div class="container">
          <div class="section-header centered">
            <span class="eyebrow">Confianza y Preguntas Frecuentes</span>
            <h2 class="section-title">Lo que opinan nuestros pacientes</h2>
          </div>

          <div class="reviews-invitation"><p>Descubre las experiencias que nuestros pacientes comparten en Google.</p><a class="btn btn-outline-primary" href="https://www.google.com/maps/search/?api=1&query=Clinica+Respira+Conmigo+Santa+Cruz+de+Tenerife" target="_blank" rel="noopener">Ver opiniones en Google</a></div>

          <div class="section-header centered" style="margin-top:2rem;">
            <span class="eyebrow">Dudas habituales</span>
            <h2 class="section-title">Preguntas frecuentes</h2>
          </div>

          <div class="faq-list" id="home-faq-list">
            ${(window.FAQS_DATA || []).map((f, idx) => `
              <div class="faq-item ${idx === 0 ? "open" : ""}">
                <button type="button" class="faq-trigger" aria-expanded="${idx === 0 ? "true" : "false"}">
                  <span>${escapeHtml(f.q)}</span>
                  ${chevronSvg()}
                </button>
                <div class="faq-panel">${escapeHtml(f.a)}</div>
              </div>
            `).join("")}
          </div>

          <div class="closing-cta-box" style="margin-top:3.5rem;">
            <h2>Respirar bien lo cambia todo. Respira Conmigo.</h2>
            <p>
              Si necesitas fisioterapia respiratoria en Tenerife, solicita una valoración. Si buscas orientación sobre sueño, CPAP o un dispositivo del catálogo, contacta con MedicAer.
            </p>
            <div class="closing-actions">
              <button type="button" class="btn btn-primary btn-lg" data-open-consult="cita">Pedir cita clínica</button>
              <button type="button" class="btn btn-medicaer btn-lg" data-open-consult="medicaer">Contactar con MedicAer</button>
              <a href="tel:680968442" class="btn btn-outline-light btn-lg">Llamar al 680 968 442</a>
            </div>
          </div>
        </div>
      </section>
      </div>
    `;
  }

  // ========================================================================
  // CLINICAL SUBPAGE VIEW
  // ========================================================================
  function renderClinicalPage(route) {
    const page = window.CLINICAL_PAGES[route];
    if (!page) return renderHome();

    const pimPemHtml = page.showPimPemWidget ? `
      <div class="pim-pem-widget">
        <span class="eyebrow">Explicador Interactivo</span>
        <h3 style="margin-bottom:0.65rem;">¿Qué medimos antes de entrenar?</h3>
        <div class="pim-tabs" role="tablist">
          <button type="button" class="pim-tab active" data-pim-panel="pim">PIM · Fuerza Inspiratoria</button>
          <button type="button" class="pim-tab" data-pim-panel="pem">PEM · Fuerza Espiratoria</button>
          <button type="button" class="pim-tab" data-pim-panel="carga">Cargas Individualizadas</button>
        </div>
        <div id="pim-panel-body">
          <p style="margin:0; color:var(--ink-secondary);">
            <strong>PIM (Presión Inspiratoria Máxima):</strong> mide la fuerza con la que tus músculos inspiratorios —principalmente el diafragma— son capaces de tomar aire. Permite detectar debilidad real antes de pautar un entrenamiento inspiratorio como POWERbreathe.
          </p>
        </div>
      </div>
    ` : "";

    const catalogHintHtml = page.catalogHint ? `
      <div class="callout-banner callout-banner-blue">
        <div>
          <strong style="color:var(--ma-primary-dark); display:block;">Conexión con MedicAer (dispositivos bajo orientación)</strong>
          <span style="color:var(--ink-secondary); font-size:0.94rem;">${escapeHtml(page.catalogHint.text)}</span>
        </div>
        <a href="${escapeHtml(page.catalogHint.route)}" class="btn btn-medicaer btn-sm">${escapeHtml(page.catalogHint.btn)}</a>
      </div>
    ` : "";

    const relatedHtml = page.relatedLinks ? `
      <div class="callout-banner" style="margin-top:2rem;">
        <div>
          <strong style="display:block; margin-bottom:0.5rem;">Áreas relacionadas de Clínica Respira Conmigo</strong>
          <div style="display:flex; flex-wrap:wrap; gap:0.5rem;">
            ${page.relatedLinks.map((lnk) => `<a href="${escapeHtml(lnk.route)}" class="btn btn-outline-primary btn-sm">${escapeHtml(lnk.label)}</a>`).join("")}
          </div>
        </div>
      </div>
    ` : "";

    return `
      <section class="page-hero">
        <div class="container">
          <nav class="breadcrumb" aria-label="Ruta de navegación">
            <a href="#/">Inicio</a> <span>/</span>
            <a href="#/fisioterapia-respiratoria-tenerife">Respira Conmigo</a> <span>/</span>
            <span>${escapeHtml(page.title)}</span>
          </nav>
          <div class="page-hero-grid">
            <div>
              <span class="eyebrow">${escapeHtml(page.eyebrow)}</span>
              <h1 class="page-hero-title">${escapeHtml(page.title)}</h1>
              <p class="page-hero-quote">“${escapeHtml(page.quote)}”</p>
              <p class="section-lead">${escapeHtml(page.lead)}</p>
              <div class="portal-actions" style="margin-top:1.5rem;">
                <button type="button" class="btn btn-primary btn-lg" data-open-consult="${escapeHtml(page.ctaMode)}">${escapeHtml(page.ctaLabel)}</button>
                <a href="#/contacto" class="btn btn-outline-primary">Cómo llegar y horarios</a>
              </div>
            </div>
            <div class="page-hero-media">
              <img src="${escapeHtml(page.image)}" alt="${escapeHtml(page.imageAlt)}" />
            </div>
          </div>
        </div>
      </section>

      <section class="section">
        <div class="container">
          <div class="content-columns">
            <div class="info-panel">
              <h3>${escapeHtml(page.colLeftTitle)}</h3>
              <ul class="check-list">
                ${page.colLeftItems.map((i) => `<li>${escapeHtml(i)}</li>`).join("")}
              </ul>
            </div>
            <div class="info-panel">
              <h3>${escapeHtml(page.colRightTitle)}</h3>
              <ul class="check-list">
                ${page.colRightItems.map((i) => `<li>${escapeHtml(i)}</li>`).join("")}
              </ul>
            </div>
          </div>
          ${pimPemHtml}
          ${catalogHintHtml}
          ${relatedHtml}
        </div>
      </section>
    `;
  }

  // ========================================================================
  // ISABEL ZALDÚA PONCE VIEW
  // ========================================================================
  function renderIsabelPage() {
    return `
      <section class="page-hero profile-hero"><div class="container">
        <nav class="breadcrumb" aria-label="Ruta de navegación"><a href="#/">Inicio</a><span>/</span><span>Isabel Zaldúa Ponce</span></nav>
        <div class="page-hero-grid"><div>
          <span class="eyebrow">La persona detrás del cuidado</span>
          <h1 class="page-hero-title">Isabel Zaldúa Ponce</h1>
          <p class="page-hero-quote">Enfermera y fisioterapeuta respiratoria.<br>Directora de Clínica Respira Conmigo.</p>
          <p class="section-lead">Más de 20 años dedicados al cuidado respiratorio. Mi trayectoria integra atención a bebés, niños y adultos, formación de profesionales sanitarios y docencia.</p>
          <div class="profile-anchors"><a href="#/isabel-zaldua#trayectoria">Mi trayectoria</a><a href="#/isabel-zaldua#mi-forma-de-trabajar">Cómo trabajo</a></div>
        </div><figure class="profile-portrait"><img src="assets/clinic/isabel-zaldua.jpg" alt="Isabel Zaldúa y equipo de Clínica Respira Conmigo" width="4608" height="3072"><figcaption>Clínica Respira Conmigo · Santa Cruz de Tenerife</figcaption></figure></div>
      </div></section>
      <section class="section" id="trayectoria"><div class="container profile-story">
        <header><span class="eyebrow">Experiencia, formación y docencia</span><h2 class="section-title">Cuidar y compartir<br>lo aprendido.</h2><p>La práctica clínica y la formación de profesionales forman parte de una misma trayectoria dedicada a la respiración.</p></header>
        <div class="profile-milestones">
          <article><span class="profile-period">Práctica clínica</span><h3>Más de 20 años de experiencia</h3><p>Atención respiratoria pediátrica y de adultos, enfermedades crónicas, manejo de secreciones, musculatura respiratoria y recuperación funcional.</p></article>
          <article><span class="profile-period">Docencia universitaria</span><h3>Universidad Europea de Canarias</h3><p>Tutora de prácticas clínicas del Grado en Fisioterapia, acompañando la formación de futuros profesionales.</p></article>
          <article><span class="profile-period">Formación sanitaria</span><h3>Compartir la experiencia clínica</h3><p>Participación en actividades docentes dirigidas a profesionales del Servicio Canario de la Salud, Atención Primaria, Colegio Profesional de Fisioterapeutas y ESSSCAN.</p></article>
          <article><span class="profile-period">2014 · Cooperación</span><h3>Beca SEPAR Solidaria</h3><p>Beneficiaria de una Beca SEPAR Solidaria, con participación docente en Nicaragua en la formación de médicos, enfermeros y fisioterapeutas.</p></article>
        </div>
      </div></section>
      <section class="section section-lavender" id="mi-forma-de-trabajar"><div class="container profile-approach">
        <div><span class="eyebrow">Mi forma de trabajar</span><h2 class="section-title">Primero, comprender.<br>Después, decidir.</h2></div>
        <div><p class="section-lead">No todas las personas necesitan las mismas técnicas ni el mismo número de sesiones. El primer paso es valorar, establecer objetivos y decidir qué puede aportar la fisioterapia respiratoria.</p><p>En algunos casos será tratamiento específico; en otros, ejercicio, entrenamiento, educación, seguimiento o derivación. La tecnología puede ayudar, pero no sustituye el razonamiento clínico.</p><p>Mi forma de trabajar parte de la valoración, la individualización y la reevaluación.</p><a class="btn btn-outline-primary" href="#/fisioterapia-respiratoria-tenerife">Conocer la valoración respiratoria</a></div>
      </div></section>
      <section class="section"><div class="container profile-story"><header><span class="eyebrow">Atención en cada etapa</span><h2 class="section-title">Áreas de trabajo</h2><p>Atención a personas con necesidades respiratorias diferentes, también en situaciones complejas, desde la infancia hasta la edad adulta.</p></header><nav class="profile-area-links" aria-label="Áreas clínicas de Isabel">
        <a href="#/pediatria">Pediatría y prematuridad</a><a href="#/adultos">Adultos y enfermedades respiratorias crónicas</a><a href="#/bronquiectasias">Bronquiectasias y secreciones</a><a href="#/musculatura-respiratoria">Musculatura respiratoria</a><a href="#/via-aerea-superior">Vía aérea superior</a><a href="#/prehabilitacion">Prehabilitación y recuperación tras cirugía</a><a href="#/ejercicio-adaptado">Ejercicio adaptado y readaptación</a>
      </nav></div><div class="container"><div class="profile-contact"><div><h2>Conozcamos qué necesitas.</h2><p>La primera valoración nos permite orientar el siguiente paso.</p></div><button type="button" class="btn btn-primary" data-open-consult="cita">Solicitar valoración</button></div></div></section>
    `;
  }

  // ========================================================================
  // LA CLÍNICA VIEW
  // ========================================================================
  function renderClinicaPage() {
    return `
      <section class="page-hero">
        <div class="container">
          <nav class="breadcrumb" aria-label="Ruta de navegación">
            <a href="#/">Inicio</a> <span>/</span>
            <span>La Clínica e Instalaciones</span>
          </nav>
          <div class="page-hero-grid">
            <div>
              <span class="eyebrow">C/ Pérez de Rozas, 34 · Santa Cruz de Tenerife</span>
              <h1 class="page-hero-title">Una clínica pensada para respirar</h1>
              <p class="page-hero-quote">“Primero valoramos. Después decidimos qué necesitamos.”</p>
              <p class="section-lead">
                Contamos con espacios diferenciados para valoración respiratoria, tratamiento individual, atención pediátrica y ejercicio adaptado monitorizado, con tecnología de apoyo al razonamiento clínico y aparcamiento reservado para pacientes.
              </p>
              <div class="portal-actions" style="margin-top:1.5rem;">
                <button type="button" class="btn btn-primary btn-lg" data-open-consult="cita">Pedir cita en la clínica</button>
                <a href="#/contacto" class="btn btn-outline-primary">Ubicación y horarios</a>
              </div>
            </div>
            <div class="page-hero-media">
              <img src="assets/clinic/gimnasio-readaptacion.jpg" alt="Instalaciones de Clínica Respira Conmigo" />
            </div>
          </div>
        </div>
      </section>

      <section class="section section-lavender">
        <div class="container">
          <div class="section-header">
            <span class="eyebrow">Recorrido Visual Real</span>
            <h2 class="section-title">Nuestros espacios por utilidad clínica</h2>
            <p class="section-lead">Pulsa en cualquier fotografía para verla ampliada.</p>
          </div>
          <div class="clinic-gallery-grid">
            ${(window.CLINIC_GALLERY || []).map((g) => `
              <button type="button" class="gallery-tile" data-lightbox-src="${escapeHtml(g.src)}" data-lightbox-cap="${escapeHtml(g.title + " — " + g.caption)}">
                <img src="${escapeHtml(g.src)}" alt="${escapeHtml(g.title)}" loading="lazy" />
                <div class="gallery-tile-cap">
                  <strong>${escapeHtml(g.title)}</strong>
                  <span>${escapeHtml(g.caption)}</span>
                </div>
              </button>
            `).join("")}
          </div>
        </div>
      </section>
    `;
  }

  // ========================================================================
  // MEDICAER HUB VIEW
  // ========================================================================
  function renderMedicaerPage() {
    return `
      <section class="page-hero page-hero-medicaer">
        <div class="container">
          <nav class="breadcrumb" aria-label="Ruta de navegación">
            <a href="#/">Inicio</a> <span>/</span>
            <span>MedicAer Canarias</span>
          </nav>
          <div class="page-hero-grid">
            <div>
              <div class="medicaer-logo-box">
                <img src="assets/brand/logo-medicaer.png" alt="MedicAer Tecnología Respiratoria" />
                <span class="badge badge-medicaer">Sueño · CPAP · Dispositivos</span>
              </div>
              <h1 class="page-hero-title">Sueño, CPAP y soluciones respiratorias</h1>
              <p class="section-lead">
                Te orientamos en la elección, adaptación y cuidado de equipos y accesorios respiratorios. Disponemos de asesoramiento CPAP, alquiler de AutoCPAP, poligrafía, mascarillas, recambios y dispositivos seleccionados según tus necesidades y la prescripción médica cuando corresponda.
              </p>
              <div class="portal-actions" style="margin-top:1.5rem;">
                <button type="button" class="btn btn-medicaer btn-lg" data-open-consult="medicaer">Solicitar asesoramiento</button>
                <a href="#/catalogo" class="btn btn-outline-medicaer btn-lg">Ver catálogo informativo</a>
              </div>
            </div>
            <div class="page-hero-media">
              <img src="assets/products/e8ee69_c5e3e2cd-9e97-4151-ad13-cf514decd4e1.jpg" alt="Equipo AutoCPAP DreamStation 2 en MedicAer Canarias" style="object-fit:contain; padding:1.5rem;" />
            </div>
          </div>
        </div>
      </section>

      <section class="section" id="servicios-medicaer">
        <div class="container">
          <div class="content-columns">
            <div class="info-panel info-panel-blue">
              <h3>Sueño y CPAP · Acompañamiento en tu terapia</h3>
              <p style="color:var(--ink-secondary); font-size:0.95rem;">
                Te ayudamos a resolver dudas sobre adaptación a CPAP/AutoCPAP, elección y ajuste de mascarilla, fugas, confort, sequedad y mantenimiento de filtros y circuitos. Si presentas síntomas compatibles con apnea del sueño, consulta con un profesional sanitario para valorar el estudio adecuado. No modifiques por tu cuenta la presión prescrita.
              </p>
              <button type="button" class="btn btn-medicaer btn-sm" data-open-consult="medicaer">Solicitar asesoramiento CPAP</button>
            </div>

            <div class="info-panel info-panel-blue">
              <h3>Poligrafía cardiorrespiratoria</h3>
              <p style="color:var(--ink-secondary); font-size:0.95rem;">
                La poligrafía registra variables respiratorias y de oxigenación durante el descanso nocturno y puede contribuir a la evaluación ante sospecha de apnea del sueño. Te explicamos la colocación del equipo y el procedimiento. Los resultados requieren siempre interpretación y valoración médica en su contexto clínico.
              </p>
              <button type="button" class="btn btn-outline-medicaer btn-sm" data-open-consult="medicaer">Consultar estudio de poligrafía</button>
            </div>

            <div class="info-panel info-panel-blue" id="medicaer-care">
              <h3>MedicAer Care · Seguimiento continuo</h3>
              <p style="color:var(--ink-secondary); font-size:0.95rem;">
                Servicio de acompañamiento para usuarios de CPAP. Te ayudamos a revisar el confort, el ajuste de la mascarilla y el estado de filtros, circuitos y accesorios, orientando sobre mantenimiento y renovación según tu equipo y las recomendaciones del fabricante.
              </p>
              <button type="button" class="btn btn-outline-medicaer btn-sm" data-open-consult="medicaer">Consultar MedicAer Care</button>
            </div>

            <div class="info-panel info-panel-blue">
              <h3>Alquiler AutoCPAP y Mascarillas</h3>
              <p style="color:var(--ink-secondary); font-size:0.95rem;">
                Ofrecemos alquiler temporal de AutoCPAP sujeto a disponibilidad y condiciones del servicio, además de asesoramiento en talla y compatibilidad de mascarillas nasales, oronasales y recambios antes de elegir.
              </p>
              <div style="display:flex; flex-wrap:wrap; gap:0.5rem;">
                <a href="#/alquiler-autocpap" class="btn btn-medicaer btn-sm">Ver Alquiler AutoCPAP</a>
                <a href="#/catalogo?cat=sueno-cpap" class="btn btn-outline-medicaer btn-sm">Ver Mascarillas y Recambios</a>
              </div>
            </div>
          </div>
        </div>
      </section>
    `;
  }

  // ========================================================================
  // ALQUILER AUTOCPAP VIEW (Sección 14.2 & 25 & 27)
  // ========================================================================
  function renderAlquilerPage() {
    return `
      <section class="page-hero page-hero-medicaer">
        <div class="container">
          <nav class="breadcrumb" aria-label="Ruta de navegación">
            <a href="#/">Inicio</a> <span>/</span>
            <a href="#/medicaer">MedicAer</a> <span>/</span>
            <span>Alquiler AutoCPAP</span>
          </nav>
          <div class="page-hero-grid">
            <div>
              <span class="eyebrow eyebrow-blue">Servicio MedicAer · Tenerife</span>
              <h1 class="page-hero-title">Alquiler de AutoCPAP</h1>
              <p class="page-hero-quote">Una solución temporal para tu terapia del sueño.</p>
              <p class="section-lead">
                Ofrecemos alquiler de equipos AutoCPAP sujeto a disponibilidad y condiciones del servicio, respetando siempre la indicación y presión médica prescrita. Te orientamos sobre el equipo y los accesorios necesarios antes de reservar.
              </p>
              <div class="portal-actions" style="margin-top:1.5rem;">
                <button type="button" class="btn btn-medicaer btn-lg" data-open-consult="medicaer">Consultar disponibilidad y tarifa vigente</button>
                <a href="#/catalogo?cat=sueno-cpap" class="btn btn-outline-medicaer">Ver mascarillas compatibles</a>
              </div>
            </div>
            <div class="page-hero-media">
              <img src="assets/products/5349cb_dreamstation-cpap.png" alt="Equipo AutoCPAP disponible para consulta en MedicAer" style="object-fit:contain; padding:1.5rem;" />
            </div>
          </div>
        </div>
      </section>

      <section class="section">
        <div class="container">
          <div class="content-columns">
            <div class="info-panel info-panel-blue">
              <h3>Qué incluye y condiciones claras</h3>
              <ul class="check-list">
                <li>Equipo AutoCPAP revisado e higienizado con circuito y filtro para uso temporal.</li>
                <li>Duración mínima de alquiler y tarifa vigente confirmadas al solicitar disponibilidad.</li>
                <li><strong>Mascarilla no incluida por defecto:</strong> por higiene y ajuste anatómico, la interfaz se valora aparte o puedes emplear tu propia mascarilla compatible.</li>
                <li>Condiciones territoriales de uso dentro de Canarias / Tenerife informadas antes de la reserva.</li>
              </ul>
            </div>
            <div class="info-panel info-panel-blue">
              <h3>Orientación honesta según duración</h3>
              <ul class="check-list">
                <li>Ideal para pruebas temporales, viajes o espera de equipo definitivo.</li>
                <li>Si el uso previsto va a ser prolongado, te orientamos con transparencia sobre cuándo resulta más razonable optar por la adquisición de equipo propio.</li>
                <li>Respeto estricto a los parámetros de presión indicados por tu especialista.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    `;
  }

  // ========================================================================
  // FULL CATALOG VIEW (74 productos CSV, 0 carrito, 0 pasarela de pago)
  // ========================================================================
  let catalogState = { cat: "all", query: "" };

  function renderCatalogPage(initialCat) {
    if (initialCat) catalogState.cat = initialCat;

    return `
      <section class="page-hero page-hero-medicaer">
        <div class="container">
          <nav class="breadcrumb" aria-label="Ruta de navegación">
            <a href="#/">Inicio</a> <span>/</span>
            <a href="#/medicaer">MedicAer</a> <span>/</span>
            <span>Catálogo Informativo</span>
          </nav>
          <div style="max-width:860px;">
            <span class="eyebrow eyebrow-blue">MedicAer Canarias · Catálogo Oficial</span>
            <h1 class="page-hero-title">Catálogo de dispositivos, accesorios y soluciones respiratorias</h1>
            <p class="section-lead">
              Encuentra equipos, accesorios y dispositivos respiratorios. Consulta sus características y opciones, y habla con nuestro equipo para confirmar compatibilidad y disponibilidad.
            </p>
          </div>
        </div>
      </section>

      <section class="section">
        <div class="container">
          <div class="catalog-notice-strip">
            <div>
              <strong>Orientación antes de elegir:</strong> “No todos los dispositivos respiratorios son adecuados para todas las personas. Si tienes dudas, podemos orientarte antes de elegir.”
            </div>
            <button type="button" class="btn btn-medicaer btn-sm" data-open-consult="medicaer">Solicitar asesoramiento</button>
          </div>

          <div class="catalog-toolbar">
            <div class="catalog-search-row">
              <div class="search-input-wrap">
                <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
                <input type="search" id="catalog-search-input" placeholder="Buscar por nombre, CPAP, mascarilla, Shaker, Powerbreathe, Quinton..." value="${escapeHtml(catalogState.query)}" aria-label="Buscar en el catálogo" />
              </div>
              <span class="catalog-count-label" id="catalog-count-label" role="status" aria-live="polite"></span><button type="button" class="catalog-reset" data-reset-catalog>Restablecer filtros</button>
            </div>
            <div class="catalog-pills" id="catalog-category-pills">
              ${(window.CATALOG_CATEGORIES || []).map((c) => `
                <button type="button" class="cat-pill ${catalogState.cat === c.id ? "active" : ""}" data-cat-filter="${escapeHtml(c.id)}" aria-pressed="${catalogState.cat === c.id}">
                  ${escapeHtml(c.label)}
                </button>
              `).join("")}
            </div>
          </div>

          <div class="catalog-grid" id="catalog-grid-container"></div>
        </div>
      </section>
    `;
  }

  function updateCatalogGrid() {
    const grid = document.getElementById("catalog-grid-container");
    const countLabel = document.getElementById("catalog-count-label");
    if (!grid) return;

    const normalize = value => String(value).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
    const q = normalize(catalogState.query || "").trim();
    const filtered = (window.CATALOG_PRODUCTS || []).filter((p) => {
      const catMatch = catalogState.cat === "all" || p.category === catalogState.cat;
      if (!catMatch) return false;
      if (!q) return true;
      const haystack = (
        p.name + " " + p.summary + " " + (p.sku || "") + " " +
        (p.csv_categories || []).join(" ") + " " +
        (p.details || []).join(" ")
      ).toLowerCase();
      return normalize(haystack).includes(q);
    });

    if (countLabel) {
      countLabel.textContent = `${filtered.length} referencia${filtered.length === 1 ? "" : "s"} mostradas`;
    }

    if (!filtered.length) {
      grid.innerHTML = `
        <div style="grid-column:1/-1; text-align:center; padding:3rem 1rem; background:#f8fbff; border-radius:var(--radius-md); border:1px solid var(--border-medicaer);">
          <h3>No encontramos referencias con ese filtro</h3>
          <p style="color:var(--ink-secondary);">Prueba con otro término o consulta directamente con el equipo de MedicAer si buscas un repuesto específico.</p>
          <button type="button" class="btn btn-medicaer btn-sm" id="reset-catalog-btn">Mostrar todo el catálogo</button>
        </div>
      `;
      const resetBtn = document.getElementById("reset-catalog-btn");
      if (resetBtn) {
        resetBtn.addEventListener("click", () => {
          catalogState = { cat: "all", query: "" };
          const inp = document.getElementById("catalog-search-input");
          if (inp) inp.value = "";
          document.querySelectorAll(".cat-pill").forEach((b) => b.classList.toggle("active", b.dataset.catFilter === "all"));
          updateCatalogGrid();
        });
      }
      return;
    }

    grid.innerHTML = filtered.map(renderProductCard).join("");
  }

  // ========================================================================
  // RECURSOS EDUCATIVOS VIEW
  // ========================================================================
  function renderResourcesPage(activeArticleId) {
    const articles = window.EDUCATIONAL_RESOURCES || [];
    return `
      <section class="page-hero">
        <div class="container">
          <nav class="breadcrumb" aria-label="Ruta de navegación">
            <a href="#/">Inicio</a> <span>/</span>
            <span>Recursos Educativos</span>
          </nav>
          <div style="max-width:820px;">
            <span class="eyebrow">Divulgación y Autocuidado</span>
            <h1 class="page-hero-title">Recursos para cuidar tu respiración</h1>
            <p class="section-lead">
              Artículos claros y duraderos elaborados para responder dudas frecuentes sobre vía aérea superior, sueño y CPAP, bronquiectasias, PIM/PEM, pediatría y prehabilitación quirúrgica.
            </p>
          </div>
        </div>
      </section>

      <section class="section">
        <div class="container" style="display:flex; flex-direction:column; gap:1.5rem;">
          ${articles.map((art) => `
            <article class="info-panel" id="art-${escapeHtml(art.id)}" style="${activeArticleId === art.id ? "border-color:var(--rc-primary); box-shadow:var(--shadow-md);" : ""}">
              <div class="resource-topic">${escapeHtml(art.topic)}</div>
              <h2 style="font-size:1.35rem; margin-bottom:0.65rem;">${escapeHtml(art.title)}</h2>
              ${art.body.map((p) => `<p style="color:var(--ink-secondary);">${escapeHtml(p)}</p>`).join("")}
              <div style="display:flex; flex-wrap:wrap; gap:0.65rem; margin-top:1rem;">
                <a href="${escapeHtml(art.routeContext)}" class="btn btn-outline-primary btn-sm">Ir al área clínica relacionada</a>
                <button type="button" class="btn btn-primary btn-sm" data-open-consult="cita">Consultar sobre este tema</button>
              </div>
            </article>
          `).join("")}
        </div>
      </section>
    `;
  }

  // ========================================================================
  // CONTACTO VIEW
  // ========================================================================
  function renderContactPage() {
    return `
      <section class="page-hero">
        <div class="container">
          <nav class="breadcrumb" aria-label="Ruta de navegación">
            <a href="#/">Inicio</a> <span>/</span>
            <span>Contacto y Pedir Cita</span>
          </nav>
          <div style="max-width:780px;">
            <span class="eyebrow">Atención en Santa Cruz de Tenerife</span>
            <h1 class="page-hero-title">¿Cómo podemos ayudarte?</h1>
            <p class="section-lead">
              Si necesitas fisioterapia respiratoria, solicita una valoración. Si buscas un equipo, recambio o asesoramiento sobre CPAP o dispositivos, contacta con MedicAer. Te orientaremos sobre el siguiente paso.
            </p>
          </div>
        </div>
      </section>

      <section class="section">
        <div class="container">
          <div class="contact-grid">
            <div class="contact-card">
              <h2 style="font-size:1.35rem; margin-bottom:0.5rem;">Datos y horario único de la clínica</h2>
              <p style="font-size:0.9rem; color:var(--ink-secondary); margin-bottom:1rem;">MedicAer Canarias SLU · Clínica Respira Conmigo</p>

              <div class="contact-item-row">
                <div class="contact-icon-box"><svg viewBox="0 0 24 24"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg></div>
                <div>
                  <strong>Dirección</strong>
                  <p style="margin:0; font-size:0.92rem; color:var(--ink-secondary);">Calle de Pérez de Rozas, 34 · 38004 Santa Cruz de Tenerife<br /><small style="color:var(--ink-muted);">Plaza de aparcamiento reservada para pacientes · Guagua y tranvía a menos de 5 minutos.</small></p>
                </div>
              </div>

              <div class="contact-item-row">
                <div class="contact-icon-box"><svg viewBox="0 0 24 24"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg></div>
                <div>
                  <strong>Teléfono y WhatsApp</strong>
                  <p style="margin:0; font-size:0.92rem;"><a href="tel:680968442">680 968 442</a> · <a href="https://api.whatsapp.com/send?phone=34680968442&text=Hola%2C%20quiero%20m%C3%A1s%20informaci%C3%B3n" target="_blank" rel="noopener">Abrir WhatsApp</a></p>
                </div>
              </div>

              <div class="contact-item-row">
                <div class="contact-icon-box"><svg viewBox="0 0 24 24"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg></div>
                <div>
                  <strong>Correo electrónico</strong>
                  <p style="margin:0; font-size:0.92rem;"><a href="mailto:isabelzaldua@respiraconmigo.com">isabelzaldua@respiraconmigo.com</a></p>
                </div>
              </div>

              <div class="contact-item-row">
                <div class="contact-icon-box"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg></div>
                <div>
                  <strong>Horario de atención</strong>
                  <p style="margin:0; font-size:0.92rem; color:var(--ink-secondary);">Lunes a jueves: 9:00–13:00 y 16:00–20:00<br />Viernes: 8:00–14:00</p>
                </div>
              </div>

              <div style="margin-top:1.25rem; border-radius:var(--radius-md); overflow:hidden; border:1px solid var(--border-subtle); background:#f5f8fd;">
                <iframe
                  title="Mapa de Clínica Respira Conmigo en Santa Cruz de Tenerife"
                  width="100%"
                  height="220"
                  style="border:0; display:block;"
                  loading="lazy"
                  referrerpolicy="no-referrer-when-downgrade"
                  src="https://www.openstreetmap.org/export/embed.html?bbox=-16.2615%2C28.4665%2C-16.2515%2C28.4745&layer=mapnik&marker=28.4705%2C-16.2565">
                </iframe>
              </div>
            </div>

            <div class="contact-card">
              <h2 style="font-size:1.35rem; margin-bottom:0.35rem;">Elige el tipo de solicitud</h2>
              <p style="font-size:0.9rem; color:var(--ink-secondary); margin-bottom:1.15rem;">Diferenciamos cita clínica (Respira Conmigo) y consultas de equipos o disponibilidad (MedicAer).</p>

              <div style="display:grid; grid-template-columns:1fr 1fr; gap:0.75rem; margin-bottom:1.25rem;">
                <button type="button" class="btn btn-primary" data-open-consult="cita">Pedir cita clínica</button>
                <button type="button" class="btn btn-medicaer" data-open-consult="medicaer">Contactar con MedicAer</button>
              </div>

              <form id="inline-contact-form" class="cm-form">
                <div class="form-field">
                  <label for="ic-tipo">Área de destino</label>
                  <select id="ic-tipo">
                    <option value="Clínica Respira Conmigo — Pedir cita / Valoración">Clínica Respira Conmigo — Pedir cita / Valoración</option>
                    <option value="MedicAer — Disponibilidad / Asesoramiento CPAP y Dispositivos">MedicAer — Disponibilidad / Asesoramiento CPAP y Dispositivos</option>
                  </select>
                </div>
                <div class="form-row-2">
                  <div class="form-field">
                    <label for="ic-name">Nombre *</label>
                    <input type="text" id="ic-name" required placeholder="Tu nombre completo" />
                  </div>
                  <div class="form-field">
                    <label for="ic-phone">Teléfono o correo *</label>
                    <input type="text" id="ic-phone" required placeholder="600 000 000 / correo@ejemplo.com" />
                  </div>
                </div>
                <div class="form-field">
                  <label for="ic-msg">¿En qué podemos orientarte? (evita datos médicos sensibles)</label>
                  <textarea id="ic-msg" rows="4" placeholder="Indícanos brevemente el servicio o referencia que deseas consultar..."></textarea>
                </div>
                <label class="form-privacy">
                  <input type="checkbox" required />
                  <span>Acepto la <a href="#/privacidad">Política de Privacidad</a> para la gestión de esta solicitud.</span>
                </label>
                <button type="submit" class="btn btn-primary">Preparar consulta por WhatsApp</button>
                <div class="cm-feedback" id="ic-feedback" hidden></div>
              </form>
            </div>
          </div>
        </div>
      </section>
    `;
  }

  // ========================================================================
  // LEGAL PAGES
  // ========================================================================
  function renderLegalPage(type) {
    const titles = {
      "/aviso-legal": "Aviso Legal",
      "/privacidad": "Política de Privacidad",
      "/cookies": "Política de Cookies"
    };
    const title = titles[type] || "Información Legal";
    return `
      <section class="page-hero">
        <div class="container">
          <nav class="breadcrumb"><a href="#/">Inicio</a> <span>/</span> <span>${escapeHtml(title)}</span></nav>
          <h1 class="page-hero-title">${escapeHtml(title)}</h1>
          <p class="section-lead">Información legal corporativa de MedicAer Canarias SLU · Clínica Respira Conmigo (pendiente de validación final de registro sanitario y textos jurídicos por dirección antes de publicación).</p>
        </div>
      </section>
      <section class="section">
        <div class="container">
          <div class="info-panel">
            <h3>Titular del sitio web</h3>
            <p style="color:var(--ink-secondary);">
              <strong>Denominación:</strong> MedicAer Canarias SLU (Clínica Respira Conmigo)<br />
              <strong>Dirección:</strong> Calle de Pérez de Rozas, 34, 38004 Santa Cruz de Tenerife<br />
              <strong>Teléfono:</strong> 680 968 442 · <strong>Correo electrónico:</strong> isabelzaldua@respiraconmigo.com
            </p>
            <h3>Finalidad informativa y protección de datos</h3>
            <p style="color:var(--ink-secondary);">
              Los formularios de contacto y consulta de disponibilidad recogen únicamente datos básicos de contacto (nombre, teléfono/correo y área de interés) para responder a tu solicitud. No se solicitan datos clínicos sensibles ni se realizan transacciones de comercio electrónico en esta web. Las métricas de interacción se configuran sin transmitir datos sanitarios a plataformas de analítica.
            </p>
          </div>
        </div>
      </section>
    `;
  }

  // ========================================================================
  // MODALS LOGIC (Product Detail, Consultation, Lightbox)
  // ========================================================================
  let activeModalProduct = null;
  let activeSelectedVariant = null;

  function productReference(product, variant) {
    const ref = variant?.sku || variant?.id || product.sku || product.id;
    return product.name + (variant ? ' · ' + (product.attr_name || 'Opción') + ': ' + variant.label : '') + ' · Ref. ' + ref;
  }
  function syncProductSelection() {
    if (!activeModalProduct) return;
    const p = activeModalProduct, v = activeSelectedVariant;
    document.getElementById('pm-sku-badge').textContent = 'Ref. ' + (v?.sku || v?.id || p.sku || p.id);
    document.getElementById('pm-price').textContent = v?.price ? v.price.replace('.', ',') + ' €' : p.price_display;
    document.getElementById('pm-main-img').src = v?.image || p.images?.[0] || 'assets/brand/logo-medicaer.png';
    document.getElementById('pm-main-img').alt = p.name + (v ? ' · ' + v.label : '');
    const label = document.getElementById('pm-selection');
    label.textContent = v ? 'Tu consulta incluirá: ' + (p.attr_name || 'Opción') + ' ' + v.label + ' · Ref. ' + (v.sku || v.id) : 'Tu consulta incluirá la referencia ' + (p.sku || p.id) + '.';
  }

  function openProductModal(productId) {
    const p = (window.CATALOG_PRODUCTS || []).find((x) => x.id === String(productId));
    if (!p) return;
    activeModalProduct = p;
    activeSelectedVariant = p.variants && p.variants.length ? p.variants[0] : null;

    const mainImg = document.getElementById("pm-main-img");
    const thumbs = document.getElementById("pm-thumbs");
    const titleEl = document.getElementById("pm-title");
    const priceEl = document.getElementById("pm-price");
    const skuBadge = document.getElementById("pm-sku-badge");
    const catBadge = document.getElementById("pm-cat-badge");
    const descEl = document.getElementById("pm-description");
    const varWrap = document.getElementById("pm-variants-wrap");
    const varList = document.getElementById("pm-variants-list");
    const varLabel = document.getElementById("pm-variants-label");
    const clinicalNote = document.getElementById("pm-clinical-note");

    catBadge.textContent = getCategoryLabel(p.category);
    skuBadge.textContent = p.sku ? `SKU: ${p.sku}` : `Ref. #${p.id}`;
    skuBadge.hidden = false;
    titleEl.textContent = p.name;
    priceEl.textContent = p.price_display;

    const allImgs = [...(p.images || [])];
    (p.variants || []).forEach((v) => {
      if (v.image && !allImgs.includes(v.image)) allImgs.push(v.image);
    });

    if (allImgs.length) {
      mainImg.src = allImgs[0];
      mainImg.alt = p.name;
      mainImg.style.display = "block";
      thumbs.innerHTML = allImgs.length > 1 ? allImgs.map((u, i) => `
        <button type="button" class="pm-thumb-btn ${i === 0 ? "active" : ""}" data-pm-thumb="${escapeHtml(u)}" aria-label="Ver imagen ${i + 1} de ${escapeHtml(p.name)}">
          <img src="${escapeHtml(u)}" alt="" />
        </button>
      `).join("") : "";
    } else {
      mainImg.src = "assets/brand/logo-medicaer.png";
      mainImg.alt = p.name;
      thumbs.innerHTML = "";
    }

    if (p.variants && p.variants.length) {
      varWrap.hidden = false;
      varLabel.textContent = p.attr_name ? `${p.attr_name} · elige una opción:` : "Opciones para consultar:";
      varList.innerHTML = p.variants.map((v, idx) => `
        <button type="button" class="variant-chip ${idx === 0 ? "active" : ""}" aria-pressed="${idx === 0}" data-variant-idx="${idx}">
          ${escapeHtml(v.label || v.name)} ${v.price ? `(${escapeHtml(v.price)} €)` : ""}
        </button>
      `).join("");
    } else {
      varWrap.hidden = true;
      varList.innerHTML = "";
    }

    const paragraphs = [...new Set((p.details || []).filter(line => line && line !== p.summary))];
    const compatibility = paragraphs.filter(line => /compatib|modelo del equipo|talla|ajuste/i.test(line));
    const summary = /^Referencia disponible/.test(p.summary || '') ? 'Consulta la información de esta referencia y solicita orientación a nuestro equipo.' : p.summary;
    descEl.innerHTML = '<section class="product-reading"><h3>Sobre esta referencia</h3><p>' + escapeHtml(summary) + '</p></section>' +
      '<section class="product-reading"><h3>Antes de elegir</h3><p>' + escapeHtml(p.clinical_link?.tip || 'Nuestro equipo puede orientarte sobre esta referencia antes de elegir.') + '</p></section>' +
      '<section class="product-reading"><h3>Opciones y compatibilidad</h3>' + (compatibility.length ? compatibility.slice(0,4).map(line => '<p>' + escapeHtml(line) + '</p>').join('') : '<p>' + (p.category === 'sueno-cpap' ? 'Si buscas un accesorio o recambio, indícanos el modelo de tu equipo y la talla que utilizas para confirmar la compatibilidad.' : 'Consúltanos las opciones y características de esta referencia. Si utilizas otro equipo o dispositivo, indícanos el modelo para que podamos orientarte.') + '</p>') + '</section>' +
      (paragraphs.length ? '<details class="product-specifications"><summary>Características del catálogo</summary><div>' + paragraphs.map(line => '<p>' + escapeHtml(line) + '</p>').join('') + '</div></details>' : '<p class="product-data-note">Para ampliar las características de esta referencia, consulta con nuestro equipo.</p>');

    if (p.clinical_link) {
      clinicalNote.innerHTML = `
        <strong>Conexión clínica (<a href="${escapeHtml(p.clinical_link.route)}" id="pm-clinical-anchor">${escapeHtml(p.clinical_link.label)}</a>):</strong>
        <span>${escapeHtml(p.clinical_link.tip)}</span>
      `;
    } else {
      clinicalNote.innerHTML = "";
    }

    syncProductSelection();
    productModal.classList.add("open");
    productModal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  let dialogReturnFocus = null;
  const dialogObserver = new MutationObserver(records => {
    const active = document.querySelector(".modal-backdrop.open");
    if(active && !active.contains(document.activeElement)) {
      dialogReturnFocus = document.activeElement;
      (active.querySelector(".modal-close") || active).focus();
    }
  });
  [productModal,consultModal,lightboxModal].forEach(m => dialogObserver.observe(m,{attributes:true,attributeFilter:["class"]}));
  function closeAllModals() {
    const hadOpen = !!document.querySelector(".modal-backdrop.open");
    [productModal, consultModal, lightboxModal].forEach((m) => {
      if (m) {
        m.classList.remove("open");
        m.setAttribute("aria-hidden", "true");
      }
    });
    document.body.style.overflow = "";
    if(hadOpen && dialogReturnFocus?.isConnected) dialogReturnFocus.focus({preventScroll:true});
  }

  function openConsultModal(mode, prefillProductText) {
    closeAllModals();
    const isMedicaer = mode === "medicaer" || mode === "disponibilidad";
    setConsultMode(isMedicaer ? "medicaer" : "cita");

    const areaSel = document.getElementById("cm-area");
    const msgInput = document.getElementById("cm-message");
    const prodRef = document.getElementById("cm-product-ref");
    const feedback = document.getElementById("cm-feedback");
    if (feedback) feedback.hidden = true;

    if (prefillProductText) {
      areaSel.value = "Consulta de producto del Catálogo MedicAer";
      prodRef.value = prefillProductText;
      msgInput.value = `Hola, me gustaría ${mode === "disponibilidad" ? "consultar disponibilidad" : "solicitar asesoramiento"} sobre: ${prefillProductText}.`;
    } else {
      prodRef.value = "";
      if (isMedicaer) {
        areaSel.value = "Sueño, CPAP o Alquiler AutoCPAP";
      } else {
        areaSel.value = "Valoración Fisioterapia Respiratoria";
      }
      msgInput.value = "";
    }

    updateWhatsAppHref();
    consultModal.classList.add("open");
    consultModal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function setConsultMode(mode) {
    const modeInput = document.getElementById("cm-mode");
    const tabCita = document.getElementById("tab-cita");
    const tabMed = document.getElementById("tab-medicaer");
    const title = document.getElementById("cm-title");
    const sub = document.getElementById("cm-subtitle");
    const submitBtn = document.getElementById("cm-submit");

    modeInput.value = mode;
    tabCita.setAttribute("aria-selected",String(mode === "cita"));
    tabMed.setAttribute("aria-selected",String(mode === "medicaer"));
    tabCita.className = "cm-tab" + (mode === "cita" ? " active-cita" : "");
    tabMed.className = "cm-tab" + (mode === "medicaer" ? " active-medicaer" : "");

    if (mode === "medicaer") {
      title.textContent = "MedicAer · Disponibilidad y Asesoramiento";
      sub.textContent = "Consúltanos sobre equipos CPAP, alquiler de AutoCPAP, compatibilidad de mascarillas o dispositivos del catálogo.";
      submitBtn.className = "btn btn-medicaer";
      submitBtn.textContent = "Preparar consulta por WhatsApp";
    } else {
      title.textContent = "Clínica Respira Conmigo · Pedir Cita";
      sub.textContent = "Solicita una valoración clínica inicial en Santa Cruz de Tenerife para bebés, niños o adultos.";
      submitBtn.className = "btn btn-primary";
      submitBtn.textContent = "Preparar cita por WhatsApp";
    }
  }

  function updateWhatsAppHref() {
    const waLink = document.getElementById("cm-whatsapp-direct");
    if (!waLink) return;
    const area = document.getElementById("cm-area").value;
    const msg = document.getElementById("cm-message").value.trim();
    const text = msg || `Hola, me gustaría información sobre: ${area}.`;
    waLink.href = WHATSAPP_BASE + encodeURIComponent(text);
  }

  // ========================================================================
  // ROUTING ENGINE
  // ========================================================================
  function parseHash() {
    const raw = window.location.hash.replace(/^#/, "") || "/";
    const [routeAndQuery, anchor = ""] = raw.split("#");
    const [pathPart, queryPart] = routeAndQuery.split("?");
    const route = pathPart.startsWith("/") ? pathPart : "/" + pathPart;
    const params = new URLSearchParams(queryPart || "");
    return { route, params, anchor };
  }

  function updateActiveNav(route) {
    document.querySelectorAll(".nav-link").forEach((lnk) => {
      const target = lnk.dataset.route;
      const isClinicalSub = window.CLINICAL_PAGES && window.CLINICAL_PAGES[route];
      const isMedicaerSub = route === "/medicaer" || route === "/alquiler-autocpap" || route === "/catalogo";
      const match =
        target === route ||
        (target === "/fisioterapia-respiratoria-tenerife" && isClinicalSub) ||
        (target === "/medicaer" && isMedicaerSub);
      lnk.classList.toggle("active", Boolean(match));
      if (match) lnk.setAttribute("aria-current","page"); else lnk.removeAttribute("aria-current");
    });
  }

  function renderRoute() {
    const { route, params, anchor } = parseHash();
    let html = "";

    if (route === "/" || route === "/inicio") {
      html = renderHome();
    } else if (window.CLINICAL_PAGES && window.CLINICAL_PAGES[route]) {
      html = renderClinicalPage(route);
    } else if (route === "/isabel-zaldua") {
      html = renderIsabelPage();
    } else if (route === "/la-clinica") {
      html = renderClinicaPage();
    } else if (route === "/medicaer") {
      html = renderMedicaerPage();
    } else if (route === "/alquiler-autocpap") {
      html = renderAlquilerPage();
    } else if (route === "/catalogo") {
      html = renderCatalogPage(params.get("cat") || "all");
    } else if (route === "/recursos") {
      html = renderResourcesPage(params.get("art"));
    } else if (route === "/contacto") {
      html = renderContactPage();
    } else if (route === "/aviso-legal" || route === "/privacidad" || route === "/cookies") {
      html = renderLegalPage(route);
    } else {
      html = renderHome();
    }

    closeAllModals();
    appView.innerHTML = html;
    document.title = (appView.querySelector("h1")?.textContent || "Respira Conmigo") + " | Respira Conmigo · MedicAer";
    if (window.location.hash) appView.focus({preventScroll:true});
    updateActiveNav(route);

    if (route === "/catalogo") {
      updateCatalogGrid();
    }

    // Handle anchor scrolling for #art- or #servicios-medicaer
    if (anchor) {
      const target = document.getElementById(anchor);
      if(target) setTimeout(() => target.scrollIntoView({block:"start"}), 30);
    } else if (route === "/recursos" && params.get("art")) {
      const el = document.getElementById("art-" + params.get("art"));
      if (el) setTimeout(() => el.scrollIntoView({ behavior: "smooth", block: "start" }), 60);
    } else {
      window.scrollTo({ top: 0, behavior: "instant" });
    }

    // Close mobile drawer on route change
    mobileDrawer.classList.remove("open");
    mobileDrawer.setAttribute("aria-hidden", "true");
    mobileToggle.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
  }

  // ========================================================================
  // GLOBAL EVENT DELEGATION
  // ========================================================================
  document.addEventListener("click", (e) => {
    const openConsultBtn = e.target.closest("[data-open-consult]");
    if (openConsultBtn) {
      e.preventDefault();
      openConsultModal(openConsultBtn.dataset.openConsult);
      return;
    }

    const consultProdBtn = e.target.closest("[data-consult-product]");
    if (consultProdBtn) {
      e.preventDefault();
      const pid = consultProdBtn.dataset.consultProduct;
      const p = (window.CATALOG_PRODUCTS || []).find((x) => x.id === pid);
      if (p?.variants?.length) openProductModal(p.id);
      else if (p) openConsultModal(consultProdBtn.dataset.consultIntent || "disponibilidad", productReference(p, null));
      return;
    }

    const openProdBtn = e.target.closest("[data-open-product]");
    if (openProdBtn) {
      e.preventDefault();
      openProductModal(openProdBtn.dataset.openProduct);
      return;
    }

    const lbBtn = e.target.closest("[data-lightbox-src]");
    if (lbBtn) {
      e.preventDefault();
      document.getElementById("lb-img").src = lbBtn.dataset.lightboxSrc;
      document.getElementById("lb-img").alt = lbBtn.dataset.lightboxCap || "Fotografía de la clínica";
      document.getElementById("lb-caption").textContent = lbBtn.dataset.lightboxCap || "";
      lightboxModal.classList.add("open");
      lightboxModal.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
      return;
    }

    const faqTrigger = e.target.closest(".faq-trigger");
    if (faqTrigger) {
      const item = faqTrigger.closest(".faq-item");
      const willOpen = !item.classList.contains("open");
      item.classList.toggle("open", willOpen);
      faqTrigger.setAttribute("aria-expanded", String(willOpen));
      return;
    }

    const pimTab = e.target.closest("[data-pim-panel]");
    if (pimTab) {
      document.querySelectorAll("[data-pim-panel]").forEach((t) => t.classList.remove("active"));
      pimTab.classList.add("active");
      const panel = document.getElementById("pim-panel-body");
      const mode = pimTab.dataset.pimPanel;
      const copy = {
        pim: "<strong>PIM (Presión Inspiratoria Máxima):</strong> mide la fuerza con la que tus músculos inspiratorios —principalmente el diafragma— son capaces de tomar aire. Permite detectar debilidad real antes de pautar un entrenamiento inspiratorio como POWERbreathe.",
        pem: "<strong>PEM (Presión Espiratoria Máxima):</strong> valora la fuerza de los músculos espiratorios, esenciales para generar una tos eficaz y movilizar secreciones, clave en patología neuromuscular, EPOC o recuperación quirúrgica.",
        carga: "<strong>Cargas individualizadas y progresivas:</strong> con los valores reales de PIM y PEM calculamos la resistencia inicial adecuada (en cmH₂O) y reevaluamos periódicamente para progresar con seguridad sin fatiga excesiva."
      };
      if (panel && copy[mode]) {
        panel.innerHTML = `<p style="margin:0; color:var(--ink-secondary);">${copy[mode]}</p>`;
      }
      return;
    }

    if (e.target.closest("[data-reset-catalog]")) {
      catalogState.query = ""; catalogState.cat = "all";
      const input = document.getElementById("catalog-search-input"); if(input) input.value = "";
      document.querySelectorAll(".cat-pill").forEach(b => {const on = b.dataset.catFilter === "all"; b.classList.toggle("active",on); b.setAttribute("aria-pressed",String(on));});
      updateCatalogGrid(); input?.focus(); return;
    }
    const catPill = e.target.closest("[data-cat-filter]");
    if (catPill) {
      catalogState.cat = catPill.dataset.catFilter;
      document.querySelectorAll(".cat-pill").forEach(b => b.setAttribute("aria-pressed",String(b === catPill)));
      document.querySelectorAll(".cat-pill").forEach((b) => b.classList.toggle("active", b === catPill));
      updateCatalogGrid();
      return;
    }

    const thumbBtn = e.target.closest("[data-pm-thumb]");
    if (thumbBtn) {
      document.getElementById("pm-main-img").src = thumbBtn.dataset.pmThumb;
      document.querySelectorAll(".pm-thumb-btn").forEach((b) => b.classList.toggle("active", b === thumbBtn));
      return;
    }

    const varChip = e.target.closest("[data-variant-idx]");
    if (varChip && activeModalProduct) {
      const idx = Number(varChip.dataset.variantIdx);
      activeSelectedVariant = activeModalProduct.variants[idx] || null;
      document.querySelectorAll(".variant-chip").forEach((b) => b.classList.toggle("active", b === varChip));
      document.querySelectorAll('.variant-chip').forEach(b => b.setAttribute('aria-pressed',String(b === varChip)));
      syncProductSelection();
      return;
    }

    if (e.target.id === "pm-clinical-anchor") {
      closeAllModals();
      return;
    }
  });

  // Search input live filtering
  document.addEventListener("input", (e) => {
    if (e.target.id === "catalog-search-input") {
      catalogState.query = e.target.value;
      updateCatalogGrid();
    }
    if (e.target.id === "cm-message" || e.target.id === "cm-area") {
      updateWhatsAppHref();
    }
  });

  // Modal close controls
  document.getElementById("pm-close").addEventListener("click", closeAllModals);
  document.getElementById("cm-close").addEventListener("click", closeAllModals);
  document.getElementById("lb-close").addEventListener("click", closeAllModals);
  document.getElementById("cm-privacy-link").addEventListener("click", closeAllModals);

  [productModal, consultModal, lightboxModal].forEach((backdrop) => {
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) closeAllModals();
    });
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") { closeAllModals(); if (mobileDrawer.classList.contains("open")) mobileClose.click(); }
    const active = document.querySelector(".modal-backdrop.open") || document.querySelector(".mobile-drawer.open");
    if(active && e.key === "Tab") {
      const items = [...active.querySelectorAll('a[href],button,input,textarea,select,[tabindex="0"]')].filter(el => !el.disabled && el.getClientRects().length);
      const first=items[0], last=items[items.length-1];
      if(e.shiftKey && (document.activeElement===first || !active.contains(document.activeElement))) { e.preventDefault(); last?.focus(); }
      else if(!e.shiftKey && (document.activeElement===last || !active.contains(document.activeElement))) { e.preventDefault(); first?.focus(); }
    }
    if((e.key === "Enter" || e.key === " ") && e.target.matches('[role="button"][data-open-product]')) { e.preventDefault(); e.target.click(); }
  });

  // Product modal CTAs
  document.getElementById("pm-btn-disponibilidad").addEventListener("click", () => {
    if (!activeModalProduct) return;
    const label = productReference(activeModalProduct, activeSelectedVariant);
    openConsultModal("disponibilidad", label);
  });

  document.getElementById("pm-btn-asesoramiento").addEventListener("click", () => {
    if (!activeModalProduct) return;
    const label = productReference(activeModalProduct, activeSelectedVariant);
    openConsultModal("medicaer", label);
  });

  // Consult tabs
  document.getElementById("tab-cita").addEventListener("click", () => setConsultMode("cita"));
  document.getElementById("tab-medicaer").addEventListener("click", () => setConsultMode("medicaer"));

  // Prepare a message; no request is claimed as delivered by this static site.
  function prepareContact(form, nameId, contactId, areaId, messageId, feedbackId) {
    if (!form.reportValidity()) return;
    const name = document.getElementById(nameId).value.trim();
    const contact = document.getElementById(contactId).value.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact) && !/^\+?[\d\s().-]{7,20}$/.test(contact)) {
      const field = document.getElementById(contactId);
      field.setCustomValidity('Introduce un teléfono o un correo electrónico válido.');
      field.reportValidity();
      field.addEventListener('input', () => field.setCustomValidity(''), {once:true});
      return;
    }
    const area = document.getElementById(areaId).value;
    const message = document.getElementById(messageId).value.trim();
    const text = 'Hola, soy ' + name + '. Contacto: ' + contact + '. Consulta: ' + area + '. ' + message;
    const feedback = document.getElementById(feedbackId);
    feedback.hidden = false;
    feedback.setAttribute('role','status');
    feedback.innerHTML = '<strong>Tu mensaje está preparado.</strong><p>Revisa el texto y envíalo en WhatsApp. La solicitud se enviará cuando pulses Enviar allí; la cita queda pendiente de confirmación por la clínica.</p><a class="btn btn-primary" target="_blank" rel="noopener" href="' + WHATSAPP_BASE + encodeURIComponent(text) + '">Continuar en WhatsApp</a>';
  }
  document.getElementById('consult-form').addEventListener('submit', (e) => {
    e.preventDefault();
    prepareContact(e.target,'cm-name','cm-contact','cm-area','cm-message','cm-feedback');
  });
  document.addEventListener('submit', (e) => {
    if(e.target.id !== 'inline-contact-form')return;
    e.preventDefault();
    prepareContact(e.target,'ic-name','ic-phone','ic-tipo','ic-msg','ic-feedback');
  });

  // Mobile drawer toggle
  mobileToggle.addEventListener("click", () => {
    mobileDrawer.classList.add("open");
    mobileDrawer.setAttribute("aria-hidden", "false");
    mobileToggle.setAttribute("aria-expanded", "true");
    document.body.style.overflow = "hidden"; mobileClose.focus();
  });
  mobileClose.addEventListener("click", () => {
    mobileDrawer.classList.remove("open");
    mobileDrawer.setAttribute("aria-hidden", "true");
    mobileToggle.setAttribute("aria-expanded", "false");
    document.body.style.overflow = ""; mobileToggle.focus();
  });
  mobileDrawer.addEventListener("click", (e) => {
    if (e.target === mobileDrawer) {
      mobileDrawer.classList.remove("open");
      mobileDrawer.setAttribute("aria-hidden", "true");
      mobileToggle.setAttribute("aria-expanded", "false"); document.body.style.overflow = ""; mobileToggle.focus();
    }
  });

  // Sticky header shadow
  window.addEventListener("scroll", () => {
    header.classList.toggle("scrolled", window.scrollY > 18);
  });

  window.addEventListener("hashchange", renderRoute);
  renderRoute();
})();


