(() => {
  // Exakte deutsche MySalonify-Texte (ersetzt englische Template-Texte nach Framer-Hydration, ohne Animationen zu stoeren)
  const TEXT_MAP = new Map(Object.entries({
    // Navbar
    "Home": "Start",
    "About": "Preise",
    "Services": "Leistungen",
    "Projects": "Designs",
    "Contact": "FAQ",
    "Let?s": "Jetzt",
    "Let's": "Jetzt",
    "Talk!": "starten",
    "Let?s Talk!": "Jetzt starten",
    "Let's Talk!": "Jetzt starten",

    // About / Kennzahlen (ehrlich & UWG-sauber)
    "15+": "5",
    "Years of Experience": "Salon-Designs sofort startklar",
    "200+": "7 Tage",
    "Successful Projects": "Durchschnittlich bis zum Go-Live",
    "150+": "399 ?",
    "Happy Clients": "Einrichtung im Kombi-Angebot",
    "160": "100 %",
    "5 Star Reviews": "Mobil optimiert & DSGVO-ready",
    "Proven Track Record": "Speziell f?r Salons",
    "We have built a reputation as a trusted and reliable partner in achieving business success.": "Jedes Design ist gezielt f?r Friseursalons und Barbershops aufgebaut ? mit Fokus auf Buchungen.",
    "Tailored Solutions": "Auf deinen Salon angepasst",
    "We offer personalized solutions tailored to your specific goals, audience, and industry.": "Deine Farben, deine Leistungen, deine Preise und dein Team ? sauber umgesetzt statt Baukasten.",
    "Client-Centric Focus": "Kein Technik-Stress",
    "Your success is our priority. We prioritize understanding your business goals.": "Du f?llst kurz unseren Fragebogen aus ? wir bauen, hosten und pflegen deine Website komplett f?r dich.",
    "Continuous Innovation": "Online-Terminbuchung",
    "Dedicated Support": "Pers?nlicher Support",
    "Positive Client Experiences": "Starker Handy-Auftritt",
    "Commitment to Excellence": "Transparente Preise",

    // Services / Leistungen
    "What we are offering": "Alles f?r volle St?hle",
    "View All Services": "Jetzt Paket w?hlen",
    "Learn More": "Jetzt starten",
    "SEO": "Salon-Website",
    "We optimize your site's structure, content, and keywords to rank higher on search engine results pages, increasing your chances of being discovered by potential customers.": "W?hle eins von 5 modernen Salon-Designs. Wir passen Texte, Preise, Team und Bilder komplett auf deinen Salon an.",
    "Content Marketing": "Online-Terminbuchung",
    "Our content marketing services include creating informative blog posts, engaging videos, and shareable infographics to captivate your audience and drive traffic to your website.": "Wir binden deinen Buchungslink (z. B. Treatwell, Planity, Shore oder Cal.com) prominent ein ? Kunden buchen 24/7.",
    "Website Design": "Google-Sichtbarkeit",
    "Our design experts craft visually stunning and user-friendly websites optimized for performance and conversion, ensuring a seamless online experience for your visitors.": "Schnelle Ladezeiten, klare Struktur und starke Darstellung auf dem Smartphone, damit Neukunden dich sofort finden.",
    "Social Media Marketing": "Betreuung & Updates",
    "Engage and expand your audience across social media platforms with our tailored marketing strategies. From content creation to ad campaigns, we help you connect with your target demographic": "Hosting, SSL-Sicherheit sowie schnelle Preis-, Text- und Foto-Updates erledigen wir laufend f?r dich.",

    // Pricing / Preise (1:1 abgestimmt mit /start)
    "Pricing": "Preise",
    "Simple Plans, Monthly or Yearly": "Klare Pakete f?r deinen Salon",
    "Monthly": "Kombi (399 ? + Abo)",
    "Yearly": "Einzelkauf (699 ?)",
    "Save": "Alle Preise netto (B2B) ?",
    "20%": "Monate 1?3 gratis",
    "on yearly subscription": "im Premium-Abo (12 Mon.)",
    "Starter Plan": "Kombi + Basic",
    "Growth Plan": "Kombi + Premium",
    "Pro Plan": "Kombi + VIP",
    "Best Value": "Empfohlen",
    "Get Started": "Paket w?hlen",
    "$": "?",
    "/month": "/Monat (+ 399 ? Einr.)",
    "/year": "einmalig (0 ?/Monat)",
    "83": "29",
    "208": "49",
    "416": "149",
    "799": "699",
    "1999": "699",
    "3999": "699",
    // Basic features
    "Basic SEO Optimization": "Komplette Salon-Website im Wunsch-Design",
    "Social Media Management (2 Platforms)": "Sicheres Hosting & SSL-Zertifikat inklusive",
    "Monthly Performance Reports": "Laufende Technik- & Sicherheits-Updates",
    "Email Support": "Kleine Text- & Preis?nderungen inklusive",
    // Premium features
    "Comprehensive SEO Strategy": "Komplette Salon-Website im Wunsch-Design",
    "Social Media Management (3 Platforms)": "Monate 1?3 gratis bei 12 Monaten Laufzeit",
    "Content Creation (2 Blog Posts/Month)": "Schnelle ?nderungen per WhatsApp & E-Mail",
    "Monthly Analytics Review": "Neue Fotos, Angebote & Aktionen laufend",
    "Priority Email and Phone Support": "Hosting, SSL & pers?nliche Betreuung",
    // VIP features
    "Advanced SEO Optimization and Strategy": "Alles aus Premium mit Priorit?ts-Umsetzung",
    "Social Media Management (4 Platforms)": "Laufende Pflege deines Google-Profils",
    "Content Creation (4 Blog Posts per Month)": "Regelm??ige Saison- & Aktions-Updates",
    "Customized Marketing Campaigns": "Unterst?tzung bei Aktionen & Angeboten",
    "Quarterly Strategy Sessions": "Pers?nlicher Ansprechpartner f?r deinen Salon",
    "Dedicated Account Manager": "Schnelle Umsetzung ohne Warteschlange",
    "24/7 Priority Support": "Einzelkauf ohne Abo alternativ f?r 699 ?",

    // Specialities / Warum MySalonify
    "Why Us": "Warum MySalonify",
    "Our Specialities": "Gemacht f?r deinen Salon-Alltag",
    "How we plan, report and work with your team, on every account.": "Klare Abl?ufe, direkte Kommunikation und Ergebnisse, die man auf dem Handy sofort sieht.",
    "150%": "7 Tage",
    "Average Traffic Increase": "Vom Design zur fertigen Website",
    "Clients choose to stay with us over the long run due to the exceptional results we deliver and the strong relationships we build.": "Kein monatelanges Agentur-Projekt: Du w?hlst dein Design, f?llst kurz den Fragebogen aus und gehst innerhalb einer Woche live.",
    "$74M": "399 ?",
    "Revenue Generated": "Einrichtung im Kombi-Paket",
    "We have helped our clients generate $74M in revenue since 2010": "Faire B2B-Preise ohne Agentur-Aufschl?ge ? wahlweise mit Betreuung ab 29 ?/Monat oder als Einzelkauf f?r 699 ? ohne Abo.",
    "Quality": "Modernes Design",
    "Personalization": "Auf deinen Salon",
    "Reliability": "Zuverl?ssig",
    "Collaboration": "Kurzer Fragebogen",
    "Innovation": "Mobil zuerst",
    "Customer Focus": "Volle St?hle",
    "Long-Term Relationships": "Pers?nlich",
    "Positive Experience": "Schnelle Ladezeit",
    "Trustworthiness": "DSGVO-ready",
    "Passion": "DACH-Raum",
    "Customer Support": "Direkter Support",
    "Enhanced Brand Visibility": "Ohne Technik-Stress",
    "80%": "5 Designs",
    "Our agency developed a content marketing plan for a client, resulting in a significant increase in brand visibility and recognition. As a result, the client experienced an 80% increase in website traffic within six months.": "F?nf getestete Design-Vorlagen f?r Barbershops, Herren- und Damensalons ? jede direkt live testbar und individuell anpassbar.",

    // FAQ (7 echte Salon-Fragen & Antworten)
    "Frequently Asked Questions": "H?ufige Fragen",
    "Got Questions? We've Got Answers!": "Kurz & klar beantwortet",
    "What is SEO and why is it important?": "Wie schnell ist meine Salon-Website online?",
    "SEO, or Search Engine Optimization, is the process of optimizing a website to improve its visibility and ranking on search engine results pages (SERPs). It's important because it helps businesses attract organic traffic, increase their online visibility, and ultimately drive more leads and conversions.": "Sobald du dein Design gew?hlt und unseren 5-Minuten-Fragebogen ausgef?llt hast, steht deine fertige Website in der Regel innerhalb von 7 Tagen live.",

    "How long does it take to see results from SEO?": "Was kostet MySalonify genau?",
    "SEO is a long-term strategy, and the timeline for seeing results can vary depending on factors such as the competitiveness of the industry, the current state of the website, and the effectiveness of the SEO efforts. Generally, noticeable improvements can be seen within a few months, but significant results may take six months to a year or more.": "Im Kombi-Angebot zahlst du einmalig 399 ? Einrichtung plus dein Betreuungspaket (Basic 29 ?/Monat, Premium 49 ?/Monat ? Monate 1?3 gratis bei 12 Monaten Laufzeit ? oder VIP 149 ?/Monat). Ohne Abo gibt es den Einzelkauf f?r einmalig 699 ? (alle Preise netto, B2B).",

    "What are the key factors that influence SEO rankings?": "Kann ich mein bestehendes Buchungssystem einbinden?",
    "Several key factors influence SEO rankings, including the relevance and quality of content, website structure and navigation, backlink profile, user experience (UX), site speed, mobile-friendliness, and technical optimizations.": "Ja! Egal ob Treatwell, Planity, Shore, Fresha, Cal.com oder WhatsApp-Anfrage ? wir verkn?pfen alle Termin-Buttons direkt mit deinem Wunschsystem.",

    "Do I need to hire an SEO agency, or can I do SEO myself?": "Was muss ich als Salon-Inhaber selbst liefern?",
    "While some basic SEO tasks can be done by individuals with a good understanding of SEO principles, achieving significant results often requires expertise, experience, and access to specialized tools and resources. Hiring an experienced SEO agency can help ensure that your SEO efforts are strategic, effective, and aligned with your business goals.": "Nur das N?tigste ?ber unseren kurzen Fragebogen: Salonname, Adresse, ?ffnungszeiten, Preisliste und ? falls vorhanden ? eigene Fotos oder Logo. Den Rest ?bernehmen wir komplett.",

    "How much does SEO cost?": "Geh?rt die Domain weiterhin mir?",
    "The cost of SEO services can vary depending on factors such as the scope of work, the competitiveness of the industry, and the experience level of the SEO agency. Some agencies offer fixed-price packages, while others may charge on a monthly retainer basis. It's important to discuss pricing and expectations with potential SEO providers to find a solution that fits your budget and needs.": "Ja, zu 100 %. Deine Domain bleibt immer in deinem Eigentum. Wenn du noch keine hast, helfen wir dir bei der Einrichtung auf deinen Namen.",

    "Can I rank #1 on Google for any keyword?": "Was passiert, wenn ich sp?ter Preise oder ?ffnungszeiten ?ndern m?chte?",
    "Ranking #1 on Google for highly competitive keywords can be challenging and may require significant time, resources, and ongoing optimization efforts. However, focusing on long-tail keywords (more specific, less competitive phrases) and niche topics can still yield valuable organic traffic and visibility improvements.": "In unseren Betreuungspaketen schickst du uns einfach kurz per WhatsApp oder E-Mail deine ?nderung ? wir setzen sie schnell und unkompliziert f?r dich um.",

    "Is SEO a one-time effort, or does it require ongoing maintenance?": "Gibt es eine 50/50-Zahlung statt Vorkasse?",
    "SEO is an ongoing process that requires continuous monitoring, optimization, and adaptation to changes in search engine algorithms, industry trends, and competitor strategies. Regular updates to content, technical improvements, and link-building efforts are essential for maintaining and improving SEO rankings over time.": "Ja! Du zahlst 50 % zum Projektstart und die restlichen 50 % erst, wenn deine Website fertig abgestimmt ist und live geht.",

    // Footer
    "Menu": "Navigation",
    "(555) 123-4567": "Mysalonify@gmail.com",
    "123 Main Street, New York, NY 10001": "DACH-Raum ? Deutschland, ?sterreich & Schweiz",
    "Follow us:": "Rechtliches & Start:",
    "?Template by RealMehedi": "",
    "Built in Framer": "",
    "Submit": "Weiter zu /start",
    "Enable JavaScript to submit this form.": "Starte direkt in 5 Minuten ?ber unseren Bestell-Flow.",
  }));

  const DEMO_ROUTES = {
    "http://localhost:3195/": "/demos/strop",
    "http://localhost:3196/": "/demos/ace-barbers",
    "http://localhost:3197/": "/demos/scissor",
    "http://localhost:3198/": "/demos/silenus",
    "http://localhost:3199/": "/demos/atelier-barbers",
  };

  function patchSections() {
    const map = [
      ['[data-framer-name="Section - Case Studies"]', "designs"],
      ['[data-framer-name="Section - Services"]', "leistungen"],
      ['[data-framer-name="Section - Pricing"]', "preise"],
      ['[data-framer-name="Section - FAQ"]', "faq"],
    ];
    for (const [sel, id] of map) {
      const el = document.querySelector(sel);
      if (el && el.id !== id) el.id = id;
    }
  }

  function translateTextNodes(root) {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) {
      const parent = node.parentElement;
      if (!parent || parent.closest("#ms-legal-strip") || parent.tagName === "SCRIPT" || parent.tagName === "STYLE") {
        continue;
      }
      const raw = node.nodeValue;
      if (!raw) continue;
      const trimmed = raw.trim();
      if (!trimmed) continue;
      if (TEXT_MAP.has(trimmed)) {
        const replacement = TEXT_MAP.get(trimmed);
        if (raw !== replacement) node.nodeValue = replacement;
      }
    }
  }

  function wireLinks() {
    for (const a of document.querySelectorAll("a[href]")) {
      if (a.closest("#ms-legal-strip")) continue;
      const href = a.getAttribute("href") || "";

      if (DEMO_ROUTES[href]) {
        a.setAttribute("href", DEMO_ROUTES[href]);
        continue;
      }

      if (href === "/contact-us" || href === "/projekte" || href === "/service-details") {
        a.setAttribute("href", "/start");
      } else if (href === "/services") {
        a.setAttribute("href", "#leistungen");
      } else if (href === "/about") {
        a.setAttribute("href", "#preise");
      } else if (href === "/review" || href === "/articles" || href === "/case-studies") {
        a.setAttribute("data-ms-hide", "true");
      } else if (href.startsWith("tel:+1555")) {
        a.setAttribute("href", "mailto:Mysalonify@gmail.com");
      } else if (href.includes("123+Main+Street")) {
        a.setAttribute("href", "/start");
      } else if (
        href === "https://www.facebook.com/" ||
        href === "https://x.com/" ||
        href === "https://www.linkedin.com/" ||
        href === "https://www.instagram.com/"
      ) {
        a.setAttribute("data-ms-hide", "true");
      }

      // Wire Pricing card CTAs to specific /start?paket=...
      const inPricing = a.closest('[data-framer-name="Section - Pricing"]');
      if (inPricing) {
        const card = a.closest('[data-framer-name="Starter"], [data-framer-name="Growth"], [data-framer-name="Pro"]');
        const isYearly = inPricing.textContent?.includes("einmalig (0 ?/Monat)");
        if (card) {
          const cardName = card.getAttribute("data-framer-name");
          let target = "/start?paket=kombi-premium";
          if (isYearly) {
            target = "/start?paket=einzelkauf";
          } else if (cardName === "Starter") {
            target = "/start?paket=kombi-basic";
          } else if (cardName === "Growth") {
            target = "/start?paket=kombi-premium";
          } else if (cardName === "Pro") {
            target = "/start?paket=kombi-vip";
          }
          if (a.getAttribute("href") !== target) {
            a.setAttribute("href", target);
          }
        }
      }

      // Wire Navbar "Projects" -> #designs, "Contact" -> #faq
      if (a.closest("nav")) {
        const txt = (a.textContent || "").trim();
        if (txt === "Designs") a.setAttribute("href", "#designs");
        if (txt === "Leistungen") a.setAttribute("href", "#leistungen");
        if (txt === "Preise") a.setAttribute("href", "#preise");
        if (txt === "FAQ") a.setAttribute("href", "#faq");
        if (txt.includes("Jetzt") || txt.includes("starten")) a.setAttribute("href", "/start");
      }
    }

    // Hide footer template form inputs and route footer form submit cleanly to /start
    for (const form of document.querySelectorAll("footer form")) {
      if (!form.dataset.msWired) {
        form.dataset.msWired = "true";
        form.addEventListener(
          "submit",
          (e) => {
            e.preventDefault();
            e.stopImmediatePropagation();
            window.location.assign("/start");
          },
          true
        );
      }
    }
  }

  function mountLegalStrip() {
    if (document.getElementById("ms-legal-strip")) return;
    const strip = document.createElement("div");
    strip.id = "ms-legal-strip";
    strip.innerHTML =
      '<a href="/start">Jetzt starten</a>' +
      '<a href="/demos/atelier-barbers">Atelier Barbers</a>' +
      '<a href="/demos/scissor">Scissor</a>' +
      '<a href="/demos/strop">Strop</a>' +
      '<a href="/demos/ace-barbers">Ace Barbers</a>' +
      '<a href="/demos/silenus">Silenus</a>' +
      '<span aria-hidden="true">&middot;</span>' +
      '<a href="/impressum">Impressum</a>' +
      '<a href="/datenschutz">Datenschutz</a>' +
      '<a href="/agb">AGB</a>';
    document.body.appendChild(strip);
  }

  function applyAll() {
    document.documentElement.lang = "de";
    patchSections();
    translateTextNodes(document.body);
    wireLinks();
    mountLegalStrip();
  }

  // Capture-phase click handler so Framer SPA router NEVER hijacks real Next.js routes
  window.addEventListener(
    "click",
    (event) => {
      const a = event.target.closest?.("a[href]");
      if (!a) return;
      const href = a.getAttribute("href") || "";

      if (href.startsWith("#") && href.length > 1) {
        const target = document.querySelector(href);
        if (target) {
          event.preventDefault();
          event.stopImmediatePropagation();
          target.scrollIntoView({ behavior: "smooth" });
        }
        return;
      }

      const isNextRoute =
        href.startsWith("/start") ||
        href.startsWith("/demos/") ||
        href === "/impressum" ||
        href === "/datenschutz" ||
        href === "/agb";

      if (isNextRoute) {
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) {
          event.stopImmediatePropagation();
          return;
        }
        event.preventDefault();
        event.stopImmediatePropagation();
        window.location.assign(href);
      }
    },
    true
  );

  let queued = false;
  const observer = new MutationObserver(() => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => {
      queued = false;
      applyAll();
    });
  });

  function start() {
    applyAll();
    observer.observe(document.body, {
      subtree: true,
      childList: true,
      characterData: true,
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start, { once: true });
  } else {
    start();
  }
})();
