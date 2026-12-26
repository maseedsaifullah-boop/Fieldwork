import {evaluate} from '@mdx-js/mdx';
import * as runtime from 'react/jsx-runtime';
import rehypeSlug from 'rehype-slug';
import remarkGfm from 'remark-gfm';
import {mdxComponents} from '@/components/MdxComponents';

/**
 * Compiles and evaluates MDX essay bodies natively inside Next.js Server Components.
 * Runs at build time under generateStaticParams for zero client-side MDX parsing overhead.
 */
export async function renderMdxContent(source: string) {
  const {default: MDXContent} = await evaluate(source, {
    ...(runtime as any),
    remarkPlugins: [remarkGfm],
    rehypePlugins: [rehypeSlug],
    development: false,
  });

  return <MDXContent components={mdxComponents} />;
}
