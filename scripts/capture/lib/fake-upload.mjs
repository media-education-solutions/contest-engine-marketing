// Stands in for video hosting while a submission clip records. The test project has no
// Bunny, so the upload, its confirmation and the preview are simulated here; every screen is
// still the real app. Nothing is written to the database by these calls.

const MEDIA = process.env.DEMO_MEDIA_BASE ?? "http://127.0.0.1:8787";
const SUBMISSION_ID = "00000000-0000-4000-8000-000000000001";
const VIDEO_ID = "00000000-0000-4000-8000-000000000002";

const CORS = {
  "access-control-allow-origin": "*",
  "access-control-allow-headers": "*",
  "access-control-allow-methods": "*",
};

/** The app uploads with XMLHttpRequest (tus). Answer Bunny's host in the page, with gradual progress. */
function patchXhr(uploadMs) {
  const Real = window.XMLHttpRequest;
  window.XMLHttpRequest = class extends Real {
    open(method, url, ...rest) {
      this.fake = String(url).includes("video.bunnycdn.com") ? method.toUpperCase() : null;
      if (!this.fake) super.open(method, url, ...rest);
    }
    setRequestHeader(...args) {
      if (!this.fake) super.setRequestHeader(...args);
    }
    send(body) {
      if (!this.fake) return super.send(body);
      const total = body?.size ?? 0;
      const finish = (status, headers) => {
        Object.defineProperty(this, "status", { value: status });
        Object.defineProperty(this, "responseText", { value: "" });
        this.getResponseHeader = (name) => headers[name.toLowerCase()] ?? null;
        this.onload?.(new ProgressEvent("load"));
      };
      if (this.fake === "POST") {
        setTimeout(() => finish(201, { location: "https://video.bunnycdn.com/tusupload/demo" }), 150);
        return;
      }
      const start = performance.now();
      const timer = setInterval(() => {
        const t = Math.min(1, (performance.now() - start) / uploadMs);
        this.upload.onprogress?.(
          new ProgressEvent("progress", { lengthComputable: true, loaded: Math.round(total * t), total }),
        );
        if (t === 1) {
          clearInterval(timer);
          finish(204, { "upload-offset": String(total) });
        }
      }, 100);
    }
  };
}

/** Call before the first navigation. `entry` is { category, title, mediaId } (a stock.json id). */
export async function fakeVideoUpload(page, entry, { uploadMs = 3500 } = {}) {
  let finished = false;
  await page.addInitScript(patchXhr, uploadMs);

  const onFunction = (name, respond) =>
    page.route(`**/functions/v1/${name}`, async (route) => {
      if (route.request().method() === "OPTIONS") return route.fulfill({ status: 204, headers: CORS });
      await respond(route);
    });
  const json = (route, body) => route.fulfill({ status: 200, headers: CORS, json: body });

  await onFunction("create-video-upload", (route) =>
    json(route, {
      success: true,
      submissionId: SUBMISSION_ID,
      bunnyVideoId: VIDEO_ID,
      libraryId: "demo",
      authorizationSignature: "demo",
      expirationTime: Math.floor(Date.now() / 1000) + 3600,
      deadline: null,
    }),
  );
  await onFunction("upload-heartbeat", (route) => json(route, { success: true, active: true }));
  await onFunction("finalize-upload", async (route) => {
    await page.waitForTimeout(700);
    finished = true;
    await json(route, { success: true });
  });

  // The real category list, with this entry marked as submitted once the upload finishes.
  await onFunction("get-participant-categories", async (route) => {
    const response = await route.fetch();
    if (!finished) return route.fulfill({ response });
    const body = await response.json();
    const mark = (c) =>
      c.name === entry.category
        ? {
            ...c,
            hasSubmitted: true,
            submissionStatus: "uploaded",
            submissionId: SUBMISSION_ID,
            submissions: [{ id: SUBMISSION_ID, status: "uploaded", hasFeedback: false }],
          }
        : c;
    body.categories = body.categories?.map(mark);
    body.divisions = body.divisions?.map((d) => ({ ...d, categories: d.categories.map(mark) }));
    await route.fulfill({ response, json: body });
  });

  await onFunction("get-submission", (route) =>
    json(route, {
      success: true,
      libraryId: "demo",
      videoReady: true,
      submission: {
        id: SUBMISSION_ID,
        mediaType: "video",
        mediaUrl: null,
        bunnyVideoId: VIDEO_ID,
        thumbnailUrl: null,
        status: "uploaded",
        submittedAt: new Date().toISOString(),
        categoryId: "demo",
        categoryName: entry.category,
        categoryType: "video",
        categoryDeadline: null,
        categoryStatus: null,
        isLocked: false,
        contestStatus: "published",
        review: null,
        submissionTitle: entry.title,
        notificationEmail: null,
        customFields: {},
      },
    }),
  );

  await page.route("https://iframe.mediadelivery.net/embed/**", (route) =>
    route.fulfill({ contentType: "text/html", body: "" }),
  );
}

/**
 * Show the local stock clip in the entry's preview. Inline (`srcdoc`), because a frame that
 * navigates to another site loses the 2x scale factor and records at half size.
 */
export async function showLocalPreview(page, mediaId) {
  const preview = page.locator("iframe[title^='Video preview']");
  await preview.waitFor();
  await preview.evaluate(
    (el, html) => (el.srcdoc = html),
    `<!doctype html><style>html,body{margin:0;height:100%;background:#000}video{display:block;width:100%;height:100%;object-fit:cover}</style><video src="${MEDIA}/media/${mediaId}.mp4" poster="${MEDIA}/media/${mediaId}.jpg" controls muted playsinline></video>`,
  );
  await page.frameLocator("iframe[title^='Video preview']").locator("video").waitFor();
  await page.waitForTimeout(1500);
}
