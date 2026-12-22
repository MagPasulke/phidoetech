import { useEffect, useRef, useState } from 'react';
import './Reveal.css';

const CAN_OBSERVE = 'IntersectionObserver' in window;

// Blendet Inhalte beim Hereinscrollen einmalig ein. `index` staffelt Geschwister,
// `instant` zeigt den Inhalt sofort und ohne Bewegung.
export default function Reveal({
    as: Tag = 'div',
    index = 0,
    instant = false,
    className = '',
    children,
    ...rest
}) {
    const ref = useRef(null);
    const [entered, setEntered] = useState(false);

    useEffect(() => {
        if (!CAN_OBSERVE) return undefined;
        const observer = new IntersectionObserver(([entry]) => {
            if (!entry.isIntersecting) return;
            setEntered(true);
            observer.disconnect();
        });
        observer.observe(ref.current);
        return () => observer.disconnect();
    }, []);

    const state = entered ? 'reveal--in' : 'reveal--waiting';

    return (
        <Tag
            ref={ref}
            className={`${className} ${CAN_OBSERVE && !instant ? state : ''}`.trim()}
            style={{ '--index': index }}
            {...rest}
        >
            {children}
        </Tag>
    );
}
