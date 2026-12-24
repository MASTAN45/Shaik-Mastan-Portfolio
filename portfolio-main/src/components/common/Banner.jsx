/** Page banner used at the top of inner pages. */
export default function Banner({ label, title, accent, lead, children }) {
  return (
    <section className="banner">
      <div className="grid-bg" />
      <div className="container">
        <div className="label intro">{label}</div>
        <h1 className="intro" style={{ '--d': '0.08s' }}>
          {title}{accent && <><br /><span className="gradient-text">{accent}</span></>}
        </h1>
        {lead && <p className="lead intro" style={{ '--d': '0.16s' }}>{lead}</p>}
        {children}
      </div>
    </section>
  );
}
