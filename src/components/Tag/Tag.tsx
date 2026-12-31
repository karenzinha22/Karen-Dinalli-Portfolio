import type { ReactNode } from 'react';
import closeIcon from './icons/close.svg';
import plusIcon from './icons/plus.svg';
import tagIcon from './icons/tag.svg';
import './Tag.css';

export type TagVariant = 'discipline' | 'status' | 'basic' | 'colorful';
export type TagStatus =
  | 'draft'
  | 'in-progress'
  | 'in-review'
  | 'published'
  | 'archived';
export type TagColor =
  | 'red'
  | 'orange'
  | 'gold'
  | 'lime'
  | 'green'
  | 'cyan'
  | 'blue'
  | 'indigo'
  | 'purple'
  | 'magenta';

type TagProps = {
  variant?: TagVariant;
  label?: string;
  color?: TagColor;
  status?: TagStatus;
  icon?: ReactNode;
  showIcon?: boolean;
  iconOnly?: boolean;
  bordered?: boolean;
  removable?: boolean;
  add?: boolean;
  onRemove?: () => void;
  onAdd?: () => void;
  className?: string;
  'aria-label'?: string;
};

const STATUS_LABELS: Record<TagStatus, string> = {
  draft: 'DRAFT',
  'in-progress': 'IN PROGRESS',
  'in-review': 'IN REVIEW',
  published: 'PUBLISHED',
  archived: 'ARCHIVED',
};

function TagIcon({ src, size }: { src: string; size: number }) {
  return (
    <img
      className="tag__icon"
      src={src}
      alt=""
      width={size}
      height={size}
      aria-hidden="true"
    />
  );
}

export function Tag({
  variant = 'basic',
  label,
  color = 'blue',
  status = 'draft',
  icon,
  showIcon = false,
  iconOnly = false,
  bordered = true,
  removable = false,
  add = false,
  onRemove,
  onAdd,
  className,
  'aria-label': ariaLabel,
}: TagProps) {
  const resolvedLabel =
    label ?? (variant === 'status' ? STATUS_LABELS[status] : undefined);
  const isInteractive = Boolean((removable && onRemove) || (add && onAdd));
  const classes = [
    'tag',
    `tag--${variant}`,
    variant === 'status' ? `tag--status-${status}` : null,
    variant === 'colorful' ? `tag--color-${color}` : null,
    variant === 'colorful' && !bordered ? 'tag--borderless' : null,
    iconOnly ? 'tag--icon-only' : null,
    removable ? 'tag--removable' : null,
    add ? 'tag--add' : null,
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const defaultColorIcon = showIcon || iconOnly ? (
    <TagIcon src={tagIcon} size={16} />
  ) : null;

  const content = (
    <>
      {variant === 'status' ? (
        <span className="tag__dot" aria-hidden="true" />
      ) : null}
      {add ? <TagIcon src={plusIcon} size={12} /> : null}
      {!add && (icon ?? defaultColorIcon)}
      {!iconOnly && resolvedLabel ? (
        <span className="tag__label">{resolvedLabel}</span>
      ) : null}
      {removable ? <TagIcon src={closeIcon} size={12} /> : null}
    </>
  );

  if (isInteractive) {
    return (
      <button
        type="button"
        className={classes}
        onClick={add ? onAdd : onRemove}
        aria-label={
          ariaLabel ??
          (add
            ? resolvedLabel ?? 'Add new'
            : `Remove ${resolvedLabel ?? 'tag'}`)
        }
      >
        {content}
      </button>
    );
  }

  return (
    <span
      className={classes}
      aria-label={iconOnly ? ariaLabel ?? resolvedLabel : ariaLabel}
    >
      {content}
    </span>
  );
}
