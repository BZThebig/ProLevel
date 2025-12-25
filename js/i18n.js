/**
 * Localization Logic
 */

const translations = {
    en: {
        perfect: "PERFECT LEVEL",
        near: "WITHIN TOLERANCE",
        out: "OUT OF LEVEL",
        calibrate: "CALIBRATE (ZERO)",
        hold: "HOLD READING",
        mode_ind: "MODE: INDUSTRIAL",
        mode_con: "MODE: CONSUMER",
        sim_title: "DESKTOP SIMULATOR",
        sim_note: "* Use sliders to simulate device tilt on PC"
    },
    he: {
        perfect: "פלס מושלם",
        near: "בטווח סטייה",
        out: "לא מאוזן",
        calibrate: "איפוס (כיול)",
        hold: "הקפאת מצב",
        mode_ind: "מצב: תעשייתי",
        mode_con: "מצב: ביתי",
        sim_title: "סימולטור למחשב",
        sim_note: "* השתמש במכוונים להדמיית הטיית המכשיר"
    }
};

let currentLang = 'en';

function setLanguage(lang) {
    currentLang = lang;
    document.body.dir = lang === 'he' ? 'rtl' : 'ltr';
    
    // Update all elements with data-i18n attribute
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (translations[lang][key]) {
            el.innerText = translations[lang][key];
        }
    });

    // Update button text
    const langBtn = document.getElementById('lang-btn');
    langBtn.innerText = lang === 'en' ? 'EN/עב' : 'עב/EN';
}

function toggleLanguage() {
    setLanguage(currentLang === 'en' ? 'he' : 'en');
}