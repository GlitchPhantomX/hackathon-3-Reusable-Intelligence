'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const stats = [
  { end: 10000, suffix: '+', label: 'Students Learning' },
  { end: 95, suffix: '%', label: 'Success Rate' },
  { end: 24, label: 'AI Tutoring', suffix: '/7' },
  { end: 50, suffix: '+', label: 'Python Topics' }
];

export function Stats() {
  return (
    <section className="py-20 bg-primary-gradient text-primary-foreground">
      <div className="container px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <StatCounter end={stat.end} suffix={stat.suffix} />
              <p className="mt-2 text-sm md:text-base">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function StatCounter({ end, suffix }: { end: number; suffix: string }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCount(prev => {
        if (prev >= end) {
          clearInterval(timer);
          return end;
        }
        return prev + Math.ceil(end / 100);
      });
    }, 20);

    return () => clearInterval(timer);
  }, [end]);

  return (
    <motion.div
      initial={{ scale: 0.5, opacity: 0 }}
      whileInView={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true }}
      className="text-4xl md:text-5xl font-bold"
    >
      {count.toLocaleString()}
      {suffix}
    </motion.div>
  );
}