/* Nethum Academy — واجهة تطبيق صفحة واحدة (بدون خادم) */
(function () {
  "use strict";

  var A = window.ACADEMY;
  var app = document.getElementById("app");
  var topbar = document.getElementById("topbar");
  var tabbar = document.getElementById("tabbar");
  var toasts = document.getElementById("toasts");
  var state = { query: "", cat: "all", tab: "progress" };

  var ICONS = {
    search: '<circle cx="11" cy="11" r="7"/><line x1="16.5" y1="16.5" x2="21" y2="21"/>',
    bell: '<path d="M18 15V10a6 6 0 1 0-12 0v5l-1.5 2.5h15z"/><path d="M10 20a2 2 0 0 0 4 0"/>',
    play: '<polygon points="9 7 18 12 9 17"/>',
    pause: '<rect x="8" y="6" width="3" height="12" rx="1"/><rect x="13" y="6" width="3" height="12" rx="1"/>',
    check: '<path d="M20 6L9 17l-5-5"/>',
    arrow: '<line x1="19" y1="12" x2="5" y2="12"/><polyline points="11 6 5 12 11 18"/>',
    award: '<circle cx="12" cy="9" r="5"/><path d="M9 13.5 8 21l4-2 4 2-1-7.5"/>',
    spark: '<path d="M12 3l1.7 4.3L18 9l-4.3 1.7L12 15l-1.7-4.3L6 9l4.3-1.7z"/>',
    back: '<line x1="19" y1="12" x2="5" y2="12"/><polyline points="11 18 5 12 11 6"/>',
    clock: '<circle cx="12" cy="12" r="8"/><polyline points="12 8 12 12 15 13"/>',
    users: '<circle cx="9" cy="9" r="3"/><path d="M3.5 19a5.5 5.5 0 0 1 11 0"/><circle cx="17" cy="10" r="2.5"/><path d="M15 19a4.5 4.5 0 0 1 6-3.9"/>',
    book: '<path d="M4 5.5A1.5 1.5 0 0 1 5.5 4H11v16H5.5A1.5 1.5 0 0 1 4 18.5z"/><path d="M20 5.5A1.5 1.5 0 0 0 18.5 4H13v16h5.5A1.5 1.5 0 0 0 20 18.5z"/>',
    empty: '<rect x="4" y="6" width="16" height="14" rx="3"/><line x1="4" y1="10" x2="20" y2="10"/><line x1="9" y1="3" x2="9" y2="6"/><line x1="15" y1="3" x2="15" y2="6"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4.5 21a7.5 7.5 0 0 1 15 0"/>',
    settings: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-2.9 1.2 2 2 0 1 1-4 0 1.7 1.7 0 0 0-2.9-1.2l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1A1.7 1.7 0 0 0 3 15a2 2 0 1 1 0-4 1.7 1.7 0 0 0 1.5-2.9l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1A1.7 1.7 0 0 0 10 4a2 2 0 1 1 4 0 1.7 1.7 0 0 0 2.9 1.2l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1A1.7 1.7 0 0 0 21 11a2 2 0 1 1 0 4z"/>'
  };

  function icon(name, size) {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"' +
      (size ? ' style="width:' + size + 'px;height:' + size + 'px"' : "") + ">" + (ICONS[name] || ICONS.check) + "</svg>";
  }
  function esc(s) { return String(s).replace(/[&<>\"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function q(id) { return document.getElementById(id); }

  function toast(text, kind) {
    var t = document.createElement("div");
    t.className = "toast " + (kind || "ok");
    t.innerHTML = icon(kind === "err" ? "empty" : "check") + "<span>" + esc(text) + "</span>";
    toasts.appendChild(t);
    setTimeout(function () { t.style.opacity = "0"; t.style.transform = "translateY(6px)"; }, 2400);
    setTimeout(function () { if (t.parentNode) t.parentNode.removeChild(t); }, 2800);
  }

  function course(id) { return A.courses.filter(function (c) { return c.id === id; })[0]; }
  function allLessons(c) {
    var out = [];
    (c.modules || []).forEach(function (m) { (m.lessons || []).forEach(function (l) { out.push({ module: m, lesson: l }); }); });
    return out;
  }
  function progressOf(id) {
    var p = A.progress[id];
    if (!p) return 0;
    return Math.round((p.completed / p.total) * 100);
  }

  function cover(c, tall) {
    return '<div class="course-cover" style="background:linear-gradient(150deg,' + c.color1 + ',' + c.color2 + ');' +
      (tall ? "width:100%;height:150px;border-radius:18px;" : "") + '"><span>' + esc(c.glyph) + "</span></div>";
  }

  function courseCard(c) {
    return '<a class="course-card" href="#/course/' + c.id + '">' + cover(c) +
      '<div class="course-body"><div class="course-title">' + esc(c.title) + "</div>" +
      '<div class="course-meta"><span>' + esc(c.level) + '</span><i class="dotsep"></i><span>' + c.hours + ' ساعة</span><i class="dotsep"></i><span>' + c.lessonsCount + " درس</span></div>" +
      '<div class="course-meta"><span class="pill">' + esc(A.instructors[c.instructor].name) + "</span></div></div></a>";
  }

  function skeletonList(n) {
    var s = "";
    for (var i = 0; i < n; i++) s += '<div class="skeleton sk-card"></div>';
    return s;
  }

  function emptyState(text, sub) {
    return '<div class="empty">' + icon("empty") + "<p><b>" + esc(text) + "</b></p>" +
      (sub ? '<p class="small muted">' + esc(sub) + "</p>" : "") + "</div>";
  }

  /* ---------- views ---------- */

  function viewHome() {
    var mine = Object.keys(A.progress).map(course).filter(Boolean);
    var featured = A.courses.slice(0, 3);
    var fresh = A.courses.slice(3);
    return '<div class="stack">' +
      '<section class="hero"><span class="badge">' + icon("spark", 13) + " تعلّم من غزة إلى العالم</span>" +
      "<h1>مرحبًا " + esc(A.student.name.split(" ")[0]) + " 👋</h1>" +
      "<p>تابع مسارك من حيث توقفت، الدروس محفوظة والتقدّم محسوب تلقائيًا.</p>" +
      '<div class="hero-actions"><a class="btn btn-primary btn-sm" href="#/dashboard">' + icon("play", 15) + " تابع التعلم</a>" +
      '<a class="btn btn-ghost btn-sm" href="#/courses">كل الدورات</a></div></section>' +

      '<section class="stats">' + A.stats.map(function (s) {
        return '<div class="stat"><b>' + esc(s.value) + "</b><span>" + esc(s.label) + "</span></div>";
      }).join("") + "</section>" +

      '<section class="section"><div class="section-head"><h2>تابع من حيث توقفت</h2><a class="link" href="#/dashboard">الكل</a></div>' +
      (mine.length ? '<div class="list">' + mine.map(function (c) {
        var p = progressOf(c.id);
        return '<a class="card" href="#/course/' + c.id + '"><div class="between"><h3>' + esc(c.title) + "</h3><span class=\"pill amber\">" + p + "%</span></div>" +
          '<div class="bar" style="margin-top:10px"><i style="width:' + p + '%"></i></div></a>';
      }).join("") + "</div>" : emptyState("ما في دورة قيد التقدم", "ابدأ من صفحة الدورات")) + "</section>" +

      '<section class="section"><div class="section-head"><h2>دورات مميزة</h2><a class="link" href="#/courses">عرض المزيد</a></div>' +
      '<div class="list">' + featured.map(courseCard).join("") + "</div></section>" +

      '<section class="section"><div class="section-head"><h2>مسارات التعلم</h2></div>' +
      '<div class="list">' +
      pathRow("مسار مطوّر الويب", "4 دورات · 46 ساعة", "#14b8a6") +
      pathRow("مسار مصمم المنتجات", "3 دورات · 28 ساعة", "#f5b942") +
      pathRow("مسار الذكاء الاصطناعي التطبيقي", "3 دورات · 34 ساعة", "#6c63ff") +
      "</div></section>" +

      '<section class="section"><div class="section-head"><h2>آخر الإضافات</h2></div>' +
      '<div class="list">' + fresh.map(courseCard).join("") + "</div></section>" +
      "</div>";
  }

  function pathRow(title, meta, color) {
    return '<div class="list-row"><span class="num" style="background:' + color + '22;color:' + color + '">' + icon("book", 15) + "</span>" +
      '<div style="flex:1"><div style="font-weight:800;font-size:13.5px">' + esc(title) + '</div><div class="small muted">' + esc(meta) + "</div></div>" +
      '<span class="muted">' + icon("arrow", 16) + "</span></div>";
  }

  function viewCourses() {
    var list = A.courses.filter(function (c) {
      var okCat = state.cat === "all" || c.category === state.cat;
      var q = state.query.trim();
      var okQ = !q || (c.title + " " + c.subtitle + " " + c.level).indexOf(q) !== -1;
      return okCat && okQ;
    });
    return '<div class="stack">' +
      "<h1>الدورات</h1>" +
      '<div class="search">' + icon("search") + '<input id="courseSearch" type="search" placeholder="ابحث عن دورة أو موضوع" value="' + esc(state.query) + '"></div>' +
      '<div class="chips" id="courseChips">' + A.categories.map(function (c) {
        return '<button class="chip' + (state.cat === c.id ? " active" : "") + '" data-cat="' + c.id + '">' + esc(c.label) + "</button>";
      }).join("") + "</div>" +
      '<div class="list" id="courseList">' + (list.length ? list.map(courseCard).join("") : emptyState("ما في نتائج", "جرّب كلمة أو تصنيفًا آخر")) + "</div>" +
      "</div>";
  }

  function viewCourse(id) {
    var c = course(id);
    if (!c) return notFound();
    var ins = A.instructors[c.instructor];
    var p = progressOf(c.id);
    return '<div class="stack">' +
      '<button class="btn btn-ghost btn-sm" data-back>' + icon("back", 15) + " رجوع</button>" +
      cover(c, true) +
      '<div><h1>' + esc(c.title) + '</h1><p class="muted small">' + esc(c.subtitle) + "</p></div>" +
      '<div class="row" style="flex-wrap:wrap"><span class="pill">' + esc(c.level) + '</span><span class="pill amber">' + c.hours + ' ساعة</span><span class="pill violet">' + c.lessonsCount + " درس</span></div>" +
      '<div class="course-meta"><span>' + icon("users", 14) + " " + c.students + ' متعلّم</span><i class="dotsep"></i><span>★ ' + c.rating + "</span></div>" +
      '<div class="list-row"><span class="avatar" style="background:' + ins.color + '">' + esc(ins.name.charAt(0)) + "</span>" +
      '<div style="flex:1"><div style="font-weight:800;font-size:13.5px">' + esc(ins.name) + '</div><div class="small muted">' + esc(ins.title) + "</div></div>" +
      '<button class="btn btn-ghost btn-sm nav" data-toast="صفحة المدرّب تجريبية في هذه النسخة">الملف</button></div>' +
      "<p>" + esc(c.about) + "</p>" +
      '<div class="card"><h3 style="margin-bottom:8px">ما ستتعلمه</h3><div class="list">' + c.outcomes.map(function (o) {
        return '<div class="row small"><span style="color:var(--teal)">' + icon("check", 15) + "</span><span>" + esc(o) + "</span></div>";
      }).join("") + "</div></div>" +
      (p ? '<div><div class="between small"><span class="muted">تقدّمك</span><span>' + p + '%</span></div><div class="bar" style="margin-top:6px"><i style="width:' + p + '%"></i></div></div>' : "") +
      '<div class="section-head"><h2>المحتوى</h2><span class="small muted">' + c.modules.length + " وحدات</span></div>" +
      '<div class="list">' + c.modules.map(function (m, i) {
        return '<div class="card"><h3 style="margin-bottom:8px">' + (i + 1) + ". " + esc(m.title) + "</h3>" +
          '<div class="list">' + m.lessons.map(function (l, j) {
            return '<a class="list-row" href="#/lesson/' + c.id + "/" + l.id + '">' +
              '<span class="num">' + (j + 1) + "</span><div style=\"flex:1\"><div class=\"small\" style=\"font-weight:700\">" + esc(l.title) + "</div>" +
              '<div class="small muted">' + l.minutes + ' دقيقة</div></div>' + icon("play", 15) + "</a>";
          }).join("") + "</div></div>";
      }).join("") + "</div>" +
      '<button class="btn btn-primary btn-block" data-enroll="' + c.id + '">' + (p ? "متابعة الدورة" : "سجّل في الدورة") + "</button>" +
      "</div>";
  }

  function viewLesson(cid, lid) {
    var c = course(cid);
    if (!c) return notFound();
    var flat = allLessons(c);
    var idx = -1;
    flat.forEach(function (x, i) { if (x.lesson.id === lid) idx = i; });
    if (idx === -1) return notFound();
    var cur = flat[idx];
    var prev = flat[idx - 1], next = flat[idx + 1];
    return '<div class="stack">' +
      '<div class="between"><button class="btn btn-ghost btn-sm" data-back>' + icon("back", 15) + " الدورة</button>" +
      '<span class="small muted">' + (idx + 1) + " / " + flat.length + "</span></div>" +
      '<div class="player" id="player"><button class="play" id="playBtn" aria-label="تشغيل">' + icon("play") + "</button>" +
      '<span class="timer" id="timer">00:00 / ' + pad(cur.lesson.minutes) + ":00</span></div>" +
      "<div><h1 style=\"font-size:18px\">" + esc(cur.lesson.title) + '</h1><p class="small muted">' + esc(cur.module.title) + " · " + cur.lesson.minutes + " دقيقة</p></div>" +
      '<p class="small">في هذا الدرس نشرح الفكرة عمليًا مع مثال قابل للتطبيق، ثم تمرين قصير في نهاية الفيديو. المرفقات تحتوي ملفات البدء والحل.</p>' +
      '<div class="card"><h3 style="margin-bottom:8px">المرفقات</h3>' +
      '<div class="list-row"><span class="num">' + icon("book", 14) + '</span><div style="flex:1" class="small">ملف البدء (zip)</div>' +
      '<button class="btn btn-ghost btn-sm" data-toast="التحميل تجريبي في هذه النسخة">تحميل</button></div>' +
      '<div class="list-row" style="margin-top:8px"><span class="num">' + icon("book", 14) + '</span><div style="flex:1" class="small">ملاحظات الدرس (pdf)</div>' +
      '<button class="btn btn-ghost btn-sm" data-toast="التحميل تجريبي في هذه النسخة">تحميل</button></div></div>' +
      '<button class="btn btn-primary btn-block" data-complete="' + c.id + '|' + cur.lesson.id + '">' + icon("check", 16) + " علّم كمكتمل</button>" +
      '<div class="row" style="gap:8px">' +
      (prev ? '<a class="btn btn-ghost" style="flex:1" href="#/lesson/' + cid + "/" + prev.lesson.id + '">السابق</a>' : "") +
      (next ? '<a class="btn btn-ghost" style="flex:1" href="#/lesson/' + cid + "/" + next.lesson.id + '">التالي</a>' : "") +
      "</div>" +
      '<div class="section-head"><h2>دروس الدورة</h2></div>' +
      '<div class="list">' + flat.map(function (x, i) {
        var done = A.progress[cid] && i < A.progress[cid].completed;
        return '<a class="list-row' + (done ? " done" : "") + '" href="#/lesson/' + cid + "/" + x.lesson.id + '">' +
          '<span class="num">' + (done ? "✓" : i + 1) + '</span><div style="flex:1"><div class="small" style="font-weight:700">' + esc(x.lesson.title) + "</div>" +
          '<div class="small muted">' + x.lesson.minutes + " دقيقة</div></div></a>";
      }).join("") + "</div></div>";
  }

  function pad(n) { n = String(n); return n.length < 2 ? "0" + n : n; }

  function viewDashboard() {
    var mine = Object.keys(A.progress).map(course).filter(Boolean);
    var totalDone = 0, totalAll = 0;
    mine.forEach(function (c) { totalDone += A.progress[c.id].completed; totalAll += A.progress[c.id].total; });
    return '<div class="stack">' +
      "<h1>تعلمي</h1>" +
      '<div class="seg" id="dashSeg"><button class="' + (state.tab === "progress" ? "active" : "") + '" data-tab="progress">التقدم</button>' +
      '<button class="' + (state.tab === "certs" ? "active" : "") + '" data-tab="certs">الشهادات</button></div>' +
      (state.tab === "progress"
        ? '<div class="stats"><div class="stat"><b>' + mine.length + '</b><span>دوراتي</span></div><div class="stat"><b>' + totalDone + '</b><span>درس مكتمل</span></div><div class="stat"><b>' + (totalAll ? Math.round(totalDone / totalAll * 100) : 0) + "%</b><span>الإنجاز</span></div></div>" +
          '<div class="list">' + (mine.length ? mine.map(function (c) {
            var p = progressOf(c.id), pr = A.progress[c.id];
            return '<div class="card"><div class="between"><h3>' + esc(c.title) + '</h3><span class="pill">' + p + '%</span></div>' +
              '<div class="bar" style="margin:10px 0"><i style="width:' + p + '%"></i></div>' +
              '<div class="between small muted"><span>' + pr.completed + " من " + pr.total + " دروس</span>" +
              '<a class="link" href="#/course/' + c.id + '">تابع</a></div></div>';
          }).join("") : emptyState("ما في دورات مسجّلة")) + "</div>"
        : '<div class="list">' + certCards() + "</div>") +
      "</div>";
  }

  function certCards() {
    if (!A.certificates.length) return emptyState("ما في شهادات بعد", "أكمل دورة للحصول على شهادة");
    return A.certificates.map(function (c) {
      return '<div class="cert"><span class="seal">' + icon("award", 34) + "</span>" +
        '<div class="small muted">شهادة إكمال</div><h3 style="margin:6px 0">' + esc(c.course) + "</h3>" +
        '<div class="small">التقدير: ' + esc(c.grade) + " · " + esc(c.date) + "</div>" +
        '<a class="btn btn-amber btn-sm" style="margin-top:12px" href="#/certificates">عرض الشهادة</a></div>';
    }).join("");
  }

  function viewCertificates() {
    return '<div class="stack">' +
      '<div class="between"><h1>الشهادات</h1><a class="link" href="#/dashboard">تعلمي</a></div>' +
      '<div class="list">' + certCards() + "</div>" +
      '<div class="card"><h3 style="margin-bottom:6px">كيف أحصل على شهادة؟</h3>' +
      '<p class="small muted">تُصدر الشهادة بعد إكمال كل دروس الدورة واجتياز التمرين النهائي. الشهادات هنا تجريبية للعرض.</p></div>' +
      "</div>";
  }

  function viewNotifications() {
    return '<div class="stack">' +
      '<div class="between"><h1>الإشعارات</h1><button class="btn btn-ghost btn-sm" data-readall>تعليم الكل كمقروء</button></div>' +
      '<div class="list" id="notifList">' + A.notifications.map(function (n) {
        return '<div class="list-row" style="align-items:flex-start' + (n.unread ? ";border-color:rgba(20,184,166,.35)" : "") + '">' +
          '<span class="num">' + icon(n.icon, 15) + '</span><div style="flex:1"><div style="font-weight:800;font-size:13.5px">' + esc(n.title) + "</div>" +
          '<div class="small muted">' + esc(n.body) + '</div><div class="small muted" style="opacity:.7">' + esc(n.when) + "</div></div>" +
          (n.unread ? '<span style="width:8px;height:8px;border-radius:50%;background:var(--amber);margin-top:6px"></span>' : "") + "</div>";
      }).join("") + "</div></div>";
  }

  function viewProfile() {
    var s = A.student;
    return '<div class="stack">' +
      '<div class="card" style="text-align:center"><span class="avatar lg" style="margin:0 auto;background:linear-gradient(135deg,var(--teal),var(--violet))">' + esc(s.name.charAt(0)) + "</span>" +
      '<h2 style="margin-top:10px">' + esc(s.name) + '</h2><div class="small muted">' + esc(s.handle) + " · " + esc(s.city) + "</div>" +
      '<div class="row" style="justify-content:center;gap:14px;margin-top:12px"><span class="pill">' + s.streak + ' يوم متتابع</span><span class="pill amber">' + s.points + " نقطة</span></div></div>" +
      '<div class="list">' +
      rowLink("user", "بياناتي", "الاسم والبريد", "#/profile") +
      rowLink("award", "شهاداتي", A.certificates.length + " شهادة", "#/certificates") +
      rowLink("bell", "الإشعارات", A.notifications.filter(function (n) { return n.unread; }).length + " غير مقروء", "#/notifications") +
      "</div>" +
      '<div class="card"><h3 style="margin-bottom:10px">إعدادات الحساب</h3>' +
      '<div class="field"><label>الاسم</label><input id="pName" value="' + esc(s.name) + '"></div>' +
      '<div class="field"><label>البريد</label><input id="pEmail" type="email" value="' + esc(s.email) + '"></div>' +
      '<div class="field"><label>المدينة</label><input id="pCity" value="' + esc(s.city) + '"></div>' +
      '<button class="btn btn-primary btn-block" id="saveProfile">حفظ التغييرات</button>' +
      '<div class="divider"></div>' +
      '<button class="btn btn-ghost btn-block" id="logoutBtn">تسجيل الخروج</button></div>' +
      '<p class="small muted" style="text-align:center">Nethum Academy · نسخة واجهات تجريبية</p>' +
      "</div>";
  }

  function rowLink(ic, title, sub, href) {
    return '<a class="list-row" href="' + href + '"><span class="num">' + icon(ic, 15) + "</span>" +
      '<div style="flex:1"><div style="font-weight:800;font-size:13.5px">' + esc(title) + '</div><div class="small muted">' + esc(sub) + "</div></div>" +
      '<span class="muted">' + icon("arrow", 16) + "</span></a>";
  }

  function viewAuth(mode) {
    var isLogin = mode === "login";
    return '<div class="stack" style="padding-top:20px">' +
      '<div style="text-align:center"><div class="brand" style="justify-content:center;display:flex;gap:8px;align-items:center;font-weight:900;font-size:20px">' +
      '<span class="mark" style="width:38px;height:38px;border-radius:11px;display:grid;place-items:center;background:linear-gradient(135deg,var(--teal),var(--violet));color:#04121a">N</span> Nethum Academy</div>' +
      '<p class="small muted" style="margin-top:8px">' + (isLogin ? "سجّل دخولك لمتابعة مسارك" : "أنشئ حسابك وابدأ أول دورة") + "</p></div>" +
      '<div class="card"><form id="authForm">' +
      (isLogin ? "" : '<div class="field"><label>الاسم الكامل</label><input id="aName" placeholder="اسمك" required></div>') +
      '<div class="field"><label>البريد الإلكتروني</label><input id="aEmail" type="email" placeholder="you@example.com" required></div>' +
      '<div class="field"><label>كلمة المرور</label><input id="aPass" type="password" placeholder="••••••••" required></div>' +
      '<button class="btn btn-primary btn-block" type="submit">' + (isLogin ? "دخول" : "إنشاء الحساب") + "</button>" +
      '<div class="hr-text" style="margin:14px 0">أو</div>' +
      '<button class="btn btn-ghost btn-block" type="button" data-toast="الدخول بجوجل غير مفعّل في النسخة التجريبية">المتابعة بجوجل</button>' +
      "</form></div>" +
      '<p class="small" style="text-align:center">' + (isLogin ? "ما عندك حساب؟ " : "عندك حساب؟ ") +
      '<a class="link" href="#/' + (isLogin ? "signup" : "login") + '">' + (isLogin ? "أنشئ حسابًا" : "سجّل دخولك") + "</a></p>" +
      '<p class="small muted" style="text-align:center">نسخة تجريبية: أي بريد وكلمة مرور تعمل</p>' +
      "</div>";
  }

  function viewSearch() {
    var q = state.query.trim();
    var courses = q ? A.courses.filter(function (c) { return (c.title + " " + c.subtitle + " " + c.about).indexOf(q) !== -1; }) : [];
    var lessons = [];
    if (q) {
      A.courses.forEach(function (c) {
        allLessons(c).forEach(function (x) {
          if (x.lesson.title.indexOf(q) !== -1) lessons.push({ course: c, lesson: x.lesson });
        });
      });
    }
    return '<div class="stack">' +
      "<h1>البحث</h1>" +
      '<div class="search">' + icon("search") + '<input id="searchInput" type="search" placeholder="ابحث عن دورة أو درس" value="' + esc(state.query) + '"></div>' +
      (!q ? '<div><div class="section-head"><h3>بحث أخير</h3></div><div class="chips">' +
        A.recentSearches.map(function (r) { return '<button class="chip" data-recent="' + esc(r) + '">' + esc(r) + "</button>"; }).join("") + "</div></div>"
        : '<div class="small muted">' + (courses.length + lessons.length) + " نتيجة</div>" +
          '<div class="list">' + (courses.length ? courses.map(courseCard).join("") : "") +
          lessons.map(function (x) {
            return '<a class="list-row" href="#/lesson/' + x.course.id + "/" + x.lesson.id + '"><span class="num">' + icon("play", 14) + "</span>" +
              '<div style="flex:1"><div class="small" style="font-weight:700">' + esc(x.lesson.title) + '</div><div class="small muted">' + esc(x.course.title) + "</div></div></a>";
          }).join("") +
          ((courses.length || lessons.length) ? "" : emptyState("ما في نتائج", "جرّب كلمة أبسط أو تصفح الدورات")) + "</div>") +
      "</div>";
  }

  function notFound() {
    return '<div class="stack">' + emptyState("الصفحة غير موجودة", "ارجع للرئيسية") +
      '<a class="btn btn-primary btn-block" href="#/home">الرئيسية</a></div>';
  }

  /* ---------- shell ---------- */

  function renderTopbar() {
    topbar.innerHTML = '<a class="brand" href="#/home"><span class="mark">N</span> Nethum Academy</a>' +
      '<span class="spacer"></span>' +
      '<button class="iconbtn" id="searchBtn" aria-label="بحث">' + icon("search") + "</button>" +
      '<button class="iconbtn" id="bellBtn" aria-label="إشعارات">' + icon("bell") +
      (A.notifications.some(function (n) { return n.unread; }) ? '<span class="dot"></span>' : "") + "</button>";
    q("searchBtn").addEventListener("click", function () { location.hash = "#/search"; });
    q("bellBtn").addEventListener("click", function () { location.hash = "#/notifications"; });
  }

  function setTab(tab) {
    Array.prototype.forEach.call(tabbar.querySelectorAll("a"), function (a) {
      a.classList.toggle("active", a.getAttribute("data-tab") === tab);
    });
  }

  var route = { name: "home", params: [] };

  function parse() {
    var h = (location.hash || "#/home").replace(/^#\/?/, "");
    var parts = h.split("/").filter(Boolean);
    return { name: parts[0] || "home", params: parts.slice(1) };
  }

  function render() {
    route = parse();
    var html = "";
    var hideNav = false;
    switch (route.name) {
      case "home": html = viewHome(); break;
      case "courses": html = viewCourses(); break;
      case "course": html = viewCourse(route.params[0]); hideNav = false; break;
      case "lesson": html = viewLesson(route.params[0], route.params[1]); hideNav = true; break;
      case "dashboard": html = viewDashboard(); break;
      case "profile": html = viewProfile(); break;
      case "certificates": html = viewCertificates(); break;
      case "notifications": html = viewNotifications(); break;
      case "login": html = viewAuth("login"); hideNav = true; break;
      case "signup": html = viewAuth("signup"); hideNav = true; break;
      case "search": html = viewSearch(); break;
      default: html = notFound();
    }
    document.body.classList.toggle("hide-tabbar", hideNav);
    app.innerHTML = html;
    setTab(route.name === "course" ? "courses" : route.name);
    bind();
    window.scrollTo(0, 0);
  }

  function bind() {
    var back = app.querySelector("[data-back]");
    if (back) back.addEventListener("click", function () { history.back(); });

    Array.prototype.forEach.call(app.querySelectorAll("[data-toast]"), function (b) {
      b.addEventListener("click", function () { toast(b.getAttribute("data-toast")); });
    });

    var cs = q("courseSearch");
    if (cs) {
      cs.addEventListener("input", function () {
        state.query = cs.value;
        var list = A.courses.filter(function (c) {
          var okCat = state.cat === "all" || c.category === state.cat;
          var qq = state.query.trim();
          return okCat && (!qq || (c.title + " " + c.subtitle + " " + c.level).indexOf(qq) !== -1);
        });
        q("courseList").innerHTML = list.length ? list.map(courseCard).join("") : emptyState("ما في نتائج", "جرّب كلمة أو تصنيفًا آخر");
      });
    }

    var chips = q("courseChips");
    if (chips) {
      chips.addEventListener("click", function (e) {
        var b = e.target.closest("[data-cat]");
        if (!b) return;
        state.cat = b.getAttribute("data-cat");
        state.query = "";
        render();
      });
    }

    var si = q("searchInput");
    if (si) {
      si.addEventListener("input", function () { state.query = si.value; render(); si.focus(); });
    }
    Array.prototype.forEach.call(app.querySelectorAll("[data-recent]"), function (b) {
      b.addEventListener("click", function () { state.query = b.getAttribute("data-recent"); render(); });
    });

    var seg = q("dashSeg");
    if (seg) {
      seg.addEventListener("click", function (e) {
        var b = e.target.closest("[data-tab]");
        if (!b) return;
        state.tab = b.getAttribute("data-tab");
        render();
      });
    }

    var en = app.querySelector("[data-enroll]");
    if (en) {
      en.addEventListener("click", function () {
        var id = en.getAttribute("data-enroll");
        if (!A.progress[id]) A.progress[id] = { completed: 0, total: allLessons(course(id)).length };
        toast("تم تسجيلك في الدورة، بالتوفيق");
        location.hash = "#/dashboard";
      });
    }

    var cmp = app.querySelector("[data-complete]");
    if (cmp) {
      cmp.addEventListener("click", function () {
        var bits = cmp.getAttribute("data-complete").split("|");
        var cid = bits[0], lid = bits[1];
        var c = course(cid);
        var flat = allLessons(c);
        var idx = 0;
        flat.forEach(function (x, i) { if (x.lesson.id === lid) idx = i; });
        if (!A.progress[cid]) A.progress[cid] = { completed: 0, total: flat.length };
        A.progress[cid].completed = Math.max(A.progress[cid].completed, idx + 1);
        toast("أُضيف الدرس إلى تقدّمك");
        render();
      });
    }

    var play = q("playBtn");
    if (play) {
      var t = null, sec = 0;
      play.addEventListener("click", function () {
        var pl = q("player"), timer = q("timer");
        var playing = pl.classList.toggle("playing");
        play.innerHTML = playing ? icon("pause") : icon("play");
        if (playing) {
          t = setInterval(function () {
            sec++;
            var total = 6 * 60;
            timer.textContent = pad(Math.floor(sec / 60)) + ":" + pad(sec % 60) + " / 06:00";
            if (sec >= total) { clearInterval(t); pl.classList.remove("playing"); play.innerHTML = icon("play"); }
          }, 1000);
        } else if (t) { clearInterval(t); }
      });
    }

    var ra = app.querySelector("[data-readall]");
    if (ra) {
      ra.addEventListener("click", function () {
        A.notifications.forEach(function (n) { n.unread = false; });
        toast("تم تعليم كل الإشعارات كمقروءة");
        renderTopbar();
        render();
      });
    }

    var save = q("saveProfile");
    if (save) {
      save.addEventListener("click", function () {
        A.student.name = q("pName").value.trim() || A.student.name;
        A.student.email = q("pEmail").value.trim() || A.student.email;
        A.student.city = q("pCity").value.trim() || A.student.city;
        toast("تم حفظ بياناتك");
        render();
      });
    }
    var out = q("logoutBtn");
    if (out) out.addEventListener("click", function () { toast("تم تسجيل الخروج (تجريبي)"); location.hash = "#/login"; });

    var auth = q("authForm");
    if (auth) {
      auth.addEventListener("submit", function (e) {
        e.preventDefault();
        var em = q("aEmail").value.trim(), pw = q("aPass").value.trim();
        if (em.indexOf("@") === -1 || pw.length < 4) { toast("تحقق من البريد وكلمة المرور", "err"); return; }
        toast("مرحبًا بك في Nethum Academy");
        location.hash = "#/dashboard";
      });
    }
  }

  /* ---------- device gate ---------- */
  function isPhone() {
    var ua = navigator.userAgent || "";
    var uaPhone = /Android|iPhone|iPod|iPad|Mobile|Windows Phone|Opera Mini|IEMobile/i.test(ua);
    var coarse = window.matchMedia("(pointer: coarse)").matches || window.matchMedia("(any-pointer: coarse)").matches;
    var noHover = window.matchMedia("(hover: none)").matches;
    var touch = ("ontouchstart" in window) || (navigator.maxTouchPoints || 0) > 0;
    if (uaPhone && (coarse || touch)) return true;
    if (coarse && noHover && touch) return true;
    return false;
  }

  function applyGate() {
    var phone = isPhone();
    document.getElementById("desktopGate").hidden = phone;
    document.getElementById("shell").style.display = phone ? "" : "none";
    var link = document.getElementById("gateLink");
    if (link && !phone) link.style.display = "none";
  }

  document.addEventListener("DOMContentLoaded", function () {
    applyGate();
    var t;
    window.addEventListener("resize", function () { clearTimeout(t); t = setTimeout(applyGate, 150); });
    window.matchMedia("(pointer: coarse)").addEventListener && window.matchMedia("(pointer: coarse)").addEventListener("change", applyGate);

    if (!isPhone()) return;
    renderTopbar();
    render();
    window.addEventListener("hashchange", function () { render(); renderTopbar(); });
  });

  window.ACADEMY_UI = { toast: toast, render: render };
})();
