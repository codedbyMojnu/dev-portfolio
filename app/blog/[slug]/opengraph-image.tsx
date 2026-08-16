import { ImageResponse } from "next/og";
import { getAllPosts, getPostBySlug } from "@/lib/markdown";
import { siteConfig } from "@/lib/constants";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export async function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  const title = post?.title ?? siteConfig.name;
  const meta = post ? `${post.readingTime} · ${post.tags.slice(0, 2).join(" · ")}` : siteConfig.role;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          backgroundColor: "#0b1120",
          backgroundImage:
            "radial-gradient(circle at 15% 20%, rgba(124,58,237,0.5), transparent 55%), radial-gradient(circle at 85% 80%, rgba(14,165,233,0.45), transparent 55%)",
          fontFamily: "sans-serif",
        }}
      >
        <span style={{ fontSize: 24, color: "#c4b5fd", fontWeight: 600 }}>
          {`Article — ${siteConfig.name}`}
        </span>
        <div
          style={{
            marginTop: 24,
            fontSize: 56,
            fontWeight: 800,
            color: "white",
            lineHeight: 1.15,
            maxWidth: 980,
          }}
        >
          {title}
        </div>
        <div style={{ marginTop: 22, fontSize: 26, color: "#94a3b8" }}>{meta}</div>
      </div>
    ),
    { ...size }
  );
}
