import { getTechnologyTagStyle } from "@/app/technology-colors";

const CORE_STACK = [
  { name: "TypeScript", icon: "typescript" },
  { name: "Node.js", icon: "nodedotjs" },
  { name: "NestJS", icon: "nestjs" },
  { name: "AWS", icon: "amazonaws" },
  { name: "React Native", icon: "react" },
] as const;

const ADDITIONAL_STACK = [
  ["C", "React", "Expo", "PostgreSQL", "MongoDB"],
  ["Git", "Docker", "CI/CD"],
] as const;

interface PrimaryStackProps {
  label: string;
}

const PrimaryStack = ({ label }: PrimaryStackProps) => (
  <section aria-label={label} className="space-y-3 sm:space-y-4">
    <ul role="list" className="mx-auto flex max-w-xs flex-wrap justify-center gap-2 sm:max-w-none">
      {CORE_STACK.map(({ name, icon }) => (
        <li
          key={name}
          className="technology-tag inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-3 py-1 text-sm font-medium leading-5"
          style={getTechnologyTagStyle(name)}
        >
          <svg aria-hidden="true" className="technology-tag-icon size-3.5 shrink-0 fill-current">
            <use href={`/stack-icons.svg#${icon}`} />
          </svg>
          {name}
        </li>
      ))}
    </ul>
    <div className="flex flex-col items-center justify-center gap-1.5 text-sm font-medium text-[var(--theme-muted)] sm:flex-row sm:gap-4">
      {ADDITIONAL_STACK.map((group) => (
        <ul
          key={group[0]}
          role="list"
          className="flex flex-wrap justify-center gap-x-1.5 sm:gap-x-3 sm:last:border-l sm:last:border-current sm:last:pl-4"
        >
          {group.map((name) => (
            <li
              key={name}
              className="flex items-center gap-1.5 before:size-1 before:rounded-full before:bg-current before:opacity-50 first:before:hidden sm:gap-3"
            >
              {name}
            </li>
          ))}
        </ul>
      ))}
    </div>
  </section>
);

export default PrimaryStack;
