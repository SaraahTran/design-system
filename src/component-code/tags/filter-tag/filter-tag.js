/* Weather: one specimen, Dashboard box look, Melbourne
           header/tabs/curve/day squares, specimen week data.
           One consistent scale across the week so clicking a
           day square visibly moves the graph to that day. */
        (function () {
          var box = document.getElementById("my-weather-box");
          if (!box) return;
          var DAYS = [
            { date: "1 Jan", dow: "Fri", emoji: "☀️", condition: "Sunny", now: 27, high: 29, low: 16, rain: 0, humidity: 41, wind: 14, uv: "8 (Very high)", sun: "5:52 am – 8:47 pm", temps: [17,16,16,17,19,21,23,25,27,28,29,29,28,27,26,24,22,21,20,19,18,18,17,17] },
            { date: "2 Jan", dow: "Sat", emoji: "🌤️", condition: "Partly cloudy", now: 24, high: 26, low: 15, rain: 10, humidity: 48, wind: 18, uv: "7 (High)", sun: "5:53 am – 8:47 pm", temps: [16,15,15,16,18,20,22,24,25,26,26,25,24,23,22,20,19,18,17,17,16,16,15,15] },
            { date: "3 Jan", dow: "Sun", emoji: "🌦️", condition: "Light showers", now: 21, high: 23, low: 14, rain: 60, humidity: 72, wind: 22, uv: "5 (Moderate)", sun: "5:53 am – 8:47 pm", temps: [15,14,14,15,16,18,19,21,22,23,23,22,21,20,19,18,17,16,16,15,15,14,14,14] },
            { date: "4 Jan", dow: "Mon", emoji: "☁️", condition: "Overcast", now: 20, high: 22, low: 13, rain: 30, humidity: 64, wind: 16, uv: "4 (Moderate)", sun: "5:54 am – 8:47 pm", temps: [14,13,13,14,15,17,18,20,21,22,22,21,20,19,18,17,16,15,15,14,14,13,13,13] },
            { date: "5 Jan", dow: "Tue", emoji: "☀️", condition: "Clear sky", now: 28, high: 31, low: 17, rain: 0, humidity: 36, wind: 12, uv: "9 (Very high)", sun: "5:54 am – 8:46 pm", temps: [18,17,17,18,20,23,25,27,29,30,31,31,30,29,27,25,23,22,21,20,19,19,18,18] },
            { date: "6 Jan", dow: "Wed", emoji: "🌤️", condition: "Mostly clear", now: 26, high: 28, low: 16, rain: 5, humidity: 44, wind: 15, uv: "8 (Very high)", sun: "5:55 am – 8:46 pm", temps: [17,16,16,17,19,21,23,25,26,27,28,28,27,26,24,23,21,20,19,18,18,17,17,16] },
            { date: "7 Jan", dow: "Thu", emoji: "🌧️", condition: "Rain", now: 19, high: 21, low: 13, rain: 80, humidity: 81, wind: 26, uv: "3 (Moderate)", sun: "5:55 am – 8:46 pm", temps: [14,13,13,14,15,16,17,19,20,21,21,20,19,18,17,16,15,15,14,14,13,13,13,13] },
            { date: "8 Jan", dow: "Fri", emoji: "☀️", condition: "Sunny", now: 25, high: 27, low: 15, rain: 0, humidity: 40, wind: 13, uv: "8 (Very high)", sun: "5:56 am – 8:46 pm", temps: [16,15,15,16,18,20,22,24,25,26,27,27,26,25,23,22,20,19,18,17,17,16,16,15] }
          ];
          var METRICS = {
            temperature: { colour: "#F0C040", fill: "#FFD37D", unit: "°" },
            precipitation: { colour: "#7E93E0", fill: "#9ED0FF", unit: "%" },
            wind: { colour: "#8F83D8", fill: "#BCB9E0", unit: "" }
          };
          var dayIndex = 0, metric = "temperature";
          function tempColour(t) {
            var stops = [[0,"#BCB9E0"],[8,"#7E93E0"],[15,"#A9B73C"],[20,"#F0C040"],[26,"#F47F43"],[31,"#D96A94"],[36,"#E06565"],[42,"#B08D67"]];
            var best = stops[0];
            stops.forEach(function (st) { if (Math.abs(st[0] - t) < Math.abs(best[0] - t)) best = st; });
            return best[1];
          }
          function values(day) {
            if (metric === "temperature") return day.temps;
            return day.temps.map(function (t, h) {
              if (metric === "precipitation") return Math.max(0, Math.min(100, day.rain + Math.round(Math.sin(h / 3.4) * 18)));
              return Math.max(2, day.wind + Math.round(Math.sin(h / 2.8) * 6));
            });
          }
          function draw() {
            var day = DAYS[dayIndex];
            document.getElementById("my-weather-emoji").textContent = day.emoji;
            document.getElementById("my-weather-temp").innerHTML =
              (metric === "wind" ? day.wind + ' <span class="my-weather-unit">KMPH</span>' : String(day.now));
            document.getElementById("my-weather-condition").textContent = day.condition;
            document.getElementById("my-weather-rain").textContent = day.rain + "% chance of rain";
            document.getElementById("my-weather-when").textContent = day.dow + " " + day.date;
            box.querySelectorAll("[data-my-metric]").forEach(function (b) {
              var on = b.getAttribute("data-my-metric") === metric;
              b.classList.toggle("is-selected", on);
              b.setAttribute("aria-selected", on ? "true" : "false");
            });
            var vals = values(day);
            /* One consistent scale for every day (Melbourne rule):
               temperature 11 to 33 (week low 13 minus 2, week high
               31 plus 2), precipitation 0 to 100, wind 0 to 40.
               Per-day rescaling flattened every curve to the same
               shape; this scale keeps hot days high, cold days low. */
            var min = 11, max = 33;
            if (metric === "precipitation") { min = 0; max = 100; }
            if (metric === "wind") { min = 0; max = 40; }
            var W = 320, H = 168, padX = 18, top = 24, base = H - 30;
            var pts = vals.map(function (v, i) {
              return { x: padX + i * (W - padX * 2) / 23, y: base - (v - min) / (max - min) * (base - top), v: v };
            });
            var line = "M " + pts[0].x.toFixed(1) + " " + pts[0].y.toFixed(1);
            for (var i = 0; i < pts.length - 1; i++) {
              var p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(pts.length - 1, i + 2)];
              line += " C " + (p1.x + (p2.x - p0.x) / 6).toFixed(1) + " " + (p1.y + (p2.y - p0.y) / 6).toFixed(1) +
                ", " + (p2.x - (p3.x - p1.x) / 6).toFixed(1) + " " + (p2.y - (p3.y - p1.y) / 6).toFixed(1) +
                ", " + p2.x.toFixed(1) + " " + p2.y.toFixed(1);
            }
            var cfg = METRICS[metric];
            var labels = pts.filter(function (_, i) { return i % 3 === 0; }).map(function (p) {
              var labelFill = metric === "temperature" ? tempColour(p.v) : cfg.colour;
              var labelY = Math.min(base - 6, Math.max(12, p.y - 8));
              return '<text data-weather-value="' + Math.round(p.v) + cfg.unit + '" x="' + p.x.toFixed(1) + '" y="' + labelY.toFixed(1) +
                '" text-anchor="middle" font-size="12" font-weight="600" fill="' + labelFill + '">' +
                Math.round(p.v) + cfg.unit + "</text>";
            }).join("");
            var hours = ["12 AM","3 AM","6 AM","9 AM","12 PM","3 PM","6 PM","9 PM"].map(function (h, i) {
              return '<text x="' + (padX + i * 3 * (W - padX * 2) / 23).toFixed(1) + '" y="' + (H - 8) +
                '" text-anchor="middle" font-size="11" font-weight="400" fill="currentColor" opacity="0.75">' + h + "</text>";
            }).join("");
            var chart = document.getElementById("my-weather-chart");
            chart.setAttribute("aria-label", "Hourly " + metric + " curve for " + day.dow + " " + day.date);
            chart.setAttribute("data-weather-day", day.dow + " " + day.date);
            chart.setAttribute("data-weather-scale", min + " to " + max);
            chart.innerHTML = '<path d="' + line + " L " + pts[23].x.toFixed(1) + " " + base + " L " + pts[0].x.toFixed(1) + " " + base +
              ' Z" fill="' + cfg.fill + '" opacity="' + (metric === "temperature" ? "0.65" : "0.5") + '"/><path data-weather-line d="' + line + '" fill="none" stroke="' + cfg.colour +
              '" stroke-width="4.5" stroke-linecap="round"/>' + labels + hours;
            var daysEl = document.getElementById("my-weather-days");
            daysEl.innerHTML = "";
            DAYS.forEach(function (d, i) {
              var b = document.createElement("button");
              b.type = "button"; b.className = "my-weather-day" + (i === dayIndex ? " is-selected" : "");
              b.setAttribute("aria-pressed", i === dayIndex ? "true" : "false");
              b.setAttribute("aria-label", d.dow + " " + d.date + ", show its weather");
              b.setAttribute("data-day-index", String(i));
              b.innerHTML = '<span class="d-date">' + d.date + '</span><span class="d-dow">' + d.dow +
                '</span><span class="d-emoji" aria-hidden="true">' + d.emoji + '</span>' +
                '<span class="d-temps"><span style="color:' + tempColour(d.high) + '">' + d.high + "°</span> " +
                '<span style="color:' + tempColour(d.low) + '">' + d.low + "°</span></span>";
              b.addEventListener("click", function () {
                dayIndex = i; draw();
                var selected = daysEl.querySelector(".my-weather-day.is-selected");
                if (selected && selected.scrollIntoView) selected.scrollIntoView({ block: "nearest", inline: "nearest" });
              });
              daysEl.appendChild(b);
            });
            document.getElementById("my-weather-detail").innerHTML =
              "<h5>" + day.emoji + " " + day.date + " " + day.dow +
              ' <span style="font-weight:400">· <span style="color:' + tempColour(day.high) + '">' + day.high +
              "°</span> / " + '<span style="color:' + tempColour(day.low) + '">' + day.low + "°</span></span></h5>" +
              '<dl class="dropdown-panel">' +
              '<div class="dropdown-row dropdown-row--short"><dt class="dropdown-label">Precipitation</dt><dd class="dropdown-value">Up to ' + day.rain + '% chance of rain</dd></div>' +
              '<div class="dropdown-row dropdown-row--short"><dt class="dropdown-label">Humidity</dt><dd class="dropdown-value">' + day.humidity + '%</dd></div>' +
              '<div class="dropdown-row dropdown-row--short"><dt class="dropdown-label">Wind</dt><dd class="dropdown-value">Up to ' + day.wind + ' km/h</dd></div>' +
              '<div class="dropdown-row dropdown-row--short"><dt class="dropdown-label">UV</dt><dd class="dropdown-value">' + day.uv + "</dd></div>" +
              '<div class="dropdown-row dropdown-row--short"><dt class="dropdown-label">Sun</dt><dd class="dropdown-value">' + day.sun + "</dd></div></dl>";
          }
          box.querySelectorAll("[data-my-metric]").forEach(function (b) {
            b.addEventListener("click", function () { metric = b.getAttribute("data-my-metric"); draw(); });
          });
          draw();
        })();
