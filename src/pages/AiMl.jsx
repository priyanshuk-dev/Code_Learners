import {
  BarChart3,
  BookOpen,
  Brain,
  Cpu,
  Database,
  Sparkles,
  Terminal,
  Video,
  Workflow,
} from 'lucide-react';
import TrackPageLayout from '../components/TrackPageLayout';
import { PythonIcon } from '../components/BrandIcons';

export default function AiMl() {
  return (
    <TrackPageLayout
      badge="Career Track"
      title="AI & Machine"
      gradientTitle="Learning"
      subtitle="Master Python, math intuition, Scikit-learn, PyTorch, and modern LLM workflows to build intelligent systems."
      pillars={[
        { icon: <Brain size={16} />, label: 'Deep Learning' },
        { icon: <BarChart3 size={16} />, label: 'Data Science' },
        { icon: <Workflow size={16} />, label: 'AI Engineering' },
      ]}
      stackTags={['Python', 'PyTorch', 'TensorFlow', 'Scikit-learn', 'Pandas', 'NumPy', 'LLMs']}
      technologies={[
        {
          icon: <PythonIcon size={24} />,
          name: 'Python, NumPy & Pandas',
          desc: 'Fast vectorized arrays, tabular data wrangling, cleaning, and exploratory analysis.',
          tags: ['NumPy', 'Pandas', 'Jupyter', 'DataFrames'],
        },
        {
          icon: <BarChart3 size={24} />,
          name: 'Scikit-learn',
          desc: 'Classical ML algorithms: regression, decision trees, clustering, cross-validation, and pipelines.',
          tags: ['Regression', 'Classification', 'Pipelines', 'Metrics'],
        },
        {
          icon: <Brain size={24} />,
          name: 'PyTorch',
          desc: 'Industry-standard dynamic deep learning framework for neural networks, vision, and transformers.',
          tags: ['Tensors', 'Autograd', 'Transformers', 'GPU Training'],
        },
        {
          icon: <Cpu size={24} />,
          name: 'TensorFlow & Keras',
          desc: 'Production-tested deep learning ecosystem with clean high-level model APIs.',
          tags: ['Keras', 'TF Lite', 'SavedModel', 'Deployment'],
        },
        {
          icon: <Sparkles size={24} />,
          name: 'LLMs & RAG Systems',
          desc: 'Build AI agents, semantic embeddings search, and structured API workflows.',
          tags: ['Embeddings', 'Vector DB', 'Prompting', 'Evals'],
        },
        {
          icon: <Database size={24} />,
          name: 'Data Visualization',
          desc: 'Communicate model performance and insights clearly with Matplotlib, Seaborn, and Plotly.',
          tags: ['Matplotlib', 'Seaborn', 'Feature Importance', 'EDA'],
        },
      ]}
      roles={[
        {
          icon: <BarChart3 size={24} />,
          title: 'Data Scientist',
          bullets: [
            'Analyze messy datasets and uncover actionable business patterns',
            'Train predictive models and design A/B experiments',
            'Communicate findings cleanly to product teams',
          ],
        },
        {
          icon: <Brain size={24} />,
          title: 'Machine Learning Engineer',
          bullets: [
            'Train, evaluate, and optimize deep learning architectures',
            'Build reproducible training and inference APIs',
            'Monitor drift, latency, and real-world accuracy',
          ],
        },
        {
          icon: <Sparkles size={24} />,
          title: 'AI Application Engineer',
          bullets: [
            'Integrate foundation models, tool calling, and RAG pipelines',
            'Design reliable guardrails and automated evaluation suites',
            'Ship fast interactive AI products for end users',
          ],
        },
      ]}
      roadmap={[
        {
          title: 'Python & Math Intuition (Weeks 1–5)',
          items: [
            'Python functions, comprehensions, and virtual environments',
            'Linear algebra, probability, and gradient intuition (3Blue1Brown)',
            'Data manipulation with NumPy and Pandas in Jupyter Notebooks',
          ],
        },
        {
          title: 'Classical Machine Learning (Weeks 6–10)',
          items: [
            'Train/test splits, overfitting, regularization, and feature scaling',
            'Linear/logistic regression, random forests, and gradient boosting',
            'Complete 2 Kaggle competitions from EDA to submission',
          ],
        },
        {
          title: 'Deep Learning & AI Apps (Weeks 11–18)',
          items: [
            'Neural networks, backpropagation, CNNs, and transformers in PyTorch',
            'Fine-tuning models and building RAG + LLM tool pipelines',
            'Deploy an interactive ML/AI demo with FastAPI or Streamlit',
          ],
        },
      ]}
      resources={[
        {
          icon: <BookOpen size={24} />,
          title: 'Courses & Interactive Practice',
          links: [
            { label: 'fast.ai Practical Deep Learning', url: 'https://www.fast.ai/' },
            { label: 'Kaggle Learn & Datasets', url: 'https://www.kaggle.com/' },
            { label: 'Coursera AI/ML', url: 'https://www.coursera.org/' },
            { label: 'edX Data Science', url: 'https://www.edx.org/' },
          ],
        },
        {
          icon: <Terminal size={24} />,
          title: 'Official Library Docs',
          links: [
            { label: 'PyTorch Documentation', url: 'https://pytorch.org/' },
            { label: 'Scikit-learn User Guide', url: 'https://scikit-learn.org/' },
            { label: 'TensorFlow Docs', url: 'https://www.tensorflow.org/' },
            { label: 'Pandas Documentation', url: 'https://pandas.pydata.org/' },
          ],
        },
        {
          icon: <Video size={24} />,
          title: 'Must-Watch Channels',
          links: [
            { label: '3Blue1Brown (Neural Networks)', url: 'https://www.youtube.com/c/3Blue1Brown' },
            { label: 'StatQuest with Josh Starmer', url: 'https://www.youtube.com/c/StatQuest' },
            { label: 'Krish Naik', url: 'https://www.youtube.com/c/KrishNaik' },
            { label: 'Sentdex', url: 'https://www.youtube.com/c/Sentdex' },
          ],
        },
      ]}
      marketStats={[
        { value: '#1', label: 'Fastest Growing Field' },
        { value: 'Python', label: 'Primary AI Language' },
        { value: 'PyTorch', label: 'Top Research & Prod Stack' },
        { value: '100%', label: 'Project-Portfolio Driven' },
      ]}
    />
  );
}
