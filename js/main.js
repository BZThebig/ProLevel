/**
 * MAIN APP ENTRY POINT - UPDATED
 */

document.addEventListener('DOMContentLoaded', () => {
    
    const splash = document.getElementById('splash-screen');
    const app = document.getElementById('app-container');

    // 1. Initialize logic immediately so sliders are ready even behind splash screen
    SENSOR.init();

    // 2. Splash Screen Logic
    setTimeout(() => {
        splash.style.opacity = '0';
        
        setTimeout(() => {
            splash.style.display = 'none';
            app.classList.remove('hidden');
            app.classList.add('visible');
            
            // 3. Start the loop only after visual elements are ready
            startApp();
        }, 500);
    }, 2500); 

    function startApp() {
        console.log("APP: System Start");
        
        SENSOR.start((rawPitch, rawRoll) => {
            // Global State for Hold
            if (window.isFrozen) return; 

            // Process Physics
            const data = PHYSICS.process(rawPitch, rawRoll);
            
            // Render UI
            UI.update(data.pitch, data.roll);
        });
    }

    // State for HOLD button
    window.isFrozen = false;

    // --- Event Listeners ---

    document.getElementById('lang-btn').addEventListener('click', () => {
        if(typeof toggleLanguage === 'function') toggleLanguage();
    });

    document.getElementById('btn-calibrate').addEventListener('click', function() {
        // Use current smoothed values from Physics for calibration
        PHYSICS.calibrate(PHYSICS.currentPitch, PHYSICS.currentRoll); // Fix: use physics current values
        
        document.getElementById('calib-indicator').classList.remove('hidden');
        
        const originalText = this.innerText;
        this.innerText = "OK";
        setTimeout(() => { 
            // Reset text logic would go here, simplified for now
             const lang = document.body.dir === 'rtl' ? 'he' : 'en';
             // Simple fallback
             this.innerText = lang === 'en' ? "CALIBRATE" : "איפוס";
        }, 1000);
    });

    document.getElementById('btn-hold').addEventListener('click', function() {
        window.isFrozen = !window.isFrozen;
        this.classList.toggle('active');
    });

    document.getElementById('btn-mode').addEventListener('click', () => {
        const newMode = PHYSICS.toggleMode();
        UI.setModeText(newMode);
    });
});