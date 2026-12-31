declare module "virtual:library-index" {
  const index: import("./types").LibraryIndex;
  export default index;
}

declare module "virtual:library-items" {
  const items: Record<string, () => Promise<{ default: import("./types").ResourceDetail }>>;
  export default items;
}
