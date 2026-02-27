function calculateFinalScore(penalties, weights = { sec: 0.5, cplx: 0.5 }) {
    const totalWeight = weights.sec + weights.cplx;
    if (Math.abs(totalWeight - 1.0) > 0.001) {
        throw new Error("CRITICAL: Scoring weights must sum to 1.0");
    }
    let baseScore = 100;
    const weightedPenalty = (penalties.sec * weights.sec) + (penalties.cplx * weights.cplx);
    const finalScore = Math.max(0, baseScore - weightedPenalty);
    return finalScore;
}
module.exports = { calculateFinalScore };