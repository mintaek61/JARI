import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: false, // Utterances 등 외부 스크립트 중복 로드 방지
};

export default nextConfig;
