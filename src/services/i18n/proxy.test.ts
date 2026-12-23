import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { NextRequest } from "next/server";
import { unstable_doesMiddlewareMatch } from "next/experimental/testing/server";
import { config, proxy } from "@/proxy";
import { LOCALE_COOKIE_NAME } from "./constants";

describe("request locale routing", () => {
  it("negotiates a language for the root and preserves its query string", () => {
    const request = new NextRequest("https://schiitz.com/?from=search", {
      headers: { "accept-language": "fr,en;q=0.9,pt;q=0.5" },
    });
    const response = proxy(request);

    assert.ok(response);
    assert.equal(response.status, 307);
    assert.equal(
      response.headers.get("location"),
      "https://schiitz.com/en/Home?from=search",
    );
    assert.equal(response.headers.get("vary"), "Accept-Language, Cookie");
    assert.equal(response.headers.get("set-cookie"), null);
  });

  it("uses a saved preference ahead of the browser on root visits", () => {
    const request = new NextRequest("https://schiitz.com/", {
      headers: {
        "accept-language": "en-US",
        cookie: `${LOCALE_COOKIE_NAME}=pt`,
      },
    });

    assert.equal(
      proxy(request)?.headers.get("location"),
      "https://schiitz.com/pt/Home",
    );
  });

  it("limits Proxy to the root entry", () => {
    assert.equal(
      unstable_doesMiddlewareMatch({ config, nextConfig: {}, url: "/" }),
      true,
    );

    for (const pathname of [
      "/pt",
      "/en/Projects",
      "/Projects",
      "/Mobiles",
      "/en/unknown",
      "/api/projects",
      "/_next/static/chunk.js",
      "/_next/image",
      "/assets/preview",
      "/resume/resume.pdf",
      "/resume/curriculo.pdf",
      "/robots.txt",
      "/sitemap.xml",
      "/favicon.ico",
    ]) {
      assert.equal(
        unstable_doesMiddlewareMatch({ config, nextConfig: {}, url: pathname }),
        false,
        pathname,
      );
    }
  });
});
