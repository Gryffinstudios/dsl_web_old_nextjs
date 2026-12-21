import { PageHero } from "@/components/sections";

export function LegalPage({ title, blocks }: { title: string; blocks: string[][] }) {
  // Group consecutive list items so they render as one <ul>.
  const out: React.ReactNode[] = [];
  let list: string[] = [];
  const flush = () => {
    if (list.length) out.push(<ul key={`ul-${out.length}`}>{list.map((li) => <li key={li}>{li}</li>)}</ul>);
    list = [];
  };
  blocks.forEach(([tag, text], i) => {
    if (tag === "li") return void list.push(text);
    flush();
    const linked = text.split(/(info@douglas\.lk)/).map((part, j) =>
      part === "info@douglas.lk" ? (
        <a key={j} href="mailto:info@douglas.lk">
          {part}
        </a>
      ) : (
        part
      ),
    );
    if (tag === "h2") out.push(<h2 key={i}>{linked}</h2>);
    else if (tag === "h3") out.push(<h3 key={i}>{linked}</h3>);
    else out.push(<p key={i}>{linked}</p>);
  });
  flush();
  return (
    <>
      <PageHero title={title} />
      <div className="container-site py-12 md:py-20">
        <div className="prose-site">{out}</div>
      </div>
    </>
  );
}
