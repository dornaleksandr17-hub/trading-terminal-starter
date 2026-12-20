# Horizon Audit — BTCUSDT, ETHUSDT, SOLUSDT, BNBUSDT 1m

> Сгенерировано: 2026-12-20T07:29:34.077Z
> Период: 2026-03-01 → 2026-09-17
> Инструменты (пул): BTCUSDT, ETHUSDT, SOLUSDT, BNBUSDT
> Источник: Binance REST (1m candles → resampled to 1m)
> Разбиение: walk-forward, 5 folds, purge 30 bars
> Минимальный порог (train+validation): 30 срабатываний
> Минимальный порог для теста значимости (test-выборка): 200 решённых исходов
> Значимость: точный двусторонний биномиальный тест против baseline=0.5, с поправкой Holm-Bonferroni, α = 0.05
> Wilson-критерий: нижняя граница 95% интервала Уилсона ≥ 0.500 (margin=0)
> **Вердикт** (схема 2): по ДЕДУПЛИЦИРОВАННЫМ независимым наблюдениям (--dedupe-scope=pool); Holm по дедуплицированному семейству; допуск ('valid') требует нижней границы Уилсона выше max(безубыточность, дрейф-baseline).
> Выплата (payout): 80% → безубыточная доля выигрышей 55.56%
> Индикаторы: --indicators=live (18 шт.); версия алгоритма occurrences: 19

**Загружено**: 1152000 1m свечей (суммарно по пулу), 1152000 1m свечей после ресэмплинга.

## Метаданные пула

| Инструмент | 1m свечей | 1m свечей | История обрезана? |
|---|---|---|---|
| BTCUSDT | 288000 | 288000 | нет |
| ETHUSDT | 288000 | 288000 | нет |
| SOLUSDT | 288000 | 288000 | нет |
| BNBUSDT | 288000 | 288000 | нет |

> **Предупреждение о корреляции**: Пул содержит 4 инструментов. Корреляция между инструментами (особенно forex-парами с общей валютой и крипто-парами к USDT) может завышать эффективный размер выборки. Сырой p-value НЕ корректируется на межинструментную корреляцию — он оставлен только для сравнения с прошлыми отчётами. Вердикт строится по дедуплицированным наблюдениям с независимостью ПО ВСЕМУ ПУЛУ (--dedupe-scope=pool): сигналы разных инструментов в пределах горизонта считаются одним событием — это консервативная поправка на межинструментную корреляцию.

## Сводка

- Паттернов в сетке: 44
- **Вердикт valid** (дедуп. + Holm + Wilson + безубыточность 55.56%): **0**
- Вердикт rejected (значимо ХУЖЕ 50% на независимых наблюдениях): 8
- Значимых вверх по дедуп. (Holm), но не выше безубыточности: 0
- Значимых вверх по дедуп. (Holm), всего: 0
- Для сравнения — значимых по СЫРЫМ наблюдениям (Holm, без дедупа): 1; прошли сырой Wilson-гейт: 1
- Недостаточно данных: 16
- Нет срабатываний: 9

### Пересечение критериев

- Прошли оба (формальный + Wilson): 1
- Только формальный тест: 0
- Только Wilson-гейт: 0

## Результаты по паттернам

| Паттерн | Setup | Всего | Σ train по фолдам | Test | Независ. (все) | Независ. test | Лучший expiry | Test acc | p-value | Acc дедуп. | p (дедуп.) | Значим (сырой) | Значим (дедуп.) | Wilson LB | Wilson LB дедуп. | Нужно > | Вердикт | Статус |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| bearish-engulfing | — | 51 | 43 | 8 | — | — | 3 | 62.5% | — | — | — | — | — | 30.6% | — | — | — | недостаточно данных |
| liquidity-sweep | reversal-at-key-level | 266 | 556 | 195 | — | — | 1 | 55.9% | — | — | — | — | — | 48.9% | — | — | — | недостаточно данных |
| harmonic-pattern | — | 12366 | 25334 | 9850 | 1012 | 824 | 30 | 55.3% | 0.0000 | 53.2% | 0.0756 | да | нет | 54.3% | 49.7% | 55.6% | no-evidence (not distinguishable from baseline (deduplicated)) | OK |
| fvg-htf-mss | — | 1571 | 2984 | 1218 | 1255 | 975 | 1 | 49.2% | 0.5862 | 51.0% | 0.5643 | нет | нет | 46.4% | 47.8% | 55.6% | no-evidence (not distinguishable from baseline (deduplicated)) | OK |
| inside-bar | — | 110558 | 211972 | 85139 | 46393 | 35729 | 1 | 50.2% | 0.1859 | 50.3% | 0.2532 | нет | нет | 49.9% | 49.8% | 55.6% | no-evidence (not distinguishable from baseline (deduplicated)) | OK |
| strong-order-block-reaction | — | 38680 | 76132 | 29227 | 6635 | 5051 | 1 | 49.8% | 0.4901 | 50.3% | 0.7145 | нет | нет | 49.2% | 48.9% | 55.6% | no-evidence (not distinguishable from baseline (deduplicated)) | OK |
| bearish-harami | — | 41 | 33 | 8 | — | — | 2 | 50.0% | — | — | — | — | — | 21.5% | — | — | — | недостаточно данных |
| order-block-nested | — | 2914 | 5607 | 2432 | 1188 | 981 | 5 | 50.0% | 0.9838 | 49.8% | 0.9491 | нет | нет | 48.0% | 46.7% | 55.6% | no-evidence (not distinguishable from baseline (deduplicated)) | OK |
| fvg-rejection | — | 2838 | 5723 | 2167 | 2484 | 1915 | 1 | 49.9% | 0.9315 | 49.5% | 0.6808 | нет | нет | 47.8% | 47.3% | 55.6% | no-evidence (not distinguishable from baseline (deduplicated)) | OK |
| fvg-sweep-return | — | 3838 | 7705 | 2996 | 2644 | 2072 | 3 | 47.8% | 0.0151 | 49.3% | 0.5241 | нет | нет | 46.0% | 47.1% | 55.6% | no-evidence (not distinguishable from baseline (deduplicated)) | OK (значимо ХУЖЕ 50%) |
| marubozu-bullish | — | 5689 | 10051 | 4762 | 4196 | 3519 | 1 | 48.9% | 0.1433 | 49.1% | 0.2959 | нет | нет | 47.5% | 47.5% | 55.6% | no-evidence (not distinguishable from baseline (deduplicated)) | OK |
| marubozu-bearish | — | 5637 | 10244 | 4671 | 4128 | 3403 | 1 | 49.0% | 0.1979 | 49.0% | 0.2726 | нет | нет | 47.6% | 47.4% | 55.6% | no-evidence (not distinguishable from baseline (deduplicated)) | OK |
| fvg-inversion-retest | — | 25901 | 50666 | 20230 | 10155 | 8073 | 2 | 48.8% | 0.0008 | 48.6% | 0.0135 | нет | нет | 48.1% | 47.5% | 55.6% | rejected (significant below baseline (deduplicated)) | OK (значимо ХУЖЕ 50%) |
| fvg-return | — | 45959 | 90993 | 35839 | 8093 | 6398 | 1 | 47.9% | 0.0000 | 48.4% | 0.0097 | нет | нет | 47.3% | 47.2% | 55.6% | rejected (significant below baseline (deduplicated)) | OK (значимо ХУЖЕ 50%) |
| order-block-continuation | — | 12919 | 25307 | 10460 | 4753 | 3872 | 30 | 48.7% | 0.0085 | 48.2% | 0.0277 | нет | нет | 47.8% | 46.6% | 55.6% | rejected (significant below baseline (deduplicated)) | OK (значимо ХУЖЕ 50%) |
| fvg-breaker-block | — | 5611 | 11327 | 4438 | 3471 | 2761 | 30 | 46.7% | 0.0000 | 47.6% | 0.0108 | нет | нет | 45.2% | 45.7% | 55.6% | rejected (significant below baseline (deduplicated)) | OK (значимо ХУЖЕ 50%) |
| consolidation-breakout | — | 2799 | 5283 | 2227 | 2018 | 1624 | 1 | 46.3% | 0.0004 | 47.2% | 0.0239 | нет | нет | 44.2% | 44.7% | 55.6% | rejected (significant below baseline (deduplicated)) | OK (значимо ХУЖЕ 50%) |
| order-block-breaker | — | 4676 | 9411 | 3681 | 2799 | 2205 | 30 | 46.9% | 0.0001 | 46.9% | 0.0043 | нет | нет | 45.3% | 44.9% | 55.6% | rejected (significant below baseline (deduplicated)) | OK (значимо ХУЖЕ 50%) |
| pin-bar | — | 264 | 492 | 220 | 234 | 197 | 5 | 46.8% | 0.3808 | — | — | нет | — | 40.3% | — | — | no-evidence (fewer independent observations than the significance threshold) | OK |
| fvg-nested | — | 7769 | 15564 | 6166 | 3154 | 2520 | 5 | 47.5% | 0.0001 | 46.7% | 0.0009 | нет | нет | 46.3% | 44.7% | 55.6% | rejected (significant below baseline (deduplicated)) | OK (значимо ХУЖЕ 50%) |
| mean-reversion | — | 600 | 1207 | 500 | 524 | 444 | 5 | 45.0% | 0.0283 | 46.4% | 0.1412 | нет | нет | 40.7% | 41.8% | 55.6% | no-evidence (not distinguishable from baseline (deduplicated)) | OK (значимо ХУЖЕ 50%) |
| impulse-breakout | — | 24327 | 49450 | 18754 | 12145 | 9577 | 1 | 45.1% | 0.0000 | 46.2% | 0.0000 | нет | нет | 44.4% | 45.2% | 55.6% | rejected (significant below baseline (deduplicated)) | OK (значимо ХУЖЕ 50%) |
| bullish-engulfing | — | 45 | 32 | 13 | — | — | 3 | 46.2% | — | — | — | — | — | 23.2% | — | — | — | недостаточно данных |
| bullish-harami | — | 38 | 32 | 6 | — | — | 5 | 33.3% | — | — | — | — | — | 9.7% | — | — | — | недостаточно данных |
| liquidity-sweep-reaction | reversal-at-key-level | 17 | 7 | 10 | — | — | — | — | — | — | — | — | — | — | — | — | — | недостаточно данных |
| macd-deceleration-continuation | — | 12 | 6 | 6 | — | — | — | — | — | — | — | — | — | — | — | — | — | недостаточно данных |
| morning-star | — | 3 | 1 | 2 | — | — | — | — | — | — | — | — | — | — | — | — | — | недостаточно данных |
| three-black-crows | — | 1 | 0 | 1 | — | — | — | — | — | — | — | — | — | — | — | — | — | недостаточно данных |
| liquidity-sweep | continuation | 1 | 0 | 1 | — | — | — | — | — | — | — | — | — | — | — | — | — | недостаточно данных |
| three-white-soldiers | — | 2 | 0 | 2 | — | — | — | — | — | — | — | — | — | — | — | — | — | недостаточно данных |
| liquidity-sweep-reaction | continuation | 2 | 1 | 1 | — | — | — | — | — | — | — | — | — | — | — | — | — | недостаточно данных |
| tweezer-top | — | 2 | 0 | 2 | — | — | — | — | — | — | — | — | — | — | — | — | — | недостаточно данных |
| tweezer-bottom | — | 3 | 3 | 0 | — | — | — | — | — | — | — | — | — | — | — | — | — | недостаточно данных |
| evening-star | — | 1 | 1 | 0 | — | — | — | — | — | — | — | — | — | — | — | — | — | недостаточно данных |
| piercing-line | — | 2 | 0 | 2 | — | — | — | — | — | — | — | — | — | — | — | — | — | недостаточно данных |
| hammer | — | 0 | 0 | 0 | — | — | — | — | — | — | — | — | — | — | — | — | — | нет срабатываний |
| shooting-star | — | 0 | 0 | 0 | — | — | — | — | — | — | — | — | — | — | — | — | — | нет срабатываний |
| inverted-hammer | — | 0 | 0 | 0 | — | — | — | — | — | — | — | — | — | — | — | — | — | нет срабатываний |
| hanging-man | — | 0 | 0 | 0 | — | — | — | — | — | — | — | — | — | — | — | — | — | нет срабатываний |
| dark-cloud-cover | — | 0 | 0 | 0 | — | — | — | — | — | — | — | — | — | — | — | — | — | нет срабатываний |
| abandoned-baby-bottom | — | 0 | 0 | 0 | — | — | — | — | — | — | — | — | — | — | — | — | — | нет срабатываний |
| abandoned-baby-top | — | 0 | 0 | 0 | — | — | — | — | — | — | — | — | — | — | — | — | — | нет срабатываний |
| rising-three-methods | — | 0 | 0 | 0 | — | — | — | — | — | — | — | — | — | — | — | — | — | нет срабатываний |
| falling-three-methods | — | 0 | 0 | 0 | — | — | — | — | — | — | — | — | — | — | — | — | — | нет срабатываний |

## Воронка гейтов (инструментированные детекторы)

> Сколько баров дошло до каждого этапа детектора; разница соседних строк — отсев на этом гейте. Покрыты только детекторы с вызовами `gate()` (hammer, inverted-hammer, hanging-man, shooting-star, mean-reversion); остальные в воронке не участвуют. Счётчики — суммарно по пулу, за весь период (не только test).

### abandoned-baby-bottom

| Этап (кандидат дошёл до) | Дошло | % от вызовов | Отсеяно на этом гейте |
|---|---|---|---|
| 00-evaluated | 1149880 | 100.000% | — |
| 01-trend | 210666 | 18.321% | 939214 |
| 02-candle-a | 43200 | 3.757% | 167466 |
| 03-doji | 2283 | 0.199% | 40917 |
| 04-gaps-and-candle-c | 76 | 0.007% | 2207 |
| 05-session | 76 | 0.007% | 0 |
| 06-volume | 48 | 0.004% | 28 |
| 07-fourth-candle | 25 | 0.002% | 23 |

### abandoned-baby-top

| Этап (кандидат дошёл до) | Дошло | % от вызовов | Отсеяно на этом гейте |
|---|---|---|---|
| 00-evaluated | 1149880 | 100.000% | — |
| 01-trend | 218281 | 18.983% | 931599 |
| 02-candle-a | 44950 | 3.909% | 173331 |
| 03-doji | 2473 | 0.215% | 42477 |
| 04-gaps-and-candle-c | 84 | 0.007% | 2389 |
| 05-session | 84 | 0.007% | 0 |
| 06-volume | 52 | 0.005% | 32 |
| 07-fourth-candle | 20 | 0.002% | 32 |

### falling-three-methods

| Этап (кандидат дошёл до) | Дошло | % от вызовов | Отсеяно на этом гейте |
|---|---|---|---|
| 00-evaluated | 1149880 | 100.000% | — |
| 01-trend | 210666 | 18.321% | 939214 |
| 02-session | 210666 | 18.321% | 0 |
| 03-candle1 | 14857 | 1.292% | 195809 |
| 04-consolidation | 70 | 0.006% | 14787 |

### hammer

| Этап (кандидат дошёл до) | Дошло | % от вызовов | Отсеяно на этом гейте |
|---|---|---|---|
| 00-evaluated | 1149880 | 100.000% | — |
| 01-context | 693008 | 60.268% | 456872 |
| 02-session | 693008 | 60.268% | 0 |
| 03-rsi | 199710 | 17.368% | 493298 |
| 04-geometry | 11283 | 0.981% | 188427 |
| 05-confirmation | 3056 | 0.266% | 8227 |

### hanging-man

| Этап (кандидат дошёл до) | Дошло | % от вызовов | Отсеяно на этом гейте |
|---|---|---|---|
| 00-evaluated | 1149880 | 100.000% | — |
| 01-context | 696908 | 60.607% | 452972 |
| 02-session | 696908 | 60.607% | 0 |
| 03-rsi | 200584 | 17.444% | 496324 |
| 04-geometry | 10001 | 0.870% | 190583 |
| 05-confirmation | 2373 | 0.206% | 7628 |

### inverted-hammer

| Этап (кандидат дошёл до) | Дошло | % от вызовов | Отсеяно на этом гейте |
|---|---|---|---|
| 00-evaluated | 1149880 | 100.000% | — |
| 01-context | 693008 | 60.268% | 456872 |
| 02-session | 693008 | 60.268% | 0 |
| 03-rsi | 199710 | 17.368% | 493298 |
| 04-geometry | 8818 | 0.767% | 190892 |
| 05-confirmation | 2178 | 0.189% | 6640 |

### liquidity-sweep

| Этап (кандидат дошёл до) | Дошло | % от вызовов | Отсеяно на этом гейте |
|---|---|---|---|
| 00-evaluated | 1149880 | 100.000% | — |
| 01-indicators | 1149880 | 100.000% | 0 |
| 02-sweep-geometry | 76563 | 6.658% | 1073317 |
| 02b-rejection | 58792 | 5.113% | 17771 |
| 03-context | 37026 | 3.220% | 21766 |
| 04-depth | 36938 | 3.212% | 88 |
| 05-volume | 13328 | 1.159% | 23610 |
| 06-confidence | 267 | 0.023% | 13061 |

### liquidity-sweep-inner

| Этап (кандидат дошёл до) | Дошло | % от вызовов | Отсеяно на этом гейте |
|---|---|---|---|
| 00-evaluated | 2299484 | 100.000% | — |
| 01-indicators | 2299484 | 100.000% | 0 |
| 02-sweep-geometry | 153107 | 6.658% | 2146377 |
| 02b-rejection | 117574 | 5.113% | 35533 |
| 03-context | 89458 | 3.890% | 28116 |
| 04-depth | 88930 | 3.867% | 528 |
| 05-volume | 34715 | 1.510% | 54215 |
| 06-confidence | 1678 | 0.073% | 33037 |

### liquidity-sweep-reaction

| Этап (кандидат дошёл до) | Дошло | % от вызовов | Отсеяно на этом гейте |
|---|---|---|---|
| 00-evaluated | 1149880 | 100.000% | — |
| 01-sweep-found | 1429 | 0.124% | 1148451 |
| 02-broke-extreme | 780 | 0.068% | 649 |
| 03-displacement-direction | 576 | 0.050% | 204 |
| 04-no-retake | 576 | 0.050% | 0 |
| 05-body | 357 | 0.031% | 219 |
| 06-volume | 60 | 0.005% | 297 |
| 07-confidence | 19 | 0.002% | 41 |

### macd-deceleration-continuation

| Этап (кандидат дошёл до) | Дошло | % от вызовов | Отсеяно на этом гейте |
|---|---|---|---|
| 00-evaluated | 1149880 | 100.000% | — |
| 01-trend | 777351 | 67.603% | 372529 |
| 02-histogram-flip | 54472 | 4.737% | 722879 |
| 03-flip-direction | 21509 | 1.871% | 32963 |
| 04-old-series | 8423 | 0.733% | 13086 |
| 05-decay | 267 | 0.023% | 8156 |
| 06-pause-candle | 196 | 0.017% | 71 |
| 07-rsi-adx | 103 | 0.009% | 93 |
| 08-confidence | 12 | 0.001% | 91 |

### mean-reversion

| Этап (кандидат дошёл до) | Дошло | % от вызовов | Отсеяно на этом гейте |
|---|---|---|---|
| 00-evaluated | 1149880 | 100.000% | — |
| 01-indicators | 1149880 | 100.000% | 0 |
| 02-no-bos-block | 1146282 | 99.687% | 3598 |
| 03-adx | 634378 | 55.169% | 511904 |
| 04-bar-geometry | 77732 | 6.760% | 556646 |
| 05-band-exit-rsi | 1999 | 0.174% | 75733 |
| 06-confidence | 600 | 0.052% | 1399 |

### rising-three-methods

| Этап (кандидат дошёл до) | Дошло | % от вызовов | Отсеяно на этом гейте |
|---|---|---|---|
| 00-evaluated | 1149880 | 100.000% | — |
| 01-trend | 218280 | 18.983% | 931600 |
| 02-session | 218280 | 18.983% | 0 |
| 03-candle1 | 15695 | 1.365% | 202585 |
| 04-consolidation | 63 | 0.005% | 15632 |
| 05-candle5 | 3 | 0.000% | 60 |

### shooting-star

| Этап (кандидат дошёл до) | Дошло | % от вызовов | Отсеяно на этом гейте |
|---|---|---|---|
| 00-evaluated | 1149880 | 100.000% | — |
| 01-context | 696908 | 60.607% | 452972 |
| 02-session | 651823 | 56.686% | 45085 |
| 03-rsi | 198845 | 17.293% | 452978 |
| 04-geometry | 10028 | 0.872% | 188817 |
| 05-confirmation | 2755 | 0.240% | 7273 |

### tweezer-bottom

| Этап (кандидат дошёл до) | Дошло | % от вызовов | Отсеяно на этом гейте |
|---|---|---|---|
| 00-evaluated | 1149880 | 100.000% | — |
| 01-twin-extreme | 1062167 | 92.372% | 87713 |
| 02-body-direction | 516810 | 44.945% | 545357 |
| 03-trend-context | 310396 | 26.994% | 206414 |
| 04-session | 310396 | 26.994% | 0 |
| 05-rsi | 167067 | 14.529% | 143329 |
| 06-confirmation | 84567 | 7.354% | 82500 |
| 07-confidence | 3 | 0.000% | 84564 |

### tweezer-top

| Этап (кандидат дошёл до) | Дошло | % от вызовов | Отсеяно на этом гейте |
|---|---|---|---|
| 00-evaluated | 1149880 | 100.000% | — |
| 01-twin-extreme | 1062237 | 92.378% | 87643 |
| 02-body-direction | 511120 | 44.450% | 551117 |
| 03-trend-context | 309186 | 26.889% | 201934 |
| 04-session | 309186 | 26.889% | 0 |
| 05-rsi | 168892 | 14.688% | 140294 |
| 06-confirmation | 85095 | 7.400% | 83797 |
| 07-confidence | 2 | 0.000% | 85093 |


> D3 (промт "Исправление по воронке гейтов", п.6-7): `htf-seen-*`/`htf-pass-*` — сколько кандидатов hammer-семейства дошло до финальной проверки confidence и сколько из них её прошло, в разбивке по классу множителя `htfAlignment()` (1.00-bos / 0.75-choch / 0.40-range / other=0.5). `05a-band-exit-only-*`/`05b-band-exit-and-rsi-*` — та же геометрия mean-reversion (вышел за полосу BB и вернулся), раздельно БЕЗ требования по RSI(7) и С ним — раньше это была одна склеенная стадия `05-band-exit-rsi`. Чисто измерительные счётчики, ни на что не влияют.

## D3 — диагностические срезы (не влияют на вердикты, только измерение)

| Счётчик | Значение |
|---|---|
| falling-three-methods:04-fail-at-candle-2 | 13807 |
| falling-three-methods:04-fail-at-candle-3 | 832 |
| falling-three-methods:04-fail-at-candle-4 | 148 |
| falling-three-methods:04-fail-body-vs-avg | 12330 |
| falling-three-methods:04-fail-range-breach | 2457 |
| hammer:htf-seen-0.40-range | 1041 |
| hammer:htf-seen-other | 2015 |
| hanging-man:htf-seen-0.40-range | 810 |
| hanging-man:htf-seen-other | 1563 |
| htf-baseline:bars | 1149880 |
| htf-baseline:buy-0.40-range | 380895 |
| htf-baseline:buy-0.75-choch | 12603 |
| htf-baseline:buy-1.00-bos | 12936 |
| htf-baseline:buy-other | 743446 |
| htf-baseline:flag-bos | 51931 |
| htf-baseline:flag-choch | 25800 |
| htf-baseline:sell-0.40-range | 380895 |
| htf-baseline:sell-0.75-choch | 13197 |
| htf-baseline:sell-1.00-bos | 12579 |
| htf-baseline:sell-other | 743209 |
| htf-baseline:trend-down | 378541 |
| htf-baseline:trend-range | 380895 |
| htf-baseline:trend-up | 390444 |
| inverted-hammer:htf-seen-0.40-range | 697 |
| inverted-hammer:htf-seen-other | 1481 |
| macd-deceleration-continuation:04-series-len-4 | 1377 |
| macd-deceleration-continuation:04-series-len-5 | 995 |
| macd-deceleration-continuation:04-series-len-6 | 787 |
| macd-deceleration-continuation:04-series-len-7 | 725 |
| macd-deceleration-continuation:04-series-len-8+ | 4539 |
| macd-deceleration-continuation:05-fail-chain-step-1 | 4454 |
| macd-deceleration-continuation:05-fail-chain-step-2 | 1117 |
| macd-deceleration-continuation:05-fail-chain-step-3 | 811 |
| macd-deceleration-continuation:05-fail-chain-step-4 | 552 |
| macd-deceleration-continuation:05-fail-chain-step-5 | 308 |
| macd-deceleration-continuation:05-fail-chain-step-6 | 339 |
| macd-deceleration-continuation:05-fail-flip-not-below-old-last | 78 |
| macd-deceleration-continuation:05-fail-last-not-below-flip | 497 |
| macd-deceleration-continuation:08pre-confidence-0.40 | 4 |
| macd-deceleration-continuation:08pre-confidence-0.45 | 4 |
| macd-deceleration-continuation:08pre-confidence-0.50 | 9 |
| macd-deceleration-continuation:08pre-confidence-0.55 | 8 |
| macd-deceleration-continuation:08pre-confidence-0.60 | 2 |
| macd-deceleration-continuation:08pre-confidence-0.65 | 1 |
| macd-deceleration-continuation:08pre-confidence-0.75 | 1 |
| macd-deceleration-continuation:08pre-fail-confidence | 17 |
| macd-deceleration-continuation:08pre-fail-fib-786 | 63 |
| macd-deceleration-continuation:08pre-fail-news-atr | 11 |
| mean-reversion:05a-band-exit-only-buy | 4817 |
| mean-reversion:05a-band-exit-only-sell | 4585 |
| mean-reversion:05b-band-exit-and-rsi-buy | 1017 |
| mean-reversion:05b-band-exit-and-rsi-sell | 982 |
| mean-reversion:05c-band-walk-blocked-buy | 1138 |
| mean-reversion:05c-band-walk-blocked-sell | 1091 |
| mean-reversion:05d-htf-against-buy | 1605 |
| mean-reversion:05d-htf-against-sell | 1530 |
| mean-reversion:06pre-base-0.1 | 11 |
| mean-reversion:06pre-base-0.2 | 149 |
| mean-reversion:06pre-base-0.3 | 355 |
| mean-reversion:06pre-base-0.4 | 428 |
| mean-reversion:06pre-base-0.5 | 516 |
| mean-reversion:06pre-base-0.6 | 290 |
| mean-reversion:06pre-base-0.7 | 144 |
| mean-reversion:06pre-base-0.8 | 68 |
| mean-reversion:06pre-base-0.9 | 28 |
| mean-reversion:06pre-base-1.0 | 10 |
| mean-reversion:06pre-confidence-0.1 | 5 |
| mean-reversion:06pre-confidence-0.2 | 100 |
| mean-reversion:06pre-confidence-0.3 | 259 |
| mean-reversion:06pre-confidence-0.4 | 406 |
| mean-reversion:06pre-confidence-0.5 | 448 |
| mean-reversion:06pre-confidence-0.6 | 344 |
| mean-reversion:06pre-confidence-0.7 | 202 |
| mean-reversion:06pre-confidence-0.8 | 125 |
| mean-reversion:06pre-confidence-0.9 | 61 |
| mean-reversion:06pre-confidence-1.0 | 49 |
| mean-reversion:06pre-idealFlat-false | 1816 |
| mean-reversion:06pre-idealFlat-true | 183 |
| rising-three-methods:04-fail-at-candle-2 | 14617 |
| rising-three-methods:04-fail-at-candle-3 | 874 |
| rising-three-methods:04-fail-at-candle-4 | 141 |
| rising-three-methods:04-fail-body-vs-avg | 12996 |
| rising-three-methods:04-fail-range-breach | 2636 |
| shooting-star:htf-seen-0.40-range | 892 |
| shooting-star:htf-seen-other | 1863 |
| tweezer-bottom:07pre-confidence-0.0 | 3638 |
| tweezer-bottom:07pre-confidence-0.1 | 55387 |
| tweezer-bottom:07pre-confidence-0.2 | 24717 |
| tweezer-bottom:07pre-confidence-0.3 | 813 |
| tweezer-bottom:07pre-confidence-0.4 | 9 |
| tweezer-bottom:07pre-confidence-0.5 | 3 |
| tweezer-bottom:07pre-confidence-volneutral-0.1 | 63257 |
| tweezer-bottom:07pre-confidence-volneutral-0.2 | 21091 |
| tweezer-bottom:07pre-confidence-volneutral-0.3 | 214 |
| tweezer-bottom:07pre-confidence-volneutral-0.4 | 5 |
| tweezer-bottom:07pre-confirm-strong | 61205 |
| tweezer-bottom:07pre-confirm-weak | 23362 |
| tweezer-bottom:07pre-htf-0.40-range | 28041 |
| tweezer-bottom:07pre-htf-0.75-choch | 23 |
| tweezer-bottom:07pre-htf-1.00-bos | 13 |
| tweezer-bottom:07pre-htf-other | 56490 |
| tweezer-bottom:07pre-joint-htf0.40-range+rsi-30-35 | 1942 |
| tweezer-bottom:07pre-joint-htf0.40-range+rsi-35-50 | 25268 |
| tweezer-bottom:07pre-joint-htf0.40-range+rsi-lt30 | 831 |
| tweezer-bottom:07pre-joint-htf0.75-choch+rsi-35-50 | 23 |
| tweezer-bottom:07pre-joint-htf1.00-bos+rsi-35-50 | 13 |
| tweezer-bottom:07pre-joint-htfother+rsi-30-35 | 3811 |
| tweezer-bottom:07pre-joint-htfother+rsi-35-50 | 51096 |
| tweezer-bottom:07pre-joint-htfother+rsi-lt30 | 1583 |
| tweezer-bottom:07pre-passes-actual-false | 84564 |
| tweezer-bottom:07pre-passes-actual-true | 3 |
| tweezer-bottom:07pre-passes-volneutral-false | 84567 |
| tweezer-bottom:07pre-rsi-30-35 | 5753 |
| tweezer-bottom:07pre-rsi-35-50 | 76400 |
| tweezer-bottom:07pre-rsi-lt30 | 2414 |
| tweezer-bottom:07pre-volume-real | 84567 |
| tweezer-top:07pre-confidence-0.0 | 3890 |
| tweezer-top:07pre-confidence-0.1 | 55600 |
| tweezer-top:07pre-confidence-0.2 | 24800 |
| tweezer-top:07pre-confidence-0.3 | 800 |
| tweezer-top:07pre-confidence-0.4 | 3 |
| tweezer-top:07pre-confidence-0.5 | 2 |
| tweezer-top:07pre-confidence-volneutral-0.1 | 63626 |
| tweezer-top:07pre-confidence-volneutral-0.2 | 21262 |
| tweezer-top:07pre-confidence-volneutral-0.3 | 203 |
| tweezer-top:07pre-confidence-volneutral-0.4 | 4 |
| tweezer-top:07pre-confirm-strong | 60893 |
| tweezer-top:07pre-confirm-weak | 24202 |
| tweezer-top:07pre-htf-0.40-range | 28453 |
| tweezer-top:07pre-htf-0.75-choch | 15 |
| tweezer-top:07pre-htf-1.00-bos | 15 |
| tweezer-top:07pre-htf-other | 56612 |
| tweezer-top:07pre-joint-htf0.40-range+rsi-50-65 | 25729 |
| tweezer-top:07pre-joint-htf0.40-range+rsi-65-70 | 1905 |
| tweezer-top:07pre-joint-htf0.40-range+rsi-gt70 | 819 |
| tweezer-top:07pre-joint-htf0.75-choch+rsi-50-65 | 15 |
| tweezer-top:07pre-joint-htf1.00-bos+rsi-50-65 | 15 |
| tweezer-top:07pre-joint-htfother+rsi-50-65 | 51326 |
| tweezer-top:07pre-joint-htfother+rsi-65-70 | 3762 |
| tweezer-top:07pre-joint-htfother+rsi-gt70 | 1524 |
| tweezer-top:07pre-passes-actual-false | 85093 |
| tweezer-top:07pre-passes-actual-true | 2 |
| tweezer-top:07pre-passes-volneutral-false | 85095 |
| tweezer-top:07pre-rsi-50-65 | 77085 |
| tweezer-top:07pre-rsi-65-70 | 5667 |
| tweezer-top:07pre-rsi-gt70 | 2343 |
| tweezer-top:07pre-volume-real | 85095 |

## Разбивка по инструментам

### bearish-engulfing

| Инструмент | Всего | Test | Test decided | Test accuracy |
|---|---|---|---|---|
| BTCUSDT | 16 | 14 | 14 | 35.7% |
| BNBUSDT | 16 | 14 | 14 | 71.4% |
| SOLUSDT | 10 | 7 | 6 | 50.0% |
| ETHUSDT | 9 | 9 | 9 | 55.6% |

### liquidity-sweep (reversal-at-key-level)

| Инструмент | Всего | Test | Test decided | Test accuracy |
|---|---|---|---|---|
| ETHUSDT | 78 | 52 | 52 | 53.8% |
| BTCUSDT | 69 | 51 | 51 | 68.6% |
| BNBUSDT | 60 | 49 | 48 | 54.2% |
| SOLUSDT | 59 | 45 | 44 | 45.5% |

### harmonic-pattern

| Инструмент | Всего | Test | Test decided | Test accuracy |
|---|---|---|---|---|
| BTCUSDT | 3449 | 2774 | 2774 | 56.9% |
| BNBUSDT | 3177 | 2536 | 2524 | 52.7% |
| SOLUSDT | 2892 | 2284 | 2247 | 56.9% |
| ETHUSDT | 2848 | 2308 | 2305 | 54.4% |

### fvg-htf-mss

| Инструмент | Всего | Test | Test decided | Test accuracy |
|---|---|---|---|---|
| BTCUSDT | 457 | 374 | 368 | 50.3% |
| BNBUSDT | 433 | 338 | 326 | 48.5% |
| ETHUSDT | 349 | 297 | 293 | 49.5% |
| SOLUSDT | 332 | 254 | 231 | 48.1% |

### inside-bar

| Инструмент | Всего | Test | Test decided | Test accuracy |
|---|---|---|---|---|
| BTCUSDT | 30063 | 25068 | 23863 | 51.2% |
| BNBUSDT | 28686 | 23169 | 21994 | 50.6% |
| SOLUSDT | 26600 | 21761 | 19089 | 49.5% |
| ETHUSDT | 25209 | 20780 | 20193 | 49.3% |

### strong-order-block-reaction

| Инструмент | Всего | Test | Test decided | Test accuracy |
|---|---|---|---|---|
| SOLUSDT | 10528 | 8430 | 7427 | 50.5% |
| ETHUSDT | 9818 | 7773 | 7636 | 49.7% |
| BNBUSDT | 9238 | 7435 | 7126 | 49.6% |
| BTCUSDT | 9096 | 7247 | 7038 | 49.3% |

### bearish-harami

| Инструмент | Всего | Test | Test decided | Test accuracy |
|---|---|---|---|---|
| ETHUSDT | 15 | 13 | 13 | 53.8% |
| BTCUSDT | 10 | 8 | 8 | 37.5% |
| BNBUSDT | 9 | 7 | 7 | 28.6% |
| SOLUSDT | 7 | 5 | 5 | 80.0% |

### order-block-nested

| Инструмент | Всего | Test | Test decided | Test accuracy |
|---|---|---|---|---|
| SOLUSDT | 810 | 677 | 648 | 45.7% |
| BNBUSDT | 773 | 647 | 644 | 52.5% |
| ETHUSDT | 715 | 613 | 611 | 52.9% |
| BTCUSDT | 616 | 531 | 529 | 48.8% |

### fvg-rejection

| Инструмент | Всего | Test | Test decided | Test accuracy |
|---|---|---|---|---|
| BNBUSDT | 763 | 595 | 582 | 50.3% |
| BTCUSDT | 744 | 593 | 577 | 48.5% |
| ETHUSDT | 667 | 544 | 534 | 50.2% |
| SOLUSDT | 664 | 523 | 474 | 50.6% |

### fvg-sweep-return

| Инструмент | Всего | Test | Test decided | Test accuracy |
|---|---|---|---|---|
| BTCUSDT | 1197 | 993 | 984 | 49.7% |
| BNBUSDT | 1030 | 809 | 801 | 45.8% |
| ETHUSDT | 909 | 739 | 733 | 43.9% |
| SOLUSDT | 702 | 540 | 512 | 50.8% |

### marubozu-bullish

| Инструмент | Всего | Test | Test decided | Test accuracy |
|---|---|---|---|---|
| BTCUSDT | 2028 | 1808 | 1777 | 48.6% |
| BNBUSDT | 1571 | 1291 | 1263 | 49.3% |
| ETHUSDT | 1310 | 1133 | 1120 | 48.4% |
| SOLUSDT | 780 | 655 | 602 | 50.2% |

### marubozu-bearish

| Инструмент | Всего | Test | Test decided | Test accuracy |
|---|---|---|---|---|
| BTCUSDT | 2144 | 1898 | 1862 | 48.9% |
| BNBUSDT | 1530 | 1238 | 1189 | 47.8% |
| ETHUSDT | 1266 | 1098 | 1083 | 50.4% |
| SOLUSDT | 697 | 591 | 537 | 49.7% |

### fvg-inversion-retest

| Инструмент | Всего | Test | Test decided | Test accuracy |
|---|---|---|---|---|
| BTCUSDT | 7272 | 6023 | 5949 | 48.3% |
| BNBUSDT | 6882 | 5516 | 5408 | 48.4% |
| ETHUSDT | 6397 | 5251 | 5207 | 48.3% |
| SOLUSDT | 5350 | 4312 | 3976 | 48.9% |

### fvg-return

| Инструмент | Всего | Test | Test decided | Test accuracy |
|---|---|---|---|---|
| BTCUSDT | 13258 | 10937 | 10612 | 47.7% |
| BNBUSDT | 12311 | 9891 | 9548 | 48.8% |
| ETHUSDT | 11738 | 9587 | 9412 | 47.1% |
| SOLUSDT | 8652 | 6947 | 6267 | 47.9% |

### order-block-continuation

| Инструмент | Всего | Test | Test decided | Test accuracy |
|---|---|---|---|---|
| BTCUSDT | 3592 | 2945 | 2944 | 48.7% |
| BNBUSDT | 3478 | 2835 | 2820 | 48.4% |
| ETHUSDT | 3229 | 2636 | 2632 | 49.1% |
| SOLUSDT | 2620 | 2100 | 2064 | 48.7% |

### fvg-breaker-block

| Инструмент | Всего | Test | Test decided | Test accuracy |
|---|---|---|---|---|
| BNBUSDT | 1543 | 1226 | 1218 | 48.2% |
| BTCUSDT | 1492 | 1193 | 1193 | 43.0% |
| ETHUSDT | 1373 | 1095 | 1093 | 44.5% |
| SOLUSDT | 1203 | 962 | 948 | 45.0% |

### consolidation-breakout

| Инструмент | Всего | Test | Test decided | Test accuracy |
|---|---|---|---|---|
| BTCUSDT | 981 | 848 | 834 | 46.0% |
| ETHUSDT | 742 | 601 | 594 | 45.6% |
| BNBUSDT | 689 | 537 | 524 | 48.5% |
| SOLUSDT | 387 | 296 | 275 | 44.0% |

### order-block-breaker

| Инструмент | Всего | Test | Test decided | Test accuracy |
|---|---|---|---|---|
| SOLUSDT | 1308 | 1035 | 1017 | 45.4% |
| ETHUSDT | 1165 | 924 | 924 | 47.8% |
| BNBUSDT | 1140 | 931 | 926 | 46.7% |
| BTCUSDT | 1063 | 813 | 813 | 45.6% |

### pin-bar

| Инструмент | Всего | Test | Test decided | Test accuracy |
|---|---|---|---|---|
| BNBUSDT | 81 | 71 | 70 | 48.6% |
| BTCUSDT | 66 | 50 | 50 | 48.0% |
| ETHUSDT | 62 | 56 | 56 | 46.4% |
| SOLUSDT | 55 | 45 | 43 | 58.1% |

### fvg-nested

| Инструмент | Всего | Test | Test decided | Test accuracy |
|---|---|---|---|---|
| BTCUSDT | 2435 | 2034 | 2021 | 47.9% |
| ETHUSDT | 2015 | 1576 | 1566 | 48.5% |
| BNBUSDT | 1968 | 1585 | 1569 | 45.6% |
| SOLUSDT | 1351 | 1052 | 1010 | 48.1% |

### mean-reversion

| Инструмент | Всего | Test | Test decided | Test accuracy |
|---|---|---|---|---|
| BTCUSDT | 181 | 150 | 149 | 60.4% |
| BNBUSDT | 158 | 126 | 125 | 42.4% |
| ETHUSDT | 157 | 142 | 141 | 43.3% |
| SOLUSDT | 104 | 87 | 83 | 50.6% |

### impulse-breakout

| Инструмент | Всего | Test | Test decided | Test accuracy |
|---|---|---|---|---|
| BTCUSDT | 6997 | 5769 | 5656 | 45.1% |
| ETHUSDT | 6696 | 5264 | 5216 | 44.3% |
| BNBUSDT | 5684 | 4374 | 4286 | 47.0% |
| SOLUSDT | 4950 | 3859 | 3596 | 44.0% |

### bullish-engulfing

| Инструмент | Всего | Test | Test decided | Test accuracy |
|---|---|---|---|---|
| BTCUSDT | 16 | 15 | 15 | 53.3% |
| BNBUSDT | 13 | 13 | 12 | 66.7% |
| ETHUSDT | 9 | 8 | 8 | 37.5% |
| SOLUSDT | 7 | 6 | 6 | 66.7% |

### bullish-harami

| Инструмент | Всего | Test | Test decided | Test accuracy |
|---|---|---|---|---|
| BNBUSDT | 14 | 11 | 11 | 54.5% |
| BTCUSDT | 11 | 10 | 10 | 40.0% |
| ETHUSDT | 8 | 6 | 6 | 66.7% |
| SOLUSDT | 5 | 4 | 4 | 50.0% |

### liquidity-sweep-reaction (reversal-at-key-level)

| Инструмент | Всего | Test | Test decided | Test accuracy |
|---|---|---|---|---|
| BTCUSDT | 8 | 5 | 0 | — |
| SOLUSDT | 4 | 2 | 0 | — |
| ETHUSDT | 3 | 2 | 0 | — |
| BNBUSDT | 2 | 1 | 0 | — |

### macd-deceleration-continuation

| Инструмент | Всего | Test | Test decided | Test accuracy |
|---|---|---|---|---|
| ETHUSDT | 4 | 2 | 0 | — |
| BNBUSDT | 4 | 3 | 0 | — |
| BTCUSDT | 2 | 0 | 0 | — |
| SOLUSDT | 2 | 1 | 0 | — |

### morning-star

| Инструмент | Всего | Test | Test decided | Test accuracy |
|---|---|---|---|---|
| BTCUSDT | 1 | 0 | 0 | — |
| ETHUSDT | 1 | 1 | 0 | — |
| SOLUSDT | 1 | 1 | 0 | — |

### three-black-crows

| Инструмент | Всего | Test | Test decided | Test accuracy |
|---|---|---|---|---|
| BTCUSDT | 1 | 1 | 0 | — |

### liquidity-sweep (continuation)

| Инструмент | Всего | Test | Test decided | Test accuracy |
|---|---|---|---|---|
| BTCUSDT | 1 | 1 | 0 | — |

### three-white-soldiers

| Инструмент | Всего | Test | Test decided | Test accuracy |
|---|---|---|---|---|
| BTCUSDT | 1 | 1 | 0 | — |
| ETHUSDT | 1 | 1 | 0 | — |

### liquidity-sweep-reaction (continuation)

| Инструмент | Всего | Test | Test decided | Test accuracy |
|---|---|---|---|---|
| ETHUSDT | 2 | 1 | 0 | — |

### tweezer-top

| Инструмент | Всего | Test | Test decided | Test accuracy |
|---|---|---|---|---|
| ETHUSDT | 1 | 1 | 0 | — |
| BNBUSDT | 1 | 1 | 0 | — |

### tweezer-bottom

| Инструмент | Всего | Test | Test decided | Test accuracy |
|---|---|---|---|---|
| BNBUSDT | 2 | 0 | 0 | — |
| SOLUSDT | 1 | 0 | 0 | — |

### evening-star

| Инструмент | Всего | Test | Test decided | Test accuracy |
|---|---|---|---|---|
| SOLUSDT | 1 | 0 | 0 | — |

### piercing-line

| Инструмент | Всего | Test | Test decided | Test accuracy |
|---|---|---|---|---|
| SOLUSDT | 1 | 1 | 0 | — |
| BNBUSDT | 1 | 1 | 0 | — |

## Детализация по горизонтам

### bearish-engulfing

| Expiry bars | Train+Val accuracy | Test accuracy | Test decided |
|---|---|---|---|
| 1 | 57.1% | 47.7% | 44 |
| 2 | 71.4% | 50.0% | 44 |
| 3 | 71.4% | 53.5% | 43 |
| 5 | 57.1% | 53.5% | 43 |

### liquidity-sweep (reversal-at-key-level)

| Expiry bars | Train+Val accuracy | Test accuracy | Test decided |
|---|---|---|---|
| 1 | 51.5% | 55.9% | 195 |
| 2 | 45.6% | 55.7% | 194 |
| 3 | 40.6% | 52.8% | 195 |

### harmonic-pattern

| Expiry bars | Train+Val accuracy | Test accuracy | Test decided |
|---|---|---|---|
| 10 | 51.7% | 52.0% | 9810 |
| 20 | 55.0% | 54.8% | 9825 |
| 30 | 55.3% | 55.3% | 9850 |

### fvg-htf-mss

| Expiry bars | Train+Val accuracy | Test accuracy | Test decided |
|---|---|---|---|
| 1 | 51.3% | 49.2% | 1218 |
| 2 | 46.8% | 46.8% | 1240 |
| 3 | 44.9% | 47.6% | 1246 |
| 5 | 45.9% | 47.0% | 1250 |
| 10 | 46.1% | 46.2% | 1254 |
| 20 | 48.7% | 45.8% | 1258 |

### inside-bar

| Expiry bars | Train+Val accuracy | Test accuracy | Test decided |
|---|---|---|---|
| 1 | 48.7% | 50.2% | 85139 |
| 2 | 47.4% | 49.2% | 87683 |
| 3 | 47.4% | 49.2% | 88495 |
| 5 | 47.9% | 49.1% | 89279 |

### strong-order-block-reaction

| Expiry bars | Train+Val accuracy | Test accuracy | Test decided |
|---|---|---|---|
| 1 | 50.8% | 49.8% | 29227 |
| 2 | 49.8% | 49.4% | 29932 |
| 3 | 49.3% | 49.6% | 30153 |
| 5 | 49.5% | 48.7% | 30357 |
| 10 | 49.7% | 47.7% | 30519 |
| 20 | 50.1% | 47.5% | 30633 |
| 30 | 49.8% | 47.8% | 30667 |

### bearish-harami

| Expiry bars | Train+Val accuracy | Test accuracy | Test decided |
|---|---|---|---|
| 2 | 62.5% | 48.5% | 33 |
| 3 | 62.5% | 45.5% | 33 |
| 5 | 50.0% | 46.9% | 32 |
| 10 | 62.5% | 42.4% | 33 |

### order-block-nested

| Expiry bars | Train+Val accuracy | Test accuracy | Test decided |
|---|---|---|---|
| 5 | 50.8% | 50.0% | 2432 |
| 10 | 48.3% | 47.2% | 2444 |
| 20 | 47.9% | 50.8% | 2457 |
| 30 | 44.9% | 49.2% | 2457 |

### fvg-rejection

| Expiry bars | Train+Val accuracy | Test accuracy | Test decided |
|---|---|---|---|
| 1 | 49.7% | 49.9% | 2167 |
| 2 | 47.3% | 48.2% | 2210 |
| 3 | 46.9% | 47.1% | 2212 |
| 5 | 49.1% | 47.6% | 2222 |

### fvg-sweep-return

| Expiry bars | Train+Val accuracy | Test accuracy | Test decided |
|---|---|---|---|
| 1 | 45.2% | 49.4% | 2950 |
| 2 | 42.1% | 47.1% | 3001 |
| 3 | 48.0% | 47.5% | 3030 |
| 5 | 46.1% | 46.2% | 3043 |
| 10 | 42.6% | 46.5% | 3054 |
| 20 | 42.6% | 47.8% | 3056 |

### marubozu-bullish

| Expiry bars | Train+Val accuracy | Test accuracy | Test decided |
|---|---|---|---|
| 1 | 45.7% | 48.9% | 4762 |
| 2 | 44.3% | 48.2% | 4798 |
| 3 | 44.5% | 47.1% | 4830 |

### marubozu-bearish

| Expiry bars | Train+Val accuracy | Test accuracy | Test decided |
|---|---|---|---|
| 1 | 48.8% | 49.0% | 4671 |
| 2 | 47.8% | 48.7% | 4747 |
| 3 | 48.3% | 48.6% | 4758 |

### fvg-inversion-retest

| Expiry bars | Train+Val accuracy | Test accuracy | Test decided |
|---|---|---|---|
| 1 | 48.1% | 49.0% | 20022 |
| 2 | 48.8% | 48.4% | 20540 |
| 3 | 48.7% | 48.0% | 20670 |
| 5 | 48.5% | 47.7% | 20797 |
| 10 | 47.4% | 47.8% | 20899 |
| 20 | 46.9% | 47.5% | 20961 |

### fvg-return

| Expiry bars | Train+Val accuracy | Test accuracy | Test decided |
|---|---|---|---|
| 1 | 47.9% | 47.9% | 35839 |
| 2 | 47.3% | 47.4% | 36531 |
| 3 | 47.0% | 47.1% | 36728 |
| 5 | 46.2% | 46.5% | 36924 |
| 10 | 45.6% | 45.7% | 37076 |
| 20 | 45.3% | 45.3% | 37144 |
| 30 | 46.1% | 46.0% | 37191 |

### order-block-continuation

| Expiry bars | Train+Val accuracy | Test accuracy | Test decided |
|---|---|---|---|
| 5 | 48.7% | 47.4% | 10381 |
| 10 | 48.3% | 47.7% | 10425 |
| 20 | 47.6% | 48.4% | 10446 |
| 30 | 49.1% | 48.7% | 10460 |

### fvg-breaker-block

| Expiry bars | Train+Val accuracy | Test accuracy | Test decided |
|---|---|---|---|
| 5 | 44.7% | 47.2% | 4421 |
| 10 | 45.0% | 47.1% | 4442 |
| 20 | 43.9% | 45.5% | 4454 |
| 30 | 46.0% | 45.2% | 4452 |

### consolidation-breakout

| Expiry bars | Train+Val accuracy | Test accuracy | Test decided |
|---|---|---|---|
| 1 | 51.4% | 46.3% | 2227 |
| 2 | 47.0% | 44.8% | 2245 |
| 3 | 49.3% | 45.3% | 2259 |
| 5 | 46.0% | 46.6% | 2262 |

### order-block-breaker

| Expiry bars | Train+Val accuracy | Test accuracy | Test decided |
|---|---|---|---|
| 5 | 42.4% | 47.0% | 3647 |
| 10 | 43.1% | 46.8% | 3677 |
| 20 | 42.3% | 47.6% | 3672 |
| 30 | 44.3% | 46.4% | 3680 |

### pin-bar

| Expiry bars | Train+Val accuracy | Test accuracy | Test decided |
|---|---|---|---|
| 1 | 42.9% | 47.2% | 216 |
| 2 | 45.2% | 48.2% | 220 |
| 3 | 47.6% | 45.2% | 219 |
| 5 | 48.8% | 49.8% | 219 |

### fvg-nested

| Expiry bars | Train+Val accuracy | Test accuracy | Test decided |
|---|---|---|---|
| 5 | 48.1% | 47.5% | 6166 |
| 10 | 46.3% | 46.8% | 6192 |
| 20 | 47.3% | 46.4% | 6216 |
| 30 | 46.2% | 46.7% | 6215 |

### mean-reversion

| Expiry bars | Train+Val accuracy | Test accuracy | Test decided |
|---|---|---|---|
| 5 | 50.5% | 49.4% | 498 |
| 10 | 47.3% | 48.6% | 500 |
| 15 | 45.3% | 44.8% | 502 |
| 20 | 52.6% | 43.9% | 501 |

### impulse-breakout

| Expiry bars | Train+Val accuracy | Test accuracy | Test decided |
|---|---|---|---|
| 1 | 46.2% | 45.1% | 18754 |
| 2 | 45.0% | 44.6% | 18913 |
| 3 | 44.4% | 44.4% | 19019 |

### bullish-engulfing

| Expiry bars | Train+Val accuracy | Test accuracy | Test decided |
|---|---|---|---|
| 1 | 66.7% | 47.5% | 40 |
| 2 | 100.0% | 56.1% | 41 |
| 3 | 100.0% | 56.1% | 41 |
| 5 | 100.0% | 50.0% | 42 |

### bullish-harami

| Expiry bars | Train+Val accuracy | Test accuracy | Test decided |
|---|---|---|---|
| 2 | 57.1% | 53.3% | 30 |
| 3 | 57.1% | 51.6% | 31 |
| 5 | 71.4% | 51.6% | 31 |
| 10 | 28.6% | 35.5% | 31 |

### liquidity-sweep-reaction (reversal-at-key-level)

| Expiry bars | Train+Val accuracy | Test accuracy | Test decided |
|---|---|---|---|
| 1 | 71.4% | 55.6% | 9 |
| 2 | 42.9% | 50.0% | 10 |
| 3 | 42.9% | 40.0% | 10 |

### macd-deceleration-continuation

| Expiry bars | Train+Val accuracy | Test accuracy | Test decided |
|---|---|---|---|
| 5 | 100.0% | 83.3% | 6 |
| 10 | 66.7% | 50.0% | 6 |
| 20 | 50.0% | 50.0% | 6 |
| 30 | 66.7% | 33.3% | 6 |

### morning-star

| Expiry bars | Train+Val accuracy | Test accuracy | Test decided |
|---|---|---|---|
| 3 | 0.0% | 50.0% | 2 |
| 5 | 0.0% | 50.0% | 2 |
| 10 | 0.0% | 50.0% | 2 |

### three-black-crows

| Expiry bars | Train+Val accuracy | Test accuracy | Test decided |
|---|---|---|---|
| 3 | 0.0% | 0.0% | 1 |
| 5 | 0.0% | 0.0% | 1 |
| 10 | 0.0% | 100.0% | 1 |

### liquidity-sweep (continuation)

| Expiry bars | Train+Val accuracy | Test accuracy | Test decided |
|---|---|---|---|
| 1 | 0.0% | 0.0% | 1 |
| 2 | 0.0% | 0.0% | 1 |
| 3 | 0.0% | 0.0% | 1 |

### three-white-soldiers

| Expiry bars | Train+Val accuracy | Test accuracy | Test decided |
|---|---|---|---|
| 3 | 0.0% | 50.0% | 2 |
| 5 | 0.0% | 50.0% | 2 |
| 10 | 0.0% | 100.0% | 2 |

### liquidity-sweep-reaction (continuation)

| Expiry bars | Train+Val accuracy | Test accuracy | Test decided |
|---|---|---|---|
| 1 | 100.0% | 100.0% | 1 |
| 2 | 100.0% | 100.0% | 1 |
| 3 | 0.0% | 100.0% | 1 |

### tweezer-top

| Expiry bars | Train+Val accuracy | Test accuracy | Test decided |
|---|---|---|---|
| 1 | 0.0% | 0.0% | 2 |
| 2 | 0.0% | 100.0% | 2 |
| 3 | 0.0% | 50.0% | 2 |
| 5 | 0.0% | 50.0% | 2 |

### tweezer-bottom

| Expiry bars | Train+Val accuracy | Test accuracy | Test decided |
|---|---|---|---|
| 1 | 33.3% | 0.0% | 0 |
| 2 | 33.3% | 0.0% | 0 |
| 3 | 0.0% | 0.0% | 0 |
| 5 | 33.3% | 0.0% | 0 |

### evening-star

| Expiry bars | Train+Val accuracy | Test accuracy | Test decided |
|---|---|---|---|
| 3 | 0.0% | 0.0% | 0 |
| 5 | 0.0% | 0.0% | 0 |
| 10 | 0.0% | 0.0% | 0 |

### piercing-line

| Expiry bars | Train+Val accuracy | Test accuracy | Test decided |
|---|---|---|---|
| 1 | 0.0% | 100.0% | 2 |
| 2 | 0.0% | 100.0% | 2 |
| 3 | 0.0% | 50.0% | 2 |
| 5 | 0.0% | 50.0% | 2 |

## Разбивка по folds (walk-forward)

> Если `bestExpiryBars` заметно меняется между folds — это признак нестабильности выбора горизонта для этого паттерна, а не единственное "истинное" число. Итоговый `bestExpiryBars` в сводной таблице выше — мода (самый частый выбор) по всем оценённым folds.

### bearish-engulfing

| Fold | Train count | Best expiry | Test decided | Test wins | Fold accuracy |
|---|---|---|---|---|---|
| 1 | 7 | пропущен (мало train) | 0 | 0 | — |
| 2 | 19 | пропущен (мало train) | 0 | 0 | — |
| 3 | 27 | пропущен (мало train) | 0 | 0 | — |
| 4 | 43 | 3 | 8 | 5 | 62.5% |

### liquidity-sweep (reversal-at-key-level)

| Fold | Train count | Best expiry | Test decided | Test wins | Fold accuracy |
|---|---|---|---|---|---|
| 1 | 69 | 1 | 48 | 27 | 56.3% |
| 2 | 118 | 1 | 43 | 22 | 51.2% |
| 3 | 161 | 1 | 46 | 31 | 67.4% |
| 4 | 208 | 1 | 58 | 29 | 50.0% |

### harmonic-pattern

| Fold | Train count | Best expiry | Test decided | Test wins | Fold accuracy |
|---|---|---|---|---|---|
| 1 | 2464 | 30 | 2600 | 1451 | 55.8% |
| 2 | 5085 | 30 | 2484 | 1502 | 60.5% |
| 3 | 7578 | 30 | 2612 | 1263 | 48.4% |
| 4 | 10207 | 30 | 2154 | 1228 | 57.0% |

### fvg-htf-mss

| Fold | Train count | Best expiry | Test decided | Test wins | Fold accuracy |
|---|---|---|---|---|---|
| 1 | 308 | 1 | 280 | 135 | 48.2% |
| 2 | 595 | 1 | 273 | 133 | 48.7% |
| 3 | 874 | 1 | 318 | 158 | 49.7% |
| 4 | 1207 | 1 | 347 | 173 | 49.9% |

### inside-bar

| Fold | Train count | Best expiry | Test decided | Test wins | Fold accuracy |
|---|---|---|---|---|---|
| 1 | 19769 | 1 | 21497 | 10621 | 49.4% |
| 2 | 42582 | 1 | 19514 | 9619 | 49.3% |
| 3 | 62929 | 1 | 22192 | 11145 | 50.2% |
| 4 | 86692 | 1 | 21936 | 11378 | 51.9% |

### strong-order-block-reaction

| Fold | Train count | Best expiry | Test decided | Test wins | Fold accuracy |
|---|---|---|---|---|---|
| 1 | 7787 | 1 | 6789 | 3380 | 49.8% |
| 2 | 14976 | 1 | 7448 | 3755 | 50.4% |
| 3 | 22713 | 1 | 7453 | 3723 | 50.0% |
| 4 | 30656 | 1 | 7537 | 3696 | 49.0% |

### bearish-harami

| Fold | Train count | Best expiry | Test decided | Test wins | Fold accuracy |
|---|---|---|---|---|---|
| 1 | 8 | пропущен (мало train) | 0 | 0 | — |
| 2 | 17 | пропущен (мало train) | 0 | 0 | — |
| 3 | 25 | пропущен (мало train) | 0 | 0 | — |
| 4 | 33 | 2 | 8 | 4 | 50.0% |

### order-block-nested

| Fold | Train count | Best expiry | Test decided | Test wins | Fold accuracy |
|---|---|---|---|---|---|
| 1 | 446 | 5 | 670 | 325 | 48.5% |
| 2 | 1129 | 5 | 559 | 288 | 51.5% |
| 3 | 1692 | 5 | 640 | 322 | 50.3% |
| 4 | 2340 | 5 | 563 | 280 | 49.7% |

### fvg-rejection

| Fold | Train count | Best expiry | Test decided | Test wins | Fold accuracy |
|---|---|---|---|---|---|
| 1 | 583 | 1 | 554 | 270 | 48.7% |
| 2 | 1150 | 1 | 552 | 266 | 48.2% |
| 3 | 1723 | 1 | 513 | 261 | 50.9% |
| 4 | 2267 | 1 | 548 | 284 | 51.8% |

### fvg-sweep-return

| Fold | Train count | Best expiry | Test decided | Test wins | Fold accuracy |
|---|---|---|---|---|---|
| 1 | 757 | 3 | 818 | 400 | 48.9% |
| 2 | 1590 | 3 | 687 | 321 | 46.7% |
| 3 | 2284 | 3 | 774 | 361 | 46.6% |
| 4 | 3074 | 1 | 717 | 349 | 48.7% |

### marubozu-bullish

| Fold | Train count | Best expiry | Test decided | Test wins | Fold accuracy |
|---|---|---|---|---|---|
| 1 | 802 | 1 | 1165 | 562 | 48.2% |
| 2 | 1991 | 1 | 966 | 424 | 43.9% |
| 3 | 2973 | 1 | 1272 | 619 | 48.7% |
| 4 | 4285 | 1 | 1359 | 725 | 53.3% |

### marubozu-bearish

| Fold | Train count | Best expiry | Test decided | Test wins | Fold accuracy |
|---|---|---|---|---|---|
| 1 | 812 | 1 | 1149 | 563 | 49.0% |
| 2 | 1986 | 1 | 1088 | 517 | 47.5% |
| 3 | 3090 | 1 | 1210 | 575 | 47.5% |
| 4 | 4356 | 1 | 1224 | 636 | 52.0% |

### fvg-inversion-retest

| Fold | Train count | Best expiry | Test decided | Test wins | Fold accuracy |
|---|---|---|---|---|---|
| 1 | 4796 | 2 | 5132 | 2537 | 49.4% |
| 2 | 10075 | 2 | 5052 | 2394 | 47.4% |
| 3 | 15222 | 1 | 5046 | 2470 | 48.9% |
| 4 | 20573 | 1 | 5000 | 2476 | 49.5% |

### fvg-return

| Fold | Train count | Best expiry | Test decided | Test wins | Fold accuracy |
|---|---|---|---|---|---|
| 1 | 8595 | 1 | 9168 | 4334 | 47.3% |
| 2 | 18138 | 1 | 8924 | 4178 | 46.8% |
| 3 | 27330 | 1 | 9170 | 4376 | 47.7% |
| 4 | 36930 | 1 | 8577 | 4265 | 49.7% |

### order-block-continuation

| Fold | Train count | Best expiry | Test decided | Test wins | Fold accuracy |
|---|---|---|---|---|---|
| 1 | 2403 | 30 | 2504 | 1178 | 47.0% |
| 2 | 4926 | 30 | 2728 | 1325 | 48.6% |
| 3 | 7662 | 30 | 2648 | 1293 | 48.8% |
| 4 | 10316 | 30 | 2580 | 1299 | 50.3% |

### fvg-breaker-block

| Fold | Train count | Best expiry | Test decided | Test wins | Fold accuracy |
|---|---|---|---|---|---|
| 1 | 1135 | 30 | 1125 | 529 | 47.0% |
| 2 | 2268 | 30 | 1134 | 502 | 44.3% |
| 3 | 3405 | 10 | 1093 | 516 | 47.2% |
| 4 | 4519 | 10 | 1086 | 525 | 48.3% |

### consolidation-breakout

| Fold | Train count | Best expiry | Test decided | Test wins | Fold accuracy |
|---|---|---|---|---|---|
| 1 | 517 | 1 | 508 | 245 | 48.2% |
| 2 | 1038 | 1 | 512 | 229 | 44.7% |
| 3 | 1557 | 1 | 601 | 257 | 42.8% |
| 4 | 2171 | 1 | 606 | 299 | 49.3% |

### order-block-breaker

| Fold | Train count | Best expiry | Test decided | Test wins | Fold accuracy |
|---|---|---|---|---|---|
| 1 | 973 | 30 | 822 | 384 | 46.7% |
| 2 | 1799 | 30 | 1045 | 491 | 47.0% |
| 3 | 2854 | 30 | 925 | 397 | 42.9% |
| 4 | 3785 | 20 | 889 | 453 | 51.0% |

### pin-bar

| Fold | Train count | Best expiry | Test decided | Test wins | Fold accuracy |
|---|---|---|---|---|---|
| 1 | 42 | 5 | 57 | 28 | 49.1% |
| 2 | 100 | 1 | 47 | 20 | 42.6% |
| 3 | 148 | 1 | 54 | 22 | 40.7% |
| 4 | 202 | 5 | 62 | 33 | 53.2% |

### fvg-nested

| Fold | Train count | Best expiry | Test decided | Test wins | Fold accuracy |
|---|---|---|---|---|---|
| 1 | 1520 | 5 | 1702 | 818 | 48.1% |
| 2 | 3245 | 5 | 1333 | 642 | 48.2% |
| 3 | 4589 | 5 | 1602 | 740 | 46.2% |
| 4 | 6210 | 5 | 1529 | 729 | 47.7% |

### mean-reversion

| Fold | Train count | Best expiry | Test decided | Test wins | Fold accuracy |
|---|---|---|---|---|---|
| 1 | 95 | 20 | 148 | 56 | 37.8% |
| 2 | 245 | 10 | 124 | 48 | 38.7% |
| 3 | 369 | 5 | 129 | 71 | 55.0% |
| 4 | 498 | 5 | 99 | 50 | 50.5% |

### impulse-breakout

| Fold | Train count | Best expiry | Test decided | Test wins | Fold accuracy |
|---|---|---|---|---|---|
| 1 | 5058 | 1 | 4870 | 2233 | 45.9% |
| 2 | 10044 | 1 | 4644 | 2031 | 43.7% |
| 3 | 14793 | 1 | 4632 | 2004 | 43.3% |
| 4 | 19555 | 1 | 4608 | 2189 | 47.5% |

### bullish-engulfing

| Fold | Train count | Best expiry | Test decided | Test wins | Fold accuracy |
|---|---|---|---|---|---|
| 1 | 3 | пропущен (мало train) | 0 | 0 | — |
| 2 | 17 | пропущен (мало train) | 0 | 0 | — |
| 3 | 21 | пропущен (мало train) | 0 | 0 | — |
| 4 | 32 | 3 | 13 | 6 | 46.2% |

### bullish-harami

| Fold | Train count | Best expiry | Test decided | Test wins | Fold accuracy |
|---|---|---|---|---|---|
| 1 | 7 | пропущен (мало train) | 0 | 0 | — |
| 2 | 12 | пропущен (мало train) | 0 | 0 | — |
| 3 | 20 | пропущен (мало train) | 0 | 0 | — |
| 4 | 32 | 5 | 6 | 2 | 33.3% |
