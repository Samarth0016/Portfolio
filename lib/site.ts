export const SITE = {
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://samarth-suthar.dev",
  name: "Samarth Suthar",
  description: "I build AI agents and retrieval systems that run in production.",
  email: "sutharsamarth16@gmail.com",
  locale: "en_US",
  /**
   * Path of the résumé PDF under /public, e.g. "/samarth-suthar-resume.pdf".
   * The Contact list shows the "Résumé (PDF)" link only when this is set.
   */
  resumePdf: "https://drive.google.com/drive/folders/1JkSA3oaq9nrDJ-m7aRoPoQml3telsVdS?usp=drive_link" as string | null,
  links: {
    github: "https://github.com/Samarth0016",
    linkedin: "https://www.linkedin.com/in/samarth-suthar/",
    leetcode: "https://leetcode.com/u/samarth_suthar/",
  },
};
