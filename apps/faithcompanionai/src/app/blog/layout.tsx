// src/app/blog/layout.tsx
import BlogTranslateLink from "@/components/BlogTranslateLink";

export default function BlogLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <BlogTranslateLink />
      {children}
    </>
  );
}
