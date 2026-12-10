import { Link } from 'react-router-dom';
import { Icon } from '@iconify/react';
import type { IconifyIcon } from '@iconify/react';

export interface ToolCardProps {
  title: string;
  description: string;
  link: string;
  icon: IconifyIcon | string;
}

export default function ToolCard({ title, description, link, icon }: ToolCardProps) {
  return (
    <Link className="oa-card oa-box-tool-card" to={link}>
      <Icon icon={icon} fontSize={40} color="var(--oa-brand)" aria-hidden="true" />
      <div>
        <span className="oa-card-title">{title}</span>
        <p className="oa-card-desc">{description}</p>
      </div>
    </Link>
  );
}
