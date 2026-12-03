export type Project = { id: string; filename: string; category: string; title: string; description: string; metrics: string; stack: string[]; github?: string; status?: string }


export const projects: Project[] = [
  {
    "id": "cardiac-mri",
    "filename": "cardiac_mri.py",
    "category": "Medical Imaging · Graduation Project",
    "title": "Diffusion-Based Pathology Synthesis for Enhanced Segmentation of LGE Cardiac MRI",
    "description": "Combines mathematical simulation of lesion masks with diffusion-based image generation to create synthetic LGE cardiac MRI data, aiming to improve segmentation of myocardial infarction and no-reflow regions in the left ventricle. Investigating multi-class DDPM models, with segmentation-mask conditioning in the decoder using SDM alongside RePaint sampling, and a class-weighted CAMSE training loss to emphasize small, underrepresented no-reflow regions. Developing an interactive web-based DICOM viewer for image visualization, segmentation overlays, and manual refinement.",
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
    "description": "Investigated adaptation of a roughly 43M-parameter, Synapse-pretrained UNETR++ model, originally trained on 13 abdominal organs including the spleen, to MSD spleen CTs using a fixed MONAI preprocessing pipeline without the original preprocessing recipe. Implemented custom rank-8 LoRA adapters on qkvv, out_proj, and out_proj2, trained alongside three binary segmentation heads while freezing the backbone. Compared frozen inference, heads-only training, LoRA plus heads, and full fine-tuning using 28 training, 6 validation, and 7 held-out test patients.",
    "metrics": "0.8012 held-out test Dice vs. 0.8301 full fine-tuning · 135.4K trainable parameters (0.31%) · 2.81 GiB less peak training memory",
    "github": "https://github.com/Amr2054/unetr-pp-PEFT",
    "stack": [
      "PyTorch",
      "MONAI",
      "UNETR++",
      "LoRA / PEFT",
      "3D Medical Image Segmentation"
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
      "SQL",
      "C",
      "Java"
    ]
  },
  {
    "title": "ML / Deep Learning",
    "skills": [
      "PyTorch",
      "Scikit-learn",
      "CNNs",
      "RNNs / LSTMs",
      "Transformers",
      "GenAI"
    ]
  },
  {
    "title": "Computer Vision",
    "skills": [
      "OpenCV",
      "MONAI",
      "TorchIO"
    ]
  },
  {
    "title": "RAG Pipelines",
    "skills": [
      "Chunking Strategies",
      "Text Embeddings",
      "Vector Search"
    ]
  },
  {
    "title": "Agentic AI",
    "skills": [
      "LangGraph",
      "LangChain",
      "Tool-use"
    ]
  },
  {
    "title": "Databases",
    "skills": [
      "PostgreSQL",
      "SQLite",
      "Vector Databases"
    ]
  },
  {
    "title": "Backend & APIs",
    "skills": [
      "FastAPI",
      "RESTful APIs"
    ]
  },
  {
    "title": "Development",
    "skills": [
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
      'Built a Text-to-SQL agent using LangGraph and SQLite that reads database tables and columns, generates SQL from natural-language questions, and uses execution feedback to correct unsuccessful queries. Added read-only safeguards and checks to prevent unsafe queries and unsupported operations, and developed a Streamlit interface displaying generated SQL, query results, and correction history.',
  },
  {
    period: 'Feb 2026 — Apr 2026',
    role: 'Freelance AI Code & Response Evaluator',
    org: 'Outlier',
    logo: '/images/organizations/outlier.svg',
    type: 'Remote · Freelance',
    description:
      'Reviewed, tested, and corrected AI-generated code across multiple programming languages, evaluating correctness and adherence to task-specific requirements. Wrote prompts based on detailed rubrics, evaluated and improved AI-generated responses, and performed video and audio annotation to support model training and evaluation.',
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
      'Gained practical experience querying, retrieving, and manipulating data using SQL and Oracle Database. Practiced transaction management using COMMIT and ROLLBACK, joins, subqueries, and aggregate queries.',
  },
]

export const coursework = [
  'Deep Learning',
  'Machine Learning',
  'Data Structures & Algorithms',
  'Linear Algebra',
  'Biostatistics',
  'Medical Imaging',
  'Functional Neuroimaging',
]

export const academicHighlights = [
  'Academic standing: Distinction (cGPA equivalent 3.88 / 4.00)',
  'Expected graduation: May 2027',
  'IELTS: 7.5',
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
    title: 'Class-Aware Diffusion Synthesis for Improved Microvascular Obstruction Segmentation on LGE-MRI',
    authors: 'Amr A. Gohar et al.',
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
    description: 'Combining mathematical simulation of lesion masks with diffusion-based image generation to create synthetic LGE cardiac MRI data for segmentation of myocardial infarction and no-reflow regions in the left ventricle. Investigating multi-class DDPM models focused on small, underrepresented no-reflow regions. Incorporated segmentation-mask conditioning into the decoder using SDM to guide pathology classes, complementing RePaint sampling for spatial control. Introduced CAMSE, a class-weighted training loss, to emphasize small no-reflow regions during image generation. Developing an interactive web-based DICOM viewer for image visualization, segmentation overlays, and manual refinement. The project has been approved for GPU computing resources through the Ministry of Higher Education and Scientific Research (MOHESR-HPC), Egypt.',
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

