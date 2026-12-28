import React from 'react';
import type { Language } from '../contexts/UserContext';
import { levelFor, xpForLevel } from '../utils/rivals';
import { translations } from '../utils/translations';

const LevelBar: React.FC<{ xp: number; language: Language }> = ({ xp, language }) => {
  const t = translations[language];
  const level = levelFor(xp);
  const start = xpForLevel(level);
  const end = xpForLevel(level + 1);

  return (
    <div className="font-semibold">
      <p className="flex justify-between">
        <span>
          {t.level} {level}
        </span>
        <span>
          {end - xp} {t.toNextLevel}
        </span>
      </p>
      <div className="h-5 overflow-hidden rounded-lg border-[3px] border-ink bg-white" aria-hidden="true">
        <div className="h-full bg-leaf" style={{ width: `${((xp - start) / (end - start)) * 100}%` }} />
      </div>
    </div>
  );
};

export default LevelBar;
