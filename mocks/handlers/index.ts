// Routes the backend has built, plus provisional resources and search (Q-9).
import { authHandlers } from "./auth";
import { commonHandlers } from "./common";
import { communityHandlers } from "./communities";
import { qaHandlers } from "./qa";
import { resourceHandlers } from "./resources";
import { searchHandlers } from "./search";
import { userHandlers } from "./users";

export const handlers = [
  ...commonHandlers,
  ...authHandlers,
  ...userHandlers,
  ...communityHandlers,
  ...qaHandlers,
  ...resourceHandlers,
  ...searchHandlers,
];
