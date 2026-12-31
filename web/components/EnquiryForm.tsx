import { Arrow } from './Arrow';
import { asset, enquiryApi } from '@/lib/site';

const turnstileSiteKey = enquiryApi ? process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ?? '' : '';
const types = ['Investor', 'Development finance institution', 'Operator', 'Grower', 'Off-taker', 'Press', 'Other'];
const interests = ['Equity in Oribi', 'Investing in a future project', 'The Okahandja farm', 'Buying Oribi produce', 'Visiting the farm', 'Something else'];
const bases = ['United States or Canada', 'United Kingdom', 'European Union or EEA', 'Switzerland', 'Middle East', 'Southern Africa', 'Elsewhere'];

export function EnquiryForm() {
  return (
    <form className="form reveal" id="enquiry" noValidate data-endpoint={enquiryApi} data-fish={asset('/assets/img/tilapia-swim.webp')}>
      <div className="ef-intro">
        <h3>Tell us what you have in mind</h3>
        <p>A few lines are enough. A member of the Oribi team will reply to you personally.</p>
      </div>
      <div className="row">
        <div>
          <label htmlFor="f-name">Name <span className="ef-required">Required</span></label>
          <input id="f-name" name="name" required autoComplete="name" autoCapitalize="words" enterKeyHint="next" aria-describedby="f-name-err" placeholder="Your full name" />
          <div className="err" id="f-name-err" aria-live="polite" />
        </div>
        <div>
          <label htmlFor="f-org">Organisation <span className="ef-opt">Optional</span></label>
          <input id="f-org" name="organisation" autoComplete="organization" autoCapitalize="words" enterKeyHint="next" placeholder="Company, fund or farm" />
        </div>
      </div>
      <div>
        <label htmlFor="f-email">Email <span className="ef-required">Required</span></label>
        <input id="f-email" name="email" type="email" required autoComplete="email" autoCapitalize="none" enterKeyHint="send" aria-describedby="f-email-err" placeholder="name@company.com" />
        <div className="err" id="f-email-err" aria-live="polite" />
      </div>
      <div className="row stack">
        <div>
          <label htmlFor="f-type">I am <span className="ef-opt">Optional</span></label>
          <select id="f-type" name="type" defaultValue="">
            <option value="">Choose one</option>
            {types.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="f-region">Interested in <span className="ef-opt">Optional</span></label>
          <select id="f-region" name="region" defaultValue="">
            <option value="">Choose one</option>
            {interests.map((r) => (
              <option key={r}>{r}</option>
            ))}
          </select>
        </div>
      </div>
      <div>
        <label htmlFor="f-based">Based in <span className="ef-opt">Optional</span></label>
        <select id="f-based" name="based" defaultValue="">
          <option value="">Choose one</option>
          {bases.map((b) => (
            <option key={b}>{b}</option>
          ))}
        </select>
      </div>
      <div>
        <label htmlFor="f-msg">Your message <span className="ef-opt">Optional</span></label>
        <textarea id="f-msg" name="message" autoCapitalize="sentences" enterKeyHint="enter" placeholder="What would you like to discuss? For example, a project you are interested in, your timing, or a question for us." />
      </div>
      <div className="hp" aria-hidden="true">
        <label htmlFor="f-web">Website</label>
        <input id="f-web" name="website" tabIndex={-1} autoComplete="off" />
      </div>
      {turnstileSiteKey ? (
        <div className="cf-turnstile" data-sitekey={turnstileSiteKey} data-action="enquiry" data-size="flexible" />
      ) : null}
      <button className="btn btn-primary" type="submit">
        Send enquiry <Arrow />
      </button>
      <div className="ok" role="status" />
    </form>
  );
}
