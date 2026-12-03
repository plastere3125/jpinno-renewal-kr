import type { NextConfig } from "next";

/**
 * Static export for GitHub Pages.
 * NEXT_PUBLIC_BASE_PATH is set by the deploy workflow to "/<repository>" so that
 * routes and assets resolve under https://<user>.github.io/<repository>/.
 * Locally it is empty, so `npm run dev` serves from "/".
 */
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  trailingSlash: true,
  images: { unoptimized: true },
  // 로컬 검토: 메인 시안이 127.0.0.1:3210으로 연결하므로 개발 서버가 이 주소의 스크립트 연결을 허용해야 메뉴·드롭다운이 동작함(빌드 결과에는 영향 없음)
  allowedDevOrigins: ["127.0.0.1"],
};

export default nextConfig;
