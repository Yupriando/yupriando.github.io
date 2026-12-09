/*
 * ==========================================================
 *  DATA PORTOFOLIO — edit file ini untuk mengganti isi web.
 *  Semua teks, skill, proyek, dan pengalaman ada di sini.
 * ==========================================================
 */

export const profile = {
  name: "Yupri",
  logo: "yupri",
  title: "Software Developer · IT Enthusiast",
  initial: "Y",
  photo: "assets/foto-profil.jpg", // versi kecil dari aset-asli/foto.jpg (kalau tidak ada, tampil inisial)
  email: "yupriandoo@gmail.com",
  cv: "assets/cv.pdf", // file CV ada di public/assets/cv.pdf
  roles: ["Software Developer", "IT Student", "Problem Solver", "Bug Fisher"],
  // satu baris jelas untuk recruiter (tampil di bawah tagline hero)
  headline:
    "Computer Science student at BINUS University · building web, mobile & backend apps · open to internships",
  // tambahan di akhir headline, berupa link ke kartu publikasi (bagian Experience)
  headlineLink: { text: "IEEE-published researcher", href: "#publications" },
  heroDesc:
    "Just chilling out at sea, fishing for bugs. Want to get to know me better? Dive in with me.",
  facts: [
    ["pin", "Indonesia"],
    ["cap", "Computer Science @ BINUS"],
    ["fish", "Aquascape hobbyist"],
  ],
  aboutLead:
    "I'm a developer who believes good code is like an ocean ecosystem: tidy, connected, and alive.",
  aboutText:
    "Day to day, I build software, from web and mobile apps to the backend services behind them. I love solving problems, learning new tech, and making things people actually use.",
  // Ditampilkan sebagai objek JavaScript di kartu kode
  code: [
    ["name", "Yupri"],
    ["role", "Software Developer"],
    ["location", "Indonesia 🇮🇩"],
    ["hobbies", ["coding", "working out"]],
    ["favoriteFish", "Black Marlin"],
    ["fuel", "coffee"],
    ["openToCollab", true],
  ],
  stats: [
    { value: 2, suffix: "+", label: "Years coding" },
    { source: "github", suffix: "", label: "Projects shipped" }, // otomatis: jumlah repo di bagian Projects
    { source: "demos", suffix: "", label: "Live demos" }, // otomatis: proyek yang punya demo (badge LIVE)
    { text: "∞", label: "Cups of coffee" },
  ],
};

// Persentase skill baru (TypeScript, Dart, Java, C++, NestJS, REST API, Socket.IO, Supabase, Prisma, Vercel)
// masih perkiraan dari proyek di GitHub — sesuaikan dengan kemampuanmu.
export const skillGroups = [
  {
    wide: true, // lebar penuh, skill dua kolom
    icon: "code",
    name: "Languages",
    items: [
      ["Dart", 70],
      ["JavaScript", 50],
      ["Python", 50],
      ["Java", 50],
      ["TypeScript", 45],
      ["C++", 45],
    ],
  },
  {
    icon: "server",
    name: "Backend",
    items: [
      ["REST API & Swagger", 55],
      ["Node.js / Express", 50],
      ["NestJS", 45],
      ["Socket.IO", 45],
    ],
  },
  {
    icon: "database",
    name: "Database & Cloud",
    items: [
      ["MySQL", 70],
      ["PostgreSQL / Supabase", 70],
      ["Vercel", 65],
      ["Prisma", 50],
    ],
  },
  {
    icon: "phone",
    name: "Mobile & Game",
    items: [
      ["Flutter", 75],
      ["Android Studio", 70],
      ["Unity (C#)", 50],
    ],
  },
  {
    icon: "monitor",
    name: "Frontend",
    items: [
      ["HTML & CSS", 55],
      ["React", 35],
    ],
  },
  {
    wide: true, // lebar penuh, skill dua kolom
    icon: "toolbox",
    name: "Tools & More",
    items: [
      ["Git & GitHub", 70],
      ["Figma (UI/UX)", 70],
    ],
  },
];

// Titik di radar sonar: sudut (derajat, 0 = kanan) dan jarak dari pusat (0–1). Samakan dengan skillGroups.
export const sonarBlips = [
  ["React", -60, 0.55],
  ["Node.js", -20, 0.8],
  ["JavaScript", 25, 0.45],
  ["Flutter", 70, 0.75],
  ["MySQL", 120, 0.6],
  ["Git", 165, 0.8],
  ["Python", 200, 0.4],
  ["Figma", 245, 0.72],
  ["Unity", 140, 0.32],
  ["TypeScript", 285, 0.88],
  ["NestJS", -30, 0.28],
  ["Supabase", 98, 0.42],
];

// TypeScript & Flutter dipindah ke kartu skill karena sudah dipakai di proyek
export const learning = ["Android Studio", "IoT / ESP32"];

export const projectFilters = [
  ["all", "All"],
  ["live", "▶ Try it live"],
  ["web", "Web"],
  ["mobile", "Mobile"],
  ["backend", "Backend"],
  ["game", "Game"],
  ["design", "Design"],
];

/*
 * PROYEK — diambil otomatis dari GitHub saat halaman dibuka.
 * Repo baru yang belum ada di `projects` tetap muncul (pakai deskripsi & bahasa dari GitHub).
 * Daftar di bawah dipakai untuk merapikan tampilan + cadangan kalau GitHub tidak bisa diakses.
 *
 *   repo     : nama repo persis seperti di GitHub
 *   demo     : link yang bisa dicoba pengunjung (dibuka di jendela "Coba Langsung")
 *   demoType : 'app' (aplikasi web) | 'api' (dokumentasi API yang bisa dicoba) | 'design'
 *   embed    : false kalau situsnya menolak ditampilkan di dalam iframe → langsung buka tab baru
 *   thumb    : gambar tampilan proyek (16:9, taruh di public/assets/proyek/). Kosong = emoji
 *   Kalau repo punya "Website" di pengaturan GitHub, itu otomatis dipakai sebagai demo.
 */
export const github = {
  username: "Yupriando",
  hide: ["yupriando.github.io"], // repo yang tidak ditampilkan
  brokenDemos: ["https://savely-api.vercel.app"], // link "Website" di GitHub yang sudah mati
};

export const projects = [
  {
    repo: "Hapki-Snap",
    thumb: "assets/proyek/hapki-snap.webp", // tampilan proyek (16:9)
    title: "Hapki Snap",
    cat: "web",
    emoji: "📸",
    theme: "m2",
    desc: "An event photo wall: guests snap photos with color filters, the shots appear instantly on the big screen as a scrolling ticker, and admins moderate everything from a dashboard. Used live at Hapkido Gathering 2026, with 127 photos from guests.",
    tags: ["HTML", "JavaScript", "Camera"],
    // mode demo (?demo=1): foto tidak diunggah ke database acara, hanya tampil di layar demo di browser pengunjung
    demo: "https://hapki-snap.vercel.app/?demo=1",
    demoType: "app",
    demoLabel: "📱 Guest phone",
    demoSplit: {
      label: "🖥️ Big screen",
      url: "https://hapki-snap.vercel.app/display.html?demo=1",
      // screenshot layar di acara sungguhan (wajah & nama tamu di-blur)
      real: {
        img: "assets/proyek/hapki-snap-event.webp",
        alt: "The real HapkiSnap wall at Hapkido Gathering 2026, guest faces and names blurred",
        caption:
          "Hapkido Gathering 2026 · 25 Oct 2026 · 127 photos posted by guests (faces & names blurred for privacy)",
        url: "https://hapki-snap.vercel.app/", // web asli yang dipakai tamu di acara
      },
    },
    demoNote:
      'Used for real at hapki-snap.vercel.app during Hapkido Gathering 2026 (127 photos, see "Real event"). Try it: check in, snap a photo and post it, it lands on the big screen. Demo mode, photos stay in your browser.',
  },
  {
    repo: "BulkIn",
    thumb: "assets/proyek/bulkin.webp", // tampilan proyek (16:9)
    title: "BulkIn",
    cat: "mobile",
    emoji: "💪",
    theme: "m1",
    desc: "An Android app for bulking programs: log daily meals, calories, protein, and body weight. Just pick a food and enter its weight, and the rest is calculated automatically.",
    tags: ["Flutter", "Express", "Supabase", "Claude API"],
    demo: "https://bulkin-app.vercel.app/", // versi web Flutter (Vercel; /api diteruskan ke backend bulk-in.vercel.app)
    demoType: "app",
    demoMobile: true,
    demoLogin: { email: "demo@bulkin.app", password: "bulkin-demo" }, // akun demo bersama, sudah berisi data contoh
    apk: "https://github.com/Yupriando/BulkIn/raw/main/apk/BulkIn-v1.0.0.apk", // tombol "APK ↓" di kartu
  },
  {
    repo: "Bebaca",
    thumb: "assets/proyek/bebaca.webp", // tampilan proyek (16:9)
    title: "Bebaca",
    cat: "mobile",
    emoji: "📖",
    theme: "m5",
    desc: "A reading-practice app for kids. Flutter frontend, Node.js + Express backend, with Supabase (Postgres + Auth) as the database.",
    tags: ["Flutter", "Node.js", "Supabase"],
    demo: "https://bebaca-app.vercel.app/", // versi web Flutter (build/web, di-deploy ke Vercel)
    demoType: "app",
    demoMobile: true, // buka langsung dalam bingkai ponsel
    demoLogin: { email: "demo@bebaca.app", password: "bebaca-demo" }, // akun demo bersama untuk pengunjung
    apk: "https://github.com/Yupriando/Bebaca/raw/main/release/Bebaca-v1.0.0.apk", // tombol "APK ↓" di kartu
  },
  {
    repo: "NoteNook",
    thumb: "assets/proyek/notenook.webp", // tampilan aplikasi (16:9)
    title: "NoteNook",
    cat: "mobile",
    emoji: "🗒️",
    theme: "m3",
    desc: "A cross-platform notes app: create, organize, and manage notes, complete with login, messaging, and media sharing.",
    tags: ["Flutter", "Express", "MySQL", "Socket.IO", "JWT"],
  },
  {
    repo: "Savely",
    thumb: "assets/proyek/savely.webp", // tampilan proyek (16:9)
    title: "Savely",
    cat: "mobile",
    emoji: "💰",
    theme: "m4",
    desc: "A mobile app that helps you manage your savings and spending: multiple wallets, monthly budgets, bills, wishlist savings goals, and reports with spending insights.",
    tags: ["Flutter", "Riverpod", "TypeScript", "Supabase"],
    demo: "https://savely-app-six.vercel.app/", // versi web Flutter (Vercel), backend savely-api.vercel.app
    demoType: "app",
    demoMobile: true,
    demoLogin: { email: "demo@savely.app", password: "savely-demo" }, // akun demo bersama, sudah berisi data contoh
    apk: "https://github.com/Yupriando/Savely/raw/main/release/Savely.apk", // tombol "APK ↓" di kartu
  },
  {
    repo: "WSpeedrun-Microservices",
    thumb: "assets/proyek/wspeedrun.webp", // tampilan Swagger API (16:9)
    title: "WSpeedrun Microservices",
    cat: "backend",
    emoji: "⏱️",
    theme: "m6",
    desc: "A microservices backend for speedrun submissions, game categories, leaderboards, and authentication, split into Auth, Game, and Run services.",
    tags: ["NestJS", "TypeScript", "Prisma", "JWT", "Microservices"],
    // Swagger statis di public/demos/wspeedrun (spesifikasi dibuat dari kode NestJS tiap service)
    demo: "demos/wspeedrun/index.html",
    demoType: "docs",
  },
  {
    repo: "TKJ-Quiz",
    thumb: "assets/proyek/tkj-quiz.webp", // tampilan proyek (16:9)
    title: "TKJ Quiz",
    cat: "game",
    emoji: "🎮",
    theme: "m1",
    desc: "An educational quiz game for learning Computer & Network Engineering: four levels, multiple choice, scoring, and right/wrong answer feedback.",
    tags: ["Unity", "C#"],
    apk: "https://github.com/Yupriando/TKJ-Quiz/raw/main/Apk/TKJ%20Quiz.apk", // tombol "APK ↓" di kartu
  },
  {
    repo: "NoiseCore-Website",
    thumb: "assets/proyek/noisecore-website.webp", // tampilan proyek (16:9)
    title: "NoiseCore Website",
    cat: "web",
    emoji: "🎧",
    theme: "m4",
    desc: "A responsive e-commerce website for audio lovers: a catalog of headphones, earbuds, and speakers, product promos, and member sign-up.",
    tags: ["HTML", "CSS", "JavaScript"],
    demo: "https://yupriando.github.io/NoiseCore-Website/",
    demoType: "app",
  },
  {
    repo: "NoiseCore-Figma",
    thumb: "assets/proyek/noisecore-figma.webp", // tampilan proyek (16:9)
    title: "NoiseCore UI/UX",
    cat: "design",
    emoji: "🎨",
    theme: "m2",
    desc: "UI/UX design for the NoiseCore audio e-commerce platform, made in Figma.",
    tags: ["Figma", "UI/UX"],
    demo: "https://www.figma.com/design/LZwzKnc34HwWa5pQCr44Xl/",
    demoType: "design",
    embed: false,
  },
];

// Diambil dari CV (public/assets/cv.pdf), urut dari yang terbaru. points & tags boleh dikosongkan.
// Publikasi ilmiah (tampil di bagian Experience, di atas timeline). Sumber: BibTeX dari IEEE Xplore.
// me = nama penulis yang ditebalkan. summary disusun dari judul & keyword penulis (bukan dari abstrak).
export const publications = [
  {
    publisher: "IEEE",
    title:
      "Continual Learning in Deep Neural Networks: Addressing Catastrophic Forgetting through Modern Approaches",
    authors: [
      "Jason Nathaniel Prijatno",
      "Naufal Maulana Ichlas",
      "Yupriando",
      "Hidayaturrahman",
      "Satriadi Putra Santika",
    ],
    me: "Yupriando",
    venue:
      "2026 10th International Conference on Information Technology, Information Systems and Electrical Engineering (ICITISEE)",
    venueShort: "ICITISEE 2026",
    location: "Yogyakarta, Indonesia",
    year: 2026,
    pages: "60–65",
    doi: "10.1109/ICITISEE73069.2026.11804242",
    url: "https://ieeexplore.ieee.org/document/11804242",
    summary:
      "How deep neural networks can keep learning new data without forgetting what they learned before, looking at modern approaches such as Elastic Weight Consolidation and Experience Replay and the stability–plasticity trade-off in domain-incremental learning.",
    tags: [
      "Continual Learning",
      "Catastrophic Forgetting",
      "Elastic Weight Consolidation",
      "Experience Replay",
      "Deep Learning",
    ],
  },
];

export const experiences = [
  {
    date: "2026 — Present",
    role: "Champion Division Staff",
    at: "Hapkido BINUS",
    points: [
      "Chairperson of PKM Hapkido BINUS (2026): led a community service program teaching Hapkido martial arts to junior high school students.",
      "Treasurer of Hapkido BINUS Gathering (2026): managed the budget and finances for a Halloween-themed gathering for Hapkido members.",
    ],
    tags: ["Leadership", "Teaching", "Event Management", "Finance"],
  },
  {
    date: "2025 — Present",
    role: "Dhamma & Social Division Staff",
    at: "KMBD BINUS",
    points: [
      "Event & Logistics Coordinator for DV Teach (2025): led event preparation and logistics coordination to support a successful event.",
      "Logistics Coordinator for Asadha Puja (2025): managed event logistics and coordinated equipment preparation with cross-functional teams.",
    ],
    tags: ["Event Management", "Logistics", "Teamwork"],
  },
  {
    date: "2025",
    role: "Freshmen Leader & Freshmen Partner B2029",
    at: "BINUS University",
    points: [
      "As Freshmen Leader, mentored new students in adapting to university life.",
      "As Freshmen Partner, supported freshmen through mentoring and academic guidance programs.",
    ],
    tags: ["Leadership", "Mentoring"],
  },
  {
    date: "2024 — Present",
    role: "Bachelor of Computer Science",
    at: "BINUS University",
    points: [
      "Relevant coursework: Programming, Data Structures, Database Systems, and Software Engineering.",
    ],
  },
  {
    date: "2023 — 2024",
    role: "Metaverse Club President",
    at: "SMK Negeri 1 Tanjungpinang",
    points: [
      "Led club activities and coordinated members in technology-related projects.",
      "Organized learning sessions introducing emerging technologies and digital innovation concepts.",
    ],
    tags: ["Leadership", "Communication"],
  },
  {
    date: "Jan — Jun 2023",
    role: "IT Support Intern",
    at: "Infotech Computer",
    points: [
      "Installed operating systems, configured software, and assembled PCs.",
      "Troubleshot hardware and software issues, performed routine maintenance, and provided technical support for laptops and desktops.",
    ],
    tags: ["PC Assembly", "OS Installation", "Troubleshooting"],
  },
  {
    date: "2021 — 2024",
    role: "Computer and Network Engineering",
    at: "SMK Negeri 1 Tanjungpinang",
    points: [
      "Studied computer hardware, networking fundamentals, operating systems, and IT troubleshooting.",
    ],
  },
];

export const socials = [
  { name: "GitHub", icon: "github", href: "https://github.com/Yupriando" },
  {
    name: "LinkedIn",
    icon: "linkedin",
    href: "https://linkedin.com/in/Yupriando",
  },
  {
    name: "Instagram",
    icon: "instagram",
    href: "https://www.instagram.com/yupriandoo?vrfl=MTYwcTAwMXgwdmduYg==",
  },
  { name: "Email", icon: "mail", href: `mailto:${profile.email}` },
];

// Celetukan si pemancing saat kapal diklik
export const boatLines = [
  "Waiting for a fish… and for the build 😴",
  "Strike! Oh wait, it's just a bug 🐛",
  "Code on the laptop, hook in the sea 🎣",
  "npm install fish --save 🐟",
  "Signal out at sea: 1 bar 📶",
  "Even fish need code review 🧐",
];
