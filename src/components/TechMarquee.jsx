import { useSelector } from 'react-redux';
import { TECH_GROUPS } from '../data/projects';

const PILL_STYLES = {
  cyan: 'border-[#CA6180]/30 bg-[#F7FFE0] text-[#3B1826] hover:bg-[#CA6180] hover:text-[#F7FFE0]',
  pink: 'border-[#3B1826]/15 bg-[#FCB7C7] text-[#3B1826] hover:bg-[#CA6180] hover:text-[#F7FFE0]',
  light: 'border-[#F7FFE0]/60 bg-[#CA6180] text-[#F7FFE0] hover:bg-[#F7FFE0] hover:text-[#3B1826]',
};

const DOT_STYLES = {
  cyan: 'bg-[#CA6180]',
  pink: 'bg-[#3B1826]',
  light: 'bg-[#FCB7C7]',
};

function MarqueeRow({ groups, direction = 'left', isMotionOn }) {
  const tokens = groups.flatMap((group) => [
    { type: 'category', label: group.category, accent: group.accent },
    ...group.items.map((item) => ({
      type: 'item',
      label: item,
      accent: group.accent,
    })),
  ]);

  const animationClass = direction === 'left' ? 'marquee-left' : 'marquee-right';

  return (
    <div className="marquee-container relative w-full overflow-hidden py-2">
      <div
        className={`marquee-track gap-3 ${animationClass} ${isMotionOn ? '' : 'marquee-paused'
          }`}
      >
        {[0, 1].map((dupIdx) => (
          <div
            key={dupIdx}
            aria-hidden={dupIdx === 1}
            className="flex shrink-0 items-center gap-3 pr-3"
          >
            {tokens.map((token, idx) =>
              token.type === 'category' ? (
                <span
                  key={`${dupIdx}-cat-${idx}`}
                  className="font-ciclo inline-flex shrink-0 items-center gap-2 rounded-full border-2 border-[#3B1826]/15 bg-[#CA6180] px-3.5 py-2 text-[10px] font-black tracking-[0.12em] text-[#F7FFE0] uppercase shadow-[0_8px_20px_rgba(59,24,38,0.14)] sm:px-5 sm:py-2.5 sm:text-xs"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[#F7FFE0] sm:h-2 sm:w-2" />
                  {token.label}
                </span>
              ) : (
                <span
                  key={`${dupIdx}-item-${idx}`}
                  className={`font-mono-tech inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-1.5 text-[11px] font-semibold tracking-wide whitespace-nowrap shadow-sm transition-colors duration-200 sm:gap-2 sm:px-4 sm:py-2 sm:text-xs ${PILL_STYLES[token.accent]
                    }`}
                >
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${DOT_STYLES[token.accent]}`}
                  />
                  {token.label}
                </span>
              ),
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function TechMarquee() {
  const isMotionOn = useSelector((state) => state.app.isMotionOn);

  const firstRowGroups = TECH_GROUPS.slice(0, 2);
  const secondRowGroups = TECH_GROUPS.slice(2, 4);

  const CARD_COLORS = [
    { bg: '#F7FFE0', tagBg: '#9ED3DC', text: '#3B1826' },
    { bg: '#FCB7C7', tagBg: '#F7FFE0', text: '#3B1826' },
    { bg: '#CA6180', tagBg: '#FCB7C7', text: '#F7FFE0', dark: true },
    { bg: '#F7FFE0', tagBg: '#FCB7C7', text: '#3B1826' },
  ];

  return (
    <section
      id="stack"
      className="relative w-full overflow-hidden border-t-2 border-[#CA6180]/20 bg-[#9ED3DC] py-14 text-[#3B1826] sm:py-24"
    >
      {/* Ambient edge fade gradients matching #9ED3DC */}
      <div
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-8 bg-linear-to-r from-[#9ED3DC] to-transparent sm:w-28"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-8 bg-linear-to-l from-[#9ED3DC] to-transparent sm:w-28"
        aria-hidden="true"
      />

      <div className="mx-auto mb-8 max-w-340 px-4 sm:mb-10 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <div className="font-mono-tech mb-3 flex items-center gap-3 text-[10px] font-semibold tracking-[0.22em] text-[#CA6180] uppercase sm:text-[11px] sm:tracking-[0.26em]">
              <span className="h-0.5 w-8 bg-[#CA6180] sm:w-10" />
              <span>02 / Tech Stack</span>
            </div>
            <h2 className="font-ciclo text-[clamp(1.7rem,4vw,3.4rem)] leading-[1.02] font-black tracking-tight text-[#3B1826] uppercase">
              Tools I Build{' '}
              <span className="font-normal normal-case text-[#CA6180]">With</span>
            </h2>
          </div>
        </div>
      </div>

      {/* Marquee Rows */}
      <div className="space-y-3">
        <MarqueeRow
          groups={firstRowGroups}
          direction="left"
          isMotionOn={isMotionOn}
        />
        <MarqueeRow
          groups={secondRowGroups}
          direction="right"
          isMotionOn={isMotionOn}
        />
      </div>

      {/* Grouped Scannable Grid Summary */}
      <div className="relative z-20 mx-auto mt-10 grid max-w-340 grid-cols-1 gap-4 px-4 sm:mt-12 min-[520px]:grid-cols-2 sm:px-8 lg:grid-cols-4 lg:px-12">
        {TECH_GROUPS.map((group, idx) => {
          const theme = CARD_COLORS[idx % CARD_COLORS.length];
          return (
            <div
              key={group.category}
              className="rounded-2xl border-2 border-[#3B1826]/12 p-4 shadow-[0_12px_28px_rgba(59,24,38,0.1)] transition-transform duration-300 hover:-translate-y-1 sm:rounded-3xl sm:p-5"
              style={{ backgroundColor: theme.bg, color: theme.text }}
            >
              <h3 className="font-ciclo flex items-center gap-2 text-xs font-black tracking-[0.14em] uppercase">
                <span
                  className="h-2.5 w-2.5 rounded-full"
                  style={{ backgroundColor: theme.dark ? '#9ED3DC' : '#CA6180' }}
                />
                {group.category}
              </h3>
              <div className="mt-3.5 flex flex-wrap gap-1.5">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="font-mono-tech rounded-full px-2.5 py-1 text-[11px] font-medium"
                    style={{
                      backgroundColor: theme.tagBg,
                      color: '#3B1826',
                    }}
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
