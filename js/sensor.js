/**
 * SENSOR MODULE - ROBUST SIMULATOR VERSION
 */

const SENSOR = {
    isActive: false,
    
    // We store values directly here
    data: {
        pitch: 0,
        roll: 0
    },

    // Flags
    mode: 'AUTO', // 'AUTO', 'SIMULATOR', 'SENSOR'

    init: function() {
        console.log("SENSOR: Init started");
        
        const simPitchInput = document.getElementById('sim-pitch');
        const simRollInput = document.getElementById('sim-roll');

        if (!simPitchInput || !simRollInput) {
            console.error("SENSOR: Error - Sliders not found in DOM");
            return;
        }

        // Force Simulator Mode on Input
        const handleInput = (e) => {
            // Once touched, we ignore real sensors forever to prevent conflict
            SENSOR.mode = 'SIMULATOR'; 
            
            if (e.target.id === 'sim-pitch') {
                SENSOR.data.pitch = parseFloat(e.target.value);
            } else {
                SENSOR.data.roll = parseFloat(e.target.value);
            }
            
            console.log(`SENSOR: Sim input -> P: ${SENSOR.data.pitch}, R: ${SENSOR.data.roll}`);
        };

        // Listen to both input (drag) and change (drop)
        simPitchInput.addEventListener('input', handleInput);
        simRollInput.addEventListener('input', handleInput);
    },

    start: function(onDataCallback) {
        console.log("SENSOR: Starting Loop");
        this.isActive = true;

        // Try to connect to real sensors (only if we haven't touched sliders yet)
        if (window.DeviceOrientationEvent && typeof window.DeviceOrientationEvent.requestPermission === 'function') {
            // iOS 13+
            DeviceOrientationEvent.requestPermission()
                .then(response => {
                    if (response === 'granted') {
                        window.addEventListener('deviceorientation', SENSOR.handleOrientation);
                    }
                })
                .catch(console.error);
        } else {
            // Android / PC
            window.addEventListener('deviceorientation', SENSOR.handleOrientation);
        }

        // Main Animation Loop
        const loop = () => {
            if (!SENSOR.isActive) return;
            
            // Pass the current data to the main app
            onDataCallback(SENSOR.data.pitch, SENSOR.data.roll);
            
            requestAnimationFrame(loop);
        };
        loop();
    },

    handleOrientation: function(event) {
        // HARD BLOCK: If user touched simulator, ignore sensors completely
        if (SENSOR.mode === 'SIMULATOR') return;

        if (event.beta !== null && event.gamma !== null) {
            SENSOR.mode = 'SENSOR';
            SENSOR.data.pitch = event.beta;
            SENSOR.data.roll = event.gamma;
        }
    }
};