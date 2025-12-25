/**
 * UI MODULE - VERIFIED VERSION
 */

const UI = {
    // Tolerances
    TOLERANCE_PERFECT: 0.05,
    TOLERANCE_NEAR: 0.15,

    // Variables to store elements
    elements: {},

    init: function() {
        console.log("UI: Initializing elements...");
        this.elements = {
            angle: document.getElementById('angle-value'),
            status: document.getElementById('accuracy-label'),
            bubbleX: document.getElementById('bubble-x'),
            bubbleCircle: document.getElementById('bubble-circle'), // וודא שזה תואם ל-ID ב-HTML
            modeBtn: document.getElementById('btn-mode')
        };
        
        // בדיקת תקינות - האם כל האלמנטים קיימים?
        for (let key in this.elements) {
            if (!this.elements[key]) {
                console.error(`UI: Element ${key} NOT FOUND! Check your HTML IDs.`);
            }
        }
    },
    
    update: function(pitch, roll) {
        // אם ה-UI עוד לא אותחל, בצע את זה עכשיו
        if (!this.elements.angle) this.init();

        // 1. עדכון מספרים (נשתמש ב-Pitch כציר ראשי לפלס האופקי)
        const displayAngle = Math.abs(pitch) < 0.05 ? 0.0 : pitch;
        if (this.elements.angle) {
            this.elements.angle.innerText = displayAngle.toFixed(1);
        }

        // 2. צבעים וטולרנס
        const absAngle = Math.abs(pitch);
        let statusKey = 'out';
        let colorClass = 'status-red';

        if (absAngle <= this.TOLERANCE_PERFECT) {
            statusKey = 'perfect';
            colorClass = 'status-green';
        } else if (absAngle <= this.TOLERANCE_NEAR) {
            statusKey = 'near';
            colorClass = 'status-yellow';
        }

        if (this.elements.status) {
            this.elements.status.className = `tolerance-label ${colorClass}`;
            // עדכון טקסט לפי שפה
            const lang = document.body.dir === 'rtl' ? 'he' : 'en';
            if (window.translations && window.translations[lang]) {
                this.elements.status.innerText = window.translations[lang][statusKey];
            }
        }

        // 3. הזזת הבועה האופקית (Horizontal)
        // טווח תנועה של 20 מעלות לכל צד
        if (this.elements.bubbleX) {
            const maxDeg = 20;
            let percent = (pitch / maxDeg) * 50; 
            if (percent > 45) percent = 45;
            if (percent < -45) percent = -45;
            
            // הזזה - שים לב למינוס (-) כדי שהבועה תזוז הפוך מההטיה (כמו בנוזל אמיתי)
            this.elements.bubbleX.style.left = `calc(50% + ${-percent}%)`;
        }

        // 4. הזזת בועת ה"עין" (Bullseye)
        if (this.elements.bubbleCircle) {
            const circleMax = 15;
            let cX = (roll / circleMax) * 40; 
            let cY = (pitch / circleMax) * 40;

            // הגבלה שהבועה לא תצא מהעיגול
            const dist = Math.sqrt(cX*cX + cY*cY);
            if (dist > 40) {
                const ratio = 40 / dist;
                cX *= ratio;
                cY *= ratio;
            }
            // שימוש ב-transform להזזה חלקה
            this.elements.bubbleCircle.style.transform = `translate(calc(-50% + ${-cX}px), calc(-50% + ${-cY}px))`;
        }
    },

    setModeText: function(mode) {
        if (!this.elements.modeBtn) return;
        const lang = document.body.dir === 'rtl' ? 'he' : 'en';
        const key = mode === 'INDUSTRIAL' ? 'mode_ind' : 'mode_con';
        if (window.translations && window.translations[lang]) {
            this.elements.modeBtn.innerText = window.translations[lang][key];
        }
    }
};