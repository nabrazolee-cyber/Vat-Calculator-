(() => {
  let currentLang = 'en';

  // Bilingual Dictionary (English & Nepali)
  const i18n = {
    en: {
      appTitle: "🇳🇵 Nepal VAT Penalty & Interest",
      appSubtitle: "LF (Sec 29) • LP (Sec 19) • IN (Sec 26) • ATR Settlement",
      topFineLabel: "Total Fines (LF+LP+IN)",
      topAdvLabel: "Advance Used for RT",
      topNetLabel: "Net Balance Payable to IRD",
      topNetSub: "Matches ATR Remaining Balance",
      sec1Title: "1. Return & Advance Inputs",
      periodBoxTitle: "📌 Select Tax Period (Auto-sets 25th Due Date)",
      lblYear: "Year (BS)",
      lblType: "Type",
      lblPeriod: "Period",
      lblRT: "VAT Payable (RT) NPR",
      lblPM: "Advance Pool (PM) NPR",
      bsHelperTitle: "📅 Bikram Sambat (BS) Dates (YYYY-MM-DD)",
      btnToday: "Set Today",
      lblBsDue: "Due Date (BS)",
      lblBsFile: "Filing Date (BS)",
      lblAdDue: "Due Date (AD)",
      lblAdFile: "Filing Date (AD)",
      lblOvrd: "Manual Delay Days Override (Optional)",
      lblDelayDays: "Delay Days Applied",
      lblCommMonths: "Commenced Months",
      sec2Title: "2. Statutory & ATR Breakdown",
      lblCurrency: "Amount (NPR)",
      rowNetBase: "Unpaid Base for LP & IN",
      descNetBase: "Max(0, RT − Advance Pool)",
      rowLF: "Late Filing Fee — Sec 29(1)(chha)",
      rowLP: "Late Payment Fee — Sec 19(2)",
      rowIN: "Interest on Unpaid VAT — Sec 26",
      rowTotalFine: "Total Penalties & Interest",
      rowPmFine: "Advance Applied to Fines",
      descPmFine: "1st Priority settlement from PM Pool",
      rowPmRT: "Advance Applied to Principal",
      descPmRT: "2nd Priority (Remaining PM Pool)",
      rowRtBal: "Remaining RT Principal",
      descRtBal: "RT − Advance Applied to RT",
      rowFineBal: "Unsettled Fines & Interest",
      descFineBal: "Total Fine − Advance Applied to Fines",
      rowNetDue: "Total Net Payable to IRD",
      descNetDue: "RT Balance + Unsettled Fines",
      btnReset: "Clear / Reset",
      btnCopy: "📋 Copy WhatsApp Report",
      daysUnit: "Days",
      monthsUnit: "Months",
      toastCopied: "Report copied to clipboard!"
    },
    np: {
      appTitle: "🇳🇵 नेपाल भ्याट जरिवाना तथा ब्याज क्याल्कुलेटर",
      appSubtitle: "दफा २९ (LF) • दफा १९(२) (LP) • दफा २६ ब्याज (IN) • ATR मिलान",
      topFineLabel: "जम्मा जरिवाना र ब्याज",
      topAdvLabel: "करमा मिलान भएको अग्रिम (PM)",
      topNetLabel: "बुझाउनुपर्ने खुद बाँकी रकम (IRD)",
      topNetSub: "ATR को बाँकी दायित्वसँग मिल्ने रकम",
      sec1Title: "१. कर विवरण र अग्रिम दाखिला इनपुट",
      periodBoxTitle: "📌 कर अवधि छान्नुहोस् (२५ गतेको म्याद स्वतः सेट हुन्छ)",
      lblYear: "वर्ष (वि.सं.)",
      lblType: "प्रकार",
      lblPeriod: "अवधि",
      lblRT: "तिर्नुपर्ने भ्याट (RT) रु.",
      lblPM: "अग्रिम भ्याट मौज्दात (PM) रु.",
      bsHelperTitle: "📅 विक्रम सम्वत् (BS) मिति (YYYY-MM-DD)",
      btnToday: "आजको मिति",
      lblBsDue: "बुझाउनुपर्ने म्याद (BS)",
      lblBsFile: "दाखिला मिति (BS)",
      lblAdDue: "बुझाउनुपर्ने म्याद (AD)",
      lblAdFile: "दाखिला मिति (AD)",
      lblOvrd: "ढिला दिन म्यानुअल प्रविष्टि (ऐच्छिक)",
      lblDelayDays: "ढिला भएको दिन",
      lblCommMonths: "सुरु भएको महिना (ब्याज)",
      sec2Title: "२. कानुनी जरिवाना, ब्याज र ATR हिसाब",
      lblCurrency: "रकम (रु.)",
      rowNetBase: "थप दस्तुर र ब्याज लाग्ने आधार रकम",
      descNetBase: "Max(0, RT − अग्रिम भ्याट मौज्दात)",
      rowLF: "ढिला विवरण दस्तुर — दफा २९(१)(छ)",
      rowLP: "थप दस्तुर (१०% वार्षिक) — दफा १९(२)",
      rowIN: "ब्याज (१५% वार्षिक) — दफा २६",
      rowTotalFine: "जम्मा जरिवाना तथा ब्याज",
      rowPmFine: "जरिवानामा मिलान भएको अग्रिम (PM)",
      descPmFine: "पहिलो प्राथमिकता: अग्रिम मौज्दातबाट जरिवाना कट्टा",
      rowPmRT: "मूल कर (RT) मा मिलान भएको अग्रिम",
      descPmRT: "दोस्रो प्राथमिकता: बाँकी अग्रिम मौज्दातबाट कर कट्टा",
      rowRtBal: "तिर्न बाँकी मूल कर (RT Balance)",
      descRtBal: "RT − करमा मिलान भएको अग्रिम",
      rowFineBal: "तिर्न बाँकी जरिवाना र ब्याज",
      descFineBal: "जम्मा जरिवाना − जरिवानामा मिलान भएको अग्रिम",
      rowNetDue: "आन्तरिक राजस्वमा बुझाउनुपर्ने जम्मा रकम",
      descNetDue: "बाँकी मूल कर + बाँकी जरिवाना र ब्याज",
      btnReset: "सफा गर्नुहोस्",
      btnCopy: "📋 व्हाट्सएप रिपोर्ट कपी",
      daysUnit: "दिन",
      monthsUnit: "महिना",
      toastCopied: "रिपोर्ट कपी भयो!"
    }
  };

  // Nepali & English Period Labels
  const monthlyPeriods = [
    { num: 1, en: "M 4 (Shrawan)", np: "M 4 (श्रावण)", dueMonth: 5 },
    { num: 2, en: "M 5 (Bhadra)", np: "M 5 (भदौ)", dueMonth: 6 },
    { num: 3, en: "M 6 (Ashwin)", np: "M 6 (असोज)", dueMonth: 7 },
    { num: 4, en: "M 7 (Kartik)", np: "M 7 (कार्तिक)", dueMonth: 8 },
    { num: 5, en: "M 8 (Mangsir)", np: "M 8 (मंसिर)", dueMonth: 9 },
    { num: 6, en: "M 9 (Poush)", np: "M 9 (पुष)", dueMonth: 10 },
    { num: 7, en: "M 10 (Magh)", np: "M 10 (माघ)", dueMonth: 11 },
    { num: 8, en: "M 11 (Falgun)", np: "M 11 (फागुन)", dueMonth: 12 },
    { num: 9, en: "M 12 (Chaitra)", np: "M 12 (चैत)", dueMonth: 13 }, // Next Year Baisakh (Month 1)
    { num: 10, en: "M 1 (Baisakh)", np: "M 1 (वैशाख)", dueMonth: 2 },
    { num: 11, en: "M 2 (Jestha)", np: "M 2 (जेठ)", dueMonth: 3 },
    { num: 12, en: "M 3 (Ashadh)", np: "M 3 (असार)", dueMonth: 4 }
  ];

  const trimesterPeriods = [
    { num: 1, en: "T 1 (Shrawan–Ashwin)", np: "T 1 (श्रावण–असोज)", dueMonth: 7 },
    { num: 2, en: "T 2 (Kartik–Poush)", np: "T 2 (कार्तिक–पुष)", dueMonth: 10 },
    { num: 3, en: "T 3 (Magh–Chaitra)", np: "T 3 (माघ–चैत)", dueMonth: 13 }, // Next Year Baisakh 25
    { num: 4, en: "T 4 (Baisakh–Ashadh)", np: "T 4 (वैशाख–असार)", dueMonth: 4 }
  ];

  // Bikram Sambat (BS) Calendar Month Days (2078 to 2085 BS)
  const bsCalendarData = {
    2078: [31, 31, 31, 32, 31, 31, 30, 29, 30, 29, 30, 30],
    2079: [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
    2080: [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 30],
    2081: [31, 32, 31, 32, 31, 30, 30, 30, 29, 30, 29, 31],
    2082: [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
    2083: [31, 31, 32, 32, 31, 30, 30, 30, 29, 30, 30, 30],
    2084: [31, 32, 31, 32, 31, 30, 30, 30, 29, 30, 30, 30],
    2085: [31, 31, 32, 32, 31, 30, 30, 30, 29, 30, 30, 30]
  };

  // Reference Anchor: 2078-01-01 BS = 2021-04-14 AD
  const ANCHOR_AD = new Date(Date.UTC(2021, 3, 14));
  const pad2 = (n) => String(n).padStart(2, '0');
  const formatNPR = (num) => Math.round(num).toLocaleString('en-NP');

  function convertBsToAd(bsString) {
    const normalized = bsString.replace(/[.\/]/g, '-').trim();
    const parts = normalized.split('-');
    if (parts.length !== 3) return null;

    const year = parseInt(parts[0], 10);
    const month = parseInt(parts[1], 10);
    const day = parseInt(parts[2], 10);

    const monthDays = bsCalendarData[year];
    if (!monthDays || month < 1 || month > 12 || day < 1 || day > monthDays[month - 1]) {
      return null;
    }

    let elapsedDays = 0;
    for (let y = 2078; y < year; y++) {
      elapsedDays += bsCalendarData[y].reduce((sum, d) => sum + d, 0);
    }
    for (let m = 0; m < month - 1; m++) {
      elapsedDays += monthDays[m];
    }
    elapsedDays += (day - 1);

    const targetAd = new Date(ANCHOR_AD.getTime() + elapsedDays * 86400000);
    return targetAd.toISOString().split('T')[0];
  }

  function convertAdToBs(adString) {
    if (!adString) return '';
    const d = new Date(`${adString}T00:00:00Z`);
    if (isNaN(d)) return '';

    let diffDays = Math.round((d.getTime() - ANCHOR_AD.getTime()) / 86400000);
    if (diffDays < 0) return '';

    for (let y = 2078; y <= 2085; y++) {
      const yearDays = bsCalendarData[y].reduce((a, b) => a + b, 0);
      if (diffDays < yearDays) {
        for (let m = 0; m < 12; m++) {
          if (diffDays < bsCalendarData[y][m]) {
            return `${y}-${pad2(m + 1)}-${pad2(diffDays + 1)}`;
          }
          diffDays -= bsCalendarData[y][m];
        }
      }
      diffDays -= yearDays;
    }
    return '';
  }

  // Populate Period Dropdown based on M (Monthly) or T (Trimester)
  function populatePeriodOptions(preserveVal = null) {
    const type = document.getElementById('returnType').value;
    const periodSelect = document.getElementById('periodNum');
    const list = type === 'M' ? monthlyPeriods : trimesterPeriods;
    const prev = preserveVal || periodSelect.value || (type === 'M' ? '12' : '4');

    periodSelect.innerHTML = '';
    list.forEach((item) => {
      const opt = document.createElement('option');
      opt.value = item.num;
      opt.textContent = currentLang === 'np' ? item.np : item.en;
      if (String(item.num) === String(prev)) opt.selected = true;
      periodSelect.appendChild(opt);
    });
  }

  // Auto-update Due Date (BS & AD) whenever Year, Type, or Period changes
  function syncDatesFromTaxPeriod() {
    const year = parseInt(document.getElementById('bsYear').value, 10);
    const type = document.getElementById('returnType').value;
    const pNum = parseInt(document.getElementById('periodNum').value, 10);
    const list = type === 'M' ? monthlyPeriods : trimesterPeriods;
    const item = list.find((x) => x.num === pNum) || list[0];

    let dueYear = year;
    let dueMonth = item.dueMonth;
    if (dueMonth > 12) {
      dueYear += 1;
      dueMonth -= 12;
    }

    const bsDueStr = `${dueYear}-${pad2(dueMonth)}-25`;
    document.getElementById('bsDue').value = bsDueStr;

    const adDueStr = convertBsToAd(bsDueStr);
    if (adDueStr) {
      document.getElementById('dueDate').value = adDueStr;
    }

    const labelText = currentLang === 'np' ? item.np : item.en;
    const dueLabel = currentLang === 'np' ? 'म्याद' : 'Due';
    document.getElementById('periodSummaryBadge').textContent =
      `${year} ${labelText}  →  ${dueLabel}: ${bsDueStr} BS (${adDueStr || ''})`;

    updateCalculation();
  }

  // Set Filing Date to Today (BS & AD)
  function setFilingDateToToday() {
    const now = new Date();
    const yyyy = now.getFullYear();
    const mm = pad2(now.getMonth() + 1);
    const dd = pad2(now.getDate());
    const todayAd = `${yyyy}-${mm}-${dd}`;
    document.getElementById('fileDate').value = todayAd;
    document.getElementById('bsFile').value = convertAdToBs(todayAd);
    updateCalculation();
  }

  // Commenced months calculation
  function calculateCommencedMonths(dueStr, fileStr, manualDaysStr) {
    if (manualDaysStr !== '' && !isNaN(manualDaysStr)) {
      const days = Math.max(0, parseInt(manualDaysStr, 10));
      return days === 0 ? 0 : Math.ceil(days / 30);
    }

    const d1 = new Date(`${dueStr}T00:00:00`);
    const d2 = new Date(`${fileStr}T00:00:00`);
    if (isNaN(d1) || isNaN(d2) || d2 <= d1) return 0;

    let years = d2.getFullYear() - d1.getFullYear();
    let months = d2.getMonth() - d1.getMonth();
    let days = d2.getDate() - d1.getDate();

    let totalMonths = years * 12 + months;
    if (days < 0) {
      totalMonths -= 1;
      return totalMonths + 1;
    } else if (days > 0) {
      return totalMonths + 1;
    }
    return totalMonths;
  }

  // Core VAT Calculation Engine
  function updateCalculation() {
    const t = i18n[currentLang];
    const rt = Math.max(0, parseFloat(document.getElementById('rt').value) || 0);
    const pmPool = Math.max(0, parseFloat(document.getElementById('pmPool').value) || 0);
    const dueDateStr = document.getElementById('dueDate').value;
    const fileDateStr = document.getElementById('fileDate').value;
    const manualDaysStr = document.getElementById('daysOvrd').value;

    let delayDays = 0;
    if (manualDaysStr !== '' && !isNaN(manualDaysStr)) {
      delayDays = Math.max(0, parseInt(manualDaysStr, 10));
    } else if (dueDateStr && fileDateStr) {
      const d1 = new Date(`${dueDateStr}T00:00:00`);
      const d2 = new Date(`${fileDateStr}T00:00:00`);
      const diffMs = d2 - d1;
      delayDays = diffMs > 0 ? Math.round(diffMs / 86400000) : 0;
    }

    const months = calculateCommencedMonths(dueDateStr, fileDateStr, manualDaysStr);

    // Statutory Formulas
    const netBase = Math.max(0, rt - pmPool);
    const lf = delayDays > 0 ? Math.max(1000, Math.round(rt * 0.0005 * delayDays)) : 0;
    const lp = delayDays > 0 ? Math.round(netBase * 0.10 * (delayDays / 365)) : 0;
    const interest = months > 0 ? Math.round(netBase * 0.15 * (months / 12)) : 0;
    const totalFine = lf + lp + interest;

    // ATR Priority Settlement
    const pmToFine = Math.min(pmPool, totalFine);
    const remainingPm = Math.max(0, pmPool - pmToFine);
    const pmToRT = Math.min(remainingPm, rt);

    const rtBalance = Math.max(0, rt - pmToRT);
    const fineBalance = Math.max(0, totalFine - pmToFine);
    const netDue = rtBalance + fineBalance;

    const currPrefix = currentLang === 'np' ? 'रु. ' : 'NPR ';

    // Update Summary & Metrics
    document.getElementById('dispDays').textContent = `${delayDays} ${t.daysUnit}`;
    document.getElementById('dispMonths').textContent = `${months} ${t.monthsUnit}`;

    document.getElementById('topTotalFine').textContent = `${currPrefix}${formatNPR(totalFine)}`;
    document.getElementById('topAdvRT').textContent = `${currPrefix}${formatNPR(pmToRT)}`;
    document.getElementById('topNetDue').textContent = `${currPrefix}${formatNPR(netDue)}`;

    // Update Detailed Breakdown
    document.getElementById('valNetBase').textContent = formatNPR(netBase);
    document.getElementById('valLF').textContent = formatNPR(lf);
    document.getElementById('valLP').textContent = formatNPR(lp);
    document.getElementById('valIN').textContent = formatNPR(interest);
    document.getElementById('valTotalFine').textContent = formatNPR(totalFine);
    document.getElementById('valPmFine').textContent = formatNPR(pmToFine);
    document.getElementById('valPmRT').textContent = formatNPR(pmToRT);
    document.getElementById('valRtBal').textContent = formatNPR(rtBalance);
    document.getElementById('valFineBal').textContent = formatNPR(fineBalance);
    document.getElementById('valNetDue').textContent = formatNPR(netDue);

    // Update Dynamic Formula Subtitles
    document.getElementById('formulaLF').textContent =
      currentLang === 'np'
        ? `${formatNPR(rt)} × ०.०५% × ${delayDays} दिन (न्यूनतम १,०००)`
        : `${formatNPR(rt)} × 0.05% × ${delayDays}d (min 1,000)`;

    document.getElementById('formulaLP').textContent =
      currentLang === 'np'
        ? `${formatNPR(netBase)} × १०% × ${delayDays}/३६५`
        : `${formatNPR(netBase)} × 10% × ${delayDays}/365`;

    document.getElementById('formulaIN').textContent =
      currentLang === 'np'
        ? `${formatNPR(netBase)} × १५% × ${months}/१२`
        : `${formatNPR(netBase)} × 15% × ${months}/12`;
  }

  // Apply Bilingual Language Switch
  function applyLanguage(lang) {
    currentLang = lang;
    const dict = i18n[lang];

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key]) el.textContent = dict[key];
    });

    document.getElementById('daysOvrd').placeholder =
      lang === 'np' ? 'स्वतः गणनाको लागि खाली छोड्नुहोस्' : 'Leave blank for auto-calculation';

    document.getElementById('langToggle').textContent = lang === 'en' ? 'नेपाली' : 'English';
    document.getElementById('toast').textContent = dict.toastCopied;

    populatePeriodOptions(document.getElementById('periodNum').value);
    syncDatesFromTaxPeriod();
  }

  // Language Toggle Button
  document.getElementById('langToggle').addEventListener('click', () => {
    applyLanguage(currentLang === 'en' ? 'np' : 'en');
  });

  // Tax Period Change Listeners
  document.getElementById('bsYear').addEventListener('change', syncDatesFromTaxPeriod);
  document.getElementById('returnType').addEventListener('change', () => {
    populatePeriodOptions();
    syncDatesFromTaxPeriod();
  });
  document.getElementById('periodNum').addEventListener('change', syncDatesFromTaxPeriod);

  // Two-way BS <-> AD Date Sync
  document.getElementById('bsDue').addEventListener('input', (e) => {
    const adDate = convertBsToAd(e.target.value);
    if (adDate) {
      document.getElementById('dueDate').value = adDate;
      updateCalculation();
    }
  });

  document.getElementById('bsFile').addEventListener('input', (e) => {
    const adDate = convertBsToAd(e.target.value);
    if (adDate) {
      document.getElementById('fileDate').value = adDate;
      updateCalculation();
    }
  });

  document.getElementById('dueDate').addEventListener('change', (e) => {
    document.getElementById('bsDue').value = convertAdToBs(e.target.value);
    updateCalculation();
  });

  document.getElementById('fileDate').addEventListener('change', (e) => {
    document.getElementById('bsFile').value = convertAdToBs(e.target.value);
    updateCalculation();
  });

  // Today Button for Filing Date
  document.getElementById('setTodayBtn').addEventListener('click', setFilingDateToToday);

  // Reset Button
  document.getElementById('resetBtn').addEventListener('click', () => {
    document.getElementById('rt').value = 0;
    document.getElementById('pmPool').value = 0;
    document.getElementById('daysOvrd').value = '';
    setFilingDateToToday();
  });

  // Copy WhatsApp Report Button
  document.getElementById('copyBtn').addEventListener('click', () => {
    const year = document.getElementById('bsYear').value;
    const periodText = document.getElementById('periodNum').selectedOptions[0]?.textContent || '';
    const rt = parseFloat(document.getElementById('rt').value) || 0;
    const pmPool = parseFloat(document.getElementById('pmPool').value) || 0;
    const days = document.getElementById('dispDays').textContent;
    const months = document.getElementById('dispMonths').textContent;

    const reportText = currentLang === 'np'
      ? [
          `*भ्याट जरिवाना तथा ब्याज विवरण (${year} ${periodText})*`,
          `• बुझाउनुपर्ने भ्याट (RT): रु. ${formatNPR(rt)}`,
          `• अग्रिम मौज्दात (PM): रु. ${formatNPR(pmPool)}`,
          `• ढिला अवधि: ${days} (${months})`,
          `• ढिला विवरण दस्तुर (LF): रु. ${document.getElementById('valLF').textContent}`,
          `• थप दस्तुर (LP): रु. ${document.getElementById('valLP').textContent}`,
          `• ब्याज (IN): रु. ${document.getElementById('valIN').textContent}`,
          `• जम्मा जरिवाना: रु. ${document.getElementById('valTotalFine').textContent}`,
          `*बुझाउनुपर्ने खुद बाँकी: रु. ${document.getElementById('valNetDue').textContent}*`,
          `_Hamro Lekhapal मार्फत गणना गरिएको_`
        ].join('\n')
      : [
          `*VAT Penalty Calculation (${year} ${periodText})*`,
          `• Principal VAT (RT): NPR ${formatNPR(rt)}`,
          `• Advance Pool (PM): NPR ${formatNPR(pmPool)}`,
          `• Delay Duration: ${days} (${months})`,
          `• Late Filing (LF): NPR ${document.getElementById('valLF').textContent}`,
          `• Late Payment (LP): NPR ${document.getElementById('valLP').textContent}`,
          `• Interest (IN): NPR ${document.getElementById('valIN').textContent}`,
          `• Total Fines: NPR ${document.getElementById('valTotalFine').textContent}`,
          `*Net Balance Payable: NPR ${document.getElementById('valNetDue').textContent}*`,
          `_Calculated via Hamro Lekhapal_`
        ].join('\n');

    navigator.clipboard.writeText(reportText).then(() => {
      const toast = document.getElementById('toast');
      toast.classList.add('show');
      setTimeout(() => toast.classList.remove('show'), 2400);
    });
  });

  // Input Listeners
  ['rt', 'pmPool', 'daysOvrd'].forEach((id) => {
    document.getElementById(id).addEventListener('input', updateCalculation);
  });

  // Initialize App
  populatePeriodOptions('12'); // Default 2083 M 3 (Ashadh)
  syncDatesFromTaxPeriod();    // Auto-sets Due Date to 2083-04-25 BS (2026-08-10 AD)
  setFilingDateToToday();      // Auto-sets Filing Date to Today (BS & AD)
})();