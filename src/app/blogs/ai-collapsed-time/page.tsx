import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { getEssayHtml } from '@/lib/blog';
import { withBasePath } from '@/lib/utils';
import BlogReader from '@/components/blog/BlogReader';

const title = 'AI与坍缩的时间';
const imageRoot = '/blog-assets/2026-12-08/';

export const metadata: Metadata = {
  title,
  description: 'AI将从意图到结果之间的过程时间压缩到接近零，人对时间长短的判断也因此改以机器的执行速度为参照。',
  openGraph: { type: 'article', locale: 'zh_CN', title, publishedTime: '2026-12-08' },
};

export default function EssayPage() {
  return (
    <BlogReader>
      <article className="blog-article blog-article-collapsed" lang="zh-CN">
        <header className="blog-masthead">
          <h1>AI与<span>坍缩</span>的时间</h1>
          <time dateTime="2026-12-08">2026年12月8日</time>
        </header>
        <figure className="blog-cover">
          <button type="button" className="image-button" data-image={withBasePath(imageRoot + 'hero.jpg')} aria-label="放大封面插画">
            <Image src={withBasePath(imageRoot + 'hero.jpg')} alt="被压扁的沙漏与怀表" width={1600} height={900} priority />
          </button>
        </figure>
        <div className="blog-prose" dangerouslySetInnerHTML={{ __html: getEssayHtml('ai-collapsed-time') }} />
        <footer className="blog-article-footer">
          <Link href="/blogs/">← Blogs</Link>
        </footer>
      </article>
    </BlogReader>
  );
}
