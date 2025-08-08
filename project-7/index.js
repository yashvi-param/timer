display
let Minutes = 0;
    let Seconds = 0;
    let Interval = null;

    let Display = document.getElementById('display');
    let addMinuteButton = document.getElementById('add-minute');
    let subtractMinuteButton = document.getElementById('subtract-minute');
    let startButton = document.getElementById('start');
    let pauseButton = document.getElementById('pause');
    let resetIcon = document.getElementById('reset-icon');

    function updateDisplay() {
        const minutes = String(Minutes).padStart(2, '0');
        const seconds = String(Seconds).padStart(2, '0');
        Display.textContent = `${minutes}:${seconds}`;
    }

    addMinuteButton.addEventListener('click', () => {
        Minutes++;
        updateDisplay();
    });

    subtractMinuteButton.addEventListener('click', () => {
        if (Minutes > 0) {
            Minutes--;
        } else if (Seconds > 0) {
        Seconds = 0; 
        }
        updateDisplay();
    });

    startButton.addEventListener('click', () => {
        if (Interval) return; 

        startButton.disabled = true; 
        pauseButton.disabled = false; 
        Interval = setInterval(() => {
            if (Seconds === 0) {
                if (Minutes === 0) {
                    clearInterval(Interval);
                    Interval = null;
                    startButton.disabled = false; 
                    pauseButton.disabled = true; 
                    alert('Time is up!');
                } else {
                    Minutes--;
                    Seconds = 59;
                }
            } else {
               Seconds--;
            }
            updateDisplay();
        }, 1000);
    });

    pauseButton.addEventListener('click', () => {
        if (Interval) {
            clearInterval(Interval);
            Interval = null;
            startButton.disabled = false; 
        }
    });

    resetIcon.addEventListener('click', () => {
        clearInterval(Interval);
        Interval = null;
        Minutes = 0;
        Seconds = 0;
        startButton.disabled = false; 
        pauseButton.disabled = true;
        updateDisplay();
    });

    updateDisplay();