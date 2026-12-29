import React, { useEffect, useRef, useState } from "react";
import { FiArrowUpRight, FiBookOpen } from "react-icons/fi";
import { FaMedium, FaXTwitter } from "react-icons/fa6";

const MEDIUM_URL = "https://venkatasailakshmi7.medium.com/";
const X_HANDLE = "LOGICAL_HACKER";
const X_URL = `https://x.com/${X_HANDLE}`;

// Medium's RSS feed has no CORS headers, so the browser reads it through rss2json.
const FEED_URL = `https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(`${MEDIUM_URL}feed`)}`;
const X_WIDGET_SRC = "https://platform.twitter.com/widgets.js";
const X_TIMEOUT_MS = 12000;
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

let widgetsPromise;
const loadXWidgets = () => {
  widgetsPromise ??= new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = X_WIDGET_SRC;
    script.async = true;
    script.onload = () =>
      window.twttr?.ready ? window.twttr.ready(resolve) : reject(new Error("X widgets unavailable"));
    script.onerror = () => reject(new Error("X widgets blocked"));
    document.head.appendChild(script);
  });
  return widgetsPromise;
};

const tileClass =
  "flex min-w-0 flex-col overflow-hidden rounded-[2rem] border border-white/10 bg-white/5 p-6 text-left md:p-8";
const buttonClass =
  "inline-flex items-center gap-2 rounded-full bg-blue-600 px-6 py-3 text-xs font-bold uppercase tracking-widest text-white transition-colors hover:bg-blue-500";

const TileHeader = ({ icon, label, detail }) => (
  <div className="mb-6 flex items-center gap-3 text-white">
    {icon}
    <span className="text-sm font-bold">{label}</span>
    <span className="ml-auto text-xs text-gray-400">{detail}</span>
  </div>
);

const MediumTile = () => {
  const [post, setPost] = useState(null);
  const [status, setStatus] = useState("loading");

  useEffect(() => {
    const controller = new AbortController();

    fetch(FEED_URL, { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error(`Feed returned ${response.status}`);
        return response.json();
      })
      .then((feed) => {
        const posts = (feed.items ?? []).map(parsePost).sort((a, b) => b.date - a.date);
        if (posts.length === 0) throw new Error("Feed is empty");
        setPost(posts[0]);
        setStatus("ready");
      })
      .catch(() => {
        if (!controller.signal.aborted) setStatus("error");
      });

    return () => controller.abort();
  }, []);

  return (
    <article className={tileClass} aria-busy={status === "loading"}>
      <TileHeader
        icon={<FaMedium size={22} aria-hidden="true" />}
        label="Latest on Medium"
        detail={post?.date.toLocaleDateString("en-US", {
          year: "numeric",
          month: "short",
          day: "numeric",
        })}
      />

      {status === "loading" && (
        <div className="mb-6 animate-pulse space-y-4">
          <div className="aspect-video rounded-2xl bg-white/10" />
          <div className="h-6 w-4/5 rounded bg-white/10" />
          <div className="h-4 rounded bg-white/10" />
          <span className="sr-only">Loading the latest article</span>
        </div>
      )}

      {status === "error" && (
        <p className="mb-6 text-sm leading-relaxed text-gray-400">
          The latest article could not be loaded right now. You can read all my posts on Medium.
        </p>
      )}

      {post && (
        <>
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
        </>
      )}

      <div className="mt-auto">
        <a href={post?.link ?? MEDIUM_URL} target="_blank" rel="noreferrer" className={buttonClass}>
          <FiBookOpen aria-hidden="true" />
          {post ? "Read article" : "Visit Medium"}
        </a>
      </div>
    </article>
  );
};

const XTile = () => {
  const tileRef = useRef(null);
  const timelineRef = useRef(null);
  const [status, setStatus] = useState("loading");

  useEffect(() => {
    const container = timelineRef.current;
    let cancelled = false;
    let timeout;

    const fail = () => {
      if (!cancelled) setStatus("error");
    };

    // Load X's script only when the tile is close to the viewport.
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        observer.disconnect();
        timeout = setTimeout(fail, X_TIMEOUT_MS);

        loadXWidgets()
          .then((twttr) => {
            if (cancelled) return undefined;
            return twttr.widgets.createTimeline(
              { sourceType: "profile", screenName: X_HANDLE },
              container,
              { tweetLimit: 1, theme: "dark", dnt: true, chrome: "noheader nofooter noborders transparent" },
            );
          })
          .then((element) => {
            if (cancelled) return;
            clearTimeout(timeout);
            // X resolves with an empty, zero-height frame when it rate-limits the visitor.
            setStatus(element && element.offsetHeight > 50 ? "ready" : "error");
          })
          .catch(() => {
            clearTimeout(timeout);
            fail();
          });
      },
      { rootMargin: "400px" },
    );
    observer.observe(tileRef.current);

    return () => {
      cancelled = true;
      clearTimeout(timeout);
      observer.disconnect();
      container.replaceChildren();
    };
  }, []);

  return (
    <article ref={tileRef} className={tileClass} aria-busy={status === "loading"}>
      <TileHeader
        icon={<FaXTwitter size={22} aria-hidden="true" />}
        label="Latest on X"
        detail={`@${X_HANDLE}`}
      />

      {status === "loading" && (
        <p className="mb-6 animate-pulse text-sm text-gray-400">Loading the latest post…</p>
      )}
      {status === "error" && (
        <div className="mb-6 flex flex-1 flex-col items-center justify-center gap-5 rounded-2xl border border-white/10 bg-black/40 px-6 py-12 text-center">
          <FaXTwitter size={48} className="text-white" aria-hidden="true" />
          <p className="max-w-xs text-sm leading-relaxed text-gray-400">
            X is not showing a preview right now. You can see my latest posts on my profile.
          </p>
        </div>
      )}
      <div
        ref={timelineRef}
        className={status === "error" ? "hidden" : "mb-6 max-h-[560px] overflow-y-auto"}
      />

      <div className="mt-auto">
        <a href={X_URL} target="_blank" rel="noreferrer" className={buttonClass}>
          View on X
          <FiArrowUpRight aria-hidden="true" />
        </a>
      </div>
    </article>
  );
};

const LatestPosts = () => (
  <section id="writing" className="scroll-mt-24 bg-[#020202] px-6 py-16 md:py-24 md:px-12 lg:px-24">
    <div className="mx-auto mb-10 max-w-7xl text-center md:mb-12">
      <h2 className="mb-6 text-4xl font-black uppercase tracking-tighter text-white md:text-6xl">
        Latest Posts<span className="text-blue-500">.</span>
      </h2>
      <p className="mx-auto max-w-3xl text-sm leading-relaxed text-gray-400 md:text-base">
        My newest article on Medium and what I am posting on X.
      </p>
    </div>
    <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 lg:grid-cols-2">
      <MediumTile />
      <XTile />
    </div>
  </section>
);

export default LatestPosts;
