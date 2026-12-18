// Revert the offline commit to restore the static site.
export default {
  fetch() {
    return new Response("Webbplatsen är tillfälligt stängd.\n", {
      status: 503,
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Cache-Control": "no-store",
      },
    });
  },
};
