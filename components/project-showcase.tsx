import { ArrowUpRight } from 'lucide-react';
import ProjectArt, { type ProjectArtKind } from './project-art';

const projects: { title: string; category: string; description: string; stack: string[]; art: ProjectArtKind; url: string }[] = [
  { title: 'Disaster Response & Coordination', category: 'CIVIC TECHNOLOGY', description: 'A disaster response system concept combining mapped reporting, predictive analytics and early-warning coordination.', stack: ['PHP', 'MySQL', 'Java'], art: 'response', url: 'https://github.com/ondigidenis/disaster-response-coordination-system' },
  { title: 'AI Disease Detection', category: 'ARTIFICIAL INTELLIGENCE', description: 'An AI disease-detection project repository from my machine-learning work.', stack: ['AI', 'Disease detection'], art: 'disease', url: 'https://github.com/ondigidenis/disease-detection' },
  { title: 'AI & Machine Learning Notebooks', category: 'DATA & MODELS', description: 'Notebook collection covering student-performance analysis, CIFAR-10 CNNs, classification, and English–Kiswahili translation.', stack: ['Jupyter', 'CNN', 'Data analysis'], art: 'notebooks', url: 'https://github.com/ondigidenis/AI-projects' },
  { title: 'Inventory Management System', category: 'BUSINESS SYSTEMS', description: 'A PHP inventory system repository with product, group, sales and user-management components.', stack: ['PHP', 'Inventory'], art: 'inventory', url: 'https://github.com/ondigidenis/inventory_management_system' },
  { title: 'SME Loan Approval System', category: 'FINANCIAL TECHNOLOGY', description: 'A loan application and review flow that assesses applicant information and uses EMI calculations for eligibility.', stack: ['PHP', 'EMI assessment'], art: 'loan', url: 'https://github.com/ondigidenis/automatic-loan-approval-system' },
  { title: 'Voice Authentication API', category: 'IDENTITY & SECURITY', description: 'Voice-based authentication using GMM models and MFCC extraction, with one-to-one and one-to-many matching.', stack: ['Python', 'GMM', 'MFCC'], art: 'voice', url: 'https://github.com/ondigidenis/Voice-authentification-API' },
  { title: 'VLAN & Secure Switch Configuration', category: 'NETWORKING', description: 'A Cisco Packet Tracer walkthrough for network devices, VLAN setup and switch security measures.', stack: ['Cisco Packet Tracer', 'VLANs', 'Switch security'], art: 'network', url: 'https://github.com/ondigidenis/VLAN-and-Secure-Switch-Configuration' },
];

export default function ProjectShowcase() {
  return <section className="projects section-wrap" id="projects">
    <div className="section-kicker"><span>04 / PROJECTS</span><span className="kicker-line"/></div>
    <div className="project-gallery-heading"><h2 className="section-title">A selection of<br/><span className="serif">things I’ve built.</span></h2><p>Seven public projects across systems, networking, AI and security. Open a repository to explore the code.</p></div>
    <div className="project-grid">{projects.map((project, index) => <article className="project-card" key={project.title}>
      <div className="project-art" aria-label={`${project.title} illustration`}><ProjectArt kind={project.art}/><span className="project-art-index">{String(index + 1).padStart(2, '0')}</span></div>
      <div className="project-card-body"><div className="project-card-category">{project.category}</div><h3>{project.title}</h3><p>{project.description}</p><div className="tag-row">{project.stack.map(tag => <span key={tag}>{tag}</span>)}</div><a className="project-repo-link" href={project.url} target="_blank" rel="noreferrer">View repository <ArrowUpRight size={14}/></a></div>
    </article>)}</div>
  </section>;
}
