(() => {
  const data = window.COURSE_DATA;
  const STORAGE_KEY = "power-system-analysis-review-v1";
  const allQuestions = data.days.flatMap(day => day.questions.map(q => ({ ...q, dayId: day.id, dayTitle: day.title })));
  const questionById = new Map(allQuestions.map(q => [q.id, q]));

  const defaultState = () => ({ answers: {}, completedDays: {}, selectedDay: data.days[0].id });
  let state = loadState();
  let confidenceDraft = {};
  let submittedSignatures = {};

  const $ = selector => document.querySelector(selector);
  const $$ = selector => [...document.querySelectorAll(selector)];

  function validAnswer(q, value) {
    if (q.type === "choice") return Number.isInteger(value) && value >= 0 && value < q.options.length;
    return typeof value === "number" && Number.isFinite(value);
  }

  function normalizeState(input) {
    const normalized = defaultState();
    if (!input || typeof input !== "object") return normalized;
    if (input.answers && typeof input.answers === "object") {
      for (const q of allQuestions) {
        const r = input.answers[q.id];
        if (!r || typeof r !== "object") continue;
        if (!validAnswer(q, r.firstAnswer) || !validAnswer(q, r.lastAnswer)) continue;
        const confidence = Math.round(Number(r.confidence));
        const attempts = Math.round(Number(r.attempts));
        normalized.answers[q.id] = {
          firstAnswer: r.firstAnswer,
          firstCorrect: Boolean(r.firstCorrect),
          confidence: Number.isFinite(confidence) ? Math.min(5, Math.max(1, confidence)) : 3,
          attempts: Number.isFinite(attempts) ? Math.min(999, Math.max(1, attempts)) : 1,
          lastAnswer: r.lastAnswer,
          lastCorrect: Boolean(r.lastCorrect),
          updatedAt: typeof r.updatedAt === "string" ? r.updatedAt.slice(0, 40) : ""
        };
      }
    }
    if (input.completedDays && typeof input.completedDays === "object") {
      for (const day of data.days) normalized.completedDays[day.id] = Boolean(input.completedDays[day.id]);
    }
    if (data.days.some(day => day.id === input.selectedDay)) normalized.selectedDay = input.selectedDay;
    return normalized;
  }

  function loadState() {
    try {
      return normalizeState(JSON.parse(localStorage.getItem(STORAGE_KEY)));
    } catch {
      return defaultState();
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      return true;
    } catch {
      toast("浏览器未能保存进度，请立即下载JSON备份。");
      return false;
    }
  }

  function toast(message) {
    const el = $("#toast");
    el.textContent = message;
    el.classList.add("show");
    clearTimeout(toast.timer);
    toast.timer = setTimeout(() => el.classList.remove("show"), 2600);
  }

  function fmt(value, digits = 4) {
    if (!Number.isFinite(value)) return "--";
    return Number(value.toFixed(digits)).toString();
  }

  function dayStats(day) {
    const records = day.questions.map(q => state.answers[q.id]).filter(Boolean);
    const answered = records.length;
    const firstCorrect = records.filter(r => r.firstCorrect).length;
    const corrected = records.filter(r => !r.firstCorrect && r.lastCorrect).length;
    return {
      total: day.questions.length,
      answered,
      firstCorrect,
      corrected,
      accuracy: answered ? firstCorrect / answered : null,
      completion: day.questions.length ? answered / day.questions.length : 0
    };
  }

  function overallStats() {
    const records = Object.values(state.answers);
    const answered = records.length;
    const firstCorrect = records.filter(r => r.firstCorrect).length;
    const wrong = records.filter(r => !r.firstCorrect && !r.lastCorrect).length;
    const completedDays = data.days.filter(day => state.completedDays[day.id]).length;
    const completion = (answered / allQuestions.length) * 0.75 + (completedDays / data.days.length) * 0.25;
    return { answered, firstCorrect, wrong, completedDays, completion, accuracy: answered ? firstCorrect / answered : null };
  }

  function renderNav() {
    $("#dayNav").innerHTML = data.days.map((day, index) => {
      const stats = dayStats(day);
      const score = stats.answered ? `${stats.firstCorrect}/${stats.answered}` : "未开始";
      return `<button type="button" class="day-button ${state.selectedDay === day.id ? "active" : ""}" data-day="${day.id}">
        <span class="day-no">${index + 1}</span>
        <span><strong>${day.title}</strong><small>${day.date} · ${day.chapters}</small></span>
        <span class="day-score">${state.completedDays[day.id] ? "✓ " : ""}${score}</span>
      </button>`;
    }).join("");
    $$(".day-button").forEach(btn => btn.addEventListener("click", () => {
      state.selectedDay = btn.dataset.day;
      saveState();
      renderAll(false);
      $("#study").scrollIntoView({ behavior: "smooth", block: "start" });
    }));
  }

  function questionHtml(q, index) {
    const record = state.answers[q.id];
    const statusClass = record ? (record.lastCorrect ? "correct" : "wrong") : "";
    const answerArea = q.type === "choice"
      ? `<div class="options">${q.options.map((option, i) => `
          <label class="option"><input type="radio" name="${q.id}" value="${i}"><span>${option}</span></label>`).join("")}</div>`
      : `<div class="numeric-row"><input type="number" step="any" inputmode="decimal" id="input-${q.id}" placeholder="填写数值" aria-label="第${index + 1}题答案"><span>${q.unit || "标幺值/无量纲"}</span></div>`;
    const recordText = record
      ? `首次${record.firstCorrect ? "正确" : "错误"} · 已尝试${record.attempts}次 · 首次信心${record.confidence}/5`
      : "尚未作答";
    return `<section class="question ${statusClass}" id="card-${q.id}" data-qid="${q.id}">
      <div class="q-top"><span>训练 ${index + 1} · ${q.tag}</span><span class="record-status">${recordText}</span></div>
      <div class="q-text">${q.prompt}</div>
      ${answerArea}
      <div class="confidence" aria-label="信心程度">
        <span>信心：</span>
        ${[1,2,3,4,5].map(n => `<button type="button" data-confidence="${n}" aria-pressed="${confidenceDraft[q.id] === n}" class="${confidenceDraft[q.id] === n ? "selected" : ""}">${n}${n === 1 ? " 猜的" : n === 3 ? " 半懂" : n === 5 ? " 独立会" : ""}</button>`).join("")}
      </div>
      <div class="q-actions">
        <button type="button" class="primary submit-answer">提交并看解析</button>
        ${record ? `<button type="button" class="retry-answer">重新作答</button>` : ""}
      </div>
      <div class="feedback" id="feedback-${q.id}" aria-live="polite"></div>
    </section>`;
  }

  function handleRetry(qid) {
    const card = $(`#card-${qid}`);
    if (!card) return;
    delete submittedSignatures[qid];
    delete confidenceDraft[qid];
    const feedback = $(`#feedback-${qid}`);
    feedback.className = "feedback";
    feedback.innerHTML = "";
    card.querySelectorAll("input").forEach(input => { if (input.type === "radio") input.checked = false; else input.value = ""; });
    card.querySelectorAll("[data-confidence]").forEach(btn => {
      btn.classList.remove("selected");
      btn.setAttribute("aria-pressed", "false");
    });
    card.scrollIntoView({ behavior: "smooth", block: "center" });
  }

  function renderDay() {
    const day = data.days.find(d => d.id === state.selectedDay) || data.days[0];
    const index = data.days.indexOf(day);
    const stats = dayStats(day);
    $("#dayContent").innerHTML = `
      <div class="day-head">
        <div>
          <p class="eyebrow">第${index + 1}天 · ${day.date} · ${day.chapters}</p>
          <h2>${day.title}</h2>
          <p>${day.goal}</p>
          <div class="day-meta">
            <span class="pill">已答 ${stats.answered}/${stats.total}</span>
            <span class="pill">首次答对 ${stats.firstCorrect}</span>
            <span class="pill">错后修正 ${stats.corrected}</span>
          </div>
        </div>
        <button type="button" class="day-check ${state.completedDays[day.id] ? "done" : ""}" id="completeDay">${state.completedDays[day.id] ? "✓ 本日已完成" : "标记本日完成"}</button>
      </div>
      <div class="objectives">${day.objectives.map((objective, i) => `<div class="objective"><span>目标 ${i + 1}</span><p>${objective}</p></div>`).join("")}</div>
      <div class="lesson-grid">${day.lessons.map(lesson => `
        <section class="lesson"><h3>${lesson.title}</h3>${lesson.body}<div class="formula">${lesson.formula}</div><p class="tip"><strong>易错点：</strong>${lesson.tip}</p></section>`).join("")}
      </div>
      <section class="example"><h3>${day.example.title}</h3><ol>${day.example.steps.map(step => `<li>${step}</li>`).join("")}</ol></section>
      <div class="quiz-head"><div><p class="eyebrow">独立训练</p><h2>先算，再看解析</h2></div><p>第一次答案决定评估结果；重试只记录修正情况。</p></div>
      ${day.questions.map(questionHtml).join("")}
    `;

    $("#completeDay").addEventListener("click", () => {
      if (!state.completedDays[day.id] && dayStats(day).answered < day.questions.length) {
        toast(`先答完本日${day.questions.length}道题，再标记完成。`);
        return;
      }
      state.completedDays[day.id] = !state.completedDays[day.id];
      saveState();
      renderAll(false);
      toast(state.completedDays[day.id] ? "本日已标记完成，可以导出成绩单了。" : "已取消本日完成标记。");
    });

    $$(".question").forEach(card => {
      const qid = card.dataset.qid;
      card.querySelectorAll("[data-confidence]").forEach(btn => btn.addEventListener("click", () => {
        confidenceDraft[qid] = Number(btn.dataset.confidence);
        card.querySelectorAll("[data-confidence]").forEach(b => {
          b.classList.toggle("selected", b === btn);
          b.setAttribute("aria-pressed", String(b === btn));
        });
      }));
      card.querySelector(".submit-answer").addEventListener("click", () => submitAnswer(qid));
      const retry = card.querySelector(".retry-answer");
      if (retry) retry.addEventListener("click", () => handleRetry(qid));
    });
  }

  function readAnswer(q) {
    if (q.type === "choice") {
      const selected = document.querySelector(`input[name="${q.id}"]:checked`);
      return selected ? Number(selected.value) : null;
    }
    const raw = $(`#input-${q.id}`)?.value.trim().replace(",", ".");
    if (!raw) return null;
    const value = Number(raw);
    return Number.isFinite(value) ? value : null;
  }

  function isCorrect(q, answer) {
    if (q.type === "choice") return answer === q.answer;
    return Math.abs(answer - q.answer) <= (q.tolerance ?? 0.01);
  }

  function answerText(q, answer) {
    if (answer === null || answer === undefined) return "未作答";
    if (q.type === "choice") return q.options[answer] || String(answer);
    return `${fmt(answer, 6)}${q.unit || ""}`;
  }

  function submitAnswer(qid) {
    const q = questionById.get(qid);
    const answer = readAnswer(q);
    const confidence = confidenceDraft[qid];
    if (answer === null) return toast("先填写或选择答案。");
    if (!confidence) return toast("请选择信心程度，方便我判断是真会还是猜对。");
    const signature = `${answer}|${confidence}`;
    if (submittedSignatures[qid] === signature) return toast("这组答案已经提交过了；点“重新作答”后再改。");
    submittedSignatures[qid] = signature;
    const correct = isCorrect(q, answer);
    const existing = state.answers[qid];
    if (!existing) {
      state.answers[qid] = {
        firstAnswer: answer,
        firstCorrect: correct,
        confidence,
        attempts: 1,
        lastAnswer: answer,
        lastCorrect: correct,
        updatedAt: new Date().toISOString()
      };
    } else {
      existing.attempts += 1;
      existing.lastAnswer = answer;
      existing.lastCorrect = correct;
      existing.updatedAt = new Date().toISOString();
    }
    saveState();
    const feedback = $(`#feedback-${qid}`);
    feedback.className = `feedback show ${correct ? "good" : "bad"}`;
    feedback.innerHTML = `<p><strong>${correct ? "答对了。" : "这次不对。"}</strong>你的答案：${answerText(q, answer)}；参考答案：${answerText(q, q.answer)}。</p><p>${q.explanation}</p>${existing ? "<p>这是重试，首次成绩没有被覆盖。</p>" : "<p>首次成绩已记录。</p>"}`;
    const card = $(`#card-${qid}`);
    card.classList.toggle("correct", correct);
    card.classList.toggle("wrong", !correct);
    const record = state.answers[qid];
    const status = card.querySelector(".record-status");
    if (status) status.textContent = `首次${record.firstCorrect ? "正确" : "错误"} · 已尝试${record.attempts}次 · 首次信心${record.confidence}/5`;
    if (!card.querySelector(".retry-answer")) {
      const retry = document.createElement("button");
      retry.type = "button";
      retry.className = "retry-answer";
      retry.textContent = "重新作答";
      retry.addEventListener("click", () => handleRetry(qid));
      card.querySelector(".q-actions").appendChild(retry);
    }
    renderDashboard();
    renderNav();
    renderReport();
  }

  function renderDashboard() {
    const stats = overallStats();
    const pct = Math.round(stats.completion * 100);
    $("#overallPct").textContent = `${pct}%`;
    $("#overallBar").style.width = `${pct}%`;
    $("#overallProgress")?.setAttribute("aria-valuenow", String(pct));
    $("#answeredCount").textContent = stats.answered;
    $("#firstAccuracy").textContent = stats.accuracy === null ? "--" : `${Math.round(stats.accuracy * 100)}%`;
    $("#wrongCount").textContent = stats.wrong;
    $("#overallText").textContent = stats.answered === 0
      ? "尚未开始。先完成第1天的标幺制训练。"
      : `已完成${stats.completedDays}/7天，首次答对${stats.firstCorrect}/${stats.answered}题。`;
    const exam = new Date(`${data.examDate}T00:00:00+08:00`);
    const today = new Date();
    const days = Math.max(0, Math.ceil((exam - new Date(today.getFullYear(), today.getMonth(), today.getDate())) / 86400000));
    $("#daysLeft").textContent = days;
  }

  function weakItems() {
    return allQuestions
      .map(q => ({ q, record: state.answers[q.id] }))
      .filter(({ record }) => record && (!record.firstCorrect || record.confidence <= 2));
  }

  function summaryText() {
    const stats = overallStats();
    const lines = [
      "【电力系统分析（I）交互复习评估】",
      `导出时间：${new Date().toLocaleString("zh-CN")}`,
      `总进度：${Math.round(stats.completion * 100)}%；已答${stats.answered}/${allQuestions.length}题；首次正确率${stats.accuracy === null ? "暂无" : Math.round(stats.accuracy * 100) + "%"}；完成${stats.completedDays}/7天。`,
      "",
      "分日成绩："
    ];
    data.days.forEach((day, i) => {
      const s = dayStats(day);
      lines.push(`第${i + 1}天 ${day.title}：已答${s.answered}/${s.total}，首次答对${s.firstCorrect}，错后修正${s.corrected}${state.completedDays[day.id] ? "，已标记完成" : ""}。`);
    });
    const weak = weakItems();
    lines.push("", "错题/低信心题：");
    if (!weak.length) lines.push("暂无。");
    weak.forEach(({ q, record }) => {
      lines.push(`- ${q.id}｜${q.tag}｜首次${record.firstCorrect ? "正确" : "错误"}｜首次信心${record.confidence}/5｜尝试${record.attempts}次｜${record.lastCorrect ? "已修正" : "未修正"}｜首次答案：${stripHtml(answerText(q, record.firstAnswer))}｜最后答案：${stripHtml(answerText(q, record.lastAnswer))}｜参考答案：${stripHtml(answerText(q, q.answer))}｜题目：${stripHtml(q.prompt)}`);
    });
    lines.push("", "请根据以上结果评估我的薄弱点，并针对性出下一组题；优先考查未修正和低信心知识点。");
    return lines.join("\n");
  }

  function stripHtml(html) {
    const div = document.createElement("div");
    div.innerHTML = html;
    return div.textContent.replace(/\s+/g, " ").trim();
  }

  function renderReport() {
    $("#masteryGrid").innerHTML = data.days.map((day, i) => {
      const s = dayStats(day);
      const pct = s.answered ? Math.round((s.firstCorrect / s.total) * 100) : 0;
      return `<div class="mastery"><strong>第${i + 1}天</strong><span>${day.title}</span><span>${s.answered}/${s.total}题 · 首对${s.firstCorrect}</span><div class="meter"><i style="width:${pct}%"></i></div></div>`;
    }).join("");
    const weak = weakItems();
    $("#wrongList").innerHTML = weak.length ? weak.map(({ q, record }) => `
      <div class="wrong-item"><strong>${q.tag} · ${record.firstCorrect ? "低信心" : "首次错误"}${record.lastCorrect ? " · 已修正" : ""}</strong><span>${stripHtml(q.prompt)}</span><span>首次答案：${stripHtml(answerText(q, record.firstAnswer))}；参考答案：${stripHtml(answerText(q, q.answer))}</span><span>首次信心${record.confidence}/5 · 尝试${record.attempts}次</span></div>`).join("")
      : `<p class="muted">暂无错题或低信心题。完成训练后这里会自动生成。</p>`;
    $("#summaryText").value = summaryText();
  }

  function exportPayload() {
    return {
      course: "电力系统分析（I）七天交互式复习",
      version: data.version,
      exportedAt: new Date().toISOString(),
      state,
      summary: summaryText(),
      answeredQuestions: Object.entries(state.answers).map(([id, record]) => {
        const q = questionById.get(id);
        return { id, dayId: q?.dayId, tag: q?.tag, prompt: q ? stripHtml(q.prompt) : "", correctAnswer: q?.answer, correctAnswerText: q ? stripHtml(answerText(q, q.answer)) : "", unit: q?.unit || "", explanation: q ? stripHtml(q.explanation) : "", record };
      })
    };
  }

  function downloadJson() {
    const blob = new Blob([JSON.stringify(exportPayload(), null, 2)], { type: "application/json;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `电力系统分析复习成绩-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    toast("成绩JSON已下载，把文件发回对话即可。");
  }

  async function copySummary() {
    const text = summaryText();
    try {
      await navigator.clipboard.writeText(text);
      toast("评估摘要已复制，粘贴回对话即可。");
    } catch {
      const area = $("#summaryText");
      area.focus();
      area.select();
      const copied = document.execCommand("copy");
      toast(copied ? "评估摘要已复制，粘贴回对话即可。" : "复制失败，摘要已选中，请手动复制。");
    }
  }

  function bindTools() {
    const updatePu = () => {
      const f = new FormData($("#puTool"));
      const sb = Number(f.get("sb")), ub = Number(f.get("ub")), sn = Number(f.get("sn")), xn = Number(f.get("xn")), xohm = Number(f.get("xohm"));
      if (!(sb > 0 && ub > 0 && sn > 0 && xn >= 0 && xohm >= 0)) { $("#puOut").textContent = "请输入有效数值：容量和电压必须大于0，电抗不能为负。"; return; }
      const zb = ub * ub / sb;
      const ib = sb / (Math.sqrt(3) * ub);
      $("#puOut").textContent = `Z_B = ${fmt(zb)} Ω\nI_B = ${fmt(ib)} kA\n设备电抗 X_* = ${fmt(xn * sb / sn)}\n线路电抗 X_L* = ${fmt(xohm / zb)}`;
    };
    const updateThree = () => {
      const f = new FormData($("#threeTool"));
      const e = Number(f.get("e")), x = Number(f.get("x")), ib = Number(f.get("ib")), kim = Number(f.get("kim"));
      if (!(Number.isFinite(e) && x > 0 && ib > 0 && kim >= 1 && kim <= 2.2)) { $("#threeOut").textContent = "请输入有效数值：电抗和基准电流必须大于0，冲击系数通常在1–2之间。"; return; }
      const iStar = e / x;
      const i = iStar * ib;
      $("#threeOut").textContent = `I″* = ${fmt(iStar)}\nI″ = ${fmt(i)} kA（有效值）\ni_im = ${fmt(Math.sqrt(2) * kim * i)} kA（峰值）\n最大有效值 ≈ ${fmt(i * Math.sqrt(1 + 2 * (kim - 1) ** 2))} kA`;
    };
    const updateSeq = () => {
      const f = new FormData($("#seqTool"));
      const type = f.get("type"), v = Number(f.get("v")), x1 = Number(f.get("x1")), x2 = Number(f.get("x2")), x0 = Number(f.get("x0"));
      const denominatorOk = type === "single" ? x1 + x2 + x0 > 0 : type === "two" ? x1 + x2 > 0 : type === "twoGround" ? x2 + x0 > 0 && x1 + x2 * x0 / (x2 + x0) > 0 : x1 > 0;
      if (!(Number.isFinite(v) && x1 >= 0 && x2 >= 0 && x0 >= 0 && denominatorOk)) { $("#seqOut").textContent = "请输入有效数值：序电抗不能为负，且复合序网总电抗必须大于0。"; return; }
      let i1 = 0, i2 = 0, i0 = 0, note = "";
      if (type === "single") { i1 = v / (x1 + x2 + x0); i2 = i1; i0 = i1; note = `故障相电流幅值 = ${fmt(3 * i1)}`; }
      if (type === "two") { i1 = v / (x1 + x2); i2 = -i1; note = `故障相电流幅值 = ${fmt(Math.sqrt(3) * i1)}`; }
      if (type === "twoGround") {
        const parallel = x2 * x0 / (x2 + x0);
        i1 = v / (x1 + parallel);
        i2 = -i1 * x0 / (x2 + x0);
        i0 = -i1 * x2 / (x2 + x0);
        note = `入地电流幅值 = ${fmt(Math.abs(3 * i0))}`;
      }
      if (type === "three") { i1 = v / x1; note = `三相短路电流幅值 = ${fmt(i1)}`; }
      $("#seqOut").textContent = `|I_(1)| = ${fmt(Math.abs(i1))}\nI_(2)（带符号幅值）= ${fmt(i2)}\nI_(0)（带符号幅值）= ${fmt(i0)}\n${note}`;
    };
    [["#puTool", updatePu], ["#threeTool", updateThree], ["#seqTool", updateSeq]].forEach(([selector, update]) => {
      $(selector).addEventListener("input", update);
      update();
    });
  }

  function bindActions() {
    $("#printBtn").addEventListener("click", () => window.print());
    $("#exportBtnTop").addEventListener("click", downloadJson);
    $("#downloadJson").addEventListener("click", downloadJson);
    $("#copySummary").addEventListener("click", copySummary);
    $("#resetBtn").addEventListener("click", () => {
      if (!confirm("确定清空当前浏览器中的全部答题进度吗？")) return;
      state = defaultState();
      confidenceDraft = {};
      submittedSignatures = {};
      saveState();
      renderAll(false);
      toast("本机进度已清空。");
    });
    $("#importJson").addEventListener("change", async event => {
      const file = event.target.files[0];
      if (!file) return;
      try {
        const payload = JSON.parse(await file.text());
        const imported = payload.state || payload;
        if (!imported || typeof imported !== "object" || !imported.answers || typeof imported.answers !== "object") throw new Error("格式不正确");
        state = normalizeState(imported);
        confidenceDraft = {};
        submittedSignatures = {};
        saveState();
        renderAll(false);
        toast("进度导入成功。");
      } catch {
        toast("导入失败：请选择本站导出的JSON文件。");
      } finally {
        event.target.value = "";
      }
    });
  }

  function renderAll(scrollTop = true) {
    renderNav();
    renderDay();
    renderDashboard();
    renderReport();
    if (scrollTop) window.scrollTo({ top: 0, behavior: "smooth" });
  }

  bindTools();
  bindActions();
  renderAll(false);
})();
