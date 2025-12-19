//
// trends.js
// Logic for Car Community Trends (trends.html): Rendering and updating Pie/Line charts.
//

document.addEventListener('DOMContentLoaded', () => {
    const pieCtx = document.getElementById('powertrainPieChart');
    const lineCtx = document.getElementById('powertrainLineChart');
    const countrySelect = document.getElementById('country-select');

    let powertrainPieChart;
    let powertrainLineChart;

    const { currentDistribution, timeSeries, labels } = trendData;
        console.log('trendData:', trendData);
        console.log('timeSeries:', timeSeries);
        console.log('labels:', labels);
        console.log('timeSeries.global:', timeSeries.global);
    const { labels: pieLabels, colors: pieColors } = currentDistribution;

    // --- 1. Pie Chart for Current Distribution ---

    function renderPieChart() {
        powertrainPieChart = new Chart(pieCtx, {
            type: 'doughnut',
            data: {
                labels: pieLabels,
                datasets: [{
                    label: 'Market Share (%)',
                    data: trendData.currentDistribution.data || [63, 28, 4, 1, 4],  // Add this line
                    backgroundColor: pieColors,
                    hoverOffset: 10
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    legend: {
                        position: 'right',
                        labels: {
                            padding: 20
                        }
                    },
                    title: {
                        display: false,
                    },
                    tooltip: {
                        callbacks: {
                            label: function(context) {
                                let label = context.label || '';
                                if (label) {
                                    label += ': ';
                                }
                                if (context.parsed !== null) {
                                    label += context.parsed.toFixed(1) + '%';
                                }
                                return label;
                            }
                        }
                    }
                },
                animation: {
                    animateScale: true,
                    animateRotate: true
                }
            }
        });
    }

    // --- 2. Line Chart for Trendlines ---

    function createLineDatasets(countryKey) {
        const dataSet = timeSeries[countryKey];
        const colors = trendData.currentDistribution.colors; // Use the same color scheme

        return Object.keys(dataSet).map((key, index) => ({
            label: key,
            data: dataSet[key],
            borderColor: colors[index],
            backgroundColor: colors[index] + '40', // Semi-transparent fill
            borderWidth: 3,
            fill: false,
            tension: 0.4,
            pointRadius: 4,
            pointHoverRadius: 7
        }));
    }

    function createLineDatasets(countryKey) {
        const dataSet = timeSeries[countryKey];
        const colors = trendData.currentDistribution.colors; 

        return Object.keys(dataSet).map((key, index) => ({
            label: key,
            data: dataSet[key], // This pulls from the timeSeries arrays above
            borderColor: colors[index],
            backgroundColor: colors[index] + '40', 
            borderWidth: 3,
            fill: false,
            tension: 0.4,
            pointRadius: 4,
            pointHoverRadius: 7
        }));
    }

    function renderLineChart(countryKey = 'global') {
        const datasets = createLineDatasets(countryKey);

        if (powertrainLineChart) {
            powertrainLineChart.data.datasets = datasets;
            powertrainLineChart.update();
        } else {
            powertrainLineChart = new Chart(lineCtx, {
                type: 'line',
                data: {
                    labels: labels,
                    datasets: datasets
                },
                options: {
                    responsive: true,
                    plugins: {
                        legend: { 
                            position: 'top',
                            labels: { color: 'black' } // Legend to Black
                        },
                        title: { display: false }
                    },
                    scales: {
                        y: {
                            beginAtZero: true,
                            max: 100,
                            ticks: { color: 'black' }, // Y-Axis Labels to Black
                            title: {
                                display: true,
                                text: 'Market Share (%)',
                                color: 'black'
                            }
                        },
                        x: {
                            ticks: { color: 'black' }, // X-Axis Labels to Black
                            title: {
                                display: true,
                                text: 'Year',
                                color: 'black'
                            }
                        }
                    },
                    interaction: {
                        mode: 'index',
                        intersect: false,
                    },
                    animation: {
                        duration: 1000 
                    }
                }
            });
        }
    }

    countrySelect.addEventListener('change', (e) => {
        renderLineChart(e.target.value);
    });

    renderPieChart();
    renderLineChart('global');
});