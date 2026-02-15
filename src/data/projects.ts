export interface Project {
  title: string
  description: string
  tags: string[]
  github: string
  demo?: string
}

export const projects: Project[] = [
  {
    title: 'claude-pr-review-team',
    description:
      'AI-powered code reviewer that automatically reviews pull requests using Claude. Configure specialized reviewers for security, tests, frontend, backend, and more.',
    tags: ['Claude API', 'GitHub Actions', 'Python', 'AI Agent'],
    github: 'https://github.com/dingkwang/claude-pr-review-team',
  },
  {
    title: 'podcastcut-skills',
    description:
      'Claude Code Skills for podcast/video editing: transcription, content editing, rough/fine cut, and final polish. Contributed the voiceclone skill.',
    tags: ['Claude Code', 'FFmpeg', 'Python', 'Skills'],
    github: 'https://github.com/luoyuweidu1/podcastcut-skills',
  },
  {
    title: 'FMCW-DopplerPointTransformerNet',
    description:
      'First open-source FMCW LIDAR perception model training and test code. Doppler-enhanced point cloud transformer for autonomous driving.',
    tags: ['PyTorch', 'Point Cloud', 'Perception', 'LIDAR'],
    github: 'https://github.com/dingkwang/FMCW-DopplerPointTransformerNet',
  },
  {
    title: 'tpu_training',
    description:
      'TPU training infrastructure and utilities for large-scale model training on Google Cloud TPU pods.',
    tags: ['TPU', 'JAX', 'Google Cloud', 'Distributed Training'],
    github: 'https://github.com/dingkwang/tpu_training',
  },
  {
    title: 'deepagents-quickstarts',
    description:
      'Quick-start templates and examples for building deep agents with various frameworks and architectures.',
    tags: ['AI Agent', 'LLM', 'Python', 'Templates'],
    github: 'https://github.com/dingkwang/deepagents-quickstarts',
  },
  {
    title: 'podcast-transcriber-mcp',
    description:
      'Demo project showcasing how to build MCP tools and utilize the OpenAI Agent SDK for podcast transcription workflows.',
    tags: ['MCP', 'OpenAI SDK', 'Python', 'Agents'],
    github: 'https://github.com/dingkwang/podcast-transcriber-mcp',
  },
]

export interface Experience {
  company: string
  role: string
  period: string
  description: string
  tags: string[]
}

export const experiences: Experience[] = [
  {
    company: 'Tesla',
    role: 'Software Engineer',
    period: '2023 - Present',
    description:
      'Building AI agents and infrastructure for automated test generation within vehicle software CI/CD pipelines. Leveraging LLMs and data integration for autonomous driving software validation.',
    tags: ['LLM', 'AI Agents', 'CI/CD', 'Python'],
  },
  {
    company: 'Aeva',
    role: 'Perception Validation Engineer',
    period: '2021 - 2023',
    description:
      'Developed perception validation frameworks for FMCW LIDAR systems. Built automated testing pipelines for point cloud processing and object detection models.',
    tags: ['LIDAR', 'Perception', 'Validation', 'C++'],
  },
  {
    company: 'FOCUS Lab, University of Florida',
    role: 'Research Assistant',
    period: '2019 - 2021',
    description:
      'Conducted research on drone and autonomous vehicle perception systems. Published work on point cloud processing and sensor fusion for autonomous navigation.',
    tags: ['Research', 'ROS', 'Drones', 'Computer Vision'],
  },
]
