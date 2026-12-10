import { Link } from 'react-router-dom';

interface BreadcrumbItem {
  title: string;
  link?: string;
}

export default function ToolBreadcrumb({ items }: { items: BreadcrumbItem[] }) {
  return (
    <nav className="oa-crumbs" aria-label="Breadcrumb">
      {items.map((item, index) =>
        index === items.length - 1 || !item.link
          ? <span key={index} aria-current={index === items.length - 1 ? 'page' : undefined}>{item.title}</span>
          : <Link key={index} to={item.link}>{item.title}</Link>
      )}
    </nav>
  );
}
