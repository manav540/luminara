import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring, useMotionValue, useMotionTemplate } from 'framer-motion';

interface ParallaxSectionProps {
    children: React.ReactNode;
    offset?: number;
    className?: string;
    horizontal?: boolean;
}

const ParallaxSection: React.FC<ParallaxSectionProps> = ({
    children,
    offset = 50,
    className = "",
    horizontal = false
}) => {
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start end", "end start"]
    });

    const springConfig = { stiffness: 100, damping: 30, restDelta: 0.001 };
    const y = useSpring(
        useTransform(scrollYProgress, [0, 1], [horizontal ? 0 : -offset, horizontal ? 0 : offset]),
        springConfig
    );

    const x = useSpring(
        useTransform(scrollYProgress, [0, 1], [horizontal ? -offset : 0, horizontal ? offset : 0]),
        springConfig
    );

    return (
        <motion.div
            ref={ref}
            style={{ y, x }}
            className={className}
        >
            {children}
        </motion.div>
    );
};

export default ParallaxSection;
