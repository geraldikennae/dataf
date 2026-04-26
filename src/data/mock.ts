export interface Dataset {
  id: number
  title: string
  author: string
  format: string
  size: string
  downloads: number
  views: number
  updatedAt: string
  description: string
  tags: string[]
  rating: number
}

export interface Competition {
  id: number
  title: string
  description: string
  prize: string
  teams: number
  deadline: string
  type: string
  gradient: string
}

export interface Model {
  id: number
  title: string
  author: string
  framework: string
  downloads: string
  likes: string
  updated: string
  description: string
}

export interface Discussion {
  id: number
  title: string
  author: string
  avatar: string
  category: string
  replies: number
  votes: number
  lastActivity: string
  pinned: boolean
}

export interface Notebook {
  id: number
  title: string
  author: string
  language: string
  votes: number
  comments: number
  views: number
  lastRun: string
  tags: string[]
}

export const MOCK_DATASETS: Dataset[] = [
  { id: 1, title: 'Global Climate Change Dataset 2024', author: 'NASA Earth Data', format: 'CSV', size: '4.2 GB', downloads: 24831, views: 89204, updatedAt: '2025-01-12', description: 'Comprehensive climate measurements from 10,000 stations worldwide covering temperature, precipitation, and atmospheric data since 1950.', tags: ['climate', 'environment', 'nasa'], rating: 4.9 },
  { id: 2, title: 'Financial Market Microstructure Data', author: 'Bloomberg Research', format: 'Parquet', size: '18.7 GB', downloads: 12405, views: 45100, updatedAt: '2025-01-08', description: 'Tick-by-tick order book data for major equity exchanges. Includes bid/ask spreads, trade volumes, and market depth.', tags: ['finance', 'trading', 'hft'], rating: 4.7 },
  { id: 3, title: 'Genomics: Human Protein Atlas v23', author: 'Karolinska Institute', format: 'JSON', size: '2.1 GB', downloads: 8920, views: 33400, updatedAt: '2024-12-20', description: 'Spatial proteomics data across 44 human tissues. Antibody-based protein profiling with single-cell resolution.', tags: ['genomics', 'biology', 'proteins'], rating: 4.8 },
  { id: 4, title: 'Urban Mobility Patterns — 50 Cities', author: 'MIT Media Lab', format: 'CSV', size: '890 MB', downloads: 31200, views: 120000, updatedAt: '2025-01-10', description: 'Anonymized GPS mobility traces from 2M+ individuals across 50 global cities. Includes mode detection (walk, bike, transit, drive).', tags: ['mobility', 'urban', 'gps'], rating: 4.6 },
  { id: 5, title: 'Reddit Political Discourse 2020–2024', author: 'Stanford NLP Group', format: 'JSON', size: '6.3 GB', downloads: 19800, views: 78000, updatedAt: '2024-11-30', description: 'Scraped and preprocessed Reddit threads from 200+ political subreddits. Pre-cleaned for NLP tasks with sentiment and toxicity labels.', tags: ['nlp', 'politics', 'social-media'], rating: 4.4 },
  { id: 6, title: 'Satellite Imagery: Deforestation Watch', author: 'Global Forest Watch', format: 'Parquet', size: '31.4 GB', downloads: 7310, views: 28900, updatedAt: '2025-01-05', description: 'Monthly forest cover change detection across 60M km² of tropical forest. Derived from Sentinel-2 and Landsat-9.', tags: ['remote-sensing', 'environment', 'satellite'], rating: 4.9 },
]

export const COMPETITIONS: Competition[] = [
  { id: 1, title: 'LLM Prompt Recovery', description: 'Recover the prompt used to transform one text into another.', prize: '$200,000', teams: 1240, deadline: '2 months left', type: 'Featured', gradient: 'linear-gradient(135deg,#667eea,#764ba2)' },
  { id: 2, title: 'Home Credit — Credit Risk Stability', description: 'Predict which clients are likely to default on their loans.', prize: '$105,000', teams: 3400, deadline: '1 month left', type: 'Featured', gradient: 'linear-gradient(135deg,#f6d365,#fda085)' },
  { id: 3, title: 'Leash Bio — Predict New Medicines', description: 'Predict small molecule binding to protein targets.', prize: '$50,000', teams: 890, deadline: '3 months left', type: 'Research', gradient: 'linear-gradient(135deg,#84fab0,#8fd3f4)' },
  { id: 4, title: 'PlantTraits2024 — FGVC11', description: 'Predict plant traits from images and ancillary data.', prize: 'Knowledge', teams: 120, deadline: '15 days left', type: 'Community', gradient: 'linear-gradient(135deg,#a18cd1,#fbc2eb)' },
]

export const MOCK_MODELS: Model[] = [
  { id: 1, title: 'Llama-3-8b', author: 'Meta', framework: 'PyTorch', downloads: '2.5M', likes: '45k', updated: '2 days ago', description: 'The official Meta Llama 3 8B pre-trained model for text generation and instruction following.' },
  { id: 2, title: 'BERT Base Uncased', author: 'Google', framework: 'TensorFlow', downloads: '50M+', likes: '120k', updated: '1 year ago', description: 'Pre-trained model on English language using a masked language modeling (MLM) objective.' },
  { id: 3, title: 'Stable Diffusion XL', author: 'Stability AI', framework: 'PyTorch', downloads: '10M', likes: '80k', updated: '4 months ago', description: 'A latent text-to-image diffusion model capable of generating photo-realistic images given any text input.' },
  { id: 4, title: 'Whisper Large v3', author: 'OpenAI', framework: 'JAX', downloads: '5M', likes: '60k', updated: '3 months ago', description: 'Robust Speech Recognition via Large-Scale Weak Supervision. Supports 99 languages.' },
  { id: 5, title: 'Mistral 7B Instruct', author: 'Mistral AI', framework: 'PyTorch', downloads: '8.1M', likes: '72k', updated: '1 month ago', description: 'Instruction fine-tuned version of Mistral 7B. Outperforms Llama 2 13B on all benchmarks.' },
  { id: 6, title: 'SegmentAnything (SAM)', author: 'Meta', framework: 'PyTorch', downloads: '3.2M', likes: '38k', updated: '6 months ago', description: 'Segment Anything Model — zero-shot generalization to unfamiliar objects and images.' },
  { id: 7, title: 'CLIP ViT-L/14', author: 'OpenAI', framework: 'PyTorch', downloads: '12M', likes: '95k', updated: '2 years ago', description: 'Contrastive Language-Image Pre-Training. Connects text and images in a shared embedding space.' },
  { id: 8, title: 'T5-Base', author: 'Google', framework: 'TensorFlow', downloads: '18M', likes: '55k', updated: '1 year ago', description: 'Text-To-Text Transfer Transformer. A unified framework for NLP tasks as text-to-text problems.' },
]

export const MOCK_DISCUSSIONS: Discussion[] = [
  { id: 1, title: 'Best practices for handling missing values in this dataset?', author: 'DataNewbie', avatar: 'DN', category: 'Q&A', replies: 12, votes: 45, lastActivity: '2 hours ago', pinned: false },
  { id: 2, title: 'Share your high scores! (Validation set leaderboard)', author: 'KagglerPro', avatar: 'KP', category: 'General', replies: 89, votes: 120, lastActivity: '10 mins ago', pinned: false },
  { id: 3, title: 'Possible data leakage in column "Transaction_Date" — discussion', author: 'SherlockData', avatar: 'SD', category: 'Data', replies: 34, votes: 210, lastActivity: '1 day ago', pinned: false },
  { id: 4, title: 'Welcome to the competition! Getting started guide.', author: 'HostTeam', avatar: 'HT', category: 'Announcements', replies: 5, votes: 500, lastActivity: '1 week ago', pinned: true },
  { id: 5, title: 'Feature engineering ideas — what worked for you?', author: 'MLEngineer42', avatar: 'ML', category: 'General', replies: 57, votes: 88, lastActivity: '3 hours ago', pinned: false },
  { id: 6, title: 'XGBoost vs LightGBM for tabular data — benchmark results', author: 'GradientBooster', avatar: 'GB', category: 'Q&A', replies: 23, votes: 175, lastActivity: '5 hours ago', pinned: false },
]

export const NOTEBOOKS: Notebook[] = [
  { id: 1, title: 'Titanic: Machine Learning from Disaster', author: 'Will Cukierski', language: 'Python', votes: 1250, comments: 45, views: 15000, lastRun: '2 hours ago', tags: ['Beginner', 'Classification', 'Tutorial'] },
  { id: 2, title: 'House Prices: Advanced Regression Techniques', author: 'Amy Jin', language: 'R', votes: 890, comments: 32, views: 8900, lastRun: '5 hours ago', tags: ['Regression', 'Housing', 'EDA'] },
  { id: 3, title: 'Deep Learning for Image Classification', author: 'Francois Chollet', language: 'Python', votes: 3200, comments: 120, views: 45000, lastRun: '1 day ago', tags: ['Deep Learning', 'Computer Vision', 'Keras'] },
  { id: 4, title: 'Credit Card Fraud Detection', author: 'Andrea Dal Pozzolo', language: 'Python', votes: 1500, comments: 60, views: 22000, lastRun: '3 days ago', tags: ['Finance', 'Anomaly Detection', 'Imbalanced Data'] },
  { id: 5, title: 'Twitter Sentiment Analysis with BERT', author: 'Soier', language: 'Python', votes: 980, comments: 25, views: 11000, lastRun: '1 week ago', tags: ['NLP', 'Sentiment Analysis', 'BERT'] },
]

export const FORMAT_COLORS: Record<string, { bg: string; color: string }> = {
  CSV: { bg: '#bbdefb', color: '#1565c0' },
  JSON: { bg: '#fff9c4', color: '#f57f17' },
  SQL: { bg: '#bbdefb', color: '#1565c0' },
  Parquet: { bg: '#f3e5f5', color: '#7b1fa2' },
}

export const FRAMEWORK_COLORS: Record<string, { bg: string; color: string }> = {
  PyTorch: { bg: '#fee2e2', color: '#b91c1c' },
  TensorFlow: { bg: '#fef3c7', color: '#b45309' },
  JAX: { bg: '#ede9fe', color: '#6d28d9' },
}

export const CATEGORY_COLORS: Record<string, { bg: string; color: string }> = {
  'Q&A': { bg: '#e3f2fd', color: '#1565C0' },
  'General': { bg: '#f1f5f9', color: '#475569' },
  'Data': { bg: '#fef3c7', color: '#b45309' },
  'Announcements': { bg: '#dcfce7', color: '#166534' },
}

export const AVATAR_COLORS = ['#1565C0', '#2E7D32', '#7B1FA2', '#C62828', '#00695C', '#E65100']

export const TYPE_COLORS: Record<string, { bg: string; color: string }> = {
  Featured: { bg: '#1565C0', color: '#fff' },
  Research: { bg: '#2E7D32', color: '#fff' },
  Community: { bg: '#f1f5f9', color: '#475569' },
}
