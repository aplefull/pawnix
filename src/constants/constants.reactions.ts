const loadUrls = (modules: Record<string, string>) => Object.values(modules);

export const REACTIONS = {
  win: loadUrls(
    import.meta.glob<string>('/src/assets/images/reactions/win/*.avif', { eager: true, import: 'default' })
  ),
  lose: loadUrls(
    import.meta.glob<string>('/src/assets/images/reactions/lose/*.avif', { eager: true, import: 'default' })
  ),
};
