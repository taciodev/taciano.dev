export const routes = {
  home: "/",
  resume: "/curriculo",
} as const;

/** Link to a section of the home page, e.g. "/#sobre". */
export const homeSection = (id: string) => `${routes.home}#${id}`;
