export type Project = { id: string; filename: string; category: string; title: string; description: string; metrics: string; stack: string[]; github?: string; status?: string }


export const projects: Project[] = [
  {
    "id": "cardiac-mri",
    "filename": "cardiac_mri.py",
    "category": "Medical Imaging · Graduation Project",
    "title": "Diffusion-Based Pathology Synthesis for Enhanced Segmentation of LGE Cardiac MRI",
    "description": "Combines mathematical simulation of lesion masks with diffusion-based image generation to create synthetic LGE cardiac MRI data, aiming to improve segmentation of myocardial infarction and no-reflow regions in the left ventricle. Investigating multi-class DDPM models, with segmentation-mask conditioning in the decoder using SDM alongside RePaint sampling, and a class-weighted CAMSE training loss to emphasize small, underrepresented no-reflow regions.",
    "metrics": "GPU computing resources approved through MOHESR-HPC, Egypt",
    "stack": [
      "Diffusion Models",
      "DDPM",
      "SDM Conditioning",
      "RePaint",
      "CAMSE",
      "Cardiac MRI"
    ],
    "status": "Ongoing"
  },
  {
    "title": "Hierarchical Group Activity Recognition in Volleyball",
    "description": "Reimplemented a CVPR 2016 paper in PyTorch, replacing AlexNet/Caffe with ResNet50 and a hierarchical LSTM pipeline for individual player actions and group activities. Built the video data pipeline for frame-level annotations, player labels, group activity labels, and temporal sequences, then reproduced and evaluated all eight original model variants.",
    "metrics": "+9.95 percentage points in final-model accuracy · outperformed all 8 original variants",
    "github": "https://github.com/Amr2054/Group-Activity-Recognition",
    "stack": [
      "PyTorch",
      "ResNet50",
      "LSTM / BiLSTM",
      "OpenCV"
    ],
    "id": "volleyball",
    "filename": "volleyball.py",
    "category": "Computer Vision"
  },
  {
    "title": "LoRA-Based Fine-Tuning of UNETR++",
    "description": "Investigated parameter-efficient adaptation of a pretrained 3D UNETR++ model for spleen segmentation using 33 annotated CT volumes, without reproducing its original preprocessing pipeline. Implemented custom LoRA layers for fused-attention modules while keeping most pretrained parameters frozen; compared against full fine-tuning under the same preprocessing conditions.",
    "metrics": "0.94 mean Dice vs. 0.95 full fine-tuning · 135K trainable parameters (0.31%)",
    "github": "https://github.com/Amr2054/unetr-pp-PEFT",
    "stack": [
      "PyTorch",
      "Vision Transformers",
      "LoRA / PEFT",
      "3D Segmentation"
    ],
    "id": "unetr-lora",
    "filename": "unetr_lora.py",
    "category": "Medical Imaging"
  },
  {
    "title": "DocuQuery — Multi-LLM RAG Backend",
    "description": "An asynchronous Retrieval-Augmented Generation backend for bilingual (Arabic/English) document intelligence: ingestion, semantic search, and grounded question answering with multi-provider vector database and LLM support.",
    "metrics": "Bilingual AR/EN ingestion · OpenAI, Cohere & Ollama providers",
    "github": "https://github.com/Amr2054/docuquery",
    "stack": [
      "FastAPI",
      "LangChain",
      "Qdrant / pgvector",
      "PostgreSQL",
      "Docker"
    ],
    "id": "docuquery",
    "filename": "docuquery.py",
    "category": "LLM Systems"
  },
  {
    "title": "CancerScope — Classical Computer Vision for Histopathologic Cancer Detection",
    "description": "Developed a classical computer vision pipeline extracting 51 handcrafted morphological, color, and texture features from histopathology images to detect metastatic cancer without deep learning. Trained and evaluated a Random Forest classifier on a held-out test set.",
    "metrics": "95.42% ROC AUC · 88.76% accuracy · 51 handcrafted features",
    "github": "https://github.com/Amr2054/Histopathologic-Cancer-Detection",
    "stack": [
      "Python",
      "OpenCV",
      "Scikit-learn",
      "GLCM · LBP · SFTA"
    ],
    "id": "cancerscope",
    "filename": "cancerscope.py",
    "category": "Explainable ML"
  }
]

// Preserved for restoration; excluded from navigation and rendered project lists.
export const archivedProjects: Project[] = [
  {
    "title": "Football Tactical Retrieval Engine",
    "description": "A hierarchical Transformer that maps multi-agent tracking data from the FIFA World Cup 2022 into tactical embeddings for similarity retrieval over plays, trained with supervised contrastive learning on weakly-derived labels. A research collaboration with teaching assistants at a German university.",
    "metrics": "Research collaboration · FIFA World Cup 2022 tracking data",
    "github": "https://github.com/Amr2054/Similar-Group-Activity-Transformer",
    "status": "Ongoing",
    "stack": [
      "PyTorch",
      "Transformers",
      "Contrastive Learning",
      "Sports Analytics"
    ],
    "id": "football",
    "filename": "football.py",
    "category": "Sports Analytics"
  }
]

export const skillCategories = [
  {
    "title": "Programming",
    "skills": [
      "Python (primary)",
      "C",
      "SQL"
    ]
  },
  {
    "title": "Deep Learning",
    "skills": [
      "PyTorch",
      "CNNs",
      "RNNs / LSTMs",
      "Transformers",
      "Vision Transformers",
      "Diffusion Models",
      "LoRA / PEFT"
    ]
  },
  {
    "title": "Computer Vision & ML",
    "skills": [
      "OpenCV",
      "MONAI",
      "Scikit-learn",
      "TorchIO"
    ]
  },
  {
    "title": "LLMs, RAG & Agents",
    "skills": [
      "LangChain",
      "LangGraph",
      "OpenAI APIs",
      "Ollama",
      "Qdrant",
      "FAISS",
      "pgvector"
    ]
  },
  {
    "title": "Backend & Infrastructure",
    "skills": [
      "FastAPI",
      "PostgreSQL",
      "SQLite",
      "REST APIs",
      "Docker",
      "Git / GitHub",
      "Linux"
    ]
  }
]

export const professionalExperience = [
  {
    period: 'Sep 2026 — Oct 2026',
    role: 'Natural Language Processing Intern',
    org: 'Elevvo',
    logo: '/images/organizations/elevvo.svg',
    type: 'Remote · Internship',
    description:
      'Built a Text-to-SQL agent using LangGraph and SQLite that grounds generation in database schemas, executes generated queries in a read-only environment, and uses database execution feedback to automatically detect and correct invalid SQL.',
  },
  {
    period: 'Jul 2025 — Dec 2025',
    role: 'Data Science Trainee',
    org: 'Digital Egypt Pioneers Initiative',
    logo: '/images/organizations/depi.png',
    type: 'Hybrid · Training',
    description:
      'Completed an intensive applied data science and machine learning program covering Python, SQL, statistics, data preprocessing, feature engineering, supervised learning, model evaluation, and hyperparameter optimization. Developed an Alzheimer’s risk-classification capstone using clinical data, applying feature selection, class-imbalance handling, and Random Forest modeling to build and evaluate the final predictive pipeline.',
  },
  {
    period: 'Jul 2025 — Sep 2025',
    role: 'Assistive Technology Intern',
    org: 'NAID',
    logo: '/images/organizations/naid.png',
    type: 'Internship',
    description:
      'Worked on innovative technology solutions for individuals with disabilities, focusing on biomedical applications.',
  },
  {
    period: 'Jul 2024 — Aug 2024',
    role: 'Data Management Intern',
    org: 'Summit Technology Solutions',
    logo: '/images/organizations/summit.png',
    type: 'Internship',
    description:
      'Gained hands-on experience working with large-scale Oracle data systems using SQL.',
  },
]

export const coursework = [
  'Deep Learning',
  'Machine Learning',
  'Data Structures & Algorithms',
  'Linear Algebra',
  'Probability & Statistics',
  'Medical Imaging',
  'Functional Neuroimaging',
]

export const academicHighlights = [
  'Cumulative GPA: 3.88 / 4.00',
  'Expected graduation: June 2027',
]

export const researchInterests = [
  { title: 'Conditional Generative Models', text: 'Deep learning for controllable image generation, with applications in medical imaging and beyond.' },
  { title: 'Computer Vision', text: 'Efficient representation learning and image and video understanding.' },
  { title: 'Multimodal Learning', text: 'Image and video understanding through vision-language models.' },
]

export const certificates = [
  { title: 'Diffusion Models Course', issuer: 'Hugging Face', year: '2026' },
  { title: 'PyTorch for Deep Learning', issuer: 'DeepLearning.AI', year: '2026' },
  { title: 'Machine Learning Specialist', issuer: 'CSkilled Academy', year: '2025' },
]

// Publication details and submission status are taken from the academic CV.
export type Publication = {
  title: string
  authors: string
  venue: string
  year: string
  status: 'Published' | 'Accepted' | 'Preprint' | 'Under review'
  url?: string
  abstract?: string
}
export const publications: Publication[] = [
  {
    title: 'Deep Learning Segmentation of Cardiac LGE-MRI Using Diffusion Data Augmentation',
    authors: 'Amr Ahmed et al.',
    venue: '2027 ISMRM & ISMRT Annual Meeting · Submitted conference abstract',
    year: '2027',
    status: 'Under review',
  },
]

export const researchExperience = [
  {
    title: 'Diffusion-Based Pathology Synthesis for Enhanced Segmentation of LGE Cardiac MRI',
    role: 'Undergraduate Research Project',
    collaborators: 'Cairo University, Faculty of Engineering · Supervisors: Dr. Khaled Z Abd-Elmoniem and Dr. Tamer Y Basha',
    period: '2026 — Present',
    description: 'Combining mathematical simulation of lesion masks with diffusion-based image generation to create synthetic LGE cardiac MRI data for segmentation of myocardial infarction and no-reflow regions in the left ventricle. Investigating multi-class DDPM models focused on small, underrepresented no-reflow regions. Incorporated segmentation-mask conditioning into the decoder using SDM to guide pathology classes, complementing RePaint sampling for spatial control. Introduced CAMSE, a class-weighted training loss, to emphasize small no-reflow regions during image generation. The project has been approved for GPU computing resources through the Ministry of Higher Education and Scientific Research (MOHESR-HPC), Egypt.',
    projectId: 'cardiac-mri',
  },
]

// Restore alongside archivedProjects when the football collaboration is ready to return.
export const archivedResearchExperience = [
  {
    title: 'Football Tactical Retrieval Engine',
    role: 'Research collaboration',
    collaborators: 'Teaching assistants at a German university',
    period: 'Ongoing',
    description: archivedProjects.find(project => project.id === 'football')!.description,
    projectId: 'football',
  },
]

export const profile = {
  name: 'Amr Ahmed',
  role: 'AI Engineer',
  location: 'Cairo, Egypt',
  email: 'amrahmedgohar205@gmail.com',
  phone: '+20 155 236 6372',
  phoneHref: 'tel:+201552366372',
  github: 'https://github.com/Amr2054',
  linkedin: 'https://www.linkedin.com/in/amrahmed205',
  summary: 'AI Engineer building research-grade deep learning models and production-grade RAG pipelines — computer vision, LLM/agentic systems, and medical imaging.',
}

