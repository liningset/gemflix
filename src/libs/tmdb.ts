import { TMDB } from "tmdb-ts";

const accessToken = import.meta.env.VITE_TMDB_ACCESS_TOKEN;
export const tmdb = new TMDB(accessToken, {
  fetch: (input, init) => window.fetch(input, init),
});
