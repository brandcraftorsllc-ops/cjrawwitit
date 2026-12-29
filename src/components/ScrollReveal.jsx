import { useEffect, useRef, useState } from 'react';

/** Adds `is-visible` once, when `amount` of the element has entered the viewport. */
export default function ScrollReveal({ as: Tag = 'span', amount = 0.5, className = '', children, ...rest }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setVisible(true);
        observer.disconnect();
      },
      { threshold: amount },
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [amount]);

  return (
    <Tag ref={ref} className={`${className}${visible ? ' is-visible' : ''}`} {...rest}>
      {children}
    </Tag>
  );
}
