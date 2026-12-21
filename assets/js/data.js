/* =========================================================
   ALL WEBSITE CONTENT LIVES HERE (taken from the Final CV).
   To update the website later, edit this file only.
   ========================================================= */
window.CV = {

  /* ---------- Slideshow photos (shown in random order) ---------- */
  photos: ['assets/img/slides/photo1.jpg', 'assets/img/slides/photo2.jpg', 'assets/img/slides/photo3.jpg', 'assets/img/slides/photo4.jpg', 'assets/img/slides/photo5.jpg'],

  /* ---------- Gallery photos ---------- */
  /* Gallery photos: numbers of the files in assets/img/gallery (g01.jpg, g02.jpg ...).
     To add a photo: put gNN.jpg in that folder and add NN here. To remove one: delete its number. */
  gallery: [1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37]
    .map((n) => `assets/img/gallery/g${String(n).padStart(2, '0')}.jpg`),

  /* ---------- Research interests (home + research page) ---------- */
  interests: [
    { icon: 'shield', color: 'c5', text: 'Reliability, safety and trustworthiness of Large Language Models' },
    { icon: 'robot', color: 'c4', text: 'Agentic AI and multi-agent reasoning systems' },
    { icon: 'comment', color: 'c3', text: 'Cyberbullying and cyberviolence detection and detoxification' },
    { icon: 'target', color: 'c2', text: 'Context-aware and intent-driven offensive language detection' },
    { icon: 'lock', color: 'c1', text: 'Cybersecurity, network defense and applied cryptography' },
    { icon: 'nodes', color: 'c6', text: 'Swarm intelligence and ensemble learning for adaptive security' }
  ],

  /* ---------- Background ---------- */
  personal: [
    ['flag', 'Nationality', 'Pakistani'],
    ['pin', 'Based in', 'Beijing, China'],
    ['cap', 'Current position', 'Ph.D. Scholar, University of Science and Technology Beijing (USTB)'],
    ['mail', 'Email', 'nadeem72g@gmail.com']
  ],
  education: [
    { degree: 'Ph.D. Scholar in Computer Science', years: '2023 – 2027', place: 'University of Science and Technology Beijing (USTB), Beijing, China', color: 'c1', icon: 'usergrad',
      lines: [['Research Area', 'LLM Reliability and Safety, Cybersecurity'], ['Specialization', 'Cyberviolence Detection and Detoxification using Agentic AI and Large Language Models']] },
    { degree: 'M.S. in Computer Science', years: '2019 – 2021', place: 'Abasyn University, Islamabad, Pakistan', color: 'c5', icon: 'reader',
      lines: [['Research Area', 'Cybersecurity'], ['Specialization', 'Cryptographic Approaches for the Detection and Prevention of Replay Attacks']] },
    { degree: 'B.S. in Computer Science', years: '2014 – 2018', place: 'Preston University, Islamabad, Pakistan', color: 'c2', icon: 'laptop',
      lines: [['Final Year Project', 'College Application Development']] },
    { degree: 'F.Sc. Pre-Medical (Intermediate)', years: '2012 – 2014', place: 'Mukhtar College of Commerce, Bhara Kahu, Islamabad, Pakistan (FBISE)', color: 'c4', icon: 'stetho', lines: [] },
    { degree: 'Matriculation, Science', years: '2009 – 2011', place: 'F.G. Late Begum Saleem Kiyani Higher Secondary School, Bhara Kahu, Islamabad, Pakistan (FBISE)', color: 'c3', icon: 'school', lines: [] }
  ],
  courses: [
    { title: 'English Scientific Paper Writing and Academic Reports (MOOC)', place: 'Tsinghua University', when: 'Fall 2023', note: 'Score: 92.6/100 · Grade A+' },
    { title: 'Postgraduate Diploma in Cyber Security (3 months)', place: 'Oxford Home Study Centre, United Kingdom', when: '', note: '' }
  ],
  certIcons: ['network', 'usersecret', 'lightbulb', 'server', 'landmark', 'bug', 'brain', 'book2', 'cloud', 'db', 'star'],
  certifications: [
    ['Cisco Networking Academy (including partner academies)', ['ENSA v7.0', 'SRWE v7.0', 'Networking Essentials', 'Introduction to Cybersecurity', 'Cyber Operations Associate', 'CCNA Security', 'Network Security', 'Cloud Security', 'Linux Essentials', 'Programming Essentials in C and C++', 'IoT Fundamentals', 'PCAP: Certified Associate in Python Programming']],
    ['EC-Council / CodeRed', ['Network Defense Essentials', 'Digital Forensics Essentials', 'Cyber Security for Business', 'Introduction to Dark Web, Anonymity and Cryptocurrency', 'Practical Introduction to Cloud Computing']],
    ['Simplilearn SkillUP', ['CCNA 200-301 Network Fundamentals', 'Introduction to Cryptography', 'Introduction to Cybercrime', 'SQL Injection', 'Advanced C++', 'CISSP training course']],
    ['Corvit Institute, Pakistan (training)', ['Oracle Certified Associate (OCA)', 'CCNA R&S (200-105)', 'RHCSA']],
    ['Charles Sturt University, Australia', ['CISM training course']],
    ['Cybrary', ['MITRE ATT&CK Defender', 'Information Security Fundamentals']],
    ['Uniathena (Cambridge International Qualification)', ['Basics of Machine Learning Algorithms', 'Essentials of Data Visualization using MS Excel']],
    ['Great Learning Academy', ['Advanced Cyber Security (Threats and Governance)', 'Cyber Forensics', 'Cloud Foundation (Advanced)', 'Database Management Systems']],
    ['The Digital Adda', ['Artificial Intelligence', 'Cloud Computing', 'Cyber Security']],
    ['Oracle University', ['Oracle Foundation Associate']],
    ['Others', ['Information Security Awareness (Fortinet)', 'Certified Network Security (Itronix Solutions)', 'MySQL Databases with Python (Machine Learning Organization)']]
  ],
  skills: [
    { icon: 'code', color: 'c1', title: 'Programming', items: ['Python', 'C', 'C++'] },
    { icon: 'brain', color: 'c4', title: 'Machine and Deep Learning', items: ['PyTorch', 'TensorFlow', 'Scikit-learn'] },
    { icon: 'robot', color: 'c5', title: 'NLP and LLMs', items: ['Hugging Face Transformers', 'NLTK', 'spaCy', 'Gensim', 'Prompt engineering', 'RAG', 'LangChain', 'LangGraph', 'Generative AI'] },
    { icon: 'chart', color: 'c2', title: 'Data Analysis and Visualization', items: ['NumPy', 'Pandas', 'Matplotlib', 'Seaborn', 'Plotly', 'Power BI', 'Excel'] },
    { icon: 'rocket', color: 'c3', title: 'Deployment', items: ['Docker', 'FastAPI', 'Flask', 'Streamlit', 'Hugging Face Spaces'] },
    { icon: 'db', color: 'c6', title: 'Databases', items: ['MySQL', 'Oracle (SQL, PL/SQL, APEX)', 'SQLite'] },
    { icon: 'shield', color: 'c5', title: 'Networking and Security Tools', items: ['Wireshark', 'Network configuration and management'] },
    { icon: 'tools', color: 'c1', title: 'Tools', items: ['Git and GitHub', 'MS Office'] }
  ],

  /* ---------- Research ---------- */
  researchExperience: [
    { role: 'Researcher, Doctoral Lab Member', when: 'September 2023 – Present', place: 'Cybersecurity Research Lab of Prof. Chen Hongsong, University of Science and Technology Beijing (USTB), China', now: true, icon: 'microscope' },
    { role: 'Research Associate', when: 'September 2019 – July 2023', place: 'Dr. Ali Arshad Lab, Islamabad, Pakistan', icon: 'flask' }
  ],
  projects: [
    { title: 'Hidden Failure Modes and Reasoning Loops in Large Language Models: A Prototype for Real-Time Prompt-to-Response Detection and Mitigation',
      event: "China International College Students' Innovation Competition — USTB and Alhamd Islamic University collaboration, International Track", when: 'September 2026', role: 'Project Director' },
    { title: 'Design and Optimization of Memory-Enhancing Agent Architecture for Education Based on OpenPangu',
      event: "China International College Students' Innovation Competition — Chinese Track", when: 'September 2026', role: 'Member' }
  ],
  supervision: [
    { icon: 'puzzle', name: 'Areeba Ramzan', batch: 'BSCS-F-21, Alhamd Islamic University', topic: 'Understanding Byzantine Fault Tolerance Models in Consensus Algorithms' },
    { icon: 'eye', name: 'Narub Iqbal', batch: 'BSCS-S-19, Alhamd Islamic University', topic: 'Automated Number Plate Recognition (ANPR) System with Illegal Plate Detection and Alert Mechanism' },
    { icon: 'lock', name: 'Syeda Wajiha Zahra', batch: 'BSCS-F-19, Abasyn University', topic: 'Two-Way SaaS Cryptographic Algorithms to Prevent Cloud Data from Replay Attacks' }
  ],

  /* ---------- Publications ----------
     doi   = official link (checked in OpenAlex / Crossref); papers without a DOI get a Google Scholar search link
     IF    = 2025 Journal Impact Factor (JCR released 2026), only where checked
     sel   = shown on the home page (1 = first; the number sets the order)                                                      */
  journals: {
    'Information Fusion': { url: 'https://www.sciencedirect.com/journal/information-fusion', IF: '17.4' },
    'Computer Science Review': { url: 'https://www.sciencedirect.com/journal/computer-science-review', IF: '17.5' },
    'Knowledge-Based Systems': { url: 'https://www.sciencedirect.com/journal/knowledge-based-systems', IF: '8.0' },
    'Expert Systems with Applications': { url: 'https://www.sciencedirect.com/journal/expert-systems-with-applications', IF: '9.4' },
    'Computer Networks': { url: 'https://www.sciencedirect.com/journal/computer-networks', IF: '4.7' },
    'Symmetry': { url: 'https://www.mdpi.com/journal/symmetry' },
    'Applied Sciences': { url: 'https://www.mdpi.com/journal/applsci' },
    'Computers, Materials & Continua': { url: 'https://www.techscience.com/journal/cmc' },
    'IEEE Access': { url: 'https://ieeeaccess.ieee.org/' },
    'Research Reports on Computer Science': { url: 'https://ojs.wiserpub.com/index.php/RRCS' }
  },
  published: [
    { a: 'Nadeem, M., & Chen, H.', y: 2026, t: 'Multi-level fusion strategies for detecting and mitigating hidden reliability failure patterns in large language models', j: 'Information Fusion', d: '105065', doi: '10.1016/j.inffus.2026.105065', sel: 2 },
    { a: 'Nadeem, M., & Chen, H.', y: 2026, t: 'Breaking the classification bubble: Rethinking cyberbullying detection and detoxification as knowledge-guided reasoning systems', j: 'Computer Science Review', d: '101009', doi: '10.1016/j.cosrev.2026.101009', sel: 1 },
    { a: 'Nadeem, M., & Chen, H.', y: 2026, t: 'RaSA-BoDX: A meta-cognitive reasoning framework for cyberbullying language detection and mitigation using multi-agent systems', j: 'Knowledge-Based Systems', d: '115639', doi: '10.1016/j.knosys.2026.115639', sel: 4 },
    { a: 'Nadeem, M., & Chen, H.', y: 2025, t: 'Protecting social networks against dual-vector attacks using Swarm OpenAI, large language models, swarm intelligence, and transformers', j: 'Expert Systems with Applications', d: '278, 127307', doi: '10.1016/j.eswa.2025.127307', sel: 3 },
    { a: 'Nadeem, M., & Chen, H.', y: 2025, t: 'Advancing social network security with Magteon-Turing L3TM: A multi-layered defense system against cyber threats', j: 'Computer Networks', d: '267, 111375', doi: '10.1016/j.comnet.2025.111375' },
    { a: 'Zahra, S. W., Nadeem, M., Arshad, A., Riaz, S., Ahmed, W., Abu Bakr, M., & Alabrah, A.', y: 2024, t: 'Emergence of novel WEDEx-Kerberotic cryptographic framework to strengthen the cloud data security against malicious attacks', j: 'Symmetry', d: '16(5), 605', doi: '10.3390/sym16050605' },
    { a: 'Zahra, S. W., Nadeem, M., Arshad, A., Riaz, S., Bakr, M. A., Dutta, A. K., … & Almotairi, S.', y: 2024, t: 'An innovative approach using TKN-cryptology for identifying the replay assault', j: 'Computers, Materials & Continua', d: '78(1), 589–616', doi: '10.32604/cmc.2023.042386' },
    { a: 'Ahmad, W., Iqbal, N., & Nadeem, M.', y: 2024, t: 'Machine learning based cardiovascular disease detection using least absolute shrinkage and selection operator method', j: 'The Sciencetech', d: '5(4), 86–101' },
    { a: 'Zahra, S. W., Zaman, M. A., Ahmad, W., Nadeem, M., Arshad, A., & Riaz, S.', y: 2024, t: 'The art of secrecy: Hybridizing Caesar and Columnar ciphers for enhanced data security', j: 'The Sciencetech', d: '5(2), 139–156' },
    { a: 'Zahra, S. W., Zaman, M. A., Nadeem, M., Ahmed, W., Arshad, A., & Riaz, S.', y: 2024, t: "Harnessing Rubik's Cube algorithm for counteracting man-in-the-middle attacks", j: 'Research Reports on Computer Science', d: '29–45', doi: '10.37256/rrcs.3120244605' },
    { a: 'Nadeem, M., Arshad, A., Riaz, S., Zahra, S. W., Band, S. S., & Mosavi, A.', y: 2023, t: 'Two layer symmetric cryptography algorithm for protecting data from attacks', j: 'Computers, Materials & Continua', d: '74(2)', doi: '10.32604/cmc.2023.030899' },
    { a: 'Nadeem, M., Arshad, A., Riaz, S., Zahra, S. W., Rashid, M., Band, S. S., & Mosavi, A.', y: 2023, t: 'Preventing cloud network from spamming attacks using Cloudflare and KNN', j: 'Computers, Materials & Continua', d: '74(2)', doi: '10.32604/cmc.2023.028796' },
    { a: 'Nadeem, M., Arshad, A., Riaz, S., Zahra, S. W., Dutta, A. K., Al Moteri, M., & Almotairi, S.', y: 2023, t: 'An efficient technique to prevent data misuse with matrix cipher encryption algorithms', j: 'Computers, Materials & Continua', d: '74(2), 4059', doi: '10.32604/cmc.2023.032882' },
    { a: 'Arshad, A., Nadeem, M., Riaz, S., Zahra, S. W., Dutta, A. K., Alzaid, Z., … & Almotairi, S.', y: 2023, t: 'Hill matrix and Radix-64 bit algorithm to preserve data confidentiality', j: 'Computers, Materials & Continua', d: '75(2)', doi: '10.32604/cmc.2023.035695' },
    { a: 'Nadeem, M., Zahra, S. W., Abbasi, M. N., Arshad, A., Riaz, S., & Ahmed, W.', y: 2023, t: 'Phishing attack, its detections and prevention techniques', j: 'International Journal of Wireless Security and Networks', d: '1, 13–25' },
    { a: 'Zahra, S. W., Nadeem, M., Abbasi, M. N., Arshad, A., Riaz, S., & Ahmed, W.', y: 2023, t: 'Systematic literature review on web services in e-commerce and business communication', j: 'E-Commerce for Future & Trends', d: '10(3), 7–25' },
    { a: 'Nadeem, M., Zahra, S. W., Abbasi, M. N., Arshad, A., Riaz, S., & Ahmed, W.', y: 2023, t: 'A security investigation survey of ransomware detection and avoidance strategies for IoT networks', j: 'International Journal of Information Security Engineering', d: '1(2), 15–25' },
    { a: 'Nadeem, M., Zahra, S. W., Abbasi, M. N., Arshad, A., Riaz, S., & Ahmed, W.', y: 2023, t: 'A comprehensive analysis of context-aware recommender systems implemented across a range of domains', j: 'International Journal of Software Computing and Testing', d: '9(2), 9–19' },
    { a: 'Nadeem, M., Zahra, S. W., Abbasi, M. N., Arshad, A., & Riaz, S.', y: 2023, t: "A comprehensive examination of Cloudflare's IP-based distributed denial of service mitigation", j: 'Recent Trends in Parallel Computing', d: '10(2), 45–54' },
    { a: 'Nadeem, M., Zahra, S. W., Arshad, A., & Riaz, S.', y: 2023, t: 'An efficient deep learning classifiers algorithm for examining public perception of Covid SOPs', j: 'Journal of Artificial Intelligence Research & Advances', d: '10(1), 49–70' },
    { a: 'Ali, A., Chirawu, A. M., Zahra, S. W., Nadeem, M., Hussain, Z., Palli, K. S. A. H., & Ahmed, W.', y: 2023, t: 'A visible light-based indoor navigation and localization solution for visually critical users', j: 'Journal of Telecommunication, Switching Systems and Networks', d: '10(2), 22–34' },
    { a: 'Ayesha, J. A. K., Ahmad, W., Nadeem, M., Zahra, S. W., Arshad, A., Riaz, S., & Shahid, U.', y: 2023, t: 'Baggage detection and recognition using local tri-directional pattern', j: 'International Journal of Mobile Computing Technology', d: '1(1), 8–17' },
    { a: 'Khan, J. A., Ahmad, W., Hussain, A., Zahra, S. W., & Nadeem, M.', y: 2023, t: 'Witness system of vehicle accidents based on the Internet of Things', j: 'Research Reports on Computer Science', d: '111–127', doi: '10.37256/rrcs.2220233275' },
    { a: 'Arslan, M., Ahmad, W., Yasin, A. U., Khan, J. A., Nadeem, M., & Zahra, S. W.', y: 2023, t: 'Comparative machine learning approaches to analyzing the illnesses of chronic renal and heart diseases', j: 'Research Reports on Computer Science', d: '128–157', doi: '10.37256/rrcs.2220233255' },
    { a: 'Ahmad, W., Hussain, A., Khan, J. A., Nadeem, M., & Zahra, S. W.', y: 2023, t: 'Vehicles communication with fuel station using Internet of Vehicles', j: 'The Sciencetech', d: '4(3)', url: 'https://journals.qurtuba.edu.pk/ojs/index.php/tst/article/view/662' },
    { a: 'Saddheer, M., Ahmad, W., Nadeem, M., Zahra, S. W., Arshad, A., & Riaz, S.', y: 2023, t: 'A decrease in the encryption latency utilizing transport layer protocols for software defined networks', j: 'Journal of Network Security', d: '11(1), 24–38' },
    { a: 'Zahra, S. W., Arshad, A., Nadeem, M., Riaz, S., Dutta, A. K., Alzaid, Z., … & Almotairi, S.', y: 2022, t: 'Development of security rules and mechanisms to protect data from assaults', j: 'Applied Sciences', d: '12(24), 12578', doi: '10.3390/app122412578' },
    { a: 'Nadeem, M., Arshad, A., Riaz, S., Zahra, S. W., Dutta, A. K., Alruban, A., … & Almotairi, S.', y: 2022, t: 'Two-layer security algorithms to prevent attacks on data in cyberspace', j: 'Applied Sciences', d: '12(19), 9736', doi: '10.3390/app12199736' },
    { a: 'Nadeem, M., Arshad, A., Riaz, S., Zahra, S. W., Dutta, A. K., & Almotairi, S.', y: 2022, t: 'A secure architecture to protect the network from replay attacks during client-to-client data transmission', j: 'Applied Sciences', d: '12(16), 8143', doi: '10.3390/app12168143' },
    { a: 'Nadeem, M., Arshad, A., Riaz, S., Zahra, S. W., Dutta, A. K., & Almotairi, S.', y: 2022, t: 'Preventing the cloud networks through semi-supervised clustering from both sides attacks', j: 'Applied Sciences', d: '12(15), 7701', doi: '10.3390/app12157701' },
    { a: 'Nadeem, M., Arshad, A., Riaz, S., Band, S. S., & Mosavi, A.', y: 2021, t: 'Intercept the cloud network from brute force and DDoS attacks via intrusion detection and prevention system', j: 'IEEE Access', d: '9, 152300–152309', doi: '10.1109/ACCESS.2021.3126535' }
  ],
  underReview: [
    { a: 'Nadeem, M., & Chen, H.', status: 'Under Review', t: 'Hidden Breakdowns in Large Language Models: Tracing Cross-Pipeline Error Propagation from Context to Response', j: 'Engineering Applications of Artificial Intelligence', p: 'Elsevier' },
    { a: 'Nadeem, M., & Chen, H.', status: 'Under Revision', t: 'An Autonomous Multi-Agent Meta-Reasoning Framework for AI Bubble Bursting and Cyberbullying Detection', j: 'Engineering Applications of Artificial Intelligence', p: 'Elsevier' },
    { a: 'Nadeem, M., & Chen, H.', status: 'Under Revision', t: 'A Systematic Survey of Context Reasoning and Response Failure Challenges in Large Language Models', j: 'ACM Computing Surveys', p: 'ACM' },
    { a: 'Nadeem, M., & Chen, H.', status: 'Under Review', t: 'Reasoning Loops and Adversarial Prompts in Large Language Models: A Systematic Survey Toward Prompt Decomposition and Detoxification', j: 'Knowledge-Based Systems', p: 'Elsevier' }
  ],
  inPreparation: [
    { a: 'Nadeem, M., & Chen, H.', t: 'A Multi-Agent Cognitive Reasoning Framework Leveraging Bubble Bursting for Meaning-Preserving Offensive Language Mitigation', j: 'Pattern Recognition', p: 'Elsevier' },
    { a: 'Nadeem, M., & Chen, H.', t: 'A Multi-Layer Contextual Fusion and Graph Reasoning Framework for Intent-Driven Offensive Language Detection', j: 'Advanced Engineering Informatics', p: 'Elsevier' },
    { a: 'Nadeem, M., & Chen, H.', t: 'IDOL-F: A Syntactic and Graph-Structured Framework for Offensive Language Detection with Conformal Uncertainty Estimation', j: 'IEEE Transactions on Affective Computing', p: 'IEEE' }
  ],

  /* ---------- Experience ---------- */
  teaching: [
    { icon: 'pchalk', role: 'Teaching Assistant, Trusted Computing', when: 'Fall 2026 – Present', place: 'University of Science and Technology Beijing (USTB), China', note: 'Delivers lectures on Trusted Computing and the use of LLMs for system security.', now: true },
    { icon: 'landmark', role: 'Computer Science Lecturer', when: 'September 2022 – July 2023', place: 'Alhamd Islamic University, Islamabad, Pakistan' },
    { icon: 'usersrect', role: 'Visiting Computer Science Lecturer', when: 'January 2021 – May 2022', place: 'American Grammar School and College, Islamabad, Pakistan' },
    { icon: 'chalk', role: 'Visiting Computer Science Lecturer', when: 'December 2020 – April 2022', place: 'NIMS Education System, Islamabad, Pakistan' },
    { icon: 'building2', role: 'Senior Computer Science Lecturer', when: 'April 2017 – December 2020', place: 'Islamabad Career College, Bhara Kahu, Islamabad, Pakistan' },
    { icon: 'clipcheck', role: 'Sub-Examiner, Computer Science', when: 'Session 2018 – 2019', place: 'Federal Board of Intermediate and Secondary Education (FBISE), Islamabad, Pakistan' }
  ],
  internships: [
    { icon: 'usersecret', role: 'Cyber Security Virtual Experience Program', when: 'September 2022', place: 'Clifford Chance (via Forage)' },
    { icon: 'network', role: 'Networking Intern (Routing and Switching)', when: 'January – June 2016', place: 'Pakistan Institute of Development Economics (PIDE), Quaid-i-Azam University Campus, Islamabad, Pakistan' }
  ],
  editorial: ["i-manager's International Journal of Web Technology (IJWT)", 'International Journal of Cyberspace Security (CYPEDIA)', 'Journal of Engineering and Applied Science (OAS)'],
  reviewerJournals: [
    ['IEEE', ['IEEE Access', 'IEEE Network Magazine']],
    ['Elsevier', ['Journal of Network and Computer Applications', 'Knowledge-Based Systems', 'Expert Systems with Applications', 'Transportation Research Interdisciplinary Perspectives', 'Computers and Electrical Engineering']],
    ['Springer', ['The Journal of Supercomputing', 'Cluster Computing', 'Peer-to-Peer Networking and Applications', 'Knowledge and Information Systems', 'Discover Computing', 'Cybernetics and Systems Analysis', 'Signal, Image and Video Processing', 'Journal of Cloud Computing', 'Scientific Reports', 'Journal of Computer Virology and Hacking Techniques', 'International Journal of Information Security']],
    ['Other indexed', ['Computers, Materials & Continua (Tech Science Press)', 'Intelligent Automation & Soft Computing (Tech Science Press)', 'Iraqi Journal for Computer Science and Mathematics', 'Journal of Autonomous Intelligence']]
  ],
  reviewerConferences: [
    'IEEE International Conference on Artificial Intelligence in Engineering and Technology (2025)',
    'IEEE International Conference on Advances in Machine Intelligence and Cybersecurity Technologies (2025, 2026)',
    'IEEE International Conference on Adaptive Intelligence, Modeling and Simulation (2025)',
    'International Conference on Intelligent Systems and Security (2025)'
  ],
  memberships: [
    { icon: 'idcard', title: 'Graduate Student Member', org: 'Institute of Electrical and Electronics Engineers (IEEE)' },
    { icon: 'globe', title: 'Academic Member', org: 'International Student Association (ISA), since October 2026' },
    { icon: 'certi', title: 'Member', org: 'Institute for Engineering Research and Publication (IFERP), ID: STU-77174778' },
    { icon: 'check', title: 'Program Team Member', org: 'Quality Enhancement Cell (QEC), Alhamd Islamic University — oversaw Self-Assessment Reports (SARs)' },
    { icon: 'seedling', title: 'Focal Person', org: 'National Grassroots ICT Research Initiative (NGIRI), Ignite — Alhamd Islamic University' }
  ],

  /* ---------- Honors and awards ---------- */
  awards: [
    { icon: 'crown', title: 'Outstanding Academic Research Achievement College Award (College Top Ten Research Award)', org: 'USTB', when: 'Session: 2025 – 2026', tier: 'gold' },
    { icon: 'award2', title: 'Best Research Award (Third Prize)', org: 'IAS Fourth International Conference, USTB', when: 'Oct 2026', tier: 'bronze' },
    { icon: 'gears', title: 'Project Exhibition', org: 'International Student Science & Technology Innovation Achievement Exhibition, USTB', when: 'Oct 2026', tier: 'blue' },
    { icon: 'trophy', title: 'Best Research Award (First Prize)', org: 'IAS Third International Conference, USTB', when: 'December 2025', tier: 'gold' },
    { icon: 'medal', title: 'Research Award (Second Prize), Outstanding International Students', org: 'USTB · Two-time recipient', when: '2025 – 2026 and 2024 – 2025', tier: 'silver' },
    { icon: 'cap', title: 'Chinese Government Scholarship (CSC)', org: 'Full Ph.D. funding, USTB', when: '2023 – 2027', tier: 'gold' },
    { icon: 'certificate', title: 'University Scholarship', org: 'B.S. Computer Science, Preston University', when: '2014 – 2018', tier: 'blue' }
  ],
  talks: [
    { icon: 'robot', title: 'Building Intelligence with Generative AI: A Practical Implementation of Large Language Models', role: 'Keynote Speaker', place: 'USTB, Beijing', when: 'Nov 7, 2026' },
    { icon: 'db', title: 'Database Boot Camp: A 2-Day Workshop for Beginners and Beyond', role: 'Keynote Speaker and Workshop Organizer', place: 'Alhamd Islamic University', when: 'Nov 12, 2023' },
    { icon: 'compass', title: 'Research Strategies and Techniques to Build a Successful Career', role: 'Keynote Speaker and Seminar Organizer', place: 'Alhamd Islamic University', when: 'May 25, 2023' }
  ],

  /* ---------- Contact ---------- */
  references: [
    { name: 'Prof. Chen Hongsong', title: 'Professor', org: 'University of Science and Technology Beijing (USTB), Beijing, China' },
    { name: 'Prof. Ali Arshad', title: 'Associate Professor', org: 'NASTP Institute of Information Technology, Lahore, Pakistan' },
    { name: 'Prof. Saman Riaz', title: 'Associate Professor', org: 'Riphah International University, Pakistan' }
  ],
  profiles: [
    { name: 'ORCID', sub: '0000-0003-3566-7078', icon: 'orcid', color: '#a6ce39', url: 'https://orcid.org/0000-0003-3566-7078' },
    { name: 'LinkedIn', sub: 'mnadeem786', icon: 'linkedin', color: '#4c9be8', url: 'https://www.linkedin.com/in/mnadeem786/' },
    { name: 'Scopus', sub: '57613218600', icon: 'scopus', color: '#ff8a3d', url: 'https://www.scopus.com/authid/detail.uri?authorId=57613218600' },
    { name: 'Google Scholar', sub: 'Citations', icon: 'scholar', color: '#7fb1ff', url: 'https://scholar.google.com/citations?user=x2XbQ1EAAAAJ&hl=en' },
    { name: 'GitHub', sub: 'muhammad-nadeem-official', icon: 'github', color: '#6e5494', url: 'https://github.com/muhammad-nadeem-official' },
    { name: 'ResearchGate', sub: 'Muhammad-Nadeem-68', icon: 'researchgate', color: '#40e0c0', url: 'https://www.researchgate.net/profile/Muhammad-Nadeem-68' }
  ]
};
