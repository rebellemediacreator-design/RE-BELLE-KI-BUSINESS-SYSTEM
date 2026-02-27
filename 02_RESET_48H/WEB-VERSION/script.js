// Lokale Speicherung der Formulardaten
document.addEventListener('DOMContentLoaded', function() {
    // Smooth Scrolling für Navigation
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Auto-Save Funktionalität
    const STORAGE_KEY = 'ki_business_booster_data';
    
    // Lade gespeicherte Daten
    function loadSavedData() {
        const savedData = localStorage.getItem(STORAGE_KEY);
        if (savedData) {
            try {
                const data = JSON.parse(savedData);
                
                // Fülle alle Input-Felder mit gespeicherten Daten
                document.querySelectorAll('input[type="text"], input[type="number"], textarea').forEach((input, index) => {
                    const key = `input_${index}`;
                    if (data[key]) {
                        input.value = data[key];
                    }
                });
                
                // Fülle Checkboxen
                document.querySelectorAll('input[type="checkbox"]').forEach((checkbox, index) => {
                    const key = `checkbox_${index}`;
                    if (data[key]) {
                        checkbox.checked = data[key];
                    }
                });
                
                console.log('Daten erfolgreich geladen');
            } catch (e) {
                console.error('Fehler beim Laden der Daten:', e);
            }
        }
    }
    
    // Speichere Daten
    function saveData() {
        const data = {};
        
        // Speichere alle Input-Felder
        document.querySelectorAll('input[type="text"], input[type="number"], textarea').forEach((input, index) => {
            const key = `input_${index}`;
            data[key] = input.value;
        });
        
        // Speichere Checkboxen
        document.querySelectorAll('input[type="checkbox"]').forEach((checkbox, index) => {
            const key = `checkbox_${index}`;
            data[key] = checkbox.checked;
        });
        
        localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
        showSaveNotification();
    }
    
    // Zeige Speicher-Benachrichtigung
    function showSaveNotification() {
        const notification = document.createElement('div');
        notification.textContent = '✓ Automatisch gespeichert';
        notification.style.cssText = `
            position: fixed;
            bottom: 20px;
            right: 20px;
            background-color: #4CAF50;
            color: white;
            padding: 15px 25px;
            border-radius: 4px;
            box-shadow: 0 4px 8px rgba(0,0,0,0.2);
            z-index: 1000;
            animation: fadeInOut 2s ease-in-out;
        `;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.remove();
        }, 2000);
    }
    
    // CSS für Animation
    const style = document.createElement('style');
    style.textContent = `
        @keyframes fadeInOut {
            0% { opacity: 0; transform: translateY(20px); }
            20% { opacity: 1; transform: translateY(0); }
            80% { opacity: 1; transform: translateY(0); }
            100% { opacity: 0; transform: translateY(-20px); }
        }
    `;
    document.head.appendChild(style);
    
    // Lade gespeicherte Daten beim Start
    loadSavedData();
    
    // Auto-Save bei jeder Änderung (mit Debouncing)
    let saveTimeout;
    document.addEventListener('input', function(e) {
        if (e.target.matches('input, textarea')) {
            clearTimeout(saveTimeout);
            saveTimeout = setTimeout(saveData, 1000);
        }
    });
    
    // Speichere auch bei Checkbox-Änderungen
    document.addEventListener('change', function(e) {
        if (e.target.matches('input[type="checkbox"]')) {
            saveData();
        }
    });
    
    // Export-Funktion
    function exportData() {
        const data = localStorage.getItem(STORAGE_KEY);
        if (data) {
            const blob = new Blob([data], { type: 'application/json' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = 'ki-business-booster-backup.json';
            a.click();
            URL.revokeObjectURL(url);
        }
    }
    
    // Import-Funktion
    function importData(file) {
        const reader = new FileReader();
        reader.onload = function(e) {
            try {
                const data = JSON.parse(e.target.result);
                localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
                loadSavedData();
                alert('Daten erfolgreich importiert!');
            } catch (error) {
                alert('Fehler beim Importieren der Daten.');
            }
        };
        reader.readAsText(file);
    }
    
    // Fortschrittsanzeige
    function updateProgress() {
        const totalInputs = document.querySelectorAll('input[type="text"], textarea').length;
        let filledInputs = 0;
        
        document.querySelectorAll('input[type="text"], textarea').forEach(input => {
            if (input.value.trim() !== '') {
                filledInputs++;
            }
        });
        
        const percentage = Math.round((filledInputs / totalInputs) * 100);
        
        // Erstelle oder aktualisiere Fortschrittsbalken
        let progressBar = document.getElementById('progress-bar');
        if (!progressBar) {
            progressBar = document.createElement('div');
            progressBar.id = 'progress-bar';
            progressBar.style.cssText = `
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 4px;
                background-color: #e0e0e0;
                z-index: 9999;
            `;
            
            const progressFill = document.createElement('div');
            progressFill.id = 'progress-fill';
            progressFill.style.cssText = `
                height: 100%;
                background: linear-gradient(90deg, #ff1493, #d11179);
                transition: width 0.3s ease;
                width: 0%;
            `;
            
            progressBar.appendChild(progressFill);
            document.body.insertBefore(progressBar, document.body.firstChild);
        }
        
        const progressFill = document.getElementById('progress-fill');
        progressFill.style.width = percentage + '%';
    }
    
    // Aktualisiere Fortschritt bei Änderungen
    document.addEventListener('input', updateProgress);
    updateProgress(); // Initial
    
    // Drucken-Funktion
    const printButton = document.createElement('button');
    printButton.textContent = '🖨️ Drucken';
    printButton.style.cssText = `
        position: fixed;
        bottom: 80px;
        right: 20px;
        background-color: #333;
        color: white;
        border: none;
        padding: 12px 24px;
        border-radius: 4px;
        cursor: pointer;
        font-size: 1rem;
        box-shadow: 0 4px 8px rgba(0,0,0,0.2);
        z-index: 999;
    `;
    printButton.addEventListener('click', () => window.print());
    document.body.appendChild(printButton);
    
    // Reset-Button (optional)
    const resetButton = document.createElement('button');
    resetButton.textContent = '🔄 Zurücksetzen';
    resetButton.style.cssText = `
        position: fixed;
        bottom: 140px;
        right: 20px;
        background-color: #ff4444;
        color: white;
        border: none;
        padding: 12px 24px;
        border-radius: 4px;
        cursor: pointer;
        font-size: 1rem;
        box-shadow: 0 4px 8px rgba(0,0,0,0.2);
        z-index: 999;
    `;
    resetButton.addEventListener('click', () => {
        if (confirm('Möchtest du wirklich alle Eingaben zurücksetzen?')) {
            localStorage.removeItem(STORAGE_KEY);
            location.reload();
        }
    });
    document.body.appendChild(resetButton);
});
