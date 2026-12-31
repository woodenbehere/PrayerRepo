/* The shape of the saved data and of a prayer, for autocomplete in VS Code. The build ignores this file. */
interface Prayer {
  /** never changes once published: favorites and shared links use it */
  id: string;
  /** category ids with spaces between; the first is its home. Your own prayers start with "mine" */
  cat: string;
  title: string;
  /** other names people search for */
  aka?: string;
  /** where the text comes from */
  from?: string;
  en: string;
  la?: string;
  /** said this many times: shown as a row of icons */
  times?: number;
  /** words used only in this prayer’s rows of icons, by the name the row uses */
  parts?: Record<string, { title: string; icon?: string; en: string; la?: string }>;
  /** your own prayers only: when it was last saved */
  at?: number;
}
interface AppState {
  v: 1;
  /** prayer id → when it was starred */
  fav: Record<string, number>;
  /** the last 12 prayers opened, newest first */
  recent: string[];
  mine: Prayer[];
  updatedAt: number;
}
