import type {ReactNode} from 'react';
import clsx from 'clsx';
import Heading from '@theme/Heading';
import styles from './styles.module.css';

type FeatureItem = {
  title: string;
  Svg: React.ComponentType<React.ComponentProps<'svg'>>;
  description: ReactNode;
};

const FeatureList: FeatureItem[] = [
  {
    title: '🚀 One-Command Deploy',
    Svg: require('@site/static/img/undraw_docusaurus_mountain.svg').default,
    description: (
      <>
        Deploy a complete LLM environment with Docker in minutes. 
        Includes Ollama, Open WebUI, and full monitoring stack with a single command.
      </>
    ),
  },
  {
    title: '🔒 Network Isolation',
    Svg: require('@site/static/img/undraw_docusaurus_tree.svg').default,
    description: (
      <>
        Air-gapped deployment with strict network isolation. All services run locally 
        with no external dependencies - perfect for <code>secure environments</code>.
      </>
    ),
  },
  {
    title: '📊 Real-time Monitoring',
    Svg: require('@site/static/img/undraw_docusaurus_react.svg').default,
    description: (
      <>
        Built-in monitoring with Prometheus, Grafana, cAdvisor, and Node Exporter.
        Get insights into system performance and resource usage out of the box.
      </>
    ),
  },
];

