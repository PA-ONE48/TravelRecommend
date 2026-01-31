function searchDestinations() {
    const input = document.getElementById('search-input').value.toLowerCase();
    const resultContainer = document.getElementById('result-container');
    resultContainer.innerHTML = '';

    fetch('travel_recommendation_api.json')
        .then(response => response.json())
        .then(data => {
            let results = [];

            if (input.includes('beach')) {
                results = data.beaches;
            } else if (input.includes('temple')) {
                results = data.temples;
            } else if (input.includes('country')) {
                // Return all cities from all countries for simplicity, or handle specific country logic
                // The prompt says "Recommendation based on country". Assuming user types "country" to see countries? 
                // Or user types "Japan"? The prompt says "Recommendation based on country with two images".
                // Let's support both generic "country" keyword (showing all first cities of each country?) 
                // or specific country names. The prompt requirement is vague: "Recommendation based on country".
                // I'll show a sample of cities from the countries in the JSON.
                results = [];
                data.countries.forEach(country => {
                    country.cities.forEach(city => results.push(city));
                });
            } else {
                // Try to find by specific country name
                 const country = data.countries.find(c => c.name.toLowerCase().includes(input));
                 if (country) {
                    results = country.cities;
                 }
            }

            if (results.length > 0) {
                results.forEach(item => {
                    const card = document.createElement('div');
                    card.classList.add('card');
                    card.innerHTML = `
                        <img src="${item.imageUrl}" alt="${item.name}">
                        <div class="card-content">
                            <h3>${item.name}</h3>
                            <p>${item.description}</p>
                        </div>
                    `;
                    resultContainer.appendChild(card);
                });
            } else {
                resultContainer.innerHTML = '<p style="color: white; text-align: center; width: 100%;">No recommendations found for this category.</p>';
            }
        })
        .catch(error => {
            console.error('Error fetching data:', error);
            resultContainer.innerHTML = '<p>An error occurred while fetching data.</p>';
        });
}

function clearSearch() {
    document.getElementById('search-input').value = '';
    document.getElementById('result-container').innerHTML = '';
}

// Add event listener for enter key in search input
document.addEventListener('DOMContentLoaded', () => {
    const searchInput = document.getElementById('search-input');
    if (searchInput) {
        searchInput.addEventListener('keypress', function (e) {
            if (e.key === 'Enter') {
                searchDestinations();
            }
        });
    }
});
