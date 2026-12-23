import { guides } from "./data";
export const metadata = {title:"Trusted Sources",description:"Education-first buying guides for coins, collectibles, books, evaluation tools and preserving collections."};
export default function TrustedSourcesPage() {
  return <main className="wikiPage">
    <nav className="breadcrumbs" aria-label="Breadcrumb"><a href="/">Home</a> / <a href="/acquire">Acquire</a> / Trusted Sources</nav>
    <section className="wikiHero"><p className="eyebrow">Knowledge • Value • Confidence</p><h1>Know what’s worth buying.</h1><p className="lede">Independent, education-first guides to the tools, references and supplies that help collectors make confident decisions.</p></section>
    <section className="wikiPanel"><h2>Education before acquisition.</h2><p>Learn what you need, compare suitability, and decide whether to buy at all. We do not claim hands-on testing or certify specific retailers. Links in these guides are currently ordinary, non-commission links.</p></section>
    {["Learn","Evaluate","Preserve","Acquire"].map(category => <section key={category} style={{marginTop:36}}>
      <div className="sectionHeading"><h2>{category}</h2></div>
      <div className="wikiGrid threeCol">{guides.filter(guide=>guide.category===category).map(guide=><a className="wikiCard" key={guide.slug} href={`/acquire/trusted-sources/${guide.slug}`}><h3>{guide.title}</h3><p>{guide.summary}</p><span className="textLink">Read guide</span></a>)}</div>
    </section>)}
    <section className="wikiPanel"><h2>Editorial and affiliate disclosure</h2><p>These guides describe comparison criteria and tradeoffs. Retailer links do not endorse individual products, certify authenticity, or guarantee prices or availability. No commissions are currently earned through these links. If affiliate relationships are added, relevant disclosures will appear next to the links and applicable program statements will be included. This is educational information, not a personalized appraisal or financial advice.</p></section>
  </main>;
}
