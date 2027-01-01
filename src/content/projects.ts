export const categories = ['Research', 'Applied AI', 'Edge AI', 'Generative AI', 'Backend', 'DevOps', 'Mobile'] as const;

export type Tone = 'slate' | 'green' | 'blue' | 'violet' | 'amber';

export interface ArchNode {
  title: string;
  detail?: string;
  tone?: Tone;
}

/** One layer of the architecture diagram. `join` says how it connects to the row above. */
export interface ArchRow {
  nodes: readonly ArchNode[];
  join?: 'pair' | 'all';
}

type CoverAsset = number | { uri: string };

export interface Project {
  slug: string;
  title: string;
  summary: string;
  category: string;
  card: {
    title: string;
    label: string;
    detail: string;
    tags: readonly string[];
    result: string;
    cover: { light: CoverAsset; dark: CoverAsset };
  };
  filters: readonly (typeof categories)[number][];
  role?: string;
  organization?: string;
  duration?: string;
  status: string;
  stack: readonly string[];
  link?: { label: string; url: `https://${string}` };
  metrics?: readonly { value: string; label: string }[];
  metricContext?: string;
  architecture?: readonly ArchRow[];
  /** Shown under Selected work on the home page. */
  featured?: boolean;
  figure?: { source: number; alt: string; caption: string; aspectRatio: number };
  sections: readonly { title: string; text: string }[];
}

export const projects: readonly Project[] = [
  {
    slug: 'indoor-localization',
    featured: true,
    card: {
      title: 'Indoor Localization',
      label: 'Deep Learning',
      detail: 'Predicts building, floor, and position from Wi-Fi signals.',
      tags: ['Autoencoders', 'Multi-task learning'],
      result: '7.27 m coordinate RMSE',
      cover: {
        light: require('../../assets/projects/covers/indoor-localization-results.webp'),
        dark: require('../../assets/projects/covers/indoor-localization-results.webp'),
      },
    },
    title: 'Multi-Task Deep Learning for Indoor Localization',
    summary: 'Wi-Fi fingerprinting for building, floor, and coordinate prediction. The portfolio reports a coordinate RMSE of 7.27 m.',
    category: 'Research',
    filters: ['Research'],
    role: 'Researcher & Engineer',
    organization: 'National Taiwan University of Science and Technology',
    status: 'Unpublished research',
    stack: ['UJIIndoorLoc', 'Convolutional autoencoders', 'Multi-task learning'],
    metrics: [
      { value: '99.73%', label: 'Building accuracy' },
      { value: '93.43%', label: 'Floor accuracy' },
      { value: '7.27 m', label: 'Coordinate RMSE' },
    ],
    metricContext: 'The portfolio’s UJIIndoorLoc test output reports these three metrics together. The 7.27 m coordinate RMSE was below the project’s 10 m target. The exact test inputs and checkpoint would be needed to reproduce the run.',
    architecture: [
      { nodes: [{ title: 'Wi-Fi fingerprint', detail: '520 access-point signals' }] },
      { nodes: [{ title: 'Preprocessing and augmentation', detail: 'standardize, drop readings, add noise' }] },
      { nodes: [
        { title: 'Vector branch', detail: 'standardized features', tone: 'green' },
        { title: 'Convolutional branch', detail: '23 × 23 grid', tone: 'blue' },
      ] },
      { nodes: [{ title: 'Fused representation', tone: 'violet' }] },
      { nodes: [
        { title: 'Building', detail: 'classify', tone: 'amber' },
        { title: 'Floor', detail: 'classify', tone: 'amber' },
        { title: 'Coordinates', detail: 'regress', tone: 'amber' },
      ] },
    ],
    figure: {
      source: require('../../assets/projects/indoor-localization-results.webp'),
      alt: 'Building and floor confusion matrices, a histogram of position error, and predicted against true coordinates.',
      caption: 'Test-set evaluation: confusion matrices, error distribution, and predicted positions.',
      aspectRatio: 1031 / 900,
    },
    sections: [
      { title: 'Problem', text: 'Wi-Fi signal strengths are sparse and noisy. Reflections and differences between devices change fingerprints, and similar signals across floors introduce ambiguity.' },
      { title: 'Contribution', text: 'I reviewed published architectures, prepared the dataset, trained model variants, and evaluated building, floor, and coordinate predictions.' },
      { title: 'Method and architecture', text: 'The documented fusion model encodes each fingerprint as both a standardized feature vector and a 23 × 23 grid for a convolutional branch. It combines the branch outputs before sending them to separate heads for building, floor, and coordinate predictions.' },
      {
        title: 'Why this works',
        text: 'The vector branch gives the model access to individual access-point readings, while the convolutional branch learns combinations in the reshaped signal. During training, I dropped some readings and added noise to simulate missing access points and fluctuating signals. The building and floor heads give the shared representation coarse location cues, and the coordinate head trains it to distinguish nearby points. Together, these choices give the model several ways to learn from sparse fingerprints.',
      },
      { title: 'Experiments', text: 'I used LCVAE-CNN and EA-CNN as references when selecting and modifying candidate architectures. I also investigated convolutional autoencoders, attention, LSTMs, and mixtures of experts.' },
      { title: 'Limitations and lessons', text: 'The reported numbers show how the model performed in my experiments. A head-to-head comparison with prior research would require the same data split, preprocessing, and metric definitions. To test what drove the result, I would remove the convolutional branch, the signal augmentation, and the auxiliary classification heads one at a time and measure the change on that same split.' },
    ],
  },
  {
    slug: 'parkinsons-edge-ai',
    featured: true,
    card: {
      title: 'Parkinson’s Assessment',
      label: 'Edge AI',
      detail: 'Runs compressed research models natively on mobile phones.',
      tags: ['Kotlin', 'Swift', 'Flutter'],
      result: 'Android + iOS prototype',
      cover: {
        light: require('../../assets/projects/covers/parkinsons-screens.webp'),
        dark: require('../../assets/projects/covers/parkinsons-screens.webp'),
      },
    },
    title: "Cross-Platform On-Device AI for Parkinson’s Assessment",
    summary: 'Integrated compressed research models into Android and iOS inference pipelines and profiled mobile performance.',
    category: 'Edge AI',
    filters: ['Research', 'Edge AI', 'Mobile'],
    role: 'Mobile AI deployment and benchmarking contributor',
    organization: 'National Taiwan University of Science and Technology',
    status: 'Research prototype',
    stack: ['Kotlin', 'Swift', 'Flutter', 'Apptim', 'Xcode Developer Tools'],
    architecture: [
      { nodes: [{ title: 'Biomechanical sensor data' }] },
      { nodes: [{ title: 'Tensor preprocessing' }] },
      { nodes: [
        { title: 'Android', detail: 'Kotlin native inference', tone: 'green' },
        { title: 'iOS', detail: 'Swift native inference', tone: 'blue' },
      ] },
      { nodes: [{ title: 'Shared Flutter interface', tone: 'violet' }] },
    ],
    figure: {
      source: require('../../assets/projects/parkinsons-screens.webp'),
      alt: 'Three Android screens showing model information, a per-person prediction with a sensor chart, and the prediction log manager.',
      caption: 'The Android build: model info, per-person prediction, and prediction logs.',
      aspectRatio: 1060 / 840,
    },
    sections: [
      { title: 'Problem', text: 'The research team needed a way to run compressed models on Android and iOS and observe how inference behaved on mobile hardware.' },
      { title: 'Contribution', text: 'I integrated compressed models, built native Kotlin and Swift inference paths, connected them to a Flutter interface, and profiled the apps with Apptim and Xcode Developer Tools. The work built on the team’s model training and compression research.' },
      { title: 'Architecture', text: 'At a high level, the app formatted biomechanical sensor inputs as tensors, ran inference in each platform’s native runtime, and processed the outputs for the Flutter interface.' },
      {
        title: 'Why this works',
        text: 'I kept the tensor preparation and model calls in the native inference paths while sharing the user interface in Flutter. The native paths let each platform use its own runtime, and the shared interface gives both builds the same place to present results. Profiling the prototype on actual devices let me observe the performance of the integrated app.',
      },
      { title: 'Results', text: 'The prototype demonstrated model integration and performance profiling on both mobile platforms.' },
      { title: 'Limitations and lessons', text: 'A device comparison requires the original logs and exact runtime, model, and device configurations. Clinical performance is outside the scope of this deployment work.' },
    ],
  },
  {
    slug: 'senara',
    featured: true,
    card: {
      title: 'Senara',
      label: 'Computer Vision',
      detail: 'Spoken chord coaching for blind and low-vision guitar learners.',
      tags: ['MediaPipe', 'OpenCV', 'Core ML'],
      result: 'On-device prototype',
      cover: {
        light: require('../../assets/projects/senara-card.jpg'),
        dark: require('../../assets/projects/senara-card.jpg'),
      },
    },
    title: 'Senara',
    summary: 'An accessible guitar learning companion that uses on-device computer vision and audio guidance for chord practice.',
    category: 'Applied AI',
    filters: ['Applied AI', 'Edge AI', 'Mobile'],
    role: 'Vision and coach-flow engineer',
    organization: 'Apple Developer Academy',
    duration: '45 days',
    status: 'Prototype',
    stack: ['Python', 'MediaPipe', 'OpenCV', 'Create ML', 'Core ML'],
    architecture: [
      { nodes: [{ title: 'Camera frame' }] },
      { nodes: [
        { title: 'Fret detector', detail: 'Create ML', tone: 'green' },
        { title: 'Hand landmarks', detail: 'MediaPipe', tone: 'green' },
        { title: 'Chord detector', detail: 'Create ML, on a hand crop', tone: 'blue' },
      ] },
      { nodes: [{ title: 'Chord-first check', detail: 'whole hand, then one finger at a time', tone: 'violet' }] },
      { nodes: [{ title: 'Strum check', detail: 'microphone, chord sound', tone: 'blue' }] },
      { nodes: [{ title: 'Spoken coaching', detail: 'templates, one correction at a time', tone: 'amber' }] },
    ],
    figure: {
      source: require('../../assets/projects/senara.jpg'),
      alt: 'Guitar fretboard with detected finger landmarks, string positions, and fret boundaries drawn over the camera image.',
      caption: 'Senara’s prototype debugging view during a chord placement check.',
      aspectRatio: 530 / 406,
    },
    sections: [
      { title: 'Problem', text: 'Blind and low-vision guitar learners need to confirm hand placement and correct individual fingers without relying on a camera preview.' },
      { title: 'Contribution', text: 'I owned computer vision experiments and the coaching flow in a five-person team. I worked on locating fingers on the fretboard, integrating an offline Core ML chord detector, and deciding when the coach should speak.' },
      { title: 'Method and architecture', text: 'The coach checks the whole hand shape first. If it cannot recognize the chord, it checks finger positions against a fret grid and gives one spoken correction at a time.' },
      {
        title: 'Why this works',
        text: 'The whole-hand check answers whether the player is holding the chord. The finger-level fallback answers what to move when the chord is uncertain. Speaking one correction at a time gives the learner a concrete next action without needing to see the screen, and running the detector on-device lets practice continue offline.',
      },
      { title: 'Experiments and results', text: 'I compared hand-landmark classification, per-finger rules, and an on-device detector trained with Create ML. Checks on our camera frames exposed a gap between dataset performance and real practice conditions, including confusion between A and D.' },
      { title: 'Limitations and lessons', text: 'Camera angle, unstable landmarks, and sparse labels limited what the prototype could reliably judge. The next evaluation needs labeled footage from the intended setup and a consistent per-chord test protocol.' },
    ],
  },
  {
    slug: 'loom4',
    featured: true,
    card: {
      title: 'Loom4',
      label: 'Text-to-SQL',
      detail: 'Plain-language business questions, answered from your own database.',
      tags: ['FastAPI', 'Neo4j', 'Rust'],
      result: 'Product in use',
      cover: {
        light: require('../../assets/projects/covers/loom4-light.webp'),
        dark: require('../../assets/projects/covers/loom4.webp'),
      },
    },
    title: 'Loom4: AI Business Intelligence on Your Own Servers',
    summary: 'A product from Kedata Indonesia that lets staff ask business questions in plain language and answers from a knowledge graph of their own databases, without data leaving their infrastructure.',
    category: 'Generative AI',
    filters: ['Generative AI', 'Backend'],
    role: 'Backend engineer',
    organization: 'Kedata Indonesia',
    status: 'Product in use; Rust rewrite in progress',
    stack: ['Python', 'FastAPI', 'FastMCP', 'Neo4j', 'MongoDB', 'Ollama', 'Rust', 'Axum'],
    link: { label: 'Visit loom4.kedata.cloud', url: 'https://loom4.kedata.cloud/' },
    architecture: [
      { nodes: [{ title: 'Business question' }] },
      { nodes: [{ title: 'Tool selector', detail: 'patterns and embeddings', tone: 'violet' }] },
      { nodes: [
        { title: 'Knowledge graph', detail: 'tables, joins, business concepts', tone: 'green' },
        { title: 'Schema fallback', detail: 'when the graph finds nothing', tone: 'slate' },
      ] },
      { nodes: [{ title: 'SQL generation', detail: 'local model with schema, joins, sample rows', tone: 'blue' }] },
      { nodes: [{ title: 'Validation', detail: 'up to two retries on syntax errors', tone: 'violet' }] },
      { nodes: [{ title: 'Connected database', detail: 'runs the query, returns the answer' }] },
    ],
    sections: [
      { title: 'Problem', text: 'The answer to a business question sits in a database, but getting it takes someone who knows SQL and which of hundreds of tables join. The data also cannot be sent to an outside AI service, so the models and the knowledge about the schema have to live on the customer’s own servers.' },
      { title: 'Contribution', text: 'I wrote most of the Python backend (73 of its 151 commits) and a share of the SQL service and the web app. That covers connecting a customer’s own database, importing its schema into the knowledge graph, choosing which tool answers a question, generating and checking the SQL, business concepts, teams and sharing, and security hardening. Since October 2026 I have also been rebuilding the backend in Rust. A teammate built most of the web interface.' },
      { title: 'Method and architecture', text: 'A question first goes to a tool selector. The knowledge-graph search then finds the tables, columns, relationships and business concepts that matter, and adds sample rows and short column summaries. A model served locally through Ollama writes the SQL. A validation step checks it, a failed syntax check gets up to two retries, and the query runs on the database the user connected.' },
      {
        title: 'Why this works',
        text: 'The model never has to guess the schema: it receives the relevant tables, join paths and real example values, and the prompt requires exact table and column names. When the graph search finds nothing relevant, the backend reads the schema directly instead of returning an empty answer. When a relationship is not declared, joins are inferred from column names. Tool selection mixes pattern matching with embeddings, so known phrasings route fast and paraphrases still land on the right tool.',
      },
      { title: 'Decisions and trade-offs', text: 'The graph store runs as a single Neo4j database with a user filter on every search, because Community Edition cannot give each user a database; the cost is that isolation depends on every query carrying that filter. Neo4j is optional in the health check, so the service stays up without it. Timeouts grew from 30 to 300 seconds after slow concept generation on CPU-only servers, and knowledge processing runs in the background with a status endpoint. The Rust monolith replaces three services (the FastAPI backend, the SQL service and the web server) with one binary, and it keeps Python-compatible behaviour, including tokens, password hashing and encrypted secrets, so existing users and stored data keep working.' },
      { title: 'Limitations and lessons', text: 'I do not have a published evaluation set for the SQL answers, so this page makes no accuracy claim. The Rust rewrite is in progress and not every endpoint has moved yet. On customer hardware, the slowest step is the language model, so the design has to plan for waiting: background jobs, long timeouts and a fallback when search comes back empty.' },
    ],
  },
  {
    slug: 'self-hosted-ci-runners',
    card: {
      title: 'Self-Hosted CI Runners',
      label: 'CI Infrastructure',
      detail: 'Runs GitHub Actions jobs for private repositories on our own server.',
      tags: ['GitHub Actions', 'Docker', 'Dokploy'],
      result: 'Running CI in two repositories',
      cover: {
        light: require('../../assets/projects/covers/ci-runners-light.webp'),
        dark: require('../../assets/projects/covers/ci-runners.webp'),
      },
    },
    title: 'Self-Hosted GitHub Actions Runners',
    summary: 'Two kinds of GitHub Actions runner for Kedata Indonesia’s private repositories, deployed as containers on our own server: a light one for lint, builds and unit tests, and one with its own Docker daemon.',
    category: 'DevOps',
    filters: ['DevOps'],
    role: 'Backend engineer',
    organization: 'Kedata Indonesia',
    status: 'Light runners in use; Docker runner awaiting its first job',
    stack: ['GitHub Actions', 'Docker', 'Docker Compose', 'Docker-in-Docker', 'Dokploy', 'Bash'],
    architecture: [
      { nodes: [{ title: 'Push or pull request' }] },
      { nodes: [{ title: 'GitHub Actions queue', detail: 'the job’s label picks the runner', tone: 'violet' }] },
      { nodes: [
        { title: 'Light runner', detail: 'two replicas, no Docker', tone: 'green' },
        { title: 'Docker runner', detail: 're-registers per job', tone: 'blue' },
      ] },
      { nodes: [
        { title: 'Lint, build, test', tone: 'green' },
        { title: 'Its own Docker daemon', detail: 'databases and image builds', tone: 'blue' },
      ] },
      { nodes: [{ title: 'Check result on GitHub', tone: 'amber' }] },
    ],
    figure: {
      source: require('../../assets/projects/ci-runners-log.webp'),
      alt: 'Runner log with success lines for connecting to GitHub, adding the runner and saving its settings, ending with “Listening for Jobs”.',
      caption: 'The Docker runner registers with GitHub and waits for a job.',
      aspectRatio: 820 / 404,
    },
    sections: [
      { title: 'Problem', text: 'GitHub-hosted runner minutes were no longer available to the organization, so jobs in its private repositories did not start and pull requests had no working checks. CI had to move to a server we manage, without giving every job control over that server.' },
      { title: 'Contribution', text: 'I designed the two-runner setup and wrote its Compose files, the cleanup script, example workflows, and the guide for connecting a repository. I also moved the first repository, a Go backend, to the light runner. A teammate adapted the workflow of the second one, a Go and Nuxt application.' },
      { title: 'Method and architecture', text: 'The runners are containers managed with Dokploy. A workflow chooses one through its runs-on label. The light runner has two replicas and handles linting, builds and unit tests. The Docker runner is paired with a separate Docker daemon that listens only on the loopback interface they share, so a job can start a database or build an image there. Before each job, a hook removes the containers, networks and volumes left by earlier ones. Images and build cache stay until the disk is 80% full.' },
      {
        title: 'Why this works',
        text: 'The runners connect out to GitHub and pick up work from there, so the server needs no domain or open port for them. Most checks never need Docker, so they run where no Docker daemon is available at all. Jobs that do need it get a daemon separate from the one that runs the server’s own containers. Ports published by a job appear on localhost, as they do on GitHub-hosted runners, so existing workflows should need little more than a new label.',
      },
      { title: 'Decisions and trade-offs', text: 'I never mount the host’s docker.sock, because that would let any job control every container on the server. The cost is a second daemon, which has to run privileged. Public repositories stay disconnected, since a stranger’s pull request could run code on our machine. Databases start inside the job instead of being shared, so each run begins empty and uses the version its project expects, at the cost of startup time. The Docker runner is ephemeral and registers again after every job. The light runner currently keeps its registration, so files from one job can still be there for the next.' },
      { title: 'Results', text: 'The light runner has run real CI for both repositories, and their checks pass. The Go backend runs vet, build and race tests. The Go and Nuxt application runs its type check, builds and Go tests, but its MongoDB integration tests are skipped there because the light runner has no Docker. The Docker runner is registered and waiting. In a local trial it passed 39 MongoDB tests, built an image, handled bind mounts and cleaned up between jobs, but it has not run a real CI job yet.' },
      { title: 'Limitations and lessons', text: 'This setup has only just started running, so I have no reliability or cost figures to report. The privileged daemon is not a strong security boundary: the Docker runner belongs on a separate server that holds nothing but CI. The runner image still uses the latest tag and should be pinned so that updates are deliberate. The skipped database tests were the most useful lesson: a green check only proves what actually ran. The next step is to move those tests to the Docker runner and confirm in the log that none are skipped.' },
    ],
  },
  {
    slug: "transify",
    card: {
      title: "Transify",
      label: "Accessibility",
      detail: "Translates spoken Indonesian into SIBI sign language.",
      tags: ["Kotlin", "Android", "NestJS"],
      result: "Award winner · UNITY #12",
      cover: {
        light: require('../../assets/projects/covers/transify.webp'),
        dark: require('../../assets/projects/covers/transify.webp'),
      },
    },
    title: "Transify: Speech to Indonesian Sign Language",
    summary: "An Android app that turns spoken Indonesian into SIBI (Sistem Isyarat Bahasa Indonesia) to ease communication with deaf and hard-of-hearing people.",
    category: "Mobile",
    filters: ["Mobile", "Backend"],
    role: "Full stack (mobile and back end)",
    organization: "Personal project",
    status: "Award winner at UNITY #12",
    stack: ["Android", "Kotlin", "NestJS"],
    figure: {
      source: require('../../assets/projects/covers/transify.webp'),
      alt: 'Three phone screens showing SIBI sign videos and speech input.',
      caption: 'Speech input and the matching SIBI signs.',
      aspectRatio: 16 / 9,
    },
    sections: [
      { title: "Problem", text: "Deaf and hard-of-hearing people in Indonesia face communication barriers with people who do not sign." },
      { title: "Contribution", text: "I took the idea to a working application, leading the whole development cycle and designing and building both the mobile app and the backend." },
      { title: "How it works", text: "The app captures speech, converts it to text, and shows the matching SIBI signs with the recognised words." },
    ],
  },
  {
    slug: "astrid-log-analysis",
    card: {
      title: "ASTRID Log Analysis",
      label: "GenAI + RPA",
      detail: "Automates sentiment and topic analysis of HR chatbot logs.",
      tags: ["Python", "UiPath", "GenAI"],
      result: "Top 5 · ICStar Hackathon 2024",
      cover: {
        light: require('../../assets/projects/covers/astrid.webp'),
        dark: require('../../assets/projects/covers/astrid.webp'),
      },
    },
    title: "Chat Log Analysis for ASTRID GPT",
    summary: "A hackathon system that analyses HR chatbot logs for sentiment, topics, and recommendations, built for an Indosat Ooredoo Hutchison use case with dummy data.",
    category: "Applied AI",
    filters: ["Applied AI", "Generative AI"],
    role: "ML engineer",
    organization: "ICStar Hackathon 2024",
    status: "Hackathon prototype",
    stack: ["Python", "UiPath", "Generative AI"],
    figure: {
      source: require('../../assets/projects/covers/astrid.webp'),
      alt: 'HR analysis output listing suggestions and the most discussed topics per period.',
      caption: 'Sample output generated from dummy data.',
      aspectRatio: 16 / 9,
    },
    sections: [
      { title: "Problem", text: "Reviewing chatbot logs by hand took about 20 minutes per log." },
      { title: "Approach", text: "Robotic process automation moves the logs through the pipeline, and generative AI performs sentiment analysis, topic modelling, and writes actionable recommendations." },
      { title: "Results", text: "The team reported that processing time fell from 20 minutes to 3 minutes per log. The work used dummy data." },
    ],
  },
  {
    slug: "agrodry",
    card: {
      title: "AgroDry",
      label: "IoT",
      detail: "Monitors and controls crop drying equipment from a phone.",
      tags: ["Kotlin", "Android", "Firebase"],
      result: "Client app",
      cover: {
        light: require('../../assets/projects/covers/agrodry.webp'),
        dark: require('../../assets/projects/covers/agrodry.webp'),
      },
    },
    title: "AgroDry: IoT Control for Crop Drying",
    summary: "An Android app that monitors and controls temperature and humidity in drying equipment for tobacco and other farm commodities.",
    category: "Mobile",
    filters: ["Mobile"],
    role: "Mobile engineer (Android)",
    organization: "PT Helber Elektronika Indonesia",
    status: "Client project",
    stack: ["Android", "Kotlin", "Firebase", "IoT"],
    figure: {
      source: require('../../assets/projects/covers/agrodry.webp'),
      alt: 'Phone screens showing commodity information, live temperature and humidity controls, and operating instructions.',
      caption: 'Commodity information, live control, and instructions.',
      aspectRatio: 16 / 9,
    },
    sections: [
      { title: "Problem", text: "Drying conditions decide the quality of the produce, and poor control risks damaging it." },
      { title: "What it does", text: "Farmers see live temperature and humidity, set the target temperature, stop the heater, and read operating instructions in the app." },
      { title: "Contribution", text: "I built the Android app together with the electrical engineering team." },
    ],
  },
  {
    slug: "travelkuy",
    card: {
      title: "TravelKuy",
      label: "iOS",
      detail: "Packing checklist that recognises hiking gear with on-device ML.",
      tags: ["Swift", "SwiftUI", "Core ML"],
      result: "Swift Student Challenge 2024 entry",
      cover: {
        light: require('../../assets/projects/covers/travelkuy.webp'),
        dark: require('../../assets/projects/covers/travelkuy.webp'),
      },
    },
    title: "TravelKuy: Gear Checks for Hikers",
    summary: "An iOS app that helps hikers prepare for a trip and check off gear using machine learning classification.",
    category: "Mobile",
    filters: ["Mobile", "Applied AI"],
    role: "Mobile engineer (iOS)",
    organization: "Personal project",
    status: "Swift Student Challenge 2024 entry",
    stack: ["Swift", "SwiftUI", "Core ML"],
    figure: {
      source: require('../../assets/projects/covers/travelkuy.webp'),
      alt: 'Two tablets showing a trip plan, detected gear, and the packing list.',
      caption: 'Trip plan, item detection, and packing list.',
      aspectRatio: 16 / 9,
    },
    sections: [
      { title: "Problem", text: "Before a hike I often had to re-check my gear to make sure nothing was left behind." },
      { title: "What it does", text: "Trip plans hold item lists, and image classification identifies items so they can be checked off quickly." },
    ],
  },
  {
    slug: "samakaki",
    card: {
      title: "Samakaki",
      label: "Social",
      detail: "Family social network with lineage tracking.",
      tags: ["Kotlin", "Android"],
      result: "Published on Google Play",
      cover: {
        light: require('../../assets/projects/covers/samakaki.webp'),
        dark: require('../../assets/projects/covers/samakaki.webp'),
      },
    },
    title: "Samakaki: A Family Social Network",
    summary: "A family-friendly social app where members share stories and keep track of their family lineage.",
    category: "Mobile",
    filters: ["Mobile"],
    role: "Mobile engineer (Android)",
    organization: "PT Qatros Teknologi Nusantara",
    status: "Client project",
    stack: ["Android", "Kotlin"],
    link: { label: "View on Google Play", url: "https://play.google.com/store/apps/details?id=com.qatros.samakaki" },
    figure: {
      source: require('../../assets/projects/covers/samakaki.webp'),
      alt: 'Phone screens showing the Samakaki logo, a family tree, and the social feed.',
      caption: 'Family tree and feed.',
      aspectRatio: 16 / 9,
    },
    sections: [
      { title: "Product", text: "Samakaki connects family members through shared moments and stories, with a family tree for exploring and maintaining their history." },
      { title: "Contribution", text: "I built the Android app as part of the Qatros mobile team, taking part in design, development, and launch." },
    ],
  },
];

export function findProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
