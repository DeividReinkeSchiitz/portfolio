import { getTechnologyTagStyle } from "@/app/technology-colors";

const STACK_ROWS = [
  [
    { name: "TypeScript", icon: "typescript" },
    { name: "C", icon: "c" },
    { name: "React Native", icon: "react" },
    { name: "Expo", icon: "expo" },
    { name: "React", icon: "react" },
  ],
  [
    { name: "Node.js", icon: "nodedotjs" },
    { name: "NestJS", icon: "nestjs" },
    { name: "PostgreSQL", icon: "postgresql" },
    { name: "MongoDB", icon: "mongodb" },
    { name: "AWS", icon: "amazonaws" },
  ],
] as const;

const PrimaryStack = ({ label }: { label: string }) => (
  <section aria-label={label} className="space-y-2">
    {STACK_ROWS.map((row) => (
      <ul key={row[0].name} role="list" className="flex flex-wrap justify-center gap-2">
        {row.map(({ name, icon }) => (
          <li
            key={name}
            className="technology-tag inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2 py-1 text-xs font-medium leading-5 sm:px-3 sm:text-sm"
            style={getTechnologyTagStyle(name)}
          >
            <svg aria-hidden="true" className="technology-tag-icon size-3 shrink-0 fill-current sm:size-3.5">
              <use href={`/stack-icons.svg#${icon}`} />
            </svg>
            {name}
          </li>
        ))}
      </ul>
    ))}
  </section>
);

export default PrimaryStack;
