import fs from 'fs';
import path from 'path';
import { NextResponse } from 'next/server';
import {
  getPostImageContentType,
  isSafePostImageFilename,
} from '@/lib/post-images';

const CONTENT_DIR = path.join(process.cwd(), 'content');

type RouteContext = {
  params: Promise<{ slug: string; path: string[] }>;
};

export async function GET(_request: Request, context: RouteContext) {
  const { slug, path: pathSegments } = await context.params;
  const filename = pathSegments?.[0];

  if (
    !slug ||
    slug.includes('..') ||
    pathSegments.length !== 1 ||
    !filename ||
    !isSafePostImageFilename(filename)
  ) {
    return new NextResponse('Not Found', { status: 404 });
  }

  const postDir = path.resolve(CONTENT_DIR, slug);
  const filePath = path.resolve(postDir, filename);

  if (!filePath.startsWith(`${postDir}${path.sep}`)) {
    return new NextResponse('Not Found', { status: 404 });
  }

  if (!fs.existsSync(filePath) || !fs.statSync(filePath).isFile()) {
    return new NextResponse('Not Found', { status: 404 });
  }

  const file = fs.readFileSync(filePath);

  return new NextResponse(file, {
    headers: {
      'Content-Type': getPostImageContentType(filePath),
      'Cache-Control': 'public, max-age=31536000, immutable',
    },
  });
}
