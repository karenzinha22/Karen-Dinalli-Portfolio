import './Projects.css';

type DividerProps = {
  className?: string;
};

export function Divider({ className }: DividerProps) {
  return (
    <div
      className={['projects-divider', className].filter(Boolean).join(' ')}
      aria-hidden="true"
    >
      <img src="/icons/divider-long.svg" alt="" />
    </div>
  );
}
