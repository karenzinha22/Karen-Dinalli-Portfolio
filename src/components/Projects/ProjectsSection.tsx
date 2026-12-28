import { Button } from '../Button/Button';
import { ProjectCard } from './ProjectCard';
import { ProjectIntro } from './ProjectIntro';
import { SelectedWorkHeader } from './SelectedWorkHeader';
import { homeProjects } from './projectsData';
import './Projects.css';

export function ProjectsSection() {
  return (
    <>
      <ProjectIntro />

      <section
        id="projects"
        className="projects-section"
        aria-labelledby="selected-work-heading"
      >
        <div className="page-container projects-section__inner">
          <SelectedWorkHeader />

          <div className="projects-section__list">
            {homeProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}

            <div className="projects-section__footer">
              <Button variant="primary" href="/projects" icon={false}>
                VIEW ALL PROJECTS
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
