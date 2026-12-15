import type { CSSProperties } from 'react';
import { coverage } from './Press';
import { ArrowOut } from './Arrow';
import { asset } from '@/lib/site';

/** The independent coverage, set as an editorial list: the newest report leads with its photograph, the others follow
    as ruled rows with a small picture. Every entry opens the original article. */
export function PressList() {
  const [lead, ...rest] = coverage;
  return (
    <div className="prl" data-deck data-deck-label="Press coverage">
      <a className="prl-lead reveal" href={lead.url} target="_blank" rel="noopener">
        <span className="prl-pic"><img src={asset(lead.img)} alt={lead.alt} width={1200} height={750} loading="lazy" decoding="async" /></span>
        <span className="prl-body">
          <small className="prl-meta">{lead.pub}<i>{lead.when}</i></small>
          <b className="prl-title">{lead.title}</b>
          <span className="prl-go"><span>Read at {lead.pub}</span><ArrowOut /></span>
          <span className="vh"> (opens in a new tab)</span>
        </span>
      </a>
      <ol className="prl-list" data-deck-flat="">
        {rest.map((c, i) => (
          <li key={c.url} className="reveal" style={{ '--d': `${0.08 * (i + 1)}s` } as CSSProperties}>
            <a className="prl-row" href={c.url} target="_blank" rel="noopener">
              <span className="prl-thumb"><img src={asset(c.img)} alt={c.alt} width={1200} height={c.img.includes('namibian-farmer') ? 675 : 750} loading="lazy" decoding="async" /></span>
              <small className="prl-meta">{c.pub}<i>{c.when}</i></small>
              <b className="prl-title">{c.title}</b>
              <span className="prl-arrow"><ArrowOut /></span>
              <span className="vh"> (opens in a new tab)</span>
            </a>
          </li>
        ))}
      </ol>
    </div>
  );
}
