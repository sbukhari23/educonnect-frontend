// Only routes the backend has built. Resources and search are added when their shapes exist (Q-9).
import { authHandlers } from "./auth";
import { commonHandlers } from "./common";
import { communityHandlers } from "./communities";
import { qaHandlers } from "./qa";
import { userHandlers } from "./users";

export const handlers = [
  ...commonHandlers,
  ...authHandlers,
  ...userHandlers,
  ...communityHandlers,
  ...qaHandlers,
];
