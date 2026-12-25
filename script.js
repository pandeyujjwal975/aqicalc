const aqiInput = document.getElementById('aqiInput');
const aqiRange = document.getElementById('aqiRange');
const calcBtn = document.getElementById('calcBtn');
const resultBox = document.getElementById('resultBox');
const cigaretteScene = document.getElementById('cigaretteScene');

const cigPerDayEl = document.getElementById('cigPerDay');
const aqiValueEl = document.getElementById('aqiValue');
const pmValueEl = document.getElementById('pmValue');
const cigPerWeekEl = document.getElementById('cigPerWeek');
const cigPerMonthEl = document.getElementById('cigPerMonth');
const levelTextEl = document.getElementById('levelText');
const healthMsgEl = document.getElementById('healthMsg');

const shareBtn = document.getElementById('shareBtn');
const downloadBtn = document.getElementById('downloadBtn');
const sheetOverlay = document.getElementById('sheetOverlay');
const closeSheet = document.getElementById('closeSheet');
const sharePreview = document.getElementById('sharePreview');
const toast = document.getElementById('toast');

let result = null;

const breakpoints = [
  { aLow: 0,   aHigh: 50,  pLow: 0,   pHigh: 30,  level: 'Good',      msg: 'Air is clean. Safe for outdoor activity.' },
  { aLow: 51,  aHigh: 100, pLow: 31,  pHigh: 60,  level: 'Moderate',  msg: 'Acceptable air. Sensitive people should be careful.' },
  { aLow: 101, aHigh: 200, pLow: 61,  pHigh: 90,  level: 'Poor',      msg: 'Breathing discomfort. Wear a mask outside.' },
  { aLow: 201, aHigh: 300, pLow: 91,  pHigh: 120, level: 'Very Poor', msg: 'Serious health effects. Avoid outdoor exercise.' },
  { aLow: 301, aHigh: 400, pLow: 121, pHigh: 250, level: 'Severe',    msg: 'Health emergency. Stay indoors as much as possible.' },
  { aLow: 401, aHigh: 500, pLow: 251, pHigh: 500, level: 'Severe+',   msg: 'Extremely dangerous. Use N95 mask and air purifier.' }
];

function aqiToPM25(aqi) {
  const bp = breakpoints.find(b => aqi >= b.aLow && aqi <= b.aHigh) || breakpoints[breakpoints.length - 1];
  const pm = bp.pLow + (aqi - bp.aLow) * (bp.pHigh - bp.pLow) / (bp.aHigh - bp.aLow);
  return { pm, level: bp.level, msg: bp.msg };
}

function calculate() {
  let aqi = parseInt(aqiInput.value, 10);
  if (isNaN(aqi)) aqi = 0;
  aqi = Math.max(0, Math.min(500, aqi));
  aqiInput.value = aqi;
  aqiRange.value = aqi;

  const { pm, level, msg } = aqiToPM25(aqi);
  const perDay = pm / 22;
  const perWeek = perDay * 7;
  const perMonth = perDay * 30;

  result = {
    aqi,
    pm: pm.toFixed(1),
    perDay: perDay.toFixed(1),
    perWeek: perWeek.toFixed(1),
    perMonth: perMonth.toFixed(1),
    level,
    msg
  };

  cigPerDayEl.textContent = result.perDay;
  aqiValueEl.textContent = result.aqi;
  pmValueEl.textContent = result.pm;
  cigPerWeekEl.textContent = result.perWeek;
  cigPerMonthEl.textContent = result.perMonth;
  levelTextEl.textContent = 'AQI Level: ' + result.level;
  healthMsgEl.textContent = result.msg;

  resultBox.classList.remove('hidden');

  const width = 310 - (aqi / 500) * 165;
  cigaretteScene.style.maxWidth = width + 'px';
}

function shareText() {
  if (!result) calculate();
  return 'AQI Report\n' +
    'AQI: ' + result.aqi + ' (' + result.level + ')\n' +
    'PM2.5: ' + result.pm + ' µg/m³\n' +
    'This air equals ' + result.perDay + ' cigarettes per day.\n' +
    'Per week: ' + result.perWeek + ' | Per month: ' + result.perMonth + '\n\n' +
    'Check yours: https://pandeyujjwal975.github.io/aqicalc/';
}

function showToast(text) {
  toast.textContent = text;
  toast.classList.remove('hidden');
  setTimeout(() => toast.classList.add('hidden'), 2400);
}

function openSheet() {
  if (!result) calculate();
  sharePreview.textContent = shareText();
  sheetOverlay.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}

function closeShareSheet() {
  sheetOverlay.classList.add('hidden');
  document.body.style.overflow = '';
}

function downloadPNG() {
  if (!result) calculate();

  const canvas = document.createElement('canvas');
  canvas.width = 1080;
  canvas.height = 1350;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#F6F4EF';
  ctx.fillRect(0, 0, 1080, 1350);

  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath();
  ctx.roundRect(60, 60, 960, 1230, 42);
  ctx.fill();
  ctx.strokeStyle = '#E7E0D6';
  ctx.lineWidth = 3;
  ctx.stroke();

  ctx.textAlign = 'center';
  ctx.fillStyle = '#C2410C';
  ctx.font = '800 44px Arial';
  ctx.fillText('AQICalc', 540, 170);

  ctx.fillStyle = '#78716C';
  ctx.font = '600 32px Arial';
  ctx.fillText('AQI TO CIGARETTE REPORT', 540, 225);

  ctx.fillStyle = '#1C1917';
  ctx.font = '700 40px Arial';
  ctx.fillText('AQI ' + result.aqi + '  |  ' + result.level, 540, 330);

  ctx.fillStyle = '#C2410C';
  ctx.font = '900 230px Arial';
  ctx.fillText(result.perDay, 540, 590);

  ctx.fillStyle = '#1C1917';
  ctx.font = '700 42px Arial';
  ctx.fillText('cigarettes per day', 540, 660);

  const boxes = [
    ['PM2.5', result.pm],
    ['Per Week', result.perWeek],
    ['Per Month', result.perMonth]
  ];

  boxes.forEach((box, i) => {
    const x = 110 + i * 295;
    ctx.fillStyle = '#FBF9F5';
    ctx.beginPath();
    ctx.roundRect(x, 740, 270, 190, 28);
    ctx.fill();
    ctx.strokeStyle = '#E7E0D6';
    ctx.stroke();

    ctx.fillStyle = '#1C1917';
    ctx.font = '800 52px Arial';
    ctx.fillText(box[1], x + 135, 835);

    ctx.fillStyle = '#78716C';
    ctx.font = '600 30px Arial';
    ctx.fillText(box[0], x + 135, 885);
  });

  ctx.fillStyle = '#44403C';
  ctx.font = '400 34px Arial';
  const words = result.msg.split(' ');
  let line = '';
  let y = 1030;
  words.forEach(word => {
    const test = line ? line + ' ' + word : word;
    if (ctx.measureText(test).width > 820) {
      ctx.fillText(line, 540, y);
      line = word;
      y += 48;
    } else {
      line = test;
    }
  });
  ctx.fillText(line, 540, y);

  ctx.fillStyle = '#78716C';
  ctx.font = '600 30px Arial';
  ctx.fillText('pandeyujjwal975.github.io/aqicalc', 540, 1215);

  const link = document.createElement('a');
  link.download = 'aqicalc-report-aqi-' + result.aqi + '.png';
  link.href = canvas.toDataURL('image/png');
  link.click();

  showToast('PNG report downloaded');
}

calcBtn.addEventListener('click', calculate);

aqiRange.addEventListener('input', () => {
  aqiInput.value = aqiRange.value;
  calculate();
});

aqiInput.addEventListener('input', () => {
  if (aqiInput.value !== '') {
    aqiRange.value = Math.max(0, Math.min(500, parseInt(aqiInput.value, 10) || 0));
  }
});

aqiInput.addEventListener('keydown', e => {
  if (e.key === 'Enter') calculate();
});

document.querySelectorAll('.quick-btns button').forEach(btn => {
  btn.addEventListener('click', () => {
    aqiInput.value = btn.dataset.aqi;
    calculate();
    resultBox.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });
});

shareBtn.addEventListener('click', openSheet);
downloadBtn.addEventListener('click', downloadPNG);
closeSheet.addEventListener('click', closeShareSheet);

sheetOverlay.addEventListener('click', e => {
  if (e.target === sheetOverlay) closeShareSheet();
});

document.getElementById('waShare').addEventListener('click', () => {
  window.open('https://wa.me/?text=' + encodeURIComponent(shareText()), '_blank');
});

document.getElementById('tgShare').addEventListener('click', () => {
  window.open('https://t.me/share/url?url=' + encodeURIComponent('https://pandeyujjwal975.github.io/aqicalc/') + '&text=' + encodeURIComponent(shareText()), '_blank');
});

document.getElementById('emailShare').addEventListener('click', () => {
  window.location.href = 'mailto:?subject=' + encodeURIComponent('AQI Report: ' + result.perDay + ' cigarettes per day') + '&body=' + encodeURIComponent(shareText());
});

document.getElementById('copyShare').addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(shareText());
    showToast('Result copied');
  } catch (e) {
    const ta = document.createElement('textarea');
    ta.value = shareText();
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    ta.remove();
    showToast('Result copied');
  }
  closeShareSheet();
});

document.getElementById('pngShare').addEventListener('click', () => {
  closeShareSheet();
  downloadPNG();
});

document.getElementById('moreShare').addEventListener('click', async () => {
  if (navigator.share) {
    try {
      await navigator.share({
        title: 'AQI to Cigarette Calculator',
        text: shareText(),
        url: 'https://pandeyujjwal975.github.io/aqicalc/'
      });
      closeShareSheet();
    } catch (e) {}
  } else {
    showToast('More share is not supported on this browser');
  }
});

calculate();