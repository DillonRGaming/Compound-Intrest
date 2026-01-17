const CONFIG = {
    principal: 10.00,
    ratePerDay: 0.01,
    startDate: new Date(2026, 0, 17, 10, 0, 0),
};

const amountEl = document.getElementById('amount');
const timeElapsedEl = document.getElementById('time-elapsed');

function update() {
    const now = new Date();
    
    let diffMs = now - CONFIG.startDate;
    
    if (diffMs < 0) diffMs = 0;

    const daysElapsed = diffMs / (1000 * 60 * 60 * 24);

    const amount = CONFIG.principal * Math.pow(1 + CONFIG.ratePerDay, daysElapsed);

    const formatted = amount.toLocaleString('en-GB', {
        minimumFractionDigits: 7,
        maximumFractionDigits: 7
    });

    const decimalPos = formatted.indexOf('.');
    if (decimalPos !== -1) {
        const splitIndex = decimalPos + 3;
        const mainPart = formatted.substring(0, splitIndex);
        const extraPart = formatted.substring(splitIndex);
        
        amountEl.innerHTML = `${mainPart}<span class="decimals-micro">${extraPart}</span>`;
    } else {
        amountEl.textContent = formatted;
    }

    updateTimeElapsed();

    requestAnimationFrame(update);
}

function updateTimeElapsed() {
    const now = new Date();
    
    let start = new Date(CONFIG.startDate);
    let end = new Date(now);

    let years = end.getFullYear() - start.getFullYear();
    let months = end.getMonth() - start.getMonth();
    let days = end.getDate() - start.getDate();
    let hours = end.getHours() - start.getHours();
    let minutes = end.getMinutes() - start.getMinutes();
    let seconds = end.getSeconds() - start.getSeconds();

    if (seconds < 0) { seconds += 60; minutes--; }
    if (minutes < 0) { minutes += 60; hours--; }
    if (hours < 0) { hours += 24; days--; }
    
    if (days < 0) {
        const prevMonth = new Date(end.getFullYear(), end.getMonth(), 0);
        days += prevMonth.getDate();
        months--;
    }

    if (months < 0) {
        months += 12;
        years--;
    }

    let timeString = '';
    if (years > 0) timeString += `${years}y `;
    if (months > 0 || years > 0) timeString += `${months}m `;
    timeString += `${days}d ${hours.toString().padStart(2, '0')}h ${minutes.toString().padStart(2, '0')}m ${seconds.toString().padStart(2, '0')}s`;

    timeElapsedEl.textContent = timeString;
}

update();
