export interface Experiment {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  status: 'COMPLETED' | 'IN_PROGRESS' | 'NOT_STARTED' | 'LOCKED';
  progress?: number;
  description?: string;
  objectives?: string[];
  results?: {
    score: number;
    accuracy?: string;
    timeTaken?: string;
  };
}

export type ViewType = 'DASHBOARD' | 'LAB' | 'ANALYTICS' | 'MAPPING' | 'PROFILE' | 'EXPERIMENT_DETAIL';

export const EXPERIMENTS: Experiment[] = [
  { 
    id: '1', 
    code: 'ANN-01', 
    title: 'Introduction to Perceptrons', 
    subtitle: 'Logic Gate Implementation', 
    status: 'COMPLETED',
    description: 'The McCulloch-Pitts neuron is the first mathematical model of a biological neuron. This experiment focuses on implementing basic logic gates using a single-layer perceptron with hard-limit activation.',
    objectives: [
      'Understand the biological inspiration for artificial neurons.',
      'Configure weights and thresholds for AND, OR, and NOT gates.',
      'Analyze the linear separability of basic logic functions.'
    ],
    results: { score: 95, accuracy: '100%', timeTaken: '12:45' }
  },
  { 
    id: '2', 
    code: 'ANN-02', 
    title: 'Hebbian Learning Rule', 
    subtitle: 'Weight Update Simulation', 
    status: 'COMPLETED',
    description: 'Neurons that fire together, wire together. This experiment explores unsupervised learning through Hebbian weight updates, demonstrating how associations are formed in neural architectures.',
    objectives: [
      'Implement the Hebbian learning equation.',
      'Observe weight strengthening through repeated co-activation.',
      'Analyze the convergence properties of associative memories.'
    ],
    results: { score: 88, accuracy: '92%', timeTaken: '18:20' }
  },
  { 
    id: '3', 
    code: 'ANN-03', 
    title: 'Backpropagation Algorithm', 
    subtitle: 'Gradient Descent Optimization', 
    status: 'IN_PROGRESS', 
    progress: 45,
    description: 'The cornerstone of modern deep learning. This experiment involves implementing multi-layer perceptrons (MLP) and using backpropagation to optimize error across hidden layers.',
    objectives: [
      'Calculate gradients using the chain rule across multiple layers.',
      'Experiment with different learning rates and momentum values.',
      'Visualize the error surface and local minima challenges.'
    ]
  },
  { 
    id: '4', 
    code: 'ANN-04', 
    title: 'Radial Basis Functions', 
    subtitle: 'Function Approximation', 
    status: 'NOT_STARTED',
    description: 'Radial Basis Function (RBF) networks utilize Gaussian kernels for localized function approximation. This experiment covers non-linear mapping and classification.'
  },
  { 
    id: '5', 
    code: 'ANN-05', 
    title: 'Kohonen Self-Organizing Maps', 
    subtitle: 'Unsupervised Clustering', 
    status: 'LOCKED',
    description: 'Self-Organizing Maps (SOM) provide a way to map high-dimensional data onto a 2D grid. This experiment focuses on topology-preserving dimensionality reduction.'
  },
];

export const PO_LABELS = [
  'Engineering Knowledge',
  'Problem Analysis',
  'Design/Development',
  'Conduct Investigations',
  'Modern Tool Usage',
  'Engineer & Society',
  'Environment & Sustainability',
  'Ethics',
  'Individual & Team Work',
  'Communication',
  'Project Management',
  'Life-long Learning'
];
