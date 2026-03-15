
import React from 'react';
import { getIngredientMetadata } from '../constants';

interface Props {
  name: string;
  className?: string;
}

const SmartIngredientIcon: React.FC<Props> = ({ name, className = "w-10 h-10" }) => {
  const { emoji } = getIngredientMetadata(name);

  // Helper to adjust font size based on container size roughly
  const isLarge = className.includes('w-16') || className.includes('w-full');
  const fontSize = isLarge ? 'text-3xl' : 'text-xl';

  return (
    <div className={`${className} bg-white dark:bg-slate-700 border border-gray-100 dark:border-slate-600 flex items-center justify-center rounded-full shrink-0 select-none shadow-sm transition-colors duration-300`}>
      <span className={`${fontSize} leading-none transform hover:scale-110 transition-transform duration-200 cursor-default select-none filter drop-shadow-sm`}>
        {emoji}
      </span>
    </div>
  );
};

export default SmartIngredientIcon;
