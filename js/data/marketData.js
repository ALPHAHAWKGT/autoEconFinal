//
// marketData.js
// Placeholder dataset for the Car Market Explorer (market.html)
//

const marketData = [
    { id: 'TMC', name: 'Toyota (JAP)', type: 'Company', marketCap: 250, yoyChange: 3.5, productionIndex: 120, sparkline: [10, 15, 12, 18, 20, 19, 22] },
    { id: 'VOW', name: 'Volkswagen (GER)', type: 'Company', marketCap: 85, yoyChange: -1.2, productionIndex: 105, sparkline: [25, 22, 20, 24, 21, 23, 20] },
    { id: 'TSLA', name: 'Tesla (USA)', type: 'Company', marketCap: 900, yoyChange: 15.8, productionIndex: 150, sparkline: [5, 8, 12, 15, 18, 25, 28] },
    { id: 'F', name: 'Ford (USA)', type: 'Company', marketCap: 60, yoyChange: 0.9, productionIndex: 95, sparkline: [18, 16, 17, 19, 15, 14, 16] },
    { id: 'BBY', name: 'BYD (CHN)', type: 'Company', marketCap: 120, yoyChange: 22.1, productionIndex: 140, sparkline: [8, 10, 15, 20, 25, 30, 35] },
    // Major Regions (simulated as "companies" for comparison)
    { id: 'USA', name: 'United States', type: 'Region', marketCap: 1500, yoyChange: 4.2, productionIndex: 110, sparkline: [15, 18, 16, 19, 21, 25, 23] },
    { id: 'CHN', name: 'China', type: 'Region', marketCap: 2200, yoyChange: 6.8, productionIndex: 135, sparkline: [12, 14, 18, 20, 22, 28, 32] },
    { id: 'EU', name: 'European Union', type: 'Region', marketCap: 1800, yoyChange: 1.1, productionIndex: 98, sparkline: [20, 19, 17, 18, 16, 15, 14] },
    // 92 more placeholder companies/regions to reach ~100
    { id: 'HMC', name: 'Hyundai (KOR)', type: 'Company', marketCap: 70, yoyChange: 5.1, productionIndex: 115, sparkline: [12, 14, 16, 18, 20, 22, 24] },
    { id: 'NSANY', name: 'Nissan (JAP)', type: 'Company', marketCap: 35, yoyChange: -4.5, productionIndex: 88, sparkline: [30, 28, 25, 22, 20, 18, 16] },
    { id: 'GM', name: 'General Motors (USA)', type: 'Company', marketCap: 55, yoyChange: 2.3, productionIndex: 92, sparkline: [15, 17, 16, 18, 19, 18, 20] },
    // ... add 89 more entries here
];

// Placeholder for the main comparison chart's time series data (Monthly Index)
// The key is the ID of the company/region
const comparisonTimeSeriesData = {
    'TMC': [50, 52, 55, 58, 60, 62, 65, 68, 70, 72, 75, 78],
    'VOW': [45, 48, 47, 49, 51, 50, 52, 53, 50, 48, 47, 46],
    'TSLA': [30, 35, 40, 45, 55, 65, 75, 85, 95, 105, 115, 125],
    'F': [40, 42, 41, 43, 45, 44, 46, 47, 48, 49, 50, 51],
    'BBY': [20, 25, 30, 35, 40, 45, 50, 55, 60, 65, 70, 75],
    'USA': [100, 101, 102, 103, 104, 105, 106, 107, 108, 109, 110, 111],
    'CHN': [90, 92, 95, 98, 100, 103, 106, 109, 112, 115, 118, 121],
    'EU': [105, 104, 103, 102, 101, 100, 99, 98, 97, 96, 95, 94],
    'HMC': [35, 38, 40, 42, 45, 48, 50, 52, 54, 56, 58, 60],
    'NSANY': [55, 53, 51, 49, 47, 45, 43, 41, 39, 37, 35, 33],
    'GM': [42, 44, 45, 46, 47, 48, 49, 50, 51, 52, 53, 54],
    // ... data for other 89+ entries
};

// Main chart labels (12 months of data)
const comparisonChartLabels = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];