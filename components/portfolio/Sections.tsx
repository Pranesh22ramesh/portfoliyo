import Image from 'next/image';
import { ArrowDownRight, ArrowUpRight, ChevronDown } from 'lucide-react';
import { additionalTraining, awards, education, experience, github, projects, research, skillGroups, type Project } from '@/lib/portfolio';
import { caseStudies } from '@/lib/project-case-studies';
import { Checkpoint } from './ArcadeJourney';
import { CredentialGallery } from './Controls';
import { ProjectDiagram, ResearchDiagram } from './Graphics';
import { WorkflowExplorer } from './WorkflowExplorer';

const featured = projects.find(project => project.id === 'Certificate_Generator')!;
const highlighted = projects.filter(project => project.id === 'forensiq' || project.id === 'Bouquit-shop-Website');
const more = projects.filter(project => project !== featured && !highlighted.includes(project));

function ProjectArtwork({ project }: { project: Project }) {
  return (
    <figure className={'project-artwork' + (project.image ? ' has-screenshot' : '')} data-folio-reveal="media">
      <div className="project-media">
        {project.image ? (
          <Image src={project.image} alt={project.imageAlt ?? project.title} width={project === featured ? 1000 : 1100} height={project === featured ? 644 : 703} />
        ) : <ProjectDiagram id={project.id} />}
      </div>
      <figcaption>{project.imageCaption ?? 'Architecture illustration'}</figcaption>
    </figure>
  );
}

function ProjectActions({ project }: { project: Project }) {
  const live = project.demo;
  return (
    <div className="folio-actions project-actions">
      <a className="folio-text-link" href={'/projects/' + project.id} aria-label={'Case study: ' + project.title}>Case study <ArrowUpRight size={16} aria-hidden="true" /></a>
      {live && <a className="folio-text-link" href={live.href}>{live.label} <ArrowUpRight size={16} aria-hidden="true" /></a>}
      {project.repo && <a className="folio-text-link" href={github + '/' + project.repo} aria-label={'GitHub source for ' + project.title}>GitHub <ArrowUpRight size={16} aria-hidden="true" /></a>}
    </div>
  );
}

export function Projects() {
  return (
    <section id="work" className="folio-section folio-wrap" aria-labelledby="work-title" data-journey-chapter>
      <div className="portfolio-heading chapter-scene work-chapter-header" data-folio-reveal>
        <Image src="/journey/software-lab.webp" alt="" fill sizes="(max-width: 700px) 94vw, 1216px" />
        <div className="work-chapter-copy">
          <Checkpoint chapter="work" />
          <h2 id="work-title">Selected work</h2>
          <a className="folio-text-link work-flow-shortcut" href="#workflows">Explore project workflows <ArrowDownRight size={17} aria-hidden="true" /></a>
        </div>
      </div>
      <article className="featured-project">
        <div className="featured-copy">
          <p className="folio-eyebrow">Twincord · Internship project</p>
          <h3>{featured.title}</h3>
          <p>{featured.solution}</p>
          <p className="project-stack">{featured.stack}</p>
          <ProjectActions project={featured} />
          <p className="access-note">Public sign-in. The dashboard requires a Twincord account.</p>
        </div>
        <ProjectArtwork project={featured} />
      </article>

      <div className="work-pair">
        {highlighted.map(project => (
          <article className="work-card" key={project.id}>
            <ProjectArtwork project={project} />
            <div className="work-card-copy">
              <p className="folio-eyebrow">{project.id === 'forensiq' ? 'Smart India Hackathon 2025 · MVP' : 'E-commerce · Hosted storefront'}</p>
              <h3>{project.title}</h3>
              <p>{project.solution}</p>
              <p className="project-stack">{project.stack}</p>
              <ProjectActions project={project} />
            </div>
          </article>
        ))}
      </div>

      <WorkflowExplorer />

      <h3 className="more-projects-title">More projects</h3>
      <div className="more-projects">
        {more.map(project => (
          <article className="project-row" key={project.id}>
            <div className="project-row-copy">
              <p className="folio-eyebrow">{caseStudies[project.id].stage}</p>
              <h4>{project.title}</h4>
              <p>{project.solution}</p>
              <p className="project-stack">{project.stack}</p>
            </div>
            <ProjectActions project={project} />
          </article>
        ))}
      </div>
    </section>
  );
}

export function Career() {
  return (
    <section id="experience" className="folio-section career-section" aria-labelledby="experience-title" data-journey-chapter>
      <div className="folio-wrap">
        <div className="portfolio-heading chapter-scene journey-heading" data-folio-reveal>
          <Image src="/journey/campus-at-dawn.webp" alt="" fill sizes="(max-width: 700px) 94vw, 1216px" />
          <div>
            <Checkpoint chapter="experience" />
            <h2 id="experience-title">Experience <span>&amp; education</span></h2>
            <p>After finishing school in Karur, I joined Kongu Engineering College. My internships at Twincord and JAC MediaLand gave me experience building full stack software.</p>
          </div>
          <figure className="journey-profile">
            <Image src="/images/portrait-folio.webp" width={682} height={1024} alt="Portrait of Pranesh B R" sizes="(max-width: 600px) 91px, 124px" />
          </figure>
        </div>
        <div id="about" className="career-grid">
          <div className="folio-education">
            <p className="folio-eyebrow">{education.dates} · Integrated degree</p>
            <h3>{education.degree}</h3>
            <p>{education.college}</p>
            <p className="education-score"><strong>{education.cgpa}</strong> CGPA</p>
            <p>{education.coursework}</p>
            <p className="school-note">Higher Secondary Certificate, {education.school}, 2023</p>
          </div>
          <div className="folio-timeline">
            <article>
              <p className="folio-eyebrow">May–November 2026</p>
              <h3>{experience[0].title}</h3>
              <p className="timeline-company">JAC MediaLand</p>
            </article>
            <article>
              <p className="folio-eyebrow">Completed internship</p>
              <h3>{experience[1].title}</h3>
              <p className="timeline-company">Twincord</p>
              <p>Worked on the intern-record and certificate verification workflow.</p>
              <a className="folio-text-link" href="/projects/Certificate_Generator">Certificate Generator case study <ArrowUpRight size={16} aria-hidden="true" /></a>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Skills() {
  return (
    <section id="skills" className="folio-section folio-wrap skills-section" aria-labelledby="skills-title" data-journey-chapter>
      <div className="portfolio-heading" data-folio-reveal>
        <Checkpoint chapter="skills" />
        <h2 id="skills-title">Technical skills</h2>
      </div>
      <dl className="skills-grid">
        {skillGroups.map(({ title, skills }) => (
          <div key={title}><dt>{title}</dt><dd>{skills.join(', ')}</dd></div>
        ))}
      </dl>
    </section>
  );
}

export function Research() {
  return (
    <section id="research" className="folio-section research-section" aria-labelledby="research-title" data-journey-chapter>
      <div className="folio-wrap">
        <div className="portfolio-heading" data-folio-reveal>
          <Checkpoint chapter="research" />
          <h2 id="research-title">Research</h2>
        </div>
        <article className="research-layout">
          <div className="research-intro">
            <p className="folio-eyebrow">Software supply chain · Manuscript</p>
            <h3>{research.title}</h3>
            <p className="research-byline">{research.authors}</p>
            <p>{research.description}</p>
            <a className="folio-text-link" href={research.repo}>Earlier implementation on GitHub <ArrowUpRight size={16} aria-hidden="true" /></a>
          </div>
          <div className="research-evidence" data-folio-reveal="chart">
            <h4>Evaluation <span>ROC-AUC · 0–1</span></h4>
            <dl>
              {research.results.map(([label, value]) => (
                <div className="research-result" key={label}>
                  <dt>{label}</dt>
                  <dd>
                    {value.toFixed(3)}
                    <span className="research-meter" aria-hidden="true"><span style={{ width: value * 100 + '%' }} /></span>
                  </dd>
                </div>
              ))}
            </dl>
            <p>Within-package concordance was <strong>0.600</strong> across 122 packages (conditional 95% interval 0.541–0.658).</p>
          </div>
          <details className="research-method">
            <summary>Method and limitations <ChevronDown size={18} aria-hidden="true" /></summary>
            <div className="research-method-body">
              <div><p>{research.method}</p><h4>Limitations</h4><p>{research.limitations}</p></div>
              <ResearchDiagram />
            </div>
          </details>
        </article>
      </div>
    </section>
  );
}

export function Recognition() {
  return (
    <section id="credentials" className="folio-section folio-wrap" aria-labelledby="credential-title" data-journey-chapter>
      <div className="portfolio-heading" data-folio-reveal>
        <Checkpoint chapter="credentials" />
        <h2 id="credential-title">Credentials &amp; recognition</h2>
      </div>
      <CredentialGallery />
      <p className="folio-training"><strong>Additional training</strong> {additionalTraining.map(course => course.title + ', ' + course.provider + ' (' + course.year + ')').join(' · ')}</p>
      <div id="achievements" className="recognition-grid">
        <div><h3>Achievements</h3><ul>{awards.map(item => <li key={item}>{item}</li>)}</ul></div>
        <div><h3>Campus leadership</h3><p>{experience[2].description}</p></div>
      </div>
    </section>
  );
}
