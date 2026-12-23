(function (global) {
  "use strict";

  var DATA = {"en":{"pallet":{"m3":2,"kg":300},"presets":[{"code":"room1","label":"1-bedroom apartment","m3":4,"hint":"≈20 boxes: bedroom, kitchen, clothes, shoes, stationery"},{"code":"room2","label":"2-bedroom apartment","m3":6,"hint":"≈40–50 boxes + appliances (TVs, monitors)"},{"code":"room3","label":"3-bedroom apartment","m3":8,"hint":"≈50–60 boxes + appliances, chairs, folding table"},{"code":"studio","label":"Studio / room","m3":2,"hint":"≈20 boxes"},{"code":"house","label":"Country house","m3":12,"hint":"≈70–80 boxes + appliances, furniture, 2 bikes"}],"items":[{"code":"box_std","label":"Standard box (60×40×40 cm)","m3":0.1},{"code":"box_books","label":"Box of books (40×30×30, 18–20 kg)","m3":0.04},{"code":"bike_adult","label":"Adult bicycle","m3":0.5},{"code":"bike_kids","label":"Children’s bicycle","m3":0.4},{"code":"sofa","label":"Sofa","m3":1.5},{"code":"wardrobe","label":"Wardrobe","m3":1},{"code":"bed","label":"Bed","m3":2},{"code":"table","label":"Table / desk","m3":0.5},{"code":"chairs","label":"Chairs","m3":0.2},{"code":"tv","label":"TV","m3":0.1},{"code":"washer","label":"Washing machine","m3":0.7},{"code":"fridge","label":"Refrigerator","m3":1.5},{"code":"dishwasher","label":"Dishwasher","m3":0.7}],"countries":[{"code":"am","name":"Armenia","acc":"Armenia","transit":""},{"code":"at","name":"Austria","acc":"Austria","transit":"4–6 weeks"},{"code":"be","name":"Belgium","acc":"Belgium","transit":"4–6 weeks"},{"code":"bg","name":"Bulgaria","acc":"Bulgaria","transit":"4–6 weeks"},{"code":"hr","name":"Croatia","acc":"Croatia","transit":"4–6 weeks"},{"code":"cy","name":"Cyprus","acc":"Cyprus","transit":"6–8 weeks"},{"code":"cz","name":"Czechia","acc":"Czechia","transit":"4–6 weeks"},{"code":"dk","name":"Denmark","acc":"Denmark","transit":"4–6 weeks"},{"code":"ee","name":"Estonia","acc":"Estonia","transit":"~1 month"},{"code":"fi","name":"Finland","acc":"Finland","transit":"4–6 weeks"},{"code":"fr","name":"France","acc":"France","transit":"4–6 weeks"},{"code":"ge","name":"Georgia","acc":"Georgia","transit":"4–6 weeks"},{"code":"de","name":"Germany","acc":"Germany","transit":"4–6 weeks"},{"code":"gr","name":"Greece","acc":"Greece","transit":"4–6 weeks"},{"code":"hu","name":"Hungary","acc":"Hungary","transit":"4–6 weeks"},{"code":"ie","name":"Ireland","acc":"Ireland","transit":"4–6 weeks"},{"code":"il","name":"Israel","acc":"Israel","transit":"air 1–2 weeks · sea 2–3 months"},{"code":"it","name":"Italy","acc":"Italy","transit":"4–6 weeks"},{"code":"kz","name":"Kazakhstan","acc":"Kazakhstan","transit":"6–8 weeks"},{"code":"lv","name":"Latvia","acc":"Latvia","transit":"~1 month"},{"code":"lt","name":"Lithuania","acc":"Lithuania","transit":"~1 month"},{"code":"lu","name":"Luxembourg","acc":"Luxembourg","transit":"4–6 weeks"},{"code":"mt","name":"Malta","acc":"Malta","transit":""},{"code":"me","name":"Montenegro","acc":"Montenegro","transit":"4–8 weeks"},{"code":"nl","name":"Netherlands","acc":"Netherlands","transit":"4–6 weeks"},{"code":"pl","name":"Poland","acc":"Poland","transit":"4–6 weeks"},{"code":"pt","name":"Portugal","acc":"Portugal","transit":"4–6 weeks"},{"code":"ro","name":"Romania","acc":"Romania","transit":"4–6 weeks"},{"code":"ru","name":"Russia","acc":"Russia","transit":"6–8 weeks"},{"code":"rs","name":"Serbia","acc":"Serbia","transit":"4–8 weeks"},{"code":"sk","name":"Slovakia","acc":"Slovakia","transit":"4–6 weeks"},{"code":"si","name":"Slovenia","acc":"Slovenia","transit":"4–6 weeks"},{"code":"es","name":"Spain","acc":"Spain","transit":"4–6 weeks"},{"code":"se","name":"Sweden","acc":"Sweden","transit":"4–6 weeks"},{"code":"ae","name":"UAE","acc":"UAE","transit":""},{"code":"uk","name":"United Kingdom","acc":"United Kingdom","transit":"5–7 weeks (road)"},{"code":"us","name":"USA","acc":"USA","transit":"air 1–2 weeks · sea 2–3 months"}],"price_grid":{"rows":[{"key":"room","label":"Studio / room","m3":2,"pallets":1,"prices":{"cy":2390,"it":2320,"es":2340,"de":2240,"at":2390,"bg":2210,"lt":2140,"ee":2140,"lv":2140,"fr":2290,"pt":2340,"gr":2330,"fi":2340,"se":2340,"dk":2290,"nl":2390,"be":2290,"lu":2440,"ie":2290,"cz":2390,"sk":2240,"si":2240,"hr":2340,"hu":2290,"pl":2190,"ro":2290,"uk":2440,"ge":600,"rs":2590,"me":2590}},{"key":"flat1","label":"1-bedroom apartment","m3":4,"pallets":2,"prices":{"cy":3180,"it":3050,"es":3070,"de":2970,"at":3120,"bg":2940,"lt":2770,"ee":2770,"lv":2770,"fr":3020,"pt":3070,"gr":3060,"fi":3070,"se":3070,"dk":3020,"nl":3120,"be":3020,"lu":3170,"ie":3020,"cz":3120,"sk":2970,"si":2970,"hr":3070,"hu":3020,"pl":2820,"ro":2920,"uk":3170,"rs":3510,"me":3510}},{"key":"flat2","label":"2-bedroom apartment","m3":6,"pallets":3,"prices":{"cy":3970,"it":3780,"es":3800,"de":3700,"at":3850,"bg":3670,"lt":3400,"ee":3400,"lv":3400,"fr":3750,"pt":3800,"gr":3790,"fi":3800,"se":3800,"dk":3750,"nl":3850,"be":3750,"lu":3900,"ie":3750,"cz":3850,"sk":3700,"si":3700,"hr":3800,"hu":3750,"pl":3450,"ro":3550,"uk":3900,"rs":4430,"me":4430}},{"key":"flat3","label":"3-bedroom apartment","m3":8,"pallets":4,"prices":{"cy":4760,"it":4510,"es":4530,"de":4430,"at":4580,"bg":4400,"lt":4030,"ee":4030,"lv":4030,"fr":4480,"pt":4530,"gr":4520,"fi":4530,"se":4530,"dk":4480,"nl":4580,"be":4480,"lu":4630,"ie":4480,"cz":4580,"sk":4430,"si":4430,"hr":4530,"hu":4480,"pl":4080,"ro":4180,"uk":4630,"rs":5350,"me":5350}},{"key":"house","label":"Country house","m3":12,"pallets":6,"prices":{"cy":6260,"it":5990,"es":6010,"de":5910,"at":6060,"bg":5880,"lt":5510,"ee":5510,"lv":5510,"fr":5960,"pt":6010,"gr":6000,"fi":6010,"se":6010,"dk":5960,"nl":6060,"be":5960,"lu":6110,"ie":5960,"cz":6060,"sk":5910,"si":5910,"hr":6010,"hu":5960,"pl":5560,"ro":5660,"uk":6110,"rs":6830,"me":6830}}],"country_grid":{"cy":"cy","it":"it","es":"es","de":"de","at":"at","bg":"bg","lt":"lt","il":"il","us":"us","ee":"ee","lv":"lv","fr":"fr","pt":"pt","gr":"gr","fi":"fi","se":"se","dk":"dk","nl":"nl","be":"be","lu":"lu","ie":"ie","cz":"cz","sk":"sk","si":"si","hr":"hr","hu":"hu","pl":"pl","ro":"ro","uk":"uk","ge":"ge","rs":"rs","me":"me","am":"am","ae":"ae","kz":"kz","ru":"ru","mt":"mt","eu_other":"eu_other","non_eu_other":"non_eu_other"}},"preselect":""},"ru":{"pallet":{"m3":2,"kg":300},"presets":[{"code":"room1","label":"1-комнатная квартира","m3":4,"hint":"≈20 коробок: спальня, кухня, одежда, обувь, канцелярия"},{"code":"room2","label":"2-комнатная квартира","m3":6,"hint":"≈40–50 коробок + техника (телики, мониторы)"},{"code":"room3","label":"3-комнатная квартира","m3":8,"hint":"≈50–60 коробок + техника, стул, разборный стол"},{"code":"studio","label":"Студия / комната","m3":2,"hint":"≈20 коробок"},{"code":"house","label":"Загородный дом","m3":12,"hint":"≈70–80 коробок + техника, мебель, 2 велика"}],"items":[{"code":"box_std","label":"Коробка стандартная (60×40×40)","m3":0.1},{"code":"box_books","label":"Коробка с книгами (40×30×30, 18–20 кг)","m3":0.04},{"code":"bike_adult","label":"Велосипед взрослый","m3":0.5},{"code":"bike_kids","label":"Велосипед детский","m3":0.4},{"code":"sofa","label":"Диван","m3":1.5},{"code":"wardrobe","label":"Шкаф","m3":1},{"code":"bed","label":"Кровать","m3":2},{"code":"table","label":"Стол / письменный","m3":0.5},{"code":"chairs","label":"Стулья","m3":0.2},{"code":"tv","label":"Телевизор","m3":0.1},{"code":"washer","label":"Стиральная машина","m3":0.7},{"code":"fridge","label":"Холодильник","m3":1.5},{"code":"dishwasher","label":"Посудомоечная машина","m3":0.7}],"countries":[{"code":"at","name":"Австрия","acc":"Австрию","transit":"4–6 недель"},{"code":"am","name":"Армения","acc":"Армению","transit":""},{"code":"be","name":"Бельгия","acc":"Бельгию","transit":"4–6 недель"},{"code":"bg","name":"Болгария","acc":"Болгарию","transit":"4–6 недель"},{"code":"uk","name":"Великобритания","acc":"Великобританию","transit":"5–7 недель (фура)"},{"code":"hu","name":"Венгрия","acc":"Венгрию","transit":"4–6 недель"},{"code":"de","name":"Германия","acc":"Германию","transit":"4–6 недель"},{"code":"gr","name":"Греция","acc":"Грецию","transit":"4–6 недель"},{"code":"ge","name":"Грузия","acc":"Грузию","transit":"4–6 недель"},{"code":"dk","name":"Дания","acc":"Данию","transit":"4–6 недель"},{"code":"il","name":"Израиль","acc":"Израиль","transit":"авиа 1–2 недели · море 2–3 месяца"},{"code":"ie","name":"Ирландия","acc":"Ирландию","transit":"4–6 недель"},{"code":"es","name":"Испания","acc":"Испанию","transit":"4–6 недель"},{"code":"it","name":"Италия","acc":"Италию","transit":"4–6 недель"},{"code":"kz","name":"Казахстан","acc":"Казахстан","transit":"6–8 недель"},{"code":"cy","name":"Кипр","acc":"Кипр","transit":"6–8 недель"},{"code":"lv","name":"Латвия","acc":"Латвию","transit":"~1 месяц"},{"code":"lt","name":"Литва","acc":"Литву","transit":"~1 месяц"},{"code":"lu","name":"Люксембург","acc":"Люксембург","transit":"4–6 недель"},{"code":"mt","name":"Мальта","acc":"Мальту","transit":""},{"code":"nl","name":"Нидерланды","acc":"Нидерланды","transit":"4–6 недель"},{"code":"ae","name":"ОАЭ","acc":"ОАЭ","transit":""},{"code":"pl","name":"Польша","acc":"Польшу","transit":"4–6 недель"},{"code":"pt","name":"Португалия","acc":"Португалию","transit":"4–6 недель"},{"code":"ru","name":"Россия","acc":"Россию","transit":"6–8 недель"},{"code":"ro","name":"Румыния","acc":"Румынию","transit":"4–6 недель"},{"code":"us","name":"США","acc":"США","transit":"авиа 1–2 недели · море 2–3 месяца"},{"code":"rs","name":"Сербия","acc":"Сербию","transit":"4–8 недель"},{"code":"sk","name":"Словакия","acc":"Словакию","transit":"4–6 недель"},{"code":"si","name":"Словения","acc":"Словению","transit":"4–6 недель"},{"code":"fi","name":"Финляндия","acc":"Финляндию","transit":"4–6 недель"},{"code":"fr","name":"Франция","acc":"Францию","transit":"4–6 недель"},{"code":"hr","name":"Хорватия","acc":"Хорватию","transit":"4–6 недель"},{"code":"me","name":"Черногория","acc":"Черногорию","transit":"4–8 недель"},{"code":"cz","name":"Чехия","acc":"Чехию","transit":"4–6 недель"},{"code":"se","name":"Швеция","acc":"Швецию","transit":"4–6 недель"},{"code":"ee","name":"Эстония","acc":"Эстонию","transit":"~1 месяц"}],"price_grid":{"rows":[{"key":"room","label":"Студия / комната","m3":2,"pallets":1,"prices":{"cy":2390,"it":2320,"es":2340,"de":2240,"at":2390,"bg":2210,"lt":2140,"ee":2140,"lv":2140,"fr":2290,"pt":2340,"gr":2330,"fi":2340,"se":2340,"dk":2290,"nl":2390,"be":2290,"lu":2440,"ie":2290,"cz":2390,"sk":2240,"si":2240,"hr":2340,"hu":2290,"pl":2190,"ro":2290,"uk":2440,"ge":600,"rs":2590,"me":2590}},{"key":"flat1","label":"1-комнатная квартира","m3":4,"pallets":2,"prices":{"cy":3180,"it":3050,"es":3070,"de":2970,"at":3120,"bg":2940,"lt":2770,"ee":2770,"lv":2770,"fr":3020,"pt":3070,"gr":3060,"fi":3070,"se":3070,"dk":3020,"nl":3120,"be":3020,"lu":3170,"ie":3020,"cz":3120,"sk":2970,"si":2970,"hr":3070,"hu":3020,"pl":2820,"ro":2920,"uk":3170,"rs":3510,"me":3510}},{"key":"flat2","label":"2-комнатная квартира","m3":6,"pallets":3,"prices":{"cy":3970,"it":3780,"es":3800,"de":3700,"at":3850,"bg":3670,"lt":3400,"ee":3400,"lv":3400,"fr":3750,"pt":3800,"gr":3790,"fi":3800,"se":3800,"dk":3750,"nl":3850,"be":3750,"lu":3900,"ie":3750,"cz":3850,"sk":3700,"si":3700,"hr":3800,"hu":3750,"pl":3450,"ro":3550,"uk":3900,"rs":4430,"me":4430}},{"key":"flat3","label":"3-комнатная квартира","m3":8,"pallets":4,"prices":{"cy":4760,"it":4510,"es":4530,"de":4430,"at":4580,"bg":4400,"lt":4030,"ee":4030,"lv":4030,"fr":4480,"pt":4530,"gr":4520,"fi":4530,"se":4530,"dk":4480,"nl":4580,"be":4480,"lu":4630,"ie":4480,"cz":4580,"sk":4430,"si":4430,"hr":4530,"hu":4480,"pl":4080,"ro":4180,"uk":4630,"rs":5350,"me":5350}},{"key":"house","label":"Загородный дом","m3":12,"pallets":6,"prices":{"cy":6260,"it":5990,"es":6010,"de":5910,"at":6060,"bg":5880,"lt":5510,"ee":5510,"lv":5510,"fr":5960,"pt":6010,"gr":6000,"fi":6010,"se":6010,"dk":5960,"nl":6060,"be":5960,"lu":6110,"ie":5960,"cz":6060,"sk":5910,"si":5910,"hr":6010,"hu":5960,"pl":5560,"ro":5660,"uk":6110,"rs":6830,"me":6830}}],"country_grid":{"cy":"cy","it":"it","es":"es","de":"de","at":"at","bg":"bg","lt":"lt","il":"il","us":"us","ee":"ee","lv":"lv","fr":"fr","pt":"pt","gr":"gr","fi":"fi","se":"se","dk":"dk","nl":"nl","be":"be","lu":"lu","ie":"ie","cz":"cz","sk":"sk","si":"si","hr":"hr","hu":"hu","pl":"pl","ro":"ro","uk":"uk","ge":"ge","rs":"rs","me":"me","am":"am","ae":"ae","kz":"kz","ru":"ru","mt":"mt","eu_other":"eu_other","non_eu_other":"non_eu_other"}},"preselect":""}};
  var VERSION = "1.0.0";

  var T = {
    en: {
      title: "Moving volume calculator",
      sub: "Estimate your volume, pallets and indicative 'from' cost in 30 seconds.",
      countryLabel: "Destination country",
      selectCountry: "— Select country —",
      modeQuestion: "What are we calculating?",
      modeHome: "An entire home",
      modeItems: "A set of items",
      presetQuestion: "Which home is moving?",
      itemsQuestion: "What is going? Tick the quantities:",
      manualLabel: "Or add volume manually, m³:",
      less: "Less",
      more: "More",
      totalVolume: "Total volume",
      pallets: "Pallets",
      perPallet: "1 pallet up to",
      transit: "Transit time",
      costFrom: "Cost: from",
      onRequest: "On request",
      note: "Prices are indicative “from” rates for shipping from Russia, not a public offer. Exact quote is fixed in the contract before dispatch.",
      cta: "Get an exact quote",
      credit: "Powered by WeMove",
      m3unit: "m³"
    },
    ru: {
      title: "Калькулятор объёма переезда",
      sub: "Оцените объём вещей, число паллет и ориентир цены «от» за 30 секунд.",
      countryLabel: "Страна назначения",
      selectCountry: "— Выберите страну —",
      modeQuestion: "Что считаем?",
      modeHome: "Жильё целиком",
      modeItems: "Набор вещей",
      presetQuestion: "Какое жильё переезжает?",
      itemsQuestion: "Что везём? Отметьте количество:",
      manualLabel: "Или укажите объём вручную, м³:",
      less: "Меньше",
      more: "Больше",
      totalVolume: "Общий объём",
      pallets: "Паллеты",
      perPallet: "1 паллета до",
      transit: "Срок в пути",
      costFrom: "Стоимость: от",
      onRequest: "По запросу",
      note: "Цены «от» — ориентир для отправок из России, не публичная оферта. Точная смета фиксируется в договоре до отгрузки.",
      cta: "Получить точную смету",
      credit: "Рассчитано WeMove",
      m3unit: "м³"
    }
  };

  var CSS = [
    ".wmc-root{--wmc-red:#FF5043;--wmc-red-dark:#D63A2F;--wmc-bg:#F4F1F1;--wmc-black:#0B0B0B;--wmc-soft:#57504D;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Arial,sans-serif;color:var(--wmc-black);background:#fff;border:1px solid rgba(11,11,11,.09);border-radius:16px;padding:22px;max-width:720px;box-sizing:border-box;line-height:1.45}",
    ".wmc-root *,.wmc-root *::before,.wmc-root *::after{box-sizing:border-box}",
    ".wmc-title{margin:0 0 4px;font-size:22px;font-weight:800;letter-spacing:-.02em}",
    ".wmc-sub{margin:0 0 16px;font-size:14px;color:var(--wmc-soft)}",
    ".wmc-label{display:block;font-size:13px;font-weight:600;color:var(--wmc-soft);margin:14px 0 8px}",
    ".wmc-select,.wmc-input{width:100%;padding:11px 12px;border:1px solid rgba(11,11,11,.16);border-radius:12px;font-size:15px;background:#fff;color:var(--wmc-black);font-family:inherit}",
    ".wmc-chips{display:flex;flex-wrap:wrap;gap:8px}",
    ".wmc-chip{border:1px solid rgba(11,11,11,.14);background:var(--wmc-bg);color:var(--wmc-black);border-radius:999px;padding:9px 15px;font-size:14px;font-weight:600;cursor:pointer;font-family:inherit;transition:all .15s}",
    ".wmc-chip:hover{border-color:var(--wmc-red)}",
    ".wmc-chip.on{background:var(--wmc-red);border-color:var(--wmc-red);color:#fff}",
    ".wmc-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:8px;margin-top:4px}",
    ".wmc-item{display:flex;align-items:center;justify-content:space-between;gap:8px;background:#fafafa;border:1px solid rgba(11,11,11,.08);border-radius:12px;padding:8px 10px;font-size:13.5px}",
    ".wmc-item-name{flex:1}",
    ".wmc-stepper{display:flex;align-items:center;gap:8px}",
    ".wmc-stepper button{width:28px;height:28px;border-radius:8px;border:1px solid rgba(11,11,11,.15);background:#fff;font-size:17px;line-height:1;cursor:pointer;color:var(--wmc-black);font-weight:700}",
    ".wmc-stepper button:hover{border-color:var(--wmc-red);color:var(--wmc-red)}",
    ".wmc-stepper b{min-width:18px;text-align:center;font-size:14px}",
    ".wmc-res{margin-top:18px;background:var(--wmc-bg);border-radius:12px;padding:16px;border-left:4px solid var(--wmc-red)}",
    ".wmc-stats{display:flex;flex-wrap:wrap;gap:10px 22px;font-size:14.5px;margin-bottom:10px}",
    ".wmc-stats b{color:var(--wmc-red);font-size:18px}",
    ".wmc-muted{font-size:12.5px;color:var(--wmc-soft)}",
    ".wmc-note{font-size:12px;color:var(--wmc-soft);margin:8px 0 14px}",
    ".wmc-btn{display:inline-block;text-decoration:none;color:#fff;font-weight:700;font-size:15px;padding:13px 22px;border-radius:12px;background:radial-gradient(circle at 32% 26%,#FF8A7E 0%,#FF5043 58%,#D63A2F 100%);box-shadow:0 10px 24px rgba(214,58,47,.28);transition:transform .15s}",
    ".wmc-btn:hover{transform:translateY(-1px)}",
    ".wmc-credit{display:block;margin-top:12px;font-size:11.5px;color:var(--wmc-soft);text-decoration:none}",
    ".wmc-credit:hover{text-decoration:underline}"
  ].join("\n");

  var styleAdded = false;
  function ensureStyle(doc) {
    if (styleAdded && doc.getElementById("wmc-styles")) return;
    var s = doc.createElement("style");
    s.id = "wmc-styles";
    s.textContent = CSS;
    (doc.head || doc.body).appendChild(s);
    styleAdded = true;
  }

  function el(doc, tag, cls, text) {
    var e = doc.createElement(tag);
    if (cls) e.className = cls;
    if (text !== undefined) e.textContent = text;
    return e;
  }

  function buildCtaUrl(base, lang, countryCode, m3, pallets) {
    var u = base || (lang === "ru" ? "https://wemove.best/" : "https://wemove.best/en/");
    u += (u.indexOf("?") === -1 ? "?" : "&") + "utm_source=calculator_widget&utm_medium=embed&utm_campaign=github_calculator";
    if (countryCode) u += "&to=" + encodeURIComponent(countryCode);
    u += "&m3=" + encodeURIComponent(m3) + "&pallets=" + encodeURIComponent(pallets);
    return u;
  }

  function mount(target, options) {
    var opts = options || {};
    var rootEl = typeof target === "string" ? document.querySelector(target) : target;
    if (!rootEl) throw new Error("WeMoveCalculator: target element not found");
    ensureStyle(rootEl.ownerDocument || document);
    var doc = rootEl.ownerDocument || document;
    var lang = opts.lang === "ru" ? "ru" : "en";
    var t = T[lang];
    var CALC = DATA[lang];
    var state = { country: opts.country || CALC.preselect || "", mode: "", preset: -1, counts: {}, manual: 0 };

    function calcCountry() {
      for (var i = 0; i < CALC.countries.length; i++) if (CALC.countries[i].code === state.country) return CALC.countries[i];
      return null;
    }

    function totalM3() {
      if (state.mode === "home" && state.preset >= 0) return CALC.presets[state.preset].m3;
      if (state.mode === "items") {
        var s = state.manual || 0;
        CALC.items.forEach(function (it) { s += (state.counts[it.code] || 0) * it.m3; });
        return Math.round(s * 100) / 100;
      }
      return 0;
    }

    function calcRowFromGrid(total) {
      var G = CALC.price_grid;
      if (!G || !G.rows || !G.rows.length) return null;
      var gc = (G.country_grid && G.country_grid[state.country]) ? G.country_grid[state.country] : state.country;
      var n = (state.mode === "home") ? G.rows.length : G.rows.length - 1;
      for (var i = 0; i < n; i++) {
        var r = G.rows[i];
        var hit = (state.mode === "home") ? (r.m3 === total) : (total <= r.m3);
        if (hit) return { row: r, price: (r.prices && r.prices[gc]) ? r.prices[gc] : 0 };
      }
      return null;
    }

    function fmtNum(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, " "); }

    var wrap = el(doc, "div", "wmc-root");
    wrap.setAttribute("data-wmc-version", VERSION);
    wrap.appendChild(el(doc, "div", "wmc-title", opts.title || t.title));
    wrap.appendChild(el(doc, "p", "wmc-sub", t.sub));

    if (!opts.hideCountry) {
      wrap.appendChild(el(doc, "label", "wmc-label", t.countryLabel));
      var sel = el(doc, "select", "wmc-select");
      var opt0 = el(doc, "option", "", t.selectCountry);
      opt0.value = "";
      sel.appendChild(opt0);
      CALC.countries.forEach(function (c) {
        var o = el(doc, "option", "", c.name);
        o.value = c.code;
        sel.appendChild(o);
      });
      sel.value = state.country;
      sel.addEventListener("change", function () { state.country = sel.value; render(); });
      wrap.appendChild(sel);
    }

    wrap.appendChild(el(doc, "div", "wmc-label", t.modeQuestion));
    var modeChips = el(doc, "div", "wmc-chips");
    var bHome = el(doc, "button", "wmc-chip", t.modeHome);
    bHome.type = "button";
    var bItems = el(doc, "button", "wmc-chip", t.modeItems);
    bItems.type = "button";
    bHome.addEventListener("click", function () { state.mode = "home"; render(); });
    bItems.addEventListener("click", function () { state.mode = "items"; render(); });
    modeChips.appendChild(bHome); modeChips.appendChild(bItems);
    wrap.appendChild(modeChips);

    var dynamic = el(doc, "div");
    wrap.appendChild(dynamic);

    var resBox = el(doc, "div", "wmc-res");
    wrap.appendChild(resBox);

    if (opts.showCredit !== false) {
      var cr = el(doc, "a", "wmc-credit", t.credit + " → wemove.best");
      cr.href = "https://wemove.best/" + (lang === "en" ? "en/" : "") + "?utm_source=calculator_widget&utm_medium=credit&utm_campaign=github_calculator";
      cr.target = "_blank";
      cr.rel = "noopener";
      wrap.appendChild(cr);
    }

    function render() {
      bHome.classList.toggle("on", state.mode === "home");
      bItems.classList.toggle("on", state.mode === "items");
      dynamic.innerHTML = "";
      resBox.style.display = "none";
      resBox.innerHTML = "";

      if (state.mode === "home") {
        dynamic.appendChild(el(doc, "div", "wmc-label", t.presetQuestion));
        var chips = el(doc, "div", "wmc-chips");
        CALC.presets.forEach(function (p, idx) {
          var b = el(doc, "button", "wmc-chip" + (state.preset === idx ? " on" : ""), p.label);
          b.type = "button";
          b.title = p.hint || "";
          b.addEventListener("click", function () { state.preset = idx; render(); });
          chips.appendChild(b);
        });
        dynamic.appendChild(chips);
      } else if (state.mode === "items") {
        dynamic.appendChild(el(doc, "div", "wmc-label", t.itemsQuestion));
        var grid = el(doc, "div", "wmc-grid");
        CALC.items.forEach(function (it) {
          var row = el(doc, "div", "wmc-item");
          var name = el(doc, "span", "wmc-item-name", it.label);
          name.title = it.m3 + " " + t.m3unit;
          var st = el(doc, "span", "wmc-stepper");
          var minus = el(doc, "button", "", "−"); minus.type = "button"; minus.setAttribute("aria-label", t.less);
          var num = el(doc, "b", "", String(state.counts[it.code] || 0));
          var plus = el(doc, "button", "", "+"); plus.type = "button"; plus.setAttribute("aria-label", t.more);
          minus.addEventListener("click", function () {
            var n = Math.max(0, (state.counts[it.code] || 0) - 1);
            state.counts[it.code] = n; num.textContent = String(n); updateRes();
          });
          plus.addEventListener("click", function () {
            var n = (state.counts[it.code] || 0) + 1;
            state.counts[it.code] = n; num.textContent = String(n); updateRes();
          });
          st.appendChild(minus); st.appendChild(num); st.appendChild(plus);
          row.appendChild(name); row.appendChild(st);
          grid.appendChild(row);
        });
        dynamic.appendChild(grid);
        var mLbl = el(doc, "label", "wmc-label", t.manualLabel);
        var mInp = el(doc, "input", "wmc-input");
        mInp.type = "number"; mInp.min = "0"; mInp.step = "0.1"; mInp.placeholder = "0";
        if (state.manual) mInp.value = state.manual;
        mInp.addEventListener("input", function () {
          state.manual = Math.max(0, parseFloat(mInp.value) || 0);
          updateRes();
        });
        dynamic.appendChild(mLbl);
        dynamic.appendChild(mInp);
      }
      updateRes();
    }

    function updateRes() {
      var c = calcCountry();
      var total = totalM3();
      if (!c || total <= 0) { resBox.style.display = "none"; return; }
      resBox.style.display = "block";
      resBox.innerHTML = "";
      var hit = (state.mode === "home") ? calcRowFromGrid(total) : null;
      var pallets = (hit && hit.row.pallets) ? hit.row.pallets : Math.max(1, Math.ceil(total / CALC.pallet.m3));

      var stats = el(doc, "div", "wmc-stats");
      var s1 = el(doc, "span");
      s1.textContent = t.totalVolume + ": ";
      var b1 = el(doc, "b", "", total + " " + t.m3unit);
      s1.appendChild(b1);
      var s2 = el(doc, "span");
      s2.textContent = t.pallets + ": ";
      s2.appendChild(el(doc, "b", "", String(pallets)));
      var s3 = el(doc, "span", "wmc-muted", t.perPallet + " " + CALC.pallet.m3 + " " + t.m3unit + " / " + CALC.pallet.kg + " kg");
      stats.appendChild(s1); stats.appendChild(s2); stats.appendChild(s3);
      resBox.appendChild(stats);

      var stats2 = el(doc, "div", "wmc-stats");
      var t1 = el(doc, "span", "", t.transit + ": ");
      t1.appendChild(el(doc, "b", "", c.transit || "—"));
      stats2.appendChild(t1);
      var price = calcRowFromGrid(total);
      var pVal = price ? price.price : 0;
      var pSpan = el(doc, "span", "", t.costFrom + ": ");
      pSpan.appendChild(el(doc, "b", "", pVal ? ("€" + fmtNum(pVal)) : t.onRequest));
      stats2.appendChild(pSpan);
      resBox.appendChild(stats2);

      resBox.appendChild(el(doc, "p", "wmc-note", t.note));
      var a = el(doc, "a", "wmc-btn", t.cta + " →");
      a.href = buildCtaUrl(opts.ctaUrl, lang, c.code, total, pallets);
      a.target = "_blank";
      a.rel = "noopener";
      resBox.appendChild(a);
    }

    rootEl.innerHTML = "";
    rootEl.appendChild(wrap);
    render();

    return {
      destroy: function () { rootEl.innerHTML = ""; },
      version: VERSION
    };
  }

  global.WeMoveCalculator = { mount: mount, data: DATA, version: VERSION };
})(typeof window !== "undefined" ? window : globalThis);
