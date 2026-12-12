/* The catalog and editorial collections are maintained here. See ../README.md. */
const CATALOG = {
  github: 'https://github.com/beamnxw/astra-index',
  categories: {
    engineering: 'Инженерия', solo: 'Соло-компании', teams: 'ИИ-команды', builds: 'Билды',
    games: 'Игры', motion: '3D и анимация', prompts: 'Промпты', official: 'Официальное',
  },
  featured: ['cpp-styles', 'slopwater', 'persistent'],
  collections: [
    { id: 'first-film', title: 'Первый 3D-ролик', icon: 'cube', ids: ['cpp-styles', 'cpp-skill', 'paper-tram', 'wet-street', 'exploded-view', 'twelve-steps'] },
    { id: 'solo-builds', title: 'Соло-билды', icon: 'rocket', ids: ['slopwater', 'aftershock', 'pocket-35', 'chrissy-review'] },
    { id: 'playable', title: 'Игры, в которые можно сыграть', icon: 'game', ids: ['slopwater', 'aftershock'] },
  ],
  entries: [
    {
      id: 'cpp-styles', title: '630 стилей 3D-анимации', author: 'Peter Gostev', categories: ['motion', 'prompts'], tags: ['C++', 'Рендер', 'Codex'],
      summary: 'Короткие фильмы, рецепты и C++ сцены, которые можно адаптировать под свой сюжет.',
      source: 'https://github.com/petergpt/cpp-3d-styles', demo: 'https://cpp-3d-styles.petergostev.chatgpt.site/', code: 'https://github.com/petergpt/cpp-3d-styles',
      image: 'assets/tram-cover.webp', imageCredit: 'Иллюстрация Astra Index', added: '2026-12-11',
    },
    {
      id: 'slopwater', title: 'Slopwater', author: 'Theo Browne', categories: ['games', 'solo'], tags: ['Браузер', '3D', 'Инди'],
      summary: 'Подводная браузерная игра с открытым демо. Автор показал её в день релиза Astra.',
      source: 'https://x.com/theo/status/2131472985521607127', demo: 'https://games.tslop.org/slopwater/', added: '2026-12-12',
    },
    {
      id: 'persistent', title: 'Долгие задачи в Codex', author: 'OpenAI', categories: ['engineering', 'teams', 'official'], tags: ['Codex', 'Агенты', 'Persistent mode'],
      summary: 'Как включить Persistent mode и задать цель для многошаговой работы.',
      source: 'https://learn.chatgpt.com/docs/whats-new/gpt-63-astra#app-use-persistent-mode', added: '2026-12-11',
    },
    {
      id: 'aftershock', title: 'Aftershock', author: 'Matt Shumer', categories: ['games', 'solo'], tags: ['Браузер', '3D', 'Инди'],
      summary: 'Игровая песочница с разрушаемым окружением. Автор описал её как результат одного запроса.',
      source: 'https://x.com/mattshumer_/status/2131474253505573013', demo: 'https://www.spawn.co/@mattshumer/aftershock', added: '2026-12-12',
    },
    {
      id: 'paris-metro', title: 'Paris Métro', author: 'OpenAI · Peter Vidani', categories: ['builds', 'engineering'], tags: ['Симуляция', 'Данные', 'Persistent mode'],
      summary: 'Интерактивная симуляция парижского метро с данными движения поездов.',
      source: 'https://metro-paris-simulator.openai.chatgpt.site/', demo: 'https://metro-paris-simulator.openai.chatgpt.site/', added: '2026-12-12',
    },
    {
      id: 'sutro-baths', title: 'Sutro Baths в Blender', author: 'Sharif Shameem', categories: ['motion', 'builds'], tags: ['Blender', 'История', '3D'],
      summary: 'Воссоздание сан-францисского комплекса по архивным планам и фотографиям.',
      source: 'https://x.com/sharifshameem/status/2131470229683548483', added: '2026-12-12',
    },
    {
      id: 'pocket-35', title: 'Pocket 35', author: 'Jayden Davis', categories: ['builds', 'solo'], tags: ['Веб-дизайн', 'Лендинг', 'Инди'],
      summary: 'Продуктовый лендинг вымышленной компактной плёночной камеры.',
      source: 'https://x.com/JaydenDavisNC/status/2129442062491959653', added: '2026-12-11',
    },
    {
      id: 'pen', title: 'Pen Experiment Mode', author: 'Tom Krcha · Pen', categories: ['builds', 'teams'], tags: ['Веб-дизайн', 'Инструменты', 'Агенты'],
      summary: 'Режим дизайн-инструмента Pen для перехода от наброска к интерактивному макету.',
      source: 'https://studios.greatcreations.art/daily-design/reports/2026-12-11/best.html', externalLabel: 'Разбор запуска', added: '2026-12-12',
    },
    {
      id: 'every', title: 'Every тестирует Astra', author: 'Every', categories: ['teams', 'engineering'], tags: ['Codex', '3D', 'Persistent mode'],
      summary: 'Редакционный тест Astra. Один из экспериментов сравнивает две сборки интерактивной 3D-камеры.',
      source: 'https://every.to/vibe-check/gpt-6-3', alternate: 'https://news.sulat.com/2026/12/12/astra-vibe-check/', added: '2026-12-12',
    },
    {
      id: 'chrissy-review', title: '70 агентов на одном монорепозитории', author: 'Lenny’s Newsletter', categories: ['engineering', 'teams', 'solo'], tags: ['Codex', 'Агенты', 'Рефакторинг'],
      summary: 'Личный разбор работы с Codex. Автор рассказывает, как распределил ночную чистку монорепозитория между подагентами.',
      source: 'https://www.lennysnewsletter.com/p/i-hated-gpt-62-gpt-63-astra-changed', demo: 'https://www.youtube.com/watch?v=L5Hz5RimWWY', demoLabel: 'Смотреть разбор', video: 'L5Hz5RimWWY', added: '2026-12-12',
    },
    {
      id: 'twelve-steps', title: 'Twelve Steps from the Sea', author: 'Peter Gostev', categories: ['motion'], tags: ['C++', 'Короткометражка', 'Рендер'],
      summary: 'История возвращения в Гонконг. В репозитории можно изучить код кадров, камеры и партитуру.',
      source: 'https://github.com/petergpt/cpp-3d-styles#readme', code: 'https://github.com/petergpt/cpp-3d-styles/tree/main/films/twelve-steps-from-the-sea', added: '2026-12-11',
    },
    {
      id: 'parkour', title: 'Паркур из WWDC24 в C++', author: 'Peter Gostev', categories: ['motion', 'engineering'], tags: ['C++', 'Рендер', 'Камера'],
      summary: 'Демонстрация того, как одни и те же движения камеры выглядят в цвете, глине и архитектурной графике.',
      source: 'https://github.com/petergpt/cpp-3d-styles#readme', code: 'https://github.com/petergpt/cpp-3d-styles/tree/main/films/parkour', added: '2026-12-11',
    },
    {
      id: 'cpp-skill', title: 'Code to Video (C++)', author: 'Peter Gostev', categories: ['prompts', 'engineering'], tags: ['C++', 'Codex', 'Скилл'],
      summary: 'Инструкция для агента по выбору стиля, адаптации сцены и проверке кадров перед финальным рендером.',
      source: 'https://github.com/petergpt/cpp-3d-styles/blob/main/skills/code-to-video-cpp/SKILL.md', added: '2026-12-11',
    },
    {
      id: 'paper-tram', title: 'Бумажный трамвай', author: 'Astra Index', categories: ['prompts', 'motion'], tags: ['C++', 'Камера', 'Codex'],
      summary: 'Редакционный бриф на восьмисекундный проезд через ночной макет из картона.',
      source: 'https://github.com/petergpt/cpp-3d-styles', externalLabel: 'Референс техники', image: 'assets/tram-cover.webp', imageCredit: 'Концепт обложки · Astra Index',
      prompt: 'Build an 8-second 3D loop of a paper tram crossing a cardboard viaduct at night. Use matte materials, visible cut edges, warm windows and one overhead pool of light. Use the linked C++ library as a technical reference for code-driven rendering. Keep scene geometry, camera motion and timing separately editable. Show a frame first, then render the loop and include the editable source. Keep camera speed constant and make the loop seam visually continuous.', added: '2026-12-12',
    },
    {
      id: 'wet-street', title: 'Витрина в мокром асфальте', author: 'Astra Index', categories: ['prompts', 'motion'], tags: ['C++', 'Рендер', 'Codex'],
      summary: 'Редакционный бриф на луп, в котором главный объект виден в отражении.',
      source: 'https://github.com/petergpt/cpp-3d-styles', externalLabel: 'Референс техники',
      prompt: 'Make a 6-second code-rendered motion study of a rainy sidewalk at dawn. The camera sits nearly at curb height. Tell the action through the reflection of a shop window rippling across a puddle. Start with a static frame, then add one smooth camera move and subtle moving ripples. Deliver source and a preview loop, and check that the reflection moves consistently with the camera.', added: '2026-12-12',
    },
    {
      id: 'exploded-view', title: 'Взрыв-схема кофемолки', author: 'Astra Index', categories: ['prompts', 'motion'], tags: ['Three.js', 'Камера', 'Codex'],
      summary: 'Редакционный бриф на продуктовую анимацию с паузой для чтения деталей.',
      source: 'https://developers.openai.com/api/docs/guides/latest-model?model=gpt-6.3-astra', externalLabel: 'Референс техники',
      prompt: 'Build a 10-second editable Three.js animation of a hand-cranked coffee grinder. Show the assembled object, separate the parts along the assembly axis, then hold the exploded view long enough to read three unobtrusive labels. End by reassembling the grinder in reverse order. Make the assembly stage adjustable with a scrubber. Verify that the labels remain legible at mobile width.', added: '2026-12-12',
    },
    {
      id: 'launch', title: 'Представляем GPT‑6.3 Astra', author: 'OpenAI', categories: ['official'], tags: ['Релиз', 'Модели'],
      summary: 'Официальный анонс с примерами инженерии, видео и работы в Persistent mode.',
      source: 'https://openai.com/index/introducing-gpt-6-3-astra/', added: '2026-12-11',
    },
    {
      id: 'api-model', title: 'GPT‑6.3 Astra в API', author: 'OpenAI', categories: ['official', 'engineering'], tags: ['API', 'Документация'],
      summary: 'Идентификатор модели, возможности Responses API и актуальные технические ограничения.',
      source: 'https://developers.openai.com/api/docs/models/gpt-6.3-astra', added: '2026-12-11',
    },
    {
      id: 'migration', title: 'Переход на GPT‑6.3', author: 'OpenAI', categories: ['official', 'engineering'], tags: ['API', 'Codex', 'Документация'],
      summary: 'Практическое руководство по переносу существующих сценариев на новую модель.',
      source: 'https://developers.openai.com/api/docs/guides/latest-model?model=gpt-6.3-astra', added: '2026-12-11',
    },
    {
      id: 'code-generation', title: 'Генерация кода', author: 'OpenAI', categories: ['official', 'engineering'], tags: ['API', 'Codex', 'Документация'],
      summary: 'Точки входа для автоматизации разработки через Codex и API.',
      source: 'https://developers.openai.com/api/docs/guides/code-generation', added: '2026-12-11',
    },
    {
      id: 'launch-film', title: 'Релизный ролик Astra', author: 'OpenAI', categories: ['motion', 'official'], tags: ['Видео', 'Релиз'],
      summary: 'Короткий фильм из релизных материалов OpenAI, созданный с помощью Astra.',
      source: 'https://www.youtube.com/watch?v=DqJv5m-Tr6s', demo: 'https://www.youtube.com/watch?v=DqJv5m-Tr6s', demoLabel: 'Смотреть ролик', video: 'DqJv5m-Tr6s', added: '2026-12-11',
    },
    {
      id: 'tennis', title: 'Траектория мяча из видео', author: 'OpenAI', categories: ['engineering', 'motion', 'builds'], tags: ['Видео', '3D', 'Данные'],
      summary: 'Демонстрация реконструкции теннисного розыгрыша по изображению и звуку ударов.',
      source: 'https://openai.com/index/introducing-gpt-6-3-astra/', added: '2026-12-11',
    },
    {
      id: 'flowith-index', title: 'Awesome GPT‑6.3 Astra', author: 'Flowith', categories: ['builds', 'teams'], tags: ['Каталог', 'Инструменты', 'Скилл'],
      summary: 'Открытая подборка работ из сообщества с исходными публикациями и ссылками на результаты.',
      source: 'https://github.com/flowith-ai/awesome-gpt-6.3-astra', added: '2026-12-12',
    },
    {
      id: 'jelly-squid', title: 'Jelly Squid', author: 'vib3coded', categories: ['motion', 'builds'], tags: ['3D', 'Симуляция', 'Рендер'],
      summary: 'Эксперимент автора с упругим движением желейного кальмара в 3D.',
      source: 'https://x.com/vib3coded/status/2129359644329910463', added: '2026-12-11',
    },
  ],
};

if (typeof module !== 'undefined') module.exports = CATALOG;
