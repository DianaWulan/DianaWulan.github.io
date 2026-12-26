// Edit this file to add new projects, skills, experiences, or update contact links.
// Both English ("en") and Indonesian ("id") copy live here for easy maintenance.

window.PORTFOLIO_DATA = {
  profile: {
    name: "Diana Wulandari",
    email: "diana.dianawulandari@gmail.com",
    linkedin: "https://www.linkedin.com/in/dianawulandari",
    github: "https://github.com/DianaWulan",
    cvUrl: ""
  },
  content: {
    en: {
      nav: {
        about: "About",
        skills: "Skills",
        projects: "Projects",
        experience: "Experience",
        contact: "Contact"
      },
      hero: {
        badge: "QA Automation & SDET",
        title: "Building reliable mobile & web quality through thoughtful automation.",
        subtitle:
          "Hi, I'm Diana Wulandari. I design resilient test frameworks, mobile automation suites, and quality gates that help engineering teams ship with confidence.",
        ctaPrimary: "View Projects →",
        ctaSecondary: "Get in Touch",
        profileCard: {
          initials: "DW",
          role: "SDET · Digital Banking",
          status: "● Open to connect"
        },
        stats: [
          { label: "Focus", value: "Mobile & API Test Automation" },
          { label: "Primary Stack", value: "Appium, Katalon, Groovy, Python" },
          { label: "Domain", value: "Digital Banking & Core Systems" },
          { label: "Availability", value: "Open to connect on LinkedIn" }
        ]
      },
      about: {
        heading: "About Me",
        paragraphs: [
          "I am a Software Development Engineer in Test (SDET) & QA Automation Engineer focused on mobile banking applications, multi-platform UI verification, and end-to-end regression reliability.",
          "My work centers on turning repetitive manual checks into maintainable, self-healing automation suites, complete with structured test data matrices, deterministic assertions, and clear defect reporting."
        ]
      },
      skills: {
        heading: "Skills & Tech Stack",
        lead: "Tools and practices I use to keep releases fast, traceable, and defect-free.",
        groups: [
          {
            title: "Mobile & Web Automation",
            items: ["Appium", "Katalon Studio", "Playwright", "Selenium", "TestNG", "Cucumber (BDD)", "Maven"]
          },
          {
            title: "API, Security & Performance",
            items: ["Postman", "JMeter", "OWASP ZAP", "REST API Testing", "Security Headers & Auth QA", "ISO 8583 Simulation"]
          },
          {
            title: "Languages & QA Ops",
            items: ["Java", "Groovy", "Python", "JavaScript", "Git & GitHub", "GitHub Actions", "Jira & Test Management"]
          }
        ]
      },
      projects: {
        heading: "Featured Projects",
        lead: "Selected QA automation, API, and performance testing projects.",
        allFilter: "All",
        items: [
          {
            title: "Mobile Banking E2E Automation Suite",
            category: "Mobile QA",
            year: "2026",
            impact: "Appium & Katalon E2E mobile regression",
            description:
              "Modular mobile test automation covering onboarding, fund transfers, QR payments, and account inquiry with structured test data.",
            tags: ["Katalon", "Appium", "Groovy", "Mobile QA"],
            links: [
              { label: "Product Page (M-Smile)", url: "https://play.google.com/store/apps/details?id=com.msmile.bankmega&hl=id" }
            ]
          },
          {
            title: "Playwright Web E2E + CI & Discord Reporting",
            category: "Web UI",
            year: "2026",
            impact: "POM + GitHub Actions CI + Discord test alerts",
            description:
              "End-to-end Playwright test framework for SwagLabs using Page Object Model, 19 feature-grouped specs, visual assertions, automated GitHub Actions CI, and Discord pass/fail notifications.",
            tags: ["Playwright", "GitHub Actions", "POM", "Discord Webhook"],
            links: [
              { label: "View Repository", url: "https://github.com/DianaWulan/Playwright-Project-v01" }
            ]
          },
          {
            title: "WEB UI Automation with Katalon (BStack Demo)",
            category: "Web UI",
            year: "Feb 2025",
            impact: "End-to-end web UI regression with Katalon",
            description:
              "Automated web UI test scenarios on BStack Demo covering product browsing, cart flow, and checkout verification using Katalon Studio.",
            tags: ["Katalon Studio", "Web UI", "E2E Testing"],
            links: [
              { label: "View Repository", url: "https://github.com/DianaWulan/WEB-UI-Automation-Katalon" }
            ]
          },
          {
            title: "WEB UI Automation (Swag Labs)",
            category: "Web UI",
            year: "Jan 2025",
            impact: "BDD Cucumber + Selenium + TestNG framework",
            description:
              "Web UI automation suite for Swag Labs built with Selenium WebDriver, TestNG, and Cucumber Gherkin scenarios for readable test coverage.",
            tags: ["Selenium", "TestNG", "Cucumber", "Java"],
            links: [
              { label: "View Repository", url: "https://github.com/DianaWulan/WEB-UI-Automation-SwagLabs" }
            ]
          },
          {
            title: "QA Security - Web & API (OWASP ZAP & Pytest)",
            category: "Security QA",
            year: "2026",
            impact: "OWASP ZAP DAST scan + Pytest security baseline CI",
            description:
              "Defensive Web and API security testing suite targeting a local OWASP Juice Shop lab, automating unauthenticated access checks, security header audits, and OWASP ZAP baseline scans in GitHub Actions.",
            tags: ["OWASP ZAP", "Pytest", "Web & API Security", "GitHub Actions"],
            links: [
              { label: "View Repository", url: "https://github.com/DianaWulan/QA-Security-Web" }
            ]
          },
          {
            title: "API Automation Testing (FakeRestAPI)",
            category: "API & Performance",
            year: "2025",
            impact: "Postman validation to Cucumber + Maven + TestNG suite",
            description:
              "Exploratory API testing in Postman followed by a structured automated API test suite using Cucumber, Maven, and TestNG against FakeRestAPI.",
            tags: ["Cucumber", "Maven", "TestNG", "REST API"],
            links: [
              { label: "View Repository", url: "https://github.com/DianaWulan/API-Automation-FakeRestAPI" }
            ]
          },
          {
            title: "API Performance (Load) Testing",
            category: "API & Performance",
            year: "Dec 2024",
            impact: "Load & response-time profiling with JMeter",
            description:
              "Performance and load testing on API endpoints using Apache JMeter to evaluate throughput, latency, and error rates under concurrent virtual users.",
            tags: ["Apache JMeter", "Load Testing", "API Testing"],
            links: [
              { label: "View Repository", url: "https://github.com/DianaWulan/JMeter-API-Test" }
            ]
          },
          {
            title: "API Testing with Postman (FakeRestAPI)",
            category: "API & Performance",
            year: "2024",
            impact: "Structured request collections & assertions",
            description:
              "Functional REST API testing on FakeRestAPI using Postman collections, environment variables, and response status/payload assertions.",
            tags: ["Postman", "REST API", "Assertions"],
            links: [
              { label: "View Repository", url: "https://github.com/DianaWulan/API-Automation-FakeRestAPI" }
            ]
          }
        ]
      },
      experience: {
        heading: "Experience",
        items: [
          {
            role: "Software Quality Assurance (Katalon)",
            org: "Bank Mega · South Jakarta, Indonesia",
            period: "Sep 2025 - Present",
            points: [
              "Designing and maintaining automated mobile banking regression suites using Katalon Studio and Appium.",
              "Standardizing verification patterns, data-driven test cases, and dynamic screenshot evidence for QA sign-offs.",
              "Collaborating closely with engineering and product teams to triage defects and prevent regressions."
            ]
          },
          {
            role: "Quality Engineer Intern",
            org: "VCGamers · Bekasi Regency, West Java, Indonesia",
            period: "Mar 2025 - Sep 2025",
            points: [
              "Assisted in preparing checklists and test cases for feature and system testing.",
              "Identified, documented, and reported bugs clearly and promptly with sufficient detail for fixes.",
              "Created concise reports summarizing test coverage, test results, and key findings.",
              "Provided feedback regarding features, usability, and issues identified during testing."
            ]
          }
        ]
      },
      contact: {
        heading: "Let's Connect",
        lead: "Feel free to reach out on LinkedIn, explore my repositories on GitHub, or send an email.",
        linkedinLabel: "LinkedIn Profile",
        githubLabel: "GitHub Profile",
        copyEmailLabel: "Copy Email",
        copiedMessage: "Email address copied to clipboard.",
        downloadCvLabel: "Download CV",
        cvUnavailableMessage: "CV PDF is available upon request via LinkedIn or email."
      },
      footer: {
        text: "Diana Wulandari. Built for easy updates and GitHub Pages.",
        backToTop: "Back to top"
      }
    },
    id: {
      nav: {
        about: "Tentang",
        skills: "Keahlian",
        projects: "Proyek",
        experience: "Pengalaman",
        contact: "Kontak"
      },
      hero: {
        badge: "QA Automation & SDET",
        title: "Menjaga kualitas aplikasi mobile & web lewat otomasi yang andal.",
        subtitle:
          "Halo, saya Diana Wulandari. Saya merancang framework pengujian, otomasi aplikasi mobile, dan quality gate agar tim engineering bisa merilis produk dengan percaya diri.",
        ctaPrimary: "Lihat Proyek →",
        ctaSecondary: "Hubungi Saya",
        profileCard: {
          initials: "DW",
          role: "SDET · Digital Banking",
          status: "● Terbuka terhubung"
        },
        stats: [
          { label: "Fokus", value: "Otomasi Pengujian Mobile & API" },
          { label: "Stack Utama", value: "Appium, Katalon, Groovy, Python" },
          { label: "Domain", value: "Digital Banking & Core Systems" },
          { label: "Status", value: "Terbuka terhubung di LinkedIn" }
        ]
      },
      about: {
        heading: "Tentang Saya",
        paragraphs: [
          "Saya adalah Software Development Engineer in Test (SDET) & QA Automation Engineer yang berfokus pada aplikasi mobile banking, verifikasi UI lintas platform, dan keandalan regresi end-to-end.",
          "Pekerjaan saya berfokus mengubah pengujian manual yang berulang menjadi suite otomasi yang mudah dirawat, lengkap dengan matriks data uji terstruktur, asersi deterministik, dan pelaporan temuan yang jelas."
        ]
      },
      skills: {
        heading: "Keahlian & Tech Stack",
        lead: "Tools dan praktik yang saya gunakan agar rilis tetap cepat, terukur, dan minim cacat.",
        groups: [
          {
            title: "Otomasi Mobile & Web",
            items: ["Appium", "Katalon Studio", "Playwright", "Selenium", "TestNG", "Cucumber (BDD)", "Maven"]
          },
          {
            title: "API, Security & Performance",
            items: ["Postman", "JMeter", "OWASP ZAP", "REST API Testing", "Security Headers & Auth QA", "Simulasi ISO 8583"]
          },
          {
            title: "Bahasa & QA Ops",
            items: ["Java", "Groovy", "Python", "JavaScript", "Git & GitHub", "GitHub Actions", "Jira & Manajemen Uji"]
          }
        ]
      },
      projects: {
        heading: "Proyek Pilihan",
        lead: "Kumpulan proyek otomasi QA, pengujian API, dan performance testing.",
        allFilter: "Semua",
        items: [
          {
            title: "Suite Otomasi E2E Mobile Banking",
            category: "Mobile QA",
            year: "2026",
            impact: "Otomasi regresi mobile E2E dengan Appium & Katalon",
            description:
              "Otomasi pengujian mobile modular yang mencakup onboarding, transfer dana, pembayaran QR, dan cek saldo dengan data uji terstruktur.",
            tags: ["Katalon", "Appium", "Groovy", "Mobile QA"],
            links: [
              { label: "Halaman Produk (M-Smile)", url: "https://play.google.com/store/apps/details?id=com.msmile.bankmega&hl=id" }
            ]
          },
          {
            title: "Playwright Web E2E + CI & Notifikasi Discord",
            category: "Web UI",
            year: "2026",
            impact: "POM + GitHub Actions CI + laporan Discord otomatis",
            description:
              "Framework pengujian E2E Playwright untuk SwagLabs dengan Page Object Model, 19 file spec per fitur, visual assertion, CI otomatis lewat GitHub Actions, serta notifikasi hasil tes ke Discord.",
            tags: ["Playwright", "GitHub Actions", "POM", "Discord Webhook"],
            links: [
              { label: "Lihat Repository", url: "https://github.com/DianaWulan/Playwright-Project-v01" }
            ]
          },
          {
            title: "WEB UI Automation with Katalon (BStack Demo)",
            category: "Web UI",
            year: "Feb 2025",
            impact: "Regresi Web UI end-to-end dengan Katalon Studio",
            description:
              "Skenario pengujian Web UI otomatis pada BStack Demo mencakup penelusuran produk, keranjang belanja, hingga verifikasi checkout menggunakan Katalon Studio.",
            tags: ["Katalon Studio", "Web UI", "E2E Testing"],
            links: [
              { label: "Lihat Repository", url: "https://github.com/DianaWulan/WEB-UI-Automation-Katalon" }
            ]
          },
          {
            title: "WEB UI Automation (Swag Labs)",
            category: "Web UI",
            year: "Jan 2025",
            impact: "Framework BDD Cucumber + Selenium + TestNG",
            description:
              "Suite otomasi Web UI untuk Swag Labs menggunakan Selenium WebDriver, TestNG, dan skenario Cucumber Gherkin agar cakupan uji mudah dibaca.",
            tags: ["Selenium", "TestNG", "Cucumber", "Java"],
            links: [
              { label: "Lihat Repository", url: "https://github.com/DianaWulan/WEB-UI-Automation-SwagLabs" }
            ]
          },
          {
            title: "QA Security - Web & API (OWASP ZAP & Pytest)",
            category: "Security QA",
            year: "2026",
            impact: "OWASP ZAP DAST scan + Pytest security baseline CI",
            description:
              "Suite pengujian keamanan defensif Web dan API pada lab lokal OWASP Juice Shop, mengotomasi validasi akses tanpa autentikasi, audit security headers, serta pemindaian OWASP ZAP di GitHub Actions.",
            tags: ["OWASP ZAP", "Pytest", "Web & API Security", "GitHub Actions"],
            links: [
              { label: "Lihat Repository", url: "https://github.com/DianaWulan/QA-Security-Web" }
            ]
          },
          {
            title: "API Automation Testing (FakeRestAPI)",
            category: "API & Performance",
            year: "2025",
            impact: "Dari validasi Postman ke suite Cucumber + Maven + TestNG",
            description:
              "Pengujian API eksploratif di Postman yang dilanjutkan dengan suite otomasi API terstruktur menggunakan Cucumber, Maven, dan TestNG pada FakeRestAPI.",
            tags: ["Cucumber", "Maven", "TestNG", "REST API"],
            links: [
              { label: "Lihat Repository", url: "https://github.com/DianaWulan/API-Automation-FakeRestAPI" }
            ]
          },
          {
            title: "API Performance (Load) Testing",
            category: "API & Performance",
            year: "Des 2024",
            impact: "Pengujian beban & waktu respons dengan JMeter",
            description:
              "Pengujian performa dan beban pada endpoint API menggunakan Apache JMeter untuk mengevaluasi throughput, latensi, dan rasio error saat beban pengguna bersamaan.",
            tags: ["Apache JMeter", "Load Testing", "API Testing"],
            links: [
              { label: "Lihat Repository", url: "https://github.com/DianaWulan/JMeter-API-Test" }
            ]
          },
          {
            title: "API Testing with Postman (FakeRestAPI)",
            category: "API & Performance",
            year: "2024",
            impact: "Koleksi request & asersi API terstruktur",
            description:
              "Pengujian fungsional REST API pada FakeRestAPI menggunakan koleksi Postman, variabel environment, serta asersi status dan payload respons.",
            tags: ["Postman", "REST API", "Assertions"],
            links: [
              { label: "Lihat Repository", url: "https://github.com/DianaWulan/API-Automation-FakeRestAPI" }
            ]
          }
        ]
      },
      experience: {
        heading: "Pengalaman",
        items: [
          {
            role: "Software Quality Assurance (Katalon)",
            org: "Bank Mega · Jakarta Selatan, Indonesia",
            period: "Sep 2025 - Sekarang",
            points: [
              "Merancang dan memelihara suite regresi otomatis untuk aplikasi mobile banking menggunakan Katalon Studio dan Appium.",
              "Menstandardisasi pola verifikasi, data-driven test cases, dan pengambilan bukti screenshot dinamis untuk kebutuhan sign-off QA.",
              "Berkolaborasi erat dengan tim developer dan produk untuk menelusuri defect serta mencegah regresi."
            ]
          },
          {
            role: "Quality Engineer Intern",
            org: "VCGamers · Kabupaten Bekasi, Jawa Barat, Indonesia",
            period: "Mar 2025 - Sep 2025",
            points: [
              "Membantu menyusun checklist dan test case untuk pengujian fitur maupun sistem.",
              "Mengidentifikasi, mendokumentasikan, dan melaporkan bug secara jelas dan cepat dengan detail yang memadai untuk perbaikan.",
              "Menyusun laporan ringkas mengenai cakupan pengujian, hasil tes, dan temuan utama.",
              "Memberikan masukan terkait fitur, usability, dan kendala yang ditemukan selama pengujian."
            ]
          }
        ]
      },
      contact: {
        heading: "Mari Terhubung",
        lead: "Silakan terhubung lewat LinkedIn, lihat repositori saya di GitHub, atau kirim email.",
        linkedinLabel: "Profil LinkedIn",
        githubLabel: "Profil GitHub",
        copyEmailLabel: "Salin Email",
        copiedMessage: "Alamat email berhasil disalin.",
        downloadCvLabel: "Unduh CV",
        cvUnavailableMessage: "CV PDF tersedia berdasarkan permintaan melalui LinkedIn atau email."
      },
      footer: {
        text: "Diana Wulandari. Dibuat agar mudah diperbarui dan siap untuk GitHub Pages.",
        backToTop: "Kembali ke atas"
      }
    }
  }
};
