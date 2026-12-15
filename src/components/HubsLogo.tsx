import React from 'react';
import { motion } from 'motion/react';

interface HubsLogoProps {
  className?: string;
  showWordmark?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

export const HubsLogo: React.FC<HubsLogoProps> = ({
  className = '',
  showWordmark = true,
  size = 'md',
}) => {
  const iconDim = size === 'lg' ? 42 : size === 'sm' ? 28 : 34;

  return (
    <motion.span
      whileHover={{ scale: 1.03 }}
      transition={{ duration: 0.18 }}
      className={`inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 ${className}`}
    >
      <img
        src={`${import.meta.env.BASE_URL}src/assets/images/logo/hubs-logo-icon.png`}
        width={iconDim}
        height={iconDim}
        alt={showWordmark ? '' : 'Logo HUBS'}
        className="shrink-0 rounded-[10px] drop-shadow-sm"
      />
      {showWordmark && (
        <span className="text-lg font-extrabold tracking-tight text-slate-950 dark:text-white">
          HUBS
        </span>
      )}
    </motion.span>
  );
};
