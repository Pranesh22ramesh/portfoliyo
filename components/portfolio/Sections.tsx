import Image from 'next/image';
import { ArrowDownRight, ArrowUpRight, ChevronDown, Download, Github, Linkedin } from 'lucide-react';
import {
  additionalTraining, awards, education, email, experience, github, linkedin, profile, projects, research,
  skillGroups, type Project,
} from '@/lib/portfolio';
import { caseStudies } from '@/lib/project-case-studies';
import { JourneyStop } from './ArcadeJourney';
import { CredentialGallery } from './Controls';
import { ProjectDiagram, ResearchDiagram } from './Graphics';
import { WorkflowExplorer } from './WorkflowExplorer';

const featured = projects.find(project => project.id === 'Certificate_Generator')!;
const selected = [featured, ...projects.filter(project => project !== featured)];

function ProjectArtwork({ project }: { project: Project }) {
  if (!project.image && project.id !== 'forensiq') {
    return (
      <div className="trail-project-flow">
        <h3>How it works</h3>
        <ol>{caseStudies[project.id].flow.map(step => <li key={step}>{step}</li>)}</ol>
      </div>
    );
  }

  return (
    <figure className="project-artwork trail-project-artwork">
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
  return (
    <div className="folio-actions project-actions">
      <a className="folio-button" href={'/projects/' + project.id} aria-label={'Case study: ' + project.title}>Case study <ArrowUpRight size={16} aria-hidden="true" /></a>
      {project.demo && <a className="folio-text-link" href={project.demo.href}>{project.demo.label} <ArrowUpRight size={16} aria-hidden="true" /></a>}
      {project.repo && <a className="folio-text-link" href={github + '/' + project.repo} aria-label={'GitHub source for ' + project.title}>GitHub <ArrowUpRight size={16} aria-hidden="true" /></a>}
      {project === featured && <a className="folio-text-link" href="#workflows">Project workflows <ArrowDownRight size={16} aria-hidden="true" /></a>}
    </div>
  );
}

export function Projects() {
  return (
    <>
      {selected.map(project => {
        const id = project === featured ? 'work' : 'work-' + project.id;
        return (
          <JourneyStop key={id} id={id} chapter="work" label={project.title} scene="software-lab">
            <article className="trail-panel trail-panel-split">
              <div className="trail-copy">
                <p className="folio-eyebrow">Selected work · {caseStudies[project.id].stage}</p>
                <h2 id={id + '-title'}>{project.title}</h2>
                <p className="trail-summary">{project.solution}</p>
                <p className="project-stack">{project.stack}</p>
                <ProjectActions project={project} />
                {project === featured && <p className="access-note">The dashboard requires a Twincord account.</p>}
              </div>
              <ProjectArtwork project={project} />
            </article>
          </JourneyStop>
        );
      })}
      <JourneyStop id="workflows" chapter="work" label="Project workflows" scene="software-lab">
        <div className="trail-panel trail-panel-wide"><WorkflowExplorer /></div>
      </JourneyStop>
    </>
  );
}
export function Career() {
  return (
    <>
      <JourneyStop id="experience" chapter="experience" label="Education" scene="campus-at-dawn">
        <div className="trail-panel trail-panel-split trail-education" id="about">
          <div className="trail-copy">
            <p className="folio-eyebrow">Karur to Kongu Engineering College</p>
            <h2 id="experience-title">Experience <span>&amp; education</span></h2>
            <div className="trail-degree">
              <h3>{education.degree}</h3>
              <p>{education.college}</p>
              <p className="trail-data">{education.dates} <span>·</span> {education.cgpa} CGPA</p>
              <p>{education.coursework}</p>
              <p className="school-note">Higher Secondary Certificate, {education.school}, 2023</p>
            </div>
          </div>
          <figure className="trail-portrait">
            <Image src="/images/portrait-folio.webp" width={682} height={1024} alt="Portrait of Pranesh B R" sizes="(max-width: 680px) 90px, 225px" />
          </figure>
        </div>
      </JourneyStop>
      <JourneyStop id="internships" chapter="experience" label="Internships" scene="campus-at-dawn">
        <div className="trail-panel">
          <p className="folio-eyebrow">Experience</p>
          <h2 id="internships-title">Internships</h2>
          <div className="trail-internships folio-timeline">
            <article>
              <p className="folio-eyebrow">May–November 2026</p>
              <h3>{experience[0].title}</h3>
              <p>JAC MediaLand</p>
            </article>
            <article>
              <p className="folio-eyebrow">Completed internship</p>
              <h3>{experience[1].title}</h3>
              <p>Twincord</p>
              <p>Worked on the intern-record and certificate verification workflow.</p>
              <a className="folio-text-link" href="/projects/Certificate_Generator">Certificate Generator case study <ArrowUpRight size={16} aria-hidden="true" /></a>
            </article>
          </div>
        </div>
      </JourneyStop>
    </>
  );
}

export function Skills() {
  const stages = [
    { id: 'skills', title: 'Technical skills', groups: skillGroups.slice(0, 4) },
    { id: 'tools', title: 'Tools & methods', groups: skillGroups.slice(4) },
  ];

  return stages.map(({ id, title, groups }) => (
    <JourneyStop key={id} id={id} chapter="skills" label={title} scene="software-lab">
      <div className="trail-panel">
        <p className="folio-eyebrow">Toolkit</p>
        <h2 id={id + '-title'}>{title}</h2>
        <dl className="skills-grid trail-skills">
          {groups.map(({ title, skills }) => (
            <div key={title}><dt>{title}</dt><dd>{skills.join(', ')}</dd></div>
          ))}
        </dl>
      </div>
    </JourneyStop>
  ));
}

export function Research() {
  return (
    <>
      <JourneyStop id="research" chapter="research" label="Research" scene="research-observatory">
        <div className="trail-panel">
          <p className="folio-eyebrow">Software supply chain · Manuscript</p>
          <h2 id="research-title">Research</h2>
          <h3 className="trail-paper-title">{research.title}</h3>
          <p className="research-byline">{research.authors}</p>
          <p className="trail-summary">{research.description}</p>
          <div className="folio-actions">
            <a className="folio-button" href="#research-results">View the results <ArrowUpRight size={16} aria-hidden="true" /></a>
            <a className="folio-text-link" href={research.repo}>Earlier implementation on GitHub <ArrowUpRight size={16} aria-hidden="true" /></a>
          </div>
        </div>
      </JourneyStop>
      <JourneyStop id="research-results" chapter="research" label="Research results" scene="research-observatory">
        <div className="trail-panel trail-panel-wide">
          <p className="folio-eyebrow">Package risk study</p>
          <h2 id="research-results-title">Research results</h2>
          <div className="research-evidence">
            <h3>Evaluation <span>ROC-AUC · 0–1</span></h3>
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
              <div><p>{research.method}</p><h3>Limitations</h3><p>{research.limitations}</p></div>
              <ResearchDiagram />
            </div>
          </details>
        </div>
      </JourneyStop>
    </>
  );
}

export function Recognition() {
  return (
    <>
      <JourneyStop id="credentials" chapter="credentials" label="Credentials" scene="campus-at-dawn">
        <div className="trail-panel trail-panel-wide">
          <h2 id="credentials-title">Credentials</h2>
          <CredentialGallery />
        </div>
      </JourneyStop>
      <JourneyStop id="achievements" chapter="credentials" label="Achievements" scene="campus-at-dawn">
        <div className="trail-panel trail-panel-wide">
          <h2 id="achievements-title">Achievements &amp; leadership</h2>
          <div className="recognition-grid">
            <div><h3>Achievements</h3><ul>{awards.map(item => <li key={item}>{item}</li>)}</ul></div>
            <div><h3>Campus leadership</h3><p>{experience[2].description}</p></div>
          </div>
          <p className="folio-training"><strong>Additional training</strong> {additionalTraining.map(course => course.title + ', ' + course.provider + ' (' + course.year + ')').join(' · ')}</p>
        </div>
      </JourneyStop>
    </>
  );
}

export function Contact() {
  return (
    <JourneyStop id="contact" chapter="contact" label="Contact" scene="karur-rooftops">
      <div className="trail-panel trail-contact">
        <p className="folio-eyebrow">Karur, Tamil Nadu</p>
        <h2 id="contact-title">Get in touch</h2>
        <a className="footer-email" href={'mailto:' + email}>{email} <ArrowUpRight size={21} aria-hidden="true" /></a>
        <p className="trail-summary">{profile.availability}</p>
        <div className="folio-actions">
          <a className="folio-text-link" href={github}><Github size={16} aria-hidden="true" /> GitHub</a>
          <a className="folio-text-link" href={linkedin}><Linkedin size={16} aria-hidden="true" /> LinkedIn</a>
          <a className="folio-text-link" href="/resume.pdf" download><Download size={16} aria-hidden="true" /> Résumé</a>
        </div>
      </div>
    </JourneyStop>
  );
}
