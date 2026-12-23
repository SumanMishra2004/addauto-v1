const pillars = [
  "Student Mentorship",
  "Research Guidance",
  "Project Development",
  "Industry Linkage",
  "Hardware Solutions",
  "Innovation Support",
];

export function TrustSection() {
  return (
    <div className="border-t border-line bg-paper px-gutter pt-3 pb-5 sm:pt-4 sm:pb-7">
      <p className="grid grid-cols-[1fr_auto_1fr] items-center gap-3 text-center font-mono text-[0.58rem] font-medium tracking-[0.09em] text-copy before:h-px before:bg-edge/50 before:content-[''] after:h-px after:bg-edge/50 after:content-[''] sm:gap-5 sm:text-xs sm:tracking-[0.18em]">
        BRIDGING STUDENT INNOVATION, RESEARCH & INDUSTRY
      </p>
      <ul className="mt-3 grid grid-cols-2 gap-y-1 text-center text-xs font-semibold text-copy sm:mt-4 sm:grid-cols-3 sm:gap-y-2 sm:text-sm lg:grid-cols-6">
        {pillars.map((name) => (
          <li key={name} className="grid min-h-9 place-items-center border-l border-line px-2 last:border-r sm:min-h-10">
            {name}
          </li>
        ))}
      </ul>
    </div>
  );
}
