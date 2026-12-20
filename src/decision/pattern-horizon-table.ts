// АВТОГЕНЕРИРОВАНО — не редактировать руками.
// Генератор: backtest/generate-pattern-horizon-table.ts
// Перегенерация: npm run backtest:gen-horizon-table
// Сверка в CI:  npm run backtest:gen-horizon-table -- --check
//
// Источники: BTCUSDT-ETHUSDT-SOLUSDT-BNBUSDT-1m-walkforward-2026-03-01-2026-09-17, EURUSD-GBPUSD-USDJPY-AUDUSD-1m-walkforward-2026-03-01-2026-09-17
import type { AssetClass } from '@/types/domain';

export interface PatternHorizonEntry {
  /** Лучший горизонт в барах, выбранный ТОЛЬКО по train/validation. */
  expiryBars: number;
  /** Точность на отложенных test-наблюдениях. */
  accuracy: number;
  testCount: number;
  pValue: number | null;
  significant: boolean;
  passesWilsonGate: boolean;
  sourceRun: string;
}

/**
 * 'valid'       — значимо лучше случайного + Wilson pass → берём expiryBars.
 * 'rejected'    — значимо ХУЖЕ случайного → signal-builder подавляет сигнал.
 * 'no-evidence' — отличие не установлено (или не прошло Wilson) → fallback,
 *                 сигнал НЕ подавляется. Отсутствие записи эквивалентно.
 */
export type PatternHorizonStatus = 'valid' | 'rejected' | 'no-evidence';

export interface PatternHorizonRecord {
  entry: PatternHorizonEntry | null;
  status: PatternHorizonStatus;
  note?: string;
}

export type PatternHorizonTable = Record<AssetClass, Partial<Record<string, PatternHorizonRecord>>>;

export const PATTERN_HORIZON_TABLE: PatternHorizonTable = {
  crypto: {
    "consolidation-breakout": {
      entry: {
        expiryBars: 1,
        accuracy: 0.4717,
        testCount: 1624,
        pValue: 0.02391,
        significant: false,
        passesWilsonGate: false,
        sourceRun: "BTCUSDT-ETHUSDT-SOLUSDT-BNBUSDT-1m-walkforward-2026-03-01-2026-09-17",
      },
      status: "rejected",
      note: "significant below baseline (deduplicated)",
    },
    "fvg-breaker-block": {
      entry: {
        expiryBars: 30,
        accuracy: 0.4756,
        testCount: 2761,
        pValue: 0.01075,
        significant: false,
        passesWilsonGate: false,
        sourceRun: "BTCUSDT-ETHUSDT-SOLUSDT-BNBUSDT-1m-walkforward-2026-03-01-2026-09-17",
      },
      status: "rejected",
      note: "significant below baseline (deduplicated)",
    },
    "fvg-htf-mss": {
      entry: {
        expiryBars: 1,
        accuracy: 0.5097,
        testCount: 975,
        pValue: 0.5643,
        significant: false,
        passesWilsonGate: false,
        sourceRun: "BTCUSDT-ETHUSDT-SOLUSDT-BNBUSDT-1m-walkforward-2026-03-01-2026-09-17",
      },
      status: "no-evidence",
      note: "not distinguishable from baseline (deduplicated)",
    },
    "fvg-inversion-retest": {
      entry: {
        expiryBars: 2,
        accuracy: 0.4862,
        testCount: 8073,
        pValue: 0.01348,
        significant: false,
        passesWilsonGate: false,
        sourceRun: "BTCUSDT-ETHUSDT-SOLUSDT-BNBUSDT-1m-walkforward-2026-03-01-2026-09-17",
      },
      status: "rejected",
      note: "significant below baseline (deduplicated)",
    },
    "fvg-nested": {
      entry: {
        expiryBars: 5,
        accuracy: 0.4667,
        testCount: 2520,
        pValue: 0.0008753,
        significant: false,
        passesWilsonGate: false,
        sourceRun: "BTCUSDT-ETHUSDT-SOLUSDT-BNBUSDT-1m-walkforward-2026-03-01-2026-09-17",
      },
      status: "rejected",
      note: "significant below baseline (deduplicated)",
    },
    "fvg-rejection": {
      entry: {
        expiryBars: 1,
        accuracy: 0.495,
        testCount: 1915,
        pValue: 0.6808,
        significant: false,
        passesWilsonGate: false,
        sourceRun: "BTCUSDT-ETHUSDT-SOLUSDT-BNBUSDT-1m-walkforward-2026-03-01-2026-09-17",
      },
      status: "no-evidence",
      note: "not distinguishable from baseline (deduplicated)",
    },
    "fvg-return": {
      entry: {
        expiryBars: 1,
        accuracy: 0.4837,
        testCount: 6398,
        pValue: 0.009651,
        significant: false,
        passesWilsonGate: false,
        sourceRun: "BTCUSDT-ETHUSDT-SOLUSDT-BNBUSDT-1m-walkforward-2026-03-01-2026-09-17",
      },
      status: "rejected",
      note: "significant below baseline (deduplicated)",
    },
    "fvg-sweep-return": {
      entry: {
        expiryBars: 3,
        accuracy: 0.4928,
        testCount: 2072,
        pValue: 0.5241,
        significant: false,
        passesWilsonGate: false,
        sourceRun: "BTCUSDT-ETHUSDT-SOLUSDT-BNBUSDT-1m-walkforward-2026-03-01-2026-09-17",
      },
      status: "no-evidence",
      note: "not distinguishable from baseline (deduplicated)",
    },
    "harmonic-pattern": {
      entry: {
        expiryBars: 30,
        accuracy: 0.5316,
        testCount: 824,
        pValue: 0.07556,
        significant: false,
        passesWilsonGate: false,
        sourceRun: "BTCUSDT-ETHUSDT-SOLUSDT-BNBUSDT-1m-walkforward-2026-03-01-2026-09-17",
      },
      status: "no-evidence",
      note: "not distinguishable from baseline (deduplicated)",
    },
    "impulse-breakout": {
      entry: {
        expiryBars: 1,
        accuracy: 0.462,
        testCount: 9577,
        pValue: 1.153e-13,
        significant: false,
        passesWilsonGate: false,
        sourceRun: "BTCUSDT-ETHUSDT-SOLUSDT-BNBUSDT-1m-walkforward-2026-03-01-2026-09-17",
      },
      status: "rejected",
      note: "significant below baseline (deduplicated)",
    },
    "inside-bar": {
      entry: {
        expiryBars: 1,
        accuracy: 0.503,
        testCount: 35729,
        pValue: 0.2532,
        significant: false,
        passesWilsonGate: false,
        sourceRun: "BTCUSDT-ETHUSDT-SOLUSDT-BNBUSDT-1m-walkforward-2026-03-01-2026-09-17",
      },
      status: "no-evidence",
      note: "not distinguishable from baseline (deduplicated)",
    },
    "marubozu-bearish": {
      entry: {
        expiryBars: 1,
        accuracy: 0.4904,
        testCount: 3403,
        pValue: 0.2726,
        significant: false,
        passesWilsonGate: false,
        sourceRun: "BTCUSDT-ETHUSDT-SOLUSDT-BNBUSDT-1m-walkforward-2026-03-01-2026-09-17",
      },
      status: "no-evidence",
      note: "not distinguishable from baseline (deduplicated)",
    },
    "marubozu-bullish": {
      entry: {
        expiryBars: 1,
        accuracy: 0.491,
        testCount: 3519,
        pValue: 0.2959,
        significant: false,
        passesWilsonGate: false,
        sourceRun: "BTCUSDT-ETHUSDT-SOLUSDT-BNBUSDT-1m-walkforward-2026-03-01-2026-09-17",
      },
      status: "no-evidence",
      note: "not distinguishable from baseline (deduplicated)",
    },
    "mean-reversion": {
      entry: {
        expiryBars: 5,
        accuracy: 0.464,
        testCount: 444,
        pValue: 0.1412,
        significant: false,
        passesWilsonGate: false,
        sourceRun: "BTCUSDT-ETHUSDT-SOLUSDT-BNBUSDT-1m-walkforward-2026-03-01-2026-09-17",
      },
      status: "no-evidence",
      note: "not distinguishable from baseline (deduplicated)",
    },
    "order-block-breaker": {
      entry: {
        expiryBars: 30,
        accuracy: 0.4694,
        testCount: 2205,
        pValue: 0.004312,
        significant: false,
        passesWilsonGate: false,
        sourceRun: "BTCUSDT-ETHUSDT-SOLUSDT-BNBUSDT-1m-walkforward-2026-03-01-2026-09-17",
      },
      status: "rejected",
      note: "significant below baseline (deduplicated)",
    },
    "order-block-continuation": {
      entry: {
        expiryBars: 30,
        accuracy: 0.4822,
        testCount: 3872,
        pValue: 0.02768,
        significant: false,
        passesWilsonGate: false,
        sourceRun: "BTCUSDT-ETHUSDT-SOLUSDT-BNBUSDT-1m-walkforward-2026-03-01-2026-09-17",
      },
      status: "rejected",
      note: "significant below baseline (deduplicated)",
    },
    "order-block-nested": {
      entry: {
        expiryBars: 5,
        accuracy: 0.4985,
        testCount: 981,
        pValue: 0.9491,
        significant: false,
        passesWilsonGate: false,
        sourceRun: "BTCUSDT-ETHUSDT-SOLUSDT-BNBUSDT-1m-walkforward-2026-03-01-2026-09-17",
      },
      status: "no-evidence",
      note: "not distinguishable from baseline (deduplicated)",
    },
    "pin-bar": {
      entry: {
        expiryBars: 5,
        accuracy: 0.4682,
        testCount: 197,
        pValue: null,
        significant: false,
        passesWilsonGate: false,
        sourceRun: "BTCUSDT-ETHUSDT-SOLUSDT-BNBUSDT-1m-walkforward-2026-03-01-2026-09-17",
      },
      status: "no-evidence",
      note: "fewer independent observations than the significance threshold",
    },
    "strong-order-block-reaction": {
      entry: {
        expiryBars: 1,
        accuracy: 0.5027,
        testCount: 5051,
        pValue: 0.7145,
        significant: false,
        passesWilsonGate: false,
        sourceRun: "BTCUSDT-ETHUSDT-SOLUSDT-BNBUSDT-1m-walkforward-2026-03-01-2026-09-17",
      },
      status: "no-evidence",
      note: "not distinguishable from baseline (deduplicated)",
    },
  },
  forex: {
    "consolidation-breakout": {
      entry: {
        expiryBars: 2,
        accuracy: 0.4432,
        testCount: 1444,
        pValue: 0.00001756,
        significant: false,
        passesWilsonGate: false,
        sourceRun: "EURUSD-GBPUSD-USDJPY-AUDUSD-1m-walkforward-2026-03-01-2026-09-17",
      },
      status: "rejected",
      note: "significant below baseline (deduplicated)",
    },
    "fvg-breaker-block": {
      entry: {
        expiryBars: 5,
        accuracy: 0.4647,
        testCount: 1743,
        pValue: 0.003464,
        significant: false,
        passesWilsonGate: false,
        sourceRun: "EURUSD-GBPUSD-USDJPY-AUDUSD-1m-walkforward-2026-03-01-2026-09-17",
      },
      status: "rejected",
      note: "significant below baseline (deduplicated)",
    },
    "fvg-htf-mss": {
      entry: {
        expiryBars: 20,
        accuracy: 0.4773,
        testCount: 331,
        pValue: 0.4416,
        significant: false,
        passesWilsonGate: false,
        sourceRun: "EURUSD-GBPUSD-USDJPY-AUDUSD-1m-walkforward-2026-03-01-2026-09-17",
      },
      status: "no-evidence",
      note: "not distinguishable from baseline (deduplicated)",
    },
    "fvg-inversion-retest": {
      entry: {
        expiryBars: 1,
        accuracy: 0.4854,
        testCount: 5303,
        pValue: 0.03444,
        significant: false,
        passesWilsonGate: false,
        sourceRun: "EURUSD-GBPUSD-USDJPY-AUDUSD-1m-walkforward-2026-03-01-2026-09-17",
      },
      status: "rejected",
      note: "significant below baseline (deduplicated)",
    },
    "fvg-nested": {
      entry: {
        expiryBars: 20,
        accuracy: 0.4853,
        testCount: 1399,
        pValue: 0.2849,
        significant: false,
        passesWilsonGate: false,
        sourceRun: "EURUSD-GBPUSD-USDJPY-AUDUSD-1m-walkforward-2026-03-01-2026-09-17",
      },
      status: "no-evidence",
      note: "not distinguishable from baseline (deduplicated)",
    },
    "fvg-rejection": {
      entry: {
        expiryBars: 1,
        accuracy: 0.4839,
        testCount: 3827,
        pValue: 0.04858,
        significant: false,
        passesWilsonGate: false,
        sourceRun: "EURUSD-GBPUSD-USDJPY-AUDUSD-1m-walkforward-2026-03-01-2026-09-17",
      },
      status: "rejected",
      note: "significant below baseline (deduplicated)",
    },
    "fvg-return": {
      entry: {
        expiryBars: 1,
        accuracy: 0.4751,
        testCount: 4309,
        pValue: 0.001112,
        significant: false,
        passesWilsonGate: false,
        sourceRun: "EURUSD-GBPUSD-USDJPY-AUDUSD-1m-walkforward-2026-03-01-2026-09-17",
      },
      status: "rejected",
      note: "significant below baseline (deduplicated)",
    },
    "fvg-sweep-return": {
      entry: {
        expiryBars: 3,
        accuracy: 0.4932,
        testCount: 1170,
        pValue: 0.661,
        significant: false,
        passesWilsonGate: false,
        sourceRun: "EURUSD-GBPUSD-USDJPY-AUDUSD-1m-walkforward-2026-03-01-2026-09-17",
      },
      status: "no-evidence",
      note: "not distinguishable from baseline (deduplicated)",
    },
    "harmonic-pattern": {
      entry: {
        expiryBars: 30,
        accuracy: 0.4713,
        testCount: 541,
        pValue: 0.1971,
        significant: false,
        passesWilsonGate: false,
        sourceRun: "EURUSD-GBPUSD-USDJPY-AUDUSD-1m-walkforward-2026-03-01-2026-09-17",
      },
      status: "no-evidence",
      note: "not distinguishable from baseline (deduplicated)",
    },
    "impulse-breakout": {
      entry: {
        expiryBars: 2,
        accuracy: 0.4612,
        testCount: 8496,
        pValue: 8.486e-13,
        significant: false,
        passesWilsonGate: false,
        sourceRun: "EURUSD-GBPUSD-USDJPY-AUDUSD-1m-walkforward-2026-03-01-2026-09-17",
      },
      status: "rejected",
      note: "significant below baseline (deduplicated)",
    },
    "inside-bar": {
      entry: {
        expiryBars: 5,
        accuracy: 0.4861,
        testCount: 25159,
        pValue: 0.00001143,
        significant: false,
        passesWilsonGate: false,
        sourceRun: "EURUSD-GBPUSD-USDJPY-AUDUSD-1m-walkforward-2026-03-01-2026-09-17",
      },
      status: "rejected",
      note: "significant below baseline (deduplicated)",
    },
    "marubozu-bearish": {
      entry: {
        expiryBars: 1,
        accuracy: 0.472,
        testCount: 286,
        pValue: 0.3751,
        significant: false,
        passesWilsonGate: false,
        sourceRun: "EURUSD-GBPUSD-USDJPY-AUDUSD-1m-walkforward-2026-03-01-2026-09-17",
      },
      status: "no-evidence",
      note: "not distinguishable from baseline (deduplicated)",
    },
    "marubozu-bullish": {
      entry: {
        expiryBars: 2,
        accuracy: 0.4792,
        testCount: 313,
        pValue: 0.4977,
        significant: false,
        passesWilsonGate: false,
        sourceRun: "EURUSD-GBPUSD-USDJPY-AUDUSD-1m-walkforward-2026-03-01-2026-09-17",
      },
      status: "no-evidence",
      note: "not distinguishable from baseline (deduplicated)",
    },
    "mean-reversion": {
      entry: {
        expiryBars: 15,
        accuracy: 0.4557,
        testCount: 237,
        pValue: 0.1938,
        significant: false,
        passesWilsonGate: false,
        sourceRun: "EURUSD-GBPUSD-USDJPY-AUDUSD-1m-walkforward-2026-03-01-2026-09-17",
      },
      status: "no-evidence",
      note: "not distinguishable from baseline (deduplicated)",
    },
    "order-block-breaker": {
      entry: {
        expiryBars: 20,
        accuracy: 0.4752,
        testCount: 1553,
        pValue: 0.05375,
        significant: false,
        passesWilsonGate: false,
        sourceRun: "EURUSD-GBPUSD-USDJPY-AUDUSD-1m-walkforward-2026-03-01-2026-09-17",
      },
      status: "no-evidence",
      note: "not distinguishable from baseline (deduplicated)",
    },
    "order-block-continuation": {
      entry: {
        expiryBars: 30,
        accuracy: 0.4881,
        testCount: 2518,
        pValue: 0.2397,
        significant: false,
        passesWilsonGate: false,
        sourceRun: "EURUSD-GBPUSD-USDJPY-AUDUSD-1m-walkforward-2026-03-01-2026-09-17",
      },
      status: "no-evidence",
      note: "not distinguishable from baseline (deduplicated)",
    },
    "order-block-nested": {
      entry: {
        expiryBars: 30,
        accuracy: 0.486,
        testCount: 681,
        pValue: 0.4904,
        significant: false,
        passesWilsonGate: false,
        sourceRun: "EURUSD-GBPUSD-USDJPY-AUDUSD-1m-walkforward-2026-03-01-2026-09-17",
      },
      status: "no-evidence",
      note: "not distinguishable from baseline (deduplicated)",
    },
    "pin-bar": {
      entry: {
        expiryBars: 3,
        accuracy: 0.4764,
        testCount: 296,
        pValue: 0.4499,
        significant: false,
        passesWilsonGate: false,
        sourceRun: "EURUSD-GBPUSD-USDJPY-AUDUSD-1m-walkforward-2026-03-01-2026-09-17",
      },
      status: "no-evidence",
      note: "not distinguishable from baseline (deduplicated)",
    },
    "strong-order-block-reaction": {
      entry: {
        expiryBars: 10,
        accuracy: 0.5053,
        testCount: 4170,
        pValue: 0.5055,
        significant: false,
        passesWilsonGate: false,
        sourceRun: "EURUSD-GBPUSD-USDJPY-AUDUSD-1m-walkforward-2026-03-01-2026-09-17",
      },
      status: "no-evidence",
      note: "not distinguishable from baseline (deduplicated)",
    },
  },
};
