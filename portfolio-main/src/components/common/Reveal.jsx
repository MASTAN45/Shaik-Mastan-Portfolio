import { useInView } from '../../hooks';

/** Fades/slides children in when scrolled into view. */
export default function Reveal({ as: Tag = 'div', delay = 0, variant = '', className = '', style, children, ...rest }) {
  const [ref, inView] = useInView();
  return (
    <Tag ref={ref} className={`reveal ${variant} ${inView ? 'in' : ''} ${className}`}
      style={{ '--d': `${delay}s`, ...style }} {...rest}>
      {children}
    </Tag>
  );
}
