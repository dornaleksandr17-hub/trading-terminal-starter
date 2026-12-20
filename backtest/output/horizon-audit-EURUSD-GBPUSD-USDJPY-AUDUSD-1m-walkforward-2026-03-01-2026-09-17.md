# Horizon Audit — EURUSD, GBPUSD, USDJPY, AUDUSD 1m

> Сгенерировано: 2026-12-20T07:24:05.234Z
> Период: 2026-03-01 → 2026-09-17
> Инструменты (пул): EURUSD, GBPUSD, USDJPY, AUDUSD
> Источник: Deriv WebSocket (1m candles → resampled to 1m)
> Разбиение: walk-forward, 5 folds, purge 30 bars
> Минимальный порог (train+validation): 30 срабатываний
> Минимальный порог для теста значимости (test-выборка): 200 решённых исходов
> Значимость: точный двусторонний биномиальный тест против baseline=0.5, с поправкой Holm-Bonferroni, α = 0.05
> Wilson-критерий: нижняя граница 95% интервала Уилсона ≥ 0.500 (margin=0)
> **Вердикт** (схема 2): по ДЕДУПЛИЦИРОВАННЫМ независимым наблюдениям (--dedupe-scope=pool); Holm по дедуплицированному семейству; допуск ('valid') требует нижней границы Уилсона выше max(безубыточность, дрейф-baseline).
> Выплата (payout): 80% → безубыточная доля выигрышей 55.56%
> Индикаторы: --indicators=live (18 шт.); версия алгоритма occurrences: 19

**Загружено**: 783364 1m свечей (суммарно по пулу), 783364 1m свечей после ресэмплинга.

## Метаданные пула

| Инструмент | 1m свечей | 1m свечей | История обрезана? |
|---|---|---|---|
| EURUSD | 195841 | 195841 | нет |
| GBPUSD | 195841 | 195841 | нет |
| USDJPY | 195841 | 195841 | нет |
| AUDUSD | 195841 | 195841 | нет |

> **Предупреждение о корреляции**: Пул содержит 4 инструментов. Корреляция между инструментами (особенно forex-парами с общей валютой и крипто-парами к USDT) может завышать эффективный размер выборки. Сырой p-value НЕ корректируется на межинструментную корреляцию — он оставлен только для сравнения с прошлыми отчётами. Вердикт строится по дедуплицированным наблюдениям с независимостью ПО ВСЕМУ ПУЛУ (--dedupe-scope=pool): сигналы разных инструментов в пределах горизонта считаются одним событием — это консервативная поправка на межинструментную корреляцию.

## Сводка

- Паттернов в сетке: 44
- **Вердикт valid** (дедуп. + Holm + Wilson + безубыточность 55.56%): **0**
- Вердикт rejected (значимо ХУЖЕ 50% на независимых наблюдениях): 7
- Значимых вверх по дедуп. (Holm), но не выше безубыточности: 0
- Значимых вверх по дедуп. (Holm), всего: 0
- Для сравнения — значимых по СЫРЫМ наблюдениям (Holm, без дедупа): 0; прошли сырой Wilson-гейт: 0
- Недостаточно данных: 20
- Нет срабатываний: 5

## Результаты по паттернам

| Паттерн | Setup | Всего | Σ train по фолдам | Test | Независ. (все) | Независ. test | Лучший expiry | Test acc | p-value | Acc дедуп. | p (дедуп.) | Значим (сырой) | Значим (дедуп.) | Wilson LB | Wilson LB дедуп. | Нужно > | Вердикт | Статус |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| bullish-harami | — | 37 | 31 | 6 | — | — | 2 | 83.3% | — | — | — | — | — | 43.6% | — | — | — | недостаточно данных |
| liquidity-sweep | reversal-at-key-level | 155 | 262 | 97 | — | — | 1 | 51.5% | — | — | — | — | — | 41.7% | — | — | — | недостаточно данных |
| strong-order-block-reaction | — | 28395 | 56309 | 22333 | 5373 | 4170 | 10 | 50.0% | 0.9573 | 50.5% | 0.5055 | нет | нет | 49.4% | 49.0% | 55.6% | no-evidence (not distinguishable from baseline (deduplicated)) | OK |
| fvg-sweep-return | — | 1973 | 3993 | 1455 | 1565 | 1170 | 3 | 48.9% | 0.4316 | 49.3% | 0.6610 | нет | нет | 46.4% | 46.5% | 55.6% | no-evidence (not distinguishable from baseline (deduplicated)) | OK |
| order-block-continuation | — | 7761 | 15759 | 6107 | 3164 | 2518 | 30 | 48.6% | 0.0260 | 48.8% | 0.2397 | нет | нет | 47.3% | 46.9% | 55.6% | no-evidence (not distinguishable from baseline (deduplicated)) | OK (значимо ХУЖЕ 50%) |
| inside-bar | — | 63998 | 124452 | 49534 | 32654 | 25159 | 5 | 48.3% | 0.0000 | 48.6% | 0.0000 | нет | нет | 47.9% | 48.0% | 55.6% | rejected (significant below baseline (deduplicated)) | OK (значимо ХУЖЕ 50%) |
| order-block-nested | — | 2261 | 4643 | 1707 | 885 | 681 | 30 | 49.5% | 0.6986 | 48.6% | 0.4904 | нет | нет | 47.1% | 44.9% | 55.6% | no-evidence (not distinguishable from baseline (deduplicated)) | OK |
| fvg-inversion-retest | — | 14673 | 29069 | 10862 | 7289 | 5303 | 1 | 49.1% | 0.0562 | 48.5% | 0.0344 | нет | нет | 48.1% | 47.2% | 55.6% | rejected (significant below baseline (deduplicated)) | OK |
| fvg-nested | — | 3416 | 6778 | 2736 | 1779 | 1399 | 20 | 48.9% | 0.2593 | 48.5% | 0.2849 | нет | нет | 47.0% | 45.9% | 55.6% | no-evidence (not distinguishable from baseline (deduplicated)) | OK |
| fvg-rejection | — | 6118 | 12156 | 4515 | 5192 | 3827 | 1 | 48.4% | 0.0346 | 48.4% | 0.0486 | нет | нет | 47.0% | 46.8% | 55.6% | rejected (significant below baseline (deduplicated)) | OK (значимо ХУЖЕ 50%) |
| bearish-engulfing | — | 63 | 86 | 29 | — | — | 5 | 48.3% | — | — | — | — | — | 31.4% | — | — | — | недостаточно данных |
| marubozu-bullish | — | 470 | 938 | 352 | 415 | 313 | 2 | 49.1% | 0.7899 | 47.9% | 0.4977 | нет | нет | 44.0% | 42.4% | 55.6% | no-evidence (not distinguishable from baseline (deduplicated)) | OK |
| fvg-htf-mss | — | 457 | 954 | 356 | 425 | 331 | 20 | 47.5% | 0.3676 | 47.7% | 0.4416 | нет | нет | 42.3% | 42.4% | 55.6% | no-evidence (not distinguishable from baseline (deduplicated)) | OK |
| pin-bar | — | 418 | 802 | 332 | 373 | 296 | 3 | 49.7% | 0.9562 | 47.6% | 0.4499 | нет | нет | 44.4% | 42.0% | 55.6% | no-evidence (not distinguishable from baseline (deduplicated)) | OK |
| order-block-breaker | — | 3137 | 6377 | 2421 | 2009 | 1553 | 20 | 48.0% | 0.0464 | 47.5% | 0.0538 | нет | нет | 46.0% | 45.0% | 55.6% | no-evidence (not distinguishable from baseline (deduplicated)) | OK (значимо ХУЖЕ 50%) |
| fvg-return | — | 22937 | 45767 | 16939 | 5726 | 4309 | 1 | 48.3% | 0.0000 | 47.5% | 0.0011 | нет | нет | 47.6% | 46.0% | 55.6% | rejected (significant below baseline (deduplicated)) | OK (значимо ХУЖЕ 50%) |
| marubozu-bearish | — | 440 | 821 | 334 | 381 | 286 | 1 | 46.7% | 0.2505 | 47.2% | 0.3751 | нет | нет | 41.4% | 41.5% | 55.6% | no-evidence (not distinguishable from baseline (deduplicated)) | OK |
| harmonic-pattern | — | 7602 | 15872 | 5879 | 692 | 541 | 30 | 51.1% | 0.0851 | 47.1% | 0.1971 | нет | нет | 49.9% | 43.0% | 55.6% | no-evidence (not distinguishable from baseline (deduplicated)) | OK |
| fvg-breaker-block | — | 3123 | 6242 | 2407 | 2266 | 1743 | 5 | 47.1% | 0.0043 | 46.5% | 0.0035 | нет | нет | 45.1% | 44.1% | 55.6% | rejected (significant below baseline (deduplicated)) | OK (значимо ХУЖЕ 50%) |
| impulse-breakout | — | 17112 | 33949 | 13213 | 11053 | 8496 | 2 | 45.5% | 0.0000 | 46.1% | 0.0000 | нет | нет | 44.7% | 45.1% | 55.6% | rejected (significant below baseline (deduplicated)) | OK (значимо ХУЖЕ 50%) |
| mean-reversion | — | 331 | 683 | 262 | 291 | 237 | 15 | 45.0% | 0.1223 | 45.6% | 0.1938 | нет | нет | 39.1% | 39.3% | 55.6% | no-evidence (not distinguishable from baseline (deduplicated)) | OK |
| consolidation-breakout | — | 2336 | 4471 | 1853 | 1817 | 1444 | 2 | 44.7% | 0.0000 | 44.3% | 0.0000 | нет | нет | 42.4% | 41.8% | 55.6% | rejected (significant below baseline (deduplicated)) | OK (значимо ХУЖЕ 50%) |
| bullish-engulfing | — | 52 | 40 | 12 | — | — | 1 | 41.7% | — | — | — | — | — | 19.3% | — | — | — | недостаточно данных |
| macd-deceleration-continuation | — | 13 | 3 | 10 | — | — | — | — | — | — | — | — | — | — | — | — | — | недостаточно данных |
| piercing-line | — | 3 | 1 | 2 | — | — | — | — | — | — | — | — | — | — | — | — | — | недостаточно данных |
| bearish-harami | — | 22 | 4 | 18 | — | — | — | — | — | — | — | — | — | — | — | — | — | недостаточно данных |
| three-black-crows | — | 2 | 2 | 0 | — | — | — | — | — | — | — | — | — | — | — | — | — | недостаточно данных |
| three-white-soldiers | — | 5 | 0 | 5 | — | — | — | — | — | — | — | — | — | — | — | — | — | недостаточно данных |
| liquidity-sweep-reaction | reversal-at-key-level | 25 | 1 | 24 | — | — | — | — | — | — | — | — | — | — | — | — | — | недостаточно данных |
| inverted-hammer | — | 8 | 0 | 8 | — | — | — | — | — | — | — | — | — | — | — | — | — | недостаточно данных |
| hammer | — | 8 | 0 | 8 | — | — | — | — | — | — | — | — | — | — | — | — | — | недостаточно данных |
| dark-cloud-cover | — | 6 | 1 | 5 | — | — | — | — | — | — | — | — | — | — | — | — | — | недостаточно данных |
| liquidity-sweep-reaction | continuation | 4 | 0 | 4 | — | — | — | — | — | — | — | — | — | — | — | — | — | недостаточно данных |
| evening-star | — | 2 | 0 | 2 | — | — | — | — | — | — | — | — | — | — | — | — | — | недостаточно данных |
| shooting-star | — | 6 | 0 | 6 | — | — | — | — | — | — | — | — | — | — | — | — | — | недостаточно данных |
| hanging-man | — | 6 | 0 | 6 | — | — | — | — | — | — | — | — | — | — | — | — | — | недостаточно данных |
| morning-star | — | 1 | 0 | 1 | — | — | — | — | — | — | — | — | — | — | — | — | — | недостаточно данных |
| rising-three-methods | — | 1 | 0 | 1 | — | — | — | — | — | — | — | — | — | — | — | — | — | недостаточно данных |
| liquidity-sweep | continuation | 1 | 0 | 1 | — | — | — | — | — | — | — | — | — | — | — | — | — | недостаточно данных |
| tweezer-bottom | — | 0 | 0 | 0 | — | — | — | — | — | — | — | — | — | — | — | — | — | нет срабатываний |
| tweezer-top | — | 0 | 0 | 0 | — | — | — | — | — | — | — | — | — | — | — | — | — | нет срабатываний |
| abandoned-baby-bottom | — | 0 | 0 | 0 | — | — | — | — | — | — | — | — | — | — | — | — | — | нет срабатываний |
| abandoned-baby-top | — | 0 | 0 | 0 | — | — | — | — | — | — | — | — | — | — | — | — | — | нет срабатываний |
| falling-three-methods | — | 0 | 0 | 0 | — | — | — | — | — | — | — | — | — | — | — | — | — | нет срабатываний |

## Воронка гейтов (инструментированные детекторы)

> Сколько баров дошло до каждого этапа детектора; разница соседних строк — отсев на этом гейте. Покрыты только детекторы с вызовами `gate()` (hammer, inverted-hammer, hanging-man, shooting-star, mean-reversion); остальные в воронке не участвуют. Счётчики — суммарно по пулу, за весь период (не только test).

### abandoned-baby-bottom

| Этап (кандидат дошёл до) | Дошло | % от вызовов | Отсеяно на этом гейте |
|---|---|---|---|
| 00-evaluated | 781244 | 100.000% | — |
| 01-trend | 126549 | 16.198% | 654695 |
| 02-candle-a | 24492 | 3.135% | 102057 |
| 03-doji | 1619 | 0.207% | 22873 |
| 04-gaps-and-candle-c | 9 | 0.001% | 1610 |
| 05-session | 5 | 0.001% | 4 |
| 06-volume | 5 | 0.001% | 0 |
| 07-fourth-candle | 3 | 0.000% | 2 |

### abandoned-baby-top

| Этап (кандидат дошёл до) | Дошло | % от вызовов | Отсеяно на этом гейте |
|---|---|---|---|
| 00-evaluated | 781244 | 100.000% | — |
| 01-trend | 129907 | 16.628% | 651337 |
| 02-candle-a | 25014 | 3.202% | 104893 |
| 03-doji | 1681 | 0.215% | 23333 |
| 04-gaps-and-candle-c | 5 | 0.001% | 1676 |
| 05-session | 2 | 0.000% | 3 |
| 06-volume | 2 | 0.000% | 0 |
| 07-fourth-candle | 1 | 0.000% | 1 |

### falling-three-methods

| Этап (кандидат дошёл до) | Дошло | % от вызовов | Отсеяно на этом гейте |
|---|---|---|---|
| 00-evaluated | 781244 | 100.000% | — |
| 01-trend | 126549 | 16.198% | 654695 |
| 02-session | 77728 | 9.949% | 48821 |
| 03-candle1 | 5160 | 0.660% | 72568 |
| 04-consolidation | 11 | 0.001% | 5149 |

### hammer

| Этап (кандидат дошёл до) | Дошло | % от вызовов | Отсеяно на этом гейте |
|---|---|---|---|
| 00-evaluated | 781244 | 100.000% | — |
| 01-context | 452433 | 57.912% | 328811 |
| 02-session | 271027 | 34.692% | 181406 |
| 03-rsi | 78260 | 10.017% | 192767 |
| 04-geometry | 2941 | 0.376% | 75319 |
| 05-confirmation | 747 | 0.096% | 2194 |
| 06-confidence | 8 | 0.001% | 739 |

### hanging-man

| Этап (кандидат дошёл до) | Дошло | % от вызовов | Отсеяно на этом гейте |
|---|---|---|---|
| 00-evaluated | 781244 | 100.000% | — |
| 01-context | 456414 | 58.421% | 324830 |
| 02-session | 275461 | 35.259% | 180953 |
| 03-rsi | 82691 | 10.585% | 192770 |
| 04-geometry | 3105 | 0.397% | 79586 |
| 05-confirmation | 729 | 0.093% | 2376 |
| 06-confidence | 6 | 0.001% | 723 |

### inverted-hammer

| Этап (кандидат дошёл до) | Дошло | % от вызовов | Отсеяно на этом гейте |
|---|---|---|---|
| 00-evaluated | 781244 | 100.000% | — |
| 01-context | 452433 | 57.912% | 328811 |
| 02-session | 271027 | 34.692% | 181406 |
| 03-rsi | 78260 | 10.017% | 192767 |
| 04-geometry | 3050 | 0.390% | 75210 |
| 05-confirmation | 736 | 0.094% | 2314 |
| 06-confidence | 8 | 0.001% | 728 |

### liquidity-sweep

| Этап (кандидат дошёл до) | Дошло | % от вызовов | Отсеяно на этом гейте |
|---|---|---|---|
| 00-evaluated | 781244 | 100.000% | — |
| 01-indicators | 781244 | 100.000% | 0 |
| 02-sweep-geometry | 55572 | 7.113% | 725672 |
| 02b-rejection | 42950 | 5.498% | 12622 |
| 03-context | 27470 | 3.516% | 15480 |
| 04-depth | 27418 | 3.510% | 52 |
| 05-volume | 27418 | 3.510% | 0 |
| 06-confidence | 156 | 0.020% | 27262 |

### liquidity-sweep-inner

| Этап (кандидат дошёл до) | Дошло | % от вызовов | Отсеяно на этом гейте |
|---|---|---|---|
| 00-evaluated | 1562329 | 100.000% | — |
| 01-indicators | 1562329 | 100.000% | 0 |
| 02-sweep-geometry | 111137 | 7.114% | 1451192 |
| 02b-rejection | 85900 | 5.498% | 25237 |
| 03-context | 65169 | 4.171% | 20731 |
| 04-depth | 64972 | 4.159% | 197 |
| 05-volume | 64972 | 4.159% | 0 |
| 06-confidence | 815 | 0.052% | 64157 |

### liquidity-sweep-reaction

| Этап (кандидат дошёл до) | Дошло | % от вызовов | Отсеяно на этом гейте |
|---|---|---|---|
| 00-evaluated | 781244 | 100.000% | — |
| 01-sweep-found | 680 | 0.087% | 780564 |
| 02-broke-extreme | 319 | 0.041% | 361 |
| 03-displacement-direction | 250 | 0.032% | 69 |
| 04-no-retake | 250 | 0.032% | 0 |
| 05-body | 157 | 0.020% | 93 |
| 06-volume | 157 | 0.020% | 0 |
| 07-confidence | 29 | 0.004% | 128 |

### macd-deceleration-continuation

| Этап (кандидат дошёл до) | Дошло | % от вызовов | Отсеяно на этом гейте |
|---|---|---|---|
| 00-evaluated | 781244 | 100.000% | — |
| 01-trend | 523540 | 67.014% | 257704 |
| 02-histogram-flip | 36221 | 4.636% | 487319 |
| 03-flip-direction | 13952 | 1.786% | 22269 |
| 04-old-series | 5446 | 0.697% | 8506 |
| 05-decay | 156 | 0.020% | 5290 |
| 06-pause-candle | 112 | 0.014% | 44 |
| 07-rsi-adx | 58 | 0.007% | 54 |
| 08-confidence | 13 | 0.002% | 45 |

### mean-reversion

| Этап (кандидат дошёл до) | Дошло | % от вызовов | Отсеяно на этом гейте |
|---|---|---|---|
| 00-evaluated | 781244 | 100.000% | — |
| 01-indicators | 781244 | 100.000% | 0 |
| 02-no-bos-block | 778931 | 99.704% | 2313 |
| 03-adx | 458582 | 58.699% | 320349 |
| 04-bar-geometry | 54561 | 6.984% | 404021 |
| 05-band-exit-rsi | 1453 | 0.186% | 53108 |
| 06-confidence | 331 | 0.042% | 1122 |

### rising-three-methods

| Этап (кандидат дошёл до) | Дошло | % от вызовов | Отсеяно на этом гейте |
|---|---|---|---|
| 00-evaluated | 781244 | 100.000% | — |
| 01-trend | 129909 | 16.628% | 651335 |
| 02-session | 81038 | 10.373% | 48871 |
| 03-candle1 | 5352 | 0.685% | 75686 |
| 04-consolidation | 13 | 0.002% | 5339 |
| 05-candle5 | 1 | 0.000% | 12 |
| 06-volume | 1 | 0.000% | 0 |
| 07-rsi | 1 | 0.000% | 0 |
| 08-macd | 1 | 0.000% | 0 |
| 09-soft-filters | 1 | 0.000% | 0 |
| 10-confidence | 1 | 0.000% | 0 |

### shooting-star

| Этап (кандидат дошёл до) | Дошло | % от вызовов | Отсеяно на этом гейте |
|---|---|---|---|
| 00-evaluated | 781244 | 100.000% | — |
| 01-context | 456414 | 58.421% | 324830 |
| 02-session | 257010 | 32.898% | 199404 |
| 03-rsi | 82121 | 10.512% | 174889 |
| 04-geometry | 3148 | 0.403% | 78973 |
| 05-confirmation | 782 | 0.100% | 2366 |
| 06-confidence | 6 | 0.001% | 776 |

### tweezer-bottom

| Этап (кандидат дошёл до) | Дошло | % от вызовов | Отсеяно на этом гейте |
|---|---|---|---|
| 00-evaluated | 781244 | 100.000% | — |
| 01-twin-extreme | 780613 | 99.919% | 631 |
| 02-body-direction | 360508 | 46.145% | 420105 |
| 03-trend-context | 207918 | 26.614% | 152590 |
| 04-session | 126392 | 16.178% | 81526 |
| 05-rsi | 67605 | 8.654% | 58787 |
| 06-confirmation | 32154 | 4.116% | 35451 |

### tweezer-top

| Этап (кандидат дошёл до) | Дошло | % от вызовов | Отсеяно на этом гейте |
|---|---|---|---|
| 00-evaluated | 781244 | 100.000% | — |
| 01-twin-extreme | 780662 | 99.926% | 582 |
| 02-body-direction | 357951 | 45.818% | 422711 |
| 03-trend-context | 208403 | 26.676% | 149548 |
| 04-session | 127311 | 16.296% | 81092 |
| 05-rsi | 69731 | 8.926% | 57580 |
| 06-confirmation | 32763 | 4.194% | 36968 |


> D3 (промт "Исправление по воронке гейтов", п.6-7): `htf-seen-*`/`htf-pass-*` — сколько кандидатов hammer-семейства дошло до финальной проверки confidence и сколько из них её прошло, в разбивке по классу множителя `htfAlignment()` (1.00-bos / 0.75-choch / 0.40-range / other=0.5). `05a-band-exit-only-*`/`05b-band-exit-and-rsi-*` — та же геометрия mean-reversion (вышел за полосу BB и вернулся), раздельно БЕЗ требования по RSI(7) и С ним — раньше это была одна склеенная стадия `05-band-exit-rsi`. Чисто измерительные счётчики, ни на что не влияют.

## D3 — диагностические срезы (не влияют на вердикты, только измерение)

| Счётчик | Значение |
|---|---|
| falling-three-methods:04-fail-at-candle-2 | 4824 |
| falling-three-methods:04-fail-at-candle-3 | 279 |
| falling-three-methods:04-fail-at-candle-4 | 46 |
| falling-three-methods:04-fail-body-vs-avg | 4102 |
| falling-three-methods:04-fail-range-breach | 1047 |
| hammer:htf-pass-0.40-range | 3 |
| hammer:htf-pass-other | 5 |
| hammer:htf-seen-0.40-range | 240 |
| hammer:htf-seen-other | 507 |
| hanging-man:htf-pass-0.40-range | 2 |
| hanging-man:htf-pass-other | 4 |
| hanging-man:htf-seen-0.40-range | 228 |
| hanging-man:htf-seen-other | 501 |
| htf-baseline:bars | 781244 |
| htf-baseline:buy-0.40-range | 263642 |
| htf-baseline:buy-0.75-choch | 9005 |
| htf-baseline:buy-1.00-bos | 9938 |
| htf-baseline:buy-other | 498659 |
| htf-baseline:flag-bos | 37796 |
| htf-baseline:flag-choch | 17236 |
| htf-baseline:sell-0.40-range | 263642 |
| htf-baseline:sell-0.75-choch | 8231 |
| htf-baseline:sell-1.00-bos | 9960 |
| htf-baseline:sell-other | 499411 |
| htf-baseline:trend-down | 258131 |
| htf-baseline:trend-range | 263642 |
| htf-baseline:trend-up | 259471 |
| inverted-hammer:htf-pass-0.40-range | 3 |
| inverted-hammer:htf-pass-other | 5 |
| inverted-hammer:htf-seen-0.40-range | 230 |
| inverted-hammer:htf-seen-other | 506 |
| macd-deceleration-continuation:04-series-len-4 | 891 |
| macd-deceleration-continuation:04-series-len-5 | 638 |
| macd-deceleration-continuation:04-series-len-6 | 499 |
| macd-deceleration-continuation:04-series-len-7 | 513 |
| macd-deceleration-continuation:04-series-len-8+ | 2905 |
| macd-deceleration-continuation:05-fail-chain-step-1 | 2769 |
| macd-deceleration-continuation:05-fail-chain-step-2 | 757 |
| macd-deceleration-continuation:05-fail-chain-step-3 | 530 |
| macd-deceleration-continuation:05-fail-chain-step-4 | 330 |
| macd-deceleration-continuation:05-fail-chain-step-5 | 232 |
| macd-deceleration-continuation:05-fail-chain-step-6 | 241 |
| macd-deceleration-continuation:05-fail-flip-not-below-old-last | 76 |
| macd-deceleration-continuation:05-fail-last-not-below-flip | 355 |
| macd-deceleration-continuation:08pre-confidence-0.40 | 3 |
| macd-deceleration-continuation:08pre-confidence-0.45 | 4 |
| macd-deceleration-continuation:08pre-confidence-0.50 | 7 |
| macd-deceleration-continuation:08pre-confidence-0.55 | 10 |
| macd-deceleration-continuation:08pre-confidence-0.60 | 1 |
| macd-deceleration-continuation:08pre-confidence-0.65 | 1 |
| macd-deceleration-continuation:08pre-confidence-0.70 | 1 |
| macd-deceleration-continuation:08pre-fail-confidence | 14 |
| macd-deceleration-continuation:08pre-fail-fib-786 | 29 |
| macd-deceleration-continuation:08pre-fail-news-atr | 2 |
| mean-reversion:05a-band-exit-only-buy | 3324 |
| mean-reversion:05a-band-exit-only-sell | 3173 |
| mean-reversion:05b-band-exit-and-rsi-buy | 741 |
| mean-reversion:05b-band-exit-and-rsi-sell | 712 |
| mean-reversion:05c-band-walk-blocked-buy | 746 |
| mean-reversion:05c-band-walk-blocked-sell | 720 |
| mean-reversion:05d-htf-against-buy | 1027 |
| mean-reversion:05d-htf-against-sell | 1033 |
| mean-reversion:06pre-base-0.1 | 16 |
| mean-reversion:06pre-base-0.2 | 137 |
| mean-reversion:06pre-base-0.3 | 303 |
| mean-reversion:06pre-base-0.4 | 325 |
| mean-reversion:06pre-base-0.5 | 288 |
| mean-reversion:06pre-base-0.6 | 221 |
| mean-reversion:06pre-base-0.7 | 96 |
| mean-reversion:06pre-base-0.8 | 45 |
| mean-reversion:06pre-base-0.9 | 7 |
| mean-reversion:06pre-base-1.0 | 15 |
| mean-reversion:06pre-confidence-0.1 | 99 |
| mean-reversion:06pre-confidence-0.2 | 248 |
| mean-reversion:06pre-confidence-0.3 | 260 |
| mean-reversion:06pre-confidence-0.4 | 252 |
| mean-reversion:06pre-confidence-0.5 | 166 |
| mean-reversion:06pre-confidence-0.6 | 175 |
| mean-reversion:06pre-confidence-0.7 | 112 |
| mean-reversion:06pre-confidence-0.8 | 70 |
| mean-reversion:06pre-confidence-0.9 | 34 |
| mean-reversion:06pre-confidence-1.0 | 37 |
| mean-reversion:06pre-idealFlat-false | 1311 |
| mean-reversion:06pre-idealFlat-true | 142 |
| rising-three-methods:04-fail-at-candle-2 | 4999 |
| rising-three-methods:04-fail-at-candle-3 | 301 |
| rising-three-methods:04-fail-at-candle-4 | 39 |
| rising-three-methods:04-fail-body-vs-avg | 4202 |
| rising-three-methods:04-fail-range-breach | 1137 |
| shooting-star:htf-pass-0.40-range | 2 |
| shooting-star:htf-pass-other | 4 |
| shooting-star:htf-seen-0.40-range | 247 |
| shooting-star:htf-seen-other | 535 |
| tweezer-bottom:07pre-confidence-0.1 | 15474 |
| tweezer-bottom:07pre-confidence-0.2 | 16658 |
| tweezer-bottom:07pre-confidence-0.3 | 15 |
| tweezer-bottom:07pre-confidence-0.4 | 7 |
| tweezer-bottom:07pre-confidence-volneutral-0.1 | 12743 |
| tweezer-bottom:07pre-confidence-volneutral-0.2 | 19196 |
| tweezer-bottom:07pre-confidence-volneutral-0.3 | 206 |
| tweezer-bottom:07pre-confidence-volneutral-0.4 | 9 |
| tweezer-bottom:07pre-confirm-strong | 23200 |
| tweezer-bottom:07pre-confirm-weak | 8954 |
| tweezer-bottom:07pre-htf-0.40-range | 10418 |
| tweezer-bottom:07pre-htf-0.75-choch | 14 |
| tweezer-bottom:07pre-htf-1.00-bos | 12 |
| tweezer-bottom:07pre-htf-other | 21710 |
| tweezer-bottom:07pre-joint-htf0.40-range+rsi-30-35 | 636 |
| tweezer-bottom:07pre-joint-htf0.40-range+rsi-35-50 | 9530 |
| tweezer-bottom:07pre-joint-htf0.40-range+rsi-lt30 | 252 |
| tweezer-bottom:07pre-joint-htf0.75-choch+rsi-35-50 | 14 |
| tweezer-bottom:07pre-joint-htf1.00-bos+rsi-35-50 | 12 |
| tweezer-bottom:07pre-joint-htfother+rsi-30-35 | 1391 |
| tweezer-bottom:07pre-joint-htfother+rsi-35-50 | 19713 |
| tweezer-bottom:07pre-joint-htfother+rsi-lt30 | 606 |
| tweezer-bottom:07pre-passes-actual-false | 32154 |
| tweezer-bottom:07pre-passes-volneutral-false | 32154 |
| tweezer-bottom:07pre-rsi-30-35 | 2027 |
| tweezer-bottom:07pre-rsi-35-50 | 29269 |
| tweezer-bottom:07pre-rsi-lt30 | 858 |
| tweezer-bottom:07pre-volume-none | 32154 |
| tweezer-top:07pre-confidence-0.1 | 15791 |
| tweezer-top:07pre-confidence-0.2 | 16957 |
| tweezer-top:07pre-confidence-0.3 | 10 |
| tweezer-top:07pre-confidence-0.4 | 5 |
| tweezer-top:07pre-confidence-volneutral-0.1 | 12947 |
| tweezer-top:07pre-confidence-volneutral-0.2 | 19599 |
| tweezer-top:07pre-confidence-volneutral-0.3 | 212 |
| tweezer-top:07pre-confidence-volneutral-0.4 | 5 |
| tweezer-top:07pre-confirm-strong | 23522 |
| tweezer-top:07pre-confirm-weak | 9241 |
| tweezer-top:07pre-htf-0.40-range | 10638 |
| tweezer-top:07pre-htf-0.75-choch | 14 |
| tweezer-top:07pre-htf-1.00-bos | 5 |
| tweezer-top:07pre-htf-other | 22106 |
| tweezer-top:07pre-joint-htf0.40-range+rsi-50-65 | 9687 |
| tweezer-top:07pre-joint-htf0.40-range+rsi-65-70 | 690 |
| tweezer-top:07pre-joint-htf0.40-range+rsi-gt70 | 261 |
| tweezer-top:07pre-joint-htf0.75-choch+rsi-50-65 | 14 |
| tweezer-top:07pre-joint-htf1.00-bos+rsi-50-65 | 5 |
| tweezer-top:07pre-joint-htfother+rsi-50-65 | 19905 |
| tweezer-top:07pre-joint-htfother+rsi-65-70 | 1577 |
| tweezer-top:07pre-joint-htfother+rsi-gt70 | 624 |
| tweezer-top:07pre-passes-actual-false | 32763 |
| tweezer-top:07pre-passes-volneutral-false | 32763 |
| tweezer-top:07pre-rsi-50-65 | 29611 |
| tweezer-top:07pre-rsi-65-70 | 2267 |
| tweezer-top:07pre-rsi-gt70 | 885 |
| tweezer-top:07pre-volume-none | 32763 |

## Разбивка по инструментам

### bullish-harami

| Инструмент | Всего | Test | Test decided | Test accuracy |
|---|---|---|---|---|
| USDJPY | 12 | 11 | 11 | 63.6% |
| GBPUSD | 9 | 9 | 9 | 88.9% |
| EURUSD | 8 | 4 | 4 | 75.0% |
| AUDUSD | 8 | 7 | 5 | 80.0% |

### liquidity-sweep (reversal-at-key-level)

| Инструмент | Всего | Test | Test decided | Test accuracy |
|---|---|---|---|---|
| USDJPY | 59 | 51 | 48 | 50.0% |
| EURUSD | 35 | 26 | 25 | 40.0% |
| GBPUSD | 33 | 25 | 25 | 56.0% |
| AUDUSD | 28 | 27 | 26 | 65.4% |

### strong-order-block-reaction

| Инструмент | Всего | Test | Test decided | Test accuracy |
|---|---|---|---|---|
| AUDUSD | 7248 | 5843 | 5715 | 50.3% |
| GBPUSD | 7079 | 5660 | 5549 | 48.4% |
| EURUSD | 7049 | 5607 | 5495 | 51.2% |
| USDJPY | 7019 | 5689 | 5574 | 50.1% |

### fvg-sweep-return

| Инструмент | Всего | Test | Test decided | Test accuracy |
|---|---|---|---|---|
| EURUSD | 534 | 404 | 377 | 45.6% |
| GBPUSD | 510 | 412 | 397 | 44.8% |
| AUDUSD | 479 | 376 | 359 | 50.1% |
| USDJPY | 450 | 347 | 340 | 51.2% |

### order-block-continuation

| Инструмент | Всего | Test | Test decided | Test accuracy |
|---|---|---|---|---|
| USDJPY | 2005 | 1580 | 1567 | 45.9% |
| GBPUSD | 1972 | 1577 | 1563 | 49.8% |
| EURUSD | 1960 | 1535 | 1519 | 47.7% |
| AUDUSD | 1824 | 1467 | 1458 | 51.0% |

### inside-bar

| Инструмент | Всего | Test | Test decided | Test accuracy |
|---|---|---|---|---|
| USDJPY | 16451 | 13251 | 12826 | 48.3% |
| EURUSD | 16438 | 13349 | 12860 | 48.7% |
| AUDUSD | 16043 | 13225 | 12725 | 48.9% |
| GBPUSD | 15066 | 12227 | 11862 | 48.8% |

### order-block-nested

| Инструмент | Всего | Test | Test decided | Test accuracy |
|---|---|---|---|---|
| EURUSD | 641 | 516 | 508 | 54.9% |
| GBPUSD | 564 | 431 | 428 | 54.4% |
| AUDUSD | 547 | 431 | 426 | 42.0% |
| USDJPY | 509 | 350 | 344 | 50.0% |

### fvg-inversion-retest

| Инструмент | Всего | Test | Test decided | Test accuracy |
|---|---|---|---|---|
| GBPUSD | 3767 | 3010 | 2810 | 49.5% |
| EURUSD | 3756 | 2999 | 2703 | 50.6% |
| USDJPY | 3613 | 2830 | 2626 | 48.7% |
| AUDUSD | 3537 | 2832 | 2598 | 48.6% |

### fvg-nested

| Инструмент | Всего | Test | Test decided | Test accuracy |
|---|---|---|---|---|
| EURUSD | 890 | 698 | 687 | 51.7% |
| GBPUSD | 874 | 700 | 695 | 48.9% |
| USDJPY | 869 | 733 | 721 | 45.9% |
| AUDUSD | 783 | 642 | 633 | 48.8% |

### fvg-rejection

| Инструмент | Всего | Test | Test decided | Test accuracy |
|---|---|---|---|---|
| USDJPY | 1584 | 1251 | 1152 | 46.5% |
| EURUSD | 1542 | 1217 | 1099 | 50.4% |
| GBPUSD | 1508 | 1213 | 1126 | 51.3% |
| AUDUSD | 1484 | 1197 | 1085 | 47.6% |

### bearish-engulfing

| Инструмент | Всего | Test | Test decided | Test accuracy |
|---|---|---|---|---|
| GBPUSD | 19 | 15 | 15 | 33.3% |
| EURUSD | 16 | 13 | 13 | 61.5% |
| AUDUSD | 15 | 12 | 11 | 18.2% |
| USDJPY | 13 | 10 | 10 | 80.0% |

### marubozu-bullish

| Инструмент | Всего | Test | Test decided | Test accuracy |
|---|---|---|---|---|
| USDJPY | 155 | 123 | 119 | 49.6% |
| AUDUSD | 115 | 95 | 85 | 43.5% |
| GBPUSD | 114 | 85 | 83 | 57.8% |
| EURUSD | 86 | 66 | 65 | 44.6% |

### fvg-htf-mss

| Инструмент | Всего | Test | Test decided | Test accuracy |
|---|---|---|---|---|
| EURUSD | 135 | 104 | 103 | 47.6% |
| GBPUSD | 116 | 91 | 91 | 39.6% |
| AUDUSD | 107 | 93 | 92 | 45.7% |
| USDJPY | 99 | 70 | 70 | 60.0% |

### pin-bar

| Инструмент | Всего | Test | Test decided | Test accuracy |
|---|---|---|---|---|
| USDJPY | 122 | 95 | 91 | 52.7% |
| AUDUSD | 110 | 91 | 88 | 43.2% |
| GBPUSD | 97 | 83 | 82 | 51.2% |
| EURUSD | 89 | 74 | 71 | 52.1% |

### order-block-breaker

| Инструмент | Всего | Test | Test decided | Test accuracy |
|---|---|---|---|---|
| GBPUSD | 806 | 640 | 633 | 48.0% |
| AUDUSD | 790 | 630 | 612 | 51.5% |
| EURUSD | 785 | 619 | 615 | 47.5% |
| USDJPY | 756 | 576 | 570 | 49.1% |

### fvg-return

| Инструмент | Всего | Test | Test decided | Test accuracy |
|---|---|---|---|---|
| GBPUSD | 6012 | 4831 | 4552 | 48.7% |
| USDJPY | 5902 | 4629 | 4261 | 48.6% |
| EURUSD | 5736 | 4599 | 4213 | 47.0% |
| AUDUSD | 5287 | 4253 | 3913 | 48.9% |

### marubozu-bearish

| Инструмент | Всего | Test | Test decided | Test accuracy |
|---|---|---|---|---|
| GBPUSD | 122 | 103 | 97 | 45.4% |
| EURUSD | 115 | 99 | 93 | 50.5% |
| AUDUSD | 104 | 84 | 77 | 53.2% |
| USDJPY | 99 | 72 | 66 | 33.3% |

### harmonic-pattern

| Инструмент | Всего | Test | Test decided | Test accuracy |
|---|---|---|---|---|
| USDJPY | 2165 | 1584 | 1565 | 51.3% |
| AUDUSD | 1969 | 1553 | 1531 | 53.7% |
| EURUSD | 1809 | 1434 | 1416 | 51.6% |
| GBPUSD | 1659 | 1382 | 1367 | 47.5% |

### fvg-breaker-block

| Инструмент | Всего | Test | Test decided | Test accuracy |
|---|---|---|---|---|
| USDJPY | 829 | 651 | 630 | 45.7% |
| EURUSD | 800 | 619 | 596 | 47.8% |
| GBPUSD | 761 | 619 | 605 | 47.6% |
| AUDUSD | 733 | 590 | 576 | 47.2% |

### impulse-breakout

| Инструмент | Всего | Test | Test decided | Test accuracy |
|---|---|---|---|---|
| USDJPY | 4571 | 3677 | 3518 | 44.9% |
| GBPUSD | 4356 | 3498 | 3369 | 46.4% |
| EURUSD | 4179 | 3368 | 3242 | 46.7% |
| AUDUSD | 4006 | 3224 | 3089 | 45.5% |

### mean-reversion

| Инструмент | Всего | Test | Test decided | Test accuracy |
|---|---|---|---|---|
| USDJPY | 92 | 78 | 78 | 43.6% |
| GBPUSD | 87 | 71 | 70 | 51.4% |
| EURUSD | 76 | 57 | 55 | 47.3% |
| AUDUSD | 76 | 60 | 60 | 50.0% |

### consolidation-breakout

| Инструмент | Всего | Test | Test decided | Test accuracy |
|---|---|---|---|---|
| USDJPY | 899 | 765 | 713 | 42.2% |
| GBPUSD | 523 | 450 | 434 | 48.6% |
| EURUSD | 479 | 396 | 369 | 46.1% |
| AUDUSD | 435 | 359 | 337 | 43.3% |

### bullish-engulfing

| Инструмент | Всего | Test | Test decided | Test accuracy |
|---|---|---|---|---|
| AUDUSD | 17 | 15 | 13 | 53.8% |
| GBPUSD | 12 | 8 | 8 | 25.0% |
| USDJPY | 12 | 11 | 11 | 81.8% |
| EURUSD | 11 | 9 | 9 | 33.3% |

### macd-deceleration-continuation

| Инструмент | Всего | Test | Test decided | Test accuracy |
|---|---|---|---|---|
| AUDUSD | 5 | 4 | 0 | — |
| USDJPY | 4 | 3 | 0 | — |
| GBPUSD | 3 | 3 | 0 | — |
| EURUSD | 1 | 0 | 0 | — |

### piercing-line

| Инструмент | Всего | Test | Test decided | Test accuracy |
|---|---|---|---|---|
| EURUSD | 1 | 0 | 0 | — |
| USDJPY | 1 | 1 | 0 | — |
| AUDUSD | 1 | 1 | 0 | — |

### bearish-harami

| Инструмент | Всего | Test | Test decided | Test accuracy |
|---|---|---|---|---|
| GBPUSD | 9 | 6 | 0 | — |
| USDJPY | 7 | 7 | 0 | — |
| EURUSD | 5 | 4 | 0 | — |
| AUDUSD | 1 | 1 | 0 | — |

### three-black-crows

| Инструмент | Всего | Test | Test decided | Test accuracy |
|---|---|---|---|---|
| EURUSD | 1 | 0 | 0 | — |
| AUDUSD | 1 | 0 | 0 | — |

### three-white-soldiers

| Инструмент | Всего | Test | Test decided | Test accuracy |
|---|---|---|---|---|
| EURUSD | 3 | 3 | 0 | — |
| GBPUSD | 1 | 1 | 0 | — |
| USDJPY | 1 | 1 | 0 | — |

### liquidity-sweep-reaction (reversal-at-key-level)

| Инструмент | Всего | Test | Test decided | Test accuracy |
|---|---|---|---|---|
| USDJPY | 10 | 10 | 0 | — |
| GBPUSD | 6 | 5 | 0 | — |
| EURUSD | 5 | 5 | 0 | — |
| AUDUSD | 4 | 4 | 0 | — |

### inverted-hammer

| Инструмент | Всего | Test | Test decided | Test accuracy |
|---|---|---|---|---|
| EURUSD | 4 | 4 | 0 | — |
| AUDUSD | 4 | 4 | 0 | — |

### hammer

| Инструмент | Всего | Test | Test decided | Test accuracy |
|---|---|---|---|---|
| EURUSD | 4 | 4 | 0 | — |
| AUDUSD | 4 | 4 | 0 | — |

### dark-cloud-cover

| Инструмент | Всего | Test | Test decided | Test accuracy |
|---|---|---|---|---|
| EURUSD | 2 | 2 | 0 | — |
| GBPUSD | 2 | 1 | 0 | — |
| USDJPY | 1 | 1 | 0 | — |
| AUDUSD | 1 | 1 | 0 | — |

### liquidity-sweep-reaction (continuation)

| Инструмент | Всего | Test | Test decided | Test accuracy |
|---|---|---|---|---|
| EURUSD | 1 | 1 | 0 | — |
| GBPUSD | 1 | 1 | 0 | — |
| USDJPY | 1 | 1 | 0 | — |
| AUDUSD | 1 | 1 | 0 | — |

### evening-star

| Инструмент | Всего | Test | Test decided | Test accuracy |
|---|---|---|---|---|
| GBPUSD | 1 | 1 | 0 | — |
| AUDUSD | 1 | 1 | 0 | — |

### shooting-star

| Инструмент | Всего | Test | Test decided | Test accuracy |
|---|---|---|---|---|
| AUDUSD | 5 | 5 | 0 | — |
| GBPUSD | 1 | 1 | 0 | — |

### hanging-man

| Инструмент | Всего | Test | Test decided | Test accuracy |
|---|---|---|---|---|
| AUDUSD | 5 | 5 | 0 | — |
| GBPUSD | 1 | 1 | 0 | — |

### morning-star

| Инструмент | Всего | Test | Test decided | Test accuracy |
|---|---|---|---|---|
| USDJPY | 1 | 1 | 0 | — |

### rising-three-methods

| Инструмент | Всего | Test | Test decided | Test accuracy |
|---|---|---|---|---|
| USDJPY | 1 | 1 | 0 | — |

### liquidity-sweep (continuation)

| Инструмент | Всего | Test | Test decided | Test accuracy |
|---|---|---|---|---|
| AUDUSD | 1 | 1 | 0 | — |

## Детализация по горизонтам

### bullish-harami

| Expiry bars | Train+Val accuracy | Test accuracy | Test decided |
|---|---|---|---|
| 2 | 66.7% | 75.9% | 29 |
| 3 | 66.7% | 71.4% | 28 |
| 5 | 50.0% | 66.7% | 30 |
| 10 | 83.3% | 62.1% | 29 |

### liquidity-sweep (reversal-at-key-level)

| Expiry bars | Train+Val accuracy | Test accuracy | Test decided |
|---|---|---|---|
| 1 | 44.0% | 52.4% | 124 |
| 2 | 50.0% | 54.7% | 117 |
| 3 | 54.2% | 56.9% | 123 |

### strong-order-block-reaction

| Expiry bars | Train+Val accuracy | Test accuracy | Test decided |
|---|---|---|---|
| 1 | 49.4% | 49.6% | 20916 |
| 2 | 49.8% | 49.4% | 21549 |
| 3 | 49.5% | 50.0% | 21854 |
| 5 | 50.6% | 50.0% | 22068 |
| 10 | 51.5% | 50.0% | 22333 |
| 20 | 50.7% | 49.9% | 22487 |
| 30 | 50.0% | 49.6% | 22517 |

### fvg-sweep-return

| Expiry bars | Train+Val accuracy | Test accuracy | Test decided |
|---|---|---|---|
| 1 | 48.4% | 50.1% | 1427 |
| 2 | 48.9% | 48.0% | 1470 |
| 3 | 51.8% | 47.8% | 1473 |
| 5 | 47.2% | 48.1% | 1502 |
| 10 | 45.1% | 46.7% | 1514 |
| 20 | 45.5% | 46.9% | 1525 |

### order-block-continuation

| Expiry bars | Train+Val accuracy | Test accuracy | Test decided |
|---|---|---|---|
| 5 | 49.1% | 47.6% | 5963 |
| 10 | 50.3% | 47.8% | 6014 |
| 20 | 51.6% | 47.3% | 6065 |
| 30 | 51.8% | 48.6% | 6107 |

### inside-bar

| Expiry bars | Train+Val accuracy | Test accuracy | Test decided |
|---|---|---|---|
| 1 | 48.9% | 48.6% | 47290 |
| 2 | 48.8% | 48.8% | 48981 |
| 3 | 48.8% | 48.7% | 49683 |
| 5 | 49.2% | 48.7% | 50273 |

### order-block-nested

| Expiry bars | Train+Val accuracy | Test accuracy | Test decided |
|---|---|---|---|
| 5 | 51.1% | 50.6% | 1667 |
| 10 | 49.6% | 51.5% | 1689 |
| 20 | 54.5% | 50.1% | 1706 |
| 30 | 54.8% | 50.6% | 1706 |

### fvg-inversion-retest

| Expiry bars | Train+Val accuracy | Test accuracy | Test decided |
|---|---|---|---|
| 1 | 49.5% | 49.4% | 10737 |
| 2 | 48.1% | 49.2% | 11064 |
| 3 | 48.8% | 48.5% | 11172 |
| 5 | 50.0% | 48.1% | 11359 |
| 10 | 48.4% | 48.0% | 11403 |
| 20 | 48.3% | 47.4% | 11504 |

### fvg-nested

| Expiry bars | Train+Val accuracy | Test accuracy | Test decided |
|---|---|---|---|
| 5 | 47.4% | 48.1% | 2688 |
| 10 | 46.2% | 48.6% | 2714 |
| 20 | 49.5% | 48.8% | 2736 |
| 30 | 46.0% | 50.1% | 2744 |

### fvg-rejection

| Expiry bars | Train+Val accuracy | Test accuracy | Test decided |
|---|---|---|---|
| 1 | 50.8% | 48.9% | 4462 |
| 2 | 49.2% | 48.0% | 4607 |
| 3 | 49.7% | 47.5% | 4679 |
| 5 | 50.4% | 47.6% | 4722 |

### bearish-engulfing

| Expiry bars | Train+Val accuracy | Test accuracy | Test decided |
|---|---|---|---|
| 1 | 58.3% | 41.3% | 46 |
| 2 | 66.7% | 38.8% | 49 |
| 3 | 53.8% | 34.0% | 50 |
| 5 | 76.9% | 46.9% | 49 |

### marubozu-bullish

| Expiry bars | Train+Val accuracy | Test accuracy | Test decided |
|---|---|---|---|
| 1 | 53.5% | 46.2% | 346 |
| 2 | 59.6% | 49.1% | 352 |
| 3 | 52.0% | 48.2% | 353 |

### fvg-htf-mss

| Expiry bars | Train+Val accuracy | Test accuracy | Test decided |
|---|---|---|---|
| 1 | 50.0% | 47.9% | 334 |
| 2 | 42.4% | 45.7% | 335 |
| 3 | 38.1% | 45.3% | 342 |
| 5 | 44.3% | 45.8% | 349 |
| 10 | 45.9% | 47.7% | 352 |
| 20 | 51.0% | 47.5% | 356 |

### pin-bar

| Expiry bars | Train+Val accuracy | Test accuracy | Test decided |
|---|---|---|---|
| 1 | 40.3% | 47.7% | 323 |
| 2 | 48.6% | 48.2% | 332 |
| 3 | 50.0% | 49.7% | 332 |
| 5 | 45.2% | 48.5% | 336 |

### order-block-breaker

| Expiry bars | Train+Val accuracy | Test accuracy | Test decided |
|---|---|---|---|
| 5 | 50.2% | 48.2% | 2382 |
| 10 | 50.5% | 46.9% | 2407 |
| 20 | 48.4% | 49.0% | 2430 |
| 30 | 48.4% | 48.4% | 2431 |

### fvg-return

| Expiry bars | Train+Val accuracy | Test accuracy | Test decided |
|---|---|---|---|
| 1 | 51.4% | 48.3% | 16939 |
| 2 | 50.6% | 47.9% | 17444 |
| 3 | 49.8% | 48.3% | 17585 |
| 5 | 48.7% | 48.0% | 17797 |
| 10 | 48.0% | 47.2% | 17964 |
| 20 | 48.8% | 46.7% | 18083 |
| 30 | 49.4% | 46.6% | 18126 |

### marubozu-bearish

| Expiry bars | Train+Val accuracy | Test accuracy | Test decided |
|---|---|---|---|
| 1 | 61.3% | 46.2% | 333 |
| 2 | 57.5% | 48.5% | 344 |
| 3 | 51.9% | 48.0% | 344 |

### harmonic-pattern

| Expiry bars | Train+Val accuracy | Test accuracy | Test decided |
|---|---|---|---|
| 10 | 48.6% | 48.5% | 5819 |
| 20 | 50.6% | 50.1% | 5872 |
| 30 | 52.4% | 51.1% | 5879 |

### fvg-breaker-block

| Expiry bars | Train+Val accuracy | Test accuracy | Test decided |
|---|---|---|---|
| 5 | 52.4% | 47.1% | 2407 |
| 10 | 50.2% | 45.8% | 2434 |
| 20 | 51.0% | 46.3% | 2450 |
| 30 | 51.1% | 45.9% | 2447 |

### impulse-breakout

| Expiry bars | Train+Val accuracy | Test accuracy | Test decided |
|---|---|---|---|
| 1 | 48.1% | 45.5% | 12948 |
| 2 | 48.6% | 45.9% | 13218 |
| 3 | 48.2% | 45.7% | 13314 |

### mean-reversion

| Expiry bars | Train+Val accuracy | Test accuracy | Test decided |
|---|---|---|---|
| 5 | 50.8% | 40.6% | 261 |
| 10 | 42.9% | 44.0% | 259 |
| 15 | 47.7% | 47.9% | 263 |
| 20 | 49.2% | 46.4% | 263 |

### consolidation-breakout

| Expiry bars | Train+Val accuracy | Test accuracy | Test decided |
|---|---|---|---|
| 1 | 46.0% | 42.8% | 1808 |
| 2 | 48.4% | 44.7% | 1853 |
| 3 | 47.0% | 44.1% | 1862 |
| 5 | 48.0% | 44.1% | 1900 |

### bullish-engulfing

| Expiry bars | Train+Val accuracy | Test accuracy | Test decided |
|---|---|---|---|
| 1 | 44.4% | 51.2% | 41 |
| 2 | 22.2% | 41.5% | 41 |
| 3 | 33.3% | 36.6% | 41 |
| 5 | 33.3% | 46.5% | 43 |

### macd-deceleration-continuation

| Expiry bars | Train+Val accuracy | Test accuracy | Test decided |
|---|---|---|---|
| 5 | 33.3% | 50.0% | 10 |
| 10 | 33.3% | 50.0% | 10 |
| 20 | 33.3% | 60.0% | 10 |
| 30 | 0.0% | 40.0% | 10 |

### piercing-line

| Expiry bars | Train+Val accuracy | Test accuracy | Test decided |
|---|---|---|---|
| 1 | 100.0% | 50.0% | 2 |
| 2 | 100.0% | 50.0% | 2 |
| 3 | 100.0% | 50.0% | 2 |
| 5 | 100.0% | 50.0% | 2 |

### bearish-harami

| Expiry bars | Train+Val accuracy | Test accuracy | Test decided |
|---|---|---|---|
| 2 | 75.0% | 80.0% | 15 |
| 3 | 75.0% | 55.6% | 18 |
| 5 | 75.0% | 61.1% | 18 |
| 10 | 75.0% | 38.9% | 18 |

### three-black-crows

| Expiry bars | Train+Val accuracy | Test accuracy | Test decided |
|---|---|---|---|
| 3 | 0.0% | 0.0% | 0 |
| 5 | 0.0% | 0.0% | 0 |
| 10 | 0.0% | 0.0% | 0 |

### three-white-soldiers

| Expiry bars | Train+Val accuracy | Test accuracy | Test decided |
|---|---|---|---|
| 3 | 0.0% | 60.0% | 5 |
| 5 | 0.0% | 60.0% | 5 |
| 10 | 0.0% | 75.0% | 4 |

### liquidity-sweep-reaction (reversal-at-key-level)

| Expiry bars | Train+Val accuracy | Test accuracy | Test decided |
|---|---|---|---|
| 1 | 0.0% | 60.9% | 23 |
| 2 | 0.0% | 54.2% | 24 |
| 3 | 0.0% | 50.0% | 24 |

### inverted-hammer

| Expiry bars | Train+Val accuracy | Test accuracy | Test decided |
|---|---|---|---|
| 1 | 0.0% | 50.0% | 6 |
| 2 | 0.0% | 80.0% | 5 |
| 3 | 0.0% | 60.0% | 5 |
| 5 | 0.0% | 50.0% | 8 |

### hammer

| Expiry bars | Train+Val accuracy | Test accuracy | Test decided |
|---|---|---|---|
| 1 | 0.0% | 50.0% | 6 |
| 2 | 0.0% | 80.0% | 5 |
| 3 | 0.0% | 60.0% | 5 |
| 5 | 0.0% | 50.0% | 8 |

### dark-cloud-cover

| Expiry bars | Train+Val accuracy | Test accuracy | Test decided |
|---|---|---|---|
| 1 | 100.0% | 20.0% | 5 |
| 2 | 0.0% | 40.0% | 5 |
| 3 | 0.0% | 40.0% | 5 |
| 5 | 0.0% | 25.0% | 4 |

### liquidity-sweep-reaction (continuation)

| Expiry bars | Train+Val accuracy | Test accuracy | Test decided |
|---|---|---|---|
| 1 | 0.0% | 100.0% | 4 |
| 2 | 0.0% | 100.0% | 4 |
| 3 | 0.0% | 75.0% | 4 |

### evening-star

| Expiry bars | Train+Val accuracy | Test accuracy | Test decided |
|---|---|---|---|
| 3 | 0.0% | 0.0% | 2 |
| 5 | 0.0% | 50.0% | 2 |
| 10 | 0.0% | 50.0% | 2 |

### shooting-star

| Expiry bars | Train+Val accuracy | Test accuracy | Test decided |
|---|---|---|---|
| 1 | 0.0% | 50.0% | 6 |
| 2 | 0.0% | 66.7% | 6 |
| 3 | 0.0% | 50.0% | 6 |
| 5 | 0.0% | 83.3% | 6 |

### hanging-man

| Expiry bars | Train+Val accuracy | Test accuracy | Test decided |
|---|---|---|---|
| 1 | 0.0% | 50.0% | 6 |
| 2 | 0.0% | 66.7% | 6 |
| 3 | 0.0% | 50.0% | 6 |
| 5 | 0.0% | 83.3% | 6 |

### morning-star

| Expiry bars | Train+Val accuracy | Test accuracy | Test decided |
|---|---|---|---|
| 3 | 0.0% | 0.0% | 1 |
| 5 | 0.0% | 0.0% | 1 |
| 10 | 0.0% | 0.0% | 1 |

### rising-three-methods

| Expiry bars | Train+Val accuracy | Test accuracy | Test decided |
|---|---|---|---|
| 10 | 0.0% | 100.0% | 1 |
| 20 | 0.0% | 0.0% | 1 |
| 30 | 0.0% | 0.0% | 1 |

### liquidity-sweep (continuation)

| Expiry bars | Train+Val accuracy | Test accuracy | Test decided |
|---|---|---|---|
| 1 | 0.0% | 0.0% | 1 |
| 2 | 0.0% | 0.0% | 1 |
| 3 | 0.0% | 0.0% | 1 |

## Разбивка по folds (walk-forward)

> Если `bestExpiryBars` заметно меняется между folds — это признак нестабильности выбора горизонта для этого паттерна, а не единственное "истинное" число. Итоговый `bestExpiryBars` в сводной таблице выше — мода (самый частый выбор) по всем оценённым folds.

### bullish-harami

| Fold | Train count | Best expiry | Test decided | Test wins | Fold accuracy |
|---|---|---|---|---|---|
| 1 | 6 | пропущен (мало train) | 0 | 0 | — |
| 2 | 12 | пропущен (мало train) | 0 | 0 | — |
| 3 | 20 | пропущен (мало train) | 0 | 0 | — |
| 4 | 31 | 2 | 6 | 5 | 83.3% |

### liquidity-sweep (reversal-at-key-level)

| Fold | Train count | Best expiry | Test decided | Test wins | Fold accuracy |
|---|---|---|---|---|---|
| 1 | 26 | пропущен (мало train) | 0 | 0 | — |
| 2 | 53 | 1 | 33 | 17 | 51.5% |
| 3 | 87 | 3 | 33 | 15 | 45.5% |
| 4 | 122 | 2 | 31 | 18 | 58.1% |

### strong-order-block-reaction

| Fold | Train count | Best expiry | Test decided | Test wins | Fold accuracy |
|---|---|---|---|---|---|
| 1 | 5596 | 10 | 5540 | 2762 | 49.9% |
| 2 | 11231 | 10 | 5537 | 2716 | 49.1% |
| 3 | 16901 | 10 | 5571 | 2844 | 51.1% |
| 4 | 22581 | 10 | 5685 | 2849 | 50.1% |

### fvg-sweep-return

| Fold | Train count | Best expiry | Test decided | Test wins | Fold accuracy |
|---|---|---|---|---|---|
| 1 | 434 | 3 | 362 | 175 | 48.3% |
| 2 | 804 | 3 | 345 | 163 | 47.2% |
| 3 | 1166 | 1 | 388 | 190 | 49.0% |
| 4 | 1589 | 1 | 360 | 184 | 51.1% |

### order-block-continuation

| Fold | Train count | Best expiry | Test decided | Test wins | Fold accuracy |
|---|---|---|---|---|---|
| 1 | 1602 | 30 | 1581 | 766 | 48.5% |
| 2 | 3197 | 30 | 1476 | 732 | 49.6% |
| 3 | 4685 | 30 | 1576 | 764 | 48.5% |
| 4 | 6275 | 30 | 1474 | 704 | 47.8% |

### inside-bar

| Fold | Train count | Best expiry | Test decided | Test wins | Fold accuracy |
|---|---|---|---|---|---|
| 1 | 11946 | 5 | 12074 | 5888 | 48.8% |
| 2 | 24396 | 1 | 11596 | 5406 | 46.6% |
| 3 | 37209 | 5 | 13216 | 6544 | 49.5% |
| 4 | 50901 | 5 | 12648 | 6105 | 48.3% |

### order-block-nested

| Fold | Train count | Best expiry | Test decided | Test wins | Fold accuracy |
|---|---|---|---|---|---|
| 1 | 533 | 30 | 397 | 213 | 53.7% |
| 2 | 936 | 30 | 411 | 206 | 50.1% |
| 3 | 1354 | 30 | 461 | 221 | 47.9% |
| 4 | 1820 | 20 | 438 | 205 | 46.8% |

### fvg-inversion-retest

| Fold | Train count | Best expiry | Test decided | Test wins | Fold accuracy |
|---|---|---|---|---|---|
| 1 | 3002 | 5 | 2675 | 1288 | 48.1% |
| 2 | 5738 | 1 | 2676 | 1358 | 50.7% |
| 3 | 8651 | 1 | 2776 | 1376 | 49.6% |
| 4 | 11678 | 1 | 2735 | 1309 | 47.9% |

### fvg-nested

| Fold | Train count | Best expiry | Test decided | Test wins | Fold accuracy |
|---|---|---|---|---|---|
| 1 | 643 | 20 | 689 | 314 | 45.6% |
| 2 | 1339 | 30 | 682 | 323 | 47.4% |
| 3 | 2031 | 20 | 720 | 363 | 50.4% |
| 4 | 2765 | 30 | 645 | 338 | 52.4% |

### fvg-rejection

| Fold | Train count | Best expiry | Test decided | Test wins | Fold accuracy |
|---|---|---|---|---|---|
| 1 | 1240 | 1 | 1054 | 504 | 47.8% |
| 2 | 2380 | 1 | 1124 | 525 | 46.7% |
| 3 | 3628 | 5 | 1235 | 595 | 48.2% |
| 4 | 4908 | 1 | 1102 | 562 | 51.0% |

### bearish-engulfing

| Fold | Train count | Best expiry | Test decided | Test wins | Fold accuracy |
|---|---|---|---|---|---|
| 1 | 13 | пропущен (мало train) | 0 | 0 | — |
| 2 | 21 | пропущен (мало train) | 0 | 0 | — |
| 3 | 34 | 5 | 18 | 8 | 44.4% |
| 4 | 52 | 5 | 11 | 6 | 54.5% |

### marubozu-bullish

| Fold | Train count | Best expiry | Test decided | Test wins | Fold accuracy |
|---|---|---|---|---|---|
| 1 | 101 | 2 | 90 | 35 | 38.9% |
| 2 | 197 | 2 | 70 | 39 | 55.7% |
| 3 | 272 | 2 | 93 | 42 | 45.2% |
| 4 | 368 | 2 | 99 | 57 | 57.6% |

### fvg-htf-mss

| Fold | Train count | Best expiry | Test decided | Test wins | Fold accuracy |
|---|---|---|---|---|---|
| 1 | 99 | 20 | 88 | 37 | 42.0% |
| 2 | 188 | 20 | 102 | 55 | 53.9% |
| 3 | 290 | 20 | 86 | 34 | 39.5% |
| 4 | 377 | 20 | 80 | 43 | 53.8% |

### pin-bar

| Fold | Train count | Best expiry | Test decided | Test wins | Fold accuracy |
|---|---|---|---|---|---|
| 1 | 75 | 3 | 75 | 37 | 49.3% |
| 2 | 153 | 3 | 84 | 42 | 50.0% |
| 3 | 240 | 3 | 90 | 48 | 53.3% |
| 4 | 334 | 3 | 83 | 38 | 45.8% |

### order-block-breaker

| Fold | Train count | Best expiry | Test decided | Test wins | Fold accuracy |
|---|---|---|---|---|---|
| 1 | 672 | 10 | 574 | 289 | 50.3% |
| 2 | 1259 | 30 | 639 | 293 | 45.9% |
| 3 | 1903 | 20 | 622 | 303 | 48.7% |
| 4 | 2543 | 20 | 586 | 276 | 47.1% |

### fvg-return

| Fold | Train count | Best expiry | Test decided | Test wins | Fold accuracy |
|---|---|---|---|---|---|
| 1 | 4625 | 1 | 4235 | 2084 | 49.2% |
| 2 | 9143 | 1 | 4160 | 1995 | 48.0% |
| 3 | 13675 | 1 | 4288 | 2125 | 49.6% |
| 4 | 18324 | 1 | 4256 | 1980 | 46.5% |

### marubozu-bearish

| Fold | Train count | Best expiry | Test decided | Test wins | Fold accuracy |
|---|---|---|---|---|---|
| 1 | 82 | 1 | 66 | 34 | 51.5% |
| 2 | 151 | 1 | 89 | 41 | 46.1% |
| 3 | 246 | 1 | 90 | 39 | 43.3% |
| 4 | 342 | 2 | 89 | 42 | 47.2% |

### harmonic-pattern

| Fold | Train count | Best expiry | Test decided | Test wins | Fold accuracy |
|---|---|---|---|---|---|
| 1 | 1649 | 30 | 1632 | 782 | 47.9% |
| 2 | 3287 | 30 | 1406 | 767 | 54.6% |
| 3 | 4724 | 30 | 1470 | 803 | 54.6% |
| 4 | 6212 | 30 | 1371 | 654 | 47.7% |

### fvg-breaker-block

| Fold | Train count | Best expiry | Test decided | Test wins | Fold accuracy |
|---|---|---|---|---|---|
| 1 | 644 | 5 | 556 | 255 | 45.9% |
| 2 | 1210 | 5 | 635 | 321 | 50.6% |
| 3 | 1865 | 5 | 635 | 290 | 45.7% |
| 4 | 2523 | 5 | 581 | 267 | 46.0% |

### impulse-breakout

| Fold | Train count | Best expiry | Test decided | Test wins | Fold accuracy |
|---|---|---|---|---|---|
| 1 | 3345 | 2 | 3182 | 1460 | 45.9% |
| 2 | 6646 | 2 | 3323 | 1463 | 44.0% |
| 3 | 10107 | 2 | 3579 | 1643 | 45.9% |
| 4 | 13851 | 3 | 3129 | 1451 | 46.4% |

### mean-reversion

| Fold | Train count | Best expiry | Test decided | Test wins | Fold accuracy |
|---|---|---|---|---|---|
| 1 | 65 | 5 | 59 | 22 | 37.3% |
| 2 | 126 | 15 | 82 | 41 | 50.0% |
| 3 | 208 | 15 | 74 | 32 | 43.2% |
| 4 | 284 | 20 | 47 | 23 | 48.9% |

### consolidation-breakout

| Fold | Train count | Best expiry | Test decided | Test wins | Fold accuracy |
|---|---|---|---|---|---|
| 1 | 366 | 2 | 441 | 195 | 44.2% |
| 2 | 826 | 2 | 525 | 239 | 45.5% |
| 3 | 1388 | 2 | 469 | 214 | 45.6% |
| 4 | 1891 | 2 | 418 | 180 | 43.1% |

### bullish-engulfing

| Fold | Train count | Best expiry | Test decided | Test wins | Fold accuracy |
|---|---|---|---|---|---|
| 1 | 9 | пропущен (мало train) | 0 | 0 | — |
| 2 | 17 | пропущен (мало train) | 0 | 0 | — |
| 3 | 29 | пропущен (мало train) | 0 | 0 | — |
| 4 | 40 | 1 | 12 | 5 | 41.7% |
