// Extra pages for other groups ("cohorts"). Each one serves the same page as /,
// but keeps its own draw (organizer links are stored separately in the browser)
// and starts with its names filled in. The original page at / is unchanged.
export const COHORT_PAGES = ['/cohort-2'];

export const isCohortPage = (pathname) => COHORT_PAGES.includes(pathname.replace(/\/+$/, ''));
