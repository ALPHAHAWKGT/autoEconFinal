//
// market.js
// Logic for Car Market Explorer (market.html): Now includes API data fetching.
//

document.addEventListener('DOMContentLoaded', () => {
    const gridContainer = document.getElementById('company-grid');
    const searchInput = document.getElementById('search-input');
    const selectedContainer = document.getElementById('selected-tiles-container');
    const selectedCountSpan = document.getElementById('selected-count');
    const MAX_SELECTION = 5;

    let marketData = []; // This will now hold data fetched from the API
    let comparisonTimeSeriesData = {}; // This will hold the detailed time series data
    const comparisonChartLabels = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    let selectedCompanies = [];
    let comparisonChart;

    // --- Placeholder API Endpoints ---
    const API_BASE_URL = 'https://api.auto-econ.com/v1'; // Hypothetical base URL
    const COMPANIES_ENDPOINT = `${API_BASE_URL}/companies/summary`;
    const TIMESERIES_ENDPOINT = `${API_BASE_URL}/companies/timeseries?ids=`; // Requires comma-separated IDs

    // --- 1. Data Fetching and Initialization ---

    async function fetchInitialData() {
        gridContainer.innerHTML = '<div class="loading-state">Fetching global market summary...</div>';
        try {
            // 1. Fetch summary data (for the grid/tiles)
            const summaryResponse = await fetch(COMPANIES_ENDPOINT);
            if (!summaryResponse.ok) throw new Error(`HTTP error! status: ${summaryResponse.status}`);
            marketData = await summaryResponse.json();
            
            // 2. Initial rendering and search setup
            renderGrid(marketData);
            searchInput.addEventListener('input', handleSearch);

        } catch (error) {
            console.error("Error fetching market data:", error);
            gridContainer.innerHTML = '<div class="error-state">Failed to load market data. Please try again later.</div>';
        }
    }

    // --- 2. Dynamic Time Series Fetching (on selection change) ---
    async function fetchTimeSeriesData() {
        if (selectedCompanies.length === 0) {
            comparisonTimeSeriesData = {};
            return;
        }
        
        const ids = selectedCompanies.join(',');
        const timeseriesUrl = TIMESERIES_ENDPOINT + ids;

        try {
             // Fetch detailed time series data for the selected items
            const tsResponse = await fetch(timeseriesUrl);
            if (!tsResponse.ok) throw new Error(`HTTP error! status: ${tsResponse.status}`);
            const newTimeSeries = await tsResponse.json();
            
            // Assuming the API returns an object where keys are the IDs and values are the data arrays
            comparisonTimeSeriesData = newTimeSeries;
            
        } catch (error) {
            console.error("Error fetching time series data:", error);
            // Optionally, handle error state on the chart area
        }
    }

    // --- 3. Grid Rendering and Search (Similar to before, but uses global 'marketData') ---
    
    function renderGrid(data) {
        gridContainer.innerHTML = '';
        // (Render logic remains the same, using 'data' array)
        if (data.length === 0) {
            gridContainer.innerHTML = '<p>No companies or regions match your search.</p>';
            return;
        }

        data.forEach(item => {
            // ... (tile creation and sparkline rendering logic) ...
            const isSelected = selectedCompanies.includes(item.id);
            const changeClass = item.yoyChange >= 0 ? 'up' : 'down';
            const changeSign = item.yoyChange >= 0 ? '▲' : '▼';

            const tile = document.createElement('div');
            tile.className = `company-tile fade-in-up ${isSelected ? 'selected' : ''}`;
            tile.dataset.id = item.id;
            tile.dataset.yoy = item.yoyChange;

            tile.innerHTML = `
                <div class="tile-name">${item.name}</div>
                <div class="sparkline-chart-container">
                    <canvas id="sparkline-${item.id}"></canvas>
                </div>
                <div>YoY Change: <span class="change-indicator ${changeClass}">${changeSign} ${Math.abs(item.yoyChange).toFixed(1)}%</span></div>
            `;
            
            tile.addEventListener('click', () => {
                tile.classList.add('tile-click-animate');
                setTimeout(() => tile.classList.remove('tile-click-animate'), 300);
                toggleSelection(item.id);
            });

            gridContainer.appendChild(tile);
            // Note: Since 'sparkline' data is part of the summary, we can assume it's available.
            renderSparkline(item.id, item.sparkline, item.yoyChange);
        });

        // Ensure scroll fade-ins are observed after content loads
        document.querySelectorAll('.company-tile').forEach(fader => appearOnScroll.observe(fader));
    }

    function handleSearch() {
        const query = searchInput.value.toLowerCase();
        const filteredData = marketData.filter(item => 
            item.name.toLowerCase().includes(query) || item.type?.toLowerCase().includes(query)
        );
        renderGrid(filteredData);
    }
    
    // --- 4. Selection Mechanic (Modified to trigger data fetch) ---

    async function toggleSelection(id) {
        const index = selectedCompanies.indexOf(id);
        const tile = document.querySelector(`.company-tile[data-id="${id}"]`);

        if (index > -1) {
            // Remove selection
            selectedCompanies.splice(index, 1);
            tile?.classList.remove('selected');
        } else if (selectedCompanies.length < MAX_SELECTION) {
            // Add selection
            selectedCompanies.push(id);
            tile?.classList.add('selected');
        } else {
            alert(`You can only compare a maximum of ${MAX_SELECTION} items.`);
            return;
        }
        
        // Fetch new time series data for the updated selection
        await fetchTimeSeriesData(); 
        
        // Update UI
        updateComparisonUI();
        
        // Rerender the grid to update the 'selected' class on all tiles
        renderGrid(marketData);
    }

    // --- 5. Chart Rendering (Now uses dynamically fetched comparisonTimeSeriesData) ---

    function renderComparisonChart() {
        if (comparisonChart) { comparisonChart.destroy(); }

        if (selectedCompanies.length === 0) {
            document.getElementById('comparison-chart-area').style.display = 'none';
            return;
        }

        document.getElementById('comparison-chart-area').style.display = 'grid';

        const datasets = selectedCompanies.map(id => {
            const item = marketData.find(d => d.id === id);
            const data = comparisonTimeSeriesData[id] || [];
            
            return {
                label: item.name,
                data: data,
                fill: false,
                tension: 0.4,
                borderWidth: 2,
                pointRadius: 3,
                pointHoverRadius: 6,
                borderColor: item.type === 'Company' ? undefined : '#ffc107',
                backgroundColor: 'rgba(0, 0, 0, 0)',
                hidden: false
            };
        });

        const ctx = document.getElementById('comparisonChart');

        comparisonChart = new Chart(ctx, {
            type: 'line',
            data: {
                labels: comparisonChartLabels,
                datasets: datasets
            },
            // (Options remain the same)
            options: { /* ... Chart.js options ... */ }
        });
    }
    
    // (updateKeyMetrics, renderSelectedTiles, and renderSparkline functions remain largely the same)

    // --- Initialization ---
    fetchInitialData();
});