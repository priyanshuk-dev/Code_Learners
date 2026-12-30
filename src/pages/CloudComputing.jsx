import {
  BookOpen,
  Cloud,
  Container,
  GitBranch,
  Lock,
  Server,
  ShieldCheck,
  Terminal,
  Video,
} from 'lucide-react';
import TrackPageLayout from '../components/TrackPageLayout';

export default function CloudComputing() {
  return (
    <TrackPageLayout
      badge="Career Track"
      title="Cloud"
      gradientTitle="Computing"
      subtitle="Learn Linux, Docker, Kubernetes, CI/CD, and cloud platforms to deploy, scale, and secure modern infrastructure."
      pillars={[
        { icon: <Server size={16} />, label: 'Scalable Infrastructure' },
        { icon: <ShieldCheck size={16} />, label: 'Security & IAM' },
        { icon: <GitBranch size={16} />, label: 'CI/CD Automation' },
      ]}
      stackTags={['AWS', 'Azure', 'GCP', 'Docker', 'Kubernetes', 'Terraform', 'GitHub Actions']}
      technologies={[
        {
          icon: <Cloud size={24} />,
          name: 'AWS / Azure / GCP',
          desc: 'Core cloud building blocks: compute instances, serverless functions, object storage, and VPC networking.',
          tags: ['EC2 / S3', 'IAM', 'Cloud Run', 'Serverless'],
        },
        {
          icon: <Container size={24} />,
          name: 'Docker Containers',
          desc: 'Package applications and dependencies into portable containers that run identically anywhere.',
          tags: ['Dockerfile', 'Compose', 'Multi-Stage', 'Registries'],
        },
        {
          icon: <Server size={24} />,
          name: 'Kubernetes',
          desc: 'Orchestrate, auto-scale, and self-heal containerized microservices in production clusters.',
          tags: ['Pods', 'Services', 'Deployments', 'Helm'],
        },
        {
          icon: <Terminal size={24} />,
          name: 'Terraform (IaC)',
          desc: 'Define cloud servers, databases, and networks cleanly in version-controlled code.',
          tags: ['Modules', 'State', 'Plan/Apply', 'Automation'],
        },
        {
          icon: <GitBranch size={24} />,
          name: 'CI/CD Pipelines',
          desc: 'Automate linting, automated tests, container builds, and zero-downtime deployments on every push.',
          tags: ['GitHub Actions', 'Testing', 'Rollbacks', 'Secrets'],
        },
        {
          icon: <Lock size={24} />,
          name: 'Observability & Security',
          desc: 'Monitor uptime, logs, metrics, SSL/TLS, and least-privilege access policies.',
          tags: ['TLS/HTTPS', 'Metrics', 'Alerts', 'IAM Roles'],
        },
      ]}
      roles={[
        {
          icon: <Cloud size={24} />,
          title: 'Cloud Engineer',
          bullets: [
            'Architect reliable VPC networks, storage buckets, and managed databases',
            'Optimize cloud compute budgets and auto-scaling rules',
            'Enforce backups, disaster recovery, and IAM least privilege',
          ],
        },
        {
          icon: <GitBranch size={24} />,
          title: 'DevOps Engineer',
          bullets: [
            'Build fast CI/CD workflows using GitHub Actions and Docker',
            'Manage infrastructure as code with Terraform',
            'Improve deployment reliability and developer velocity',
          ],
        },
        {
          icon: <Server size={24} />,
          title: 'Site Reliability Engineer (SRE)',
          bullets: [
            'Set up monitoring dashboards, tracing, and uptime alerts',
            'Automate incident response and eliminate manual toil',
            'Load test services and safeguard SLAs',
          ],
        },
      ]}
      roadmap={[
        {
          title: 'Linux, Networking & Git (Weeks 1–4)',
          items: [
            'Bash commands, SSH, processes, ports, and systemd basics',
            'DNS, HTTP/HTTPS, TLS certificates, and reverse proxies',
            'Git branching, pull requests, and environment secrets',
          ],
        },
        {
          title: 'Containers & CI/CD (Weeks 5–9)',
          items: [
            'Write optimized Dockerfiles and Docker Compose stacks',
            'Deploy real web apps to Render, Fly.io, or Cloud Run',
            'Automate tests and deploys with GitHub Actions',
          ],
        },
        {
          title: 'Cloud Platforms, IaC & Kubernetes (Weeks 10–16)',
          items: [
            'Master core AWS / GCP compute, storage, and IAM services',
            'Provision environments reproducibly using Terraform',
            'Deploy and scale services on Kubernetes with observability',
          ],
        },
      ]}
      resources={[
        {
          icon: <BookOpen size={24} />,
          title: 'Official Cloud Platforms',
          links: [
            { label: 'AWS Documentation', url: 'https://aws.amazon.com/' },
            { label: 'Microsoft Azure', url: 'https://azure.microsoft.com/' },
            { label: 'Google Cloud', url: 'https://cloud.google.com/' },
            { label: 'Kubernetes Docs', url: 'https://kubernetes.io/' },
          ],
        },
        {
          icon: <Terminal size={24} />,
          title: 'Interactive Hands-On Labs',
          links: [
            { label: 'Killercoda Interactive Labs', url: 'https://killercoda.com/' },
            { label: 'Google Cloud Skills Boost', url: 'https://www.cloudskillsboost.google/' },
            { label: 'Play with Docker', url: 'https://www.play-with-docker.com/' },
            { label: 'Play with Kubernetes', url: 'https://www.play-with-k8s.com/' },
          ],
        },
        {
          icon: <Video size={24} />,
          title: 'Top Cloud Educators',
          links: [
            { label: 'TechWorld with Nana', url: 'https://www.youtube.com/c/TechWorldwithNana' },
            { label: 'Google Cloud Tech', url: 'https://www.youtube.com/c/GoogleCloudPlatform' },
            { label: 'Microsoft Developer', url: 'https://www.youtube.com/c/MicrosoftDeveloper' },
            { label: 'Coursera Cloud', url: 'https://www.coursera.org/' },
          ],
        },
      ]}
      marketStats={[
        { value: '94%', label: 'Enterprises on Cloud' },
        { value: 'Top 3', label: 'Highest-Paid Tech Roles' },
        { value: '99.99%', label: 'Uptime Engineering Target' },
        { value: 'Global', label: 'Multi-Region Scale' },
      ]}
    />
  );
}
