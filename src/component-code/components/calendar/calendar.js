/* Code JS for: .cal-demo */
        /* Calendar: Dashboard calendar, month/year picker sheet */
        (function () {
          var demo = document.getElementById("cal-demo");
          if (!demo) return;
          var MONTHS = ["January","February","March","April","May","June","July","August","September","October","November","December"];
          var SHORT = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
          var DOW = ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];
          var CATS = [
            { name: "Holidays", colour: "#FFD37D" },
            { name: "Family", colour: "#D5DA6D" },
            { name: "Personal", colour: "#9ED0FF" },
            { name: "Admin", colour: "#FD9E65" }
          ];
          var EVENTS = [
            { date: "2027-01-01", title: "New Year's Day", loc: "Holidays", cat: "Holidays" },
            { date: "2027-01-09", title: "Family lunch", loc: "Family", cat: "Family" },
            { date: "2027-01-17", title: "Birthday", loc: "Personal", cat: "Personal" },
            { date: "2027-01-26", title: "Item renews — $7.99", loc: "Admin", cat: "Admin" },
            { date: "2027-01-26", title: "Australia Day", loc: "Holidays", cat: "Holidays" }
          ];
          var cursor = { year: 2027, month: 0 };
          var selected = "2027-01-01";
          var hidden = {};
          var grid = document.getElementById("cal-grid");
          var tagsEl = document.getElementById("cal-tags");
          var monthBtn = document.getElementById("cal-month-btn");
          var detail = document.getElementById("cal-day-detail");
          var detailInner = document.getElementById("cal-day-inner");
          function key(y, m, d) { return y + "-" + String(m + 1).padStart(2, "0") + "-" + String(d).padStart(2, "0"); }
          function parse(k) { var p = k.split("-").map(Number); return { y: p[0], m: p[1] - 1, d: p[2] }; }
          function colourOf(cat) { var c = CATS.filter(function (x) { return x.name === cat; })[0]; return c ? c.colour : "#BCB9E0"; }
          function visibleEvents() { return EVENTS.filter(function (e) { return !hidden[e.cat]; }); }
          function rowHtml(ev, dayKey) {
            var p = parse(dayKey);
            var dow = DOW[new Date(Date.UTC(p.y, p.m, p.d)).getUTCDay()];
            return '<li class="dash-event-row"><span class="dash-date-square" aria-hidden="true">' +
              '<span class="dash-date-dow">' + dow + '</span><span class="dash-date-num">' + p.d + "</span></span>" +
              '<span class="dash-event-bar" style="background:' + colourOf(ev.cat) + '" aria-hidden="true"></span>' +
              '<span class="dash-event-text"><span class="dash-event-title">' + ev.title + "</span>" +
              '<span class="dash-event-loc">' + ev.loc + "</span></span></li>";
          }
          function renderTags() {
            tagsEl.innerHTML = "";
            CATS.forEach(function (cat) {
              var b = document.createElement("button");
              b.type = "button"; b.className = "cal-tag";
              b.textContent = cat.name;
              b.setAttribute("aria-pressed", hidden[cat.name] ? "false" : "true");
              b.setAttribute("aria-label", cat.name + " calendar");
              b.style.borderColor = cat.colour;
              if (!hidden[cat.name]) b.style.background = cat.colour;
              b.addEventListener("click", function () {
                hidden[cat.name] = !hidden[cat.name]; render();
              });
              tagsEl.appendChild(b);
            });
          }
          function renderDetail() {
            if (!selected) { detail.classList.remove("is-open"); return; }
            var evs = visibleEvents().filter(function (e) { return e.date === selected; });
            var p = parse(selected);
            var dow = DOW[new Date(Date.UTC(p.y, p.m, p.d)).getUTCDay()];
            if (evs.length) {
              detailInner.innerHTML = '<ul class="dash-event-list">' +
                evs.map(function (e) { return rowHtml(e, selected); }).join("") + "</ul>";
            } else {
              detailInner.innerHTML = '<div class="cal-nothing"><span class="dash-date-square" aria-hidden="true">' +
                '<span class="dash-date-dow">' + dow + '</span><span class="dash-date-num">' + p.d + "</span></span>" +
                '<span aria-hidden="true" style="width:6px;flex:none"></span><p>Nothing on this day.</p></div>';
            }
            detail.classList.add("is-open");
          }
          function render() {
            monthBtn.textContent = SHORT[cursor.month] + " " + cursor.year;
            monthBtn.setAttribute("aria-label", "Change month and year, currently " + MONTHS[cursor.month] + " " + cursor.year);
            renderTags();
            var first = new Date(Date.UTC(cursor.year, cursor.month, 1));
            var offset = (first.getUTCDay() + 6) % 7;
            var start = new Date(Date.UTC(cursor.year, cursor.month, 1 - offset));
            grid.innerHTML = "";
            for (var i = 0; i < 42; i++) {
              (function () {
                var d = new Date(start.getTime() + i * 86400000);
                var k = key(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate());
                var inMonth = d.getUTCMonth() === cursor.month;
                var evs = visibleEvents().filter(function (e) { return e.date === k; });
                var b = document.createElement("button");
                b.type = "button"; b.className = "cal-day" + (inMonth ? "" : " is-out") +
                  (k === selected ? " is-selected" : "") + (k === "2027-01-01" ? " is-today" : "");
                b.setAttribute("aria-label", DOW[d.getUTCDay()] + " " + d.getUTCDate() + " " + MONTHS[d.getUTCMonth()] +
                  (evs.length ? ", " + evs.length + " events" : ""));
                b.setAttribute("aria-expanded", k === selected ? "true" : "false");
                b.innerHTML = "<span>" + d.getUTCDate() + "</span>" + (evs.length ?
                  '<span class="cal-dots" aria-hidden="true">' + evs.slice(0, 5).map(function (e) {
                    return '<span class="cal-dot" style="background:' + colourOf(e.cat) + '"></span>';
                  }).join("") + "</span>" : "");
                b.addEventListener("click", function () {
                  selected = selected === k ? null : k; render();
                });
                grid.appendChild(b);
              })();
            }
            renderDetail();
          }
          function stepMonth(n) {
            var idx = cursor.year * 12 + cursor.month + n;
            cursor = { year: Math.floor(idx / 12), month: ((idx % 12) + 12) % 12 };
            selected = null; render();
          }
          document.getElementById("cal-prev").addEventListener("click", function () { stepMonth(-1); });
          document.getElementById("cal-next").addEventListener("click", function () { stepMonth(1); });
          /* Search reveal */
          var searchToggle = document.getElementById("cal-search-toggle");
          var searchBox = document.getElementById("cal-search");
          var searchInput = document.getElementById("cal-search-input");
          var searchResults = document.getElementById("cal-search-results");
          var searchEmpty = document.getElementById("cal-search-empty");
          searchToggle.addEventListener("click", function () {
            var open = searchBox.hidden;
            searchBox.hidden = !open;
            searchToggle.setAttribute("aria-expanded", open ? "true" : "false");
            searchToggle.setAttribute("aria-label", open ? "Close search" : "Search events");
            if (open) searchInput.focus();
            else { searchInput.value = ""; searchResults.innerHTML = ""; searchEmpty.hidden = true; }
          });
          searchInput.addEventListener("input", function () {
            var q = searchInput.value.trim().toLowerCase();
            if (!q) { searchResults.innerHTML = ""; searchEmpty.hidden = true; return; }
            var matches = visibleEvents().filter(function (e) { return e.title.toLowerCase().indexOf(q) !== -1; });
            searchResults.innerHTML = matches.map(function (e) { return rowHtml(e, e.date); }).join("");
            searchEmpty.hidden = matches.length > 0;
          });
          /* Date picker */
          var picker = document.getElementById("cal-picker");
          var pickMonth = cursor.month, pickYear = cursor.year;
          function renderPicker() {
            var monthsEl = document.getElementById("cal-picker-months");
            var yearsEl = document.getElementById("cal-picker-years");
            monthsEl.innerHTML = ""; yearsEl.innerHTML = "";
            SHORT.forEach(function (name, i) {
              var b = document.createElement("button");
              b.type = "button"; b.textContent = name;
              b.setAttribute("aria-pressed", i === pickMonth ? "true" : "false");
              b.addEventListener("click", function () { pickMonth = i; renderPicker(); });
              monthsEl.appendChild(b);
            });
            [2026, 2027, 2028].forEach(function (y) {
              var b = document.createElement("button");
              b.type = "button"; b.textContent = y;
              b.setAttribute("aria-pressed", y === pickYear ? "true" : "false");
              b.addEventListener("click", function () { pickYear = y; renderPicker(); });
              yearsEl.appendChild(b);
            });
          }
          monthBtn.addEventListener("click", function () {
            pickMonth = cursor.month; pickYear = cursor.year;
            renderPicker(); picker.hidden = false;
          });
          document.getElementById("cal-picker-cancel").addEventListener("click", function () { picker.hidden = true; });
          document.getElementById("cal-picker-ok").addEventListener("click", function () {
            cursor = { year: pickYear, month: pickMonth }; selected = null;
            picker.hidden = true; render();
          });
          picker.addEventListener("click", function (e) { if (e.target === picker) picker.hidden = true; });
          document.addEventListener("keydown", function (e) {
            if (e.key === "Escape" && !picker.hidden) picker.hidden = true;
          });
          render();
        })();
