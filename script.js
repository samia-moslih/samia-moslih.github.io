const copy = {
  en: {
    eyebrow: 'COMPUTER SCIENCE STUDENT · MARRAKECH, MOROCCO', role: 'Networks, Systems & Cybersecurity',
    intro: 'I build a strong foundation in secure networks and systems through hands-on academic projects. Preparing to pursue a Master’s degree in France.',
    contactMe: 'Get in touch', viewGithub: 'View GitHub', studentAt: 'Cadi Ayyad University · BSc Computer Science',
    statYears: 'years of CS studies', statProjects: 'project areas', statLanguages: 'languages', statFocus: 'Focused on cybersecurity',
    tabOverview: 'Overview', tabProjects: 'Projects', tabSkills: 'Skills', tabJourney: 'Journey', tabCredentials: 'Credentials',
    overviewEyebrow: 'A LITTLE ABOUT ME', overviewTitle: 'Curious by nature.<br><span class="gradient-text">Security-minded by choice.</span>',
    aboutP1: 'I’m a third-year Computer Science student at Cadi Ayyad University, specializing in Networks, Systems and Cybersecurity. I enjoy understanding how systems communicate—and how to make that communication safer.',
    aboutP2: 'My coursework has taken me from configuring core network services to exploring web security, traffic analysis and cryptographic algorithms in controlled lab environments. I’m now preparing for a Master’s degree in France to deepen my expertise in cybersecurity and information systems security.',
    currentlyExploring: 'CURRENTLY EXPLORING', openTo: 'FUTURE GOAL', goalTitle: 'Master’s in France', goalText: 'Continuing my studies in cybersecurity and information systems security.',
    basedIn: 'Based in', university: 'University', degreeLabel: 'Program', degreeValue: 'BSc Computer Science', highlightsTitle: 'What I’ve been working on', handsOn: 'HANDS-ON LEARNING',
    highlightNetwork: 'DNS, DHCP and Apache/HTTPS configuration and hardening.', highlightCyber: 'Reconnaissance, web security and network attack analysis in labs.', highlightCrypto: 'Classical and public-key algorithms, from Vigenère to RSA.', exploreProjects: 'Explore projects ↗',
    projectEyebrow: 'SELECTED ACADEMIC WORK', projectTitle: 'Learning by <span class="gradient-text">building and testing.</span>', projectLead: 'Coursework and practical exercises completed in academic lab environments.',
    skillEyebrow: 'TOOLS & KNOWLEDGE', skillTitle: 'My <span class="gradient-text">technical toolkit.</span>', skillLead: 'Skills developed through university coursework and practical labs.',
    languagesEyebrow: 'BEYOND TECH', languagesTitle: 'Languages I speak', native: 'Native',
    journeyEyebrow: 'EDUCATION & DIRECTION', journeyTitle: 'Building my <span class="gradient-text">next chapter.</span>', nextStep: 'NEXT STEP', futureTitle: 'A Master’s degree in France', futureText: 'I’m preparing my Campus France application to continue studying cybersecurity and strengthen my skills in securing systems and networks.',
    credentialEyebrow: 'CERTIFICATES & RECOGNITION', credentialTitle: 'Proof of <span class="gradient-text">progress.</span>', credentialNote: 'Language certificates and academic distinction listed as shown on my CV. Acceptance requirements can vary by institution.',
    contactEyebrow: 'LET’S CONNECT', contactTitle: 'Have a project or opportunity in mind?', contactText: 'I’d be glad to connect and talk about cybersecurity, networks or my academic journey.', sayHello: 'Say hello', footerNote: '· Built with curiosity and care.',
    filterAll: 'All skills', filterNetwork: 'Networking', filterSystems: 'Systems', filterSecurity: 'Security', filterProgramming: 'Programming',
    categories: { network: 'Networks & Services', systems: 'Systems & Platforms', security: 'Cybersecurity', crypto: 'Cryptography', code: 'Programming & Data' },
    schools: [
      { date: '2026–2027 · IN PROGRESS', title: 'BSc Computer Science — Networks, Systems & Cybersecurity', extra: 'Third year · Cadi Ayyad University' },
      { date: '2025–2026', title: 'Applied Computer Science — Year 2', extra: 'Cadi Ayyad University · Grade: 12.94/20' },
      { date: '2024–2025', title: 'Computer Science — Common Core, Year 1', extra: 'Cadi Ayyad University · Grade: 12.79/20' },
      { date: '2023–2024', title: 'Baccalaureate in Physical Sciences', extra: 'Honors: Bien · 15.40/20 · Morocco' }
    ],
    projectData: [
      { icon: '⌘', type: 'NETWORK SERVICES', title: 'Network Services Configuration & Security', description: 'Configured DNS, DHCP and Apache services, including HTTPS with a self-signed certificate. Practiced access management, IP filtering and reducing unnecessary server information exposure.', tags: ['DNS', 'DHCP', 'Apache', 'HTTPS', 'Linux'], url: 'https://github.com/samia-moslih/services-reseau-labs', linkLabel: 'View lab reports ↗' },
      { icon: '▤', type: 'ACADEMIC LAB REPORTS', title: 'Network Services Lab Reports', description: 'A collection of practical reports covering the configuration and study of DHCP, DNS, Apache/HTTPS, FTP, Samba and OpenStack.', tags: ['DHCP', 'DNS', 'Apache', 'FTP', 'Samba', 'OpenStack'], url: 'https://github.com/samia-moslih/services-reseau-labs', linkLabel: 'View lab reports ↗' },
      { icon: '⌘', type: 'CISCO · PACKET TRACER', title: 'Cisco Switching & Routing Labs', description: 'Packet Tracer configurations and documentation covering STP, EtherChannel, DHCPv4, IPv4/IPv6 static routing, RIPv2 and OSPF.', tags: ['Cisco', 'Packet Tracer', 'STP', 'EtherChannel', 'IPv4/IPv6', 'OSPF'], url: 'https://github.com/samia-moslih/Cisco-Networking-Labs-Switching-Routing', linkLabel: 'View Cisco labs ↗' },
      { icon: '◈', type: 'WEB SECURITY LAB', title: 'Cybersecurity & Web Security Labs', description: 'Practiced web security testing with Burp Suite, OWASP ZAP, Nikto and DVWA, plus vulnerability research using CVE details, Exploit-DB, SearchSploit and Metasploit. Password-auditing exercises included John the Ripper, Cain & Abel and Aircrack-ng.', tags: ['Burp Suite', 'OWASP ZAP', 'Nikto', 'DVWA', 'Metasploit'], url: 'https://github.com/samia-moslih/pentesting-labs', linkLabel: 'View pentesting labs ↗' },
      { icon: '⌁', type: 'NETWORK ANALYSIS', title: 'Network Attack Analysis', description: 'Studied ARP and ARP spoofing, plus man-in-the-middle scenarios using Wireshark and Ettercap. Also practiced network monitoring and filtering with PortSentry and iptables in lab environments.', tags: ['ARP-scan', 'Wireshark', 'Ettercap', 'iptables', 'PortSentry'], url: 'https://github.com/samia-moslih/pentesting-labs', linkLabel: 'View pentesting labs ↗' },
      { icon: '⟁', type: 'CRYPTOGRAPHY', title: 'Cryptography Exercises', description: 'Worked through encryption, decryption and manual calculations for Vigenère, Diffie–Hellman, RSA and ElGamal, including discussion of their security properties.', tags: ['Vigenère', 'Diffie–Hellman', 'RSA', 'ElGamal'] },
      { icon: '⌘', type: 'PYTHON · CRYPTOGRAPHY', title: 'Cryptographic Algorithms in Python', description: 'Implemented a Python program to calculate steps in Diffie–Hellman key exchange and RSA as a learning project, turning cryptography concepts into executable examples.', tags: ['Python', 'Diffie–Hellman', 'RSA', 'Cryptography'], url: 'https://github.com/samia-moslih/crypto-python', linkLabel: 'View repository ↗' },
      { icon: '▤', type: 'HTML · CSS · JAVASCRIPT', title: 'Interactive CV Portfolio', description: 'Built a responsive bilingual portfolio with interactive sections for projects, technical skills, education and certificates, using plain HTML, CSS and JavaScript.', tags: ['HTML', 'CSS', 'JavaScript', 'Responsive Design'] },
      { icon: '◈', type: 'ACADEMIC WORKSHOPS · GITHUB', title: 'Pentesting Labs & Workshop Reports', description: 'Repository consolidating academic pentesting lab reports. Reconnaissance and scanning practice includes nslookup, dig, WHOIS, theHarvester, Maltego, Amass, Nmap, Masscan, Gobuster, Dirb, Fierce, Netcat and Netdiscover. Exercises are performed in controlled lab environments.', tags: ['Reconnaissance', 'Scanning', 'Pentesting', 'Lab reports'], url: 'https://github.com/samia-moslih/pentesting-labs', linkLabel: 'View pentesting labs ↗' }
    ],
    skills: {
      network: ['DNS', 'DHCP', 'FTP', 'Apache', 'IPv4 / IPv6', 'Routing', 'Cisco'],
      systems: ['Linux', 'Ubuntu', 'Kali Linux', 'Secure remote access', 'OpenStack', 'VirtualBox'],
      security: ['Network security', 'Web security testing', 'Traffic analysis', 'Service hardening', 'Firewalls', 'Nmap', 'Wireshark', 'Burp Suite', 'OWASP ZAP', 'Metasploit', 'John the Ripper', 'Aircrack-ng', 'SearchSploit'],
      crypto: ['Symmetric cryptography', 'Public-key cryptography', 'Key exchange', 'RSA', 'ElGamal'],
      code: ['Java (OOP)', 'C', 'C++', 'Python (basic)', 'HTML', 'CSS', 'JavaScript', 'SQL / SQLite (basic)', 'UML (basic)']
    },
    credentialData: [
      { icon: '文', title: 'TCF TP — French C2', issuer: 'France Éducation international', date: 'November 2026', detail: 'French proficiency certificate', url: '' },
      { icon: 'A', title: 'EF SET English Certificate — C2', issuer: 'EF SET', date: 'December 2026', detail: 'English proficiency certificate', url: 'https://cert.efset.org/en/NrDcvR' },
      { icon: '★', title: 'Baccalaureate Honors — Bien', issuer: 'Morocco · Physical Sciences', date: '2023–2024', detail: 'Final grade: 15.40/20', url: '' }
    ],
    toastProjects: 'Opening projects', toastFocus: 'Use the tabs to explore the portfolio'
  },
  fr: {
    eyebrow: 'ÉTUDIANTE EN INFORMATIQUE · MARRAKECH, MAROC', role: 'Réseaux, Systèmes & Cybersécurité',
    intro: 'Je développe de solides bases en sécurisation des réseaux et des systèmes grâce à des projets pratiques réalisés dans le cadre de mes études. Je prépare une poursuite en Master en France.',
    contactMe: 'Me contacter', viewGithub: 'Voir GitHub', studentAt: 'Université Cadi Ayyad · Licence Informatique',
    statYears: 'années d’études en informatique', statProjects: 'domaines de projets', statLanguages: 'langues', statFocus: 'Orientée cybersécurité',
    tabOverview: 'Présentation', tabProjects: 'Projets', tabSkills: 'Compétences', tabJourney: 'Parcours', tabCredentials: 'Certificats',
    overviewEyebrow: 'À PROPOS DE MOI', overviewTitle: 'Curieuse de nature.<br><span class="gradient-text">La sécurité comme objectif.</span>',
    aboutP1: 'Je suis étudiante en troisième année de Licence Informatique à l’Université Cadi Ayyad, parcours Réseaux, Systèmes et Cybersécurité. J’aime comprendre comment les systèmes communiquent et comment rendre ces échanges plus sûrs.',
    aboutP2: 'Ma formation m’a menée de la configuration de services réseau à l’exploration de la sécurité web, de l’analyse de trafic et des algorithmes cryptographiques dans des environnements de travaux pratiques. Je prépare un Master en France afin d’approfondir mes compétences en cybersécurité et en sécurité des systèmes d’information.',
    currentlyExploring: 'SUJETS D’INTÉRÊT', openTo: 'OBJECTIF À VENIR', goalTitle: 'Master en France', goalText: 'Poursuivre mes études en cybersécurité et en sécurité des systèmes d’information.',
    basedIn: 'Ville', university: 'Université', degreeLabel: 'Formation', degreeValue: 'Licence Informatique', highlightsTitle: 'Mes travaux récents', handsOn: 'APPRENTISSAGE PRATIQUE',
    highlightNetwork: 'Configuration et sécurisation de DNS, DHCP et Apache/HTTPS.', highlightCyber: 'Reconnaissance, sécurité web et analyse d’attaques réseau en TP.', highlightCrypto: 'Algorithmes classiques et à clé publique, de Vigenère à RSA.', exploreProjects: 'Voir les projets ↗',
    projectEyebrow: 'PROJETS ACADÉMIQUES', projectTitle: 'Apprendre en <span class="gradient-text">construisant et testant.</span>', projectLead: 'Travaux dirigés et exercices pratiques réalisés dans des environnements pédagogiques.',
    skillEyebrow: 'OUTILS & CONNAISSANCES', skillTitle: 'Ma <span class="gradient-text">boîte à outils.</span>', skillLead: 'Compétences développées pendant ma formation et mes travaux pratiques.',
    languagesEyebrow: 'AU-DELÀ DE LA TECHNIQUE', languagesTitle: 'Langues parlées', native: 'Langue maternelle',
    journeyEyebrow: 'FORMATION & OBJECTIF', journeyTitle: 'Préparer la <span class="gradient-text">suite de mon parcours.</span>', nextStep: 'PROCHAINE ÉTAPE', futureTitle: 'Un Master en France', futureText: 'Je prépare mon dossier Campus France pour poursuivre mes études en cybersécurité et renforcer mes compétences en sécurisation des systèmes et des réseaux.',
    credentialEyebrow: 'CERTIFICATS & DISTINCTIONS', credentialTitle: 'Valoriser mes <span class="gradient-text">acquis.</span>', credentialNote: 'Certificats de langue et distinction scolaire indiqués comme sur mon CV. Leur acceptation peut varier selon les établissements.',
    contactEyebrow: 'RESTONS EN CONTACT', contactTitle: 'Un projet ou une opportunité à partager ?', contactText: 'Je serais ravie d’échanger autour de la cybersécurité, des réseaux ou de mon parcours universitaire.', sayHello: 'M’écrire', footerNote: '· Conçu avec curiosité et soin.',
    filterAll: 'Toutes', filterNetwork: 'Réseaux', filterSystems: 'Systèmes', filterSecurity: 'Sécurité', filterProgramming: 'Programmation',
    categories: { network: 'Réseaux & Services', systems: 'Systèmes & Plateformes', security: 'Cybersécurité', crypto: 'Cryptographie', code: 'Programmation & Données' },
    schools: [
      { date: '2026–2027 · EN COURS', title: 'Licence Informatique — Réseaux, Systèmes & Cybersécurité', extra: 'Troisième année · Université Cadi Ayyad' },
      { date: '2025–2026', title: 'Licence 2 Informatique appliquée', extra: 'Université Cadi Ayyad · Moyenne : 12,94/20' },
      { date: '2024–2025', title: 'Licence 1 — Tronc commun informatique', extra: 'Université Cadi Ayyad · Moyenne : 12,79/20' },
      { date: '2023–2024', title: 'Baccalauréat Sciences physiques', extra: 'Mention Bien · 15,40/20 · Maroc' }
    ],
    projectData: [
      { icon: '⌘', type: 'SERVICES RÉSEAU', title: 'Configuration et sécurisation de services réseau', description: 'Configuration de DNS, DHCP et Apache, avec HTTPS et certificat auto-signé. Gestion des accès, filtrage IP et réduction des informations inutilement exposées par les serveurs.', tags: ['DNS', 'DHCP', 'Apache', 'HTTPS', 'Linux'], url: 'https://github.com/samia-moslih/services-reseau-labs', linkLabel: 'Voir les comptes rendus ↗' },
      { icon: '▤', type: 'COMPTES RENDUS DE TP', title: 'Services réseau : comptes rendus', description: 'Ensemble de comptes rendus pratiques autour de DHCP, DNS, Apache/HTTPS, FTP, Samba et OpenStack.', tags: ['DHCP', 'DNS', 'Apache', 'FTP', 'Samba', 'OpenStack'], url: 'https://github.com/samia-moslih/services-reseau-labs', linkLabel: 'Voir les comptes rendus ↗' },
      { icon: '⌘', type: 'CISCO · PACKET TRACER', title: 'Labs Cisco - switching et routing', description: 'Configurations Packet Tracer et documentation couvrant STP, EtherChannel, DHCPv4, le routage statique IPv4/IPv6, RIPv2 et OSPF.', tags: ['Cisco', 'Packet Tracer', 'STP', 'EtherChannel', 'IPv4/IPv6', 'OSPF'], url: 'https://github.com/samia-moslih/Cisco-Networking-Labs-Switching-Routing', linkLabel: 'Voir les labs Cisco ↗' },
      { icon: '◈', type: 'TP SÉCURITÉ WEB', title: 'Ateliers de cybersécurité et sécurité web', description: 'Tests de sécurité web avec Burp Suite, OWASP ZAP, Nikto et DVWA, recherches de vulnérabilités via CVE, Exploit-DB, SearchSploit et Metasploit. Exercices d’audit de mots de passe avec John the Ripper, Cain & Abel et Aircrack-ng.', tags: ['Burp Suite', 'OWASP ZAP', 'Nikto', 'DVWA', 'Metasploit'], url: 'https://github.com/samia-moslih/pentesting-labs', linkLabel: 'Voir les TP de pentesting ↗' },
      { icon: '⌁', type: 'ANALYSE RÉSEAU', title: 'Étude d’attaques réseau', description: 'Étude d’ARP et de l’usurpation ARP, ainsi que de scénarios man-in-the-middle avec Wireshark et Ettercap. Pratique de la surveillance et du filtrage réseau avec PortSentry et iptables en environnement de TP.', tags: ['ARP-scan', 'Wireshark', 'Ettercap', 'iptables', 'PortSentry'], url: 'https://github.com/samia-moslih/pentesting-labs', linkLabel: 'Voir les TP de pentesting ↗' },
      { icon: '⟁', type: 'CRYPTOGRAPHIE', title: 'Exercices de cryptographie', description: 'Exercices de chiffrement, déchiffrement et calculs manuels autour de Vigenère, Diffie–Hellman, RSA et ElGamal, ainsi que l’étude de leurs propriétés de sécurité.', tags: ['Vigenère', 'Diffie–Hellman', 'RSA', 'ElGamal'] },
      { icon: '⌘', type: 'PYTHON · CRYPTOGRAPHIE', title: 'Algorithmes cryptographiques en Python', description: 'Réalisation d’un programme Python pour calculer des étapes de l’échange de clés Diffie–Hellman et de RSA, afin de mettre en pratique les notions de cryptographie.', tags: ['Python', 'Diffie–Hellman', 'RSA', 'Cryptographie'], url: 'https://github.com/samia-moslih/crypto-python', linkLabel: 'Voir le dépôt ↗' },
      { icon: '▤', type: 'HTML · CSS · JAVASCRIPT', title: 'CV interactif', description: 'Création d’un portfolio personnel responsive et bilingue, avec des sections interactives pour les projets, compétences, études et certificats.', tags: ['HTML', 'CSS', 'JavaScript', 'Responsive Design'] },
      { icon: '◈', type: 'ATELIERS ACADÉMIQUES · GITHUB', title: 'Dépôt Pentesting Labs et comptes rendus', description: 'Dépôt regroupant mes comptes rendus de TP académiques de pentesting. Les exercices de reconnaissance et de scan couvrent nslookup, dig, WHOIS, theHarvester, Maltego, Amass, Nmap, Masscan, Gobuster, Dirb, Fierce, Netcat et Netdiscover. Exercices réalisés en environnement contrôlé.', tags: ['Reconnaissance', 'Scan', 'Pentesting', 'Comptes rendus'], url: 'https://github.com/samia-moslih/pentesting-labs', linkLabel: 'Voir les TP de pentesting ↗' }
    ],
    skills: {
      network: ['DNS', 'DHCP', 'FTP', 'Apache', 'IPv4 / IPv6', 'Routage', 'Cisco'],
      systems: ['Linux', 'Ubuntu', 'Kali Linux', 'Accès distant sécurisé', 'OpenStack', 'VirtualBox'],
      security: ['Sécurité réseau', 'Tests de sécurité web', 'Analyse de trafic', 'Durcissement de services', 'Pare-feu', 'Nmap', 'Wireshark', 'Burp Suite', 'OWASP ZAP', 'Metasploit', 'John the Ripper', 'Aircrack-ng', 'SearchSploit'],
      crypto: ['Cryptographie symétrique', 'Cryptographie à clé publique', 'Échange de clés', 'RSA', 'ElGamal'],
      code: ['Java (POO)', 'C', 'C++', 'Python (bases)', 'HTML', 'CSS', 'JavaScript', 'SQL / SQLite (notions)', 'UML (notions)']
    },
    credentialData: [
      { icon: '文', title: 'TCF TP — Français C2', issuer: 'France Éducation international', date: 'Novembre 2026', detail: 'Certificat de niveau de français', url: '' },
      { icon: 'A', title: 'EF SET English Certificate — C2', issuer: 'EF SET', date: 'Décembre 2026', detail: 'Certificat de niveau d’anglais', url: 'https://cert.efset.org/en/NrDcvR' },
      { icon: '★', title: 'Baccalauréat — Mention Bien', issuer: 'Maroc · Sciences physiques', date: '2023–2024', detail: 'Moyenne générale : 15,40/20', url: '' }
    ],
    toastProjects: 'Ouverture des projets', toastFocus: 'Utilise les onglets pour parcourir le portfolio'
  }
};

const categoryKeys = ['network', 'systems', 'security', 'crypto', 'code'];
const filterKeys = ['all', 'network', 'systems', 'security', 'code'];
let language = 'en';
let activeSkillFilter = 'all';

function esc(value) {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
}

function renderProjects() {
  const host = document.getElementById('projectGrid');
  host.innerHTML = copy[language].projectData.map(project => `
    <article class="project-card">
      <div class="project-top"><span class="project-icon" aria-hidden="true">${esc(project.icon)}</span><span class="project-type">${esc(project.type)}</span></div>
      <h3>${esc(project.title)}</h3><p>${esc(project.description)}</p>
      <div class="tag-list">${project.tags.map(tag => `<span>${esc(tag)}</span>`).join('')}</div>
      ${project.url ? `<a class="project-link" href="${esc(project.url)}" target="_blank" rel="noreferrer">${esc(project.linkLabel)}</a>` : ''}
    </article>`).join('');
}

function renderSkills() {
  const t = copy[language];
  const filters = { all: t.filterAll, network: t.filterNetwork, systems: t.filterSystems, security: t.filterSecurity, code: t.filterProgramming };
  document.getElementById('skillFilters').innerHTML = filterKeys.map(key => `<button class="filter-btn${activeSkillFilter === key ? ' active' : ''}" type="button" data-skill-filter="${key}" aria-pressed="${activeSkillFilter === key}">${esc(filters[key])}</button>`).join('');
  document.getElementById('skillGroups').innerHTML = categoryKeys.filter(key => activeSkillFilter === 'all' || activeSkillFilter === key || (activeSkillFilter === 'security' && key === 'crypto')).map(key => `
    <article class="skill-group"><h3><span aria-hidden="true">${{network:'⌘',systems:'▣',security:'◈',crypto:'⟁',code:'⌘'}[key]}</span>${esc(t.categories[key])}</h3>
    <div class="skill-items">${t.skills[key].map(skill => `<span class="skill-pill">${esc(skill)}</span>`).join('')}</div></article>`).join('');
}

function renderEducation() {
  document.getElementById('educationTimeline').innerHTML = copy[language].schools.map(item => `<article class="edu-item"><span class="edu-date">${esc(item.date)}</span><h3>${esc(item.title)}</h3><div class="edu-school">Cadi Ayyad University</div><div class="edu-extra">${esc(item.extra)}</div></article>`).join('');
}

function renderCredentials() {
  document.getElementById('credentialGrid').innerHTML = copy[language].credentialData.map(item => `
    <article class="credential-card"><span class="credential-icon" aria-hidden="true">${esc(item.icon)}</span><div><h3>${esc(item.title)}</h3><p>${esc(item.issuer)} · ${esc(item.date)}<br>${esc(item.detail)}</p>${item.url ? `<a href="${esc(item.url)}" target="_blank" rel="noreferrer">View certificate ↗</a>` : ''}</div></article>`).join('');
}

function renderDynamic() {
  renderProjects(); renderSkills(); renderEducation(); renderCredentials();
}

function setLanguage(next) {
  language = next;
  document.documentElement.lang = next;
  document.getElementById('languageToggle').innerHTML = next === 'en' ? 'FR <span>⌘</span>' : 'EN <span>⌘</span>';
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const value = copy[next][el.dataset.i18n];
    if (value !== undefined) el.innerHTML = value;
  });
  renderDynamic();
  document.title = next === 'en' ? 'Samia Moslih — Cybersecurity Portfolio' : 'Samia Moslih — Portfolio Cybersécurité';
}

function activateTab(name, focus = false) {
  document.querySelectorAll('.tab').forEach(tab => {
    const selected = tab.dataset.tab === name;
    tab.classList.toggle('active', selected);
    tab.setAttribute('aria-selected', String(selected));
    tab.tabIndex = selected ? 0 : -1;
  });
  document.querySelectorAll('.panel').forEach(panel => {
    const selected = panel.id === `panel-${name}`;
    panel.hidden = !selected;
    panel.classList.toggle('active', selected);
  });
  if (focus) document.getElementById(`tab-${name}`).focus();
}

document.getElementById('languageToggle').addEventListener('click', () => setLanguage(language === 'en' ? 'fr' : 'en'));
document.querySelectorAll('.tab').forEach(tab => tab.addEventListener('click', () => activateTab(tab.dataset.tab)));
document.querySelector('.tabbar').addEventListener('keydown', event => {
  const tabs = [...document.querySelectorAll('.tab')];
  const index = tabs.indexOf(document.activeElement);
  if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
    event.preventDefault();
    const next = (index + (event.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length;
    activateTab(tabs[next].dataset.tab, true);
  }
  if (event.key === 'Home' || event.key === 'End') {
    event.preventDefault();
    activateTab(tabs[event.key === 'Home' ? 0 : tabs.length - 1].dataset.tab, true);
  }
});
document.querySelectorAll('[data-open-tab]').forEach(button => button.addEventListener('click', () => activateTab(button.dataset.openTab)));
document.getElementById('skillFilters').addEventListener('click', event => {
  const button = event.target.closest('[data-skill-filter]');
  if (!button) return;
  activeSkillFilter = button.dataset.skillFilter;
  renderSkills();
});
document.getElementById('year').textContent = new Date().getFullYear();
renderDynamic();
