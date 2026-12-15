/** Opens a file or page in this tab. A function of its own so tests can replace it. */
export const goTo = (url: string) => window.location.assign(url);
