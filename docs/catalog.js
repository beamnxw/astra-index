/* The catalog and editorial collections are maintained here. See ../README.md. */
const CATALOG = {
  github: 'https://github.com/beamnxw/astra-index',
  aliases: { 'work-petergostev-322476': 'parkour' },
  categories: {
    engineering: 'Engineering', solo: 'Solo Companies', teams: 'AI Teams', builds: 'Builds',
    games: 'Games', motion: '3D & Motion', prompts: 'Prompts', design: 'Design Tools', official: 'Official',
  },
  featured: ['cpp-styles', 'work-linea-gt-racing-game', 'work-crystal-palace-blender-6-3', 'slopwater', 'wet-enamel', 'paris-metro', 'pocket-35'],
  collections: [
    { id: 'first-film', title: 'Your first 3D short', icon: 'cube', cover: 'cpp-skill', ids: ['cpp-styles', 'cpp-skill', 'paper-tram', 'wet-street', 'exploded-view', 'cloth-prompt', 'twelve-steps', 'wet-enamel', 'work-petergostev-134377'] },
    { id: 'solo-builds', title: 'The solo founder’s shelf', icon: 'rocket', ids: ['ref-levels', 'ref-just-ship-it', 'ref-bootstrapped-founder', 'ref-starter-story', 'ref-failory', 'ref-startups-rest'] },
    { id: 'playable', title: 'Playable games', icon: 'game', cover: 'work-linea-gt-racing-game', ids: ['slopwater', 'aftershock', 'surf', 'astra-boy'] },
    { id: 'codex-starter', title: 'Start building with Codex', icon: 'terminal', ids: ['codex-source', 'persistent', 'agents-md', 'codex-skills', 'codex-sdk'] },
    { id: 'team-playbooks', title: 'Workflows for AI teams', icon: 'group', cover: 'chrissy-review', ids: ['subagents', 'ref-agents-python', 'chrissy-review', 'ref-symphony', 'ref-langgraph', 'handoff-prompt'] },
    { id: 'design-workbench', title: 'Design workbench', icon: 'pen', ids: ['tool-60fps', 'tool-rive', 'tool-mobbin', 'tool-fontshare', 'tool-unicorn', 'tool-component-gallery', 'tool-image-fx'] },
  ],
  entries: [
    {
      id: 'cpp-styles', title: '630 styles for 3D animation', author: 'Peter Gostev', categories: ['motion'], tags: ['C++', 'Rendering', 'Codex'],
      summary: 'Six-second films, visual recipes, and editable C++ scenes for your own story.',
      source: 'https://github.com/petergpt/cpp-3d-styles', demo: 'https://cpp-3d-styles.petergostev.chatgpt.site/', code: 'https://github.com/petergpt/cpp-3d-styles',
      image: 'assets/wet-street-tram.webp', imageCredit: 'Wet streets at night · Peter Gostev',
      revealImages: ['assets/wet-street-tram.webp', 'assets/wet-street-after.webp'], added: '2026-12-11',
    },
    {
      id: 'slopwater', title: 'Slopwater', author: 'Theo Browne', categories: ['games'], tags: ['Browser', '3D', 'Indie'],
      summary: 'An underwater browser game Theo shared on Astra launch day.',
      source: 'https://x.com/theo/status/2131472985521607127', demo: 'https://games.tslop.org/slopwater/', added: '2026-12-12',
    },
    {
      id: 'persistent', title: 'Long-running tasks in Codex', author: 'OpenAI', categories: ['official'], tags: ['Codex', 'Agents', 'Persistent mode'],
      summary: 'How to enable Persistent mode and give Codex a goal for multi-step work.',
      source: 'https://learn.chatgpt.com/docs/whats-new/gpt-63-astra#app-use-persistent-mode', added: '2026-12-11',
    },
    {
      id: 'aftershock', title: 'Aftershock', author: 'Matt Shumer', categories: ['games'], tags: ['Browser', '3D', 'Indie'],
      summary: 'A game with destructible environments. The creator described it as a one-prompt build.',
      source: 'https://x.com/mattshumer_/status/2131474253505573013', demo: 'https://www.spawn.co/@mattshumer/aftershock', added: '2026-12-12',
    },
    {
      id: 'paris-metro', title: 'Paris Métro', author: 'OpenAI · Peter Vidani', categories: ['builds'], tags: ['Simulation', 'Data', 'Persistent mode'],
      summary: 'An interactive Paris Métro simulation driven by live transit data.',
      source: 'https://metro-paris-simulator.openai.chatgpt.site/', demo: 'https://metro-paris-simulator.openai.chatgpt.site/', added: '2026-12-12',
    },
    {
      id: 'sutro-baths', title: 'Sutro Baths in Blender', author: 'Sharif Shameem', categories: ['motion'], tags: ['Blender', 'History', '3D'],
      summary: 'A reconstruction of the historic San Francisco complex from archival plans and photos.',
      source: 'https://x.com/sharifshameem/status/2131470229683548483', added: '2026-12-12',
    },
    {
      id: 'pocket-35', title: 'Pocket 35', author: 'Jayden Davis', categories: ['builds'], tags: ['Web design', 'Landing page', 'Indie'],
      summary: 'A product landing page for a fictional compact film camera.',
      source: 'https://x.com/JaydenDavisNC/status/2129442062491959653', added: '2026-12-11',
    },
    {
      id: 'pen', title: 'Pen Experiment Mode', author: 'Tom Krcha · Pen', categories: ['builds'], tags: ['Web design', 'Tools', 'Agents'],
      summary: 'A design-tool workflow that turns a sketch into an interactive prototype.',
      source: 'https://studios.greatcreations.art/daily-design/reports/2026-12-11/best.html', externalLabel: 'Launch coverage', added: '2026-12-12',
    },
    {
      id: 'every', title: 'Every’s Astra field test', author: 'Every', categories: ['builds'], tags: ['Codex', '3D', 'Persistent mode'],
      summary: 'Every’s editorial test of Astra includes two builds of an interactive 3D camera.',
      source: 'https://every.to/vibe-check/gpt-6-3', alternate: 'https://news.sulat.com/2026/12/12/astra-vibe-check/', added: '2026-12-12',
    },
    {
      id: 'chrissy-review', title: '70 agents in one monorepo', author: 'Lenny’s Newsletter', categories: ['teams'], tags: ['Codex', 'Agents', 'Refactoring'],
      summary: 'A first-person account of dividing an overnight monorepo cleanup among Codex subagents.',
      source: 'https://www.lennysnewsletter.com/p/i-hated-gpt-62-gpt-63-astra-changed', demo: 'https://www.youtube.com/watch?v=L5Hz5RimWWY', demoLabel: 'Watch walkthrough', video: 'L5Hz5RimWWY', added: '2026-12-12',
    },
    {
      id: 'twelve-steps', title: 'Twelve Steps from the Sea', author: 'Peter Gostev', categories: ['motion'], tags: ['C++', 'Short film', 'Rendering'],
      summary: 'A story about returning to Hong Kong, with shot source code, camera work, and score in the repository.',
      source: 'https://github.com/petergpt/cpp-3d-styles/tree/main/films/twelve-steps-from-the-sea', code: 'https://github.com/petergpt/cpp-3d-styles/tree/main/films/twelve-steps-from-the-sea', added: '2026-12-11',
    },
    {
      id: 'parkour', title: 'WWDC24 parkour in C++', author: 'Peter Gostev', categories: ['motion'], tags: ['C++', 'Rendering', 'Camera'],
      previewVideo: 'https://video.twimg.com/amplify_video/2131487348881809411/vid/avc1/1920x2400/OR9oxrlgjmbt3ssF.mp4',
      summary: 'A camera study in full color, clay, and architectural linework.',
      demo: 'https://x.com/petergostev/status/2131487507871322476', demoLabel: 'Watch comparison',
      image: 'https://pbs.twimg.com/amplify_video_thumb/2131487348881809411/img/M7SSjOCf_Bk0um6c.jpg', imageCredit: 'Comparison still · Peter Gostev / WWDC24',
      source: 'https://github.com/petergpt/cpp-3d-styles/tree/main/films/parkour', code: 'https://github.com/petergpt/cpp-3d-styles/tree/main/films/parkour', added: '2026-12-11',
    },
    {
      id: 'cpp-skill', title: 'Code to Video (C++)', author: 'Peter Gostev', categories: ['prompts'], tags: ['C++', 'Codex', 'Skill'],
      summary: 'An agent skill for picking a style, adapting a scene, and reviewing frames before the final render.',
      image: 'assets/cpp-skill-preview.webp', imageCredit: 'The Weight of Half a Sun · Peter Gostev',
      source: 'https://github.com/petergpt/cpp-3d-styles/blob/main/skills/code-to-video-cpp/SKILL.md', added: '2026-12-11',
    },
    {
      id: 'wet-enamel', title: 'Wet enamel and brass', author: 'Peter Gostev', categories: ['engineering'], tags: ['C++', 'Materials', 'Lighting'],
      summary: 'A procedural signal-lamp study where scratches and water beads stay attached to moving metal.',
      source: 'https://github.com/petergpt/cpp-3d-styles/tree/main/examples/wet-enamel', code: 'https://github.com/petergpt/cpp-3d-styles/tree/main/examples/wet-enamel',
      image: 'assets/wet-enamel.webp', imageCredit: 'Original project still · Peter Gostev', added: '2026-12-13',
    },
    {
      id: 'paper-tram', title: 'Paper tram', author: 'GPT 6.3 Astra Atlas', categories: ['prompts'], tags: ['C++', 'Camera', 'Codex'],
      summary: 'An original prompt for an eight-second tram ride through a cardboard night scene.',
      source: 'https://github.com/petergpt/cpp-3d-styles', externalLabel: 'Technical reference',
      prompt: 'Build an 8-second 3D loop of a paper tram crossing a cardboard viaduct at night. Use matte materials, visible cut edges, warm windows and one overhead pool of light. Use the linked C++ library as a technical reference for code-driven rendering. Keep scene geometry, camera motion and timing separately editable. Show a frame first, then render the loop and include the editable source. Keep camera speed constant and make the loop seam visually continuous.', added: '2026-12-12',
    },
    {
      id: 'wet-street', title: 'A storefront in wet asphalt', author: 'GPT 6.3 Astra Atlas', categories: ['prompts'], tags: ['C++', 'Rendering', 'Codex'],
      summary: 'An original looping motion brief that tells the story through a puddle reflection.',
      image: 'assets/wet-street-after.webp', imageCredit: 'Style reference: Wet streets at night · Peter Gostev',
      source: 'https://github.com/petergpt/cpp-3d-styles', externalLabel: 'Technical reference',
      prompt: 'Make a 6-second code-rendered motion study of a rainy sidewalk at dawn. The camera sits nearly at curb height. Tell the action through the reflection of a shop window rippling across a puddle. Start with a static frame, then add one smooth camera move and subtle moving ripples. Deliver source and a preview loop, and check that the reflection moves consistently with the camera.', added: '2026-12-12',
    },
    {
      id: 'exploded-view', title: 'Exploded coffee grinder', author: 'GPT 6.3 Astra Atlas', categories: ['prompts'], tags: ['Three.js', 'Camera', 'Codex'],
      summary: 'An original product-animation prompt with an interactive view of the parts.',
      source: 'https://developers.openai.com/api/docs/guides/latest-model?model=gpt-6.3-astra', externalLabel: 'Technical reference',
      prompt: 'Build a 10-second editable Three.js animation of a hand-cranked coffee grinder. Show the assembled object, separate the parts along the assembly axis, then hold the exploded view long enough to read three unobtrusive labels. End by reassembling the grinder in reverse order. Make the assembly stage adjustable with a scrubber. Verify that the labels remain legible at mobile width.', added: '2026-12-12',
    },
    {
      id: 'launch', title: 'Introducing GPT‑6.3 Astra', author: 'OpenAI', categories: ['official'], tags: ['Release', 'Models'],
      summary: 'The official launch, with examples from engineering, video, and Persistent mode.',
      source: 'https://openai.com/index/introducing-gpt-6-3-astra/', added: '2026-12-11',
    },
    {
      id: 'api-model', title: 'GPT‑6.3 Astra in the API', author: 'OpenAI', categories: ['official'], tags: ['API', 'Documentation'],
      summary: 'Model ID, supported Responses API capabilities, and technical limits.',
      source: 'https://developers.openai.com/api/docs/models/gpt-6.3-astra', added: '2026-12-11',
    },
    {
      id: 'migration', title: 'Migrating to GPT‑6.3', author: 'OpenAI', categories: ['official'], tags: ['API', 'Codex', 'Documentation'],
      summary: 'A practical guide to moving existing workflows to GPT‑6.3 Astra.',
      source: 'https://developers.openai.com/api/docs/guides/latest-model?model=gpt-6.3-astra', added: '2026-12-11',
    },
    {
      id: 'code-generation', title: 'Code generation', author: 'OpenAI', categories: ['official'], tags: ['API', 'Codex', 'Documentation'],
      summary: 'Starting points for software engineering with Codex and the API.',
      source: 'https://developers.openai.com/api/docs/guides/code-generation', added: '2026-12-11',
    },
    {
      id: 'launch-film', title: 'The Astra launch film', author: 'OpenAI', categories: ['official'], tags: ['Video', 'Release'],
      summary: 'A short release film created with Astra and released by OpenAI.',
      source: 'https://www.youtube.com/watch?v=DqJv5m-Tr6s', demo: 'https://www.youtube.com/watch?v=DqJv5m-Tr6s', demoLabel: 'Watch film', video: 'DqJv5m-Tr6s', added: '2026-12-11',
    },
    {
      id: 'tennis', title: 'Tracking a tennis rally from video', author: 'OpenAI', categories: ['builds'], tags: ['Video', '3D', 'Data'],
      summary: 'A reconstruction of a tennis rally from visuals and the sound of racket hits.',
      source: 'https://x.com/alexmichael/status/2131470040926912810', alternate: 'https://openai.com/index/introducing-gpt-6-3-astra/', added: '2026-12-11',
    },
    {
      id: 'flowith-index', title: 'Awesome GPT‑6.3 Astra', author: 'Flowith', categories: ['builds'], tags: ['Directory', 'Tools', 'Skill'],
      summary: 'A community directory with original posts and links to projects.',
      source: 'https://github.com/flowith-ai/awesome-gpt-6.3-astra', added: '2026-12-12',
    },
    {
      id: 'jelly-squid', title: 'Jelly Squid', author: 'vib3coded', categories: ['motion'], tags: ['3D', 'Simulation', 'Rendering'],
      summary: 'A 3D experiment in the squash and stretch of a jelly squid.',
      source: 'https://x.com/vib3coded/status/2129359644329910463', added: '2026-12-11',
    },
    {
      id: 'afterlight', title: 'Afterlight', author: 'Thomas Ricouard', categories: ['builds'], tags: ['Three.js', 'Lighting', 'Persistent mode'],
      summary: 'An explorable pool hall that grew out of a browser lighting experiment.',
      source: 'https://x.com/Dimillian/status/2131676819099361417', alternate: 'https://aistify.com/gpt-6-3-astra-afterlight-3d-pool-browser-demo/', demo: 'https://afterlight-piscine-des-ormes.openai.chatgpt.site/', demoLabel: 'Explore the scene', added: '2026-12-12',
    },
    {
      id: 'surf', title: 'Browser surfing game', author: 'Aunicall Ward', categories: ['games'], tags: ['Browser', '3D', 'Indie'],
      summary: 'A browser surfing game shared by its creator on Astra launch weekend.',
      source: 'https://x.com/aunicall_ward/status/2131701381224653288', alternate: 'https://www.bestxbuilds.com/', demo: 'https://naphop.online/play/surf', added: '2026-12-12',
    },
    {
      id: 'snow-globe', title: 'Interactive snow globe', author: 'HappyWan AI', categories: ['builds'], tags: ['Web design', '3D', 'Codex'],
      summary: 'A creator walkthrough of a scroll-driven website made with GPT‑6.3 Astra and Nano Banana 3.',
      source: 'https://www.youtube.com/watch?v=g9_NhUwNmU8', video: 'g9_NhUwNmU8', added: '2026-12-12',
    },
    {
      id: 'void-explorer', title: 'Building Void Explorer', author: 'OpenAI Developers', categories: ['games'], tags: ['Procedural generation', 'Codex', 'Astra family'],
      summary: 'A developer walkthrough of using Codex and the Astra family to build a procedural space exploration game.',
      source: 'https://developers.openai.com/blog/how-to-build-games-with-astra', added: '2026-12-12',
    },
    {
      id: 'engineering-drawings', title: 'Astra at work', author: 'OpenAI', categories: ['official'], tags: ['CAD', 'Data', 'Video'],
      summary: 'A set of official demos spanning technical drawings and an interactive shipment dashboard.',
      source: 'https://www.youtube.com/watch?v=jgPRijtENYI', video: 'jgPRijtENYI', added: '2026-12-12',
    },
    {
      id: 'codex-source', title: 'Codex CLI', author: 'OpenAI', categories: ['official'], tags: ['Codex', 'Terminal', 'Open source'],
      summary: 'The open-source terminal coding agent, with installation instructions and examples.',
      source: 'https://github.com/openai/codex', code: 'https://github.com/openai/codex', externalLabel: 'Open repository', added: '2026-12-12',
    },
    {
      id: 'codex-skills', title: 'Codex skills catalog', author: 'OpenAI', categories: ['official'], tags: ['Codex', 'Skill', 'Open source'],
      summary: 'Installable instructions and workflows for tasks Codex can repeat across projects.',
      source: 'https://github.com/openai/skills', code: 'https://github.com/openai/skills', externalLabel: 'Browse skills', added: '2026-12-12',
    },
    {
      id: 'subagents', title: 'Codex subagents', author: 'OpenAI', categories: ['teams'], tags: ['Codex', 'Agents', 'Documentation'],
      summary: 'Official guidance on delegating bounded tasks and collecting results from subagents.',
      source: 'https://learn.chatgpt.com/docs/agent-configuration/subagents', added: '2026-12-12',
    },
    {
      id: 'agents-md', title: 'Repository instructions with AGENTS.md', author: 'OpenAI', categories: ['official'], tags: ['Codex', 'Documentation', 'Workflows'],
      summary: 'How to give Codex project-specific conventions, commands, and constraints.',
      source: 'https://learn.chatgpt.com/docs/agent-configuration/agents-md', added: '2026-12-12',
    },
    {
      id: 'codex-sdk', title: 'Codex SDK', author: 'OpenAI', categories: ['official'], tags: ['Codex', 'API', 'Documentation'],
      summary: 'Reference for incorporating Codex sessions into development tools and workflows.',
      source: 'https://learn.chatgpt.com/docs/codex-sdk', added: '2026-12-12',
    },
    {
      id: 'skills-playbook', title: 'Rethinking skills and prompts for Astra', author: 'OpenAI Developers', categories: ['prompts'], tags: ['Codex', 'Skill', 'Astra family'],
      summary: 'A practical guide to giving an Astra-family model the right skill instructions and context.',
      source: 'https://developers.openai.com/blog/rethinking-skills-and-prompts-for-gpt-6-astra', added: '2026-12-12',
    },
    {
      id: 'handoff-prompt', title: 'A clean engineering handoff', author: 'GPT 6.3 Astra Atlas', categories: ['prompts'], tags: ['Codex', 'Workflows', 'Testing'],
      summary: 'A reusable brief for breaking down an engineering change and keeping the handoff verifiable.',
      source: 'https://learn.chatgpt.com/docs/agent-configuration/agents-md', externalLabel: 'Workflow reference',
      prompt: 'Read the repository instructions and inspect the feature entry point. Map the user-visible behavior, dependencies, and checks that prove the change works. Implement the smallest complete change. Run the relevant checks and hand off the affected paths, verification results, and anything a reviewer still needs to validate. Keep proposed follow-ups separate from this change.', added: '2026-12-12',
    },
    {
      id: 'cloth-prompt', title: 'Kinetic cloth study', author: 'GPT 6.3 Astra Atlas', categories: ['prompts'], tags: ['Blender', 'Lighting', 'Codex'],
      summary: 'A direction brief for a looping product shot with cloth, controlled lighting, and editable timing.',
      source: 'https://developers.openai.com/api/docs/guides/latest-model?model=gpt-6.3-astra', externalLabel: 'Technical reference',
      prompt: 'Create a 7-second Blender motion study of an ivory fabric banner floating around a brushed aluminum object. Use one side light and a dark matte stage. Animate a single fold through the frame, keep the product silhouette legible, and make the first and last frames match. Deliver the editable scene and a short preview. Include the frame range and camera settings so I can make a second take.', added: '2026-12-12',
    },
    {
      id: 'astra-comparisons', title: 'Astra scene comparisons', author: 'Dataelement', categories: ['motion'], tags: ['3D', 'Directory', 'Comparison'],
      summary: 'Side-by-side scene studies, short clips, and links back to the people who made them.',
      source: 'https://github.com/dataelement/awesome-gpt-6.3-astra', added: '2026-12-12',
    },
    {
      id: 'astra-boy', title: 'Astra Boy', author: 'fal', categories: ['games'], tags: ['Three.js', 'Blender', 'MCP'],
      summary: 'A game-development demo that combines concept art, Blender rigging, and a Three.js scene.',
      source: 'https://www.youtube.com/watch?v=9Po8TjqUbg8', video: '9Po8TjqUbg8', demo: 'https://astraboy-sky-circuit.vercel.app/', added: '2026-12-12',
    },
    {
      id: 'build-skills', title: 'Build a reusable agent skill', author: 'OpenAI', categories: ['official'], tags: ['Codex', 'Skill', 'Documentation'],
      summary: 'How to turn a repeatable workflow into skill instructions, supporting references, and scripts.',
      source: 'https://learn.chatgpt.com/docs/build-skills', added: '2026-12-12',
    },
  ],
};

const communityCatalog = typeof module !== 'undefined' ? require('./community.js') : COMMUNITY;
const extraResources = typeof module !== 'undefined' ? require('./resources.js') : EXTRA_RESOURCES;
const recommendedOrder = new Map([
  'slopwater', 'paris-metro', 'work-petergostev-134377', 'work-theadnaankhan-056318', 'sutro-baths', 'chrissy-review',
  'work-meow2149-625900', 'paper-tram', 'pocket-35', 'work-linea-gt-racing-game', 'work-crystal-palace-blender-6-3', 'cpp-skill', 'aftershock',
  'persistent', 'exploded-view', 'launch-film', 'twelve-steps', 'parkour',
  'wet-street', 'wet-enamel', 'cpp-styles', 'ref-levels', 'tool-rive', 'work-dwhitedesign-700018',
].map((id, index) => [id, index]));
const library = CATALOG.entries.map(entry => ({ ...communityCatalog.media[entry.id], ...entry }))
  .concat(communityCatalog.additions.filter(entry => !Object.hasOwn(CATALOG.aliases, entry.id)), extraResources);

// Keep the opening selection, then spread each section evenly through the feed.
const openingSize = recommendedOrder.size;
for (const section of Object.keys(CATALOG.categories)) {
  const remaining = library.filter(entry => entry.categories[0] === section && !recommendedOrder.has(entry.id));
  remaining.forEach((entry, i) => recommendedOrder.set(entry.id, openingSize + (i + 0.5) / remaining.length));
}
CATALOG.entries = library.sort((a, b) => recommendedOrder.get(a.id) - recommendedOrder.get(b.id));

if (typeof module !== 'undefined') module.exports = CATALOG;
