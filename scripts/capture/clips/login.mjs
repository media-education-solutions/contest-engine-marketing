// Clip 8: a student types their participant code and lands in the contest.
//
// Logged out (fresh context). Types a made-up code that `npm run demo:seed` creates for the
// fictional Harbor City contest. Danny approved typing demo codes here (MED-47); real codes
// and passwords are still never scripted. View-only, but Harbor City closes 30 days after
// each seed, so reseed first.

import { APP_URL, VIEWPORTS } from "../lib/config.mjs";

const CONTEST = "Harbor City Student Showcase";
// The first code with no entry yet (the first three High School codes have submitted). It is
// already assigned to a division, so it opens on the categories, not the division picker.
const CODE = "73000004";

export const clip = {
  id: 8,
  name: "participant_login",
  role: null,
  ...VIEWPORTS["4/3"],
  output: "public/assets/video/participant/participant_login.mp4",
  poster: "public/assets/video/participant/participant_login_poster.jpg",

  /** The contest's own login link, with the contest already chosen (not recorded). */
  async setup(page) {
    await page.goto(`${APP_URL}/contest/HCSS27`);
    await page.getByText(CONTEST).first().waitFor();
    await page.getByLabel("Participant Code").waitFor();
    await page.waitForTimeout(4000); // Turnstile token
  },

  async run(page, h) {
    await h.park(760, 640);
    await h.pause(1200);
    await h.click(page.getByLabel("Participant Code"), { settle: 300 });
    await h.typeSlow(CODE, { delay: 110 });
    await h.pause(600);
    await h.click(page.getByRole("button", { name: "Enter Contest" }), { settle: 200 });
    await page.waitForURL(/\/participant/);
    await h.skipWhile(() => page.getByRole("heading", { name: "Categories" }).waitFor());
    await h.pause(1200);
    await h.scrollTo(page.getByRole("heading", { name: "Categories" }), { align: 0.45, ms: 1000 });
    await h.pause(2600); // payoff: in the contest, categories ready to enter
  },
};
