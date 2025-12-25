/**
 * PHYSICS & MATH MODULE
 * Handles filtering, smoothing, and physical simulation of the liquid.
 */

const PHYSICS = {
    // Current smoothed values
    currentPitch: 0,
    currentRoll: 0,

    // Calibration offsets
    calibPitch: 0,
    calibRoll: 0,

    // Settings
    mode: 'INDUSTRIAL', // 'INDUSTRIAL' or 'CONSUMER'

    // Constants for simulation
    // Industrial = high damping (slow, heavy oil). Consumer = low damping (watery).
    CONSTANTS: {
        INDUSTRIAL: {
            FILTER_FACTOR: 0.05, // Lower = smoother/slower (Strong Low Pass)
            DEADZONE: 0.02       // Ignore micro-jitters
        },
        CONSUMER: {
            FILTER_FACTOR: 0.15, // Higher = more responsive
            DEADZONE: 0.01
        }
    },

    /**
     * Applies Complementary Filter (Low-pass) to raw sensor data.
     * Formulas: NewVal = (OldVal * (1 - Factor)) + (RawVal * Factor)
     */
    process: function(rawPitch, rawRoll) {
        const settings = this.CONSTANTS[this.mode];
        const factor = settings.FILTER_FACTOR;

        // Apply Calibration
        let targetPitch = rawPitch - this.calibPitch;
        let targetRoll = rawRoll - this.calibRoll;

        // Deadzone check (prevent micro-jitter when still)
        if (Math.abs(targetPitch - this.currentPitch) < settings.DEADZONE) {
            targetPitch = this.currentPitch; 
        }
        if (Math.abs(targetRoll - this.currentRoll) < settings.DEADZONE) {
            targetRoll = this.currentRoll;
        }

        // Apply Smoothing (Inertia Simulation)
        this.currentPitch = this.lerp(this.currentPitch, targetPitch, factor);
        this.currentRoll = this.lerp(this.currentRoll, targetRoll, factor);

        return {
            pitch: parseFloat(this.currentPitch.toFixed(2)),
            roll: parseFloat(this.currentRoll.toFixed(2))
        };
    },

    // Linear Interpolation helper
    lerp: function(start, end, amt) {
        return (1 - amt) * start + amt * end;
    },

    calibrate: function(rawPitch, rawRoll) {
        this.calibPitch = rawPitch;
        this.calibRoll = rawRoll;
    },

    resetCalibration: function() {
        this.calibPitch = 0;
        this.calibRoll = 0;
    },

    toggleMode: function() {
        this.mode = this.mode === 'INDUSTRIAL' ? 'CONSUMER' : 'INDUSTRIAL';
        return this.mode;
    }
};