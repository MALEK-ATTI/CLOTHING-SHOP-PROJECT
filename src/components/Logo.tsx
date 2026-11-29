import { motion } from 'framer-motion';

const LETTERS = ['V', 'O', 'I', 'D'];

type Props = {
  className?: string;
  size?: string;
};

export default function Logo({ className = '', size = 'text-2xl' }: Props) {
  return (
    <span className={`inline-flex select-none items-baseline font-display tracking-widest ${size} ${className}`}>
      {LETTERS.map((letter, i) => (
        <motion.span
          key={i}
          className="inline-block"
          animate={{
            x: [0, 0, 0, -3, 2, 0, 0],
            opacity: [1, 1, 1, 0.55, 1, 1, 1],
          }}
          transition={{
            duration: 4.5,
            repeat: Infinity,
            delay: i * 0.12,
            times: [0, 0.7, 0.72, 0.76, 0.8, 0.84, 1],
            ease: 'linear',
          }}
        >
          <motion.span
            className="inline-block"
            animate={{ y: [0, -3, 0] }}
            transition={{ duration: 2.6, repeat: Infinity, delay: i * 0.18, ease: 'easeInOut' }}
          >
            {letter}
          </motion.span>
        </motion.span>
      ))}
    </span>
  );
}
