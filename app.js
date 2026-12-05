/* ==========================================================================
   Овечка из букле и фетра — интерактивная логика страницы мастер-класса
   Версия: v1.0.0
   ========================================================================== */

(() => {
  'use strict';

  const APP_VERSION = '1.0.0';
  const STORAGE_KEY = 'ovechka_podushka_state_v1';

  // Точные канонические SVG-пути (синхронизированы с PDF-выкройками из scripts/generate_patterns.py)
  const PATHS = {
    bodyStitch: 'M 38.29 15.80 L 39.51 13.69 L 41.01 11.77 L 42.77 10.08 L 44.74 8.65 L 46.89 7.51 L 49.18 6.68 L 51.57 6.17 L 54.00 6.00 L 56.43 6.17 L 58.82 6.68 L 61.11 7.51 L 63.26 8.65 L 65.23 10.08 L 66.99 11.77 L 68.49 13.69 L 69.71 15.80 L 71.83 15.13 L 74.02 14.77 L 76.24 14.72 L 78.45 14.98 L 80.59 15.54 L 82.64 16.40 L 84.54 17.54 L 86.27 18.94 L 87.78 20.56 L 89.05 22.38 L 90.06 24.36 L 90.78 26.46 L 91.19 28.64 L 91.30 30.86 L 91.09 33.07 L 90.58 35.23 L 92.70 36.07 L 94.69 37.20 L 96.50 38.60 L 98.09 40.25 L 99.42 42.11 L 100.48 44.14 L 101.24 46.29 L 101.68 48.54 L 101.80 50.82 L 101.59 53.10 L 101.05 55.33 L 100.21 57.45 L 99.07 59.44 L 97.66 61.24 L 96.01 62.82 L 94.15 64.15 L 94.91 65.80 L 95.48 67.52 L 95.84 69.30 L 95.99 71.10 L 95.94 72.92 L 95.66 74.71 L 95.18 76.46 L 94.50 78.14 L 93.63 79.73 L 92.58 81.21 L 91.36 82.56 L 90.00 83.75 L 88.50 84.78 L 86.89 85.62 L 85.20 86.27 L 83.44 86.72 L 83.96 89.69 L 83.88 92.71 L 83.20 95.65 L 81.96 98.41 L 80.20 100.86 L 77.98 102.91 L 75.41 104.49 L 72.57 105.52 L 69.59 105.98 L 66.57 105.84 L 63.64 105.10 L 60.92 103.80 L 58.51 101.98 L 56.50 99.73 L 54.98 97.12 L 54.00 94.26 L 53.02 97.12 L 51.50 99.73 L 49.49 101.98 L 47.08 103.80 L 44.36 105.10 L 41.43 105.84 L 38.41 105.98 L 35.43 105.52 L 32.59 104.49 L 30.02 102.91 L 27.80 100.86 L 26.04 98.41 L 24.80 95.65 L 24.12 92.71 L 24.04 89.69 L 24.56 86.72 L 22.80 86.27 L 21.11 85.62 L 19.50 84.78 L 18.00 83.75 L 16.64 82.56 L 15.42 81.21 L 14.37 79.73 L 13.50 78.14 L 12.82 76.46 L 12.34 74.71 L 12.06 72.92 L 12.01 71.10 L 12.16 69.30 L 12.52 67.52 L 13.09 65.80 L 13.85 64.15 L 11.99 62.82 L 10.34 61.24 L 8.93 59.44 L 7.79 57.45 L 6.95 55.33 L 6.41 53.10 L 6.20 50.82 L 6.32 48.54 L 6.76 46.29 L 7.52 44.14 L 8.58 42.11 L 9.91 40.25 L 11.50 38.60 L 13.31 37.20 L 15.30 36.07 L 17.42 35.23 L 16.91 33.07 L 16.70 30.86 L 16.81 28.64 L 17.22 26.46 L 17.94 24.36 L 18.95 22.38 L 20.22 20.56 L 21.73 18.94 L 23.46 17.54 L 25.36 16.40 L 27.41 15.54 L 29.55 14.98 L 31.76 14.72 L 33.98 14.77 L 36.17 15.13 Z',
    bodyCut: 'M 36.79 11.99 L 38.33 9.97 L 40.10 8.16 L 42.09 6.57 L 44.25 5.24 L 46.55 4.19 L 48.97 3.42 L 51.47 2.96 L 54.00 2.80 L 56.53 2.96 L 59.03 3.42 L 61.45 4.19 L 63.75 5.24 L 65.91 6.57 L 67.90 8.16 L 69.67 9.97 L 71.21 11.99 L 73.48 11.61 L 75.79 11.50 L 78.09 11.68 L 80.36 12.13 L 82.55 12.86 L 84.64 13.84 L 86.59 15.07 L 88.38 16.53 L 89.98 18.20 L 91.36 20.04 L 92.52 22.05 L 93.42 24.17 L 94.05 26.39 L 94.41 28.67 L 94.49 30.98 L 94.30 33.28 L 96.36 34.47 L 98.27 35.90 L 99.98 37.55 L 101.47 39.41 L 102.73 41.44 L 103.72 43.60 L 104.43 45.88 L 104.86 48.22 L 105.00 50.60 L 104.84 52.98 L 104.39 55.31 L 103.65 57.58 L 102.63 59.74 L 101.36 61.75 L 99.85 63.59 L 98.12 65.23 L 98.64 66.96 L 99.00 68.74 L 99.18 70.54 L 99.18 72.36 L 99.01 74.16 L 98.66 75.94 L 98.15 77.68 L 97.47 79.36 L 96.63 80.96 L 95.64 82.48 L 94.50 83.90 L 93.24 85.19 L 91.85 86.36 L 90.36 87.39 L 88.77 88.27 L 87.11 88.99 L 87.16 91.98 L 86.73 94.94 L 85.82 97.79 L 84.46 100.46 L 82.69 102.87 L 80.55 104.96 L 78.10 106.68 L 75.41 107.97 L 72.54 108.82 L 69.57 109.18 L 66.58 109.07 L 63.65 108.46 L 60.86 107.40 L 58.27 105.89 L 55.97 103.99 L 54.00 101.73 L 52.03 103.99 L 49.73 105.89 L 47.14 107.40 L 44.35 108.46 L 41.42 109.07 L 38.43 109.18 L 35.46 108.82 L 32.59 107.97 L 29.90 106.68 L 27.45 104.96 L 25.31 102.87 L 23.54 100.46 L 22.18 97.79 L 21.27 94.94 L 20.84 91.98 L 20.89 88.99 L 19.23 88.27 L 17.64 87.39 L 16.15 86.36 L 14.76 85.19 L 13.50 83.90 L 12.36 82.48 L 11.37 80.96 L 10.53 79.36 L 9.85 77.68 L 9.34 75.94 L 8.99 74.16 L 8.82 72.36 L 8.82 70.54 L 9.00 68.74 L 9.36 66.96 L 9.88 65.23 L 8.15 63.59 L 6.64 61.75 L 5.37 59.74 L 4.35 57.58 L 3.61 55.31 L 3.16 52.98 L 3.00 50.60 L 3.14 48.22 L 3.57 45.88 L 4.28 43.60 L 5.27 41.44 L 6.53 39.41 L 8.02 37.55 L 9.73 35.90 L 11.64 34.47 L 13.70 33.28 L 13.51 30.98 L 13.59 28.67 L 13.95 26.39 L 14.58 24.17 L 15.48 22.05 L 16.64 20.04 L 18.02 18.20 L 19.62 16.53 L 21.41 15.07 L 23.36 13.84 L 25.45 12.86 L 27.64 12.13 L 29.91 11.68 L 32.21 11.50 L 34.52 11.61 Z',
    muzzle: 'M 37.25 21.60 L 36.98 25.04 L 36.37 28.06 L 35.48 30.86 L 34.35 33.44 L 33.03 35.79 L 31.54 37.88 L 29.92 39.70 L 28.19 41.22 L 26.36 42.43 L 24.43 43.30 L 22.38 43.82 L 20.00 44.00 L 17.62 43.82 L 15.57 43.30 L 13.64 42.43 L 11.81 41.22 L 10.08 39.70 L 8.46 37.88 L 6.97 35.79 L 5.65 33.44 L 4.52 30.86 L 3.63 28.06 L 3.02 25.04 L 2.75 21.60 L 2.87 18.15 L 3.21 15.63 L 3.78 13.44 L 4.58 11.49 L 5.60 9.77 L 6.84 8.26 L 8.29 6.98 L 9.95 5.91 L 11.85 5.08 L 13.99 4.48 L 16.48 4.12 L 20.00 4.00 L 23.52 4.12 L 26.01 4.48 L 28.15 5.08 L 30.05 5.91 L 31.71 6.98 L 33.16 8.26 L 34.40 9.77 L 35.42 11.49 L 36.22 13.44 L 36.79 15.63 L 37.13 18.15 Z',
    ear: 'M 2.00 10.00 L 2.14 10.46 L 2.57 10.98 L 3.27 11.56 L 4.22 12.20 L 5.42 12.88 L 6.83 13.58 L 8.43 14.28 L 10.18 14.94 L 12.06 15.53 L 14.01 16.03 L 16.00 16.41 L 17.99 16.65 L 19.94 16.71 L 21.82 16.60 L 23.57 16.31 L 25.17 15.83 L 26.58 15.17 L 27.78 14.35 L 28.73 13.39 L 29.43 12.32 L 29.86 11.18 L 30.00 10.00 L 29.86 8.82 L 29.43 7.68 L 28.73 6.61 L 27.78 5.65 L 26.58 4.83 L 25.17 4.17 L 23.57 3.69 L 21.82 3.40 L 19.94 3.29 L 17.99 3.35 L 16.00 3.59 L 14.01 3.97 L 12.06 4.47 L 10.18 5.06 L 8.43 5.72 L 6.83 6.42 L 5.42 7.12 L 4.22 7.80 L 3.27 8.44 L 2.57 9.02 L 2.14 9.54 Z',
    bowWings: 'M 16.91 7.03 L 17.52 7.03 L 18.33 6.80 L 19.34 6.35 L 20.56 5.66 L 21.97 4.75 L 23.34 4.09 L 24.66 3.66 L 25.92 3.49 L 27.14 3.55 L 28.08 4.00 L 28.76 4.83 L 29.16 6.03 L 29.30 7.62 L 29.37 9.21 L 29.37 10.79 L 29.30 12.38 L 29.16 13.97 L 28.76 15.17 L 28.08 16.00 L 27.14 16.45 L 25.92 16.51 L 24.66 16.34 L 23.34 15.91 L 21.97 15.25 L 20.56 14.34 L 19.34 13.65 L 18.33 13.20 L 17.52 12.97 L 16.91 12.97 L 16.30 12.97 L 15.70 12.97 L 15.09 12.97 L 14.48 12.97 L 13.67 13.20 L 12.66 13.65 L 11.44 14.34 L 10.03 15.25 L 8.66 15.91 L 7.34 16.34 L 6.08 16.51 L 4.86 16.45 L 3.92 16.00 L 3.24 15.17 L 2.84 13.97 L 2.70 12.38 L 2.63 10.79 L 2.63 9.21 L 2.70 7.62 L 2.84 6.03 L 3.24 4.83 L 3.92 4.00 L 4.86 3.55 L 6.08 3.49 L 7.34 3.66 L 8.66 4.09 L 10.03 4.75 L 11.44 5.66 L 12.66 6.35 L 13.67 6.80 L 14.48 7.03 L 15.09 7.03 L 15.70 7.03 L 16.30 7.03 Z',
    bowTails: 'M 16.00 10.54 L 19.15 11.21 L 27.25 19.94 L 23.88 19.05 L 22.07 23.64 L 16.00 15.46 L 9.93 23.64 L 8.12 19.05 L 4.75 19.94 L 12.85 11.21 Z',
  };

  // Конфигурация 4 размеров
  const SIZES = {
    XS: {
      id: 'XS',
      heightCm: 8,
      widthCm: 7.6,
      title: 'Размер XS — 8 см (игольница, ёлочная игрушка или брелок)',
      subtitle: 'Уютная миниатюра на ладонь: шьётся полностью вручную за один вечер из остатков мягкого фетра или тонкого плюша.',
      seamText: '0 мм (фетр) / 4 мм (плюш)',
      sheetsText: '1 лист A4 (без склейки)',
      tiling: { cols: 1, rows: 1, label: 'Всё на 1 листе A4 — склейка не нужна' },
      timeText: '30–45 минут · вручную',
      pdfUrl: 'assets/patterns/ovechka-XS-8cm-A4.pdf',
      pdfLabel: 'Скачать выкройку XS · 8 см (PDF, 1 стр. A4)',
      specialTipTitle: 'Два классных варианта для 8 см:',
      specialTipText: 'Для ёлочной игрушки или брелока вшейте в верхний «кудряш» макушки петельку из тонкой ленты или шнура (12 см). Для игольницы набейте овечку максимально плотно, а в ножки насыпьте 1 ч. л. риса или стеклянного гранулята, чтобы она уверенно стояла на рабочем столе.',
      materials: [
        { id: 'mat-body', name: 'Молочный мягкий фетр 1–1,2 мм (или тонкий плюш / мелкое букле)', amount: 'Отрез 18 × 12 см (2 детали туловища)' },
        { id: 'mat-gray-felt', name: 'Серый фетр (1–1,2 мм) для мордочки, подложки глаз и ушек', amount: 'Отрез 10 × 8 см' },
        { id: 'mat-bw-felt', name: 'Белый и чёрный фетр для глаз', amount: 'Обрезки по 5 × 5 см' },
        { id: 'mat-bow', name: 'Розовый фетр (или атласная/репсовая лента шириной 1 см)', amount: 'Отрез 10 × 5 см (или лента 15 см)' },
        { id: 'mat-fill', name: 'Наполнитель (холлофайбер / синтепух)', amount: '10–15 г (+ 1 ч. л. риса для устойчивой игольницы)' },
        { id: 'mat-extra', name: 'Нитки мулине (молочный, белый, тёмно-серый) + петелька на ёлку', amount: 'Шнур или тонкая лента 12 см (по желанию)' },
      ],
      bowRect: '5,9 × 2,6 см (или фетр по шаблону 2,2 × 1,1 см)',
    },
    S: {
      id: 'S',
      heightCm: 18,
      widthCm: 17.2,
      title: 'Размер S — 18 см (мини-игрушка / детская обнимашка)',
      subtitle: 'Удобный формат в подарок малышу или в детскую коляску. Главное удобство: туловище целиком умещается на одном листе A4 без склейки.',
      seamText: '7 мм (включён в выкройку)',
      sheetsText: '2 листа A4 (без склейки)',
      tiling: { cols: 1, rows: 1, label: 'Туловище целиком на 1 листе A4 + 1 лист деталей' },
      timeText: '50–70 минут · машинка или вручную',
      pdfUrl: 'assets/patterns/ovechka-S-18cm-A4.pdf',
      pdfLabel: 'Скачать выкройку S · 18 см (PDF, 2 стр. A4)',
      specialTipTitle: 'Удобно для первого опыта с букле:',
      specialTipText: 'Выкройку размера S не нужно склеивать скотчем — просто распечатайте 2 листа в масштабе 100%, вырежьте и переносите на ткань. Для мелких деталей глаз лучше взять жёсткий корейский фетр 1,2 мм — он не осыпается и идеально держит круг.',
      materials: [
        { id: 'mat-body', name: 'Молочное букле («барашек» / шерпа) или плюш минки', amount: 'Отрез 45 × 25 см (2 детали туловища)' },
        { id: 'mat-gray-felt', name: 'Серый фетр (1,2–1,5 мм) для мордочки, глаз и ушек', amount: '1 лист 20 × 15 см' },
        { id: 'mat-bw-felt', name: 'Белый и чёрный фетр для глаз', amount: 'Обрезки по 10 × 8 см' },
        { id: 'mat-bow', name: 'Розовая фактурная ткань (лён, муслин, хлопок) или фетр', amount: 'Отрез 16 × 10 см' },
        { id: 'mat-fill', name: 'Наполнитель (холлофайбер / синтепух)', amount: '60–80 г' },
        { id: 'mat-extra', name: 'Нитки в тон, белое мулине (в 3 сложения) для ушек, тёмно-серое для носика', amount: 'Игла № 80–90 для букле + булавки' },
      ],
      bowRect: '11,6 × 4,2 см + перемычка 4 × 2 см',
    },
    M: {
      id: 'M',
      heightCm: 34,
      widthCm: 32.5,
      title: 'Размер M — 34 см (классическая детская подушка, как на фото)',
      subtitle: 'Именно в этом размере овечка получается такой же объёмной и пропорциональной, как на главном фото пина. Идеальна для детской кроватки и дивана.',
      seamText: '10 мм (включён в выкройку)',
      sheetsText: '6 листов A4 (туловище 2×2 + 2 листа деталей)',
      tiling: { cols: 2, rows: 2, label: 'Склейка туловища 2×2 (A1–B2) + 2 листа деталей' },
      timeText: '1,5 часа · машинка + ручная отделка',
      pdfUrl: 'assets/patterns/ovechka-M-34cm-A4.pdf',
      pdfLabel: 'Скачать выкройку M · 34 см (PDF, 6 стр. A4)',
      specialTipTitle: 'Пропорции «как на фото из Pinterest»:',
      specialTipText: 'Размер M лучше всего раскрывает фактуру кудрявого молочного букле: 9 «кудряшей» по краю держат пышную форму, а фетровые ушки с белой пунктирной строчкой и пудрово-розовый тканевый бантик смотрятся максимально выразительно.',
      materials: [
        { id: 'mat-body', name: 'Молочное букле («барашек» / тедди / шерпа)', amount: 'Отрез 40 × 75 см (или 45 × 50 см при ширине 150 см)' },
        { id: 'mat-gray-felt', name: 'Серый фетр (1,5–2 мм) для мордочки, подложки глаз и 4 ушек', amount: '1 лист 30 × 30 см (с небольшим запасом)' },
        { id: 'mat-bw-felt', name: 'Белый и чёрный фетр (1,2–1,5 мм) для глаз', amount: 'Белый 15 × 10 см · Чёрный 10 × 6 см' },
        { id: 'mat-bow', name: 'Розовая ткань (варёный хлопок, лён, муслин) или фетр', amount: 'Отрез 25 × 15 см' },
        { id: 'mat-fill', name: 'Наполнитель (холлофайбер / лебяжий пух)', amount: '260–320 г' },
        { id: 'mat-extra', name: 'Нитки молочные, белая нить «ирис» / мулине для строчки ушек, тёмно-серая для носика', amount: 'Игла № 90 + ножницы для надсечек' },
      ],
      bowRect: '20,7 × 6,7 см + перемычка 7 × 3 см',
    },
    L: {
      id: 'L',
      heightCm: 46,
      widthCm: 44.0,
      title: 'Размер L — 46 см (большая интерьерная подушка)',
      subtitle: 'Эффектная пушистая подушка-обнимашка на диван, кресло или в фотозону. Пышный объём и мягкость, на которой действительно удобно лежать.',
      seamText: '10 мм (включён в выкройку)',
      sheetsText: '9 листов A4 (туловище 3×2 + 3 листа деталей)',
      tiling: { cols: 3, rows: 2, label: 'Склейка туловища 3×2 (A1–B3) + 3 листа деталей' },
      timeText: '2 часа · машинка + ручная отделка',
      pdfUrl: 'assets/patterns/ovechka-L-46cm-A4.pdf',
      pdfLabel: 'Скачать выкройку L · 46 см (PDF, 9 стр. A4)',
      specialTipTitle: 'Совет для большой подушки 46 см:',
      specialTipText: 'Чтобы крупная мордочка и глаза не провисали на мягком букле, продублируйте изнанку передней детали под мордочкой тонким дублерином или пришейте серый фетр толщиной 2 мм. Для тканевого банта проложите внутри крыльев тонкий флизелин, чтобы он держал объём.',
      materials: [
        { id: 'mat-body', name: 'Молочное букле («барашек» / мебельное букле / шерпа)', amount: 'Отрез 55 × 105 см (или 55 см при ширине 150 см)' },
        { id: 'mat-gray-felt', name: 'Серый фетр (2 мм) для мордочки, глаз и 4 деталей ушек', amount: '2 листа 30 × 30 см (или 35 × 45 см)' },
        { id: 'mat-bw-felt', name: 'Белый и чёрный фетр (1,5–2 мм) для глаз', amount: 'Белый 20 × 12 см · Чёрный 12 × 8 см' },
        { id: 'mat-bow', name: 'Розовая ткань (фактурный хлопок / лён) + тонкий флизелин', amount: 'Отрез 32 × 18 см' },
        { id: 'mat-fill', name: 'Наполнитель (холлофайбер / синтепух в шариках)', amount: '550–650 г' },
        { id: 'mat-extra', name: 'Нитки молочные, белая плотная нить («ирис») для ушек, тёмно-серая для носика', amount: 'Игла № 90–100 + портновские булавки' },
      ],
      bowRect: '27,5 × 8,5 см + перемычка 9 × 3,8 см',
    },
  };

  // Загрузка / сохранение состояния
  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        return {
          size: SIZES[parsed.size] ? parsed.size : 'M',
          materials: parsed.materials || {},
          steps: parsed.steps || {},
        };
      }
    } catch (_) {
      // Игнорируем недоступный localStorage (например, приватный режим)
    }
    return { size: 'M', materials: {}, steps: {} };
  }

  function saveState(state) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_) {
      // Тихо игнорируем ограничения хранилища
    }
  }

  const state = loadState();

  function fmt(num) {
    return num.toFixed(1).replace('.', ',');
  }

  // Точные размеры всех деталей выкройки для выбранного размера (совпадают с PDF 1:1)
  function computePieceMetrics(heightCm) {
    const k = heightCm / 100.0;
    return [
      {
        name: 'Туловище',
        note: '2 дет. · молочное букле (или фетр для XS)',
        size: `${fmt(heightCm)} × ${fmt(heightCm * 0.956)} см`,
      },
      {
        name: 'Мордочка',
        note: '1 дет. · серый фетр (без припусков)',
        size: `${fmt(34.5 * k)} × ${fmt(40.0 * k)} см`,
      },
      {
        name: 'Глаза (3 слоя)',
        note: `Подложка Ø ${fmt(21.2 * k)} · Белок Ø ${fmt(17.2 * k)} · Зрачок Ø ${fmt(9.0 * k)} см`,
        size: `Ø ${fmt(21.2 * k)} см`,
      },
      {
        name: 'Ушки',
        note: '4 дет. (2 пары) · серый фетр + белая строчка',
        size: `${fmt(28.0 * k)} × ${fmt(15.2 * k)} см`,
      },
      {
        name: 'Бантик',
        note: 'Розовый фетр (по шаблону) или ткань',
        size: `${fmt(27.0 * k)} × ${fmt(13.5 * k)} см`,
      },
    ];
  }

  // Отрисовка визуального сравнения 4 размеров в масштабе
  function renderScaleStage(activeId) {
    const svg = document.getElementById('scale-compare-svg');
    if (!svg) return;

    const order = ['XS', 'S', 'M', 'L'];
    const maxH = 46;
    const baseY = 166;
    const maxPx = 128;
    const centersX = { XS: 42, S: 112, M: 210, L: 342 };

    let content = `
      <line x1="12" y1="${baseY}" x2="412" y2="${baseY}" stroke="#DDD2C6" stroke-width="1.4" stroke-dasharray="4 3"/>
    `;

    order.forEach((id) => {
      const cfg = SIZES[id];
      const isAct = id === activeId;
      const pxH = (cfg.heightCm / maxH) * maxPx;
      const scale = pxH / 100;
      const cx = centersX[id];
      const tx = cx - 54 * scale;
      const ty = baseY - 106 * scale;

      const fill = isAct ? '#FDF1F4' : '#F4EFE8';
      const stroke = isAct ? '#C9687F' : '#AFA398';
      const strokeW = isAct ? 2.1 / scale : 1.3 / scale;

      content += `
        <g class="scale-silhouette" data-select-size="${id}" role="button" tabindex="0" aria-label="Выбрать размер ${id} (${cfg.heightCm} см)">
          <g transform="translate(${tx.toFixed(2)}, ${ty.toFixed(2)}) scale(${scale.toFixed(4)})">
            <path d="${PATHS.bodyStitch}" fill="${fill}" stroke="${stroke}" stroke-width="${strokeW.toFixed(2)}"/>
          </g>
          <text x="${cx}" y="${baseY + 18}" text-anchor="middle" font-size="12.5" font-weight="800" fill="${isAct ? '#AE4F67' : '#625650'}">${id}</text>
          <text x="${cx}" y="${baseY + 33}" text-anchor="middle" font-size="11.5" font-weight="700" fill="${isAct ? '#2B2421' : '#8C7E76'}">${cfg.heightCm} см</text>
        </g>
      `;
    });

    svg.innerHTML = content;
    svg.querySelectorAll('[data-select-size]').forEach((el) => {
      el.addEventListener('click', () => setActiveSize(el.dataset.selectSize));
      el.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          setActiveSize(el.dataset.selectSize);
        }
      });
    });
  }

  // Отрисовка интерактивного листа-превью векторной выкройки
  function renderPatternPreview(cfg) {
    const svg = document.getElementById('pattern-preview-svg');
    if (!svg) return;

    const k = cfg.heightCm / 100.0;
    const { cols, rows } = cfg.tiling;

    // Сетка склейки поверх туловища (для M 2×2 и L 3×2)
    let tileOverlay = '';
    if (cols * rows > 1) {
      const boxX = 16;
      const boxY = 14;
      const boxW = 148;
      const boxH = 152;
      tileOverlay += `<rect x="${boxX}" y="${boxY}" width="${boxW}" height="${boxH}" fill="none" stroke="#C9687F" stroke-width="0.9" stroke-dasharray="4 3" opacity="0.65"/>`;
      for (let c = 1; c < cols; c++) {
        const lx = boxX + (boxW / cols) * c;
        tileOverlay += `<line x1="${lx}" y1="${boxY}" x2="${lx}" y2="${boxY + boxH}" stroke="#C9687F" stroke-width="0.9" stroke-dasharray="4 3" opacity="0.7"/>`;
      }
      for (let r = 1; r < rows; r++) {
        const ly = boxY + (boxH / rows) * r;
        tileOverlay += `<line x1="${boxX}" y1="${ly}" x2="${boxX + boxW}" y2="${ly}" stroke="#C9687F" stroke-width="0.9" stroke-dasharray="4 3" opacity="0.7"/>`;
      }
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const code = String.fromCharCode(65 + r) + (c + 1);
          const tx = boxX + (boxW / cols) * c + 5;
          const ty = r === 0
            ? boxY + 11
            : boxY + boxH - 4;
          tileOverlay += `<text x="${tx}" y="${ty}" font-size="8.5" font-weight="800" fill="#C9687F" opacity="0.85">${code}</text>`;
        }
      }
    }

    // Петелька для XS (8 см)
    const loopOverlay = cfg.id === 'XS'
      ? `<ellipse cx="90" cy="14" rx="5.5" ry="9" fill="none" stroke="#C9687F" stroke-width="1.2" stroke-dasharray="2.5 2"/>
         <text x="100" y="13" font-size="8" font-weight="700" fill="#AE4F67">петелька (на ёлку)</text>`
      : '';

    svg.innerHTML = `
      <defs>
        <pattern id="craftGrid" width="12" height="12" patternUnits="userSpaceOnUse">
          <path d="M 12 0 L 0 0 0 12" fill="none" stroke="#EAE2D8" stroke-width="0.6"/>
        </pattern>
      </defs>
      <rect x="0" y="0" width="380" height="210" rx="10" fill="#FFFDFB"/>
      <rect x="0" y="0" width="380" height="210" rx="10" fill="url(#craftGrid)"/>

      <!-- Туловище слева -->
      <g transform="translate(22, 20) scale(1.26)">
        <path d="${PATHS.bodyCut}" fill="#FFFFFF" stroke="#2B2421" stroke-width="1.2"/>
        <path d="${PATHS.bodyStitch}" fill="none" stroke="#625650" stroke-width="0.85" stroke-dasharray="3.5 2.5"/>
      </g>
      ${loopOverlay}
      ${tileOverlay}
      <text x="90" y="88" text-anchor="middle" font-size="11" font-weight="800" fill="#2B2421">ТУЛОВИЩЕ</text>
      <text x="90" y="101" text-anchor="middle" font-size="9" font-weight="700" fill="#625650">2 дет. · ${fmt(cfg.heightCm)} × ${fmt(cfg.widthCm)} см</text>
      <text x="90" y="113" text-anchor="middle" font-size="8" fill="#AE4F67">${cfg.id === 'XS' ? 'Фетр: пунктир · Плюш: +4 мм' : 'Припуск ' + cfg.seamText.split(' ')[0] + ' мм включён'}</text>

      <!-- Глаза справа вверху -->
      <g transform="translate(262, 42)">
        <circle cx="-17" cy="0" r="19" fill="#EAE7E2" stroke="#2B2421" stroke-width="1.2"/>
        <circle cx="17" cy="0" r="19" fill="#EAE7E2" stroke="#2B2421" stroke-width="1.2"/>
        <circle cx="-17" cy="0" r="18" fill="#EAE7E2"/>
        <circle cx="17" cy="0" r="18" fill="#EAE7E2"/>
        <circle cx="-17" cy="0" r="15" fill="#FFFFFF" stroke="#2B2421" stroke-width="0.9"/>
        <circle cx="17" cy="0" r="15" fill="#FFFFFF" stroke="#2B2421" stroke-width="0.9"/>
        <circle cx="-14" cy="1" r="7.5" fill="#2B2421"/>
        <circle cx="14" cy="1" r="7.5" fill="#2B2421"/>
        <circle cx="-16.5" cy="-1.5" r="2.2" fill="#FFFFFF"/>
        <circle cx="11.5" cy="-1.5" r="2.2" fill="#FFFFFF"/>
        <text x="0" y="29" text-anchor="middle" font-size="9" font-weight="800" fill="#2B2421">ГЛАЗА (Ø ${fmt(21.2 * k)} см)</text>
      </g>

      <!-- Мордочка справа по центру -->
      <g transform="translate(202, 82) scale(1.25)">
        <path d="${PATHS.muzzle}" fill="#EAE7E2" stroke="#2B2421" stroke-width="1.05"/>
        <line x1="20" y1="43.5" x2="20" y2="33" stroke="#2B2421" stroke-width="1"/>
        <line x1="20" y1="33" x2="14.5" y2="28.5" stroke="#2B2421" stroke-width="1"/>
        <line x1="20" y1="33" x2="25.5" y2="28.5" stroke="#2B2421" stroke-width="1"/>
      </g>
      <text x="227" y="149" text-anchor="middle" font-size="8.8" font-weight="800" fill="#2B2421">МОРДОЧКА</text>
      <text x="227" y="160" text-anchor="middle" font-size="8" fill="#625650">${fmt(34.5 * k)} × ${fmt(40.0 * k)} см</text>

      <!-- Ушко справа -->
      <g transform="translate(284, 96) scale(2.2)">
        <path d="${PATHS.ear}" fill="#EAE7E2" stroke="#2B2421" stroke-width="0.6"/>
        <path d="${PATHS.ear}" transform="translate(2.4, 2.0) scale(0.84, 0.80)" fill="none" stroke="#FFFFFF" stroke-width="0.6" stroke-dasharray="1.8 1.4"/>
      </g>
      <text x="319" y="142" text-anchor="middle" font-size="8.8" font-weight="800" fill="#2B2421">УШКИ (4 дет.)</text>
      <text x="319" y="153" text-anchor="middle" font-size="8" fill="#625650">${fmt(28.0 * k)} × ${fmt(15.2 * k)} см</text>

      <!-- Бантик внизу справа -->
      <g transform="translate(288, 160) scale(1.75)">
        <path d="${PATHS.bowTails}" fill="#FBEBED" stroke="#2B2421" stroke-width="0.65"/>
        <path d="${PATHS.bowWings}" fill="#FBEBED" stroke="#2B2421" stroke-width="0.65"/>
        <rect x="14" y="5.8" width="4" height="8.4" fill="#FBEBED" stroke="#2B2421" stroke-width="0.65"/>
      </g>
      <text x="218" y="185" text-anchor="middle" font-size="8.8" font-weight="800" fill="#2B2421">БАНТИК</text>
      <text x="218" y="196" text-anchor="middle" font-size="8" fill="#625650">${fmt(27.0 * k)} × ${fmt(13.5 * k)} см</text>

      <!-- Подпись снизу -->
      <text x="14" y="198" font-size="8.2" font-weight="700" fill="#8C7E76">Масштаб PDF: 100% (A4) · Контрольный квадрат 5×5 см внутри</text>
    `;
  }

  // Отрисовка списка материалов под выбранный размер
  function renderMaterials(cfg) {
    const list = document.getElementById('materials-list');
    const badge = document.getElementById('materials-size-badge');
    if (badge) badge.textContent = `Размер ${cfg.id} (${cfg.heightCm} см)`;
    if (!list) return;

    list.innerHTML = cfg.materials
      .map((item) => {
        const checked = Boolean(state.materials[item.id]);
        return `
          <li class="check-item${checked ? ' is-checked' : ''}">
            <label>
              <input type="checkbox" data-mat-id="${item.id}" ${checked ? 'checked' : ''} />
              <span>
                <span class="check-title">${item.name}</span>
                <span class="check-amount">${item.amount}</span>
              </span>
            </label>
          </li>
        `;
      })
      .join('');

    list.querySelectorAll('input[data-mat-id]').forEach((input) => {
      input.addEventListener('change', () => {
        state.materials[input.dataset.matId] = input.checked;
        input.closest('.check-item').classList.toggle('is-checked', input.checked);
        saveState(state);
        updateProgressUI();
      });
    });
  }

  // Обновление всей панели размера
  function setActiveSize(sizeId) {
    const cfg = SIZES[sizeId] || SIZES.M;
    state.size = cfg.id;
    saveState(state);

    // Кнопки-карточки размеров
    document.querySelectorAll('.size-card[data-size]').forEach((btn) => {
      const isAct = btn.dataset.size === cfg.id;
      btn.classList.toggle('is-active', isAct);
      btn.setAttribute('aria-pressed', String(isAct));
    });

    // Подсветка в библиотеке PDF
    document.querySelectorAll('.pdf-tile[data-pdf-size]').forEach((tile) => {
      tile.classList.toggle('is-current', tile.dataset.pdfSize === cfg.id);
    });

    // Детали выбранного размера
    const setText = (id, text) => {
      const el = document.getElementById(id);
      if (el) el.textContent = text;
    };

    setText('detail-title', cfg.title);
    setText('detail-subtitle', cfg.subtitle);
    setText('kpi-dims', `${cfg.heightCm} × ${fmt(cfg.widthCm)} см`);
    setText('kpi-seam', cfg.seamText);
    setText('kpi-sheets', cfg.sheetsText);
    setText('kpi-time', cfg.timeText);
    setText('detail-tip-title', cfg.specialTipTitle);
    setText('detail-tip-text', cfg.specialTipText);
    setText('pattern-board-title', `Выкройка размера ${cfg.id} (${cfg.heightCm} × ${fmt(cfg.widthCm)} см)`);
    setText('pattern-board-sub', cfg.tiling.label);

    const downloadBtn = document.getElementById('detail-pdf-btn');
    if (downloadBtn) {
      downloadBtn.href = cfg.pdfUrl;
      downloadBtn.setAttribute('download', cfg.pdfUrl.split('/').pop());
      downloadBtn.textContent = cfg.pdfLabel;
    }

    const patternBtn = document.getElementById('pattern-pdf-btn');
    if (patternBtn) {
      patternBtn.href = cfg.pdfUrl;
      patternBtn.setAttribute('download', cfg.pdfUrl.split('/').pop());
    }

    // Размеры деталей в см
    const dimsList = document.getElementById('piece-dims-list');
    if (dimsList) {
      const pieces = computePieceMetrics(cfg.heightCm);
      dimsList.innerHTML = pieces
        .map(
          (p) => `
          <div class="piece-dim-row">
            <div>
              <div class="piece-dim-name">${p.name}</div>
              <div class="piece-dim-note">${p.note}</div>
            </div>
            <div class="piece-dim-size">${p.size}</div>
          </div>
        `
        )
        .join('') +
        `
          <div class="piece-dim-row">
            <div>
              <div class="piece-dim-name">Бантик из ткани (прямоугольник)</div>
              <div class="piece-dim-note">С припусками, если шьёте объёмный тканевый бант</div>
            </div>
            <div class="piece-dim-size">${cfg.bowRect}</div>
          </div>
        `;
    }

    renderScaleStage(cfg.id);
    renderPatternPreview(cfg);
    renderMaterials(cfg);
    updateProgressUI();
  }

  // Прогресс шагов пошива и материалов
  function initSteps() {
    const cards = document.querySelectorAll('.step-card[data-step-id]');
    cards.forEach((card) => {
      const id = card.dataset.stepId;
      const btn = card.querySelector('.step-check-btn');
      const apply = (done) => {
        card.classList.toggle('is-done', done);
        if (btn) {
          btn.setAttribute('aria-pressed', String(done));
          btn.textContent = done ? '✓ Готово' : 'Отметить шаг';
        }
      };
      apply(Boolean(state.steps[id]));
      if (btn) {
        btn.addEventListener('click', () => {
          const next = !Boolean(state.steps[id]);
          state.steps[id] = next;
          apply(next);
          saveState(state);
          updateProgressUI();
        });
      }
    });
  }

  function updateProgressUI() {
    const stepCards = document.querySelectorAll('.step-card[data-step-id]');
    const totalSteps = stepCards.length;
    let doneSteps = 0;
    stepCards.forEach((c) => {
      if (state.steps[c.dataset.stepId]) doneSteps++;
    });

    const pct = totalSteps ? Math.round((doneSteps / totalSteps) * 100) : 0;

    const headerText = document.getElementById('header-progress-text');
    const headerPill = document.getElementById('header-progress');
    if (headerText) headerText.textContent = `${pct}%`;
    if (headerPill) headerPill.classList.toggle('is-done', pct === 100);

    const barFill = document.getElementById('steps-progress-fill');
    const barCount = document.getElementById('steps-progress-count');
    if (barFill) barFill.style.width = `${pct}%`;
    if (barCount) barCount.textContent = `${doneSteps} из ${totalSteps} шагов (${pct}%)`;
  }

  function initControls() {
    document.querySelectorAll('.size-card[data-size]').forEach((btn) => {
      btn.addEventListener('click', () => setActiveSize(btn.dataset.size));
    });

    const resetBtn = document.getElementById('reset-progress-btn');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        state.materials = {};
        state.steps = {};
        saveState(state);
        document.querySelectorAll('.step-card[data-step-id]').forEach((card) => {
          card.classList.remove('is-done');
          const b = card.querySelector('.step-check-btn');
          if (b) {
            b.setAttribute('aria-pressed', 'false');
            b.textContent = 'Отметить шаг';
          }
        });
        renderMaterials(SIZES[state.size]);
        updateProgressUI();
      });
    }

    const printBtn = document.getElementById('print-guide-btn');
    if (printBtn) {
      printBtn.addEventListener('click', () => window.print());
    }

    const verEl = document.getElementById('app-version');
    if (verEl) verEl.textContent = `v${APP_VERSION}`;
  }

  document.addEventListener('DOMContentLoaded', () => {
    initControls();
    initSteps();
    setActiveSize(state.size);
  });
})();
