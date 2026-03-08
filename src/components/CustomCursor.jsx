import React, { useEffect, useState } from 'react';
import { motion, useSpring } from 'framer-motion';

export default function CustomCursor() {
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
    const [isHovering, setIsHovering] = useState(false);

    // Spring physics for smooth cursor follow
    const springConfig = { damping: 25, stiffness: 200, mass: 0.5 };
    const cursorX = useSpring(0, springConfig);
    const cursorY = useSpring(0, springConfig);

    useEffect(() => {
        const handleMouseMove = (e) => {
            setMousePosition({ x: e.clientX, y: e.clientY });
            cursorX.set(e.clientX);
            cursorY.set(e.clientY);
        };

        const handleMouseOver = (e) => {
            const isClickable = ['A', 'BUTTON'].includes(e.target.tagName) ||
                e.target.closest('a') ||
                e.target.closest('button');
            setIsHovering(!!isClickable);
        };

        window.addEventListener('mousemove', handleMouseMove);
        window.addEventListener('mouseover', handleMouseOver);

        return () => {
            window.removeEventListener('mousemove', handleMouseMove);
            window.removeEventListener('mouseover', handleMouseOver);
        };
    }, [cursorX, cursorY]);

    return (
        <div className="hidden md:block pointer-events-none fixed top-0 left-0 w-full h-full z-[100] mix-blend-difference">
            <motion.div
                className="absolute w-4 h-4 bg-white rounded-full -translate-x-1/2 -translate-y-1/2"
                style={{
                    x: cursorX,
                    y: cursorY,
                }}
                animate={{
                    scale: isHovering ? 3 : 1,
                    opacity: isHovering ? 0 : 1
                }}
                transition={{ duration: 0.3, ease: "easeOut" }}
            />
            <motion.div
                className="absolute w-12 h-12 border border-white rounded-full -translate-x-1/2 -translate-y-1/2 flex items-center justify-center text-[8px] font-bold uppercase tracking-widest text-white"
                style={{
                    x: cursorX,
                    y: cursorY,
                }}
                animate={{
                    scale: isHovering ? 1.5 : 1,
                }}
                transition={{ duration: 0.3, ease: "easeOut" }}
            >
                {isHovering ? 'View' : ''}
            </motion.div>
        </div>
    );
}
