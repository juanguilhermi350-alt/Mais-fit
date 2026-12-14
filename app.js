(() => {
  "use strict";

  const STORAGE_KEY = "mais-fit-data-v1";
  const DEFAULT_STATE = {
    goals: { calories: 2000, protein: 120, carbs: 220, fat: 65 },
    days: {},
    history: {},
    fasting: { protocol: 16, startedAt: null },
  };
  const $ = (selector) => document.querySelector(selector);
  const today = toDateKey(new Date());
  let state = loadState();
  let selectedDate = today;
  let toastTimer;
  let fastingTimer;
  let installPrompt = null;

  function toDateKey(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  }

  function dateFromKey(key) {
    const [year, month, day] = key.split("-").map(Number);
    return new Date(year, month - 1, day, 12);
  }

  function formatNumber(value) {
    return new Intl.NumberFormat("pt-BR", { maximumFractionDigits: 1 }).format(value);
  }

  function formatDate(key, options = { day: "numeric", month: "short" }) {
    return new Intl.DateTimeFormat("pt-BR", options).format(dateFromKey(key));
  }

  function loadState() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (!saved) return structuredClone(DEFAULT_STATE);
      const parsed = JSON.parse(saved);
      return {
        ...structuredClone(DEFAULT_STATE),
        ...parsed,
        goals: { ...DEFAULT_STATE.goals, ...parsed.goals },
        days: parsed.days && typeof parsed.days === "object" ? parsed.days : {},
        history: parsed.history && typeof parsed.history === "object" ? parsed.history : {},
        fasting: { ...DEFAULT_STATE.fasting, ...parsed.fasting },
      };
    } catch (error) {
      console.error("Não foi possível carregar os dados salvos.", error);
      return structuredClone(DEFAULT_STATE);
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      return true;
    } catch (error) {
      console.error("Não foi possível salvar os dados.", error);
      showToast("Não foi possível salvar. Verifique o espaço disponível no aparelho.");
      return false;
    }
  }

  function getMeals(key = selectedDate) {
    return Array.isArray(state.days[key]) ? state.days[key] : [];
  }

  function totals(meals) {
    return meals.reduce((sum, meal) => ({
      calories: sum.calories + Number(meal.calories || 0),
      protein: sum.protein + Number(meal.protein || 0),
      carbs: sum.carbs + Number(meal.carbs || 0),
      fat: sum.fat + Number(meal.fat || 0),
    }), { calories: 0, protein: 0, carbs: 0, fat: 0 });
  }

  function setProgress(element, value, goal) {
    const percentage = goal > 0 ? Math.min((value / goal) * 100, 100) : 0;
    element.style.width = `${percentage}%`;
  }

  function renderWeek() {
    const selected = dateFromKey(selectedDate);
    const start = new Date(selected);
    start.setDate(selected.getDate() - ((selected.getDay() + 6) % 7));
    const week = $("#week-picker");
    week.replaceChildren();

    for (let index = 0; index < 7; index += 1) {
      const day = new Date(start);
      day.setDate(start.getDate() + index);
      const key = toDateKey(day);
      const button = document.createElement("button");
      button.type = "button";
      button.className = `day-button${key === selectedDate ? " is-selected" : ""}${key === today ? " is-today" : ""}`;
      button.dataset.date = key;
      button.setAttribute("aria-label", formatDate(key, { weekday: "long", day: "numeric", month: "long" }));
      if (key === selectedDate) button.setAttribute("aria-pressed", "true");
      button.innerHTML = `<span>${new Intl.DateTimeFormat("pt-BR", { weekday: "narrow" }).format(day)}</span><strong>${day.getDate()}</strong>`;
      week.append(button);
    }

    $("#date-heading").textContent = selectedDate === today ? "Hoje" : formatDate(selectedDate, { weekday: "long" });
    $("#date-subheading").textContent = formatDate(selectedDate, { day: "numeric", month: "long", year: "numeric" });
  }

  function renderDiary() {
    renderWeek();
    const meals = getMeals();
    const sum = totals(meals);
    const { goals } = state;
    $("#calories-consumed").textContent = formatNumber(sum.calories);
    $("#calories-goal").textContent = formatNumber(goals.calories);
    $("#calories-remaining").textContent = `${formatNumber(Math.max(0, goals.calories - sum.calories))} kcal`;
    $("#protein-consumed").textContent = formatNumber(sum.protein);
    $("#protein-goal").textContent = formatNumber(goals.protein);
    $("#carbs-consumed").textContent = formatNumber(sum.carbs);
    $("#carbs-goal").textContent = formatNumber(goals.carbs);
    $("#fat-consumed").textContent = formatNumber(sum.fat);
    $("#fat-goal").textContent = formatNumber(goals.fat);
    setProgress($("#calorie-progress"), sum.calories, goals.calories);
    setProgress($("#protein-progress"), sum.protein, goals.protein);
    setProgress($("#carbs-progress"), sum.carbs, goals.carbs);
    setProgress($("#fat-progress"), sum.fat, goals.fat);
    const progressTrack = $(".progress-track");
    progressTrack.setAttribute("aria-valuemax", goals.calories);
    progressTrack.setAttribute("aria-valuenow", Math.round(sum.calories));
    $("#finish-day").textContent = state.history[selectedDate] ? "Atualizar este dia no histórico" : "Salvar este dia no histórico";

    const list = $("#meals-list");
    list.replaceChildren();
    if (!meals.length) {
      const empty = document.createElement("div");
      empty.className = "empty-state";
      empty.textContent = "Nenhuma refeição registrada. Adicione a primeira para acompanhar seu dia.";
      list.append(empty);
      return;
    }

    meals.forEach((meal) => {
      const card = document.createElement("article");
      card.className = "meal-card";
      const info = document.createElement("div");
      const name = document.createElement("p");
      name.className = "meal-name";
      name.textContent = meal.name;
      const category = document.createElement("span");
      category.className = "meal-category";
      category.textContent = meal.category;
      info.append(name, category);
      const nutrients = document.createElement("div");
      nutrients.className = "meal-nutrients";
      const calories = document.createElement("span");
      calories.textContent = `${formatNumber(meal.calories)} kcal`;
      const macros = document.createElement("small");
      macros.textContent = `P ${formatNumber(meal.protein)} · C ${formatNumber(meal.carbs)} · G ${formatNumber(meal.fat)} g`;
      nutrients.append(calories, macros);
      const remove = document.createElement("button");
      remove.type = "button";
      remove.className = "delete-meal";
      remove.dataset.removeMeal = meal.id;
      remove.setAttribute("aria-label", `Remover ${meal.name}`);
      remove.textContent = "×";
      card.append(info, nutrients, remove);
      list.append(card);
    });
  }

  function renderFasting() {
    const { protocol, startedAt } = state.fasting;
    document.querySelectorAll("[data-protocol]").forEach((button) => {
      button.classList.toggle("is-selected", Number(button.dataset.protocol) === protocol);
      button.setAttribute("aria-pressed", String(Number(button.dataset.protocol) === protocol));
    });
    $("#toggle-fasting").textContent = startedAt ? "Encerrar jejum" : "Iniciar jejum";
    $("#fasting-status").textContent = startedAt ? "JEJUM EM ANDAMENTO" : "PRONTO PARA COMEÇAR";
    updateFastingClock();
  }

  function updateFastingClock() {
    const { protocol, startedAt } = state.fasting;
    $("#fasting-percent").textContent = `Meta: ${protocol} horas`;
    if (!startedAt) {
      $("#fasting-timer").textContent = "00:00:00";
      $("#fasting-start").textContent = "--:--";
      $("#fasting-end").textContent = "--:--";
      $("#fasting-ring").style.background = "conic-gradient(var(--accent) 0%, #2d2e2f 0)";
      return;
    }

    const start = new Date(startedAt);
    const elapsedSeconds = Math.max(0, Math.floor((Date.now() - start.getTime()) / 1000));
    const targetSeconds = protocol * 60 * 60;
    const boundedProgress = Math.min(elapsedSeconds / targetSeconds, 1);
    const hours = String(Math.floor(elapsedSeconds / 3600)).padStart(2, "0");
    const minutes = String(Math.floor((elapsedSeconds % 3600) / 60)).padStart(2, "0");
    const seconds = String(elapsedSeconds % 60).padStart(2, "0");
    const end = new Date(start.getTime() + targetSeconds * 1000);
    $("#fasting-timer").textContent = `${hours}:${minutes}:${seconds}`;
    $("#fasting-start").textContent = new Intl.DateTimeFormat("pt-BR", { hour: "2-digit", minute: "2-digit" }).format(start);
    $("#fasting-end").textContent = new Intl.DateTimeFormat("pt-BR", { hour: "2-digit", minute: "2-digit" }).format(end);
    $("#fasting-percent").textContent = `${Math.floor(boundedProgress * 100)}% da meta`;
    $("#fasting-ring").style.background = `conic-gradient(var(--accent) ${boundedProgress * 100}%, #2d2e2f ${boundedProgress * 100}%)`;
  }

  function renderProgress() {
    const keys = Array.from({ length: 7 }, (_, index) => {
      const date = new Date();
      date.setDate(date.getDate() - (6 - index));
      return toDateKey(date);
    });
    const records = keys.map((key) => {
      const saved = state.history[key];
      return saved || (key === today ? totals(getMeals(today)) : null);
    }).filter(Boolean);
    const avgCalories = records.length ? records.reduce((sum, day) => sum + day.calories, 0) / records.length : 0;
    const avgProtein = records.length ? records.reduce((sum, day) => sum + day.protein, 0) / records.length : 0;
    $("#average-calories").textContent = `${formatNumber(avgCalories)} kcal`;
    $("#average-protein").textContent = `${formatNumber(avgProtein)} g`;
    $("#protein-target-label").textContent = `Meta: ${formatNumber(state.goals.protein)} g/dia`;

    const chart = $("#weekly-chart");
    chart.replaceChildren();
    const maxValue = Math.max(state.goals.calories, ...keys.map((key) => state.history[key]?.calories || 0), 1);
    keys.forEach((key) => {
      const logged = state.history[key] || (key === today ? totals(getMeals(today)) : null);
      const day = document.createElement("div");
      day.className = "chart-day";
      const value = document.createElement("strong");
      value.textContent = logged ? formatNumber(logged.calories) : "";
      const wrap = document.createElement("div");
      wrap.className = "chart-bar-wrap";
      const bar = document.createElement("div");
      bar.className = `chart-bar${logged && logged.calories > 0 ? " has-data" : ""}`;
      bar.style.height = `${Math.max(logged?.calories ? (logged.calories / maxValue) * 100 : 2, 2)}%`;
      bar.title = logged ? `${formatNumber(logged.calories)} kcal` : "Sem registro";
      wrap.append(bar);
      const label = document.createElement("span");
      label.textContent = new Intl.DateTimeFormat("pt-BR", { weekday: "narrow" }).format(dateFromKey(key));
      day.append(value, wrap, label);
      chart.append(day);
    });

    const historyList = $("#history-list");
    historyList.replaceChildren();
    const historyEntries = Object.entries(state.history).sort(([a], [b]) => b.localeCompare(a));
    if (!historyEntries.length) {
      const empty = document.createElement("div");
      empty.className = "empty-state";
      empty.textContent = "Os dias que você salvar vão aparecer aqui.";
      historyList.append(empty);
      return;
    }
    historyEntries.forEach(([key, record]) => {
      const row = document.createElement("div");
      row.className = "history-item";
      const date = document.createElement("strong");
      date.textContent = formatDate(key, { day: "numeric", month: "long", year: "numeric" });
      const calories = document.createElement("span");
      calories.textContent = `${formatNumber(record.calories)} kcal · ${formatNumber(record.protein)} g proteína`;
      row.append(date, calories);
      historyList.append(row);
    });
  }

  function render() {
    renderDiary();
    renderFasting();
    renderProgress();
  }

  function showToast(message) {
    const toast = $("#toast");
    toast.textContent = message;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { toast.hidden = true; }, 2800);
  }

  function moveWeek(direction) {
    const date = dateFromKey(selectedDate);
    date.setDate(date.getDate() + direction * 7);
    selectedDate = toDateKey(date);
    renderDiary();
  }

  document.querySelectorAll(".tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      document.querySelectorAll(".tab").forEach((item) => {
        const active = item === tab;
        item.classList.toggle("is-active", active);
        if (active) item.setAttribute("aria-current", "page");
        else item.removeAttribute("aria-current");
      });
      document.querySelectorAll(".view").forEach((view) => {
        view.hidden = view.id !== `view-${tab.dataset.view}`;
      });
    });
  });

  $("#week-picker").addEventListener("click", (event) => {
    const button = event.target.closest("[data-date]");
    if (!button) return;
    selectedDate = button.dataset.date;
    renderDiary();
  });
  $("#week-back").addEventListener("click", () => moveWeek(-1));
  $("#week-forward").addEventListener("click", () => moveWeek(1));
  $("#go-today").addEventListener("click", () => { selectedDate = today; renderDiary(); });

  $("#add-meal").addEventListener("click", () => $("#meal-dialog").showModal());
  $("#edit-goals").addEventListener("click", () => {
    const form = $("#goals-form");
    Object.entries(state.goals).forEach(([key, value]) => { form.elements[key].value = value; });
    $("#goals-dialog").showModal();
  });
  document.querySelectorAll("[data-close-dialog]").forEach((button) => {
    button.addEventListener("click", () => button.closest("dialog").close());
  });
  document.querySelectorAll("dialog").forEach((dialog) => {
    dialog.addEventListener("click", (event) => {
      if (event.target === dialog) dialog.close();
    });
  });

  $("#meal-form").addEventListener("submit", (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    const meal = {
      id: crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random()}`,
      name: form.elements.name.value.trim(),
      category: form.elements.category.value,
      calories: Number(form.elements.calories.value),
      protein: Number(form.elements.protein.value),
      carbs: Number(form.elements.carbs.value),
      fat: Number(form.elements.fat.value),
    };
    if (!meal.name || Object.values(meal).some((value) => typeof value === "number" && (!Number.isFinite(value) || value < 0))) {
      showToast("Confira os dados da refeição.");
      return;
    }
    state.days[selectedDate] = [...getMeals(), meal];
    if (saveState()) {
      form.reset();
      $("#meal-dialog").close();
      render();
      showToast("Refeição adicionada.");
    }
  });

  $("#meals-list").addEventListener("click", (event) => {
    const button = event.target.closest("[data-remove-meal]");
    if (!button) return;
    state.days[selectedDate] = getMeals().filter((meal) => meal.id !== button.dataset.removeMeal);
    if (saveState()) render();
  });

  $("#goals-form").addEventListener("submit", (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    const goals = {
      calories: Number(form.elements.calories.value),
      protein: Number(form.elements.protein.value),
      carbs: Number(form.elements.carbs.value),
      fat: Number(form.elements.fat.value),
    };
    if (Object.values(goals).some((value) => !Number.isFinite(value) || value < 0)) {
      showToast("As metas precisam ser valores válidos.");
      return;
    }
    state.goals = goals;
    if (saveState()) {
      $("#goals-dialog").close();
      render();
      showToast("Metas atualizadas.");
    }
  });

  $("#finish-day").addEventListener("click", () => {
    const sum = totals(getMeals());
    state.history[selectedDate] = { ...sum, savedAt: new Date().toISOString() };
    if (saveState()) {
      render();
      showToast("Dia salvo no histórico.");
    }
  });

  document.querySelectorAll("[data-protocol]").forEach((button) => {
    button.addEventListener("click", () => {
      if (state.fasting.startedAt) {
        showToast("Encerre o jejum antes de mudar o protocolo.");
        return;
      }
      state.fasting.protocol = Number(button.dataset.protocol);
      if (saveState()) renderFasting();
    });
  });
  $("#toggle-fasting").addEventListener("click", () => {
    state.fasting.startedAt = state.fasting.startedAt ? null : new Date().toISOString();
    if (saveState()) {
      renderFasting();
      showToast(state.fasting.startedAt ? "Jejum iniciado." : "Jejum encerrado.");
    }
  });
  fastingTimer = setInterval(updateFastingClock, 1000);

  window.addEventListener("beforeinstallprompt", (event) => {
    event.preventDefault();
    installPrompt = event;
    $("#install-button").hidden = false;
  });
  $("#install-button").addEventListener("click", async () => {
    if (!installPrompt) return;
    installPrompt.prompt();
    await installPrompt.userChoice;
    installPrompt = null;
    $("#install-button").hidden = true;
  });
  window.addEventListener("appinstalled", () => {
    $("#install-button").hidden = true;
    showToast("Mais Fit instalado com sucesso.");
  });

  if ("serviceWorker" in navigator && location.protocol !== "file:") {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("./sw.js").catch((error) => {
        console.error("Não foi possível ativar o modo offline.", error);
      });
    });
  }

  render();
})();
