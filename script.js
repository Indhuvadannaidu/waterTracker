const RATES = {
    BATHING_LITERS_PER_MIN: 12,
    WASHING_LITERS_PER_LOAD: 50,
    COOKING_LITERS_PER_UNIT: 1,
    DRINKING_LITERS_PER_GLASS: 0.25
};

let waterChart = null;

const form = document.getElementById('water-form');
const resultSection = document.getElementById('result-section');
const totalSpan = document.getElementById('total-liters');
const ctx = document.getElementById('usageChart').getContext('2d');

form.addEventListener('submit', function(event) {
    event.preventDefault();

    const bathingInput = parseFloat(document.getElementById('bathing').value) || 0;
    const washingInput = parseFloat(document.getElementById('washing').value) || 0;
    const cookingInput = parseFloat(document.getElementById('cooking').value) || 0;
    const drinkingInput = parseFloat(document.getElementById('drinking').value) || 0;

    const bathingLiters = bathingInput * RATES.BATHING_LITERS_PER_MIN;
    const washingLiters = washingInput * RATES.WASHING_LITERS_PER_LOAD;
    const cookingLiters = cookingInput * RATES.COOKING_LITERS_PER_UNIT;
    const drinkingLiters = drinkingInput * RATES.DRINKING_LITERS_PER_GLASS;

    const totalLiters = bathingLiters + washingLiters + cookingLiters + drinkingLiters;

    totalSpan.innerText = totalLiters.toFixed(1);
    resultSection.style.display = 'block';
    
    resultSection.scrollIntoView({ behavior: 'smooth' });

    saveDataToLocal(totalLiters);
    renderChart(bathingLiters, washingLiters, cookingLiters, drinkingLiters);
});

//chart-pie from here

function renderChart(bathing, washing, cooking, drinking) {
    if (waterChart) {
        waterChart.destroy();
    }

    waterChart = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: ['Bathing', 'Washing', 'Cooking/Cleaning', 'Drinking'],
            datasets: [{
                label: 'Water Usage (Liters)',
                data: [bathing, washing, cooking, drinking],
                backgroundColor: [
                    '#0288d1',
                    '#00bcd4',
                    '#ff9800',
                    '#4caf50'
                ],
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'bottom',
                }
            }
        }
    });
}

function saveDataToLocal(total) {
    localStorage.setItem('totalWaterUsage', total);
    localStorage.setItem('usageDate', new Date().toLocaleDateString());
}