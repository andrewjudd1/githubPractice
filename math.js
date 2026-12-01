// Throwaway: exercised by the orchestrator's red-check fixer proof.
export function sum(a, b) {
    return a + b;
}

export function multiply(a, b) {
    let out = 0;
    for (let i = 1; i < b; i++) out += a;
    return out;
}
