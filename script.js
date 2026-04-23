// --- JavaScript: Logic & State Management ---
let currentStation = 0;
let stars = 0;
const completedStations = new Set();

// Data for each station (Contextualized to the DSKP)
const stationData = {
    1: {
        title: "Stesen 1: Pokok",
        icon: "☀️💧",
        desc: "Lihat pokok ini. Sentuh daunnya. Pokok perlukan AIR dan CAHAYA MATAHARI untuk membesar."
    },
    2: {
        title: "Stesen 2: Tarik Nafas",
        icon: "😮‍💨",
        desc: "Berhenti sekejap. Tarik nafas dalam-dalam. Hembus! Manusia perlukan UDARA untuk hidup."
    },
    3: {
        title: "Stesen 3: Minum Air",
        icon: "🚰",
        desc: "Kita dah banyak berjalan. Keluarkan botol air dan minum. Manusia perlukan AIR untuk tenaga."
    }
};

function openStation(id) {
    currentStation = id;
    
    // Populate Modal Data
    document.getElementById('modal-icon').innerText = stationData[id].icon;
    document.getElementById('modal-title').innerText = stationData[id].title;
    document.getElementById('modal-desc').innerText = stationData[id].desc;
    
    // Show Modal
    document.getElementById('task-modal').classList.add('active');
}

function completeStation() {
    if (!completedStations.has(currentStation)) {
        // Update State
        completedStations.add(currentStation);
        stars++;
        document.getElementById('star-count').innerText = stars;
        
        // Update UI for the specific card
        const card = document.getElementById(`station-${currentStation}`);
        card.classList.add('completed');
        card.innerHTML += '<br><span style="color: green;">✅ Selesai</span>';

        // Check for overall completion
        if (stars === 3) {
            triggerCelebration();
        }
    }
    
    // Close Modal
    document.getElementById('task-modal').classList.remove('active');
}

function triggerCelebration() {
    const celeb = document.getElementById('celebration');
    celeb.style.display = 'block';
    
    // Optional: You could trigger an audio file here for auditory feedback
    // let audio = new Audio('tada.mp3'); 
    // audio.play();

    setTimeout(() => {
        celeb.style.display = 'none';
        alert("Tahniah! Anda telah melengkapkan Jejak Alam!");
    }, 4000);
}