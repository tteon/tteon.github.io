import { getCollection, type CollectionKey } from 'astro:content';

export function getPublishedCollection<C extends CollectionKey>(collection: C) {
  return getCollection(collection, ({ data }) => !data.draft);
}
