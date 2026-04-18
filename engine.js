function normalRandom(mean, stdDev) {
    const u = 1 - Math.random(); 
    const v = 1 - Math.random();
    const z = Math.sqrt(-2.0 * Math.log(u)) * Math.cos(2.0 * Math.PI * v);
    return z * stdDev + mean;
}

function runMonteCarlo(initialAmount, years, expectedReturn, volatility, iterations = 1000) {
    let allScenarios = [];

    for (let i = 0; i < iterations; i++) {
        let path = [initialAmount];
        let currentBalance = initialAmount;

        for (let year = 1; year <= years; year++) {
            // Calculamos el retorno aleatorio de este año basado en la volatilidad
            const yearlyReturn = normalRandom(expectedReturn, volatility);
            currentBalance *= (1 + yearlyReturn);
            path.push(currentBalance);
        }
        allScenarios.push(path);
    }
    return allScenarios;
}
