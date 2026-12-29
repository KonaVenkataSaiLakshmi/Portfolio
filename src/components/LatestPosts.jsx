import React, { useEffect, useState } from "react";
import { FiBookOpen } from "react-icons/fi";
import { FaMedium } from "react-icons/fa6";

const MEDIUM_URL = "https://venkatasailakshmi7.medium.com/";

// Medium's RSS feed has no CORS headers, so the browser reads it through rss2json.
const FEED_URL = `https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(`${MEDIUM_URL}feed`)}`;
const POST_COUNT = 2;
const EXCERPT_LENGTH = 260;

const parsePost = (item) => {
  const doc = new DOMParser().parseFromString(item.description ?? "", "text/html");
  const text = [...doc.querySelectorAll("p")]
    .map((node) => node.textContent.replace(/\s+/g, " ").trim())
    .filter(Boolean)
    // Medium subtitles have no full stop, so add one before the next paragraph.
    .map((paragraph) => (/[.!?:…]$/.test(paragraph) ? paragraph : `${paragraph}.`))
    .join(" ");
  const excerpt =
    text.length > EXCERPT_LENGTH
      ? `${text.slice(0, text.lastIndexOf(" ", EXCERPT_LENGTH))}…`
      : text;
  // Skip Medium's 1x1 tracking pixel, which is served from medium.com/_/stat.
  const image = [...doc.querySelectorAll("img")]
    .map((node) => node.getAttribute("src") ?? "")
    .find((src) => src.startsWith("https://") && !src.includes("/_/stat"));
  const url = new URL(item.link);
  if (url.protocol !== "https:") throw new Error("Unexpected article link");

  return {
    title: new DOMParser().parseFromString(item.title, "text/html").body.textContent,
    link: `${url.origin}${url.pathname}`,
    date: new Date(`${item.pubDate.replace(" ", "T")}Z`),
    tags: (item.categories ?? []).slice(0, 3),
    excerpt,
    image,
  };
};

const tileClass =
  "flex min-w-0 flex-col overflow-hidden rounded-[2rem] border border-white/10 bg-white/5 p-6 text-left md:p-8";
const buttonClass =
  "inline-flex items-center gap-2 rounded-full bg-blue-600 px-6 py-3 text-xs font-bold uppercase tracking-widest text-white transition-colors hover:bg-blue-500";

const formatDate = (date) =>
  date.toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" });

const PostTile = ({ post }) => (
  <article className={tileClass}>
    <div className="mb-6 flex items-center gap-3 text-white">
      <FaMedium size={22} aria-hidden="true" />
      <span className="text-sm font-bold">Medium</span>
      <span className="ml-auto text-xs text-gray-400">{formatDate(post.date)}</span>
    </div>
    {post.image && (
      <img
        src={post.image}
        alt=""
        loading="lazy"
        className="mb-6 aspect-video w-full rounded-2xl bg-black object-contain"
      />
    )}
    <h3 className="mb-3 text-xl font-black tracking-tight text-white md:text-2xl">{post.title}</h3>
    <p className="mb-5 text-sm leading-relaxed text-gray-400">{post.excerpt}</p>
    <div className="mb-6 flex flex-wrap gap-2">
      {post.tags.map((tag) => (
        <span key={tag} className="rounded-full bg-white/10 px-3 py-1 font-mono text-[10px] text-blue-300">
          {tag}
        </span>
      ))}
    </div>
    <div className="mt-auto">
      <a
        href={post.link}
        target="_blank"
        rel="noreferrer"
        aria-label={`Read article: ${post.title}`}
        className={buttonClass}
      >
        <FiBookOpen aria-hidden="true" />
        Read article
      </a>
    </div>
  </article>
);

const LoadingTile = () => (
  <div className={tileClass} aria-hidden="true">
    <div className="animate-pulse space-y-4">
      <div className="aspect-video rounded-2xl bg-white/10" />
      <div className="h-6 w-4/5 rounded bg-white/10" />
      <div className="h-4 rounded bg-white/10" />
    </div>
  </div>
);

const LatestPosts = () => {
  const [posts, setPosts] = useState([]);
  const [status, setStatus] = useState("loading");

  useEffect(() => {
    const controller = new AbortController();

    fetch(FEED_URL, { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error(`Feed returned ${response.status}`);
        return response.json();
      })
      .then((feed) => {
        const latest = (feed.items ?? [])
          .map(parsePost)
          .sort((a, b) => b.date - a.date)
          .slice(0, POST_COUNT);
        if (latest.length === 0) throw new Error("Feed is empty");
        setPosts(latest);
        setStatus("ready");
      })
      .catch(() => {
        if (!controller.signal.aborted) setStatus("error");
      });

    return () => controller.abort();
  }, []);

  return (
    <section id="writing" className="scroll-mt-24 bg-[#020202] px-6 py-16 md:py-24 md:px-12 lg:px-24">
      <div className="mx-auto mb-10 max-w-7xl text-center md:mb-12">
        <h2 className="mb-6 text-4xl font-black uppercase tracking-tighter text-white md:text-6xl">
          Latest Posts<span className="text-blue-500">.</span>
        </h2>
        <p className="mx-auto max-w-3xl text-sm leading-relaxed text-gray-400 md:text-base">
          My two newest articles on Medium.
        </p>
      </div>

      {status === "error" ? (
        <div className="mx-auto max-w-xl rounded-[2rem] border border-white/10 bg-white/5 p-8 text-center">
          <p className="mb-6 text-sm leading-relaxed text-gray-400">
            The latest articles could not be loaded right now. You can read all my posts on Medium.
          </p>
          <a href={MEDIUM_URL} target="_blank" rel="noreferrer" className={buttonClass}>
            <FaMedium aria-hidden="true" />
            Visit Medium
          </a>
        </div>
      ) : (
        <div
          className="mx-auto grid max-w-7xl grid-cols-1 gap-6 md:grid-cols-2"
          aria-busy={status === "loading"}
        >
          {status === "loading"
            ? Array.from({ length: POST_COUNT }, (_, index) => <LoadingTile key={index} />)
            : posts.map((post) => <PostTile key={post.link} post={post} />)}
        </div>
      )}
    </section>
  );
};

export default LatestPosts;
