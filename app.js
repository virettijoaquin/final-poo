(function () {
  const STORAGE_KEY_MASTERY = "uade_poo_final_mastery_v1";
  const STORAGE_KEY_THEME = "uade_poo_final_theme_v1";

  const state = {
    view: "resumen", // 'resumen' | 'uva' | 'adelantado' | 'relations' | 'glossary' | 'quiz' | 'roadmap'
    activeUvaId: "uva1",
    resumenUvaFilter: "all",
    studyMode: "full", // 'full' | 'express' | 'relations_only' | 'pending'
    searchQuery: "",
    mastered: loadMastery(),
    selectedRelationTopicId: "uva1-pilares-ocultamiento",
    oralBlindMode: false,
    oralRevealed: false,
    glossaryUvaFilter: "all",
    quizUvaFilter: "all",
    adelFilter: "all", // 'all' | 'vf' | 'oral'
    adelSimMode: false,
    adelRevealed: {},
    adelGuesses: {}
  };

  function loadMastery() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY_MASTERY);
      return raw ? JSON.parse(raw) : {};
    } catch (e) {
      return {};
    }
  }

  function saveMastery() {
    try {
      localStorage.setItem(STORAGE_KEY_MASTERY, JSON.stringify(state.mastered));
    } catch (e) {
      // ignore storage errors
    }
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function getAllTopics() {
    const list = [];
    (window.STUDY_DATA.uvas || []).forEach((uva) => {
      uva.topics.forEach((t) => {
        list.push({ ...t, uvaId: uva.id, uvaNumber: uva.number, uvaTitle: uva.title });
      });
    });
    return list;
  }

  function findTopicById(topicId) {
    return getAllTopics().find((t) => t.id === topicId) || null;
  }

  function stripHtml(html) {
    return String(html || "").replace(/<[^>]*>/g, " ");
  }

  function topicMatchesQuery(topic, q) {
    if (!q) return true;
    const needle = q.toLowerCase();
    const haystack = [
      topic.code,
      topic.title,
      (topic.tags || []).join(" "),
      topic.story && topic.story.title,
      stripHtml(topic.story && topic.story.content),
      stripHtml(topic.technical && topic.technical.content),
      stripHtml(topic.examTrap),
      topic.mnemonic && topic.mnemonic.acronym,
      stripHtml(topic.mnemonic && topic.mnemonic.content),
      topic.example && topic.example.title,
      ((topic.example && topic.example.blocks) || []).map((b) => b.code).join(" "),
      (topic.relations || []).map((r) => r.targetName + " " + r.explanation).join(" "),
      (topic.glossary || []).map((g) => g.term + " " + g.definition).join(" ")
    ]
      .join(" ")
      .toLowerCase();
    return haystack.includes(needle);
  }

  function updateGlobalProgress() {
    const all = getAllTopics();
    const doneCount = all.filter((t) => !!state.mastered[t.id]).length;
    const pct = all.length ? Math.round((doneCount / all.length) * 100) : 0;
    const label = document.getElementById("progress-label");
    const fill = document.getElementById("progress-fill");
    if (label) label.textContent = `${doneCount}/${all.length} temas (${pct}%)`;
    if (fill) fill.style.width = `${pct}%`;
  }

  function renderSidebar() {
    const uvaNav = document.getElementById("uva-nav-list");
    const toolNav = document.getElementById("tool-nav-list");
    if (!uvaNav || !toolNav) return;

    const loadedMap = {};
    (window.STUDY_DATA.uvas || []).forEach((u) => {
      loadedMap[u.id] = u;
    });

    uvaNav.innerHTML = (window.STUDY_DATA.roadmap || [])
      .map((item) => {
        const loadedUva = loadedMap[item.id];
        const isActive = state.view === "uva" && state.activeUvaId === item.id;
        if (loadedUva) {
          const done = loadedUva.topics.filter((t) => !!state.mastered[t.id]).length;
          const total = loadedUva.topics.length;
          const subnav = isActive
            ? `<ul class="topic-subnav">
                ${loadedUva.topics
                  .map(
                    (t) => `<li>
                      <button type="button" class="${state.mastered[t.id] ? "done" : ""}" data-jump-topic="${t.id}">
                        <span>${state.mastered[t.id] ? "✓" : "•"}</span>
                        <span>${escapeHtml(t.code)} ${escapeHtml(t.title)}</span>
                      </button>
                    </li>`
                  )
                  .join("")}
              </ul>`
            : "";
          return `<li>
            <button type="button" class="nav-btn ${isActive ? "active" : ""}" data-select-uva="${item.id}">
              <span>📘 ${escapeHtml(item.number)}</span>
              <span class="nav-pill">${done}/${total}</span>
            </button>
            ${subnav}
          </li>`;
        } else {
          return `<li>
            <button type="button" class="nav-btn locked" data-open-roadmap="${item.id}" title="Pendiente: ${escapeHtml(item.source)}">
              <span>⏳ ${escapeHtml(item.number)}</span>
              <span class="nav-pill">${escapeHtml(item.source)}</span>
            </button>
          </li>`;
        }
      })
      .join("");

    const adelCount = (window.STUDY_DATA.adelantado || []).length;
    const tools = [
      { id: "resumen", icon: "⚡", label: "Resumen al Grano (6 UVAs)", hot: true, pill: "Express" },
      { id: "adelantado", icon: "🔥", label: "Examen Adelantado", hot: true, pill: `${adelCount}` },
      { id: "relations", icon: "🕸️", label: "Red de Relaciones (Oral)" },
      { id: "glossary", icon: "📚", label: "Glosario Maestro" },
      { id: "quiz", icon: "🎯", label: "Autoevaluación Final" },
      { id: "roadmap", icon: "🗺️", label: "Mapa de UVAs (1 a 6)" }
    ];

    toolNav.innerHTML = tools
      .map(
        (tool) => `<li>
          <button type="button" class="nav-btn ${tool.hot ? "hot-tab" : ""} ${state.view === tool.id ? "active" : ""}" data-select-view="${tool.id}">
            <span>${tool.icon} ${escapeHtml(tool.label)}</span>
            ${tool.pill ? `<span class="nav-pill">${escapeHtml(tool.pill)}</span>` : ""}
          </button>
        </li>`
      )
      .join("");

    updateGlobalProgress();
  }

  function renderToolbarModes() {
    const container = document.getElementById("study-mode-chips");
    if (!container) return;
    if (state.view !== "uva") {
      container.style.display = "none";
      return;
    }
    container.style.display = "flex";
    const modes = [
      { id: "full", label: "📖 Estudio Completo" },
      { id: "express", label: "⚡ Repaso Express (Pre-Examen)" },
      { id: "relations_only", label: "🔗 Solo Relaciones" },
      { id: "pending", label: "⏳ Solo Pendientes" }
    ];
    container.innerHTML = modes
      .map(
        (m) =>
          `<button type="button" class="mode-chip ${state.studyMode === m.id ? "active" : ""}" data-study-mode="${m.id}">${escapeHtml(m.label)}</button>`
      )
      .join("");
  }

  function renderTopicCard(topic) {
    const isDone = !!state.mastered[topic.id];
    const express = state.studyMode === "express";
    const relOnly = state.studyMode === "relations_only";

    const storyHtml =
      !relOnly && topic.story
        ? `<section class="pillar pillar-story">
            <div class="pillar-label">📖 1. El Cuentito (Analogía para fijar la idea)</div>
            <h4>${escapeHtml(topic.story.title)}</h4>
            <div>${topic.story.content}</div>
          </section>`
        : "";

    const techHtml =
      !express && !relOnly && topic.technical
        ? `<section class="pillar pillar-tech">
            <div class="pillar-label">⚙️ 2. Explicación Técnica (Nivel Mesa de Final)</div>
            <div>${topic.technical.content}</div>
          </section>`
        : "";

    const trapHtml =
      !relOnly && topic.examTrap
        ? `<section class="pillar pillar-trap">
            <div class="pillar-label">⚠️ Pregunta / Trampa Típica de Final</div>
            <div>${topic.examTrap}</div>
          </section>`
        : "";

    const codeHtml =
      !express && !relOnly && topic.example
        ? `<section class="pillar pillar-code">
            <div class="pillar-label">💻 3. Ejemplo Aplicado (${escapeHtml(topic.example.title)})</div>
            <p>${topic.example.explanation || ""}</p>
            ${(topic.example.blocks || [])
              .map(
                (b, idx) => `<div class="code-block-wrap">
                  <div class="code-block-header">
                    <span>${escapeHtml(b.lang)} — ${escapeHtml(b.label)}</span>
                    <button type="button" class="copy-btn" data-copy-code="${topic.id}-${idx}">Copiar</button>
                  </div>
                  <pre class="code-pre"><code id="code-${topic.id}-${idx}">${escapeHtml(b.code)}</code></pre>
                </div>`
              )
              .join("")}
          </section>`
        : "";

    const mnemoHtml =
      !relOnly && topic.mnemonic
        ? `<section class="pillar pillar-mnemo">
            <div class="pillar-label">🧠 Regla Mnemotécnica</div>
            <div><span class="mnemo-acronym">${escapeHtml(topic.mnemonic.acronym)}</span></div>
            <h4>${escapeHtml(topic.mnemonic.title)}</h4>
            <div>${topic.mnemonic.content}</div>
          </section>`
        : "";

    const relationsHtml =
      topic.relations && topic.relations.length
        ? `<section class="pillar pillar-rel">
            <div class="pillar-label">🔗 4. Red de Relaciones (¿Con qué temas de la materia se conecta?)</div>
            <div class="relations-grid">
              ${topic.relations
                .map((rel) => {
                  const targetExists = !!findTopicById(rel.targetId);
                  return `<div class="rel-card ${targetExists ? "clickable" : ""}" ${
                    targetExists ? `data-goto-topic="${rel.targetId}" title="Ir a este tema"` : ""
                  }>
                    <div class="rel-top">
                      <span class="rel-uva-badge">${escapeHtml(rel.targetUva)}</span>
                      <span class="rel-type">${escapeHtml(rel.type)}${targetExists ? " ↗" : ""}</span>
                    </div>
                    <div class="rel-target">${escapeHtml(rel.targetName)}</div>
                    <div class="rel-desc">${escapeHtml(rel.explanation)}</div>
                  </div>`;
                })
                .join("")}
            </div>
          </section>`
        : "";

    const glossaryHtml =
      !express && !relOnly && topic.glossary && topic.glossary.length
        ? `<section class="mini-glossary">
            <div class="pillar-label" style="color: var(--primary);">📚 5. Glosario Clave del Tema</div>
            <dl class="glossary-dl">
              ${topic.glossary
                .map(
                  (g) => `<div class="glossary-item">
                    <dt>${escapeHtml(g.term)}</dt>
                    <dd>${escapeHtml(g.definition)}</dd>
                  </div>`
                )
                .join("")}
            </dl>
          </section>`
        : "";

    const quizHtml =
      !relOnly && topic.quiz && topic.quiz.length
        ? `<section class="quiz-box">
            <div class="pillar-label" style="color: var(--accent-ok);">🎯 Active Recall — Probá responder sin mirar y desplegá</div>
            ${topic.quiz
              .map(
                (qz) => `<div class="quiz-item">
                  <button type="button" class="quiz-q" data-toggle-quiz>
                    <span>❓ ${escapeHtml(qz.q)}</span>
                    <span>▾</span>
                  </button>
                  <div class="quiz-a"><strong>Respuesta modelo:</strong> ${escapeHtml(qz.a)}</div>
                </div>`
              )
              .join("")}
          </section>`
        : "";

    return `<article class="topic-card ${isDone ? "mastered" : ""}" id="topic-${topic.id}">
      <header class="topic-header">
        <div class="topic-title-group">
          <div class="topic-badges">
            <span class="topic-code">${escapeHtml(topic.code)}</span>
            ${topic.highYield ? `<span class="yield-badge">🔥 Fija de Final</span>` : ""}
            ${(topic.tags || []).map((tag) => `<span class="tag-chip">${escapeHtml(tag)}</span>`).join("")}
          </div>
          <h3>${escapeHtml(topic.title)}</h3>
        </div>
        <div style="display:flex; gap:8px; align-items:center;">
          <button type="button" class="action-btn" data-open-rel-hub="${topic.id}" title="Ver mapa relacional completo de este tema">🕸️ Mapa</button>
          <button type="button" class="mastery-btn ${isDone ? "done" : ""}" data-toggle-mastery="${topic.id}">
            ${isDone ? "✅ Dominado" : "⬜ Marcar dominado"}
          </button>
        </div>
      </header>
      <div class="topic-body">
        ${storyHtml}
        ${techHtml}
        ${trapHtml}
        ${codeHtml}
        ${mnemoHtml}
        ${relationsHtml}
        ${glossaryHtml}
        ${quizHtml}
      </div>
    </article>`;
  }

  function renderUvaView(container) {
    const q = state.searchQuery.trim();

    // If user typed a global search query, search across ALL loaded UVAs!
    if (q) {
      const matches = getAllTopics().filter((t) => topicMatchesQuery(t, q));
      container.innerHTML = `
        <div class="uva-hero">
          <div class="uva-hero-top">
            <span class="uva-kicker">🔎 Búsqueda Global</span>
            <button type="button" class="action-btn" id="clear-search-btn">✕ Limpiar búsqueda</button>
          </div>
          <h2>Resultados para "${escapeHtml(q)}" (${matches.length})</h2>
          <p class="uva-subtitle">Buscando en cuentitos, explicaciones técnicas, código, reglas mnemotécnicas, relaciones y glosarios de todas las UVAs cargadas.</p>
        </div>
        ${
          matches.length
            ? matches.map((t) => renderTopicCard(t)).join("")
            : `<div class="uva-hero"><p>No se encontraron coincidencias para "${escapeHtml(q)}".</p></div>`
        }
      `;
      return;
    }

    const uva = (window.STUDY_DATA.uvas || []).find((u) => u.id === state.activeUvaId) || window.STUDY_DATA.uvas[0];
    if (!uva) return;

    let topicsToShow = uva.topics;
    if (state.studyMode === "pending") {
      topicsToShow = topicsToShow.filter((t) => !state.mastered[t.id]);
    }

    const doneInUva = uva.topics.filter((t) => !!state.mastered[t.id]).length;

    container.innerHTML = `
      <section class="uva-hero">
        <div class="uva-hero-top">
          <span class="uva-kicker">${escapeHtml(uva.number)} · Fuente: ${escapeHtml(uva.sourceFile)}</span>
          <span class="nav-pill" style="font-size:12.5px; padding:4px 12px;">Progreso ${escapeHtml(uva.number)}: <strong>${doneInUva}/${uva.topics.length}</strong> dominados</span>
        </div>
        <h2>${escapeHtml(uva.title)}</h2>
        <p class="uva-subtitle">${escapeHtml(uva.subtitle)}</p>
        <div class="uva-cheatsheet">${uva.cheatSheetSummary}</div>
        <div class="biblio-list">
          ${(uva.bibliography || []).map((b) => `<span class="biblio-tag">📖 ${escapeHtml(b)}</span>`).join("")}
        </div>
      </section>

      <section class="study-banner">
        <div class="study-tip-card">
          <strong>1️⃣ Leé el Cuentito + Mnemotecnia</strong>
          <span>Codificación dual: anclá primero la imagen mental antes de ir a la definición formal.</span>
        </div>
        <div class="study-tip-card">
          <strong>2️⃣ Dominá Técnica + Trampa de Final</strong>
          <span>Prestá atención a las distinciones finas (ej. Encapsular ≠ Ocultar, Agregación ≠ Composición).</span>
        </div>
        <div class="study-tip-card">
          <strong>3️⃣ Entrená las Relaciones</strong>
          <span>En un oral de UADE brillás cuando conectás un concepto de UVA 1 con UVAs 2, 3, 4, 5 y 6.</span>
        </div>
        <div class="study-tip-card">
          <strong>4️⃣ Cerrá con Active Recall</strong>
          <span>Intentá responder en voz alta las preguntas al pie de cada tarjeta antes de abrir la respuesta.</span>
        </div>
      </section>

      ${
        topicsToShow.length
          ? topicsToShow.map((t) => renderTopicCard(t)).join("")
          : `<div class="uva-hero">
              <h2>🎉 ¡Dominaste todos los temas de ${escapeHtml(uva.number)}!</h2>
              <p class="uva-subtitle">Cambiá el filtro a "Estudio Completo" o pasá al Simulador Oral de Relaciones para ponerte a prueba.</p>
            </div>`
      }
    `;
  }

  function renderRelationsHub(container) {
    const allTopics = getAllTopics();
    const current = findTopicById(state.selectedRelationTopicId) || allTopics[0];
    if (!current) return;

    // Also compute incoming relations from other loaded topics that point to current.id!
    const incoming = [];
    allTopics.forEach((t) => {
      if (t.id === current.id) return;
      (t.relations || []).forEach((r) => {
        if (r.targetId === current.id) {
          incoming.push({
            fromId: t.id,
            fromCode: t.code,
            fromTitle: t.title,
            fromUva: t.uvaNumber,
            type: r.type,
            explanation: r.explanation
          });
        }
      });
    });

    const outgoing = current.relations || [];
    const hideConnections = state.oralBlindMode && !state.oralRevealed;

    container.innerHTML = `
      <section class="uva-hero">
        <div class="uva-hero-top">
          <span class="uva-kicker">🕸️ Entrenador de Relaciones para Mesa de Final</span>
        </div>
        <h2>"Hablame de este tema... ¿y con qué otros conceptos de la materia se relaciona?"</h2>
        <p class="uva-subtitle">Elegí cualquier tema (o sorteá uno al azar) para ver todas sus conexiones salientes hacia toda la materia (UVAs 1 a 6) y entrantes desde otros temas.</p>
      </section>

      <div class="hub-controls">
        <select class="hub-select" id="rel-topic-select">
          ${allTopics
            .map(
              (t) =>
                `<option value="${t.id}" ${t.id === current.id ? "selected" : ""}>[${escapeHtml(t.uvaNumber)} - ${escapeHtml(
                  t.code
                )}] ${escapeHtml(t.title)}</option>`
            )
            .join("")}
        </select>
        <button type="button" class="action-btn" id="random-rel-btn">🎲 Sortear tema de examen oral</button>
        <button type="button" class="mode-chip ${state.oralBlindMode ? "active" : ""}" id="toggle-blind-oral">
          ${state.oralBlindMode ? "🙈 Modo Simulacro Oral: ACTIVO" : "👁️ Activar Modo Simulacro Oral (Ocultar)"}
        </button>
      </div>

      <div class="hub-center-node">
        <div class="topic-badges" style="margin-bottom:8px;">
          <span class="topic-code">${escapeHtml(current.uvaNumber)} · ${escapeHtml(current.code)}</span>
          <span class="tag-chip">Mnemotecnia: ${escapeHtml(current.mnemonic ? current.mnemonic.acronym : "")}</span>
        </div>
        <h3 style="font-size:22px; margin-bottom:8px;">🎯 Tema central: ${escapeHtml(current.title)}</h3>
        <div class="oral-prompt-box">
          <strong>Consigna de mesa oral:</strong> Definí brevemente <em>${escapeHtml(
            current.title
          )}</em> y mencioná al menos <strong>${Math.min(
            4,
            outgoing.length
          )} temas de distintas UVAs</strong> con los que se vincule, explicando el porqué técnico de cada relación.
        </div>
        <button type="button" class="action-btn" data-goto-topic="${current.id}">📖 Ir al desarrollo completo de este tema</button>
      </div>

      ${
        hideConnections
          ? `<div class="uva-hero" style="text-align:center;">
              <h3>🧠 Pensá en voz alta tus conexiones primero...</h3>
              <p class="uva-subtitle" style="margin-top:6px;">Hay <strong>${outgoing.length} relaciones clave</strong> (y ${incoming.length} referencias cruzadas entrantes) listas para verificar.</p>
              <button type="button" class="mode-chip active" id="reveal-oral-btn" style="font-size:14.5px; padding:10px 20px;">✨ Revelar Red de Relaciones Completa</button>
            </div>`
          : `
            <h3 style="margin: 18px 0 10px;">↗️ Se relaciona directamente con (${outgoing.length} puentes conceptuales):</h3>
            <div class="relations-grid">
              ${outgoing
                .map((rel) => {
                  const targetExists = !!findTopicById(rel.targetId);
                  return `<div class="rel-card ${targetExists ? "clickable" : ""}" ${
                    targetExists ? `data-hub-switch="${rel.targetId}" title="Centrar el mapa en este tema"` : ""
                  }>
                    <div class="rel-top">
                      <span class="rel-uva-badge">${escapeHtml(rel.targetUva)}</span>
                      <span class="rel-type">${escapeHtml(rel.type)}${targetExists ? " · Centrar ⟲" : ""}</span>
                    </div>
                    <div class="rel-target">${escapeHtml(rel.targetName)}</div>
                    <div class="rel-desc">${escapeHtml(rel.explanation)}</div>
                  </div>`;
                })
                .join("")}
            </div>

            ${
              incoming.length
                ? `<h3 style="margin: 26px 0 10px;">↙️ Otros temas cargados que apuntan hacia acá (${incoming.length}):</h3>
                  <div class="relations-grid">
                    ${incoming
                      .map(
                        (inc) => `<div class="rel-card clickable" data-hub-switch="${inc.fromId}" title="Centrar el mapa en este tema">
                          <div class="rel-top">
                            <span class="rel-uva-badge">${escapeHtml(inc.fromUva)} · ${escapeHtml(inc.fromCode)}</span>
                            <span class="rel-type">${escapeHtml(inc.type)} · Centrar ⟲</span>
                          </div>
                          <div class="rel-target">${escapeHtml(inc.fromTitle)}</div>
                          <div class="rel-desc">${escapeHtml(inc.explanation)}</div>
                        </div>`
                      )
                      .join("")}
                  </div>`
                : ""
            }
          `
      }
    `;
  }

  function renderMasterGlossary(container) {
    const q = state.searchQuery.trim().toLowerCase();
    const entries = [];
    getAllTopics().forEach((t) => {
      if (state.glossaryUvaFilter !== "all" && t.uvaId !== state.glossaryUvaFilter) return;
      (t.glossary || []).forEach((g) => {
        if (q && !(g.term.toLowerCase().includes(q) || g.definition.toLowerCase().includes(q))) return;
        entries.push({
          term: g.term,
          definition: g.definition,
          uvaId: t.uvaId,
          uvaNumber: t.uvaNumber,
          topicId: t.id,
          topicTitle: t.title
        });
      });
    });

    entries.sort((a, b) => a.term.localeCompare(b.term, "es"));

    container.innerHTML = `
      <section class="uva-hero">
        <div class="uva-hero-top">
          <span class="uva-kicker">📚 Glosario Técnico Maestro</span>
          <span class="nav-pill">${entries.length} definiciones precisas</span>
        </div>
        <h2>Definiciones exactas listas para examen escrito u oral</h2>
        <p class="uva-subtitle">Podés filtrar con la barra de búsqueda superior o por UVA, y hacer clic en cualquier término para ir a su explicación completa.</p>
        <div style="display:flex; gap:8px; margin-top:12px; flex-wrap:wrap;">
          <button type="button" class="mode-chip ${state.glossaryUvaFilter === "all" ? "active" : ""}" data-gloss-filter="all">Todas las UVAs cargadas</button>
          ${(window.STUDY_DATA.uvas || [])
            .map(
              (u) =>
                `<button type="button" class="mode-chip ${state.glossaryUvaFilter === u.id ? "active" : ""}" data-gloss-filter="${u.id}">${escapeHtml(
                  u.number
                )}</button>`
            )
            .join("")}
        </div>
      </section>

      <div class="glossary-dl">
        ${entries
          .map(
            (e) => `<div class="glossary-item" style="cursor:pointer;" data-goto-topic="${e.topicId}" title="Ir a ${escapeHtml(e.topicTitle)}">
              <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:4px;">
                <dt style="margin:0;">${escapeHtml(e.term)}</dt>
                <span class="rel-uva-badge">${escapeHtml(e.uvaNumber)} ↗</span>
              </div>
              <dd>${escapeHtml(e.definition)}</dd>
            </div>`
          )
          .join("")}
      </div>
    `;
  }

  function renderQuizBank(container) {
    const q = state.searchQuery.trim().toLowerCase();
    const questions = [];
    getAllTopics().forEach((t) => {
      if (state.quizUvaFilter !== "all" && t.uvaId !== state.quizUvaFilter) return;
      (t.quiz || []).forEach((item) => {
        if (q && !(item.q.toLowerCase().includes(q) || item.a.toLowerCase().includes(q))) return;
        questions.push({
          ...item,
          uvaNumber: t.uvaNumber,
          topicCode: t.code,
          topicTitle: t.title,
          topicId: t.id
        });
      });
    });

    container.innerHTML = `
      <section class="uva-hero">
        <div class="uva-hero-top">
          <span class="uva-kicker">🎯 Simulacro de Preguntas de Final (Active Recall)</span>
          <span class="nav-pill">${questions.length} preguntas clave</span>
        </div>
        <h2>Practicá recuperación activa antes de mirar la respuesta</h2>
        <p class="uva-subtitle">La evidencia científica de estudio muestra que forzarte a recuperar la respuesta de memoria fija el triple que releer pasivamente.</p>
        <div style="display:flex; gap:8px; margin-top:12px; flex-wrap:wrap;">
          <button type="button" class="mode-chip ${state.quizUvaFilter === "all" ? "active" : ""}" data-quiz-filter="all">Todas</button>
          ${(window.STUDY_DATA.uvas || [])
            .map(
              (u) =>
                `<button type="button" class="mode-chip ${state.quizUvaFilter === u.id ? "active" : ""}" data-quiz-filter="${u.id}">${escapeHtml(
                  u.number
                )}</button>`
            )
            .join("")}
          <button type="button" class="action-btn" id="expand-all-quiz">Desplegar todas</button>
          <button type="button" class="action-btn" id="collapse-all-quiz">Ocultar todas</button>
        </div>
      </section>

      <div style="display:flex; flex-direction:column; gap:12px;">
        ${questions
          .map(
            (qz, idx) => `<div class="quiz-item" style="margin:0;">
              <button type="button" class="quiz-q" data-toggle-quiz>
                <span><strong>[${escapeHtml(qz.uvaNumber)} · ${escapeHtml(qz.topicCode)}]</strong> #${idx + 1}. ${escapeHtml(qz.q)}</span>
                <span>▾</span>
              </button>
              <div class="quiz-a">
                <p><strong>Respuesta modelo:</strong> ${escapeHtml(qz.a)}</p>
                <div style="margin-top:8px;">
                  <button type="button" class="action-btn" data-goto-topic="${qz.topicId}">📖 Repasar tema: ${escapeHtml(qz.topicTitle)}</button>
                </div>
              </div>
            </div>`
          )
          .join("")}
      </div>
    `;
  }

  function renderResumenView(container) {
    const q = state.searchQuery.trim().toLowerCase();
    const allBlocks = window.STUDY_DATA.resumen || [];

    const filteredBlocks = allBlocks
      .filter((b) => state.resumenUvaFilter === "all" || b.uvaId === state.resumenUvaFilter)
      .map((b) => {
        if (!q) return b;
        const blockHit =
          b.number.toLowerCase().includes(q) ||
          b.title.toLowerCase().includes(q) ||
          b.oneLiner.toLowerCase().includes(q);
        if (blockHit) return b;
        const matchingEssentials = (b.essentials || []).filter(
          (e) => e.term.toLowerCase().includes(q) || e.core.toLowerCase().includes(q)
        );
        const matchingTraps = (b.traps || []).filter((t) => t.toLowerCase().includes(q));
        const matchingMnemo = (b.mnemonics || []).filter((m) => m.toLowerCase().includes(q));
        if (!matchingEssentials.length && !matchingTraps.length && !matchingMnemo.length) return null;
        return {
          ...b,
          essentials: matchingEssentials.length ? matchingEssentials : b.essentials,
          traps: matchingTraps.length ? matchingTraps : b.traps,
          mnemonics: matchingMnemo.length ? matchingMnemo : b.mnemonics
        };
      })
      .filter(Boolean);

    container.innerHTML = `
      <section class="uva-hero">
        <div class="uva-hero-top">
          <span class="uva-kicker">⚡ Resumen al Grano · Especial Celu / Pre-Examen</span>
          <span class="nav-pill">6 UVAs condensadas</span>
        </div>
        <h2>Lo Importante al Grano por UVA (Sin Relleno)</h2>
        <p class="uva-subtitle">Definiciones exactas, versus clave, mnemotecnias y alertas V/F de toda la materia para repasar rápido desde el celular.</p>
      </section>

      <div class="resumen-jump-strip">
        <button type="button" class="mode-chip ${state.resumenUvaFilter === "all" ? "active" : ""}" data-resumen-filter="all">Todas (UVA 1 a 6)</button>
        ${allBlocks
          .map(
            (b) =>
              `<button type="button" class="mode-chip ${
                state.resumenUvaFilter === b.uvaId ? "active" : ""
              }" data-resumen-filter="${b.uvaId}">${escapeHtml(b.number)}</button>`
          )
          .join("")}
      </div>

      ${
        filteredBlocks.length
          ? filteredBlocks
              .map(
                (b) => `<article class="resumen-uva-block" id="resumen-${b.uvaId}">
                  <header class="resumen-uva-head">
                    <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap; margin-bottom:6px;">
                      <span class="uva-kicker">${escapeHtml(b.number)}</span>
                      <button type="button" class="action-btn" data-select-uva="${b.uvaId}">📖 Ir a ${escapeHtml(
                  b.number
                )} completa →</button>
                    </div>
                    <h3 style="font-size:18.5px; line-height:1.3;">${escapeHtml(b.title)}</h3>
                    <p class="resumen-oneliner">${escapeHtml(b.oneLiner)}</p>
                  </header>

                  <div class="resumen-mnemo-list">
                    ${(b.mnemonics || [])
                      .map((m) => `<div class="resumen-mnemo-pill"><strong>🧠 Mnemotecnia:</strong> ${escapeHtml(m)}</div>`)
                      .join("")}
                  </div>

                  <div class="resumen-items">
                    ${(b.essentials || [])
                      .map(
                        (item) => `<div class="resumen-row">
                          <div class="resumen-term">▸ ${escapeHtml(item.term)}</div>
                          <div class="resumen-core">${escapeHtml(item.core)}</div>
                        </div>`
                      )
                      .join("")}
                  </div>

                  ${
                    b.traps && b.traps.length
                      ? `<div class="resumen-traps">
                          <div class="pillar-label" style="color:var(--accent-trap); margin-bottom:4px;">⚠️ No caigas en estas trampas de final</div>
                          <ul>
                            ${b.traps.map((tr) => `<li>${escapeHtml(tr)}</li>`).join("")}
                          </ul>
                        </div>`
                      : ""
                  }
                </article>`
              )
              .join("")
          : `<div class="uva-hero"><p>Sin resultados en el resumen para "${escapeHtml(q)}".</p></div>`
      }
    `;
  }

  function renderMobileBottomNav() {
    const nav = document.getElementById("mobile-bottom-nav");
    if (!nav) return;
    const tabs = [
      { id: "resumen", icon: "⚡", label: "Al Grano", type: "view" },
      { id: "uva", icon: "📘", label: "UVAs", type: "uva" },
      { id: "adelantado", icon: "🔥", label: "Adelantado", type: "view" },
      { id: "relations", icon: "🕸️", label: "Relaciones", type: "view" },
      { id: "quiz", icon: "🎯", label: "Quiz", type: "view" }
    ];
    nav.innerHTML = tabs
      .map((tb) => {
        const isActive = state.view === tb.id;
        const attr = tb.type === "uva" ? `data-select-uva="${state.activeUvaId}"` : `data-select-view="${tb.id}"`;
        return `<button type="button" class="mob-tab-btn ${isActive ? "active" : ""}" ${attr}>
          <span class="mob-ico">${tb.icon}</span>
          <span>${escapeHtml(tb.label)}</span>
        </button>`;
      })
      .join("");
  }

  function closeMobileSidebar() {
    document.getElementById("sidebar")?.classList.remove("open");
    document.getElementById("sidebar-backdrop")?.classList.remove("open");
  }

  function toggleMobileSidebar() {
    const sb = document.getElementById("sidebar");
    const bd = document.getElementById("sidebar-backdrop");
    if (!sb) return;
    const willOpen = !sb.classList.contains("open");
    sb.classList.toggle("open", willOpen);
    bd?.classList.toggle("open", willOpen);
  }

  function renderAdelantadoView(container) {
    const q = state.searchQuery.trim().toLowerCase();
    const allItems = window.STUDY_DATA.adelantado || [];
    const items = allItems.filter((it) => {
      if (state.adelFilter === "vf" && !(it.kind === "vf" || it.kind === "oral_vf")) return false;
      if (state.adelFilter === "oral" && !(it.kind === "oral" || it.kind === "oral_vf")) return false;
      if (!q) return true;
      const hay = [
        it.questionTitle,
        (it.rawPrompts || []).join(" "),
        stripHtml(it.trapAnalysis),
        stripHtml(it.modelAnswer),
        it.followUpBridge,
        it.verdict
      ]
        .join(" ")
        .toLowerCase();
      return hay.includes(q);
    });

    container.innerHTML = `
      <section class="uva-hero">
        <div class="uva-hero-top">
          <span class="uva-kicker" style="background: var(--accent-story); color:#111827;">🔥 Preguntas de Examen Adelantado (Reales 21/12)</span>
          <span class="nav-pill">${items.length} bloques · 28 consignas reales</span>
        </div>
        <h2>Banco Real del Examen Adelantado — Resuelto y Justificado al Criterio de la Cátedra</h2>
        <p class="uva-subtitle">Incluye todos los Verdadero/Falso tramposos, las repreguntas exactas de mesa oral (ej. <em>orden de parámetros en la firma</em>, <em>Assembler sin POO</em>, <em>atributos cualitativos vs. cuantitativos</em>, <em>por qué en UML representás eso</em> y <em>relación GRASP/SOLID con Abstracción y Encapsulamiento</em>).</p>
        <div style="display:flex; gap:8px; margin-top:14px; flex-wrap:wrap; align-items:center;">
          <button type="button" class="mode-chip ${state.adelFilter === "all" ? "active" : ""}" data-adel-filter="all">Todas (${allItems.length})</button>
          <button type="button" class="mode-chip ${state.adelFilter === "vf" ? "active" : ""}" data-adel-filter="vf">⚖️ Verdadero / Falso</button>
          <button type="button" class="mode-chip ${state.adelFilter === "oral" ? "active" : ""}" data-adel-filter="oral">🎤 Preguntas de Oral / Desarrollo</button>
          <button type="button" class="action-btn" id="toggle-adel-sim">
            ${state.adelSimMode ? "👁️ Pasar a Modo Lectura (Ver todo abierto)" : "🙈 Activar Modo Simulacro (Practicar V/F sin mirar)"}
          </button>
          ${state.adelSimMode ? `<button type="button" class="action-btn" id="reset-adel-sim">↺ Reiniciar intentos</button>` : ""}
        </div>
      </section>

      ${items
        .map((it) => {
          const isRevealed = !state.adelSimMode || !!state.adelRevealed[it.id];
          const userGuess = state.adelGuesses[it.id]; // 'true' | 'false' | undefined
          const isVf = it.verdictType === "true" || it.verdictType === "false";
          const verdictClass =
            it.verdictType === "true"
              ? "verdict-true"
              : it.verdictType === "false"
              ? "verdict-false"
              : "verdict-oral";
          const verdictIcon = it.verdictType === "true" ? "✅" : it.verdictType === "false" ? "❌" : "🎤";

          let simControls = "";
          if (state.adelSimMode && !isRevealed) {
            if (isVf) {
              simControls = `<div class="vf-practice-bar">
                <span style="font-size:13.5px; font-weight:600; color:var(--text-muted);">Elegí tu respuesta:</span>
                <button type="button" class="vf-guess-btn" data-adel-guess="true" data-adel-id="${it.id}">✅ Verdadero</button>
                <button type="button" class="vf-guess-btn" data-adel-guess="false" data-adel-id="${it.id}">❌ Falso</button>
                <button type="button" class="action-btn" data-adel-reveal="${it.id}">Ver justificación</button>
              </div>`;
            } else {
              simControls = `<div class="vf-practice-bar">
                <button type="button" class="mode-chip active" data-adel-reveal="${it.id}">✨ Pensá tu respuesta oral y clic para revelar guion</button>
              </div>`;
            }
          }

          let guessFeedback = "";
          if (state.adelSimMode && userGuess && isVf) {
            const hit = userGuess === it.verdictType;
            guessFeedback = `<div style="font-size:13.5px; font-weight:700; color:${
              hit ? "var(--accent-ok)" : "var(--accent-trap)"
            };">
              ${hit ? "🎯 ¡Acertaste el V/F! Ahora revisá que tu justificación cubra todos los puntos:" : "⚠️ ¡Ojo, caíste en la trampa! Mirá por qué:"}
            </div>`;
          }

          return `<article class="adel-card" id="adel-${it.id}">
            <header class="adel-header">
              <div style="display:flex; flex-wrap:wrap; justify-content:space-between; gap:10px; align-items:center; margin-bottom:8px;">
                <div class="topic-badges">
                  <span class="topic-code">Pregunta #${it.number}</span>
                  <span class="rel-uva-badge">${escapeHtml(it.uva)}</span>
                  ${
                    isRevealed
                      ? `<span class="verdict-badge ${verdictClass}">${verdictIcon} ${escapeHtml(it.verdict)}</span>`
                      : `<span class="tag-chip">🔒 Veredicto oculto (Modo Simulacro)</span>`
                  }
                </div>
                ${
                  it.relatedTopicId
                    ? `<button type="button" class="action-btn" data-goto-topic="${it.relatedTopicId}">📖 Ver tema en ${escapeHtml(
                        it.uva.split(" ")[0] + " " + (it.uva.split(" ")[1] || "")
                      )} ↗</button>`
                    : ""
                }
              </div>
              <h3 style="font-size:18.5px; line-height:1.35;">${escapeHtml(it.questionTitle)}</h3>
              <div class="adel-raw-box">
                <strong>💬 Reporte textual del examen adelantado:</strong>
                <ul style="padding-left:18px; margin-top:4px;">
                  ${(it.rawPrompts || []).map((p) => `<li>${escapeHtml(p)}</li>`).join("")}
                </ul>
              </div>
            </header>

            <div class="adel-body">
              ${simControls}
              ${guessFeedback}
              ${
                isRevealed
                  ? `
                    <section class="pillar pillar-trap">
                      <div class="pillar-label">⚠️ Dónde está la trampa / Qué busca escuchar el profesor</div>
                      <div>${it.trapAnalysis}</div>
                    </section>

                    <section class="pillar pillar-tech">
                      <div class="pillar-label">🎤 Respuesta y Justificación Modelo (Lista para Escrito u Oral)</div>
                      <div>${it.modelAnswer}</div>
                    </section>

                    <section class="pillar pillar-rel">
                      <div class="pillar-label">🔗 Cómo lo engancha el profe con otras UVAs / Repregunta</div>
                      <p>${escapeHtml(it.followUpBridge)}</p>
                    </section>
                  `
                  : ""
              }
            </div>
          </article>`;
        })
        .join("")}
    `;
  }

  function renderRoadmapView(container) {
    container.innerHTML = `
      <section class="uva-hero">
        <div class="uva-hero-top">
          <span class="uva-kicker">🗺️ Hoja de Ruta Completa — POO (15841)</span>
        </div>
        <h2>Programa Completo Cargado (100% de 1.md, 2.md y 3.md)</h2>
        <p class="uva-subtitle">Las 6 UVAs oficiales más el módulo integrador del TPO están 100% desarrollados e interconectados en la Red de Relaciones, el Glosario Maestro y el Banco de Autoevaluación.</p>
      </section>

      <div class="roadmap-grid">
        ${(window.STUDY_DATA.roadmap || [])
          .map(
            (r) => `<div class="roadmap-card ${r.status === "loaded" ? "ready" : ""}">
              <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
                <span class="topic-code">${escapeHtml(r.number)} · ${escapeHtml(r.source)}</span>
                <span class="nav-pill">${r.status === "loaded" ? "✅ Cargada completa" : "⏭️ Siguiente bloque"}</span>
              </div>
              <h3 style="font-size:17.5px; margin-bottom:8px;">${escapeHtml(r.title)}</h3>
              <p style="font-size:13.5px; color:var(--text-soft); margin-bottom:12px;">${escapeHtml(r.summary)}</p>
              ${
                r.status === "loaded"
                  ? `<button type="button" class="mode-chip active" data-select-uva="${r.id}">Estudiar ${escapeHtml(r.number)} →</button>`
                  : `<span style="font-size:12.5px; color:var(--text-muted);">Pedime avanzar con <strong>${escapeHtml(
                      r.source
                    )}</strong> cuando quieras sumar esta UVA.</span>`
              }
            </div>`
          )
          .join("")}
      </div>
    `;
  }

  function renderMain() {
    renderSidebar();
    renderToolbarModes();
    renderMobileBottomNav();
    const container = document.getElementById("content-area");
    if (!container) return;

    if (state.view === "resumen") renderResumenView(container);
    else if (state.view === "uva") renderUvaView(container);
    else if (state.view === "adelantado") renderAdelantadoView(container);
    else if (state.view === "relations") renderRelationsHub(container);
    else if (state.view === "glossary") renderMasterGlossary(container);
    else if (state.view === "quiz") renderQuizBank(container);
    else if (state.view === "roadmap") renderRoadmapView(container);
  }

  function jumpToTopic(topicId) {
    const found = findTopicById(topicId);
    if (!found) return;
    state.view = "uva";
    state.activeUvaId = found.uvaId;
    state.searchQuery = "";
    if (state.studyMode === "pending" && state.mastered[topicId]) {
      state.studyMode = "full";
    }
    const searchInput = document.getElementById("global-search");
    if (searchInput) searchInput.value = "";
    renderMain();
    setTimeout(() => {
      const el = document.getElementById(`topic-${topicId}`);
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 30);
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    const btn = document.getElementById("theme-toggle-btn");
    if (btn) btn.textContent = theme === "light" ? "🌙 Oscuro" : "☀️ Claro";
    try {
      localStorage.setItem(STORAGE_KEY_THEME, theme);
    } catch (e) {
      // ignore
    }
  }

  function initEvents() {
    document.addEventListener("click", (e) => {
      const resumenFilterBtn = e.target.closest("[data-resumen-filter]");
      if (resumenFilterBtn) {
        state.resumenUvaFilter = resumenFilterBtn.getAttribute("data-resumen-filter");
        renderMain();
        return;
      }

      const uvaBtn = e.target.closest("[data-select-uva]");
      if (uvaBtn) {
        state.view = "uva";
        state.activeUvaId = uvaBtn.getAttribute("data-select-uva");
        closeMobileSidebar();
        renderMain();
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }

      const viewBtn = e.target.closest("[data-select-view]");
      if (viewBtn) {
        state.view = viewBtn.getAttribute("data-select-view");
        closeMobileSidebar();
        renderMain();
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }

      const roadBtn = e.target.closest("[data-open-roadmap]");
      if (roadBtn) {
        state.view = "roadmap";
        closeMobileSidebar();
        renderMain();
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }

      const jumpBtn = e.target.closest("[data-jump-topic]");
      if (jumpBtn) {
        const tid = jumpBtn.getAttribute("data-jump-topic");
        closeMobileSidebar();
        const el = document.getElementById(`topic-${tid}`);
        if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
        else jumpToTopic(tid);
        return;
      }

      const gotoBtn = e.target.closest("[data-goto-topic]");
      if (gotoBtn) {
        jumpToTopic(gotoBtn.getAttribute("data-goto-topic"));
        return;
      }

      const modeBtn = e.target.closest("[data-study-mode]");
      if (modeBtn) {
        state.studyMode = modeBtn.getAttribute("data-study-mode");
        renderMain();
        return;
      }

      const masteryBtn = e.target.closest("[data-toggle-mastery]");
      if (masteryBtn) {
        const tid = masteryBtn.getAttribute("data-toggle-mastery");
        state.mastered[tid] = !state.mastered[tid];
        saveMastery();
        renderMain();
        return;
      }

      const relHubBtn = e.target.closest("[data-open-rel-hub]");
      if (relHubBtn) {
        state.selectedRelationTopicId = relHubBtn.getAttribute("data-open-rel-hub");
        state.view = "relations";
        state.oralRevealed = false;
        renderMain();
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }

      const hubSwitch = e.target.closest("[data-hub-switch]");
      if (hubSwitch) {
        state.selectedRelationTopicId = hubSwitch.getAttribute("data-hub-switch");
        state.oralRevealed = false;
        renderMain();
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }

      const quizToggle = e.target.closest("[data-toggle-quiz]");
      if (quizToggle) {
        quizToggle.parentElement.classList.toggle("open");
        return;
      }

      const copyBtn = e.target.closest("[data-copy-code]");
      if (copyBtn) {
        const codeId = "code-" + copyBtn.getAttribute("data-copy-code");
        const codeEl = document.getElementById(codeId);
        if (codeEl && navigator.clipboard) {
          navigator.clipboard.writeText(codeEl.textContent || "");
          const prev = copyBtn.textContent;
          copyBtn.textContent = "¡Copiado!";
          setTimeout(() => {
            copyBtn.textContent = prev;
          }, 1400);
        }
        return;
      }

      const glossFilter = e.target.closest("[data-gloss-filter]");
      if (glossFilter) {
        state.glossaryUvaFilter = glossFilter.getAttribute("data-gloss-filter");
        renderMain();
        return;
      }

      const quizFilter = e.target.closest("[data-quiz-filter]");
      if (quizFilter) {
        state.quizUvaFilter = quizFilter.getAttribute("data-quiz-filter");
        renderMain();
        return;
      }

      const adelFilterBtn = e.target.closest("[data-adel-filter]");
      if (adelFilterBtn) {
        state.adelFilter = adelFilterBtn.getAttribute("data-adel-filter");
        renderMain();
        return;
      }

      const adelGuessBtn = e.target.closest("[data-adel-guess]");
      if (adelGuessBtn) {
        const aid = adelGuessBtn.getAttribute("data-adel-id");
        const guess = adelGuessBtn.getAttribute("data-adel-guess");
        state.adelGuesses[aid] = guess;
        state.adelRevealed[aid] = true;
        renderMain();
        return;
      }

      const adelRevealBtn = e.target.closest("[data-adel-reveal]");
      if (adelRevealBtn) {
        const aid = adelRevealBtn.getAttribute("data-adel-reveal");
        state.adelRevealed[aid] = true;
        renderMain();
        return;
      }

      if (e.target.id === "toggle-adel-sim") {
        state.adelSimMode = !state.adelSimMode;
        if (state.adelSimMode) {
          state.adelRevealed = {};
          state.adelGuesses = {};
        }
        renderMain();
        return;
      }

      if (e.target.id === "reset-adel-sim") {
        state.adelRevealed = {};
        state.adelGuesses = {};
        renderMain();
        return;
      }

      if (e.target.id === "clear-search-btn") {
        state.searchQuery = "";
        const input = document.getElementById("global-search");
        if (input) input.value = "";
        renderMain();
        return;
      }

      if (e.target.id === "random-rel-btn") {
        const all = getAllTopics();
        if (all.length > 1) {
          let pick = all[Math.floor(Math.random() * all.length)];
          if (pick.id === state.selectedRelationTopicId) {
            pick = all[(all.indexOf(pick) + 1) % all.length];
          }
          state.selectedRelationTopicId = pick.id;
          state.oralRevealed = false;
          renderMain();
        }
        return;
      }

      if (e.target.id === "toggle-blind-oral") {
        state.oralBlindMode = !state.oralBlindMode;
        state.oralRevealed = false;
        renderMain();
        return;
      }

      if (e.target.id === "reveal-oral-btn") {
        state.oralRevealed = true;
        renderMain();
        return;
      }

      if (e.target.id === "expand-all-quiz") {
        document.querySelectorAll(".quiz-item").forEach((el) => el.classList.add("open"));
        return;
      }

      if (e.target.id === "collapse-all-quiz") {
        document.querySelectorAll(".quiz-item").forEach((el) => el.classList.remove("open"));
        return;
      }
    });

    document.addEventListener("change", (e) => {
      if (e.target.id === "rel-topic-select") {
        state.selectedRelationTopicId = e.target.value;
        state.oralRevealed = false;
        renderMain();
      }
    });

    const searchInput = document.getElementById("global-search");
    if (searchInput) {
      searchInput.addEventListener("input", (e) => {
        state.searchQuery = e.target.value;
        renderMain();
      });
    }

    document.addEventListener("keydown", (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        searchInput?.focus();
      }
    });

    document.getElementById("theme-toggle-btn")?.addEventListener("click", () => {
      const curr = document.documentElement.getAttribute("data-theme") || "dark";
      applyTheme(curr === "dark" ? "light" : "dark");
    });

    document.getElementById("mobile-menu-btn")?.addEventListener("click", () => {
      toggleMobileSidebar();
    });

    document.getElementById("sidebar-close-btn")?.addEventListener("click", () => {
      closeMobileSidebar();
    });

    document.getElementById("sidebar-backdrop")?.addEventListener("click", () => {
      closeMobileSidebar();
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    let savedTheme = "dark";
    try {
      savedTheme = localStorage.getItem(STORAGE_KEY_THEME) || "dark";
    } catch (e) {
      savedTheme = "dark";
    }
    applyTheme(savedTheme);
    initEvents();
    renderMain();
  });
})();
