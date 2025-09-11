import "@valibot/i18n/ja"; // Valibot 日本語メッセージを登録
import * as v from "valibot";
import { Hono } from "hono";
import { logger } from "hono/logger";
import { secureHeaders } from "hono/secure-headers";
import { trimTrailingSlash } from "hono/trailing-slash";
import { serveStatic } from "hono/bun";
import { cors } from "hono/cors";
import { app as v1Router } from "@routes/v1/index";
import { openAPIRouteHandler } from "hono-openapi";
import { StatusCode } from "~/utils/StatusCode";
import { Scalar } from "@scalar/hono-api-reference";
import { validateRakutenConfig } from "~/utils/get-env";

try {
  validateRakutenConfig();
} catch (error) {
  console.error("ERROR: Rakuten configuration failed:", error);
  process.exit(1);
}
// Valibot のメッセージ言語を日本語に固定
v.setGlobalConfig({ lang: "ja" });

process.on("uncaughtException", (error) => {
  // AbortErrorや接続切断エラーの場合はログを抑制
  if (
    error.name === "AbortError" ||
    error.message?.includes("The connection was closed") ||
    error.message?.includes("connection was aborted")
  ) {
    return; // ログを出力しない
  }

  // その他の予期しないエラーはログ出力
  console.error("Uncaught Exception:", error);
});

process.on("unhandledRejection", (reason, promise) => {
  // AbortErrorや接続切断エラーの場合はログを抑制
  if (
    reason instanceof Error &&
    (reason.name === "AbortError" ||
      reason.message?.includes("The connection was closed") ||
      reason.message?.includes("connection was aborted"))
  ) {
    return; // ログを出力しない
  }

  // その他の未処理のPromise拒否はログ出力
  console.error("Unhandled Rejection at:", promise, "reason:", reason);
});

const app = new Hono().basePath("/api");

// エラーハンドリングミドルウェア（AbortErrorを抑制）
app.onError((err, c) => {
  // AbortErrorの場合はログを出力しない
  if (err.name === "AbortError") {
    return c.text("Request aborted", StatusCode.REQUEST_TIMEOUT); // 408: Request Timeout
  }

  // その他のエラーはログ出力
  console.error("Error:", err);
  return c.text("Internal Server Error", StatusCode.INTERNAL_SERVER_ERROR);
});

app.use(logger());

app.use(
  secureHeaders({
    contentSecurityPolicy: {
      defaultSrc:
        process.env.NODE_ENV === "production"
          ? ["'self'"]
          : ["'self'", "https://cdn.jsdelivr.net", "https://fonts.scalar.com"],
      scriptSrc:
        process.env.NODE_ENV === "production"
          ? ["'self'"]
          : ["'self'", "https://cdn.jsdelivr.net", "'unsafe-inline'"],
      styleSrc: ["'self'", "'unsafe-inline'"],
    },
    referrerPolicy: "strict-origin-when-cross-origin",
    permissionsPolicy: { geolocation: [], microphone: [], camera: [] },
    xFrameOptions: process.env.NODE_ENV === "production" ? "DENY" : undefined,
  }),
);

// TODO :need to modify
app.use(cors({ origin: [] }));

app.use(trimTrailingSlash());

app.use("/favicon.ico", serveStatic({ path: "./favicon.ico" }));

app.get("/", (c) => {
  return c.json({ hello: "world" });
});

app.route("/v1", v1Router);

console.log("Mode:", process.env.NODE_ENV);
if (process.env.NODE_ENV === "development") {
  app.get(
    "/openapi",
    openAPIRouteHandler(app, {
      documentation: {
        info: {
          title: "API Docs",
          version: "0.0.0",
          description: "API Docs",
        },
        servers: [{ url: "http://localhost:3000", description: "API Server" }],
      },
    }),
  );
  app.get(
    "/docs",
    Scalar((c) => {
      return {
        url: "/api/openapi",
      };
    }),
  );
  console.log("Documentation available at http://localhost:3000/api/docs");
}

Bun.serve({
  port: 4000,
  fetch: async (req, server) => {
    try {
      return await app.fetch(req, server);
    } catch (error) {
      // AbortErrorや接続切断エラーの場合はログを出力しない
      if (
        error instanceof Error &&
        (error.name === "AbortError" ||
          error.message?.includes("The connection was closed") ||
          error.message?.includes("connection was aborted"))
      ) {
        return new Response("Request aborted", { status: 408 });
      }

      // その他のエラーはログ出力
      console.error("Server error:", error);
      return new Response("Internal Server Error", { status: 500 });
    }
  },
  error: (error) => {
    // Bunのエラーハンドリング
    if (
      error.name === "AbortError" ||
      error.message?.includes("The connection was closed") ||
      error.message?.includes("connection was aborted")
    ) {
      return new Response("Connection closed", { status: 408 });
    }

    console.error("Bun server error:", error);
    return new Response("Server Error", { status: 500 });
  },
});

console.log(
  "Server started at http://localhost:4000/api and is proxied to http://localhost:3000/api",
);
