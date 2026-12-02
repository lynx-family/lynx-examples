import { setUpMainThread } from "./main-thread.js";

if (__MAIN_THREAD__) {
  setUpMainThread();
}
