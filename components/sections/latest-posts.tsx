import { ArrowRight } from "lucide-react";
import { getAllPosts } from "@/lib/markdown";
import { SectionHeading } from "@/components/ui/section-heading";
import { Button } from "@/components/ui/button";
import { PostCard } from "@/components/blog/post-card";
import { StaggerGroup, StaggerItem } from "@/components/motion/stagger";

export function LatestPosts() {
  const posts = getAllPosts().slice(0, 3);
  if (posts.length === 0) return null;

  return (
    <section className="section bg-card/20">
      <div className="container">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Writing"
            title="From the blog"
            description="Notes on frontend architecture, performance and the real-world engineering behind the products I ship."
          />
          <Button href="/blog" variant="secondary" size="sm" className="hidden sm:inline-flex">
            All posts <ArrowRight className="h-4 w-4" />
          </Button>
        </div>

        <StaggerGroup className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <StaggerItem key={post.slug}>
              <PostCard post={post} />
            </StaggerItem>
          ))}
        </StaggerGroup>

        <div className="mt-10 flex justify-center sm:hidden">
          <Button href="/blog" variant="secondary" size="sm">
            All posts <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </section>
  );
}
