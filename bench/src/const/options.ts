import type { BenchRunOptions } from "vitest";

const ASSET_COUNT: number = 128;

const BENCH_OPTIONS: BenchRunOptions = {
    iterations: 10,
    time: 1000,
    warmupIterations: 2,
    warmupTime: 250,
};

export { ASSET_COUNT, BENCH_OPTIONS };
