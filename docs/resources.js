// Design tools, founder resources, engineering references and creator projects.
const EXTRA_RESOURCES = [
  {
    "id": "tool-60fps",
    "title": "60fps",
    "author": "60fps",
    "source": "https://60fps.design/",
    "categories": [
      "design"
    ],
    "tags": [
      "Motion",
      "UI references"
    ],
    "summary": "Frame-by-frame interface motion references from iOS apps, grouped by interaction and component.",
    "externalLabel": "Open resource",
    "added": "2026-12-13"
  },
  {
    "id": "tool-rive",
    "title": "Rive",
    "author": "Rive",
    "source": "https://rive.app/",
    "categories": [
      "design"
    ],
    "tags": [
      "Motion",
      "State machines"
    ],
    "summary": "Build interactive graphics with timelines and state machines, then ship them through Rive runtimes.",
    "externalLabel": "Open resource",
    "added": "2026-12-13",
    "siteIcon": "https://rive.app/favicon.ico"
  },
  {
    "id": "tool-mobbin",
    "title": "Mobbin",
    "author": "Mobbin",
    "source": "https://mobbin.com/",
    "categories": [
      "design"
    ],
    "tags": [
      "Mobile",
      "UI references"
    ],
    "summary": "Browse interface screenshots and flows from shipped mobile and web products.",
    "externalLabel": "Open resource",
    "added": "2026-12-13",
    "siteIcon": "https://mobbin.com/mobbin-marketing-pages/images/favicon.svg"
  },
  {
    "id": "tool-fontshare",
    "title": "Fontshare",
    "author": "Indian Type Foundry",
    "source": "https://www.fontshare.com/",
    "categories": [
      "design"
    ],
    "tags": [
      "Typography",
      "Fonts"
    ],
    "summary": "A type catalogue from Indian Type Foundry with specimens and downloadable font families.",
    "externalLabel": "Open resource",
    "added": "2026-12-13",
    "siteIcon": "https://www.fontshare.com/static/favicon.png"
  },
  {
    "id": "tool-unicorn",
    "title": "Unicorn Studio",
    "author": "Unicorn Studio",
    "source": "https://www.unicorn.studio/",
    "categories": [
      "design"
    ],
    "tags": [
      "WebGL",
      "Motion"
    ],
    "summary": "A visual editor for interactive WebGL scenes that can be embedded in websites.",
    "externalLabel": "Open resource",
    "added": "2026-12-13",
    "siteIcon": "https://www.unicorn.studio/favicon.png"
  },
  {
    "id": "tool-component-gallery",
    "title": "The Component Gallery",
    "author": "The Component Gallery",
    "source": "https://component.gallery/",
    "categories": [
      "design"
    ],
    "tags": [
      "Design systems",
      "UI references"
    ],
    "summary": "Look up components by interaction pattern and compare how existing design systems implement them.",
    "externalLabel": "Open resource",
    "added": "2026-12-13",
    "siteIcon": "https://component.gallery/favicon.svg"
  },
  {
    "id": "tool-image-fx",
    "title": "Image FX",
    "author": "Libraries.dev",
    "source": "https://libraries.dev/image",
    "categories": [
      "design"
    ],
    "tags": [
      "React",
      "WebGL"
    ],
    "summary": "The pixel-mosaic reveal used in GPT 6.3 Astra Atlas, with React setup instructions and shader presets.",
    "externalLabel": "Open resource",
    "added": "2026-12-13",
    "siteIcon": "https://libraries.dev/assets/favicon.svg"
  },
  {
    "id": "tool-shadergradient",
    "title": "ShaderGradient",
    "author": "ShaderGradient",
    "source": "https://shadergradient.co/",
    "categories": [
      "design"
    ],
    "tags": [
      "Shaders",
      "Motion"
    ],
    "summary": "An interactive editor for animated gradient shaders, with options for embedding the result.",
    "externalLabel": "Open resource",
    "added": "2026-12-13"
  },
  {
    "id": "tool-lottie",
    "title": "LottieFiles",
    "author": "LottieFiles",
    "source": "https://lottiefiles.com/",
    "categories": [
      "design"
    ],
    "tags": [
      "Motion",
      "Vector animation"
    ],
    "summary": "Browse and test lightweight vector animations before integrating them into a website or app.",
    "externalLabel": "Open resource",
    "added": "2026-12-13",
    "siteIcon": "https://lottiefiles.com/icons/icon-192.png"
  },
  {
    "id": "tool-uiverse",
    "title": "Uiverse",
    "author": "Uiverse community",
    "source": "https://uiverse.io/",
    "categories": [
      "design"
    ],
    "tags": [
      "CSS",
      "Components"
    ],
    "summary": "Community-made interface components with source code for controls, loaders, forms, and other small UI elements.",
    "externalLabel": "Open resource",
    "added": "2026-12-13"
  },
  {
    "id": "tool-iconoir",
    "title": "Iconoir",
    "author": "Iconoir",
    "source": "https://iconoir.com/",
    "categories": [
      "design"
    ],
    "tags": [
      "Icons",
      "SVG"
    ],
    "summary": "An open-source icon set with a consistent line weight and packages for several UI frameworks.",
    "externalLabel": "Open resource",
    "added": "2026-12-13",
    "siteIcon": "https://iconoir.com/favicon.png"
  },
  {
    "id": "tool-uncut",
    "title": "UNCUT.wtf",
    "author": "UNCUT.wtf",
    "source": "https://uncut.wtf/",
    "categories": [
      "design"
    ],
    "tags": [
      "Typography",
      "Fonts"
    ],
    "summary": "A catalogue of contemporary type families available for commercial use.",
    "externalLabel": "Open resource",
    "added": "2026-12-13"
  },
  {
    "id": "tool-type-scale",
    "title": "Type Scale",
    "author": "Type Scale",
    "source": "https://typescale.com/",
    "categories": [
      "design"
    ],
    "tags": [
      "Typography",
      "Design systems"
    ],
    "summary": "Compare modular type scales and preview the relationship between body text and headings.",
    "externalLabel": "Open resource",
    "added": "2026-12-13",
    "siteIcon": "https://typescale.com/wp-content/themes/typescale/favicon/favicon-32x32.png?ver=1.2.49"
  },
  {
    "id": "tool-realtime-colors",
    "title": "Realtime Colors",
    "author": "Realtime Colors",
    "source": "https://www.realtimecolors.com/",
    "categories": [
      "design"
    ],
    "tags": [
      "Color",
      "Typography"
    ],
    "summary": "Try a palette and type pairing on a representative website before exporting your choices.",
    "externalLabel": "Open resource",
    "added": "2026-12-13",
    "siteIcon": "https://www.realtimecolors.com/favicon.png"
  },
  {
    "id": "tool-cosmos",
    "title": "Cosmos",
    "author": "Cosmos",
    "source": "https://www.cosmos.so/",
    "categories": [
      "design"
    ],
    "tags": [
      "Visual research",
      "Moodboards"
    ],
    "summary": "Collect visual references and explore related images with a source-aware image search.",
    "externalLabel": "Open resource",
    "added": "2026-12-13",
    "siteIcon": "https://www.cosmos.so/apple-icon.png?apple-icon.2e21fxh1087ib.png"
  },
  {
    "id": "tool-landing-love",
    "title": "Landing Love",
    "author": "Landing Love",
    "source": "https://www.landing.love/",
    "categories": [
      "design"
    ],
    "tags": [
      "Landing pages",
      "Motion"
    ],
    "summary": "Study published landing pages by interaction, page type, and visual style.",
    "externalLabel": "Open resource",
    "added": "2026-12-13"
  },
  {
    "id": "tool-landbook",
    "title": "Land-book",
    "author": "Land-book",
    "source": "https://land-book.com/",
    "categories": [
      "design"
    ],
    "tags": [
      "Landing pages",
      "UI references"
    ],
    "summary": "Landing-page references grouped by industry and style, with searchable website examples.",
    "externalLabel": "Open resource",
    "added": "2026-12-13"
  },
  {
    "id": "tool-footers",
    "title": "Footer",
    "author": "Footer.design",
    "source": "https://www.footer.design/",
    "categories": [
      "design"
    ],
    "tags": [
      "UI references",
      "Layout"
    ],
    "summary": "A focused gallery of website footers, with filters for typography, layouts, and motion.",
    "externalLabel": "Open resource",
    "added": "2026-12-13"
  },
  {
    "id": "tool-font-in-logo",
    "title": "Font In Logo",
    "author": "Font In Logo",
    "source": "https://www.fontinlogo.com/",
    "categories": [
      "design"
    ],
    "tags": [
      "Typography",
      "Branding"
    ],
    "summary": "Look up typefaces used in brand marks, with a separate collection of source-checked matches.",
    "externalLabel": "Open resource",
    "added": "2026-12-13",
    "siteIcon": "https://www.fontinlogo.com/images/favicon.png"
  },
  {
    "id": "tool-motionsites",
    "title": "MotionSites",
    "author": "MotionSites",
    "source": "https://motionsites.ai/",
    "categories": [
      "design"
    ],
    "tags": [
      "Motion",
      "Prompts"
    ],
    "summary": "A collection of scroll-driven website templates and creative development prompts.",
    "externalLabel": "Open resource",
    "added": "2026-12-13",
    "siteIcon": "https://motionsites.ai/favicon.png?v=2"
  },
  {
    "id": "tool-gsap",
    "title": "GSAP documentation",
    "author": "GSAP",
    "source": "https://gsap.com/docs/v3/",
    "categories": [
      "design"
    ],
    "tags": [
      "JavaScript",
      "Motion"
    ],
    "summary": "Timeline, easing, and scroll-animation references for building interactions in JavaScript.",
    "externalLabel": "Open resource",
    "added": "2026-12-13",
    "siteIcon": "https://gsap.com/favicon-32x32.png"
  },
  {
    "id": "tool-motion",
    "title": "Motion documentation",
    "author": "Motion",
    "source": "https://motion.dev/docs",
    "categories": [
      "design"
    ],
    "tags": [
      "React",
      "Motion"
    ],
    "summary": "Examples and APIs for gesture, layout, and scroll animations in React and JavaScript.",
    "externalLabel": "Open resource",
    "added": "2026-12-13",
    "siteIcon": "https://motion.dev/favicon.svg"
  },
  {
    "id": "tool-three",
    "title": "Three.js documentation",
    "author": "Three.js contributors",
    "source": "https://threejs.org/docs/",
    "categories": [
      "design"
    ],
    "tags": [
      "3D",
      "WebGL"
    ],
    "summary": "Reference for cameras, scene graphs, materials, and GPU rendering while building browser-based 3D.",
    "externalLabel": "Open resource",
    "added": "2026-12-13",
    "siteIcon": "https://threejs.org/files/favicon_white.ico"
  },
  {
    "id": "tool-blender",
    "title": "Blender Manual",
    "author": "Blender Foundation",
    "source": "https://docs.blender.org/manual/en/latest/",
    "categories": [
      "design"
    ],
    "tags": [
      "3D",
      "Rendering"
    ],
    "summary": "The reference manual for modeling, animation, geometry nodes, rendering, and compositing.",
    "externalLabel": "Open resource",
    "added": "2026-12-13",
    "siteIcon": "https://docs.blender.org/manual/en/latest/_static/favicon.png"
  },
  {
    "id": "tool-easings",
    "title": "Easing Functions",
    "author": "Andrey Sitnik and Ivan Solovev",
    "source": "https://easings.net/",
    "categories": [
      "design"
    ],
    "tags": [
      "Motion",
      "CSS"
    ],
    "summary": "Compare how easing curves affect speed and copy the corresponding web animation values.",
    "externalLabel": "Open resource",
    "added": "2026-12-13",
    "siteIcon": "https://easings.net/96.8aa68ac4.png"
  },
  {
    "id": "tool-fffuel",
    "title": "fffuel",
    "author": "fffuel",
    "source": "https://www.fffuel.co/",
    "categories": [
      "design"
    ],
    "tags": [
      "SVG",
      "Textures"
    ],
    "summary": "A collection of browser tools for patterns, procedural textures, gradients, and SVG shapes.",
    "externalLabel": "Open resource",
    "added": "2026-12-13",
    "siteIcon": "https://www.fffuel.co/images/favicon/favicon.svg"
  },
  {
    "id": "work-rvm0n-692831",
    "title": "A piano composition with a web player",
    "author": "@rvm0n_",
    "categories": [
      "builds"
    ],
    "tags": [
      "Astra",
      "Audio",
      "Music"
    ],
    "summary": "An original piano piece with a web player linked in the creator’s post.",
    "source": "https://x.com/rvm0n_/status/2131476626332692831",
    "added": "2026-12-13",
    "image": "https://pbs.twimg.com/amplify_video_thumb/2131475448202772480/img/AemPn5iWAM6JYrfe.jpg",
    "imageCredit": "Creator preview · @rvm0n_",
    "previewVideo": "https://video.twimg.com/amplify_video/2131475448202772480/vid/avc1/3840x2160/coyk3h3gkJ52qxC0.mp4",
    "demo": "https://lumakeys.app"
  },
  {
    "id": "work-finiyang-624361",
    "title": "Navigator Station",
    "author": "@FiniYang",
    "categories": [
      "games"
    ],
    "tags": [
      "Astra",
      "3D",
      "Simulation"
    ],
    "summary": "A playable space-station scene published with a side-by-side build comparison and development notes.",
    "source": "https://x.com/FiniYang/status/2129492154401624361",
    "added": "2026-12-13",
    "image": "https://pbs.twimg.com/amplify_video_thumb/2129490707928719360/img/f3BdkSCbEirhxcoU.jpg",
    "imageCredit": "Creator preview · @FiniYang",
    "previewVideo": "https://video.twimg.com/amplify_video/2129490707928719360/vid/avc1/1280x1568/7aN4kG1G_cBYJHAh.mp4",
    "demo": "https://lab.finiyang.com/#navigator-station"
  },
  {
    "id": "work-viktorkav-285560",
    "title": "Serra do Sol · Uno Mille 1996",
    "author": "@ViktorKav",
    "categories": [
      "games"
    ],
    "tags": [
      "Astra",
      "Procedural",
      "Audio"
    ],
    "summary": "A browser driving demo in a single HTML file, including code-generated engine sounds and soundtrack.",
    "source": "https://x.com/ViktorKav/status/2131534226776285560",
    "added": "2026-12-13",
    "image": "https://pbs.twimg.com/media/HZS68JdW8AA2HUp.jpg",
    "imageCredit": "Creator preview · @ViktorKav",
    "previewVideo": "https://video.twimg.com/amplify_video/2131533778568810496/vid/avc1/1920x1080/bX1V3C7PYO2Y_ewA.mp4",
    "code": "https://github.com/viktorkav/uno-com-escada"
  },
  {
    "id": "work-alxdos-412811",
    "title": "Mosaic district",
    "author": "@alxdos_",
    "categories": [
      "builds"
    ],
    "tags": [
      "Astra",
      "3D",
      "World building"
    ],
    "summary": "A walkable district built for Vibeland, with a browser version linked by the creator.",
    "source": "https://x.com/alxdos_/status/2131484345588412811",
    "added": "2026-12-13",
    "image": "https://pbs.twimg.com/amplify_video_thumb/2131483971745619969/img/mZikelrnqujIvAOl.jpg",
    "imageCredit": "Creator preview · @alxdos_",
    "previewVideo": "https://video.twimg.com/amplify_video/2131483971745619969/vid/avc1/1080x1920/PxkEDa1DWzLKHCEm.mp4",
    "demo": "https://play.vibeland.org/mosaic/6j8of9la"
  },
  {
    "id": "work-clairevo-613952",
    "title": "Mapelwood",
    "author": "@clairevo",
    "categories": [
      "motion"
    ],
    "tags": [
      "Astra",
      "2D",
      "Animation"
    ],
    "summary": "A short holiday story made with Claire Vo’s 2D animation workflow, with the finished film on its project site.",
    "source": "https://x.com/clairevo/status/2131489546206613952",
    "added": "2026-12-13",
    "image": "https://pbs.twimg.com/amplify_video_thumb/2131483335394537472/img/Df8_NFF4lxVAOOf5.jpg",
    "imageCredit": "Creator preview · @clairevo",
    "previewVideo": "https://video.twimg.com/amplify_video/2131483335394537472/vid/avc1/1920x1080/jAFj_hgcwjmqD1cZ.mp4",
    "demo": "https://mapelwood.zone"
  },
  {
    "id": "work-rezait00-792514",
    "title": "Rose Window",
    "author": "@RezAIT00",
    "categories": [
      "prompts"
    ],
    "tags": [
      "Astra",
      "Lighting",
      "Source code"
    ],
    "summary": "A light-driven scene in which a town appears through stained glass. The repository includes the brief and outputs.",
    "source": "https://x.com/RezAIT00/status/2131505461593792514",
    "added": "2026-12-13",
    "image": "https://pbs.twimg.com/amplify_video_thumb/2131505367381114880/img/BKY3EQBpCwQb4mnB.jpg",
    "imageCredit": "Creator preview · @RezAIT00",
    "previewVideo": "https://video.twimg.com/amplify_video/2131505367381114880/vid/avc1/1080x1350/2yf-HRI5RXzduqLv.mp4",
    "code": "https://github.com/RezAIT00/agent-demos/tree/main/prompts/rose-window"
  },
  {
    "id": "work-rezait00-825381",
    "title": "Lanternfall",
    "author": "@RezAIT00",
    "categories": [
      "motion"
    ],
    "tags": [
      "Astra",
      "JavaScript",
      "Source code"
    ],
    "summary": "A code-rendered science-fiction short, with its prompt and the agent’s output available for inspection.",
    "source": "https://x.com/RezAIT00/status/2131537596882825381",
    "added": "2026-12-13",
    "image": "https://pbs.twimg.com/amplify_video_thumb/2131536406421889024/img/mlWfr-DduAQp4VCH.jpg",
    "imageCredit": "Creator preview · @RezAIT00",
    "previewVideo": "https://video.twimg.com/amplify_video/2131536406421889024/vid/avc1/1080x1350/f7X2j1Ev3CZVyOpA.mp4",
    "code": "https://github.com/RezAIT00/agent-demos/tree/main/prompts/lanternfall"
  },
  {
    "id": "work-psythor-517224",
    "title": "Conway Hall in 3D",
    "author": "@Psythor",
    "categories": [
      "motion"
    ],
    "tags": [
      "Astra",
      "Architecture",
      "3D"
    ],
    "summary": "An explorable reconstruction of London’s Conway Hall, published as a browser scene.",
    "source": "https://x.com/Psythor/status/2131533997901517224",
    "added": "2026-12-13",
    "image": "https://pbs.twimg.com/amplify_video_thumb/2131533761971953666/img/NlnVTrWyPGFw5-2r.jpg",
    "imageCredit": "Creator preview · @Psythor",
    "previewVideo": "https://video.twimg.com/amplify_video/2131533761971953666/vid/avc1/1280x720/Cmp_O_1l4tzAnFac.mp4?tag=14",
    "demo": "https://toys.jamesomalley.co.uk/conwayhall3d/"
  },
  {
    "id": "work-rehan-shei-437919",
    "title": "Starfall Vale",
    "author": "@rehan_shei",
    "categories": [
      "games"
    ],
    "tags": [
      "Astra",
      "Browser",
      "Source code"
    ],
    "summary": "A browser game prototype shared alongside its project and source files.",
    "source": "https://x.com/rehan_shei/status/2131525096200437919",
    "added": "2026-12-13",
    "image": "https://pbs.twimg.com/amplify_video_thumb/2131517370250514432/img/0T-SdetPOpILKnuD.jpg",
    "imageCredit": "Creator preview · @rehan_shei",
    "previewVideo": "https://video.twimg.com/amplify_video/2131517370250514432/vid/avc1/1920x1080/j3fzSy83xB5RQSLU.mp4",
    "demo": "https://patch.gg/rehan/starfall-vale"
  },
  {
    "id": "work-meow2149-625900",
    "title": "Sunbreak Skate",
    "author": "@meow2149",
    "categories": [
      "games"
    ],
    "tags": [
      "Astra",
      "Browser",
      "3D"
    ],
    "summary": "A 3D skateboarding game with a playable build hosted on ChatGPT Sites.",
    "source": "https://x.com/meow2149/status/2131490628240625900",
    "added": "2026-12-13",
    "image": "https://pbs.twimg.com/amplify_video_thumb/2131487276123533312/img/YrvacSGHbRSncXig.jpg",
    "imageCredit": "Creator preview · @meow2149",
    "previewVideo": "https://video.twimg.com/amplify_video/2131487276123533312/vid/avc1/2940x1734/V1DskU-ipqO7n_q9.mp4",
    "demo": "https://sunbreak-skate-bay.toastydish.chatgpt.site"
  },
  {
    "id": "work-theadnaankhan-056318",
    "title": "Aetheria for Mac",
    "author": "@theadnaankhan",
    "categories": [
      "builds"
    ],
    "tags": [
      "Astra",
      "macOS",
      "Source code"
    ],
    "summary": "An interactive macOS wallpaper experiment with a project demo and a public repository.",
    "source": "https://x.com/theadnaankhan/status/2131524364034056318",
    "added": "2026-12-13",
    "image": "https://pbs.twimg.com/amplify_video_thumb/2131518199103451136/img/KhHOlQ2kkEcanWNc.jpg",
    "imageCredit": "Creator preview · @theadnaankhan",
    "previewVideo": "https://video.twimg.com/amplify_video/2131518199103451136/vid/avc1/1920x1080/LFS2mJauH4Aa9KXk.mp4",
    "code": "https://github.com/adukhan98/aetheria-mac"
  },
  {
    "id": "work-juanjosc-676667",
    "title": "Qué Pareja · Padel",
    "author": "@JuanjoSC",
    "categories": [
      "builds"
    ],
    "tags": [
      "Astra",
      "Web app",
      "Indie"
    ],
    "summary": "A small web app for managing padel pairings, published with a walkthrough by its builder.",
    "source": "https://x.com/JuanjoSC/status/2131496757951676667",
    "added": "2026-12-13",
    "image": "https://pbs.twimg.com/amplify_video_thumb/2131496068030308352/img/dpCWmMZH_VPOKfC8.jpg",
    "imageCredit": "Creator preview · @JuanjoSC",
    "previewVideo": "https://video.twimg.com/amplify_video/2131496068030308352/vid/avc1/1080x1920/MBDmWGuX35i53RFU.mp4",
    "demo": "https://que-pareja-padel.juanjosc.chatgpt.site"
  },
  {
    "id": "work-notzrout-988429",
    "title": "I Hate Printers launch film",
    "author": "@notzrout",
    "categories": [
      "motion"
    ],
    "tags": [
      "Astra",
      "Launch",
      "Video"
    ],
    "summary": "The creator asked Astra for a launch film to accompany a product they built in Codex.",
    "source": "https://x.com/notzrout/status/2131501522508988429",
    "added": "2026-12-13",
    "image": "https://pbs.twimg.com/amplify_video_thumb/2131500807115972608/img/Bh-SkxuHeXwKL3_6.jpg",
    "imageCredit": "Creator preview · @notzrout",
    "previewVideo": "https://video.twimg.com/amplify_video/2131500807115972608/vid/avc1/1280x720/5uuXUd_ikb-0VxFH.mp4?tag=14"
  },
  {
    "id": "work-viticci-278683",
    "title": "Keyboard and dictation promo",
    "author": "@viticci",
    "categories": [
      "motion"
    ],
    "tags": [
      "Astra",
      "Product",
      "Video"
    ],
    "summary": "A short concept promo for Federico Viticci’s keyboard and dictation app, shared with the production time.",
    "source": "https://x.com/viticci/status/2131481874816278683",
    "added": "2026-12-13",
    "image": "https://pbs.twimg.com/amplify_video_thumb/2131481831010660352/img/smnZ3TixdA9T2LAj.jpg",
    "imageCredit": "Creator preview · @viticci",
    "previewVideo": "https://video.twimg.com/amplify_video/2131481831010660352/vid/avc1/1920x1080/Dcdfi3c09pYDTcVD.mp4"
  },
  {
    "id": "work-motion-so-025830",
    "title": "Three approaches to the same video edit",
    "author": "@motion_so",
    "categories": [
      "motion"
    ],
    "tags": [
      "Astra",
      "Video editing",
      "Comparison"
    ],
    "summary": "A side-by-side comparison using the same footage, prompt, and Motion editing harness.",
    "source": "https://x.com/motion_so/status/2131491238235025830",
    "added": "2026-12-13",
    "image": "https://pbs.twimg.com/amplify_video_thumb/2131491206672842752/img/YMDZxofVKY9ipvUr.jpg",
    "imageCredit": "Creator preview · @motion_so",
    "previewVideo": "https://video.twimg.com/amplify_video/2131491206672842752/vid/avc1/1920x1080/zHKrWPCwzALpwRGx.mp4"
  },
  {
    "id": "work-finiyang-585500",
    "title": "Mochi Cat",
    "author": "@FiniYang",
    "categories": [
      "games"
    ],
    "tags": [
      "Astra",
      "Physics",
      "Interaction"
    ],
    "summary": "A small browser toy with a stretchable cat and two playable implementations of the same brief.",
    "source": "https://x.com/FiniYang/status/2131455847901585500",
    "added": "2026-12-13",
    "image": "https://pbs.twimg.com/amplify_video_thumb/2131454238203260928/img/t3ovqnviDNedWoaY.jpg",
    "imageCredit": "Creator preview · @FiniYang",
    "previewVideo": "https://video.twimg.com/amplify_video/2131454238203260928/vid/avc1/1280x1568/Z5YyDH-VxdQowgbk.mp4",
    "demo": "https://cute.finiyang.com/play/mochi-cat-astra/"
  },
  {
    "id": "work-petergostev-134377",
    "title": "The Flying Bellinis",
    "author": "@petergostev",
    "categories": [
      "motion"
    ],
    "tags": [
      "Astra",
      "C++",
      "Short film"
    ],
    "summary": "A C++ short film set around an Italian seaside diving show, shared in full by Peter Gostev.",
    "source": "https://x.com/petergostev/status/2131473225012134377",
    "added": "2026-12-13",
    "image": "https://pbs.twimg.com/amplify_video_thumb/2131470008664440832/img/KIiWERwFq8tVr01m.jpg",
    "imageCredit": "Creator preview · @petergostev",
    "previewVideo": "https://video.twimg.com/amplify_video/2131470008664440832/vid/avc1/2076x1080/1ql_0-63JfGM4ril.mp4"
  },
  {
    "id": "ref-indie-products",
    "title": "Indie Hackers product directory",
    "author": "Indie Hackers",
    "source": "https://www.indiehackers.com/products",
    "categories": [
      "solo"
    ],
    "tags": [
      "Indie",
      "Products"
    ],
    "summary": "Look up independent products by name and follow the founders’ updates about what they shipped.",
    "externalLabel": "Open resource",
    "added": "2026-12-13"
  },
  {
    "id": "ref-levels",
    "title": "Pieter Levels’ build notes",
    "author": "Pieter Levels",
    "source": "https://levels.io/",
    "categories": [
      "solo"
    ],
    "tags": [
      "Indie",
      "Product development"
    ],
    "summary": "First-person posts on building, launching, and maintaining internet businesses as an independent developer.",
    "externalLabel": "Open resource",
    "added": "2026-12-13",
    "siteIcon": "https://levels.io/favicon.jpg?v=1797145501"
  },
  {
    "id": "ref-just-ship-it",
    "title": "Just Ship It",
    "author": "Marc Lou",
    "source": "https://marclou.beehiiv.com/",
    "categories": [
      "solo"
    ],
    "tags": [
      "Launch",
      "Indie"
    ],
    "summary": "Notes from a solo developer on testing small product ideas and finding the first customers.",
    "externalLabel": "Open resource",
    "added": "2026-12-13"
  },
  {
    "id": "ref-bootstrapped-founder",
    "title": "The Bootstrapped Founder",
    "author": "Arvid Kahl",
    "source": "https://thebootstrappedfounder.com/",
    "categories": [
      "solo"
    ],
    "tags": [
      "Bootstrapping",
      "SaaS"
    ],
    "summary": "Essays and interviews about picking a niche, working with customers, and running a self-funded software business.",
    "externalLabel": "Open resource",
    "added": "2026-12-13",
    "siteIcon": "https://thebootstrappedfounder.com/assets/favicon.svg"
  },
  {
    "id": "ref-justin-welsh",
    "title": "The Saturday Solopreneur",
    "author": "Justin Welsh",
    "source": "https://justinwelsh.me/",
    "categories": [
      "solo"
    ],
    "tags": [
      "Audience",
      "Writing"
    ],
    "summary": "A creator’s archive of lessons on writing, audience building, and selling knowledge products.",
    "externalLabel": "Open resource",
    "added": "2026-12-13",
    "siteIcon": "https://justinwelsh.me/favicon-circle.svg?v=fc4067a052e9"
  },
  {
    "id": "ref-starter-story",
    "title": "Starter Story",
    "author": "Starter Story",
    "source": "https://www.starterstory.com/",
    "categories": [
      "solo"
    ],
    "tags": [
      "Case studies",
      "Indie"
    ],
    "summary": "Founder interviews organized around the product, business model, and path to the first sale.",
    "externalLabel": "Open resource",
    "added": "2026-12-13",
    "siteIcon": "https://www.starterstory.com/assets/starterstory_favicon-1d56fe8e0cb50101dd68673cc80986ee5e7b409621e7da39a5154ac25d36bfb2.ico"
  },
  {
    "id": "ref-microconf",
    "title": "MicroConf",
    "author": "MicroConf",
    "source": "https://microconf.com/",
    "categories": [
      "solo"
    ],
    "tags": [
      "Bootstrapping",
      "SaaS"
    ],
    "summary": "Talks and community resources for running a software business with a small team.",
    "externalLabel": "Open resource",
    "added": "2026-12-13",
    "siteIcon": "https://microconf.com/favicon.ico"
  },
  {
    "id": "ref-startups-rest",
    "title": "Startups for the Rest of Us",
    "author": "Rob Walling",
    "source": "https://www.startupsfortherestofus.com/",
    "categories": [
      "solo"
    ],
    "tags": [
      "Podcast",
      "SaaS"
    ],
    "summary": "Podcast episodes on practical decisions such as when to raise prices or narrow a product’s scope.",
    "externalLabel": "Open resource",
    "added": "2026-12-13",
    "siteIcon": "https://www.startupsfortherestofus.com/wp-content/themes/sftrou/assets/images/favicon.png"
  },
  {
    "id": "ref-failory",
    "title": "Failory postmortems",
    "author": "Failory",
    "source": "https://www.failory.com/",
    "categories": [
      "solo"
    ],
    "tags": [
      "Postmortems",
      "Research"
    ],
    "summary": "Read shutdown stories and look for patterns in distribution, retention, and product decisions.",
    "externalLabel": "Open resource",
    "added": "2026-12-13",
    "siteIcon": "https://www.failory.com/icon.svg?icon.3uj0hd3544avh.svg"
  },
  {
    "id": "ref-startup-school",
    "title": "Startup School",
    "author": "Y Combinator",
    "source": "https://www.startupschool.org/",
    "categories": [
      "solo"
    ],
    "tags": [
      "Validation",
      "Interviews"
    ],
    "summary": "A curriculum for testing a product idea and talking to prospective users before committing to a build.",
    "externalLabel": "Open resource",
    "added": "2026-12-13"
  },
  {
    "id": "ref-ph-launch",
    "title": "Product Hunt launches",
    "author": "Product Hunt",
    "source": "https://www.producthunt.com/",
    "categories": [
      "solo"
    ],
    "tags": [
      "Launch",
      "Research"
    ],
    "summary": "Browse current product launches and read questions that makers field from early adopters.",
    "externalLabel": "Open resource",
    "added": "2026-12-13"
  },
  {
    "id": "ref-startups-fyi",
    "title": "Startups.fyi",
    "author": "Startups.fyi",
    "source": "https://www.startups.fyi/",
    "categories": [
      "solo"
    ],
    "tags": [
      "Indie",
      "Research"
    ],
    "summary": "A directory for comparing small online businesses by what they sell and who buys it.",
    "externalLabel": "Open resource",
    "added": "2026-12-13"
  },
  {
    "id": "ref-buffer",
    "title": "Buffer’s publishing guides",
    "author": "Buffer",
    "source": "https://buffer.com/resources/",
    "categories": [
      "solo"
    ],
    "tags": [
      "Distribution",
      "Writing"
    ],
    "summary": "Practical examples for planning a publishing schedule and tracking what brings readers back.",
    "externalLabel": "Open resource",
    "added": "2026-12-13",
    "siteIcon": "https://buffer.com/icons/favicon.svg"
  },
  {
    "id": "ref-stripe-guides",
    "title": "Stripe Atlas founder guides",
    "author": "Stripe",
    "source": "https://stripe.com/atlas/guides",
    "categories": [
      "solo"
    ],
    "tags": [
      "Business",
      "Operations"
    ],
    "summary": "A reference library on starting and operating an internet business, including first customers and pricing.",
    "externalLabel": "Open resource",
    "added": "2026-12-13",
    "siteIcon": "https://stripe.com/favicon.ico"
  },
  {
    "id": "ref-tinyseed",
    "title": "TinySeed",
    "author": "TinySeed",
    "source": "https://tinyseed.com/",
    "categories": [
      "solo"
    ],
    "tags": [
      "Bootstrapping",
      "SaaS"
    ],
    "summary": "Explore the accelerator’s public portfolio and follow how small SaaS companies describe their markets.",
    "externalLabel": "Open resource",
    "added": "2026-12-13",
    "siteIcon": "https://tinyseed.com/favicon.ico"
  },
  {
    "id": "ref-agents-python",
    "title": "OpenAI Agents SDK for Python",
    "author": "OpenAI",
    "source": "https://github.com/openai/openai-agents-python",
    "categories": [
      "teams"
    ],
    "tags": [
      "Python",
      "Handoffs"
    ],
    "summary": "Try a specialist handoff and inspect the trace to see which agent handled each step.",
    "externalLabel": "View repository",
    "added": "2026-12-13"
  },
  {
    "id": "ref-agents-js",
    "title": "OpenAI Agents SDK for TypeScript",
    "author": "OpenAI",
    "source": "https://github.com/openai/openai-agents-js",
    "categories": [
      "teams"
    ],
    "tags": [
      "TypeScript",
      "Voice"
    ],
    "summary": "Build an agent workflow with typed tools and compare text and realtime voice examples.",
    "externalLabel": "View repository",
    "added": "2026-12-13"
  },
  {
    "id": "ref-realtime",
    "title": "Realtime agent handoffs",
    "author": "OpenAI",
    "source": "https://github.com/openai/openai-realtime-agents",
    "categories": [
      "teams"
    ],
    "tags": [
      "Voice",
      "Handoffs"
    ],
    "summary": "An example app that routes a live conversation between specialized voice agents.",
    "externalLabel": "View repository",
    "added": "2026-12-13"
  },
  {
    "id": "ref-symphony",
    "title": "Symphony",
    "author": "OpenAI",
    "source": "https://github.com/openai/symphony",
    "categories": [
      "teams"
    ],
    "tags": [
      "Coordination",
      "Automation"
    ],
    "summary": "Follow how work items become isolated coding sessions and how the orchestrator tracks their progress.",
    "externalLabel": "View repository",
    "added": "2026-12-13"
  },
  {
    "id": "ref-langgraph",
    "title": "LangGraph",
    "author": "LangChain",
    "source": "https://github.com/langchain-ai/langgraph",
    "categories": [
      "teams"
    ],
    "tags": [
      "State",
      "Workflows"
    ],
    "summary": "Model a workflow as a graph and resume from a checkpoint when an agent needs human input.",
    "externalLabel": "View repository",
    "added": "2026-12-13"
  },
  {
    "id": "ref-autogen",
    "title": "AutoGen",
    "author": "Microsoft",
    "source": "https://github.com/microsoft/autogen",
    "categories": [
      "teams"
    ],
    "tags": [
      "Multi-agent",
      "Python"
    ],
    "summary": "Explore examples where agents exchange messages and coordinate in group conversations.",
    "externalLabel": "View repository",
    "added": "2026-12-13"
  },
  {
    "id": "ref-agent-framework",
    "title": "Microsoft Agent Framework",
    "author": "Microsoft",
    "source": "https://github.com/microsoft/agent-framework",
    "categories": [
      "teams"
    ],
    "tags": [
      "Workflows",
      "Multi-agent"
    ],
    "summary": "Compare orchestration patterns for sequential and concurrent work in Python and .NET.",
    "externalLabel": "View repository",
    "added": "2026-12-13"
  },
  {
    "id": "ref-crewai",
    "title": "CrewAI",
    "author": "CrewAI",
    "source": "https://github.com/crewAIInc/crewAI",
    "categories": [
      "teams"
    ],
    "tags": [
      "Roles",
      "Python"
    ],
    "summary": "Define agent roles, assign tasks, and specify what the next worker should receive.",
    "externalLabel": "View repository",
    "added": "2026-12-13"
  },
  {
    "id": "ref-google-adk",
    "title": "Agent Development Kit",
    "author": "Google",
    "source": "https://github.com/google/adk-python",
    "categories": [
      "teams"
    ],
    "tags": [
      "Python",
      "Orchestration"
    ],
    "summary": "Compose agents into a hierarchy and evaluate how tools are used across a conversation.",
    "externalLabel": "View repository",
    "added": "2026-12-13"
  },
  {
    "id": "ref-smolagents",
    "title": "smolagents",
    "author": "Hugging Face",
    "source": "https://github.com/huggingface/smolagents",
    "categories": [
      "teams"
    ],
    "tags": [
      "Python",
      "Delegation"
    ],
    "summary": "Inspect a compact code-agent loop and examples where a manager delegates work to other agents.",
    "externalLabel": "View repository",
    "added": "2026-12-13"
  },
  {
    "id": "ref-pydantic",
    "title": "Pydantic AI",
    "author": "Pydantic",
    "source": "https://github.com/pydantic/pydantic-ai",
    "categories": [
      "teams"
    ],
    "tags": [
      "Python",
      "Typed outputs"
    ],
    "summary": "Define structured agent outputs and validate data before passing it between workflow stages.",
    "externalLabel": "View repository",
    "added": "2026-12-13"
  },
  {
    "id": "ref-agno",
    "title": "Agno",
    "author": "Agno",
    "source": "https://github.com/agno-agi/agno",
    "categories": [
      "teams"
    ],
    "tags": [
      "Python",
      "Multi-agent"
    ],
    "summary": "Examples of assigning different tools and responsibilities to agents on the same team.",
    "externalLabel": "View repository",
    "added": "2026-12-13"
  },
  {
    "id": "ref-mastra",
    "title": "Mastra",
    "author": "Mastra",
    "source": "https://github.com/mastra-ai/mastra",
    "categories": [
      "teams"
    ],
    "tags": [
      "TypeScript",
      "Workflows"
    ],
    "summary": "Wire agents into a typed workflow with branching, memory, and evaluation examples.",
    "externalLabel": "View repository",
    "added": "2026-12-13"
  },
  {
    "id": "ref-a2a",
    "title": "Agent2Agent protocol",
    "author": "A2A Project",
    "source": "https://github.com/a2aproject/A2A",
    "categories": [
      "teams"
    ],
    "tags": [
      "Interoperability",
      "Agent communication"
    ],
    "summary": "Read the protocol for exchanging tasks and results between independently implemented agents.",
    "externalLabel": "View repository",
    "added": "2026-12-13"
  },
  {
    "id": "ref-langfuse",
    "title": "Langfuse traces",
    "author": "Langfuse",
    "source": "https://github.com/langfuse/langfuse",
    "categories": [
      "teams"
    ],
    "tags": [
      "Tracing",
      "Evaluation"
    ],
    "summary": "Trace a request across nested model calls and compare results as the team changes a workflow.",
    "externalLabel": "View repository",
    "added": "2026-12-13"
  },
  {
    "id": "ref-phoenix",
    "title": "Phoenix",
    "author": "Arize AI",
    "source": "https://github.com/Arize-ai/phoenix",
    "categories": [
      "teams"
    ],
    "tags": [
      "Tracing",
      "Evaluation"
    ],
    "summary": "Inspect tool spans and evaluate which stage in an agent pipeline produced the wrong result.",
    "externalLabel": "View repository",
    "added": "2026-12-13"
  },
  {
    "id": "ref-ai-sdk",
    "title": "AI SDK",
    "author": "Vercel",
    "source": "https://github.com/vercel/ai",
    "categories": [
      "engineering"
    ],
    "tags": [
      "TypeScript",
      "Streaming"
    ],
    "summary": "Examples of streaming model responses and rendering tool outputs in a TypeScript app.",
    "externalLabel": "View repository",
    "added": "2026-12-13"
  },
  {
    "id": "ref-mcp-inspector",
    "title": "MCP Inspector",
    "author": "Model Context Protocol",
    "source": "https://github.com/modelcontextprotocol/inspector",
    "categories": [
      "engineering"
    ],
    "tags": [
      "MCP",
      "Testing"
    ],
    "summary": "Inspect the tools and resource schemas exposed by a local MCP server during development.",
    "externalLabel": "View repository",
    "added": "2026-12-13"
  },
  {
    "id": "ref-mcp-servers",
    "title": "MCP reference servers",
    "author": "Model Context Protocol",
    "source": "https://github.com/modelcontextprotocol/servers",
    "categories": [
      "engineering"
    ],
    "tags": [
      "MCP",
      "Source code"
    ],
    "summary": "Read small server implementations to see how resources, prompts, and tool calls fit together.",
    "externalLabel": "View repository",
    "added": "2026-12-13"
  },
  {
    "id": "ref-mcp-python",
    "title": "MCP Python SDK",
    "author": "Model Context Protocol",
    "source": "https://github.com/modelcontextprotocol/python-sdk",
    "categories": [
      "engineering"
    ],
    "tags": [
      "MCP",
      "Python"
    ],
    "summary": "Build a Python client or server using the protocol’s typed interfaces and examples.",
    "externalLabel": "View repository",
    "added": "2026-12-13"
  },
  {
    "id": "ref-mcp-ts",
    "title": "MCP TypeScript SDK",
    "author": "Model Context Protocol",
    "source": "https://github.com/modelcontextprotocol/typescript-sdk",
    "categories": [
      "engineering"
    ],
    "tags": [
      "MCP",
      "TypeScript"
    ],
    "summary": "Use the TypeScript examples to connect an application to tools over a supported transport.",
    "externalLabel": "View repository",
    "added": "2026-12-13"
  },
  {
    "id": "ref-agent-rules",
    "title": "AGENTS.md format",
    "author": "AGENTS.md contributors",
    "source": "https://github.com/agentsmd/agents.md",
    "categories": [
      "engineering"
    ],
    "tags": [
      "Repository setup",
      "Coding"
    ],
    "summary": "An open format for storing build commands, conventions, and test instructions alongside code.",
    "externalLabel": "View repository",
    "added": "2026-12-13"
  },
  {
    "id": "ref-cookbook",
    "title": "OpenAI Cookbook",
    "author": "OpenAI",
    "source": "https://github.com/openai/openai-cookbook",
    "categories": [
      "official"
    ],
    "tags": [
      "API",
      "Examples"
    ],
    "summary": "Runnable notebooks and examples for model integration, evaluation, and tool use.",
    "externalLabel": "View repository",
    "added": "2026-12-13"
  },
  {
    "id": "ref-evals",
    "title": "OpenAI Evals",
    "author": "OpenAI",
    "source": "https://github.com/openai/evals",
    "categories": [
      "official"
    ],
    "tags": [
      "Evaluation",
      "Benchmarks"
    ],
    "summary": "A framework and registry of examples for comparing model behavior on repeatable tasks.",
    "externalLabel": "View repository",
    "added": "2026-12-13"
  },
  {
    "id": "ref-python",
    "title": "OpenAI Python SDK",
    "author": "OpenAI",
    "source": "https://github.com/openai/openai-python",
    "categories": [
      "official"
    ],
    "tags": [
      "API",
      "Python"
    ],
    "summary": "Find Python examples for API calls, streaming, and handling responses asynchronously.",
    "externalLabel": "View repository",
    "added": "2026-12-13"
  },
  {
    "id": "ref-node",
    "title": "OpenAI JavaScript SDK",
    "author": "OpenAI",
    "source": "https://github.com/openai/openai-node",
    "categories": [
      "official"
    ],
    "tags": [
      "API",
      "TypeScript"
    ],
    "summary": "The TypeScript and JavaScript client with request examples and streaming helpers.",
    "externalLabel": "View repository",
    "added": "2026-12-13"
  },
  {
    "id": "ref-go",
    "title": "OpenAI Go SDK",
    "author": "OpenAI",
    "source": "https://github.com/openai/openai-go",
    "categories": [
      "official"
    ],
    "tags": [
      "API",
      "Go"
    ],
    "summary": "Typed request structures and response handling examples for Go services.",
    "externalLabel": "View repository",
    "added": "2026-12-13"
  },
  {
    "id": "ref-codex-action",
    "title": "Codex GitHub Action",
    "author": "OpenAI",
    "source": "https://github.com/openai/codex-action",
    "categories": [
      "official"
    ],
    "tags": [
      "Codex",
      "CI"
    ],
    "summary": "A reference for running Codex tasks in GitHub Actions and using the output in a workflow.",
    "externalLabel": "View repository",
    "added": "2026-12-13"
  },
  {
    "id": "ref-codex-universal",
    "title": "Codex environment image",
    "author": "OpenAI",
    "source": "https://github.com/openai/codex-universal",
    "categories": [
      "official"
    ],
    "tags": [
      "Codex",
      "Docker"
    ],
    "summary": "Inspect the base image and installed development tools used in Codex environments.",
    "externalLabel": "View repository",
    "added": "2026-12-13"
  },
  {
    "id": "ref-chatkit",
    "title": "ChatKit advanced samples",
    "author": "OpenAI",
    "source": "https://github.com/openai/openai-chatkit-advanced-samples",
    "categories": [
      "official"
    ],
    "tags": [
      "ChatKit",
      "Examples"
    ],
    "summary": "Starter applications showing how to connect a chat interface to a custom backend.",
    "externalLabel": "View repository",
    "added": "2026-12-13"
  },
  {
    "id": "ref-long-running",
    "title": "Planning long-running work",
    "author": "OpenAI",
    "source": "https://learn.chatgpt.com/docs/long-running-work",
    "categories": [
      "official"
    ],
    "tags": [
      "Codex",
      "Persistent mode"
    ],
    "summary": "How to frame a longer task in Codex and decide when to use Persistent mode.",
    "externalLabel": "Open resource",
    "added": "2026-12-13"
  },
  {
    "id": "ref-release-notes",
    "title": "ChatGPT release notes",
    "author": "OpenAI",
    "source": "https://help.openai.com/en/articles/6825453-chatgpt-release-notes",
    "categories": [
      "official"
    ],
    "tags": [
      "Product updates",
      "ChatGPT"
    ],
    "summary": "Check dated announcements for model availability and changes to the ChatGPT experience.",
    "externalLabel": "Open resource",
    "added": "2026-12-13"
  },
  {
    "id": "ref-system-card",
    "title": "GPT‑6.3 Astra system card",
    "author": "OpenAI",
    "source": "https://deploymentsafety.openai.com/gpt-6-3-astra",
    "categories": [
      "official"
    ],
    "tags": [
      "Evaluation",
      "Models"
    ],
    "summary": "OpenAI’s deployment report with evaluation methods, results, and limitations for Astra.",
    "externalLabel": "Open resource",
    "added": "2026-12-13"
  },
  {
    "id": "ref-nagi",
    "title": "NAGI Bench",
    "author": "NAGI Studio",
    "source": "https://github.com/nagi-studio/nagi-bench",
    "categories": [
      "engineering"
    ],
    "tags": [
      "Evaluation",
      "Codex"
    ],
    "summary": "Compare runnable outputs from different models and agent environments on the same prompts.",
    "externalLabel": "View repository",
    "added": "2026-12-13"
  },
  {
    "id": "ref-creative-writing",
    "title": "Constrained writing benchmark",
    "author": "Lech Mazur",
    "source": "https://github.com/lechmazur/writing",
    "categories": [
      "engineering"
    ],
    "tags": [
      "Evaluation",
      "Writing"
    ],
    "summary": "Test how consistently models weave ten required elements into a single story.",
    "externalLabel": "View repository",
    "added": "2026-12-13"
  },
  {
    "id": "ref-connections",
    "title": "Connections reasoning benchmark",
    "author": "Lech Mazur",
    "source": "https://github.com/lechmazur/nyt-connections",
    "categories": [
      "engineering"
    ],
    "tags": [
      "Evaluation",
      "Puzzles"
    ],
    "summary": "A benchmark for grouping words by their underlying relationship, including extra distractors.",
    "externalLabel": "View repository",
    "added": "2026-12-13"
  },
  {
    "id": "ref-vals",
    "title": "Astra evaluation results",
    "author": "Vals AI",
    "source": "https://www.vals.ai/models/openai_gpt-6.3-astra",
    "categories": [
      "engineering"
    ],
    "tags": [
      "Evaluation",
      "Models"
    ],
    "summary": "Compare the model’s results across benchmark tasks and inspect the differences by subject.",
    "externalLabel": "Open resource",
    "added": "2026-12-13"
  },
  {
    "id": "ref-pelecanus",
    "title": "Pelecanus",
    "author": "niaonao",
    "source": "https://github.com/niaonao/pelecanus",
    "categories": [
      "motion"
    ],
    "tags": [
      "Three.js",
      "Comparison"
    ],
    "summary": "Inspect how different models solve the same 3D animation problem of a pelican riding a bicycle.",
    "externalLabel": "View repository",
    "added": "2026-12-13"
  },
  {
    "id": "ref-math-to-manim",
    "title": "Math to Manim",
    "author": "HarleyCoops",
    "source": "https://github.com/HarleyCoops/Math-To-Manim",
    "categories": [
      "motion"
    ],
    "tags": [
      "Animation",
      "Manim"
    ],
    "summary": "A pipeline for turning a mathematical explanation into a storyboard and rendered Manim scenes.",
    "externalLabel": "View repository",
    "added": "2026-12-13"
  },
  {
    "id": "ref-saasframe",
    "title": "SaaSFrame",
    "author": "SaaSFrame",
    "source": "https://www.saasframe.io/",
    "categories": [
      "design"
    ],
    "tags": [
      "UI references",
      "SaaS"
    ],
    "summary": "Compare landing pages, onboarding flows, and dashboard patterns from software products.",
    "externalLabel": "Open resource",
    "added": "2026-12-13"
  },
  {
    "id": "ref-designbookmark",
    "title": "DesignBookmark Motion",
    "author": "DesignBookmark",
    "source": "https://designbookmark.com/m",
    "categories": [
      "design"
    ],
    "tags": [
      "UI",
      "Motion"
    ],
    "summary": "Study animated interface components and compare how each handles hover, focus, and transitions.",
    "externalLabel": "Open resource",
    "added": "2026-12-13",
    "siteIcon": "https://designbookmark.com/favicon-light.svg"
  },
  {
    "id": "ref-godly",
    "title": "Godly",
    "author": "Godly",
    "source": "https://godly.website/",
    "categories": [
      "design"
    ],
    "tags": [
      "Web design",
      "Inspiration"
    ],
    "summary": "A gallery for studying art direction, type, and page composition across independent websites.",
    "externalLabel": "Open resource",
    "added": "2026-12-13",
    "siteIcon": "https://recent.design/favicon.svg"
  },
  {
    "id": "ref-slidshift",
    "title": "Slidshift",
    "author": "Slidshift",
    "source": "https://slidshift.com/",
    "categories": [
      "design"
    ],
    "tags": [
      "Slides",
      "Templates"
    ],
    "summary": "Slide layouts for presenting product work in Figma, PowerPoint, or Keynote.",
    "externalLabel": "Open resource",
    "added": "2026-12-13",
    "siteIcon": "https://slidshift.com/favicon.svg"
  },
  {
    "id": "ref-shotreel",
    "title": "ShotReel",
    "author": "ShotReel",
    "source": "https://shotreel.app/",
    "categories": [
      "design"
    ],
    "tags": [
      "Video",
      "Motion"
    ],
    "summary": "Turn a set of product screenshots into a looping showcase video.",
    "externalLabel": "Open resource",
    "added": "2026-12-13",
    "siteIcon": "https://shotreel.app/icon.svg?icon.3af-g_pn4a7_6.svg"
  },
  {
    "id": "ref-neat",
    "title": "Neat Icons",
    "author": "Neat Icons",
    "source": "https://neaticons.com/",
    "categories": [
      "design"
    ],
    "tags": [
      "Icons",
      "UI"
    ],
    "summary": "Compare the same symbols across six drawing styles before choosing an icon family.",
    "externalLabel": "Open resource",
    "added": "2026-12-13",
    "siteIcon": "https://neaticons.com/icon.svg?icon.2cfyse9vni_jl.svg"
  },
  {
    "id": "ref-dject",
    "title": "DjectStudio",
    "author": "DjectStudio",
    "source": "https://djectstudio.com/",
    "categories": [
      "design"
    ],
    "tags": [
      "Framer",
      "Figma"
    ],
    "summary": "Browse Framer templates and Figma UI kits for layouts that can be adapted to a product brief.",
    "externalLabel": "Open resource",
    "added": "2026-12-13",
    "siteIcon": "https://djectstudio.com/brand/apple-touch.png"
  },
  {
    "id": "ref-shotbase",
    "title": "Shotbase",
    "author": "Shotbase",
    "source": "https://shotbase.com/",
    "categories": [
      "design"
    ],
    "tags": [
      "Screen recording",
      "Screenshots"
    ],
    "summary": "Capture a demo, edit its framing, and share the result with a reviewer.",
    "externalLabel": "Open resource",
    "added": "2026-12-13"
  },
  {
    "id": "ref-dark-mode",
    "title": "Dark Mode Design",
    "author": "Dark Mode Design",
    "source": "https://darkmodedesign.com/",
    "categories": [
      "design"
    ],
    "tags": [
      "Web design",
      "Dark mode"
    ],
    "summary": "Compare how dark websites separate surfaces, handle contrast, and display photography.",
    "externalLabel": "Open resource",
    "added": "2026-12-13"
  },
  {
    "id": "ref-curations",
    "title": "Curations Supply",
    "author": "Curations Supply",
    "source": "https://curations.supply/",
    "categories": [
      "design"
    ],
    "tags": [
      "Inspiration",
      "Directory"
    ],
    "summary": "Find specialist reference libraries picked by designers and other curators.",
    "externalLabel": "Open resource",
    "added": "2026-12-13",
    "siteIcon": "https://curations.supply/favicon.svg"
  },
  {
    "id": "ref-saaspo",
    "title": "Saaspo",
    "author": "Saaspo",
    "source": "https://saaspo.com/",
    "categories": [
      "design"
    ],
    "tags": [
      "SaaS",
      "Web design"
    ],
    "summary": "Examples of how SaaS sites explain features, present pricing, and introduce a trial.",
    "externalLabel": "Open resource",
    "added": "2026-12-13"
  },
  {
    "id": "ref-sleek",
    "title": "Sleek",
    "author": "Sleek",
    "source": "https://sleek.design/",
    "categories": [
      "design"
    ],
    "tags": [
      "Mobile",
      "Prototyping"
    ],
    "summary": "Explore screen layouts from a product description for an iOS or Android app.",
    "externalLabel": "Open resource",
    "added": "2026-12-13",
    "siteIcon": "https://sleek.design/icon.svg?icon.0xs1jy4wj3auw.svg"
  },
  {
    "id": "ref-rebrand",
    "title": "Rebrand Gallery",
    "author": "Rebrand Gallery",
    "source": "https://rebrand.gallery/",
    "categories": [
      "design"
    ],
    "tags": [
      "Branding",
      "Typography"
    ],
    "summary": "Study changes in identity systems through before-and-after rebranding examples.",
    "externalLabel": "Open resource",
    "added": "2026-12-13",
    "siteIcon": "https://www.rebrand.gallery/icon.png"
  },
  {
    "id": "ref-hugeicons",
    "title": "Hugeicons",
    "author": "Hugeicons",
    "source": "https://hugeicons.com/",
    "categories": [
      "design"
    ],
    "tags": [
      "Icons",
      "UI"
    ],
    "summary": "Find interface symbols with matching visual weight for design files and production code.",
    "externalLabel": "Open resource",
    "added": "2026-12-13",
    "siteIcon": "https://hugeicons.com/favicon.ico?favicon.b96070e4.ico"
  },
  {
    "id": "ref-recordmee",
    "title": "Recordmee",
    "author": "Recordmee",
    "source": "https://recordmee.com/",
    "categories": [
      "design"
    ],
    "tags": [
      "Inspiration",
      "Prompts"
    ],
    "summary": "Browse visual references alongside the prompts and skills used to describe a design.",
    "externalLabel": "Open resource",
    "added": "2026-12-13",
    "siteIcon": "https://recordmee.com/apple-touch-icon.png"
  },
  {
    "id": "ref-motionsites-studio",
    "title": "MotionSites Studio",
    "author": "MotionSites",
    "source": "https://studio.motionsites.ai/",
    "categories": [
      "design"
    ],
    "tags": [
      "Motion",
      "Prototyping"
    ],
    "summary": "Build and edit an animated site in the browser to test timing and scroll behavior.",
    "externalLabel": "Open resource",
    "added": "2026-12-13",
    "siteIcon": "https://studio.motionsites.ai/favicon.png"
  },
  {
    "id": "brief-cable",
    "title": "Funicular at blue hour",
    "author": "GPT 6.3 Astra Atlas",
    "categories": [
      "prompts"
    ],
    "tags": [
      "Three.js",
      "Camera",
      "Motion"
    ],
    "summary": "Block a miniature hillside railway and keep its cabin level as the slope changes.",
    "prompt": "Create a 12-second Three.js loop with two cable cars trading places above a hillside town. Parameterize both cabins by distance along one path, offset their tracks at the passing loop, and keep the floors horizontal. Hold the camera still and light the windows as dusk falls. Expose speed and camera angle. Verify seamless looping at 24 fps and include a still for reduced motion.",
    "source": "https://threejs.org/docs/",
    "externalLabel": "Reference",
    "added": "2026-12-13"
  },
  {
    "id": "brief-ink",
    "title": "Ink in a tide pool",
    "author": "GPT 6.3 Astra Atlas",
    "categories": [
      "prompts"
    ],
    "tags": [
      "WebGL",
      "Shaders",
      "Motion"
    ],
    "summary": "A shader brief for ink ribbons that follow pointer movement and gradually disperse.",
    "prompt": "Build a WebGL canvas where a drag releases indigo ink into shallow water. Advect pigment along a curl field and decay density over time. Separate simulation time from display refresh, clamp the device pixel ratio, pause when hidden, and offer a reset button. Include a static sample for reduced motion and test touch input at 390 px.",
    "source": "https://developer.mozilla.org/en-US/docs/Web/API/WebGL_API",
    "externalLabel": "Reference",
    "added": "2026-12-13"
  },
  {
    "id": "brief-letterpress",
    "title": "Letterpress title sequence",
    "author": "GPT 6.3 Astra Atlas",
    "categories": [
      "prompts"
    ],
    "tags": [
      "Blender",
      "Typography",
      "Motion"
    ],
    "summary": "Direct a short macro shot of movable type making an impression in paper.",
    "prompt": "Animate a six-second Blender title sequence at 24 fps. Start on the mirrored metal letters of the word NORTH, rack focus as the platen closes, then follow the paper peeling away to reveal a legible print. Make the paper bend around the roller. Keep text editable and supply a low-resolution preview with frame numbers for the three beats.",
    "source": "https://docs.blender.org/manual/en/latest/",
    "externalLabel": "Reference",
    "added": "2026-12-13"
  },
  {
    "id": "brief-game",
    "title": "Lighthouse keeper",
    "author": "GPT 6.3 Astra Atlas",
    "categories": [
      "prompts"
    ],
    "tags": [
      "Games",
      "Canvas",
      "Sound"
    ],
    "summary": "A one-button game about steering a ferry through fog with pulses of light.",
    "prompt": "Make a two-minute browser game. The player taps or presses Space to flash a lighthouse. Each pulse reveals nearby rocks and steers a passing ferry toward the beam. Give the lamp a readable cooldown and teach the mechanic with the first crossing. Add a seeded level, score, mute, pause and instant retry. Test that the same input sequence produces the same path at 30 and 60 fps.",
    "source": "https://developer.mozilla.org/en-US/docs/Web/API/Canvas_API",
    "externalLabel": "Reference",
    "added": "2026-12-13"
  },
  {
    "id": "brief-motion",
    "title": "Audit a motion system",
    "author": "GPT 6.3 Astra Atlas",
    "categories": [
      "prompts"
    ],
    "tags": [
      "UI",
      "Accessibility",
      "Testing"
    ],
    "summary": "Identify animation conflicts and check the reduced-motion experience.",
    "prompt": "Inspect one navigation flow from a cold load through opening and dismissing a dialog. Record each animation’s trigger, property, duration, and interruption behavior. Fix layout jumps and focus loss. Respect prefers-reduced-motion without removing useful state feedback. Test rapid toggles, keyboard navigation, and back navigation. Report the changed files and a reproducible before-and-after check.",
    "source": "https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion",
    "externalLabel": "Reference",
    "added": "2026-12-13"
  },
  {
    "id": "brief-handoffs",
    "title": "Parallel regression review",
    "author": "GPT 6.3 Astra Atlas",
    "categories": [
      "prompts"
    ],
    "tags": [
      "Codex",
      "Subagents",
      "Testing"
    ],
    "summary": "Separate reproduction, implementation review, and test coverage across three agents.",
    "prompt": "Give three reviewers the same change and acceptance criteria. Ask one to reproduce the issue, one to trace the implementation, and one to find gaps in tests. Keep all reviewers read-only. Reconcile conflicting claims using a minimal failing test. Have one owner make the fix, rerun that test and the affected suite, and list any unverified behavior.",
    "source": "https://learn.chatgpt.com/docs/agent-configuration/subagents",
    "externalLabel": "Reference",
    "added": "2026-12-13"
  },
  {
    "id": "brief-founder",
    "title": "First ten customer interviews",
    "author": "GPT 6.3 Astra Atlas",
    "categories": [
      "prompts"
    ],
    "tags": [
      "Interviews",
      "Validation",
      "Indie"
    ],
    "summary": "Turn messy founder notes into a testable product hypothesis.",
    "prompt": "Read my anonymized interview notes. Group recurring problems by the task customers were trying to finish, their current workaround, and how often it failed. Cite a note identifier for each observation. Separate what people did from what they said they might buy. Pick one hypothesis to test this week, suggest a low-cost experiment with a stopping rule, and write five neutral follow-up questions. Do not invent missing evidence.",
    "source": "https://www.startupschool.org/",
    "externalLabel": "Reference",
    "added": "2026-12-13"
  }
];

if (typeof module !== 'undefined') module.exports = EXTRA_RESOURCES;
