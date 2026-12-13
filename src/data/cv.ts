// Single source of truth for the site. To update the CV, edit this file and
// replace public/cv_Edoardo_Gennaretti.pdf.

import type { ImageMetadata } from 'astro';
import dailyFactsShot from '../assets/apps/daily-facts.png';
import gymLogShot from '../assets/apps/gym-log.png';
import atmosiaLogo from '../assets/logos/atmosia.png';
import captureTheFlameLogo from '../assets/logos/capture-the-flame.png';
import cyberChallengeLogo from '../assets/logos/cyberchallenge.png';
import dpiLogo from '../assets/logos/dpi.png';
import polimiLogo from '../assets/logos/polimi.png';
import uicLogo from '../assets/logos/uic.png';
import type { IconName } from '../components/icons';
import type { ArtName } from '../components/art';

export interface Link {
  label: string;
  href: string;
  icon: 'github' | 'linkedin' | 'mail' | 'file';
  primary?: boolean;
}

export interface Entry {
  org: string;
  role: string;
  period: string;
  location?: string;
  href?: string;
  tags?: string[];
  bullets: string[];
  /** Shown in a small square beside the entry: a logo, or an icon when there is no logo. */
  logo?: { image: ImageMetadata } | { icon: IconName };
}

export interface Project {
  title: string;
  description: string;
  tags: string[];
  href?: string;
  /** A phone screenshot shown beside the description. */
  image?: { src: ImageMetadata; alt: string };
  /** A drawing shown across the top of the card. */
  art?: ArtName;
}

export interface SkillGroup {
  label: string;
  items: string[];
}

export const profile = {
  name: 'Edoardo Gennaretti',
  tagline: 'MS Computer Science @ UIC & PoliMi · Security research',
  location: 'Chicago, IL',
  bio: [
    'I am a Computer Science master’s student in the double degree program between the University of Illinois Chicago (UIC) and Politecnico di Milano (PoliMi).',
    'For my thesis, I am studying how malicious skills can hijack AI agents, and how to stop them. I also play CTFs, where I was a CyberChallenge.IT national finalist, and write challenges for the ones I help organize.',
    'I am looking for an internship or a full-time role in security or software engineering.',
  ],
  description:
    'Personal site of Edoardo Gennaretti, an MS Computer Science student at UIC and Politecnico di Milano working on systems and AI security, fuzzing and CTFs.',
};

export const links: Link[] = [
  { label: 'GitHub', href: 'https://github.com/edogenna', icon: 'github' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/edoardogennaretti', icon: 'linkedin' },
  { label: 'Email', href: 'mailto:edo.gennaretti@gmail.com', icon: 'mail' },
  { label: 'CV', href: '/cv_Edoardo_Gennaretti.pdf', icon: 'file', primary: true },
];

export const research: Entry[] = [
  {
    org: 'Master’s Thesis: Security of AI Agents',
    logo: { icon: 'cap' },
    role: 'UIC & Politecnico di Milano',
    period: 'In progress',
    tags: ['Python', 'MCP', 'OpenClaw'],
    bullets: [
      'Studying the security of AI agent frameworks, starting from OpenClaw and its ecosystem of third-party MCP skills.',
      'Analyzing how a malicious skill can exploit and manipulate an agent, and building access controls to stop it.',
    ],
  },
  {
    org: 'Discovery Partners Institute (DPI)',
    logo: { image: dpiLogo },
    role: 'Graduate Student Researcher · Systems and Internet Security Lab',
    period: 'Nov 2025 – Present',
    location: 'Chicago, IL',
    tags: ['Python', 'Fuzzing', 'OCPP'],
    bullets: [
      'Contributing to OCPPStorm, a fuzzing framework that finds vulnerabilities in OCPP, the protocol between EV chargers and servers.',
      'Extending it in Python so it can test other EV charging protocols too.',
    ],
  },
];

export const experience: Entry[] = [
  {
    org: 'UIC Capture the Flame',
    logo: { image: captureTheFlameLogo },
    role: 'Organizer & Challenge Author',
    period: 'Oct 2025 – Apr 2026',
    location: 'Chicago, IL',
    href: 'https://github.com/edogenna/Capture-The-Flame/tree/main',
    bullets: [
      'Co-organized a city-wide CTF at UIC with 100+ participants from Chicago-area universities and helped run its infrastructure.',
      'Designed 5 beginner-level challenges in reverse engineering and cryptography for students new to cybersecurity, and tested many more.',
    ],
  },
  {
    org: 'CyberChallenge.IT',
    logo: { image: cyberChallengeLogo },
    role: 'CTF National Finalist',
    period: 'Jan 2025 – Jul 2025',
    location: 'Milan, Italy',
    href: 'https://cyberchallenge.it/',
    bullets: [
      'One of 6 students, out of 250+ at PoliMi, chosen to represent the university at the national Attack/Defense final.',
      'Completed 12 weeks of training in cryptography, web and network security, and malware analysis, with a focus on binary exploitation.',
    ],
  },
  {
    org: 'Atmosia (start-up)',
    logo: { image: atmosiaLogo },
    role: 'Co-founder & Software Developer',
    period: 'Oct 2021 – Nov 2023',
    location: 'Milan, Italy',
    href: 'https://enhanceuniversity.eu/challenge-winners/#:~:text=2%2C%20Team%209-,Atmosia,-Atmosia%20provides%20a',
    bullets: [
      'Co-founded a ClimateTech start-up building a personal IoT device, so people could see how much pollution was in the air around them.',
      'Raised €35,000 in grant funding and won a one-year incubation at the ENHANCE Challenge, run by an alliance of European tech universities.',
      'Wrote the embedded C firmware that reads the sensors in real time (PM2.5, TVOC, temperature, humidity, etc.), and the dashboard that shows the data.',
    ],
  },
];

export const projects: Project[] = [
  {
    title: 'Capture the Flame: CTF Challenges',
    art: 'terminal',
    href: 'https://github.com/edogenna/Capture-The-Flame/tree/main',
    tags: ['C', 'Python', 'Reverse engineering', 'Crypto'],
    description:
      'Five challenges I wrote for UIC’s intercollegiate CTF: three C crackmes (a product-key checker with checksum and XOR constraints, a flag check split across functions, and a password hidden with XOR), a Python payload hidden behind Fernet encryption, and a SHA-256 password-cracking task.',
  },
  {
    title: 'Deep Learning: Image Classification & Segmentation',
    art: 'network',
    href: 'https://github.com/edogenna/Artificial-Neural-Network-and-Deep-Learning',
    tags: ['Python', 'TensorFlow', 'Keras'],
    description:
      'Two image models built in a team of four. The first sorts blood cells into 8 classes with 0.86 accuracy: we fine-tuned ConvNeXtBase after testing 10+ architectures with RandAug. The second, a transformer UNet written from scratch, segments grayscale images of Martian terrain at 0.70 mIoU with custom post-processing.',
  },
  {
    title: 'My Shelfie',
    art: 'shelf',
    href: 'https://github.com/edogenna/My-Shelfie-progetto-ing-sw-22-23',
    tags: ['Java', 'RMI', 'Sockets', 'JUnit'],
    description:
      'A multiplayer Java version of the board game, built in a team of four. Players connect over RMI or sockets and can use either a CLI or a GUI. Games can be saved and reloaded, and a player who disconnects can rejoin. The code follows the MVC pattern, and the game logic is tested with JUnit.',
  },
  {
    title: 'Wordle in C',
    art: 'tiles',
    href: 'https://github.com/edogenna/Wordle-Game-Project-API-2022',
    tags: ['C11', 'Data structures', 'Valgrind'],
    description:
      'Wordle in C11, tuned to pass strict memory and speed limits. A custom binary search tree with linked lists filters thousands of admissible words in real time after each guess. I debugged it with Valgrind, AddressSanitizer and GDB.',
  },
  {
    title: 'MasterZ Solana',
    art: 'token',
    href: 'https://github.com/edogenna/MasterZ-Solana',
    tags: ['TypeScript', 'Solana', 'web3.js', 'SPL Token'],
    description:
      'TypeScript scripts from the MasterZ Solana course that go through the life of a token on devnet: generating a keypair, requesting an airdrop, creating an SPL token mint, minting to an associated token account and transferring tokens to a new wallet.',
  },
  {
    title: 'Digital Logic: VHDL Hardware Module',
    art: 'waveform',
    href: 'https://github.com/edogenna/Digital-Logic-Project-2023',
    tags: ['VHDL', 'Vivado', 'FSM'],
    description:
      'A hardware component I designed with a partner, graded 30 / 30. It reads a memory address and an output channel from a 1-bit serial input, then sends the word stored at that address to one of four 8-bit outputs. We verified it with testbenches for corner cases, resets in the middle of a run and stress runs.',
  },
];

export const aiTools = {
  intro:
    'I use both of these apps every day. I built them with LLMs and AI coding agents: I come up with the idea and the requirements, then work with the agents to design, write, test and ship the code. Both are installable web apps that work offline and keep all data on the device, with no account or backend server.',
  apps: [
    {
      title: 'Daily Facts',
      href: '/daily-facts/',
      tags: ['PWA', 'JavaScript', 'Barcode scanning', 'Open Food Facts'],
      image: {
        src: dailyFactsShot,
        alt: 'Daily Facts on a phone, with a sample day: 1,232 of 2,000 kcal eaten, and bars for protein, carbohydrate and fat.',
      },
      description:
        'A food diary that installs on the iPhone home screen. Scan a barcode or search Open Food Facts to log calories and macros, save your own foods and recipes, and track your daily goals. Backups can be exported and restored.',
    },
    {
      title: 'Gym Log',
      href: '/gym-planner/',
      tags: ['PWA', 'JavaScript', 'Offline'],
      image: {
        src: gymLogShot,
        alt: 'Gym Log on a phone, during a sample Push workout: three bench press sets with weight and reps, and the rest timer at 2:00.',
      },
      description:
        'A workout logger. Build a program split into days, then log sets, reps and weight while a rest timer beeps or vibrates between sets. It also tracks cardio distance and pace, and imports or exports your history as CSV.',
    },
  ] satisfies Project[],
};

export const education: Entry[] = [
  {
    org: 'University of Illinois Chicago (UIC)',
    logo: { image: uicLogo },
    role: 'M.S. in Computer Science',
    period: 'Feb 2025 – Exp. Sept 2027',
    location: 'Chicago, IL',
    bullets: [
      'Double degree program with Politecnico di Milano.',
      'Courses: Network Security, Computer Systems Security, Cryptography, Neural Networks, Intro to AI, Intro to ML.',
    ],
  },
  {
    org: 'Politecnico di Milano (PoliMi)',
    logo: { image: polimiLogo },
    role: 'M.S. in Computer Science and Engineering',
    period: 'Mar 2024 – Exp. Sept 2027',
    location: 'Milan, Italy',
    bullets: [
      'Specialization in cybersecurity. GPA 3.8 / 4.0 (28.14 / 30).',
      'Courses: Computer Security, Offensive and Defensive Security, Digital Forensics, Advanced Algorithms and Parallel Programming.',
      'Merit-based scholarship every year for consistently high grades.',
    ],
  },
  {
    org: 'Politecnico di Milano (PoliMi)',
    logo: { image: polimiLogo },
    role: 'B.S. in Computer Science and Engineering',
    period: 'Sep 2020 – Mar 2024',
    location: 'Milan, Italy',
    bullets: [
      'Final grade 106 / 110, top 8% of the class.',
      'Merit scholarship as a top incoming freshman, and tuition discounts every year.',
      'Athens program: a week-long intensive course on extreme value statistics at MINES ParisTech.',
    ],
  },
];

export const skills: SkillGroup[] = [
  { label: 'Security', items: ['Reverse engineering', 'Binary exploitation', 'Vulnerability analysis', 'Web security', 'Fuzzing'] },
  { label: 'Programming', items: ['C', 'C++', 'Python', 'Java', 'SQL', 'Assembly'] },
  { label: 'Tools', items: ['Ghidra', 'IDA Pro', 'pwntools', 'GDB', 'Burp Suite', 'Wireshark', 'Docker', 'Git', 'Linux'] },
  { label: 'Languages', items: ['Italian (native)', 'English (fluent)'] },
];
