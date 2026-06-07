import { afterEach, describe, expect, it } from "vitest";

import { tokenStorage } from "./token-storage";

describe("tokenStorage", () => {
  afterEach(() => {
    window.localStorage.clear();
  });

  it("stores and reads access and refresh tokens", () => {
    tokenStorage.setTokens({ access: "access-token", refresh: "refresh-token" });

    expect(tokenStorage.getAccessToken()).toBe("access-token");
    expect(tokenStorage.getRefreshToken()).toBe("refresh-token");
  });

  it("clears tokens", () => {
    tokenStorage.setTokens({ access: "access-token", refresh: "refresh-token" });
    tokenStorage.clearTokens();

    expect(tokenStorage.getAccessToken()).toBeNull();
    expect(tokenStorage.getRefreshToken()).toBeNull();
  });
});
