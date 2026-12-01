// Throwaway: exercised by the orchestrator's red-check fixer proof.
export function sum(a, b) {
    return a + b;
}

export function multiply(a, b) {
    return a * b;
}

export function power(base, exp) {
    let out = base;
    for (let i = 0; i < exp; i++) out *= base;
    return out;
}
