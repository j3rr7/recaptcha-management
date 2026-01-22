import { SCENARIOS } from "./scenarios.js";

const TEAM_NAMES = [
  "Alex",
  "Jordan",
  "Taylor",
  "Casey",
  "Morgan",
  "Riley",
  "Sam",
  "Quinn",
];
const ROLES = [
  "Senior Dev",
  "QA Specialist",
  "Product Designer",
  "Junior Dev",
  "DevOps",
];

// CONFIGURATION
const RESTART_DISABLED = true; // Set to true to fail the checkbox instead of allowing restart

class Game {
  constructor() {
    this.stats = { prod: 60, morale: 60, quality: 60 };
    this.week = 1;
    this.team = [];
    this.usedScenarios = new Set();
    this.lastActors = [];
    this.isTyping = false;
    this.init();
  }

  init() {
    this.generateTeam();
    this.setupEventListeners();
    this.resetCheckbox();
    this.updateUI();
  }

  resetCheckbox() {
    const captchaCheck = document.getElementById("captcha-check");
    if (captchaCheck) {
      captchaCheck.checked = false;
      captchaCheck.disabled = false;
    }
    const lure = document.getElementById("lure-state");
    if (lure) {
      lure.classList.remove("hidden", "failed");
    }
    const label = document.getElementById("captcha-label");
    if (label) {
      label.textContent = "I am not a robot";
    }
  }

  generateTeam() {
    let names = [...TEAM_NAMES];
    for (let i = 0; i < 3; i++) {
      const nameIdx = Math.floor(Math.random() * names.length);
      const roleIdx = Math.floor(Math.random() * ROLES.length);
      this.team.push({
        name: names.splice(nameIdx, 1)[0],
        role: ROLES[roleIdx],
      });
    }
  }

  setupEventListeners() {
    const captchaCheck = document.getElementById("captcha-check");
    if (captchaCheck) {
      captchaCheck.addEventListener("change", (e) => {
        if (e.target.checked) this.expandWidget();
      });
    }

    const restartBtn = document.getElementById("restart-btn");
    if (restartBtn) {
      restartBtn.addEventListener("click", () => {
        location.reload();
      });
    }
  }

  expandWidget() {
    const widget = document.getElementById("game-widget");
    const lure = document.getElementById("lure-state");
    const dash = document.getElementById("dashboard-state");

    widget.classList.add("expanded");
    widget.classList.remove("collapsed");

    setTimeout(() => {
      lure.classList.add("hidden");
      dash.classList.remove("hidden");
      this.startTurn();
    }, 600);
  }

  startTurn() {
    if (this.week > 10) {
      this.endGame(true);
      return;
    }

    const tier = this.week <= 3 ? "early" : this.week <= 7 ? "mid" : "crunch";
    const pool = SCENARIOS.filter(
      (s) => s.tier === tier && !this.usedScenarios.has(s),
    );

    const scenario =
      pool.length > 0
        ? pool[Math.floor(Math.random() * pool.length)]
        : SCENARIOS[Math.floor(Math.random() * SCENARIOS.length)];

    this.usedScenarios.add(scenario);
    this.currentScenario = scenario;
    this.pickActors(scenario);
    this.renderScenario(scenario);
    this.updateUI();
  }

  pickActors(scenario) {
    this.lastActors = [];
    if (scenario.roleType) {
      const eligible = this.team.filter((m) => m.role === scenario.roleType);
      this.lastActors =
        eligible.length > 0
          ? [eligible[Math.floor(Math.random() * eligible.length)]]
          : [this.team[Math.floor(Math.random() * this.team.length)]];
    } else if (scenario.text.includes("{name1}")) {
      const shuffled = [...this.team].sort(() => 0.5 - Math.random());
      this.lastActors = [shuffled[0], shuffled[1]];
    } else {
      this.lastActors = [
        this.team[Math.floor(Math.random() * this.team.length)],
      ];
    }
  }

  injectContext(text) {
    if (!text) return "";
    let newText = text;
    if (this.lastActors[0]) {
      newText = newText.replace(/{name}/g, this.lastActors[0].name);
      newText = newText.replace(/{name1}/g, this.lastActors[0].name);
    }
    if (this.lastActors[1]) {
      newText = newText.replace(/{name2}/g, this.lastActors[1].name);
    }
    return newText;
  }

  async renderScenario(scenario) {
    const textElem = document.getElementById("scenario-text");
    const btnElem = document.getElementById("decision-buttons");
    const fullText = this.injectContext(scenario.text);

    btnElem.innerHTML = "";
    textElem.textContent = "";
    this.isTyping = true;

    for (let i = 0; i < fullText.length; i++) {
      textElem.textContent += fullText[i];
      await new Promise((r) => setTimeout(r, 20));
    }

    this.isTyping = false;

    scenario.options.forEach((opt) => {
      const btn = document.createElement("button");
      btn.className = "decision-btn";
      btn.innerHTML = `<span class="opt-text">${this.injectContext(opt.text)}</span>`;
      btn.addEventListener("click", () => {
        if (!this.isTyping) this.handleDecision(opt);
      });
      btnElem.appendChild(btn);
    });
  }

  handleDecision(option) {
    // Show animations for stat changes
    this.showStatChange("prod", option.prod);
    this.showStatChange("morale", option.morale);
    this.showStatChange("quality", option.quality);

    this.stats.prod += option.prod;
    this.stats.morale += option.morale;
    this.stats.quality += option.quality;

    Object.keys(this.stats).forEach((key) => {
      this.stats[key] = Math.max(0, Math.min(100, this.stats[key]));
    });

    const feedback = document.getElementById("feedback-log");
    feedback.textContent = `> ${this.injectContext(option.feedback)}`;
    feedback.style.opacity = 1;

    if (this.checkGameOver()) return;

    this.week++;
    const buttons = document.querySelectorAll(".decision-btn");
    buttons.forEach((b) => (b.disabled = true));

    setTimeout(() => {
      this.startTurn();
    }, 2000);
  }

  showStatChange(stat, val) {
    if (val === 0) return;
    const barElem = document.getElementById(`${stat}-bar`);
    const container = barElem ? barElem.closest(".stat-bar-container") : null;
    if (!container) return;

    const indicator = document.createElement("div");
    indicator.className = `stat-change ${val > 0 ? "plus" : "minus"}`;
    indicator.textContent = val > 0 ? `+${val}` : val;
    container.appendChild(indicator);
    setTimeout(() => indicator.remove(), 1200);
  }

  checkGameOver() {
    const failed = Object.entries(this.stats).find(([_, val]) => val <= 0);
    if (failed) {
      this.endGame(false, `System Failure: ${failed[0].toUpperCase()} at 0%`);
      return true;
    }
    return false;
  }

  updateUI() {
    document.getElementById("turn-counter").textContent =
      `Week ${this.week} of 10`;

    this.updateBar("prod-bar", this.stats.prod);
    this.updateBar("morale-bar", this.stats.morale);
    this.updateBar("quality-bar", this.stats.quality);

    const teamElem = document.getElementById("team-roster");
    teamElem.innerHTML = this.team
      .map((m) => {
        const isActive = this.lastActors.some((a) => a.name === m.name);
        return `
                <div class="team-card ${isActive ? "active-actor" : ""}">
                    <strong>${m.name}</strong>
                    <span class="role">${m.role}</span>
                </div>
            `;
      })
      .join("");
  }

  updateBar(id, val) {
    const bar = document.getElementById(id);
    if (!bar) return;
    bar.style.width = `${val}%`;

    bar.classList.remove("bar-safe", "bar-caution", "bar-danger", "bar-failed");
    if (val <= 0) bar.classList.add("bar-failed");
    else if (val > 70) bar.classList.add("bar-safe");
    else if (val > 30) bar.classList.add("bar-caution");
    else bar.classList.add("bar-danger");
  }

  endGame(victory, message) {
    if (RESTART_DISABLED && !victory) {
      this.collapseWidgetToFailed(message);
      return;
    }

    const overlay = document.getElementById("overlay-screen");
    const title = document.getElementById("overlay-title");
    const msg = document.getElementById("overlay-message");

    overlay.classList.remove("hidden");

    if (victory) {
      const allGood = Object.values(this.stats).every((v) => v > 50);
      if (allGood) {
        title.textContent = "Verification Complete";
        title.style.color = "var(--safe-green)";
        msg.textContent = "Management Aptitude Verified. Welcome aboard.";
      } else {
        title.textContent = "Verification Failed: Mediocrity";
        title.style.color = "var(--warning-yellow)";
        msg.textContent = "Your stats are too low. A lead must excel.";
        if (RESTART_DISABLED) {
          setTimeout(
            () => this.collapseWidgetToFailed("Mediocrity Detected"),
            3000,
          );
        }
      }
    } else {
      title.textContent = "Verification Failed";
      title.style.color = "var(--danger-red)";
      msg.textContent = message || "Incompetence Detected.";
    }
  }

  collapseWidgetToFailed(message) {
    const widget = document.getElementById("game-widget");
    const lure = document.getElementById("lure-state");
    const dash = document.getElementById("dashboard-state");
    const overlay = document.getElementById("overlay-screen");
    const label = document.getElementById("captcha-label");
    const check = document.getElementById("captcha-check");

    overlay.classList.add("hidden");
    dash.classList.add("hidden");
    lure.classList.remove("hidden");
    lure.classList.add("failed");

    widget.classList.remove("expanded");
    widget.classList.add("collapsed");

    label.textContent = message || "Verification Failed";
    check.checked = true;
    check.disabled = true;
  }
}

document.addEventListener("DOMContentLoaded", () => {
  new Game();
});
