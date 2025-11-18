// Funktion för att formatera nummer med två siffror
function formatTime(num) {
    return num.toString().padStart(2, '0');
}

// Funktion för att uppdatera klockan
function updateClock() {
    const now = new Date();
    
    // Hämta timmar, minuter och sekunder
    const hours = formatTime(now.getHours());
    const minutes = formatTime(now.getMinutes());
    const seconds = formatTime(now.getSeconds());
    
    // Uppdatera DOM-elementen
    document.getElementById('hours').textContent = hours;
    document.getElementById('minutes').textContent = minutes;
    document.getElementById('seconds').textContent = seconds;
    
    // Uppdatera datumet
    const days = ['Söndag', 'Måndag', 'Tisdag', 'Onsdag', 'Torsdag', 'Fredag', 'Lördag'];
    const months = ['Januari', 'Februari', 'Mars', 'April', 'Maj', 'Juni', 
                    'Juli', 'Augusti', 'September', 'Oktober', 'November', 'December'];
    
    const dayName = days[now.getDay()];
    const day = now.getDate();
    const month = months[now.getMonth()];
    const year = now.getFullYear();
    
    const dateString = `${dayName} ${day} ${month} ${year}`;
    document.getElementById('date').textContent = dateString;
}

// Uppdatera klockan direkt när sidan laddas
updateClock();

// Uppdatera klockan varje sekund
setInterval(updateClock, 1000);

