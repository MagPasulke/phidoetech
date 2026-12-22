import { useEffect, useRef, useState } from 'react';
import './Reveal.css';

// Blendet Inhalte beim Hereinscrollen einmalig ein. `index` staffelt Geschwister.
export default function Reveal({ as: Tag = 'div', index = 0, className = '', children, ...rest }) {
    const ref = useRef(null);
    const [entered, setEntered] = useState(false);

    useEffect(() => {
        if (!('IntersectionObserver' in window)) return undefined;
        const observer = new IntersectionObserver(([entry]) => {
            if (!entry.isIntersecting) return;
            setEntered(true);
            observer.disconnect();
        });
        observer.observe(ref.current);
        return () => observer.disconnect();
    }, []);

    return (
        <Tag
            ref={ref}
            className={`${className}${entered ? ' reveal--in' : ''}`.trim()}
            style={{ '--index': index }}
            {...rest}
        >
            {children}
        </Tag>
    );
}
