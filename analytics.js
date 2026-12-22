// Never load Google Analytics before consent or on previews.
(() => {
  if (!['socialeffect.am', 'www.socialeffect.am'].includes(location.hostname)) return;
  const id = 'G-XF81ND077W';
  const key = 'se-analytics-v1';
  const policy = 'https://policies.google.com/technologies/partner-sites';
  const bar = document.createElement('aside');
  bar.id = 'se-consent';
  const message = document.createElement('span');
  const privacy = document.createElement('a');
  privacy.href = policy;
  privacy.target = '_blank';
  privacy.rel = 'noopener noreferrer';
  const yes = document.createElement('button');
  const no = document.createElement('button');
  const settings = document.createElement('button');
  settings.id = 'se-privacy';
  const details = document.createElement('details');
  const summary = document.createElement('summary');
  const notice = document.createElement('p');
  details.append(summary,notice,privacy);
  bar.append(message,details,yes,no);
  document.body.append(bar,settings);
  function translate() {
    const hy = document.documentElement.lang === 'hy';
    settings.textContent = hy ? 'Թխուկների կարգավորումներ' : 'Cookie settings';
    bar.setAttribute('aria-label', settings.textContent);
    message.textContent = hy ? 'Ձեր համաձայնությամբ Google Analytics-ի թխուկներով չափում ենք այցելությունները, դրանց աղբյուրները և կապի կոճակների սեղմումները։ Ընտրությունը կարող եք փոխել էջի ներքեւում։' : 'May we use Google Analytics cookies to measure visits, traffic sources and contact clicks? Change your choice at the foot of any page.';
    summary.textContent = hy ? 'Գաղտնիության քաղաքականություն' : 'Privacy policy';
    notice.textContent = hy
      ? 'Social Effect-ը ձեր լեզվի և թխուկների ընտրությունը պահում է այս դիտարկիչում։ Եթե թույլատրեք, Google Analytics-ը կօգտագործի թխուկներ (180 օր՝ յուրաքանչյուր նոր այցից հետո) և կստանա էջի հասցեն, հղում տված կայքի անվանումը, սարքի մասին տվյալներ և սեղմումների մասին տեղեկություն։ Հարցման տեքստը չենք ուղարկում Google Analytics-ին։ Կարող եք հրաժարվել էջի ներքևում։ Հարցերի դեպքում գրեք social.effect.team@gmail.com հասցեին։'
      : 'Social Effect saves your language and cookie choices in this browser. With permission, Google Analytics uses browser identifiers in cookies set for 180 days from your latest visit. Google receives page paths, referring sites, device information and contact clicks so we can improve this site. We exclude enquiry text from Analytics. The contact preview stays in your browser until you open your email app. The partnerships form sends submissions through FormSubmit. Withdraw permission in Cookie settings below. Questions? Email social.effect.team@gmail.com.';
    privacy.textContent = hy ? 'Ինչպես է Google-ն օգտագործում տվյալները' : 'How Google uses data';
    yes.textContent = hy ? 'Թույլատրել' : 'Allow';
    no.textContent = hy ? 'Մերժել' : 'Decline';
  }
  translate();
  new MutationObserver(translate).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
  let enabled = false;
  function start() {
    if (enabled) return;
    enabled = true;
    window['ga-disable-'+id] = false;
    window.dataLayer = window.dataLayer || [];
    function tag(){ window.dataLayer.push(arguments); }
    tag('consent','default',{analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
    tag('js',new Date());
    let source = '';
    try { source = new URL(document.referrer).origin + '/'; } catch {}
    tag('config',id,{page_location:location.origin + location.pathname, page_referrer:source,
      allow_google_signals:false, allow_ad_personalization_signals:false, cookie_expires:15552000});
    const script = document.createElement('script');
    script.async = true;
    script.src = 'https://www.googletagmanager.com/gtag/js?id=' + id;
    document.head.append(script);
    document.addEventListener('click',event=>{
      const link = event.target.closest('a[href]');
      if (!link || !enabled) return;
      if (link.origin === location.origin && link.hash === '#brief') tag('event','brief_click');
      const channel = {'mailto:':'email','tel:':'phone'}[link.protocol] ||
        (['instagram.com','www.instagram.com'].includes(link.hostname) && link.pathname === '/social_effect_armenia/' ? 'instagram' : null);
      if (channel) tag('event','contact_click',{channel});
    });
  }
  function choose(choice) {
    try { localStorage.setItem(key,choice); } catch {}
    details.open = false;
    bar.hidden = true;
    if (choice === 'yes') return start();
    window['ga-disable-'+id] = true;
    for (const cookie of document.cookie.split(';')) {
      const name = cookie.split('=')[0].trim();
      if (/^_ga($|_)/.test(name)) for (const scope of ['', 'domain=socialeffect.am;']) {
        document.cookie = name + '=;path=/;max-age=0;' + scope;
      }
    }
    if (enabled) location.reload();
  }
  window.addEventListener('storage', event => {
    if ((event.key === key || event.key === null) && enabled && event.newValue !== 'yes') {
      window['ga-disable-'+id] = true;
      location.reload();
    }
  });
  yes.onclick = () => choose('yes');
  no.onclick = () => choose('no');
  settings.onclick = () => {bar.hidden=false; no.focus();};
  let choice;
  try { choice = localStorage.getItem(key); } catch {}
  bar.hidden = choice === 'yes' || choice === 'no';
  if (choice === 'yes') start();
})();
