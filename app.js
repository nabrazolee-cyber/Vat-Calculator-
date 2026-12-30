(() => {
  // Format numbers with commas (Nepali/Standard rounding)
  const formatNPR = (num) => Math.round(num).toLocaleString('en-NP');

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

  // Commenced months logic (part of a month counts as 1 full month)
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

    // Statutory Formulas (Nepal VAT Act 2052)
    const netBase = Math.max(0, rt - pmPool);
    const lf = delayDays > 0 ? Math.max(1000, Math.round(rt * 0.0005 * delayDays)) : 0;
    const lp = delayDays > 0 ? Math.round(netBase * 0.10 * (delayDays / 365)) : 0;
    const interest = months > 0 ? Math.round(netBase * 0.15 * (months / 12)) : 0;
    const totalFine = lf + lp + interest;

    // ATR Advance Deposit (PM) Priority Settlement
    const pmToFine = Math.min(pmPool, totalFine);
    const remainingPm = Math.max(0, pmPool - pmToFine);
    const pmToRT = Math.min(remainingPm, rt);

    const rtBalance = Math.max(0, rt - pmToRT);
    const fineBalance = Math.max(0, totalFine - pmToFine);
    const netDue = rtBalance + fineBalance;

    // Update Summary & Metrics
    document.getElementById('dispDays').textContent = `${delayDays} Days`;
    document.getElementById('dispMonths').textContent = `${months} Months`;

    document.getElementById('topTotalFine').textContent = `NPR ${formatNPR(totalFine)}`;
    document.getElementById('topAdvRT').textContent = `NPR ${formatNPR(pmToRT)}`;
    document.getElementById('topNetDue').textContent = `NPR ${formatNPR(netDue)}`;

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
    document.getElementById('formulaLF').textContent = `${formatNPR(rt)} × 0.05% × ${delayDays}d (min 1,000)`;
    document.getElementById('formulaLP').textContent = `${formatNPR(netBase)} × 10% × ${delayDays}/365`;
    document.getElementById('formulaIN').textContent = `${formatNPR(netBase)} × 15% × ${months}/12`;
  }

  // Event Listeners for BS Date Auto-fill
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

  // Reset Button
  document.getElementById('resetBtn').addEventListener('click', () => {
    document.getElementById('rt').value = 0;
    document.getElementById('pmPool').value = 0;
    document.getElementById('daysOvrd').value = '';
    document.getElementById('bsDue').value = '';
    document.getElementById('bsFile').value = '';
    updateCalculation();
  });

  // Copy WhatsApp Report Button
  document.getElementById('copyBtn').addEventListener('click', () => {
    const period = document.getElementById('period').value || 'N/A';
    const rt = parseFloat(document.getElementById('rt').value) || 0;
    const pmPool = parseFloat(document.getElementById('pmPool').value) || 0;
    const days = document.getElementById('dispDays').textContent;
    const months = document.getElementById('dispMonths').textContent;

    const reportText = [
      `*VAT Penalty Calculation (${period})*`,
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

  // Attach listeners to all inputs
  document.querySelectorAll('input').forEach((input) => {
    input.addEventListener('input', updateCalculation);
  });

  // Initial calculation on load
  updateCalculation();
})();