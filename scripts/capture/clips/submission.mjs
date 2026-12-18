// Clip 7: a student picks a category, titles their entry, uploads it and sees it submitted.
//
// Logged out (fresh context). Data effect: setup registers one participant in Harbor City
// (HCSS27), as clip 3 does. The upload itself is simulated (lib/fake-upload.mjs), so no
// submission is stored. Harbor City closes 30 days after each `npm run demo:seed`.

import { readFileSync } from "node:fs";
import { join } from "node:path";
import { APP_URL, ROOT, VIEWPORTS } from "../lib/config.mjs";
import { fakeVideoUpload, showLocalPreview } from "../lib/fake-upload.mjs";

const ENTRY = { category: "Short Film", title: "The Night Before", mediaId: 9011 };
// The short original: the looped file is over Playwright's 50 MB limit for in-memory uploads.
const FILE = join(ROOT, `scripts/demo/.media/media/${ENTRY.mediaId}-source.mp4`);

export const clip = {
  id: 7,
  name: "participant_submission",
  role: null,
  ...VIEWPORTS["4/3"],
  output: "public/assets/video/participant/participant_submission.mp4",
  poster: "public/assets/video/participant/participant_submission_poster.jpg",

  /** Register, then stop on the High School category list (not recorded). */
  async setup(page) {
    await fakeVideoUpload(page, ENTRY);
    await page.goto(`${APP_URL}/register/HCSS27`);
    await page.getByLabel("Participant Name").fill("Springfield High");
    await page.waitForTimeout(4000); // Turnstile token
    await page.getByRole("button", { name: "Register" }).click();
    await page.getByText("You're registered").waitFor();
    await page.getByRole("button", { name: "Continue" }).click();
    await page.getByText("High School", { exact: true }).click();
    await page.getByText(ENTRY.category, { exact: true }).waitFor();
    await page.waitForTimeout(800);
  },

  async run(page, h) {
    await h.park(512, 640);
    await h.pause(1200);
    await h.click(page.getByText(ENTRY.category, { exact: true }), { settle: 900 });
    await h.click(page.getByRole("button", { name: /^Submit Entry/ }), { settle: 700 });

    await h.click(page.getByLabel(/^Submission Title/), { settle: 200 });
    await h.typeSlow(ENTRY.title);
    await h.pause(400);

    // The upload starts as soon as a file is chosen; there is no submit button.
    const chooser = page.waitForEvent("filechooser");
    await h.click(page.getByText("Drop your video here or click to browse"), { settle: 0 });
    await (await chooser).setFiles({
      name: "the-night-before.mp4",
      mimeType: "video/mp4",
      buffer: readFileSync(FILE),
    });

    await page.getByText("Upload complete!").waitFor();
    await h.pause(900);

    // Payoff: the entry, marked Submitted. In production the app goes there by itself. Under the
    // dev server, StrictMode's double mount leaves VideoUploadPage's `mountedRef` false and it
    // stays put, so open the same page with Back, off camera.
    await h.skipWhile(async () => {
      await page.getByRole("button", { name: "Back" }).or(page.getByRole("link", { name: "Back" })).first().click();
      await page.getByText("Your Submission", { exact: true }).waitFor();
      await showLocalPreview(page, ENTRY.mediaId);
    });
    await h.pause(1200);
    await h.scrollTo(page.getByText("Your Submission", { exact: true }), { align: 0.12, ms: 1000 });
    await h.pause(2800);
  },
};
