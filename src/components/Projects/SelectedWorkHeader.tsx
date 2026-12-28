import { Divider } from './Divider';
import './Projects.css';

type SelectedWorkHeaderProps = {
  headingId?: string;
  label?: string;
  mobileLabel?: string;
};

export function SelectedWorkHeader({
  headingId = 'selected-work-heading',
  label = 'SELECTED WORK',
  mobileLabel,
}: SelectedWorkHeaderProps) {
  return (
    <header className="projects-section__header">
      <h2 id={headingId} className="projects-section__label">
        {mobileLabel ? (
          <>
            <span className="projects-section__label-default">{label}</span>
            <span className="projects-section__label-mobile">{mobileLabel}</span>
          </>
        ) : (
          label
        )}
      </h2>
      <Divider className="projects-section__header-divider" />
    </header>
  );
}
