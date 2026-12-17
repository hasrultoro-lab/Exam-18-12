/* Jago Inggris Grammar Exam — shared website code.
   Upload this as app.js. */
(() => {
  const style = document.createElement("style");
  style.textContent = ":root {\n  color-scheme:light;--blue:#06479c;--blue2:#07336e;--orange:#f44c08;--orange2:#d84005;--text:#152c45;--muted:#587086;\n  --line:#dce6ee;--pale:#edf4fc;--bg:#f6f9fc;--white:#fff;--good:#187747;--warn:#a85b06;\n  font-family:Inter,\"Segoe UI\",system-ui,Arial,sans-serif;font-size:16px;line-height:1.5;\n}\n*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--text);min-height:100vh}button,input,textarea,select{font:inherit}\nbutton{cursor:pointer}button:disabled,input:disabled,textarea:disabled{cursor:not-allowed;opacity:.65}a{color:var(--blue);text-decoration:none}a:hover{text-decoration:underline}button:focus-visible,a:focus-visible,input:focus-visible,textarea:focus-visible,select:focus-visible{outline:3px solid #fd9555;outline-offset:3px}\n[hidden]{display:none!important}.topbar{height:76px;position:sticky;top:0;z-index:20;background:white;border-bottom:1px solid var(--line);display:flex;align-items:center;justify-content:space-between;padding:0 max(22px,calc((100vw - 1230px)/2));gap:20px}\n.brand{display:flex;align-items:center;gap:14px;min-width:0}.brand img{width:198px;max-width:43vw;height:auto;display:block;object-fit:contain}.brand .vertical{border-left:1px solid var(--line);padding-left:14px;line-height:1.2;font-size:13px;color:var(--muted);font-weight:650}\n.top-actions{display:flex;align-items:center;gap:12px;flex-shrink:0}.mode-banner{padding:8px 20px;text-align:center;background:#fff3e8;color:#914307;border-bottom:1px solid #f7dabe;font-size:12px;font-weight:700;letter-spacing:.02em}\n.wrap{max-width:1200px;margin:auto;padding:30px 24px 60px}.narrow{max-width:800px;margin:auto}.hero{background:linear-gradient(120deg,#07346c,#0752a9 75%);border-radius:24px;color:white;position:relative;overflow:hidden;padding:38px 40px;margin-bottom:24px;display:grid;grid-template-columns:1fr 180px;gap:24px;align-items:center}\n.hero::after{content:\"\";position:absolute;width:340px;height:340px;right:-150px;top:-160px;border:42px solid #ffffff0d;border-radius:50%;pointer-events:none}.hero h1{font-size:clamp(28px,4vw,42px);line-height:1.12;margin:0 0 12px;font-weight:780;letter-spacing:-.035em}.hero p{color:#d8e9ff;max-width:570px;margin:0;font-size:15px}.hero-tag{border-left:3px solid #ff8048;padding-left:15px;position:relative;z-index:1}.hero-tag strong{display:block;font-size:28px;line-height:1.15}.hero-tag small{color:#dcecff}.hero-tag + .hero-tag{margin-top:18px}.eyebrow{font-size:12px;font-weight:800;letter-spacing:.12em;text-transform:uppercase;color:#ffb78d;margin-bottom:12px}\n.card{background:white;border:1px solid var(--line);border-radius:18px;padding:24px;box-shadow:0 6px 20px #173c6410}.card h2,.card h3{margin-top:0}.cards{display:grid;grid-template-columns:1fr 1fr;gap:18px}.class-option{position:relative;border:2px solid var(--line);border-radius:17px;padding:23px;background:white;text-align:left;transition:.15s;color:var(--text);display:flex;justify-content:space-between;gap:14px;align-items:center;width:100%}.class-option:hover{border-color:#5189d0;transform:translateY(-2px)}.class-option[aria-pressed=true]{border-color:var(--blue);background:#f0f6ff;box-shadow:0 0 0 3px #dfeeff}.class-option strong{display:block;font-size:23px}.class-option small{color:var(--muted);display:block;font-size:13px}.class-monogram{height:52px;width:52px;flex:none;background:var(--pale);color:var(--blue);font-weight:850;border-radius:14px;display:grid;place-items:center;font-size:24px}.class-option[data-class=Houston] .class-monogram{color:var(--orange2);background:#fff1e8}.form-row{display:flex;gap:12px;align-items:end;flex-wrap:wrap;margin-top:20px}.field{flex:1;min-width:200px}.field label,.form-label{display:block;font-size:13px;font-weight:700;margin-bottom:7px;color:var(--text)}\ninput[type=text],input[type=email],input[type=password],input[type=number],textarea,select{width:100%;padding:12px 13px;border:1px solid #bdd0e0;border-radius:9px;background:white;color:var(--text)}textarea{resize:vertical;min-height:85px;line-height:1.6}input::placeholder,textarea::placeholder{color:#8596a7}.btn{border:1px solid transparent;border-radius:10px;padding:11px 18px;font-weight:750;display:inline-flex;justify-content:center;align-items:center;gap:8px;text-decoration:none;line-height:1.35;min-height:44px}.btn:hover{text-decoration:none}.primary{background:var(--blue);color:white}.primary:hover{background:var(--blue2)}.accent{background:var(--orange);color:white}.accent:hover{background:var(--orange2)}.secondary{background:white;border-color:#b8ccdf;color:var(--blue)}.secondary:hover{background:var(--pale)}.subtle{background:#edf4fc;color:var(--blue)}.small{padding:8px 12px;font-size:13px;min-height:36px}.muted{font-size:13px;color:var(--muted)}.message{padding:12px 15px;border-radius:9px;background:#fff3e8;color:#894408;border:1px solid #f9dabc;font-size:14px;margin-top:14px;white-space:pre-wrap}.success{background:#eaf7ef;color:#14623a;border-color:#bce2ca}.error{background:#fff0ef;color:#922321;border-color:#f2c3c0}.section-title{font-size:20px;margin:0 0 14px}.exam-layout{display:grid;grid-template-columns:262px minmax(0,1fr);gap:22px;align-items:start}.side{position:sticky;top:98px;padding:20px}.side h2{font-size:16px;margin:0 0 7px}.progress-track{height:8px;background:#e0e9f3;border-radius:999px;overflow:hidden;margin:10px 0 17px}.progress-fill{height:100%;background:linear-gradient(90deg,var(--blue),#2877cb);border-radius:999px;transition:width .2s}\n.section-list{display:grid;gap:6px}.section-tab{display:grid;grid-template-columns:34px 1fr auto;gap:10px;align-items:center;padding:10px 9px;border:0;border-radius:10px;text-align:left;background:transparent;color:var(--text);width:100%;font-weight:600;font-size:13px}.section-tab.active{background:#eaf2ff;color:var(--blue);font-weight:800}.section-tab:hover{background:#f2f6fc}.letter{width:32px;height:32px;border-radius:8px;display:grid;place-items:center;background:#edf2f8;color:var(--blue);font-weight:850;flex:none}.section-tab.active .letter{background:var(--blue);color:white}.counter{font-size:12px;font-variant-numeric:tabular-nums;color:var(--muted);white-space:nowrap}.side .btn{width:100%;margin-top:12px}.timer{background:#f4f8ff;border:1px solid #d7e5fb;color:var(--blue);font-size:19px;border-radius:12px;padding:5px 13px;font-weight:800;line-height:1.1;font-variant-numeric:tabular-nums;white-space:nowrap}.timer span{display:block;font-size:10px;font-weight:750;text-transform:uppercase;letter-spacing:.06em;margin-bottom:3px;text-align:center}.timer.urgent{background:#fff1ee;border-color:#ffd1c6;color:#d13b21}.test-header{display:flex;justify-content:space-between;align-items:start;gap:14px;margin-bottom:15px}.test-header h1{margin:2px 0 7px;font-size:27px;line-height:1.2;letter-spacing:-.025em}.test-header .eyebrow{color:var(--blue);margin:0}.pill{background:var(--pale);color:var(--blue);padding:5px 10px;border-radius:999px;font-size:12px;font-weight:750;white-space:nowrap;display:inline-block}.pill.orange{background:#fff0e5;color:#ac4304}.pill.green{background:#e8f7ed;color:#176a3c}.section-instruction{background:#f0f5fc;border:1px solid #dce7f4;border-radius:12px;padding:15px 17px;color:#304d69;font-size:14px;margin:0 0 16px}\n.question{background:white;border:1px solid var(--line);border-radius:14px;margin-bottom:14px;padding:20px;scroll-margin-top:100px}.q-heading{display:flex;gap:13px;align-items:flex-start;margin-bottom:12px}.qnum{width:30px;height:30px;display:grid;place-items:center;background:#e8f0fa;border-radius:8px;color:var(--blue);font-size:13px;font-weight:800;flex:none}.q-text{font-size:17px;font-weight:650;margin:1px 0;line-height:1.55;white-space:pre-wrap}.target{margin-top:5px;font-size:13px;font-weight:650;color:var(--blue);display:inline-block;background:#eef4fc;border-radius:7px;padding:5px 9px}.choices{display:grid;grid-template-columns:1fr 1fr;gap:10px}.choice{display:flex;align-items:center;gap:11px;border:1px solid #cfdce8;border-radius:10px;padding:11px 12px;background:#fff;color:var(--text);text-align:left;font-weight:500;min-height:48px}.choice:hover{background:#f2f6fb}.choice.selected{background:#edf4ff;border-color:#2369be;box-shadow:inset 0 0 0 1px #2369be}.choice-letter{color:var(--blue);font-size:12px;border:1px solid #c1d4ed;border-radius:100px;width:25px;height:25px;display:grid;place-items:center;font-weight:800;flex:none}.choice.selected .choice-letter{background:var(--blue);color:white}.two-fields{display:grid;grid-template-columns:2fr 1fr;gap:12px}.story{background:#f5f8fc;border-left:4px solid var(--blue);padding:17px 19px;border-radius:7px;margin:0 0 16px}.story h3{font-size:18px;margin:0 0 6px}.story p{font-size:15px;line-height:1.7;margin:0 0 11px}.story p:last-child{margin-bottom:0}.bottom-nav{display:flex;justify-content:space-between;gap:12px;margin:19px 0}.save-indicator{font-size:12px;color:var(--muted);white-space:nowrap}.receipt{max-width:660px;margin:35px auto;text-align:center}.receipt .bigmark{background:#e8f7ed;color:#17824b;width:70px;height:70px;display:grid;place-items:center;margin:0 auto 16px;font-size:37px;border-radius:50%}.receipt h1{font-size:28px;margin:0 0 8px}.receipt .linkbox{text-align:left;margin-top:24px}.linkbox input{font-size:12px}.linkbox .form-row{margin-top:5px;align-items:center}\n.tutor-layout{display:grid;grid-template-columns:345px minmax(0,1fr);gap:20px;align-items:start}.tutor-top{display:flex;align-items:start;justify-content:space-between;gap:14px;margin-bottom:17px}.tutor-top h1{font-size:28px;margin:0 0 3px}.filters{display:grid;gap:9px}.filter-row{display:grid;grid-template-columns:1fr 1fr;gap:8px}.student-list{display:grid;gap:8px;margin-top:16px;max-height:68vh;overflow:auto}.student-row{border:1px solid var(--line);background:white;text-align:left;border-radius:11px;padding:13px;display:block;width:100%;color:var(--text)}.student-row.selected{border:2px solid var(--blue);background:#f2f7ff;padding:12px}.student-row strong{display:block;font-size:15px;overflow-wrap:anywhere}.student-row .meta{display:flex;justify-content:space-between;align-items:center;gap:4px;margin-top:7px;flex-wrap:wrap}.student-row small{font-size:11px;color:var(--muted)}.student-row .pill{font-size:10px;padding:4px 7px}.detail-title{display:flex;align-items:start;justify-content:space-between;gap:10px;border-bottom:1px solid var(--line);padding-bottom:15px;margin-bottom:18px}.detail-title h2{margin:0;font-size:24px;overflow-wrap:anywhere}.grading-section{border:1px solid var(--line);border-radius:12px;margin-bottom:13px;overflow:hidden}.grading-head{display:flex;align-items:center;justify-content:space-between;padding:14px;gap:12px;background:#f6f9fd}.grading-head h3{margin:0;font-size:15px;display:flex;align-items:center;gap:8px}.grade-input{display:flex;align-items:center;gap:6px;font-weight:750}.grade-input input{width:72px;padding:7px;text-align:center}.grade-input span{font-size:13px;color:var(--muted);white-space:nowrap}.grading-body{padding:14px}.grading-body textarea{min-height:74px}.answer-details{margin-bottom:12px;border-bottom:1px solid var(--line);padding-bottom:9px}.answer-details summary{cursor:pointer;font-weight:700;font-size:14px;color:var(--blue)}.answer-item{border-top:1px solid var(--line);padding:10px 2px;font-size:13px;margin-top:7px}.answer-item .prompt{white-space:pre-wrap;font-weight:650}.answer-item .student-answer{background:#f1f5fb;border-radius:7px;padding:8px 11px;white-space:pre-wrap;margin:6px 0;overflow-wrap:anywhere}.answer-item .right{color:var(--good);font-weight:700}.answer-item .wrong{color:#a03322;font-weight:700}.score-total{display:flex;justify-content:space-between;align-items:center;gap:15px;background:#eaf2ff;border-radius:12px;padding:14px 17px;margin:15px 0}.score-total strong{font-size:28px;color:var(--blue);font-variant-numeric:tabular-nums}.login{max-width:480px;margin:50px auto}.login h1{font-size:26px;margin:0 0 10px}.login .field{margin:16px 0}.login .btn{width:100%}.empty-state{border:1px dashed #bdcfe1;color:var(--muted);border-radius:13px;padding:28px;text-align:center;font-size:14px}.score-hero{background:linear-gradient(130deg,#07336e,#064ea7);color:white;padding:28px;border-radius:20px;margin-bottom:17px;display:flex;justify-content:space-between;align-items:center;gap:18px}.score-hero h1{font-size:27px;margin:4px 0;overflow-wrap:anywhere}.score-hero small{color:#d1e5ff}.big-score{font-size:43px;line-height:1.1;font-weight:820;white-space:nowrap}.big-score small{font-size:15px}.result-section{display:grid;grid-template-columns:1fr auto;gap:8px;align-items:center;border-bottom:1px solid var(--line);padding:15px 0}.result-section:last-child{border:none}.result-section h3{font-size:16px;margin:0}.result-section p{grid-column:1/-1;margin:0;color:#3f556e;white-space:pre-wrap;overflow-wrap:anywhere;font-size:14px}.result-section strong{font-size:19px;color:var(--blue)}.result-comment{white-space:pre-wrap;overflow-wrap:anywhere}\nfooter.site-footer{border-top:1px solid var(--line);color:var(--muted);text-align:center;padding:20px;font-size:12px}\n@media(max-width:900px){.exam-layout{grid-template-columns:1fr}.side{position:static}.section-list{grid-template-columns:repeat(5,1fr);gap:4px}.section-tab{grid-template-columns:auto;justify-items:center;text-align:center;padding:8px 4px;gap:4px}.section-tab>span:nth-child(2){font-size:10px;line-height:1.25}.side .btn{margin-top:9px}.tutor-layout{grid-template-columns:1fr}.student-list{max-height:320px}.hero{grid-template-columns:1fr 150px}.wrap{padding:22px 18px 40px}}\n@media(max-width:560px){.topbar{height:64px;padding:0 14px;gap:6px}.brand img{width:156px;max-width:46vw}.brand .vertical{display:none}.top-actions{gap:6px}.top-actions .muted{display:none}.wrap{padding:17px 12px 35px}.hero{padding:25px 22px;grid-template-columns:1fr;gap:18px;border-radius:17px}.hero h1{font-size:32px}.hero-stats{display:flex;gap:24px}.hero-tag strong{font-size:21px}.hero-tag+.hero-tag{margin-top:0}.card{padding:17px}.cards{gap:10px}.class-option{padding:15px 10px;gap:8px}.class-option strong{font-size:18px}.class-option small{font-size:11px}.class-monogram{height:35px;width:35px;font-size:18px}.form-row{align-items:stretch}.form-row .btn{flex:1}.form-row .field{flex-basis:100%}.choices{grid-template-columns:1fr}.question{padding:15px}.q-text{font-size:15px}.two-fields{grid-template-columns:1fr}.grading-head{padding:10px;gap:6px}.grading-head h3{font-size:13px}.grade-input input{width:60px}.pill{font-size:11px}.score-hero{padding:20px}.big-score{font-size:34px}.score-hero h1{font-size:21px}.timer{font-size:16px;padding:5px 8px}.mode-banner{font-size:10px;padding:7px 10px}.test-header h1{font-size:22px}.section-tab>span:nth-child(2){font-size:9px}.side{padding:13px}}\n";
  document.head.appendChild(style);
  const logo = "data:image/webp;base64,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v/u/a3///9f6AP/D/9fYA/5//49zD+Afvr7p/WL/AflD/Ufif8v/dP93/iOr6+edJfyzZp7mOzp/dd6fAIdX+Vf5noC++WW3+f5peIB5O/+rwoPtP/G/cb4A/5d/hf2Z9orOf9k+wT/Rv8T/+PXb//Xt0/dL//+5z+xH/5DXluifyDeW6J/IN5bon8g3luifyDeW6J/IN5bon8g3luifyDeW6J/IN5bon8g3luifyDeW6J/IN5bon8g3luifyDeW6J/IN5bon8g3luifyDeW6J/IN5bon8g3luifyDeW6J/IN5bon8g3luifyDeW6J/IN5bon8g3luifyDeW6J/IN5bon8g3luifyDeW6J/IN5bon8g3luifyDeW6J/IN5bon8g3luifyDeW6J/IN5bon8g3luifyDeW6J/IN5bon8g3luifyDeW6J/IN5bon8g3luifyDeW6J/IN5bon8g3luifyDeW6J/IN5bon8g3luifyDeW6J/IN5bon8g3luifyDeW6J/IN5bon8g3luifyDeW6J/IN5bon8g3luifyDeW6J/IN5bon8g3luifyDeW6J/IN5bon8g3luifyDeW6J/IN5bon8g3luifyDeW6J/IN5bon8g3luifyDeW6J/IN5bon8g3luifyDeW6J/IN5bon8g3luifyDeW6J/IN5bon8g3luifyDeW6J/IN5bon8g3luifyDeW6J/IN5bon8g3luifyDeW6J/IN5bon8g3luifyDeW6J/IN5bon8g3luifyDeW6J/IN5bon8g3luifyDeW6J/IN5bon8g3luifyDeW6J/IN5bon8g3luifyDeW6J/IN5bon8g3luifyDeW6J/IN5bon8g3luifyDeW6J/IN5bon8g3luifyDeW6J/IN5bon8g3luifyDeW6J/IN5bon8g3luifyDeW6J/IN5bon8g3luifyDeW6J/IN5bon8g3luifyDeW6J/IN5bon8g3luifyDeW6J/IN5bon8g3luifyDeW6J/IN5bon8g3luifjprj4aeBi4ZAl9tVxLxSP3nsydOG9VmmDXSP/z8PoI5bkQUQsYs1bGC8yzfqqO/kkrAsgon8g3luifyDeW6J/IN5bon8g3luifyDeW6J/IN5bon8g3luifyDeW6J/IN5bon4Mj1coBA0G2b8Rbqgb+uuQPdwCUKhNiybfyEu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";
  document.querySelectorAll("img[data-jago-logo]").forEach(img => img.src = logo);
})();
window.EXAMS = {
  "Chicago": {
    "className": "Chicago",
    "duration": 90,
    "sections": [
      {
        "id": "A",
        "title": "Multiple Choice",
        "points": 24,
        "minutes": 20,
        "instruction": "Choose the best answer (A, B, C, or D).",
        "questions": [
          {
            "id": "A1",
            "number": 1,
            "text": "My cousin ___ his room every Sunday.",
            "options": [
              {
                "letter": "A",
                "text": "clean"
              },
              {
                "letter": "B",
                "text": "cleans"
              },
              {
                "letter": "C",
                "text": "cleaning"
              },
              {
                "letter": "D",
                "text": "is clean"
              }
            ]
          },
          {
            "id": "A2",
            "number": 2,
            "text": "Two blue shirts ___ on sale yesterday.",
            "options": [
              {
                "letter": "A",
                "text": "is"
              },
              {
                "letter": "B",
                "text": "are"
              },
              {
                "letter": "C",
                "text": "were"
              },
              {
                "letter": "D",
                "text": "was"
              }
            ]
          },
          {
            "id": "A3",
            "number": 3,
            "text": "My uncle ___ the train to work last Monday.",
            "options": [
              {
                "letter": "A",
                "text": "taken"
              },
              {
                "letter": "B",
                "text": "takes"
              },
              {
                "letter": "C",
                "text": "take"
              },
              {
                "letter": "D",
                "text": "took"
              }
            ]
          },
          {
            "id": "A4",
            "number": 4,
            "text": "Look! The cashier ___ the price tag right now.",
            "options": [
              {
                "letter": "A",
                "text": "has checked"
              },
              {
                "letter": "B",
                "text": "is checking"
              },
              {
                "letter": "C",
                "text": "checked"
              },
              {
                "letter": "D",
                "text": "checks"
              }
            ]
          },
          {
            "id": "A5",
            "number": 5,
            "text": "While I ___ for the bus, my phone rang.",
            "options": [
              {
                "letter": "A",
                "text": "am waiting"
              },
              {
                "letter": "B",
                "text": "wait"
              },
              {
                "letter": "C",
                "text": "was waiting"
              },
              {
                "letter": "D",
                "text": "have waited"
              }
            ]
          },
          {
            "id": "A6",
            "number": 6,
            "text": "Rina ___ her jacket yet.",
            "options": [
              {
                "letter": "A",
                "text": "has not find"
              },
              {
                "letter": "B",
                "text": "did not found"
              },
              {
                "letter": "C",
                "text": "does not found"
              },
              {
                "letter": "D",
                "text": "has not found"
              }
            ]
          },
          {
            "id": "A7",
            "number": 7,
            "text": "She started cleaning two hours ago and is still cleaning. She ___ the room for two hours.",
            "options": [
              {
                "letter": "A",
                "text": "has been cleaning"
              },
              {
                "letter": "B",
                "text": "has been clean"
              },
              {
                "letter": "C",
                "text": "is been cleaning"
              },
              {
                "letter": "D",
                "text": "have been cleaning"
              }
            ]
          },
          {
            "id": "A8",
            "number": 8,
            "text": "\"I can't carry this bag.\" \"Don't worry. I ___ you.\"",
            "options": [
              {
                "letter": "A",
                "text": "am help"
              },
              {
                "letter": "B",
                "text": "will helped"
              },
              {
                "letter": "C",
                "text": "will help"
              },
              {
                "letter": "D",
                "text": "will helping"
              }
            ]
          },
          {
            "id": "A9",
            "number": 9,
            "text": "We have bought the tickets. We ___ visit our grandparents tomorrow.",
            "options": [
              {
                "letter": "A",
                "text": "are going to"
              },
              {
                "letter": "B",
                "text": "is going to"
              },
              {
                "letter": "C",
                "text": "are go to"
              },
              {
                "letter": "D",
                "text": "going to"
              }
            ]
          },
          {
            "id": "A10",
            "number": 10,
            "text": "You ___ turn off the lamp before you leave.",
            "options": [
              {
                "letter": "A",
                "text": "must"
              },
              {
                "letter": "B",
                "text": "must to"
              },
              {
                "letter": "C",
                "text": "must turning"
              },
              {
                "letter": "D",
                "text": "must turned"
              }
            ]
          },
          {
            "id": "A11",
            "number": 11,
            "text": "When he was seven, he ___ ride a bike.",
            "options": [
              {
                "letter": "A",
                "text": "can to"
              },
              {
                "letter": "B",
                "text": "could to"
              },
              {
                "letter": "C",
                "text": "could"
              },
              {
                "letter": "D",
                "text": "can"
              }
            ]
          },
          {
            "id": "A12",
            "number": 12,
            "text": "The dishes ___ every evening by my sister.",
            "options": [
              {
                "letter": "A",
                "text": "are washing"
              },
              {
                "letter": "B",
                "text": "wash"
              },
              {
                "letter": "C",
                "text": "were washing"
              },
              {
                "letter": "D",
                "text": "are washed"
              }
            ]
          },
          {
            "id": "A13",
            "number": 13,
            "text": "___ your cousins at the food court right now?",
            "options": [
              {
                "letter": "A",
                "text": "Is"
              },
              {
                "letter": "B",
                "text": "Do"
              },
              {
                "letter": "C",
                "text": "Does"
              },
              {
                "letter": "D",
                "text": "Are"
              }
            ]
          },
          {
            "id": "A14",
            "number": 14,
            "text": "Has the dirty jacket ___ yet?",
            "options": [
              {
                "letter": "A",
                "text": "washed"
              },
              {
                "letter": "B",
                "text": "been wash"
              },
              {
                "letter": "C",
                "text": "be washed"
              },
              {
                "letter": "D",
                "text": "been washed"
              }
            ]
          },
          {
            "id": "A15",
            "number": 15,
            "text": "The boy ___ is waiting at the bus stop is my cousin.",
            "options": [
              {
                "letter": "A",
                "text": "who"
              },
              {
                "letter": "B",
                "text": "whom"
              },
              {
                "letter": "C",
                "text": "where"
              },
              {
                "letter": "D",
                "text": "which"
              }
            ]
          },
          {
            "id": "A16",
            "number": 16,
            "text": "The man to ___ I gave my ticket was kind.",
            "options": [
              {
                "letter": "A",
                "text": "where"
              },
              {
                "letter": "B",
                "text": "whom"
              },
              {
                "letter": "C",
                "text": "which"
              },
              {
                "letter": "D",
                "text": "who"
              }
            ]
          },
          {
            "id": "A17",
            "number": 17,
            "text": "The shirt ___ I bought yesterday is too small.",
            "options": [
              {
                "letter": "A",
                "text": "who"
              },
              {
                "letter": "B",
                "text": "that"
              },
              {
                "letter": "C",
                "text": "whom"
              },
              {
                "letter": "D",
                "text": "when"
              }
            ]
          },
          {
            "id": "A18",
            "number": 18,
            "text": "My cap, ___ is on the bed, is red.",
            "options": [
              {
                "letter": "A",
                "text": "who"
              },
              {
                "letter": "B",
                "text": "which"
              },
              {
                "letter": "C",
                "text": "that"
              },
              {
                "letter": "D",
                "text": "when"
              }
            ]
          },
          {
            "id": "A19",
            "number": 19,
            "text": "I remember the day ___ we visited the waterfall.",
            "options": [
              {
                "letter": "A",
                "text": "whom"
              },
              {
                "letter": "B",
                "text": "where"
              },
              {
                "letter": "C",
                "text": "when"
              },
              {
                "letter": "D",
                "text": "who"
              }
            ]
          },
          {
            "id": "A20",
            "number": 20,
            "text": "This is the bookstore ___ we buy our notebooks.",
            "options": [
              {
                "letter": "A",
                "text": "where"
              },
              {
                "letter": "B",
                "text": "when"
              },
              {
                "letter": "C",
                "text": "who"
              },
              {
                "letter": "D",
                "text": "whom"
              }
            ]
          },
          {
            "id": "A21",
            "number": 21,
            "text": "Tell me ___ is waiting outside: Rina or Dika.",
            "options": [
              {
                "letter": "A",
                "text": "that"
              },
              {
                "letter": "B",
                "text": "who"
              },
              {
                "letter": "C",
                "text": "whom"
              },
              {
                "letter": "D",
                "text": "what"
              }
            ]
          },
          {
            "id": "A22",
            "number": 22,
            "text": "I don't know to ___ she gave the gift.",
            "options": [
              {
                "letter": "A",
                "text": "whom"
              },
              {
                "letter": "B",
                "text": "which"
              },
              {
                "letter": "C",
                "text": "who"
              },
              {
                "letter": "D",
                "text": "what"
              }
            ]
          },
          {
            "id": "A23",
            "number": 23,
            "text": "Please tell me ___ you bought: a jacket or a cap.",
            "options": [
              {
                "letter": "A",
                "text": "who"
              },
              {
                "letter": "B",
                "text": "that"
              },
              {
                "letter": "C",
                "text": "what"
              },
              {
                "letter": "D",
                "text": "whom"
              }
            ]
          },
          {
            "id": "A24",
            "number": 24,
            "text": "My aunt says ___ she is busy today.",
            "options": [
              {
                "letter": "A",
                "text": "what"
              },
              {
                "letter": "B",
                "text": "whom"
              },
              {
                "letter": "C",
                "text": "who"
              },
              {
                "letter": "D",
                "text": "that"
              }
            ]
          }
        ]
      },
      {
        "id": "B",
        "title": "Changing the Tenses",
        "points": 20,
        "minutes": 20,
        "instruction": "Rewrite each sentence using the target tense, form, and new time expression in parentheses. (+) Positive, (-) Negative, (?) Question. Keep the original voice unless specified.",
        "questions": [
          {
            "id": "B1",
            "number": 1,
            "text": "She doesn't take out the trash every morning.",
            "target": "(Simple Past (+) | yesterday morning)"
          },
          {
            "id": "B2",
            "number": 2,
            "text": "They were at the bus station yesterday.",
            "target": "(Simple Present (-) | now)"
          },
          {
            "id": "B3",
            "number": 3,
            "text": "My brother rides his bike every afternoon.",
            "target": "(Present Continuous (?) | right now)"
          },
          {
            "id": "B4",
            "number": 4,
            "text": "I am washing the dishes now.",
            "target": "(Past Continuous (-) | at 7 p.m. yesterday)"
          },
          {
            "id": "B5",
            "number": 5,
            "text": "The jacket was washed yesterday.",
            "target": "(Present Perfect, passive (?) | yet)"
          },
          {
            "id": "B6",
            "number": 6,
            "text": "My uncle is driving a taxi now.",
            "target": "(Present Perfect Continuous (+) | for three hours)"
          },
          {
            "id": "B7",
            "number": 7,
            "text": "The food court is crowded today.",
            "target": "(Simple Future (will) (-) | tomorrow)"
          },
          {
            "id": "B8",
            "number": 8,
            "text": "They visited the waterfall last week.",
            "target": "(Be going to (?) | next Sunday)"
          },
          {
            "id": "B9",
            "number": 9,
            "text": "She can swim now.",
            "target": "(Past modal (could) (-) | when she was six)"
          },
          {
            "id": "B10",
            "number": 10,
            "text": "The cashier has to check the price tag today.",
            "target": "(Past obligation (had to) (?) | yesterday)"
          }
        ]
      },
      {
        "id": "C",
        "title": "Arranging Words",
        "points": 16,
        "minutes": 15,
        "instruction": "Arrange all the words into a correct sentence. Then identify the tense or modal of the main clause. Use proper capitalization and punctuation.",
        "questions": [
          {
            "id": "C1",
            "number": 1,
            "text": "lunch / your / where / cousin / does / usually / eat / ?"
          },
          {
            "id": "C2",
            "number": 2,
            "text": "not / yesterday / were / at / the / bookstore / we / ."
          },
          {
            "id": "C3",
            "number": 3,
            "text": "trying / the / is / dress / on / she / ."
          },
          {
            "id": "C4",
            "number": 4,
            "text": "when / was / rang / the / I / phone / sleeping / ."
          },
          {
            "id": "C5",
            "number": 5,
            "text": "been / since / they / morning / have / shopping / ."
          },
          {
            "id": "C6",
            "number": 6,
            "text": "by / washed / clothes / the / have / been / Rina / ."
          },
          {
            "id": "C7",
            "number": 7,
            "text": "will / to / you / take / us / airport / the / ?"
          },
          {
            "id": "C8",
            "number": 8,
            "text": "a / not / could / when / child / he / was / swim / he / ."
          }
        ],
        "tenseLabel": "Tense / modal"
      },
      {
        "id": "D",
        "title": "Paragraph Translation",
        "points": 20,
        "minutes": 20,
        "instruction": "Translate the following story from Indonesian into English. Pay attention to the tenses, sentence structures, and meaning.",
        "questions": [
          {
            "id": "D1",
            "number": 1,
            "title": "A Visit to the Market",
            "paragraphs": [
              "Setiap hari Sabtu, Rina membantu bibinya di rumah. Kemarin, dia pergi ke pasar tradisional bersama dua sepupunya. Ketika mereka sedang menunggu bus, hujan turun. Mereka bertemu seorang pria yang bekerja di toko buku. Pada saat itu, Rina tidak tahu apa yang ingin mereka beli.",
              "Saat ini, mereka berada di rumah bibi Rina. Rina sudah membeli dua baju baru. Dia sudah membersihkan dapur selama satu jam dan masih melakukannya. Rina juga harus mencuci pakaiannya, Pakaian itu akan dicuci besok. Minggu depan, mereka berencana untuk mengunjungi air terjun."
            ]
          }
        ]
      },
      {
        "id": "E",
        "title": "Error Analysis",
        "points": 20,
        "minutes": 15,
        "instruction": "Read each sentence. Mark C (Correct) or I (Incorrect). Five sentences are incorrect and five are correct. If incorrect, rewrite the sentence correctly. If correct, leave the correction line blank.",
        "questions": [
          {
            "id": "E1",
            "number": 1,
            "text": "My cousin has been waiting at the bus stop for thirty minutes."
          },
          {
            "id": "E2",
            "number": 2,
            "text": "She has buy two dresses this week."
          },
          {
            "id": "E3",
            "number": 3,
            "text": "The man to which I gave the ticket was very kind."
          },
          {
            "id": "E4",
            "number": 4,
            "text": "The blue jacket was washed yesterday."
          },
          {
            "id": "E5",
            "number": 5,
            "text": "The woman who works at the bookstore is my aunt."
          },
          {
            "id": "E6",
            "number": 6,
            "text": "I don't know what does he want to buy."
          },
          {
            "id": "E7",
            "number": 7,
            "text": "The cashier was checking the price tag when I arrived."
          },
          {
            "id": "E8",
            "number": 8,
            "text": "My brother could rode a bike when he was six."
          },
          {
            "id": "E9",
            "number": 9,
            "text": "Dika doesn't wears a jacket to school."
          },
          {
            "id": "E10",
            "number": 10,
            "text": "Are you going to visit the waterfall next Sunday?"
          }
        ]
      }
    ]
  },
  "Houston": {
    "className": "Houston",
    "duration": 90,
    "sections": [
      {
        "id": "A",
        "title": "Multiple Choice",
        "points": 24,
        "minutes": 20,
        "instruction": "Choose the best answer (A, B, C, or D).",
        "questions": [
          {
            "id": "A1",
            "number": 1,
            "text": "___ your brother take the bus to school yesterday?",
            "options": [
              {
                "letter": "A",
                "text": "Does"
              },
              {
                "letter": "B",
                "text": "Was"
              },
              {
                "letter": "C",
                "text": "Is"
              },
              {
                "letter": "D",
                "text": "Did"
              }
            ]
          },
          {
            "id": "A2",
            "number": 2,
            "text": "___ your aunt be at home tomorrow?",
            "options": [
              {
                "letter": "A",
                "text": "Did"
              },
              {
                "letter": "B",
                "text": "Will"
              },
              {
                "letter": "C",
                "text": "Does"
              },
              {
                "letter": "D",
                "text": "Is"
              }
            ]
          },
          {
            "id": "A3",
            "number": 3,
            "text": "___ you meeting your cousin at the bus station tomorrow? You already have a plan.",
            "options": [
              {
                "letter": "A",
                "text": "Is"
              },
              {
                "letter": "B",
                "text": "Are"
              },
              {
                "letter": "C",
                "text": "Have"
              },
              {
                "letter": "D",
                "text": "Do"
              }
            ]
          },
          {
            "id": "A4",
            "number": 4,
            "text": "Fina ___ just bought two new shirts.",
            "options": [
              {
                "letter": "A",
                "text": "has"
              },
              {
                "letter": "B",
                "text": "have"
              },
              {
                "letter": "C",
                "text": "is"
              },
              {
                "letter": "D",
                "text": "does"
              }
            ]
          },
          {
            "id": "A5",
            "number": 5,
            "text": "We have a shopping list. We ___ buy some vegetables this afternoon.",
            "options": [
              {
                "letter": "A",
                "text": "are go to"
              },
              {
                "letter": "B",
                "text": "is going to"
              },
              {
                "letter": "C",
                "text": "are going to"
              },
              {
                "letter": "D",
                "text": "going to"
              }
            ]
          },
          {
            "id": "A6",
            "number": 6,
            "text": "Maya is in the living room now. She ___ TV.",
            "options": [
              {
                "letter": "A",
                "text": "doesn't watching"
              },
              {
                "letter": "B",
                "text": "isn't watching"
              },
              {
                "letter": "C",
                "text": "not watching"
              },
              {
                "letter": "D",
                "text": "isn't watch"
              }
            ]
          },
          {
            "id": "A7",
            "number": 7,
            "text": "We ___ our clothes on Sundays.",
            "options": [
              {
                "letter": "A",
                "text": "does not wash"
              },
              {
                "letter": "B",
                "text": "are not wash"
              },
              {
                "letter": "C",
                "text": "do not wash"
              },
              {
                "letter": "D",
                "text": "do not washes"
              }
            ]
          },
          {
            "id": "A8",
            "number": 8,
            "text": "Dina ___ a new bag at the market last Saturday.",
            "options": [
              {
                "letter": "A",
                "text": "buy"
              },
              {
                "letter": "B",
                "text": "buying"
              },
              {
                "letter": "C",
                "text": "bought"
              },
              {
                "letter": "D",
                "text": "buys"
              }
            ]
          },
          {
            "id": "A9",
            "number": 9,
            "text": "Riko has changed his plan. He ___ visit the waterfall tomorrow.",
            "options": [
              {
                "letter": "A",
                "text": "does not going to"
              },
              {
                "letter": "B",
                "text": "not going to"
              },
              {
                "letter": "C",
                "text": "is not going to"
              },
              {
                "letter": "D",
                "text": "is not go to"
              }
            ]
          },
          {
            "id": "A10",
            "number": 10,
            "text": "___ your mother cooking dinner at the moment?",
            "options": [
              {
                "letter": "A",
                "text": "Do"
              },
              {
                "letter": "B",
                "text": "Does"
              },
              {
                "letter": "C",
                "text": "Have"
              },
              {
                "letter": "D",
                "text": "Is"
              }
            ]
          },
          {
            "id": "A11",
            "number": 11,
            "text": "The traditional market ___ open yesterday.",
            "options": [
              {
                "letter": "A",
                "text": "isn't"
              },
              {
                "letter": "B",
                "text": "wasn't"
              },
              {
                "letter": "C",
                "text": "weren't"
              },
              {
                "letter": "D",
                "text": "didn't be"
              }
            ]
          },
          {
            "id": "A12",
            "number": 12,
            "text": "___ your sister been busy lately?",
            "options": [
              {
                "letter": "A",
                "text": "Is"
              },
              {
                "letter": "B",
                "text": "Has"
              },
              {
                "letter": "C",
                "text": "Have"
              },
              {
                "letter": "D",
                "text": "Does"
              }
            ]
          },
          {
            "id": "A13",
            "number": 13,
            "text": "Our tickets are ready. We ___ the train at eight tomorrow morning.",
            "options": [
              {
                "letter": "A",
                "text": "are take"
              },
              {
                "letter": "B",
                "text": "taking"
              },
              {
                "letter": "C",
                "text": "is taking"
              },
              {
                "letter": "D",
                "text": "are taking"
              }
            ]
          },
          {
            "id": "A14",
            "number": 14,
            "text": "My uncle ___ his keys yet.",
            "options": [
              {
                "letter": "A",
                "text": "has not found"
              },
              {
                "letter": "B",
                "text": "has not finding"
              },
              {
                "letter": "C",
                "text": "have not found"
              },
              {
                "letter": "D",
                "text": "has not find"
              }
            ]
          },
          {
            "id": "A15",
            "number": 15,
            "text": "___ your grandparents at home every weekend?",
            "options": [
              {
                "letter": "A",
                "text": "Is"
              },
              {
                "letter": "B",
                "text": "Does"
              },
              {
                "letter": "C",
                "text": "Do"
              },
              {
                "letter": "D",
                "text": "Are"
              }
            ]
          },
          {
            "id": "A16",
            "number": 16,
            "text": "Look! The driver ___ his car right now.",
            "options": [
              {
                "letter": "A",
                "text": "is washing"
              },
              {
                "letter": "B",
                "text": "are washing"
              },
              {
                "letter": "C",
                "text": "washing"
              },
              {
                "letter": "D",
                "text": "is wash"
              }
            ]
          },
          {
            "id": "A17",
            "number": 17,
            "text": "Nina ___ at home since Monday.",
            "options": [
              {
                "letter": "A",
                "text": "has been"
              },
              {
                "letter": "B",
                "text": "have been"
              },
              {
                "letter": "C",
                "text": "has be"
              },
              {
                "letter": "D",
                "text": "is been"
              }
            ]
          },
          {
            "id": "A18",
            "number": 18,
            "text": "Those shoes ___ in the closet since yesterday. The closet is still empty.",
            "options": [
              {
                "letter": "A",
                "text": "have not been"
              },
              {
                "letter": "B",
                "text": "have not be"
              },
              {
                "letter": "C",
                "text": "are not been"
              },
              {
                "letter": "D",
                "text": "has not been"
              }
            ]
          },
          {
            "id": "A19",
            "number": 19,
            "text": "The bookstore ___ open next Monday. It's a holiday.",
            "options": [
              {
                "letter": "A",
                "text": "will not is"
              },
              {
                "letter": "B",
                "text": "will not been"
              },
              {
                "letter": "C",
                "text": "will not"
              },
              {
                "letter": "D",
                "text": "will not be"
              }
            ]
          },
          {
            "id": "A20",
            "number": 20,
            "text": "___ they paid for the clothes yet?",
            "options": [
              {
                "letter": "A",
                "text": "Do"
              },
              {
                "letter": "B",
                "text": "Have"
              },
              {
                "letter": "C",
                "text": "Are"
              },
              {
                "letter": "D",
                "text": "Has"
              }
            ]
          },
          {
            "id": "A21",
            "number": 21,
            "text": "I have changed my plan. I ___ my friend this Friday.",
            "options": [
              {
                "letter": "A",
                "text": "do not meeting"
              },
              {
                "letter": "B",
                "text": "am not meet"
              },
              {
                "letter": "C",
                "text": "am not meeting"
              },
              {
                "letter": "D",
                "text": "not meeting"
              }
            ]
          },
          {
            "id": "A22",
            "number": 22,
            "text": "___ you going to clean the kitchen tonight?",
            "options": [
              {
                "letter": "A",
                "text": "Have"
              },
              {
                "letter": "B",
                "text": "Do"
              },
              {
                "letter": "C",
                "text": "Is"
              },
              {
                "letter": "D",
                "text": "Are"
              }
            ]
          },
          {
            "id": "A23",
            "number": 23,
            "text": "My sister ___ her room every morning.",
            "options": [
              {
                "letter": "A",
                "text": "cleans"
              },
              {
                "letter": "B",
                "text": "clean"
              },
              {
                "letter": "C",
                "text": "is clean"
              },
              {
                "letter": "D",
                "text": "cleaning"
              }
            ]
          },
          {
            "id": "A24",
            "number": 24,
            "text": "\"This bag is too heavy.\" \"Don't worry. I ___ it for you.\"",
            "options": [
              {
                "letter": "A",
                "text": "will carried"
              },
              {
                "letter": "B",
                "text": "will carrying"
              },
              {
                "letter": "C",
                "text": "will carry"
              },
              {
                "letter": "D",
                "text": "will carries"
              }
            ]
          }
        ]
      },
      {
        "id": "B",
        "title": "Changing the Tenses",
        "points": 20,
        "minutes": 20,
        "instruction": "Rewrite each sentence using the target tense, form, and new time expression in parentheses. (+) Positive, (-) Negative, (?) Question. Use the new time expression provided.",
        "questions": [
          {
            "id": "B1",
            "number": 1,
            "text": "Rina bought vegetables yesterday.",
            "target": "(Simple Present (?) | every afternoon)"
          },
          {
            "id": "B2",
            "number": 2,
            "text": "My cousins are at home today.",
            "target": "(Simple Past (-) | yesterday)"
          },
          {
            "id": "B3",
            "number": 3,
            "text": "The bus station was crowded last Sunday.",
            "target": "(Simple Future (will) (+) | tomorrow)"
          },
          {
            "id": "B4",
            "number": 4,
            "text": "We visit the bookstore every Saturday.",
            "target": "(Be going to (?) | next Saturday)"
          },
          {
            "id": "B5",
            "number": 5,
            "text": "The driver washes his car every morning.",
            "target": "(Present Continuous (now) (-) | right now)"
          },
          {
            "id": "B6",
            "number": 6,
            "text": "My aunt visited me last weekend.",
            "target": "(Present Continuous (future) (+) | this Sunday)"
          },
          {
            "id": "B7",
            "number": 7,
            "text": "I lost my keys yesterday.",
            "target": "(Present Perfect, verbal (+) | just)"
          },
          {
            "id": "B8",
            "number": 8,
            "text": "The kitchen was clean last night.",
            "target": "(Present Perfect, nominal (-) | since yesterday)"
          },
          {
            "id": "B9",
            "number": 9,
            "text": "She bought two new dresses yesterday.",
            "target": "(Present Perfect, verbal (?) | yet)"
          },
          {
            "id": "B10",
            "number": 10,
            "text": "Your brother is at home now.",
            "target": "(Present Perfect, nominal (?) | since this morning)"
          }
        ]
      },
      {
        "id": "C",
        "title": "Arranging Words",
        "points": 16,
        "minutes": 15,
        "instruction": "Arrange all the words into a correct sentence. Then identify the tense. For Present Continuous, specify now or future. Use proper capitalization and punctuation.",
        "questions": [
          {
            "id": "C1",
            "number": 1,
            "text": "market / she / does / every / the / visit / Sunday / ?"
          },
          {
            "id": "C2",
            "number": 2,
            "text": "last / library / were / not / we / at / night / the / ."
          },
          {
            "id": "C3",
            "number": 3,
            "text": "tomorrow / be / the / will / busy / cashier / ."
          },
          {
            "id": "C4",
            "number": 4,
            "text": "buy / going / a / to / he / is / new / jacket / ?"
          },
          {
            "id": "C5",
            "number": 5,
            "text": "now / washing / not / I / dishes / the / am / ."
          },
          {
            "id": "C6",
            "number": 6,
            "text": "tomorrow / meeting / their / are / grandparents / they / evening / ."
          },
          {
            "id": "C7",
            "number": 7,
            "text": "yet / paid / not / has / she / ."
          },
          {
            "id": "C8",
            "number": 8,
            "text": "busy / your / has / mother / been / lately / ?"
          }
        ],
        "tenseLabel": "Tense"
      },
      {
        "id": "D",
        "title": "Paragraph Translation",
        "points": 20,
        "minutes": 20,
        "instruction": "Translate the following story from Indonesian into English. Pay attention to the tenses, sentence structures, and meaning. Use Present Continuous for the arranged meeting in the final sentence.",
        "questions": [
          {
            "id": "D1",
            "number": 1,
            "title": "A Busy Week",
            "paragraphs": [
              "Setiap hari Minggu, Dika membersihkan kamarnya. Minggu lalu, dia tidak berada di rumah. Dia mengunjungi pamannya di kota. Hari ini, Dika tidak sibuk. Dia sudah mencuci pakaiannya.",
              "Kamarnya sudah bersih sejak pagi. Sekarang, dia sedang mencari topi merahnya. Besok, dia akan pergi ke pasar. Dia berencana membeli sepatu baru. Jumat depan jam 17.00, dia akan bertemu sepupunya di terminal bus."
            ]
          }
        ]
      },
      {
        "id": "E",
        "title": "Error Analysis",
        "points": 20,
        "minutes": 15,
        "instruction": "Read each sentence. Mark C (Correct) or I (Incorrect). Five sentences are incorrect and five are correct. If incorrect, rewrite the sentence correctly. If correct, leave the correction line blank.",
        "questions": [
          {
            "id": "E1",
            "number": 1,
            "text": "She have been at home since Monday."
          },
          {
            "id": "E2",
            "number": 2,
            "text": "We are meeting our cousins tomorrow evening."
          },
          {
            "id": "E3",
            "number": 3,
            "text": "The cashier did not check the price tag yesterday."
          },
          {
            "id": "E4",
            "number": 4,
            "text": "They is going to buy new shoes this afternoon."
          },
          {
            "id": "E5",
            "number": 5,
            "text": "My uncle will visits us tomorrow."
          },
          {
            "id": "E6",
            "number": 6,
            "text": "Has your sister washed the dishes yet?"
          },
          {
            "id": "E7",
            "number": 7,
            "text": "Two blue shirts are in the closet."
          },
          {
            "id": "E8",
            "number": 8,
            "text": "Look! Rina are cleaning her room."
          },
          {
            "id": "E9",
            "number": 9,
            "text": "I have bought a new jacket."
          },
          {
            "id": "E10",
            "number": 10,
            "text": "Does your cousin rides a bike to school?"
          }
        ]
      }
    ]
  }
};

(() => {
  'use strict';
  const cfg = window.JAGO_CONFIG || {};
  const demo = cfg.mode === 'demo';
  function validPublicKey(key) {
    if (typeof key !== 'string') return false;
    if (key.startsWith('sb_publishable_')) return true;
    if (key.startsWith('eyJ')) {
      try {return JSON.parse(atob(key.split('.')[1].replace(/-/g,'+').replace(/_/g,'/'))).role==='anon';} catch {return false;}
    }
    return false;
  }
  const ready = demo || (cfg.mode === 'online' && /^https:\/\//.test(cfg.supabaseUrl || '') && !String(cfg.supabaseUrl).includes('PROJECT-REF') && !String(cfg.supabaseKey).includes('GANTI_DENGAN_KEY_ANDA') && validPublicKey(cfg.supabaseKey));
  const $ = (sel, ctx=document) => ctx.querySelector(sel);
  const $$ = (sel, ctx=document) => [...ctx.querySelectorAll(sel)];
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const fmt = d => d ? new Date(d).toLocaleString('id-ID',{dateStyle:'medium',timeStyle:'short'}) : '—';
  const store = (key, value) => {localStorage.setItem(key,JSON.stringify(value));};
  const read = (key,fallback=null) => {try {return JSON.parse(localStorage.getItem(key)) ?? fallback;}catch{return fallback;}};
  const key = 'jago.exam.v1.demo.attempts';
  const activeKey = 'jago.exam.v1.active.'+(demo?'demo':'online');
  const sessionKey = 'jago.exam.v1.tutor';
  const getSession = () => {try{return JSON.parse(sessionStorage.getItem(sessionKey));}catch{return null;}};
  const putSession = s => sessionStorage.setItem(sessionKey,JSON.stringify(s));
  const clearSession = () => sessionStorage.removeItem(sessionKey);
  const now = () => new Date().toISOString();
  const makeToken = () => [...crypto.getRandomValues(new Uint8Array(32))].map(v=>v.toString(16).padStart(2,'0')).join('');
  const uuid = () => {if(crypto.randomUUID) return crypto.randomUUID();const t=crypto.getRandomValues(new Uint8Array(16));t[6]=(t[6]&15)|64;t[8]=(t[8]&63)|128;const h=[...t].map(n=>n.toString(16).padStart(2,'0')).join('');return h.slice(0,8)+'-'+h.slice(8,12)+'-'+h.slice(12,16)+'-'+h.slice(16,20)+'-'+h.slice(20);};
  const feedbackUrl = token => new URL('feedback.html#'+encodeURIComponent(token),location.href).href;
  const status = a => a.published_at?'published':a.submitted_at?(a.has_review || Object.keys(a.review||{}).length?'draft':'pending'):'in_progress';
  const label = s => ({published:'Feedback terbit',draft:'Draft penilaian',pending:'Menunggu penilaian',in_progress:'Sedang ujian',not_found:'Tidak ditemukan'}[s]||s);
  const failure = (e) => e?.message || 'Terjadi kesalahan. Coba lagi.';
  const checkReady = () => {if(!ready)throw Error('Konfigurasi online belum lengkap. Isi config.js dengan URL dan public key Supabase.');};
  function banner(){
    const el=$('#mode-banner');
    if(!el)return;
    if(demo){el.hidden=false;el.textContent='MODE DEMO · Data hanya tersimpan di browser ini. Jangan gunakan untuk ujian sungguhan.';}
    else if(!ready){el.hidden=false;el.textContent='DATABASE BELUM DIKONFIGURASI · Hubungkan Supabase sebelum ujian.';}
    else el.hidden=true;
  }
  async function copy(text) {
    try{await navigator.clipboard.writeText(text);return true;}
    catch{const t=document.createElement('textarea');t.value=text;document.body.append(t);t.select();const ok=document.execCommand('copy');t.remove();return ok;}
  }
  async function request(path, body, accessToken){
    checkReady();
    const headers={'apikey':cfg.supabaseKey,'Content-Type':'application/json'};
    if(accessToken)headers.Authorization='Bearer '+accessToken;
    else if(String(cfg.supabaseKey).startsWith('eyJ'))headers.Authorization='Bearer '+cfg.supabaseKey;
    let resp;
    try{resp=await fetch(cfg.supabaseUrl.replace(/\/$/,'')+path,{method:'POST',headers,body:JSON.stringify(body)});}
    catch{throw Error('Tidak dapat terhubung ke database. Periksa internet dan konfigurasi Supabase.');}
    let data;try{data=await resp.json();}catch{data=null;}
    if(!resp.ok){const e=Error(data?.message || data?.error_description || data?.error || ('HTTP '+resp.status));e.status=resp.status;throw e;}
    return data;
  }
  let refreshPromise;
  async function session(){
    let s=getSession();
    if(!s?.access_token)throw Error('Silakan login sebagai tutor.');
    if(s.expiresAt>Date.now()+60000)return s;
    if(!refreshPromise)refreshPromise=request('/auth/v1/token?grant_type=refresh_token',{refresh_token:s.refresh_token}).then(newSession=>{newSession.expiresAt=Date.now()+(newSession.expires_in||3600)*1000;putSession(newSession);return newSession;}).catch(e=>{clearSession();throw e;}).finally(()=>refreshPromise=null);
    return refreshPromise;
  }
  async function signIn(email,password){
    if(demo){putSession({demo:true});return;}
    const s=await request('/auth/v1/token?grant_type=password',{email,password});
    s.expiresAt=Date.now()+(s.expires_in||3600)*1000;putSession(s);
    try{await rpc('jago_tutor_list',{},true);}catch(e){clearSession();throw e;}
  }
  function signOut(){clearSession();}
  async function rpc(name,args={},tutor=false){
    if(demo)return demoRpc(name,args,tutor);
    const s=tutor?await session():null;
    return request('/rest/v1/rpc/'+name,args,s?.access_token);
  }
  function demoRpc(name,p,tutor){
    const attempts=read(key,[]), byId=id=>attempts.find(a=>a.id===id), save=()=>store(key,attempts);
    if(tutor&&!getSession()?.demo)throw Error('Masuk ke dashboard demo terlebih dahulu.');
    const expire=()=>{for(const a of attempts){if(!a.submitted_at && Date.now()>Date.parse(a.deadline)+15000){a.submitted_at=a.deadline;a.mc_score=null;}}save();};
    if(name==='jago_begin'){
      let a=byId(p.p_id);
      if(!a){const started=Date.now();a={id:p.p_id,token:p.p_token,student_name:p.p_name,class_name:p.p_class,started_at:new Date(started).toISOString(),deadline:new Date(started+5400000).toISOString(),answers:{},submitted_at:null,mc_score:null,review:{},published_review:null,published_at:null};attempts.push(a);save();}
      if(a.token!==p.p_token)throw Error('Token tidak cocok.');
      return {...a,server_now:now()};
    }
    if(name==='jago_sync'||name==='jago_submit'){
      const a=byId(p.p_id);if(!a||a.token!==p.p_token)throw Error('Ujian tidak ditemukan.');
      const late=Date.now()>Date.parse(a.deadline)+15000;
      if(name==='jago_sync'){
        if(!a.submitted_at&&Date.now()<=Date.parse(a.deadline)){a.answers=p.p_answers;save();}
        return {submitted_at:a.submitted_at,deadline:a.deadline,server_now:now(),saved:!a.submitted_at&&Date.now()<=Date.parse(a.deadline)};
      }
      if(!a.submitted_at){if(!late)a.answers=p.p_answers;a.submitted_at=now();save();}
      return {id:a.id,submitted_at:a.submitted_at,used_saved:late};
    }
    if(name==='jago_feedback'){
      expire();const a=attempts.find(a=>a.token===p.p_token);if(!a)return{status:'not_found'};
      return {status:a.published_at?'published':a.submitted_at?'pending':'in_progress',student_name:a.student_name,class_name:a.class_name,submitted_at:a.submitted_at,published_at:a.published_at,review:a.published_review};
    }
    if(name==='jago_tutor_list'){expire();return attempts.map(a=>({...a,has_review:Object.keys(a.review||{}).length>0})).sort((a,b)=>b.started_at.localeCompare(a.started_at));}
    if(name==='jago_tutor_detail'){expire();const a=byId(p.p_id);if(!a)throw Error('Ujian tidak ditemukan.');return a;}
    if(name==='jago_tutor_save'){
      const a=byId(p.p_id);if(!a?.submitted_at)throw Error('Ujian belum dikumpulkan.');
      a.review=p.p_review;if(p.p_publish){a.published_review=p.p_review;a.published_at=now();}save();return a;
    }
    throw Error('Operasi tidak dikenali.');
  }
  function filled(q, sec, answers){
    const v=answers[q.id];
    if(sec==='A')return ['A','B','C','D'].includes(v);
    if(sec==='C')return !!(v?.sentence?.trim()&&v?.tense?.trim());
    if(sec==='E')return v?.status==='C'||(v?.status==='I'&&!!v?.correction?.trim());
    return typeof v==='string'&&!!v.trim();
  }
  function values(q, section, a){
    const v=a[q.id];
    if(section.id==='A')return v? v+'. '+(q.options.find(o=>o.letter===v)?.text||''):'';
    if(section.id==='C')return v?('Sentence: '+(v.sentence||'—')+'\n'+section.tenseLabel+': '+(v.tense||'—')):'';
    if(section.id==='E')return v?.status? (v.status==='C'?'C (Correct)':'I (Incorrect)\nCorrection: '+(v.correction||'—')):'';
    return v||'';
  }
  function questionText(q,section){return q.text+(q.target?'\n'+q.target:'');}
  window.JAGO={cfg,demo,ready,$,$$,esc,fmt,store,read,activeKey,makeToken,uuid,feedbackUrl,status,label,failure,banner,copy,rpc,signIn,signOut,getSession,filled,values,questionText};
})();


if (document.body.dataset.page === "student") {
(() => {
  'use strict';
  const J=window.JAGO, {$,$$,esc}=J;
  J.banner();
  let attempt=J.read(J.activeKey), chosen=null, sectionIndex=0, offset=0, interval=null, debounce=null, syncPromise=null, submitting=false, timedOut=false, lastRetry=0, dirty=false;
  const activeExam=()=>window.EXAMS[attempt?.class_name];
  const section=()=>activeExam().sections[sectionIndex];
  const setMessage=(id,msg,kind='error')=>{const e=$(id);e.hidden=!msg;e.textContent=msg||'';e.className='message '+kind;};
  const saveLocal=()=>{try{J.store(J.activeKey,attempt);return true;}catch(e){setMessage('#exam-message','Penyimpanan browser tidak tersedia. Jangan tutup halaman; jawaban tetap disimpan di database jika online.');return false;}};
  function show(view){
    for(const name of ['welcome','exam','receipt'])$('#'+name).hidden=name!==view;
    $('#timer').hidden=view!=='exam';
    $('#home-result').hidden=view==='exam';
    $('#save-label').hidden=view!=='exam';
    window.scrollTo({top:0,behavior:'instant'});
  }
  function showWelcome(){
    clearInterval(interval);show('welcome');const resume=$('#resume-box');
    resume.hidden=!attempt;
    if(!attempt)return;
    resume.innerHTML=attempt.submitted_at?'<h2 class="section-title">Ujian sebelumnya</h2><p class="muted">'+esc(attempt.student_name)+' · '+esc(attempt.class_name)+'</p><button class="btn primary" id="resume-receipt">Lihat link feedback</button>':'<h2 class="section-title">Lanjutkan ujian</h2><p class="muted">'+esc(attempt.student_name)+' · '+esc(attempt.class_name)+'</p><button class="btn primary" id="resume-exam">Lanjutkan</button>';
    $('#resume-receipt')?.addEventListener('click',()=>receipt());
    $('#resume-exam')?.addEventListener('click',()=>resumeExam());
  }
  $$('.class-option').forEach(b=>b.addEventListener('click',()=>{
    chosen=b.dataset.class;$$('.class-option').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));
  }));
  async function beginWith(a){
    const out=await J.rpc('jago_begin',{p_id:a.id,p_token:a.token,p_name:a.student_name,p_class:a.class_name});
    offset=Date.parse(out.server_now||new Date())-Date.now();
    const local=a.answers||{};
    attempt={...a,...out,answers:Object.keys(local).length?local:(out.answers||{})};
    saveLocal();
    if(out.submitted_at)receipt();else openExam();
  }
  $('#start-form').addEventListener('submit',async e=>{
    e.preventDefault();setMessage('#start-message','');
    if(!chosen){setMessage('#start-message','Pilih kelas Chicago atau Houston terlebih dahulu.');return;}
    if(!J.ready){setMessage('#start-message','Database belum dikonfigurasi. Hubungi tutor.');return;}
    const name=$('#student-name').value.trim();
    if(!name){setMessage('#start-message','Masukkan nama siswa.');return;}
    if(attempt&&!attempt.submitted_at){setMessage('#start-message','Masih ada ujian aktif. Lanjutkan ujian sebelumnya.');return;}
    if(attempt?.submitted_at&&!confirm('Mulai ujian baru? Simpan link hasil ujian sebelumnya terlebih dahulu.'))return;
    const b=$('#start-button');b.disabled=true;b.textContent='Membuka ujian…';
    try{
      attempt={id:J.uuid(),token:J.makeToken(),student_name:name,class_name:chosen,answers:{},submitted_at:null};
      saveLocal();await beginWith(attempt);
    }catch(err){setMessage('#start-message',J.failure(err));showWelcome();}
    finally{b.disabled=false;b.textContent='Mulai ujian';}
  });
  async function resumeExam(){
    if(!attempt)return;
    const b=$('#resume-exam');if(b)b.disabled=true;
    try{await beginWith(attempt);}catch(e){if(attempt.deadline&&attempt.started_at){openExam();setMessage('#exam-message','Tidak dapat menyinkronkan waktu. Jawaban lokal tetap tersedia; coba sambungkan internet.');}else setMessage('#start-message',J.failure(e));}
    finally{if(b)b.disabled=false;}
  }
  function openExam(){
    sectionIndex=Math.max(0,Math.min(4,Number(attempt.sectionIndex)||0));
    timedOut=false;submitting=false;show('exam');$('#exam-class').textContent=attempt.class_name;$('#student-title').textContent=attempt.student_name;
    $('#save-label').textContent='Draf tersimpan';render();
    clearInterval(interval);interval=setInterval(tick,1000);tick();sync();
  }
  function nav(){
    const sections=activeExam().sections;
    const all=sections.flatMap(s=>s.questions.map(q=>[s,q]));
    const count=all.filter(([s,q])=>J.filled(q,s.id,attempt.answers)).length;
    $('#progress-text').textContent=count+' dari '+all.length+' soal terisi';$('#progress-fill').style.width=(count/all.length*100)+'%';$('#progress-bar').setAttribute('aria-valuenow',count);
    $('#section-tabs').innerHTML=sections.map((s,i)=>{
      const n=s.questions.filter(q=>J.filled(q,s.id,attempt.answers)).length;
      return '<button class="section-tab '+(i===sectionIndex?'active':'')+'" data-section="'+i+'" type="button" '+(i===sectionIndex?'aria-current="page"':'')+'><span class="letter">'+s.id+'</span><span>'+esc(s.title)+'</span><span class="counter">'+n+'/'+s.questions.length+'</span></button>';
    }).join('');
    $$('.section-tab').forEach(b=>b.addEventListener('click',()=>changeSection(Number(b.dataset.section))));
  }
  function render(){
    const s=section();$('#section-label').textContent='Bagian '+s.id+' · '+(sectionIndex+1)+'/5';$('#section-heading').textContent=s.title;$('#section-points').textContent=s.points+' poin · '+s.minutes+' min';
    $('#section-instruction').textContent=s.instruction;$('#previous').disabled=sectionIndex===0;$('#next').textContent=sectionIndex===4?'Kumpulkan ujian':'Selanjutnya →';
    $('#question-list').innerHTML=s.questions.map(q=>{
      const v=attempt.answers[q.id]??'';
      let body='',prompt='<div class="q-heading"><span class="qnum">'+q.number+'</span><div><p class="q-text">'+esc(q.text||q.title)+'</p>'+(q.target?'<span class="target">'+esc(q.target)+'</span>':'')+'</div></div>';
      if(s.id==='A')body='<div class="choices" role="group" aria-label="Soal '+q.number+'">'+q.options.map(o=>'<button type="button" class="choice '+(v===o.letter?'selected':'')+'" data-choice="'+o.letter+'" data-q="'+q.id+'" aria-pressed="'+(v===o.letter)+'"><span class="choice-letter">'+o.letter+'</span><span>'+esc(o.text)+'</span></button>').join('')+'</div>';
      if(s.id==='B')body='<label class="form-label" for="'+q.id+'">Jawaban</label><textarea id="'+q.id+'" data-q="'+q.id+'" maxlength="2000" rows="2" placeholder="Tulis kalimat baru…">'+esc(v)+'</textarea>';
      if(s.id==='C')body='<div class="two-fields"><div><label class="form-label" for="'+q.id+'-sentence">Sentence</label><textarea id="'+q.id+'-sentence" data-q="'+q.id+'" data-field="sentence" maxlength="2000" rows="2" placeholder="Susun kalimat…">'+esc(v.sentence||'')+'</textarea></div><div><label class="form-label" for="'+q.id+'-tense">'+esc(s.tenseLabel)+'</label><input type="text" id="'+q.id+'-tense" data-q="'+q.id+'" data-field="tense" maxlength="200" value="'+esc(v.tense||'')+'" placeholder="Nama tense"></div></div>';
      if(s.id==='D')body='<div class="story">'+q.paragraphs.map(p=>'<p>'+esc(p)+'</p>').join('')+'</div><label class="form-label" for="'+q.id+'">Your translation</label><textarea rows="14" data-q="'+q.id+'" id="'+q.id+'" maxlength="18000" placeholder="Tulis terjemahan cerita lengkap dalam bahasa Inggris…">'+esc(v)+'</textarea>';
      if(s.id==='E')body='<div class="choices" role="group" aria-label="Correct atau Incorrect">'+['C','I'].map(k=>'<button type="button" class="choice '+(v.status===k?'selected':'')+'" data-status="'+k+'" data-q="'+q.id+'" aria-pressed="'+(v.status===k)+'"><span class="choice-letter">'+k+'</span>'+ (k==='C'?'Correct':'Incorrect')+'</button>').join('')+'</div><div style="margin-top:12px" data-correction="'+q.id+'" '+(v.status!=='I'?'hidden':'')+'><label class="form-label" for="'+q.id+'-correction">Correction</label><textarea id="'+q.id+'-correction" data-q="'+q.id+'" data-field="correction" rows="2" maxlength="2000" placeholder="Tulis kalimat yang benar…">'+esc(v.correction||'')+'</textarea></div>';
      return '<article class="question" id="question-'+q.id+'">'+prompt+body+'</article>';
    }).join('');
    nav();
    if(timedOut)lock();
  }
  function changeSection(i){if(i<0||i>4||timedOut||submitting)return;sectionIndex=i;attempt.sectionIndex=i;saveLocal();render();window.scrollTo({top:0,behavior:'instant'});}
  $('#previous').addEventListener('click',()=>changeSection(sectionIndex-1));
  $('#next').addEventListener('click',()=>sectionIndex===4?submit(false):changeSection(sectionIndex+1));
  $('#submit-exam').addEventListener('click',()=>submit(false));
  $('#question-list').addEventListener('click',e=>{
    const b=e.target.closest('button[data-q]');if(!b||timedOut||submitting)return;
    const q=b.dataset.q;
    if(b.dataset.choice){attempt.answers[q]=b.dataset.choice;for(const el of $$('[data-choice][data-q="'+q+'"]')){const selected=el===b;el.classList.toggle('selected',selected);el.setAttribute('aria-pressed',String(selected));}}
    else if(b.dataset.status){attempt.answers[q]={...(attempt.answers[q]||{}),status:b.dataset.status};for(const el of $$('[data-status][data-q="'+q+'"]')){const selected=el===b;el.classList.toggle('selected',selected);el.setAttribute('aria-pressed',String(selected));} $('[data-correction="'+q+'"]').hidden=b.dataset.status!=='I';}
    else return;
    changed();
  });
  $('#question-list').addEventListener('input',e=>{
    const t=e.target;if(!t.dataset.q||timedOut||submitting)return;
    const q=t.dataset.q;
    if(t.dataset.field)attempt.answers[q]={...(attempt.answers[q]||{}),[t.dataset.field]:t.value};
    else attempt.answers[q]=t.value;
    changed();
  });
  function changed(){dirty=true;saveLocal();nav();$('#save-label').textContent='Draf lokal tersimpan';clearTimeout(debounce);debounce=setTimeout(sync,800);}
  async function sync(){
    if(!attempt?.deadline||attempt.submitted_at||submitting||syncPromise)return;
    // Snapshot ensures edits made during a network request are synced on the next pass.
    dirty=false;const snapshot=JSON.parse(JSON.stringify(attempt.answers));
    syncPromise=J.rpc('jago_sync',{p_id:attempt.id,p_token:attempt.token,p_answers:snapshot});
    try{
      const r=await syncPromise;if(r.server_now)offset=Date.parse(r.server_now)-Date.now();
      if(r.submitted_at){attempt.submitted_at=r.submitted_at;saveLocal();receipt();}
      else $('#save-label').textContent=r.saved?(J.demo?'Tersimpan di demo':'Tersinkron ke database'):'Waktu berakhir';
    }catch{dirty=true;$('#save-label').textContent='Offline · tersimpan lokal';}
    finally{syncPromise=null;if(dirty&&!submitting&&!timedOut){clearTimeout(debounce);debounce=setTimeout(sync,3000);}}
  }
  function lock(){for(const el of $$('#question-list button, #question-list input, #question-list textarea, #previous, #next, .section-tab'))el.disabled=true;}
  function tick(){
    if(!attempt?.deadline||attempt.submitted_at)return;
    const remaining=Math.max(0,Math.ceil((Date.parse(attempt.deadline)-Date.now()-offset)/1000));
    const min=Math.floor(remaining/60),sec=remaining%60;$('#clock').textContent=String(min).padStart(2,'0')+':'+String(sec).padStart(2,'0');$('#timer').classList.toggle('urgent',remaining<=300);
    if(remaining===0){timedOut=true;lock();if(!submitting&&Date.now()-lastRetry>7000)submit(true);}
    else if(remaining%25===0&&!submitting)sync();
  }
  async function submit(automatic){
    if(!attempt||submitting||attempt.submitted_at)return;
    const all=activeExam().sections.flatMap(s=>s.questions.map(q=>[s,q]));
    const incomplete=all.filter(([s,q])=>!J.filled(q,s.id,attempt.answers)).length;
    if(!automatic&&!timedOut&&!confirm((incomplete?incomplete+' soal belum lengkap. ':'')+'Kumpulkan ujian sekarang? Jawaban tidak dapat diubah setelah dikirim.'))return;
    submitting=true;lastRetry=Date.now();clearTimeout(debounce);saveLocal();lock();
    const b=$('#submit-exam');b.disabled=true;b.textContent='Mengirim…';setMessage('#exam-message','Sedang mengirim jawaban…','');
    try{if(syncPromise)try{await syncPromise;}catch{}const r=await J.rpc('jago_submit',{p_id:attempt.id,p_token:attempt.token,p_answers:attempt.answers});attempt.submitted_at=r.submitted_at;attempt.used_saved=r.used_saved;saveLocal();receipt();}
    catch(e){setMessage('#exam-message',J.failure(e)+(timedOut?' Waktu habis; sistem akan mencoba mengirim ulang.':' Jawaban tetap tersimpan di perangkat ini. Coba kumpulkan lagi.'));if(timedOut)lock();else render();}
    finally{submitting=false;b.disabled=false;b.textContent='Kumpulkan ujian';}
  }
  function receipt(){
    clearInterval(interval);clearTimeout(debounce);show('receipt');const url=J.feedbackUrl(attempt.token);$('#receipt-meta').textContent=attempt.student_name+' · '+attempt.class_name+' · '+J.fmt(attempt.submitted_at);$('#receipt-link').value=url;$('#open-result').href=url;$('#late-warning').hidden=!attempt.used_saved;
  }
  $('#copy-receipt').addEventListener('click',async()=>{const b=$('#copy-receipt');b.textContent=await J.copy($('#receipt-link').value)?'Link tersalin':'Salin secara manual';setTimeout(()=>b.textContent='Salin link',1800);});
  $('#new-exam').addEventListener('click',showWelcome);
  window.addEventListener('online',()=>{if(attempt?.deadline&&!attempt.submitted_at){if(timedOut)submit(true);else sync();}});
  document.addEventListener('visibilitychange',()=>{if(!document.hidden&&attempt?.deadline&&!attempt.submitted_at){tick();if(!timedOut)sync();}});
  if(attempt?.submitted_at)showWelcome();else if(attempt?.deadline)resumeExam();else showWelcome();
})();

}

if (document.body.dataset.page === "tutor") {
(() => {
  'use strict';
  const J=window.JAGO,{$,$$,esc}=J;
  J.banner();
  let records=[],selected=null,detail=null,review=null,dirty=false,saving=false;
  const message=(id,text,kind='error')=>{const el=$(id);if(!el)return;el.hidden=!text;el.className='message '+kind;el.textContent=text||'';};
  const max={A:24,B:20,C:16,D:20,E:20};
  function showLogin(){
    $('#login').hidden=false;$('#dashboard').hidden=true;$('#logout').hidden=true;
    if(J.demo){$('#login-fields').hidden=true;$('#email').required=false;$('#password').required=false;$('#login-description').textContent='Coba alur pemeriksaan di browser ini. Demo tidak memerlukan akun dan tidak menyinkronkan data antarperangkat.';$('#login-button').textContent='Buka dashboard demo';}
  }
  function showDashboard(){$('#login').hidden=true;$('#dashboard').hidden=false;$('#logout').hidden=false;}
  $('#login-form').addEventListener('submit',async e=>{
    e.preventDefault();const b=$('#login-button');b.disabled=true;message('#login-message','');
    try{await J.signIn($('#email').value.trim(),$('#password').value);$('#password').value='';showDashboard();await refresh();}
    catch(err){message('#login-message',J.failure(err));}
    finally{b.disabled=false;}
  });
  $('#logout').addEventListener('click',()=>{if(dirty&&!confirm('Perubahan penilaian belum disimpan. Keluar sekarang?'))return;J.signOut();records=[];selected=null;detail=null;review=null;dirty=false;showLogin();});
  async function refresh(){
    const b=$('#refresh-list');b.disabled=true;message('#list-message','');
    try{records=await J.rpc('jago_tutor_list',{},true);renderList();}
    catch(e){message('#list-message',J.failure(e));if(e.status===401||!J.getSession()){J.signOut();showLogin();message('#login-message','Sesi berakhir. Silakan login kembali.');}}
    finally{b.disabled=false;}
  }
  $('#refresh-list').addEventListener('click',refresh);['#search','#filter-class','#filter-status'].forEach(sel=>$(sel).addEventListener('input',renderList));
  function renderList(){
    const pending=records.filter(a=>a.submitted_at&&!a.published_at).length;
    $('#counts').textContent=records.length+' peserta · '+pending+' menunggu feedback · '+records.filter(a=>a.published_at).length+' terbit';
    const query=$('#search').value.trim().toLowerCase(),cls=$('#filter-class').value,st=$('#filter-status').value;
    const shown=records.filter(a=>(!cls||a.class_name===cls)&&(!st||J.status(a)===st)&&(!query||a.student_name.toLowerCase().includes(query)));
    $('#student-list').innerHTML=shown.length?shown.map(a=>'<button type="button" class="student-row '+(a.id===selected?'selected':'')+'" data-id="'+esc(a.id)+'"><strong>'+esc(a.student_name)+'</strong><small>'+esc(a.class_name)+' · '+esc(J.fmt(a.submitted_at||a.started_at))+'</small><div class="meta"><span class="pill '+(a.published_at?'green':a.submitted_at?'orange':'')+'">'+esc(J.label(J.status(a)))+'</span><small>'+(a.mc_score==null?'':('MC '+a.mc_score+'/24'))+'</small></div></button>').join(''):'<div class="empty-state">Belum ada ujian sesuai filter.</div>';
    $$('.student-row').forEach(b=>b.addEventListener('click',()=>openDetail(b.dataset.id)));
  }
  function editCheck(){return !dirty||confirm('Penilaian belum disimpan. Lanjutkan tanpa menyimpan?');}
  async function openDetail(id){
    if(!editCheck()||saving)return;selected=id;dirty=false;renderList();$('#review-panel').innerHTML='<div class="empty-state">Memuat jawaban siswa…</div>';
    try{const loaded=await J.rpc('jago_tutor_detail',{p_id:id},true);if(selected!==id)return;detail=loaded;review={scores:{...(detail.review?.scores||{})},comments:{...(detail.review?.comments||{})},overall:detail.review?.overall||''};if(detail.mc_score!=null)review.scores.A=detail.mc_score;renderDetail();}
    catch(e){$('#review-panel').innerHTML='<div class="message error">'+esc(J.failure(e))+'</div>';}
  }
  function renderDetail(){
    const a=detail,sections=window.EXAMS[a.class_name].sections;
    const head='<div class="detail-title"><div><h2>'+esc(a.student_name)+'</h2><span class="muted">'+esc(a.class_name)+' · '+esc(J.fmt(a.submitted_at||a.started_at))+'</span></div><span class="pill '+(a.published_at?'green':'orange')+'">'+esc(J.label(J.status(a)))+'</span></div>';
    if(!a.submitted_at){$('#review-panel').innerHTML=head+'<p class="muted">Ujian masih berjalan. Penilaian dapat dilakukan setelah siswa mengumpulkan ujian.</p><button class="btn secondary" id="reload-detail">Perbarui status</button>';$('#reload-detail').onclick=()=>openDetail(a.id);return;}
    let body='';
    for(const s of sections){
      const score=review.scores[s.id]??'',locked=s.id==='A'&&a.mc_score!=null;
      body+='<section class="grading-section"><div class="grading-head"><h3><span class="letter">'+s.id+'</span>'+esc(s.title)+'</h3><label class="grade-input"><input type="number" aria-label="Nilai '+esc(s.title)+'" data-score="'+s.id+'" min="0" max="'+s.points+'" step=".5" value="'+esc(score)+'" '+(locked?'readonly title="Skor pilihan ganda dihitung database"':'')+'><span>/ '+s.points+'</span></label></div><div class="grading-body">'+(s.id==='A'?'<p class="muted" style="margin-top:0">'+(locked?'Skor pilihan ganda dihitung otomatis oleh database.':'Mode demo: nilai pilihan ganda diisi manual.')+'</p>':'')+'<details class="answer-details"><summary>Lihat jawaban ('+s.questions.length+')</summary>'+s.questions.map(q=>renderAnswer(q,s,a)).join('')+'</details><label class="form-label" for="comment-'+s.id+'">Feedback bagian '+s.id+'</label><textarea id="comment-'+s.id+'" data-comment="'+s.id+'" maxlength="3000" rows="2" placeholder="Catatan, koreksi, atau saran…">'+esc(review.comments[s.id]||'')+'</textarea></div></section>';
    }
    const link=J.feedbackUrl(a.token);
    $('#review-panel').innerHTML=head+body+'<label class="form-label" for="overall">Feedback umum</label><textarea id="overall" maxlength="6000" rows="4" placeholder="Ringkasan kemampuan siswa dan saran perbaikan…">'+esc(review.overall)+'</textarea><div class="score-total"><span><b>Nilai akhir</b><br><span id="score-completion" class="muted"></span></span><strong id="total-score">0 / 100</strong></div><div class="form-row" style="margin-top:10px"><button id="save-draft" type="button" class="btn secondary">Simpan draft</button><button id="publish" type="button" class="btn accent">'+(a.published_at?'Terbitkan ulang':'Terbitkan feedback')+'</button></div><div id="review-message" class="message" hidden></div><div class="linkbox" style="margin-top:22px;border-top:1px solid var(--line);padding-top:18px"><label class="form-label" for="student-link">Link feedback pribadi</label><p class="muted" style="margin:0 0 8px">'+(a.published_at?'Feedback sudah dapat dibuka siswa. Jika diedit, terbitkan ulang untuk memperbarui.':'Link dapat dibagikan sekarang. Nilai dan feedback hanya terlihat setelah diterbitkan.')+'</p><div class="form-row"><input id="student-link" readonly value="'+esc(link)+'"><button id="copy-link" class="btn secondary" type="button">Salin link</button><a class="btn primary small" href="'+esc(link)+'" target="_blank" rel="noopener">Buka hasil</a></div></div>';
    $$('#review-panel input[data-score]').forEach(el=>el.addEventListener('input',()=>{review.scores[el.dataset.score]=el.value===''?null:Number(el.value);dirty=true;updateTotal();}));
    $$('#review-panel textarea[data-comment]').forEach(el=>el.addEventListener('input',()=>{review.comments[el.dataset.comment]=el.value;dirty=true;}));
    $('#overall').addEventListener('input',e=>{review.overall=e.target.value;dirty=true;});
    $('#save-draft').addEventListener('click',()=>save(false));$('#publish').addEventListener('click',()=>save(true));
    $('#copy-link').addEventListener('click',async()=>{const el=$('#copy-link');el.textContent=await J.copy($('#student-link').value)?'Link tersalin':'Salin manual';setTimeout(()=>{if(el.isConnected)el.textContent='Salin link';},1800);});
    updateTotal();
  }
  function renderAnswer(q,s,a){
    const value=J.values(q,s,a.answers||{});let text=s.id==='D'?q.title+'\n'+q.paragraphs.join('\n\n'):J.questionText(q,s);
    let evaluation='';
    if(s.id==='A'&&a.mc_key){const key=a.mc_key[q.number-1],correct=q.options.find(o=>o.letter===key);evaluation='<div class="'+(a.answers?.[q.id]===key?'right':'wrong')+'">Kunci: '+esc(key+'. '+(correct?.text||''))+'</div>';}
    return '<div class="answer-item"><div class="prompt">'+q.number+'. '+esc(text)+'</div><div class="student-answer">'+esc(value||'— Tidak dijawab')+'</div>'+evaluation+'</div>';
  }
  function updateTotal(){const filled=Object.keys(max).filter(k=>review.scores[k]!==''&&review.scores[k]!=null&&Number.isFinite(Number(review.scores[k])));const total=filled.reduce((sum,k)=>sum+Number(review.scores[k]),0);$('#total-score').textContent=total+' / 100';$('#score-completion').textContent=filled.length+' dari 5 nilai bagian terisi';}
  function validate(publish){
    for(const k of Object.keys(max)){
      const n=review.scores[k];if(n==null||n===''){if(publish)throw Error('Lengkapi nilai bagian '+k+'.');continue;}
      if(!Number.isFinite(n)||n<0||n>max[k]||n*2!==Math.trunc(n*2))throw Error('Nilai bagian '+k+' harus 0–'+max[k]+' dengan kelipatan 0,5.');
    }
    if(publish&&!review.overall.trim()&&!Object.values(review.comments).some(v=>v.trim()))throw Error('Isi feedback umum atau feedback bagian terlebih dahulu.');
  }
  async function save(publish){
    if(saving)return;message('#review-message','');
    try{validate(publish);}catch(e){message('#review-message',e.message);return;}
    if(publish&&!confirm('Terbitkan feedback ini? Siswa dapat melihat nilai dan catatan melalui link pribadi.'))return;
    saving=true;$('#save-draft').disabled=true;$('#publish').disabled=true;
    try{detail=await J.rpc('jago_tutor_save',{p_id:detail.id,p_review:review,p_publish:publish},true);dirty=false;review={scores:{...detail.review.scores},comments:{...detail.review.comments},overall:detail.review.overall||''};renderDetail();message('#review-message',publish?'Feedback berhasil diterbitkan. Salin link pribadi untuk siswa.':'Draft tersimpan. Belum mengubah feedback yang diterbitkan.','success');await refresh();}
    catch(e){message('#review-message',J.failure(e));}
    finally{saving=false;if($('#save-draft'))$('#save-draft').disabled=false;if($('#publish'))$('#publish').disabled=false;}
  }
  window.addEventListener('beforeunload',e=>{if(dirty){e.preventDefault();e.returnValue='';}});
  if(J.getSession()){showDashboard();refresh();}else showLogin();
})();

}

if (document.body.dataset.page === "feedback") {
(() => {
  'use strict';
  const J=window.JAGO,{$,esc}=J;J.banner();
  function readToken(s){const str=s.trim();if(/^[a-f0-9]{64}$/.test(str))return str;try{const u=new URL(str);return /^[a-f0-9]{64}$/.test(u.hash.slice(1))?u.hash.slice(1):'';}catch{return '';}}
  const token=readToken(location.hash.slice(1)), result=$('#result');
  function entry(error=''){
    const active=J.read(J.activeKey);const old=active?.submitted_at?J.feedbackUrl(active.token):'';
    result.innerHTML='<h1 style="margin-top:0">Buka feedback ujian</h1><p class="muted">Masukkan link pribadi yang diberikan setelah ujian atau oleh tutor.</p>'+(error?'<div class="message error">'+esc(error)+'</div>':'')+'<form id="token-form" class="form-row"><div class="field"><label for="token-input">Link atau kode feedback</label><input id="token-input" required type="text" placeholder="Tempel link feedback" autocomplete="off"></div><button class="btn primary" type="submit">Buka hasil</button></form>'+(old?'<p><a class="btn secondary small" href="'+esc(old)+'">Buka link hasil ujian sebelumnya</a></p>':'');
    $('#token-form').addEventListener('submit',e=>{e.preventDefault();const t=readToken($('#token-input').value);if(!t){entry('Link atau kode tidak valid. Periksa kembali link dari tutor.');return;}location.hash=t;});
  }
  async function load(t){
    if(!t){entry();return;}
    result.innerHTML='<div class="empty-state">Memuat hasil ujian…</div>';
    try{
      const r=await J.rpc('jago_feedback',{p_token:t});
      if(r.status==='not_found'){entry('Link tidak ditemukan. Pastikan link lengkap dan benar.');return;}
      if(r.status!=='published'){
        result.innerHTML='<div class="receipt" style="margin:15px auto"><div class="bigmark" style="background:#fff2e6;color:#e46512">◷</div><h1>'+ (r.status==='in_progress'?'Ujian masih berjalan':'Menunggu feedback tutor')+'</h1><p class="muted">'+esc(r.student_name)+' · '+esc(r.class_name)+'</p><p>'+ (r.status==='in_progress'?'Feedback hanya tersedia setelah ujian dikumpulkan dan diperiksa.':'Ujian telah diterima. Nilai dan catatan akan muncul setelah tutor menerbitkan feedback.')+'</p><button class="btn primary" id="check-again">Periksa kembali</button></div>';
        $('#check-again').onclick=()=>load(t);return;
      }
      const review=r.review||{},sections=window.EXAMS[r.class_name]?.sections||[],scores=review.scores||{};
      const total=sections.reduce((sum,s)=>sum+Number(scores[s.id]||0),0);
      result.innerHTML='<div class="score-hero"><div><small>HASIL UJIAN GRAMMAR</small><h1>'+esc(r.student_name)+'</h1><small>'+esc(r.class_name)+' · '+esc(J.fmt(r.published_at))+'</small></div><div class="big-score">'+total+'<small> / 100</small></div></div><h2 class="section-title">Nilai per bagian</h2>'+sections.map(s=>'<div class="result-section"><h3>'+s.id+'. '+esc(s.title)+'</h3><strong>'+esc(scores[s.id]??'—')+' / '+s.points+'</strong>'+(review.comments?.[s.id]?'<p>'+esc(review.comments[s.id])+'</p>':'')+'</div>').join('')+'<h2 class="section-title" style="margin-top:20px">Feedback tutor</h2><div class="story result-comment">'+esc(review.overall||'Lihat catatan pada masing-masing bagian.')+'</div><button class="btn secondary" id="check-again">Perbarui hasil</button><p class="muted">Link ini bersifat pribadi. Bagikan hanya kepada orang yang kamu izinkan melihat hasil ujian.</p>';
      $('#check-again').onclick=()=>load(t);
    }catch(e){result.innerHTML='<div class="message error">'+esc(J.failure(e))+'</div><button class="btn primary" id="check-again" style="margin-top:14px">Coba lagi</button>';$('#check-again').onclick=()=>load(t);}
  }
  window.addEventListener('hashchange',()=>load(readToken(location.hash.slice(1))));
  load(token);
})();

}



