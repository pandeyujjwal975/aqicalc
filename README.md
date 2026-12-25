<h1 align="center">
  <img src="https://api.iconify.design/fa6-solid/smoking.svg?color=%23C2410C" width="42" height="42">
  AQICalc
</h1>

<p align="center"><b>How many cigarettes are you smoking without smoking?</b></p>

<p align="center">
  AQICalc converts your city's <b>AQI</b> into a <b>cigarette equivalent per day</b>,<br>
  so polluted air becomes easy to understand.
</p>

<p align="center">
  <a href="https://pandeyujjwal975.github.io/aqicalc/">
    <img src="https://img.shields.io/badge/Live-Demo-C2410C?style=for-the-badge" alt="Live Demo">
  </a>
  <a href="https://pandeyujjwal975.github.io/aqicalc/docs.html">
    <img src="https://img.shields.io/badge/Read-Documentation-1C1917?style=for-the-badge" alt="Documentation">
  </a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white" alt="HTML5">
  <img src="https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white" alt="CSS3">
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black" alt="JavaScript">
  <img src="https://img.shields.io/badge/GitHub%20Pages-222222?style=flat-square&logo=githubpages&logoColor=white" alt="GitHub Pages">
</p>

---

## <img src="https://cdn-icons-png.flaticon.com/512/1828/1828884.png" width="22" height="22"> Features

- **Instant calculation** from AQI input or slider, with loader
- **Quick buttons** for AQI 50, 100, 200, 300, 450
- **Animated cigarette** that burns shorter as AQI increases
- **Smoke animation** from the burning tip
- **Result** per day, per week, and per month
- **PM2.5 value**, AQI level, and health message
- **Share** on WhatsApp, Telegram, Email, Copy, and More apps
- **Download report** as a PNG image
- **Fully responsive**, works on mobile

---

## <img src="https://cdn-icons-png.flaticon.com/512/2103/2103633.png" width="22" height="22"> How It Works

**Step 1: AQI to PM2.5**

PM2.5 is calculated using Indian AQI breakpoints:

| AQI | Level | PM2.5 (µg/m³) |
| --- | --- | --- |
| 0 - 50 | Good | 0 - 30 |
| 51 - 100 | Moderate | 31 - 60 |
| 101 - 200 | Poor | 61 - 90 |
| 201 - 300 | Very Poor | 91 - 120 |
| 301 - 400 | Severe | 121 - 250 |
| 401 - 500 | Severe+ | 251 - 500 |

**Step 2: PM2.5 to Cigarette**

Using the Berkeley Earth rule of thumb:

```text
22 µg/m³ PM2.5 = 1 cigarette per day

Cigarettes per day = PM2.5 / 22
```

**Example:** AQI 200, PM2.5 = 90, 90 / 22 = **4.1 cigarettes per day**

---

## <img src="https://cdn-icons-png.flaticon.com/512/2329/2329087.png" width="22" height="22"> Example Results

| AQI | PM2.5 | Cig / Day | Monthly |
| --- | --- | --- | --- |
| 50 | 30.0 | 1.4 | 40.9 |
| 100 | 60.0 | 2.7 | 81.8 |
| 200 | 90.0 | 4.1 | 122.7 |
| 300 | 120.0 | 5.5 | 163.6 |
| 450 | 374.2 | 17.0 | 510.3 |

---

## <img src="https://cdn-icons-png.flaticon.com/512/906/906324.png" width="22" height="22"> Tech Stack

- **HTML5** for page structure
- **CSS3** for design, cigarette, smoke, loader, and share sheet
- **JavaScript** for calculation, sharing, and PNG report
- **Canvas API** for generating the PNG report
- **Font Awesome** for icons
- **Google Fonts (Inter)** for typography

---

## <img src="https://cdn-icons-png.flaticon.com/512/716/716784.png" width="22" height="22"> Project Structure

```text
aqicalc/
├── index.html   (calculator page + loader)
├── docs.html    (documentation page)
├── style.css    (design + animation)
├── script.js    (calculation + share + PNG)
└── README.md    (this file)
```

---

## <img src="https://cdn-icons-png.flaticon.com/512/724/724954.png" width="22" height="22"> Run Locally

```bash
git clone https://github.com/pandeyujjwal975/aqicalc.git
cd aqicalc
```

Then open `index.html` in any browser. No installation needed.

---

## <img src="https://cdn-icons-png.flaticon.com/512/2111/2111615.png" width="22" height="22"> Contributing

Contributions are welcome.

1. Fork this repository
2. Create a branch: `git checkout -b feature-name`
3. Make your change and commit it
4. Push the branch and open a pull request
5. Found a bug? Open an issue with a screenshot

---

## <img src="https://cdn-icons-png.flaticon.com/512/564/564619.png" width="22" height="22"> Disclaimer

This is an estimate for awareness, not an exact medical equivalence. Cigarette smoke and polluted air harm the body in different ways. Real risk depends on age, health, exposure time, and mask use. For health advice, consult a doctor.

---

## <img src="https://cdn-icons-png.flaticon.com/512/1077/1077114.png" width="22" height="22"> Author

**Ujjwal Pandey**

- GitHub: [@pandeyujjwal975](https://github.com/pandeyujjwal975)
- Email: [pandeyujjwal975@gmail.com](mailto:pandeyujjwal975@gmail.com)

---

<p align="center">
  If this project helped you understand polluted air, give it a star.
</p>
