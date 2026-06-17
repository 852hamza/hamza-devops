import { useEffect } from 'react';

const HASHNODE_BLOG_URL = 'https://hashnode.com/@852hamza';

const Blog = () => {
  useEffect(() => {
    window.location.replace(HASHNODE_BLOG_URL);
  }, []);

  return (
    <section className="flex min-h-[60vh] items-center justify-center px-4">
      <a
        href={HASHNODE_BLOG_URL}
        className="font-mono text-primary-500 transition-colors hover:text-primary-400"
      >
        Opening Hashnode blog...
      </a>
    </section>
  );
};

export default Blog;
