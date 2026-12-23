import { notFound } from "next/navigation";
import { guides } from "../data";
type Props = { params: Promise<{slug:string}> };
export const dynamicParams = false;
export function generateStaticParams() {
  return guides.map(guide=>({slug:guide.slug}));
}
export async function generateMetadata({params}:Props) {
  const {slug}=await params;
  const guide=guides.find(g=>g.slug===slug);
  return guide ? {title:guide.title,description:guide.summary} : {};
}
export default async function TrustedSourceGuide({params}:Props) {
  const {slug}=await params;
  const guide=guides.find(g=>g.slug===slug);
  if (!guide) notFound();
  const query=encodeURIComponent(guide.query);
  return <main className="wikiPage narrow wikiArticle">
    <nav className="breadcrumbs" aria-label="Breadcrumb"><a href="/">Home</a> / <a href="/acquire">Acquire</a> / <a href="/acquire/trusted-sources">Trusted Sources</a></nav>
    <article className="article">
      <p className="eyebrow">{guide.category}</p><h1>{guide.title}</h1><p className="lede">{guide.summary}</p>
      {guide.sections.map(([heading,paragraph])=><section key={heading}><h2>{heading}</h2><p>{paragraph}</p></section>)}
      <div className="callout"><h2>Before you buy</h2><ul>{guide.check.map(item=><li key={item}>{item}</li>)}</ul></div>
      <section className="wikiPanel"><h2>Compare options</h2><p className="finePrint">Ordinary retailer search links. Tangible Value is not currently earning a commission from these links. Check current availability, seller terms, and the total delivered price.</p><div className="actions"><a className="button primary" href={`https://www.amazon.com/s?k=${query}`} target="_blank" rel="noopener noreferrer">Browse Amazon</a><a className="button secondary" href={`https://www.ebay.com/sch/i.html?_nkw=${query}`} target="_blank" rel="noopener noreferrer">Browse eBay</a></div></section>
      {guide.sources.length>0&&<section><h2>Further reading</h2><ul>{guide.sources.map(([name,url])=><li key={url}><a href={url} target="_blank" rel="noopener noreferrer">{name}</a></li>)}</ul></section>}
      <p className="finePrint">This guide provides education, not an authentication, appraisal or financial recommendation.</p>
      <a className="textLink" href="/acquire/trusted-sources">Back to Trusted Sources</a>
    </article>
  </main>;
}
