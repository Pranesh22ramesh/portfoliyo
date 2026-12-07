import { ArrowUpRight, Database, FileBadge, FileText, Fingerprint, ListVideo, PackageCheck, Server, Store, UsersRound, Video } from 'lucide-react';
import { projects } from '@/lib/portfolio';
import { caseStudies } from '@/lib/project-case-studies';

const workflows = [
  {
    id: 'Certificate_Generator',
    description: 'How an internship record becomes a verifiable certificate.',
    icons: [UsersRound, Server, Database, FileBadge],
    notes: ['Track the intern and the certificate status.', 'Handle issuance and verification requests.', 'Keep the certificate tied to its source record.', 'Export the PDF and notify the recipient.'],
  },
  {
    id: 'forensiq',
    description: 'How the hackathon prototype takes video evidence from intake to reporting.',
    icons: [Video, Fingerprint, ListVideo, FileText],
    notes: ['Ingest DVR and NVR evidence.', 'Record file hashes and extract metadata.', 'Compare events across camera timelines.', 'Export the findings as a PDF or DOCX.'],
  },
  {
    id: 'Bouquit-shop-Website',
    description: 'How the storefront connects browsing and checkout to order tracking.',
    icons: [Store, Server, Database, PackageCheck],
    notes: ['Browse flowers and build a cart.', 'Handle catalog and order requests.', 'Store products and orders in PostgreSQL.', 'Surface order status in the storefront.'],
  },
].map(workflow => ({
  ...workflow,
  title: projects.find(project => project.id === workflow.id)!.title,
  flow: caseStudies[workflow.id].flow,
}));

export function WorkflowExplorer() {
  return (
    <section id="workflows" className="workflow-explorer" aria-labelledby="workflow-heading">
      <div className="workflow-intro" data-folio-reveal>
        <h3 id="workflow-heading">Follow the workflow</h3>
        <p>Choose a project to see what happens between the first input and the result.</p>
      </div>

      <fieldset className="workflow-board" data-folio-reveal="workflow">
        <legend className="sr-only">Choose a project workflow</legend>
        {workflows.map((workflow, index) => {
          const inputId = 'workflow-choice-' + index;
          const panelId = 'workflow-panel-' + index;
          return (
            <div className="workflow-item" key={workflow.id}>
              <input className="workflow-choice sr-only" id={inputId} type="radio" name="workflow-project" defaultChecked={index === 0} aria-controls={panelId} />
              <label className="workflow-tab" htmlFor={inputId}>
                <span aria-hidden="true" />{workflow.title}
              </label>
              <div className="workflow-panel" id={panelId}>
                <p className="workflow-description">{workflow.description}</p>
                <ol className="workflow-steps" role="list" aria-label={workflow.title + ' workflow'}>
                  {workflow.flow.map((stage, step) => {
                    const Icon = workflow.icons[step];
                    return (
                      <li key={stage}>
                        <span className="workflow-node" aria-hidden="true"><Icon size={20} /></span>
                        <div>
                          <strong>{stage}</strong>
                          <p>{workflow.notes[step]}</p>
                        </div>
                      </li>
                    );
                  })}
                </ol>
                <a className="workflow-link" href={'/projects/' + workflow.id} aria-label={'Read the full case study for ' + workflow.title}>
                  Read the full case study <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              </div>
            </div>
          );
        })}
      </fieldset>
    </section>
  );
}
