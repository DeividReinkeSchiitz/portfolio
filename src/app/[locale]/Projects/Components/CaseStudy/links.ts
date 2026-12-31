import type { StudyTopic } from "../../studies";

export interface StudyLinks {
  index: string;
  topics: Pick<StudyTopic, "slug" | "anchors">[];
}

export function getLegacyDestination({ index, topics }: StudyLinks, { hash, search }: Pick<Location, "hash" | "search">) {
  const id = hash.slice(1);
  const topic = topics.find(({ slug, anchors }) => slug === id || anchors.includes(id));
  if (!topic) return;
  return `${index}/${topic.slug}${search}${id === topic.slug ? "" : hash}`;
}
