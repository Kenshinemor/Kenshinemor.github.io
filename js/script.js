"use strict";

/* ==================================================
   1. ELEMENT WEBSITE
================================================== */

const body = document.body;

const languageToggle = document.getElementById("languageToggle");
const themeToggle = document.getElementById("themeToggle");
const themeGlyph = document.getElementById("themeGlyph");

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");


/* ==================================================
   2. TERJEMAHAN BAHASA
================================================== */

const translations = {
    id: {
        // Navigasi
        navAbout: "Tentang",
        navSkills: "Keahlian",
        navProjects: "Proyek",
        navExperience: "Pengalaman",
        navContact: "Kontak",

        // Hero
        heroEyebrow: "PORTFOLIO · PROGRAMMER / SOFTWARE DEVELOPER",
        hello: "Halo, saya",
        heroTitle: "Full Stack Developer.",
        heroText: "Lulusan Teknik Informatika dengan pengalaman praktis dalam pengembangan web dan dukungan IT melalui kegiatan magang, proyek akademik, dan proyek pribadi. Menguasai Python, PHP, HTML, CSS, MySQL, pemecahan masalah IT (IT Troubleshooting), dengan minat yang kuat dalam mengembangkan solusi perangkat lunak yang praktis dan bermanfaat.",
        viewProjects: "Lihat proyek",
        downloadCv: "Unduh CV",
        contactMe: "Hubungi saya",
        profileCaption: "Programmer / Software Developer",
        scroll: "Gulir untuk menjelajah",

        // Tentang saya
        aboutEyebrow: "TENTANG SAYA",
        aboutHeading: 'Teknologi dengan <span>tujuan yang jelas.</span>',
        aboutText1: "Saya lulusan S1 Teknik Informatika dari Universitas Katolik De La Salle Manado. Saya tertarik pada pengembangan software, aplikasi web, pengelolaan data, dan pemecahan masalah secara sistematis.",
        aboutText2: "Saya pernah bekerja sebagai IT Support dan saat ini bekerja di area Raw Material. Pengalaman tersebut memberi saya sudut pandang operasional untuk memahami kebutuhan pengguna dan proses kerja.",
        aboutText3: "Melalui proyek pribadi dan akademik, saya berlatih merancang alur aplikasi, menghubungkan backend dengan database, serta membuat fitur sesuai kebutuhan pengguna.",

        educationLabel: "PENDIDIKAN",
        educationValue: "S1 Teknik Informatika",

        backgroundLabel: "LATAR BELAKANG",
        backgroundValue: "IT Support & Raw Material",
        backgroundText: "Pengalaman teknis dan pemahaman operasional.",

        focusLabel: "FOKUS",
        focusValue: "Software Development",
        focusText: "Aplikasi web, backend, dan database.",

        // Keahlian
        skillsEyebrow: "KEAHLIAN",
        skillsHeading: "Tools yang saya gunakan.",
        skillsSub: "Teknologi yang pernah digunakan dalam proses belajar dan pengembangan proyek.",
        skillNote: "Catatan: indikator visual bukan penilaian kemampuan atau sertifikasi.",

        // Proyek
        projectsEyebrow: "PROYEK PILIHAN",
        projectsHeading: 'Masalah nyata. <span>Solusi berbasis aplikasi.</span>',
        allGithub: "Lihat GitHub",

        recruitmentDesc: "Aplikasi untuk mengelola email lamaran, data kandidat, penyaringan posisi, file CV, dan ekspor data kandidat ke Excel.",

        maintenanceDesc: "Aplikasi untuk mencatat kerusakan mesin, menugaskan teknisi, mencatat perbaikan, memverifikasi hasil, dan memantau status mesin.",

        managementDesc: "Aplikasi manajemen proyek untuk konsultasi, pengajuan proyek, pembagian tim, aktivitas, notifikasi, dan pemantauan progres.",

        viewGithub: "Lihat GitHub",
        projectNote: "",

        // Pengalaman
        experienceEyebrow: "PENGALAMAN",
        experienceHeading: "Memahami teknologi dan operasional.",
        experienceSub: "Ringkasan pengalaman kerja dan pendidikan.",

        previousRole: "PENGALAMAN SEBELUMNYA",
        currentRole: "PEKERJAAN SAAT INI",
        educationRole: "PENDIDIKAN",

        itSupportDesc: "Memberikan dukungan teknis untuk memastikan sistem teknologi parkir beroperasi dengan baik, termasuk melakukan troubleshooting komputer, laptop, printer, dan mesin parkir. Bertanggung jawab atas instalasi dan pembaruan perangkat lunak, penanganan masalah jaringan LAN/Wi-Fi, pemeliharaan perangkat IT, serta membantu pengguna mengatasi kendala perangkat keras dan perangkat lunak.",

        rawMaterialTitle: "Raw Material Area",
        rawMaterialDesc: "Memantau dan mencatat data bahan baku untuk mendukung kelancaran produksi dan menjaga keakuratan data. Melakukan pemeriksaan kadar air, kondisi material, serta pengambilan sampel untuk pengujian laboratorium. Menyusun laporan produksi menggunakan Microsoft Excel, mengidentifikasi ketidaksesuaian material, dan berkoordinasi dengan tim Produksi serta Laboratorium untuk menangani kendala operasional, sekaligus memastikan pencatatan data dan prosedur kerja berjalan sesuai ketentuan perusahaan.",
        degree: "S1 Teknik Informatika",

        // Kontak
        contactHeading: "Punya peluang atau ide menarik?",
        contactText: "Saya terbuka untuk terhubung dan berdiskusi tentang peluang di bidang software development.",
        contactNote: "Tambahkan email profesional atau LinkedIn jika sudah siap dibagikan.",

        // Footer
        footerText: "Dibuat dengan HTML, CSS & JavaScript."
    },

    en: {
        // Navigation
        navAbout: "About",
        navSkills: "Skills",
        navProjects: "Projects",
        navExperience: "Experience",
        navContact: "Contact",

        // Hero
        heroEyebrow: "PORTFOLIO · PROGRAMMER / SOFTWARE DEVELOPER",
        hello: "Hello, I'm",
        heroTitle: "Full Stack Developer.",
        heroText: "Informatics Engineering graduate with hands-on experience in web development and IT support through internship, academic, and personal projects. Proficient in Python, PHP, HTML, CSS, MySQL, IT Troubleshooting, with a strong interest in building practical software solutions.",
        viewProjects: "View projects",
        downloadCv: "Download CV",
        contactMe: "Contact me",
        profileCaption: "Programmer / Software Developer",
        scroll: "Scroll to explore",

        // About
        aboutEyebrow: "ABOUT ME",
        aboutHeading: 'Technology with <span>a clear purpose.</span>',
        aboutText1: "I hold a Bachelor's degree in Informatics Engineering from Universitas Katolik De La Salle Manado. My interests include software development, web applications, data management, and systematic problem-solving.",
        aboutText2: "I previously worked in IT Support and currently work in the Raw Material area. This background helps me understand user needs and operational workflows.",
        aboutText3: "Through personal and academic projects, I have practiced designing application workflows, connecting backends to databases, and building features to support user needs.",

        educationLabel: "EDUCATION",
        educationValue: "B.Sc. in Informatics Engineering",

        backgroundLabel: "BACKGROUND",
        backgroundValue: "IT Support & Raw Material",
        backgroundText: "Technical experience and operational understanding.",

        focusLabel: "FOCUS",
        focusValue: "Software Development",
        focusText: "Web applications, backend, and databases.",

        // Skills
        skillsEyebrow: "SKILLS",
        skillsHeading: "Tools I work with.",
        skillsSub: "Technologies used in learning and project development.",
        skillNote: "Note: visual indicators are not skill ratings or certifications.",

        // Projects
        projectsEyebrow: "SELECTED PROJECTS",
        projectsHeading: 'Real problems. <span>Application-based solutions.</span>',
        allGithub: "View GitHub",

        recruitmentDesc: "An application for managing recruitment emails, candidate data, position filtering, CV files, and Excel exports.",

        maintenanceDesc: "An application for recording machine damage, assigning technicians, documenting repairs, reviewing results, and tracking machine status.",

        managementDesc: "A project management application for consultations, project requests, team assignments, activities, notifications, and progress monitoring.",

        viewGithub: "View GitHub",
        projectNote: "",

        // Experience
        experienceEyebrow: "EXPERIENCE",
        experienceHeading: "Understanding technology and operations.",
        experienceSub: "A summary of work experience and education.",

        previousRole: "PREVIOUS EXPERIENCE",
        currentRole: "CURRENT WORK AREA",
        educationRole: "EDUCATION",

        itSupportDesc: "Provided technical support to ensure parking technology systems operated efficiently, including troubleshooting computers, laptops, printers, and parking machines. Responsible for software installation and updates, basic LAN/Wi-Fi network troubleshooting, IT equipment maintenance, and assisting users in resolving hardware and software issues.",

        rawMaterialTitle: "Raw Material Area",
        rawMaterialDesc: "Monitored and recorded raw material data to support production operations and ensure data accuracy. Conducted moisture checks, material inspections, and sample collection for laboratory testing. Prepared production reports using Microsoft Excel, identified material discrepancies, and coordinated with Production and Laboratory teams to resolve operational issues while maintaining accurate records and compliance with company procedures.",

        degree: "B.Sc. in Informatics Engineering",

        // Contact
        contactHeading: "Have an opportunity or an interesting idea?",
        contactText: "I'm open to connecting and discussing opportunities in software development.",
        contactNote: "",

        // Footer
        footerText: "Built with HTML, CSS & JavaScript."
    }
};


/* ==================================================
   3. PENGATURAN BAHASA
================================================== */

let currentLanguage = "id";

function setLanguage(language) {
    // Pastikan bahasa tersedia
    if (!translations[language]) {
        return;
    }

    currentLanguage = language;
    document.documentElement.lang = language;

    // Perbarui teks tombol bahasa
    if (languageToggle) {
        languageToggle.textContent =
            language === "id" ? "EN" : "ID";

        languageToggle.setAttribute(
            "aria-label",
            language === "id" ?
            "Switch to English" :
            "Ganti ke Bahasa Indonesia"
        );
    }

    // Perbarui semua elemen terjemahan
    document.querySelectorAll("[data-i18n]").forEach((element) => {
        const key = element.dataset.i18n;
        const translatedText = translations[language][key];

        if (translatedText !== undefined) {
            // String terjemahan berasal dari objek lokal di atas.
            // innerHTML digunakan untuk heading yang memiliki <span>.
            element.innerHTML = translatedText;
        }
    });

    savePreference("portfolio-language", language);
}


/* ==================================================
   4. PENGATURAN TEMA
================================================== */

function setTheme(theme) {
    const isLight = theme === "light";

    body.classList.toggle("light", isLight);

    if (themeGlyph) {
        themeGlyph.textContent = isLight ? "☾" : "☼";
    }

    if (themeToggle) {
        themeToggle.setAttribute(
            "aria-label",
            isLight ? "Aktifkan tema gelap" : "Aktifkan tema terang"
        );

        themeToggle.setAttribute(
            "aria-pressed",
            String(isLight)
        );
    }

    savePreference("portfolio-theme", theme);
}


/* ==================================================
   5. NAVIGASI MOBILE
================================================== */

function closeMobileMenu() {
    if (!navLinks || !menuToggle) {
        return;
    }

    navLinks.classList.remove("open");

    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "☰";
}

function initializeMobileMenu() {
    if (!menuToggle || !navLinks) {
        return;
    }

    menuToggle.addEventListener("click", () => {
        const isOpen = navLinks.classList.toggle("open");

        menuToggle.setAttribute(
            "aria-expanded",
            String(isOpen)
        );

        menuToggle.textContent = isOpen ? "×" : "☰";
    });

    navLinks.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", closeMobileMenu);
    });

    // Tutup menu dengan tombol Escape
    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") {
            closeMobileMenu();
        }
    });
}


/* ==================================================
   6. ANIMASI SAAT SCROLL
================================================== */

function initializeRevealAnimation() {
    const revealItems = document.querySelectorAll(".reveal");

    // Tampilkan langsung jika browser tidak mendukung observer
    if (!("IntersectionObserver" in window)) {
        revealItems.forEach((item) => {
            item.classList.add("is-visible");
        });

        return;
    }

    const revealObserver = new IntersectionObserver(
        (entries, observer) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) {
                    return;
                }

                entry.target.classList.add("is-visible");
                observer.unobserve(entry.target);
            });
        }, {
            threshold: 0.12
        }
    );

    revealItems.forEach((item) => {
        revealObserver.observe(item);
    });
}


/* ==================================================
   7. NAVIGASI AKTIF SAAT SCROLL
================================================== */

function initializeActiveNavigation() {
    if (!("IntersectionObserver" in window) || !navLinks) {
        return;
    }

    const sections = document.querySelectorAll("main section[id]");
    const navigationItems = navLinks.querySelectorAll("a");

    const sectionObserver = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) {
                    return;
                }

                const sectionId = entry.target.id;

                navigationItems.forEach((link) => {
                    const isActive =
                        link.getAttribute("href") === `#${sectionId}`;

                    link.classList.toggle("active", isActive);

                    if (isActive) {
                        link.setAttribute("aria-current", "location");
                    } else {
                        link.removeAttribute("aria-current");
                    }
                });
            });
        }, {
            rootMargin: "-30% 0px -60% 0px"
        }
    );

    sections.forEach((section) => {
        sectionObserver.observe(section);
    });
}


/* ==================================================
   8. SIMPAN PREFERENSI PENGGUNA
================================================== */

function savePreference(key, value) {
    try {
        localStorage.setItem(key, value);
    } catch (error) {
        // Website tetap berjalan jika penyimpanan tidak tersedia.
    }
}

function loadPreferences() {
    try {
        const savedLanguage =
            localStorage.getItem("portfolio-language");

        const savedTheme =
            localStorage.getItem("portfolio-theme");

        if (savedLanguage && translations[savedLanguage]) {
            setLanguage(savedLanguage);
        }

        if (savedTheme === "light" || savedTheme === "dark") {
            setTheme(savedTheme);
        }
    } catch (error) {
        // Gunakan pengaturan bawaan jika penyimpanan tidak tersedia.
    }
}


/* ==================================================
   9. TOMBOL BAHASA DAN TEMA
================================================== */

function initializeControls() {
    if (languageToggle) {
        languageToggle.addEventListener("click", () => {
            const nextLanguage =
                currentLanguage === "id" ? "en" : "id";

            setLanguage(nextLanguage);
        });
    }

    if (themeToggle) {
        themeToggle.addEventListener("click", () => {
            const nextTheme =
                body.classList.contains("light") ?
                "dark" :
                "light";

            setTheme(nextTheme);
        });
    }
}


/* ==================================================
   10. TAHUN OTOMATIS DI FOOTER
================================================== */

function initializeFooterYear() {
    const yearElement = document.getElementById("year");

    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }
}


/* ==================================================
   11. JALANKAN FITUR WEBSITE
================================================== */

function initializePortfolio() {
    initializeControls();
    initializeMobileMenu();
    initializeRevealAnimation();
    initializeActiveNavigation();
    initializeFooterYear();

    loadPreferences();
}

// Jalankan setelah HTML selesai dibaca
if (document.readyState === "loading") {
    document.addEventListener(
        "DOMContentLoaded",
        initializePortfolio
    );
} else {
    initializePortfolio();
}