/* =========================================================
   Conecta Empleo – Lógica interactiva (JavaScript puro)
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
  initCommonUI();
  initStudentPage();
  initProfessionalPage();
  initSectorChangePage();
});

/* ---------- Utilidades comunes ---------- */
function showToast(message) {
  const toast = document.getElementById("global-toast");
  if (!toast) return;
  toast.textContent = message;
  toast.hidden = false;
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => {
    toast.hidden = true;
  }, 3200);
}

function togglePanel(button, panel) {
  if (!button || !panel) return;
  const isHidden = panel.hidden;
  panel.hidden = !isHidden;
  button.setAttribute("aria-expanded", String(isHidden));
}

function initCommonUI() {
  const headerBell = document.getElementById("btn-header-bell");
  if (headerBell) {
    headerBell.addEventListener("click", () => {
      showToast("Tienes notificaciones actualizadas en Conecta Empleo.");
    });
  }

  const bottomItems = document.querySelectorAll(".bottom-nav-item");
  bottomItems.forEach((btn) => {
    btn.addEventListener("click", () => {
      bottomItems.forEach((item) => {
        item.classList.remove("is-active");
        item.removeAttribute("aria-current");
      });
      btn.classList.add("is-active");
      btn.setAttribute("aria-current", "page");
      showToast(`Sección activa: ${btn.textContent.trim()}`);
    });
  });
}

/* =========================================================
   PÁGINA 1: Estudiante (index.html)
   ========================================================= */
function initStudentPage() {
  const searchForm = document.getElementById("student-search-form");
  const searchInput = document.getElementById("student-search-input");
  const filterStatus = document.getElementById("filter-status");
  const filterChips = document.querySelectorAll(".chip[data-filter]");

  if (filterChips.length > 0 && filterStatus) {
    const updateFilterText = () => {
      const active = Array.from(filterChips)
        .filter((chip) => chip.classList.contains("is-selected"))
        .map((chip) => chip.dataset.filter);
      const query = searchInput ? searchInput.value.trim() : "";
      const filtersText = active.length > 0 ? active.join(", ") : "Ninguno";
      filterStatus.textContent = query
        ? `Buscando "${query}" · Filtros activos: ${filtersText}`
        : `Filtros activos: ${filtersText}`;
    };

    filterChips.forEach((chip) => {
      chip.addEventListener("click", () => {
        const selected = chip.classList.toggle("is-selected");
        chip.setAttribute("aria-pressed", String(selected));
        updateFilterText();
      });
    });

    if (searchForm && searchInput) {
      searchForm.addEventListener("submit", (e) => {
        e.preventDefault();
        updateFilterText();
      });
      searchInput.addEventListener("input", updateFilterText);
    }
  }

  // Importar CV -> simula carga y sube barra a 100%
  const btnImportCv = document.getElementById("btn-import-cv");
  const progressBar = document.getElementById("profile-progressbar");
  const progressFill = document.getElementById("profile-progress-fill");
  const percentText = document.getElementById("profile-percent");
  const cvFeedback = document.getElementById("cv-feedback");

  if (btnImportCv && progressBar && progressFill && percentText && cvFeedback) {
    btnImportCv.addEventListener("click", () => {
      btnImportCv.disabled = true;
      btnImportCv.textContent = "Importando CV...";

      setTimeout(() => {
        progressFill.style.width = "100%";
        progressBar.setAttribute("aria-valuenow", "100");
        percentText.textContent = "100% completado";
        cvFeedback.textContent = "CV importado: datos autocompletados ✔";
        cvFeedback.hidden = false;
        btnImportCv.textContent = "CV actualizado ✔";
      }, 900);
    });
  }

  // Tarjeta Sugerido por IA
  const btnStudentWhy = document.getElementById("btn-student-why");
  const studentWhyPanel = document.getElementById("student-why-panel");
  if (btnStudentWhy && studentWhyPanel) {
    btnStudentWhy.addEventListener("click", () => {
      togglePanel(btnStudentWhy, studentWhyPanel);
    });
  }

  const btnAiAccept = document.getElementById("btn-ai-accept");
  const btnAiDiscard = document.getElementById("btn-ai-discard");
  const aiStudentFeedback = document.getElementById("ai-student-feedback");

  if (btnAiAccept && aiStudentFeedback) {
    btnAiAccept.addEventListener("click", () => {
      aiStudentFeedback.className = "feedback-msg feedback-success";
      aiStudentFeedback.textContent = "✔ Recomendación aceptada. Añadimos el curso Análisis de Datos a tu plan.";
      aiStudentFeedback.hidden = false;
    });
  }

  if (btnAiDiscard && aiStudentFeedback) {
    btnAiDiscard.addEventListener("click", () => {
      aiStudentFeedback.className = "feedback-msg";
      aiStudentFeedback.textContent = "✖ Recomendación descartada. Ajustaremos tus próximas sugerencias de IA.";
      aiStudentFeedback.hidden = false;
    });
  }

  const btnCourseLink = document.getElementById("btn-course-link");
  if (btnCourseLink) {
    btnCourseLink.addEventListener("click", (e) => {
      e.preventDefault();
      showToast("Abriendo vista previa del curso: Análisis de Datos (Excel + SQL).");
    });
  }

  // Editar intereses
  const btnEditInterests = document.getElementById("btn-edit-interests");
  const studentInterestsPanel = document.getElementById("student-interests-panel");
  const btnSaveInterests = document.getElementById("btn-save-student-interests");

  if (btnEditInterests && studentInterestsPanel) {
    btnEditInterests.addEventListener("click", () => {
      togglePanel(btnEditInterests, studentInterestsPanel);
    });
  }

  if (btnSaveInterests && studentInterestsPanel && aiStudentFeedback) {
    btnSaveInterests.addEventListener("click", () => {
      const checked = Array.from(
        studentInterestsPanel.querySelectorAll('input[type="checkbox"]:checked')
      ).map((cb) => cb.value);

      studentInterestsPanel.hidden = true;
      btnEditInterests.setAttribute("aria-expanded", "false");
      aiStudentFeedback.className = "feedback-msg feedback-success";
      aiStudentFeedback.textContent = checked.length
        ? `Intereses guardados: ${checked.join(", ")}.`
        : "Intereses actualizados.";
      aiStudentFeedback.hidden = false;
    });
  }

  // Recordatorios en Guardadas
  const bellButtons = document.querySelectorAll(".bell-toggle-btn");
  bellButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const active = btn.classList.toggle("is-active");
      btn.setAttribute("aria-pressed", String(active));
      const job = btn.dataset.job || "esta oferta";
      btn.setAttribute(
        "aria-label",
        active ? `Desactivar recordatorio para ${job}` : `Activar recordatorio para ${job}`
      );
      const statusEl = document.getElementById(btn.dataset.reminderTarget);
      if (statusEl) {
        statusEl.textContent = active ? "Recordatorio activado" : "";
      }
    });
  });
}

/* =========================================================
   PÁGINA 2: Profesional (profesional.html)
   ========================================================= */
function initProfessionalPage() {
  const btnProWhy = document.getElementById("btn-pro-why");
  const proWhyPanel = document.getElementById("pro-why-panel");
  if (btnProWhy && proWhyPanel) {
    btnProWhy.addEventListener("click", () => {
      togglePanel(btnProWhy, proWhyPanel);
    });
  }

  const btnFixData = document.getElementById("btn-fix-data");
  const fixDataPanel = document.getElementById("fix-data-panel");
  if (btnFixData && fixDataPanel) {
    btnFixData.addEventListener("click", () => {
      togglePanel(btnFixData, fixDataPanel);
    });
  }

  // Marcar "Sí tengo PMP" -> 100% y desaparece alerta
  const chkHasPmp = document.getElementById("chk-has-pmp");
  const compatPercentText = document.getElementById("compat-percent-text");
  const compatProgressBar = document.getElementById("compat-progressbar");
  const compatProgressFill = document.getElementById("compat-progress-fill");
  const reqPmpItem = document.getElementById("req-pmp-item");
  const compatAlert = document.getElementById("compat-alert");

  if (chkHasPmp && compatPercentText && compatProgressBar && compatProgressFill && reqPmpItem && compatAlert) {
    chkHasPmp.addEventListener("change", () => {
      if (chkHasPmp.checked) {
        compatPercentText.textContent = "100%";
        compatProgressBar.setAttribute("aria-valuenow", "100");
        compatProgressFill.style.width = "100%";
        reqPmpItem.textContent = "✔ PMP (indispensable)";
        reqPmpItem.classList.remove("req-missing");
        reqPmpItem.classList.add("req-ok");
        compatAlert.hidden = true;
        showToast("Compatibilidad actualizada al 100%.");
      } else {
        compatPercentText.textContent = "85%";
        compatProgressBar.setAttribute("aria-valuenow", "85");
        compatProgressFill.style.width = "85%";
        reqPmpItem.textContent = "✖ PMP (indispensable)";
        reqPmpItem.classList.remove("req-ok");
        reqPmpItem.classList.add("req-missing");
        compatAlert.hidden = false;
      }
    });
  }

  // Botón Postular + casilla Confirmar postulación
  const btnApply = document.getElementById("btn-apply");
  const chkConfirmApply = document.getElementById("chk-confirm-apply");
  const applyWarning = document.getElementById("apply-warning");
  const applyConfirmPanel = document.getElementById("apply-confirm-panel");
  const btnConfirmSend = document.getElementById("btn-confirm-send");
  const btnCancelSend = document.getElementById("btn-cancel-send");
  const applySuccessBanner = document.getElementById("apply-success-banner");

  if (btnApply && chkConfirmApply && applyWarning && applyConfirmPanel && applySuccessBanner) {
    btnApply.addEventListener("click", () => {
      if (!chkConfirmApply.checked) {
        applyWarning.textContent = "⚠ Debes marcar la casilla 'Confirmar postulación' antes de continuar.";
        applyWarning.hidden = false;
        applyConfirmPanel.hidden = true;
        chkConfirmApply.focus();
        return;
      }
      applyWarning.hidden = true;
      applyConfirmPanel.hidden = false;
    });

    if (btnCancelSend) {
      btnCancelSend.addEventListener("click", () => {
        applyConfirmPanel.hidden = true;
      });
    }

    if (btnConfirmSend) {
      btnConfirmSend.addEventListener("click", () => {
        applyConfirmPanel.hidden = true;
        applySuccessBanner.hidden = false;
        btnApply.textContent = "Postulación enviada ✔";
        btnApply.disabled = true;
        showToast("Postulación registrada #CE-1024 – 07/12");
      });
    }
  }
}

/* =========================================================
   PÁGINA 3: Cambio de sector (cambio-sector.html)
   ========================================================= */
function initSectorChangePage() {
  // 1. Barra de accesibilidad: A+, A-, Alto contraste, Lectura en voz alta
  const btnFontUp = document.getElementById("btn-font-up");
  const btnFontDown = document.getElementById("btn-font-down");
  const btnContrast = document.getElementById("btn-contrast");
  const btnSpeak = document.getElementById("btn-speak");

  let fontScale = 1;
  const applyFontScale = () => {
    document.documentElement.style.setProperty("--font-scale", fontScale.toFixed(2));
  };

  if (btnFontUp) {
    btnFontUp.addEventListener("click", () => {
      fontScale = Math.min(1.35, fontScale + 0.1);
      applyFontScale();
      showToast(`Tamaño de texto: ${Math.round(fontScale * 100)}%`);
    });
  }

  if (btnFontDown) {
    btnFontDown.addEventListener("click", () => {
      fontScale = Math.max(0.85, fontScale - 0.1);
      applyFontScale();
      showToast(`Tamaño de texto: ${Math.round(fontScale * 100)}%`);
    });
  }

  if (btnContrast) {
    btnContrast.addEventListener("click", () => {
      const enabled = document.body.classList.toggle("high-contrast");
      btnContrast.setAttribute("aria-pressed", String(enabled));
      showToast(enabled ? "Alto contraste activado" : "Alto contraste desactivado");
    });
  }

  if (btnSpeak) {
    btnSpeak.addEventListener("click", () => {
      if (!("speechSynthesis" in window)) {
        showToast("Tu navegador no soporta lectura en voz alta.");
        return;
      }

      if (window.speechSynthesis.speaking) {
        window.speechSynthesis.cancel();
        btnSpeak.setAttribute("aria-pressed", "false");
        showToast("Lectura en voz alta detenida.");
        return;
      }

      const mainContent = document.getElementById("contenido-principal");
      const textToRead = mainContent ? mainContent.innerText : document.body.innerText;
      const utterance = new SpeechSynthesisUtterance(textToRead);
      utterance.lang = "es-ES";
      utterance.rate = 0.95;

      utterance.onend = () => {
        btnSpeak.setAttribute("aria-pressed", "false");
      };
      utterance.onerror = () => {
        btnSpeak.setAttribute("aria-pressed", "false");
      };

      btnSpeak.setAttribute("aria-pressed", "true");
      window.speechSynthesis.speak(utterance);
      showToast("Leyendo contenido en voz alta...");
    });
  }

  // 2. Asistente de voz IA ("PREGÚNTAME", "Pausar", "Escribir")
  const btnAskVoice = document.getElementById("btn-ask-voice");
  const btnVoicePause = document.getElementById("btn-voice-pause");
  const btnVoiceWrite = document.getElementById("btn-voice-write");
  const voiceWritePanel = document.getElementById("voice-write-panel");
  const voiceWriteForm = document.getElementById("voice-write-form");
  const voiceTextInput = document.getElementById("voice-text-input");
  const voiceOutput = document.getElementById("voice-output");
  const voiceStatus = document.getElementById("voice-status");
  const voiceTranscript = document.getElementById("voice-transcript");
  const voiceAnswer = document.getElementById("voice-answer");

  let listenTimer = null;

  const renderAIResponse = (question, answerHtml) => {
    if (!voiceOutput || !voiceStatus || !voiceTranscript || !voiceAnswer) return;
    voiceOutput.hidden = false;
    voiceStatus.textContent = "🤖 Sugerido por IA · Respuesta lista:";
    voiceTranscript.textContent = `Transcripción: "${question}"`;
    voiceTranscript.hidden = false;
    voiceAnswer.innerHTML = answerHtml;
    voiceAnswer.hidden = false;
  };

  if (btnAskVoice && voiceOutput && voiceStatus && voiceTranscript && voiceAnswer) {
    btnAskVoice.addEventListener("click", () => {
      clearTimeout(listenTimer);
      voiceOutput.hidden = false;
      voiceStatus.textContent = "🎙️ Escuchando... habla ahora";
      voiceTranscript.hidden = true;
      voiceAnswer.hidden = true;

      listenTimer = setTimeout(() => {
        renderAIResponse(
          "¿Qué es un analista de datos?",
          `<p><strong>Respuesta de la IA:</strong> Un analista de datos recopila, ordena e interpreta información (como ventas o inventarios) para ayudar a una empresa a tomar mejores decisiones. No necesitas empezar desde cero: saber Excel básico y entender a los clientes es un gran primer paso.</p>
           <p><strong>Fuente:</strong> Guía de Perfiles Ocupacionales – Ministerio de Trabajo y Promoción del Empleo (MTPE).</p>`
        );
      }, 1200);
    });
  }

  if (btnVoicePause && voiceStatus && voiceOutput) {
    btnVoicePause.addEventListener("click", () => {
      clearTimeout(listenTimer);
      if ("speechSynthesis" in window && window.speechSynthesis.speaking) {
        window.speechSynthesis.cancel();
        if (btnSpeak) btnSpeak.setAttribute("aria-pressed", "false");
      }
      voiceOutput.hidden = false;
      voiceStatus.textContent = "⏸️ Asistente en pausa.";
    });
  }

  if (btnVoiceWrite && voiceWritePanel) {
    btnVoiceWrite.addEventListener("click", () => {
      togglePanel(btnVoiceWrite, voiceWritePanel);
      if (!voiceWritePanel.hidden && voiceTextInput) {
        voiceTextInput.focus();
      }
    });
  }

  if (voiceWriteForm && voiceTextInput) {
    voiceWriteForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const q = voiceTextInput.value.trim();
      if (!q) return;
      renderAIResponse(
        q,
        `<p><strong>Respuesta de la IA:</strong> Para "${q}", te recomendamos empezar revisando las habilidades que ya dominas (trato con personas y organización) y complementarlas con un curso corto gratuito de herramientas digitales.</p>
         <p><strong>Fuente:</strong> Catálogo de Orientación Laboral – Conecta Empleo.</p>`
      );
      voiceTextInput.value = "";
    });
  }

  // 3. Tus habilidades actuales (quitar y añadir)
  const skillsContainer = document.getElementById("skills-container");
  const btnShowAddSkill = document.getElementById("btn-show-add-skill");
  const addSkillForm = document.getElementById("add-skill-form");
  const newSkillInput = document.getElementById("new-skill-input");
  const skillsFeedback = document.getElementById("skills-feedback");

  if (skillsContainer) {
    skillsContainer.addEventListener("click", (e) => {
      const removeBtn = e.target.closest(".chip-remove");
      if (!removeBtn) return;
      const chip = removeBtn.closest(".skill-chip");
      if (!chip) return;
      const skillName = chip.firstChild.textContent.trim();
      chip.remove();
      if (skillsFeedback) {
        skillsFeedback.textContent = `Habilidad eliminada: ${skillName}.`;
      }
    });
  }

  if (btnShowAddSkill && addSkillForm) {
    btnShowAddSkill.addEventListener("click", () => {
      togglePanel(btnShowAddSkill, addSkillForm);
      if (!addSkillForm.hidden && newSkillInput) {
        newSkillInput.focus();
      }
    });
  }

  if (addSkillForm && newSkillInput && skillsContainer) {
    addSkillForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const skill = newSkillInput.value.trim();
      if (!skill) return;

      const chip = document.createElement("span");
      chip.className = "skill-chip";
      chip.setAttribute("role", "listitem");
      chip.textContent = `${skill} `;

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "chip-remove";
      btn.setAttribute("aria-label", `Quitar habilidad ${skill}`);
      btn.textContent = "✕";

      chip.appendChild(btn);
      skillsContainer.appendChild(chip);

      newSkillInput.value = "";
      addSkillForm.hidden = true;
      if (btnShowAddSkill) btnShowAddSkill.setAttribute("aria-expanded", "false");
      if (skillsFeedback) {
        skillsFeedback.textContent = `Habilidad añadida: ${skill}.`;
      }
    });
  }

  // 4. Sectores compatibles: "¿Por qué?" e ícono ⓘ TI
  const btnSectorWhy = document.getElementById("btn-sector-why");
  const sectorWhyPanel = document.getElementById("sector-why-panel");
  if (btnSectorWhy && sectorWhyPanel) {
    btnSectorWhy.addEventListener("click", () => {
      togglePanel(btnSectorWhy, sectorWhyPanel);
    });
  }

  const btnTiInfo = document.getElementById("btn-ti-info");
  const tiInfoPanel = document.getElementById("ti-info-panel");
  if (btnTiInfo && tiInfoPanel) {
    btnTiInfo.addEventListener("click", () => {
      togglePanel(btnTiInfo, tiInfoPanel);
    });
  }

  // 5. Privacidad: interruptor ON/OFF
  const btnPrivacy = document.getElementById("btn-privacy-switch");
  const privacyStatus = document.getElementById("privacy-status");

  if (btnPrivacy && privacyStatus) {
    btnPrivacy.addEventListener("click", () => {
      const isOn = btnPrivacy.classList.toggle("is-on");
      btnPrivacy.setAttribute("aria-checked", String(isOn));
      if (isOn) {
        privacyStatus.className = "feedback-msg feedback-success";
        privacyStatus.textContent = "Activado (ON): Solo las empresas a las que postules podrán ver tu CV.";
      } else {
        privacyStatus.className = "feedback-msg";
        privacyStatus.textContent = "Desactivado (OFF): Tu CV es visible para empresas verificadas en la plataforma.";
      }
    });
  }

  // 6. Botón Ajustar recomendaciones
  const btnAdjustRecs = document.getElementById("btn-adjust-recs");
  const adjustRecsPanel = document.getElementById("adjust-recs-panel");
  const btnSaveRecs = document.getElementById("btn-save-recs");
  const recsFeedback = document.getElementById("recs-feedback");

  if (btnAdjustRecs && adjustRecsPanel) {
    btnAdjustRecs.addEventListener("click", () => {
      togglePanel(btnAdjustRecs, adjustRecsPanel);
    });
  }

  if (btnSaveRecs && adjustRecsPanel && recsFeedback) {
    btnSaveRecs.addEventListener("click", () => {
      const selected = Array.from(
        adjustRecsPanel.querySelectorAll('input[type="checkbox"]:checked')
      ).map((cb) => cb.value);

      adjustRecsPanel.hidden = true;
      btnAdjustRecs.setAttribute("aria-expanded", "false");
      recsFeedback.textContent = selected.length
        ? `Recomendaciones actualizadas para: ${selected.join(", ")}.`
        : "Preferencias guardadas.";
      recsFeedback.hidden = false;
    });
  }
}
