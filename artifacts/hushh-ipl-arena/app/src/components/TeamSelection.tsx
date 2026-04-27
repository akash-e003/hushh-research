import { motion } from 'motion/react';
import { Team } from '../types';
import { cn } from '../lib/utils';
import { useState } from 'react';
import { Building2, Palmtree, Landmark, Train, Waves, Castle } from 'lucide-react';
import { audio } from '../lib/audioManager';

const TEAMS: { name: Team; color: string; icon: any }[] = [
  { name: 'Bengaluru', color: 'bg-[#FF453A]', icon: Building2 },
  { name: 'Chennai', color: 'bg-[#FFD60A]', icon: Palmtree },
  { name: 'Delhi', color: 'bg-[#0A84FF]', icon: Landmark },
  { name: 'Kolkata', color: 'bg-[#BF5AF2]', icon: Train },
  { name: 'Mumbai', color: 'bg-[#30D158]', icon: Waves },
  { name: 'Hyderabad', color: 'bg-[#FF9F0A]', icon: Castle },
];

interface TeamSelectionProps {
  onSelect: (team: Team) => void;
}

export default function TeamSelection({ onSelect }: TeamSelectionProps) {
  const [selected, setSelected] = useState<Team | null>(null);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="w-full flex-1 flex flex-col p-6"
      style={{ backgroundColor: 'var(--color-bg-screen)' }}
    >
      <div className="text-center mb-8 pt-12">
        <h2 className="cred-heading-page mb-2">Choose your team</h2>
        <p className="cred-subheading">Your team color personalizes the match cards.</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-6 flex-1 overflow-y-auto scrollbar-none px-2 pb-8">
        {TEAMS.map((team) => (
          <motion.div
            key={team.name}
            animate={
              selected === team.name
                ? { scale: 1.05, boxShadow: "0 0 24px rgba(20, 184, 166, 0.4)", y: -8 }
                : { scale: 1, boxShadow: "0 1px 2px 0 rgba(0, 0, 0, 0.05)", y: 0 }
            }
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            whileHover={selected === team.name ? {} : { scale: 1.02, y: -4, boxShadow: "0 10px 20px rgba(0,0,0,0.08)" }}
            whileTap={{ scale: 0.95 }}
            onClick={() => {
              audio.playTap();
              setSelected(team.name);
            }}
            className={cn(
              "relative aspect-square rounded-[32px] p-4 flex flex-col items-center justify-center cursor-pointer border",
              selected === team.name
                ? "border-[#0A84FF] apple-glass shadow-[0_0_0_2px_#0A84FF]"
                : "apple-glass hover:bg-white/10"
            )}
          >
            <div className={cn(
              "w-16 h-16 rounded-2xl flex items-center justify-center mb-4 shadow-sm",
              selected === team.name ? "text-white" + " " + team.color : "bg-white/8 text-[var(--color-text-secondary)]"
            )}>
              <team.icon size={32} strokeWidth={2.5} />
            </div>
            <span className={cn(
              "font-semibold text-base tracking-[-0.01em]",
              selected === team.name ? "text-[var(--color-text-primary)]" : "text-[var(--color-text-secondary)]"
            )}>{team.name}</span>
            <div className={cn("absolute bottom-4 h-1.5 w-8 rounded-full", team.color)} />
          </motion.div>
        ))}
      </div>

      <motion.button
        disabled={!selected}
        whileHover={selected ? { scale: 1.02 } : {}}
        whileTap={selected ? { scale: 0.98 } : {}}
        onClick={() => {
          if (selected) {
            audio.playTap();
            onSelect(selected);
          }
        }}
        className={cn(
          "max-w-md mx-auto mt-auto",
          selected
            ? "cred-cta-primary"
            : "cred-cta-secondary !text-[var(--color-text-disabled)] cursor-not-allowed"
        )}
      >
        Confirm team
      </motion.button>

      <p className="text-center cred-label mt-4">
        Team selection is permanent
      </p>
    </motion.div>
  );
}
