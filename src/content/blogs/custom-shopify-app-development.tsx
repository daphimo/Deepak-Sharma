import ReferenceBlogArticle, { type ArticleMetadata } from '../blog-reference/ReferenceBlogArticle';

const data =   {
    "slug": "custom-shopify-app-development",
    "title": "When to Build a Custom Shopify App | Deepak Sharma",
    "h1": "When to build a custom Shopify app: use cases and tradeoffs",
    "description": "Learn when to build a custom Shopify app, when an existing app is the better fit, and how distribution, APIs, testing and maintenance shape the decision."
  } satisfies ArticleMetadata;

export default function CustomShopifyAppDevelopment() {
  return (
    <ReferenceBlogArticle data={data}>
      <>
    <header className={"hero [padding:45px_0_82px] [position:relative] max-[760px]:[padding:38px_0_48px]"}>
      {"\n"}
      <div className={"wrap hero-grid [width:min(var(--max),calc(100%_-_56px))] [margin:auto] max-[760px]:[width:calc(100%_-_32px)] [display:grid] [grid-template-columns:minmax(0,1.12fr)_minmax(0,.88fr)] [gap:55px] [align-items:center] max-[1050px]:[gap:30px] max-[760px]:[grid-template-columns:1fr] max-[760px]:[gap:28px]"}>
        {"\n"}
        <div className={"hero-copy"}>
          {"\n"}
          <h1>
            {"When to build a custom Shopify app: "}
            <em>
              {"use cases and tradeoffs"}
            </em>
          </h1>
          {"\n"}
          <p>
            {"When off-the-shelf apps do not fit your business, custom software can connect your systems, automate repetitive work and extend your Shopify store. Here is how I approach it as a full-stack developer."}
          </p>
          {"\n"}
          <div className={"author [display:flex] [align-items:center] [gap:12px] [margin-top:32px] max-[760px]:[margin-top:22px]"}>
            <span className={"author-mark [height:42px] [width:42px] [border:1px_solid_#444d38] [border-radius:50%] [color:var(--lime)] [background:var(--surface)] [display:grid] [place-items:center] [font-weight:750] [font-size:14px]"} aria-hidden={"true"}>
              {"DS"}
            </span>
            <div>
              <strong>
                {"Deepak Sharma"}
              </strong>
              <small>
                {"Freelance Full-Stack Developer"}
              </small>
            </div>
          </div>
          {"\n"}
        </div>
        {"\n"}
        <div className={"hero-art [min-width:0] [position:relative] [display:flex] [flex-direction:column] [align-items:center] [justify-content:center] max-[760px]:[max-width:520px] max-[760px]:[margin:auto] max-[760px]:[width:100%]"}>
          {"\n"}
          <div className={"art-glow [position:absolute] [width:100%] [height:75%] [border-radius:50%] [background:radial-gradient(ellipse,rgba(198,255,61,.13),transparent_72%)] [filter:blur(12px)]"} />
          {"\n"}
          <svg viewBox={"0 0 520 360"} fill={"none"} role={"img"} aria-label={"Animated app architecture: storefront and external tools connect through a custom Shopify app and a data service"}>
            {"\n"}
            <defs>
              {"\n"}
              <pattern id={"dots"} width={"19"} height={"19"} patternUnits={"userSpaceOnUse"}>
                <circle cx={"1"} cy={"1"} r={"1"} fill={"#C6FF3D"} opacity={".13"} />
              </pattern>
              {"\n"}
              <linearGradient id={"window-fill"} x1={"0"} y1={"0"} x2={"1"} y2={"1"}>
                <stop stopColor={"#2b3224"} />
                <stop offset={"1"} stopColor={"#191b18"} />
              </linearGradient>
              {"\n"}
            </defs>
            {"\n"}
            <rect x={"20"} y={"15"} width={"480"} height={"330"} rx={"24"} fill={"url(#dots)"} opacity={".7"} />
            {"\n"}
            <g className={"orbit-rotor [transform-origin:260px_180px] [animation:orbit_30s_linear_infinite]"}>
              <circle cx={"260"} cy={"180"} r={"154"} stroke={"#C6FF3D"} strokeOpacity={".24"} strokeDasharray={"3 9"} />
              <circle cx={"260"} cy={"26"} r={"4.5"} fill={"#C6FF3D"} />
              <circle cx={"260"} cy={"334"} r={"3"} fill={"#C6FF3D"} opacity={".5"} />
            </g>
            {"\n"}
            <circle cx={"260"} cy={"180"} r={"120"} stroke={"#C6FF3D"} strokeOpacity={".12"} />
            {"\n"}
            <g stroke={"#C6FF3D"} strokeWidth={"1.8"} strokeLinecap={"round"}>
              {"\n"}
              <path d={"M120 97H151Q162 97 162 109V136"} strokeOpacity={".18"} />
              {"\n"}
              <path className={"flow [stroke-dasharray:6_8] [animation:flow_1.8s_linear_infinite]"} d={"M120 97H151Q162 97 162 109V136"} />
              {"\n"}
              <path d={"M396 110H365Q354 110 354 122V146"} strokeOpacity={".18"} />
              {"\n"}
              <path className={"flow back [stroke-dasharray:6_8] [animation:flow_1.8s_linear_infinite]"} d={"M396 110H365Q354 110 354 122V146"} />
              {"\n"}
              <path d={"M260 266V286"} strokeOpacity={".18"} />
              <path className={"flow [stroke-dasharray:6_8] [animation:flow_1.8s_linear_infinite]"} d={"M260 266V286"} />
              {"\n"}
            </g>
            {"\n"}
            <g transform={"translate(15 58)"}>
              <g className={"module-float [animation:float_5.5s_ease-in-out_infinite]"}>
                {"\n"}
                <rect width={"110"} height={"80"} rx={"12"} fill={"#20231e"} stroke={"#596b37"} />
                {"\n"}
                <path d={"M15 22h80v25H15z"} fill={"#C6FF3D"} fillOpacity={".11"} />
                <path d={"M26 29h22v11H26zM54 30h31M54 36h24"} stroke={"#C6FF3D"} strokeWidth={"2.6"} strokeLinecap={"round"} />
                {"\n"}
                <text x={"55"} y={"65"} fill={"#d9ded2"} fontSize={"11"} textAnchor={"middle"} fontFamily={"system-ui"}>
                  {"Storefront"}
                </text>
                {"\n"}
              </g>
            </g>
            {"\n"}
            <g transform={"translate(395 70)"}>
              <g className={"module-float alt [animation:float_5.5s_ease-in-out_infinite]"}>
                {"\n"}
                <rect width={"110"} height={"80"} rx={"12"} fill={"#20231e"} stroke={"#596b37"} />
                {"\n"}
                <path d={"M27 24h22v22H27zM61 24h22v22H61zM49 35h12"} stroke={"#C6FF3D"} strokeWidth={"1.5"} strokeLinejoin={"round"} />
                {"\n"}
                <circle cx={"38"} cy={"35"} r={"3"} fill={"#C6FF3D"} />
                <circle cx={"72"} cy={"35"} r={"3"} fill={"#C6FF3D"} className={"signal [animation:pulse_2.5s_ease-in-out_infinite]"} />
                {"\n"}
                <text x={"55"} y={"65"} fill={"#d9ded2"} fontSize={"11"} textAnchor={"middle"} fontFamily={"system-ui"}>
                  {"ERP / CRM"}
                </text>
                {"\n"}
              </g>
            </g>
            {"\n"}
            <g className={"app-window [animation:float_6s_ease-in-out_infinite] [transform-origin:260px_185px]"}>
              {"\n"}
              <rect x={"132"} y={"117"} width={"256"} height={"150"} rx={"13"} fill={"url(#window-fill)"} stroke={"#64764a"} strokeWidth={"1.4"} />
              {"\n"}
              <path d={"M145 117H375Q388 117 388 130V145H132V130Q132 117 145 117Z"} fill={"#30372a"} />
              {"\n"}
              <circle cx={"150"} cy={"131"} r={"3.5"} fill={"#C6FF3D"} />
              <circle cx={"163"} cy={"131"} r={"3.5"} fill={"#8fae46"} />
              <circle cx={"176"} cy={"131"} r={"3.5"} fill={"#667a3c"} />
              {"\n"}
              <text x={"264"} y={"135"} fill={"#e5eadc"} fontSize={"10"} fontFamily={"system-ui"} textAnchor={"middle"}>
                {"custom-app / server"}
              </text>
              {"\n"}
              <rect x={"146"} y={"156"} width={"58"} height={"97"} rx={"6"} fill={"#171a15"} />
              {"\n"}
              <g fill={"#C6FF3D"}>
                <rect x={"155"} y={"166"} width={"8"} height={"8"} rx={"2"} opacity={".75"} />
                <rect x={"155"} y={"185"} width={"8"} height={"8"} rx={"2"} opacity={".35"} />
                <rect x={"155"} y={"204"} width={"8"} height={"8"} rx={"2"} opacity={".35"} />
                <rect x={"155"} y={"223"} width={"8"} height={"8"} rx={"2"} opacity={".35"} />
              </g>
              {"\n"}
              <g stroke={"#a5aaa0"} strokeWidth={"3"} strokeLinecap={"round"}>
                <path d={"M170 170h23M170 189h18M170 208h20M170 227h16"} />
              </g>
              {"\n"}
              <g fontFamily={"monospace"} fontSize={"10.5"}>
                {"\n"}
                <text x={"218"} y={"173"} fill={"#C6FF3D"}>
                  {"async function sync() {"}
                </text>
                {"\n"}
                <text x={"226"} y={"190"} fill={"#d6dccd"} className={"code-line [animation:codePulse_4s_ease-in-out_infinite]"}>
                  {"await verify(event);"}
                </text>
                {"\n"}
                <text x={"226"} y={"207"} fill={"#d6dccd"} className={"code-line [animation:codePulse_4s_ease-in-out_infinite]"}>
                  {"await update(data);"}
                </text>
                {"\n"}
                <text x={"226"} y={"224"} fill={"#C6FF3D"} className={"code-line [animation:codePulse_4s_ease-in-out_infinite]"}>
                  {"return { ok: true };"}
                </text>
                {"\n"}
                <text x={"218"} y={"240"} fill={"#C6FF3D"}>
                  {"}"}
                </text>
                <rect className={"caret [animation:blink_1.1s_steps(2,start)_infinite]"} x={"226"} y={"230"} width={"5"} height={"10"} fill={"#C6FF3D"} />
                {"\n"}
              </g>
              {"\n"}
            </g>
            {"\n"}
            <g transform={"translate(197 286)"}>
              {"\n"}
              <rect width={"126"} height={"54"} rx={"10"} fill={"#21271d"} stroke={"#596b37"} />
              {"\n"}
              <path d={"M20 16c0-3 14-3 14 0v16c0 3-14 3-14 0V16Zm0 0c0 3 14 3 14 0m-14 8c0 3 14 3 14 0"} stroke={"#C6FF3D"} strokeWidth={"1.5"} />
              {"\n"}
              <text x={"45"} y={"25"} fill={"#ecf0e7"} fontSize={"11"} fontFamily={"system-ui"}>
                {"Data & jobs"}
              </text>
              <text x={"45"} y={"39"} fill={"#a5aaa0"} fontSize={"9"} fontFamily={"system-ui"}>
                {"Sync / retries"}
              </text>
              {"\n"}
            </g>
            {"\n"}
            <circle className={"signal delayed [animation:pulse_2.5s_ease-in-out_infinite]"} cx={"260"} cy={"277"} r={"3.8"} fill={"#C6FF3D"} />
            <circle cx={"151"} cy={"97"} r={"3"} fill={"#C6FF3D"} className={"signal [animation:pulse_2.5s_ease-in-out_infinite]"} />
            <circle cx={"368"} cy={"110"} r={"3"} fill={"#C6FF3D"} className={"signal delayed [animation:pulse_2.5s_ease-in-out_infinite]"} />
            {"\n"}
          </svg>
          {"\n"}
          <div className={"hero-insights [display:grid] [grid-template-columns:repeat(3,minmax(0,1fr))] [gap:10px] [width:100%] [margin-top:8px] [position:relative] max-[760px]:[gap:7px]"}>
            <div className={"hero-insight [padding:13px_12px] [background:rgba(25,27,24,.85)] [border:1px_solid_rgba(198,255,61,.22)] [border-radius:11px] [min-height:72px] max-[760px]:[padding:11px_9px] max-[760px]:[min-height:84px] max-[420px]:[min-height:0]"}>
              <svg className={""} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.65"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
                <path d={"m8 6-6 6 6 6m8-12 6 6-6 6m-3-15-4 18"} />
              </svg>
              <strong>
                {"Custom logic"}
              </strong>
              <small>
                {"Built for real needs"}
              </small>
            </div>
            <div className={"hero-insight [padding:13px_12px] [background:rgba(25,27,24,.85)] [border:1px_solid_rgba(198,255,61,.22)] [border-radius:11px] [min-height:72px] max-[760px]:[padding:11px_9px] max-[760px]:[min-height:84px] max-[420px]:[min-height:0]"}>
              <svg className={""} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.65"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
                <path d={"M10 13a4 4 0 0 0 6 .4l4-4a4 4 0 0 0-6-6l-2 2m2 6a4 4 0 0 0-6-.4l-4 4a4 4 0 0 0 6 6l2-2"} />
              </svg>
              <strong>
                {"Connected systems"}
              </strong>
              <small>
                {"APIs & webhooks"}
              </small>
            </div>
            <div className={"hero-insight [padding:13px_12px] [background:rgba(25,27,24,.85)] [border:1px_solid_rgba(198,255,61,.22)] [border-radius:11px] [min-height:72px] max-[760px]:[padding:11px_9px] max-[760px]:[min-height:84px] max-[420px]:[min-height:0]"}>
              <svg className={""} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.65"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
                <path d={"M12 3 4 7v5c0 5 3.5 8 8 9 4.5-1 8-4 8-9V7l-8-4Z"} />
                <path d={"m8 12 2.5 2.5L16 9"} />
              </svg>
              <strong>
                {"Reliable builds"}
              </strong>
              <small>
                {"Testing & validation"}
              </small>
            </div>
          </div>
        </div>
      </div>
    </header>
    <main className={"article-shell [border-top:1px_solid_rgba(255,255,255,.045)] [padding:60px_0_90px] [background:linear-gradient(180deg,#151613,var(--bg)_300px)] max-[760px]:[padding:32px_0_62px]"}>
      {"\n"}
      <div className={"wrap article-layout [width:min(var(--max),calc(100%_-_56px))] [margin:auto] max-[760px]:[width:calc(100%_-_32px)] [display:grid] [grid-template-columns:250px_minmax(0,760px)] [gap:76px] [align-items:start] [justify-content:center] max-[1050px]:[grid-template-columns:210px_minmax(0,760px)] max-[1050px]:[gap:38px] max-[760px]:[display:block]"}>
        {"\n"}
        <aside className={"toc [position:sticky] [top:80px]  [border:1px_solid_var(--line)] [background:rgba(25,27,24,.9)] [backdrop-filter:blur(14px)] [border-radius:14px] [padding:20px_17px] [max-height:calc(100vh_-_56px)] [overflow:auto] [scrollbar-width:thin] [scrollbar-color:var(--line)_transparent] max-[760px]:[position:relative] max-[760px]:[top:auto] max-[760px]:[margin-bottom:36px] max-[760px]:[max-height:none]"}>
          <p className={"toc-head [font-size:12px] [font-weight:800] [letter-spacing:.1em] [text-transform:uppercase] [color:var(--muted)] [margin:0_0_14px]"}>
            {"On this page"}
          </p>
          <nav id={"toc-nav"} aria-label={"Article table of contents"}>
            <a href={"#short-answer"}>
              {"What is a custom app?"}
            </a>
            <a href={"#when-to-build"}>
              {"When you need one"}
            </a>
            <a href={"#app-types"}>
              {"What I can build"}
            </a>
            <a href={"#architecture"}>
              {"App architecture"}
            </a>
            <a href={"#comparison"}>
              {"Custom vs ready-made"}
            </a>
            <a href={"#development-process"}>
              {"Development process"}
            </a>
            <a href={"#developer-checklist"}>
              {"Developer checklist"}
            </a>
            <a href={"#success-metrics"}>
              {"Success metrics"}
            </a>
            <a href={"#use-cases"}>
              {"Practical use cases"}
            </a>
            <a href={"#faq"}>
              {"FAQs"}
            </a>
          </nav>
          <div className={"toc-note [margin-top:18px] [padding-top:15px] [border-top:1px_solid_var(--line)] [font-size:12px] [color:var(--muted)] max-[760px]:[display:none]"}>
            {"A practical guide for Shopify merchants, developers and ecommerce teams."}
            <div className={"reading-track [height:3px] [background:var(--line)] [border-radius:9px] [overflow:hidden] [margin-top:12px]"} aria-hidden={"true"}>
              <div className={"reading-fill [height:100%] [width:0] [background:var(--lime)] [transition:width_.12s_linear]"} />
            </div>
          </div>
        </aside>
        {"\n"}
        <article className={"article [min-width:0]"}>
          {"\n"}
          <section className={"article-section reveal [padding:0_0_52px] [margin:0_0_52px] [border-bottom:1px_solid_var(--line)] [scroll-margin-top:16px] max-[760px]:[padding-bottom:38px] max-[760px]:[margin-bottom:38px]"} id={"short-answer"}>
            {"\n"}
            <h2>
              {"What is custom Shopify app development?"}
            </h2>
            {"\n"}
            <p className={"lead [font-size:19px] [line-height:1.7]"}>
              {"Custom Shopify app development is the process of building software that extends a store beyond its standard capabilities or connects it with the systems a business already uses."}
            </p>
            {"\n"}
            <p>
              {"An app can be a small internal tool that eliminates a repetitive task, an integration that keeps orders and inventory in sync, or a complete product designed for multiple merchants. Depending on the requirement, it can use Shopify APIs, webhooks, Functions and supported app extensions."}
            </p>
            {"\n"}
            <p>
              {"I look at the complete workflow—from the merchant-facing interface to the backend, database, business logic and deployment—not just the feature that appears on the storefront."}
            </p>
            {"\n"}
            <div className={"callout [margin:26px_0_0] [padding:21px_22px] [border:1px_solid_rgba(198,255,61,.22)] [background:linear-gradient(120deg,rgba(198,255,61,.09),rgba(198,255,61,.025))] [border-radius:12px] [display:flex] [gap:15px] [align-items:flex-start] max-[420px]:[padding:16px]"}>
              <svg className={""} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.65"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
                <rect x={"3"} y={"4"} width={"18"} height={"16"} rx={"2"} />
                <path d={"m7 9 3 3-3 3m6 0h4"} />
              </svg>
              <p>
                <strong>
                  {"My approach:"}
                </strong>
                {" start with the business problem, choose the simplest reliable implementation, and build a custom app only when it offers a meaningful advantage."}
              </p>
            </div>
            {"\n"}
          </section>
          {"\n"}
          <section className={"article-section reveal [padding:0_0_52px] [margin:0_0_52px] [border-bottom:1px_solid_var(--line)] [scroll-margin-top:16px] max-[760px]:[padding-bottom:38px] max-[760px]:[margin-bottom:38px]"} id={"when-to-build"}>
            {"\n"}
            <h2>
              {"When do you really need a custom Shopify app?"}
            </h2>
            {"\n"}
            <p>
              {"An existing Shopify app is often the right answer for a standard requirement. Here are the situations where I would consider a custom build instead."}
            </p>
            {"\n"}
            <div className={"problem-grid [display:grid] [grid-template-columns:1fr_1fr] [gap:1px] [border:1px_solid_var(--line)] [border-radius:13px] [overflow:hidden] [background:var(--line)] [margin:24px_0]"}>
              <div className={"problem [padding:19px] [background:var(--surface)] [display:flex] [align-items:flex-start] [gap:12px] max-[760px]:[padding:14px] max-[760px]:[gap:9px]"}>
                <svg className={""} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.65"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
                  <rect x={"3"} y={"3"} width={"7"} height={"7"} rx={"1.5"} />
                  <rect x={"14"} y={"3"} width={"7"} height={"7"} rx={"1.5"} />
                  <rect x={"3"} y={"14"} width={"7"} height={"7"} rx={"1.5"} />
                  <rect x={"14"} y={"14"} width={"7"} height={"7"} rx={"1.5"} />
                </svg>
                <div>
                  <strong>
                    {"Overlapping paid apps"}
                  </strong>
                  <p>
                    {"Multiple subscriptions are solving different parts of the same workflow."}
                  </p>
                </div>
              </div>
              <div className={"problem [padding:19px] [background:var(--surface)] [display:flex] [align-items:flex-start] [gap:12px] max-[760px]:[padding:14px] max-[760px]:[gap:9px]"}>
                <svg className={""} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.65"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
                  <path d={"M20 7v5h-5M4 17v-5h5M5 10a7 7 0 0 1 12-4l3 6M19 14a7 7 0 0 1-12 4l-3-6"} />
                </svg>
                <div>
                  <strong>
                    {"Manual data entry"}
                  </strong>
                  <p>
                    {"Orders, stock or customer data must be copied between systems."}
                  </p>
                </div>
              </div>
              <div className={"problem [padding:19px] [background:var(--surface)] [display:flex] [align-items:flex-start] [gap:12px] max-[760px]:[padding:14px] max-[760px]:[gap:9px]"}>
                <svg className={""} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.65"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
                  <path d={"m13 2-9 12h7l-1 8 10-12h-7l1-8Z"} />
                </svg>
                <div>
                  <strong>
                    {"Unique business rules"}
                  </strong>
                  <p>
                    {"Your discounts, pricing or shipping logic requires more flexibility."}
                  </p>
                </div>
              </div>
              <div className={"problem [padding:19px] [background:var(--surface)] [display:flex] [align-items:flex-start] [gap:12px] max-[760px]:[padding:14px] max-[760px]:[gap:9px]"}>
                <svg className={""} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.65"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
                  <path d={"M4 4v16h16M8 15l4-4 3 3 5-6"} />
                </svg>
                <div>
                  <strong>
                    {"Storefront overhead"}
                  </strong>
                  <p>
                    {"Overlapping storefront scripts create performance or compatibility issues."}
                  </p>
                </div>
              </div>
              <div className={"problem [padding:19px] [background:var(--surface)] [display:flex] [align-items:flex-start] [gap:12px] max-[760px]:[padding:14px] max-[760px]:[gap:9px]"}>
                <svg className={""} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.65"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
                  <path d={"M10 13a4 4 0 0 0 6 .4l4-4a4 4 0 0 0-6-6l-2 2m2 6a4 4 0 0 0-6-.4l-4 4a4 4 0 0 0 6 6l2-2"} />
                </svg>
                <div>
                  <strong>
                    {"Complex integrations"}
                  </strong>
                  <p>
                    {"Your ERP, CRM or warehouse needs dependable two-way data exchange."}
                  </p>
                </div>
              </div>
              <div className={"problem [padding:19px] [background:var(--surface)] [display:flex] [align-items:flex-start] [gap:12px] max-[760px]:[padding:14px] max-[760px]:[gap:9px]"}>
                <svg className={""} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.65"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
                  <circle cx={"10"} cy={"8"} r={"4"} />
                  <path d={"M3 21v-2a7 7 0 0 1 14 0v2m2-14a3 3 0 0 1 0 6m0 3c2 0 3 2 3 5"} />
                </svg>
                <div>
                  <strong>
                    {"A product idea"}
                  </strong>
                  <p>
                    {"You want to build an app that serves multiple Shopify merchants."}
                  </p>
                </div>
              </div>
            </div>
            <p>
              {"Before replacing an app, I review what it already does well, the features that are genuinely missing and the total cost of operating custom software."}
            </p>
            {"\n"}
          </section>
          {"\n"}
          <section className={"article-section reveal [padding:0_0_52px] [margin:0_0_52px] [border-bottom:1px_solid_var(--line)] [scroll-margin-top:16px] max-[760px]:[padding-bottom:38px] max-[760px]:[margin-bottom:38px]"} id={"app-types"}>
            {"\n"}
            <h2>
              {"Types of Shopify apps and features I can build"}
            </h2>
            {"\n"}
            <p>
              {"Not every requirement needs a standalone application. I choose an approach based on distribution, store capabilities, user experience and the systems involved."}
            </p>
            {"\n"}
            <div className={"feature-grid [display:grid] [grid-template-columns:repeat(2,minmax(0,1fr))] [gap:13px] [margin-top:23px] max-[760px]:[gap:9px]"}>
              <div className={"feature-card [border:1px_solid_var(--line)] [border-radius:12px] [padding:22px] [background:var(--surface)] [min-width:0] [transition:border-color_.2s,transform_.2s] hover:[border-color:#66784a] hover:[transform:translateY(-2px)] max-[760px]:[padding:16px]"}>
                <span className={"feature-icon"}>
                  <svg className={""} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.65"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
                    <rect x={"3"} y={"4"} width={"18"} height={"16"} rx={"2"} />
                    <path d={"m7 9 3 3-3 3m6 0h4"} />
                  </svg>
                </span>
                <h3>
                  {"Store-specific apps"}
                </h3>
                <p>
                  {"Internal tools and automations for managing orders, products, inventory, workflows and admin operations."}
                </p>
              </div>
              <div className={"feature-card [border:1px_solid_var(--line)] [border-radius:12px] [padding:22px] [background:var(--surface)] [min-width:0] [transition:border-color_.2s,transform_.2s] hover:[border-color:#66784a] hover:[transform:translateY(-2px)] max-[760px]:[padding:16px]"}>
                <span className={"feature-icon"}>
                  <svg className={""} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.65"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
                    <circle cx={"10"} cy={"8"} r={"4"} />
                    <path d={"M3 21v-2a7 7 0 0 1 14 0v2m2-14a3 3 0 0 1 0 6m0 3c2 0 3 2 3 5"} />
                  </svg>
                </span>
                <h3>
                  {"Public Shopify apps"}
                </h3>
                <p>
                  {"Multi-merchant app architecture, onboarding, account isolation, billing, support and preparation for relevant review requirements."}
                </p>
              </div>
              <div className={"feature-card [border:1px_solid_var(--line)] [border-radius:12px] [padding:22px] [background:var(--surface)] [min-width:0] [transition:border-color_.2s,transform_.2s] hover:[border-color:#66784a] hover:[transform:translateY(-2px)] max-[760px]:[padding:16px]"}>
                <span className={"feature-icon"}>
                  <svg className={""} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.65"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
                    <path d={"m13 2-9 12h7l-1 8 10-12h-7l1-8Z"} />
                  </svg>
                </span>
                <h3>
                  {"Shopify Functions"}
                </h3>
                <p>
                  {"Custom commerce logic such as discounts or eligible delivery and payment customizations, where supported by the store’s plan and app model."}
                </p>
              </div>
              <div className={"feature-card [border:1px_solid_var(--line)] [border-radius:12px] [padding:22px] [background:var(--surface)] [min-width:0] [transition:border-color_.2s,transform_.2s] hover:[border-color:#66784a] hover:[transform:translateY(-2px)] max-[760px]:[padding:16px]"}>
                <span className={"feature-icon"}>
                  <svg className={""} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.65"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
                    <rect x={"3"} y={"4"} width={"18"} height={"16"} rx={"2"} />
                    <path d={"M3 9h18M9 9v11"} />
                  </svg>
                </span>
                <h3>
                  {"Checkout & theme extensions"}
                </h3>
                <p>
                  {"Extend supported checkout surfaces, build theme app blocks and enhance the storefront without unnecessary modifications to theme code."}
                </p>
              </div>
              <div className={"feature-card [border:1px_solid_var(--line)] [border-radius:12px] [padding:22px] [background:var(--surface)] [min-width:0] [transition:border-color_.2s,transform_.2s] hover:[border-color:#66784a] hover:[transform:translateY(-2px)] max-[760px]:[padding:16px]"}>
                <span className={"feature-icon"}>
                  <svg className={""} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.65"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
                    <path d={"M10 13a4 4 0 0 0 6 .4l4-4a4 4 0 0 0-6-6l-2 2m2 6a4 4 0 0 0-6-.4l-4 4a4 4 0 0 0 6 6l2-2"} />
                  </svg>
                </span>
                <h3>
                  {"API & system integrations"}
                </h3>
                <p>
                  {"Connect Shopify with ERP, CRM, PIM, warehouse, POS or accounting systems using appropriate APIs, webhooks and sync jobs."}
                </p>
              </div>
              <div className={"feature-card [border:1px_solid_var(--line)] [border-radius:12px] [padding:22px] [background:var(--surface)] [min-width:0] [transition:border-color_.2s,transform_.2s] hover:[border-color:#66784a] hover:[transform:translateY(-2px)] max-[760px]:[padding:16px]"}>
                <span className={"feature-icon"}>
                  <svg className={""} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.65"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
                    <path d={"M12 3 4 7v5c0 5 3.5 8 8 9 4.5-1 8-4 8-9V7l-8-4Z"} />
                    <path d={"m8 12 2.5 2.5L16 9"} />
                  </svg>
                </span>
                <h3>
                  {"App maintenance & support"}
                </h3>
                <p>
                  {"Monitor errors, handle API version changes, address bugs, improve reliability and evolve the app as requirements change."}
                </p>
              </div>
            </div>
          </section>
          {"\n"}
          <section className={"article-section reveal [padding:0_0_52px] [margin:0_0_52px] [border-bottom:1px_solid_var(--line)] [scroll-margin-top:16px] max-[760px]:[padding-bottom:38px] max-[760px]:[margin-bottom:38px]"} id={"architecture"}>
            {"\n"}
            <h2>
              {"How a custom Shopify app fits together"}
            </h2>
            {"\n"}
            <p>
              {"The difficult part of app development is often coordinating data, permissions and failure handling across systems. This is an example of an architecture I would evaluate for an integration-driven app."}
            </p>
            {"\n"}
            <figure className={"diagram [background:radial-gradient(ellipse_at_50%_35%,rgba(198,255,61,.07),transparent_65%),var(--surface)] [border:1px_solid_var(--line)] [border-radius:14px] [padding:20px] [margin:24px_0] max-[760px]:[padding:10px]"}>
              {"\n"}
              <svg className={"diagram-desktop"} viewBox={"0 0 680 300"} role={"img"} aria-labelledby={"diagram-title diagram-desc"} fill={"none"}>
                {"\n"}
                <title id={"diagram-title"}>
                  {"Example architecture for a custom Shopify integration"}
                </title>
                <desc id={"diagram-desc"}>
                  {"Shopify sends API requests and webhooks to a custom app backend, which exchanges data with external systems and uses a database and job queue for reliable processing."}
                </desc>
                {"\n"}
                <defs>
                  <marker id={"arrow-end"} markerWidth={"7"} markerHeight={"7"} refX={"6"} refY={"3.5"} orient={"auto"}>
                    <path d={"M0 0 7 3.5 0 7Z"} fill={"#C6FF3D"} />
                  </marker>
                </defs>
                {"\n"}
                <g stroke={"#C6FF3D"} strokeWidth={"1.8"} strokeOpacity={".42"}>
                  {"\n"}
                  <path d={"M198 101h58"} markerEnd={"url(#arrow-end)"} />
                  <path d={"M256 132h-58"} markerEnd={"url(#arrow-end)"} />
                  {"\n"}
                  <path d={"M424 101h58"} markerEnd={"url(#arrow-end)"} />
                  <path d={"M482 132h-58"} markerEnd={"url(#arrow-end)"} />
                  {"\n"}
                  <path d={"M340 158v52"} markerEnd={"url(#arrow-end)"} />
                  {"\n"}
                </g>
                <g className={"flow [stroke-dasharray:6_8] [animation:flow_1.8s_linear_infinite]"} stroke={"#C6FF3D"} strokeWidth={"1.6"}>
                  <path d={"M201 101h49M429 101h48M340 162v43"} />
                </g>
                {"\n"}
                <g fontFamily={"system-ui"} textAnchor={"middle"}>
                  {"\n"}
                  <g>
                    <rect x={"12"} y={"70"} width={"186"} height={"88"} rx={"11"} fill={"#20231e"} stroke={"#454e39"} />
                    <text x={"105"} y={"104"} fill={"#f7f8f4"} fontSize={"18"} fontWeight={"700"}>
                      {"Shopify"}
                    </text>
                    <text x={"105"} y={"127"} fill={"#a5aaa0"} fontSize={"12"}>
                      {"Admin · Storefront"}
                    </text>
                  </g>
                  {"\n"}
                  <g>
                    <rect x={"256"} y={"70"} width={"168"} height={"88"} rx={"11"} fill={"#292f21"} stroke={"#C6FF3D"} strokeOpacity={".7"} />
                    <path d={"m320 87-7 6 7 6m40-12 7 6-7 6m-12-15-10 18"} stroke={"#C6FF3D"} strokeWidth={"2"} strokeLinecap={"round"} />
                    <text x={"340"} y={"124"} fill={"#f7f8f4"} fontSize={"17"} fontWeight={"700"}>
                      {"App backend"}
                    </text>
                    <text x={"340"} y={"142"} fill={"#a5aaa0"} fontSize={"11"}>
                      {"Logic · Authentication"}
                    </text>
                  </g>
                  {"\n"}
                  <g>
                    <rect x={"482"} y={"70"} width={"186"} height={"88"} rx={"11"} fill={"#20231e"} stroke={"#454e39"} />
                    <text x={"575"} y={"104"} fill={"#f7f8f4"} fontSize={"16"} fontWeight={"700"}>
                      {"External systems"}
                    </text>
                    <text x={"575"} y={"127"} fill={"#a5aaa0"} fontSize={"12"}>
                      {"ERP · CRM · Warehouse"}
                    </text>
                  </g>
                  {"\n"}
                  <text x={"227"} y={"88"} fill={"#a5aaa0"} fontSize={"10"}>
                    {"API"}
                  </text>
                  <text x={"227"} y={"148"} fill={"#a5aaa0"} fontSize={"10"}>
                    {"Events"}
                  </text>
                  <text x={"453"} y={"88"} fill={"#a5aaa0"} fontSize={"10"}>
                    {"Sync"}
                  </text>
                  <text x={"453"} y={"148"} fill={"#a5aaa0"} fontSize={"10"}>
                    {"Updates"}
                  </text>
                  {"\n"}
                  <g>
                    <rect x={"240"} y={"210"} width={"200"} height={"69"} rx={"11"} fill={"#20231e"} stroke={"#454e39"} />
                    <text x={"340"} y={"237"} fill={"#f7f8f4"} fontSize={"16"} fontWeight={"700"}>
                      {"Database & jobs"}
                    </text>
                    <text x={"340"} y={"257"} fill={"#a5aaa0"} fontSize={"12"}>
                      {"State · Retry · Reconcile"}
                    </text>
                  </g>
                  {"\n"}
                </g>
              </svg>
              {"\n"}
              <svg className={"diagram-mobile"} viewBox={"0 0 320 312"} role={"img"} aria-label={"Shopify and external systems connect to the custom app backend, which uses a database and job queue."} fill={"none"}>
                {"\n"}
                <g fontFamily={"system-ui"} textAnchor={"middle"}>
                  {"\n"}
                  <rect x={"6"} y={"10"} width={"146"} height={"68"} rx={"10"} fill={"#20231e"} stroke={"#454e39"} />
                  {"\n"}
                  <text x={"79"} y={"38"} fill={"#f7f8f4"} fontSize={"15"} fontWeight={"700"}>
                    {"Shopify"}
                  </text>
                  <text x={"79"} y={"57"} fill={"#a5aaa0"} fontSize={"11"}>
                    {"Admin · Storefront"}
                  </text>
                  {"\n"}
                  <rect x={"168"} y={"10"} width={"146"} height={"68"} rx={"10"} fill={"#20231e"} stroke={"#454e39"} />
                  <text x={"241"} y={"38"} fill={"#f7f8f4"} fontSize={"14"} fontWeight={"700"}>
                    {"External systems"}
                  </text>
                  <text x={"241"} y={"57"} fill={"#a5aaa0"} fontSize={"11"}>
                    {"ERP · CRM · Warehouse"}
                  </text>
                  {"\n"}
                  <path d={"M79 78v43h81m81-43v43h-81v20"} stroke={"#C6FF3D"} strokeOpacity={".35"} strokeWidth={"1.8"} />
                  {"\n"}
                  <path className={"flow [stroke-dasharray:6_8] [animation:flow_1.8s_linear_infinite]"} d={"M79 78v43h81v20m81-63v43h-81"} stroke={"#C6FF3D"} strokeWidth={"1.8"} />
                  {"\n"}
                  <text x={"92"} y={"101"} fill={"#a5aaa0"} fontSize={"10"} textAnchor={"start"}>
                    {"API / events"}
                  </text>
                  <text x={"228"} y={"101"} fill={"#a5aaa0"} fontSize={"10"} textAnchor={"end"}>
                    {"Sync"}
                  </text>
                  {"\n"}
                  <rect x={"76"} y={"141"} width={"168"} height={"72"} rx={"10"} fill={"#292f21"} stroke={"#C6FF3D"} strokeOpacity={".7"} />
                  {"\n"}
                  <text x={"160"} y={"170"} fill={"#f7f8f4"} fontSize={"16"} fontWeight={"700"}>
                    {"App backend"}
                  </text>
                  <text x={"160"} y={"190"} fill={"#a5aaa0"} fontSize={"12"}>
                    {"Logic · Authentication"}
                  </text>
                  {"\n"}
                  <path d={"M160 213v28"} stroke={"#C6FF3D"} strokeOpacity={".35"} strokeWidth={"2"} />
                  <path className={"flow [stroke-dasharray:6_8] [animation:flow_1.8s_linear_infinite]"} d={"M160 213v28"} stroke={"#C6FF3D"} strokeWidth={"2"} />
                  {"\n"}
                  <rect x={"76"} y={"241"} width={"168"} height={"65"} rx={"10"} fill={"#20231e"} stroke={"#454e39"} />
                  <text x={"160"} y={"267"} fill={"#f7f8f4"} fontSize={"15"} fontWeight={"700"}>
                    {"Database & jobs"}
                  </text>
                  <text x={"160"} y={"287"} fill={"#a5aaa0"} fontSize={"12"}>
                    {"State · Retry · Reconcile"}
                  </text>
                  {"\n"}
                </g>
              </svg>
              <figcaption>
                {"Example data flow: the app coordinates business logic, external systems and durable background processing."}
              </figcaption>
              {"\n"}
            </figure>
            {"\n"}
            <div className={"architecture-notes [display:grid] [grid-template-columns:1fr_1fr] [gap:20px] [margin:24px_0_0] max-[420px]:[grid-template-columns:1fr] max-[420px]:[gap:15px]"}>
              {"\n"}
              <div>
                <h3>
                  {"Merchant experience"}
                </h3>
                <p>
                  {"Clear admin screens for configuration, status, errors and manual recovery."}
                </p>
              </div>
              {"\n"}
              <div>
                <h3>
                  {"Backend and APIs"}
                </h3>
                <p>
                  {"Server-side business rules, scoped access, validation and integration boundaries."}
                </p>
              </div>
              {"\n"}
              <div>
                <h3>
                  {"Background jobs"}
                </h3>
                <p>
                  {"Queue time-consuming sync work, retry safely and avoid duplicate processing."}
                </p>
              </div>
              {"\n"}
              <div>
                <h3>
                  {"Data and observability"}
                </h3>
                <p>
                  {"Store only required data, track failures and reconcile records between systems."}
                </p>
              </div>
              {"\n"}
            </div>
          </section>
          {"\n"}
          <section className={"article-section reveal [padding:0_0_52px] [margin:0_0_52px] [border-bottom:1px_solid_var(--line)] [scroll-margin-top:16px] max-[760px]:[padding-bottom:38px] max-[760px]:[margin-bottom:38px]"} id={"comparison"}>
            {"\n"}
            <h2>
              {"Custom Shopify app vs App Store app"}
            </h2>
            {"\n"}
            <p>
              {"There is no universal winner. Compare the full requirements and long-term cost before deciding whether to build or buy."}
            </p>
            {"\n"}
            <div className={"table-wrap [margin:24px_0] [border:1px_solid_var(--line)] [border-radius:12px] [overflow:hidden]"}>
              <table className={"data-table [width:100%] [border-collapse:collapse] [font-size:14px] [table-layout:fixed] max-[760px]:[font-size:12px]"}>
                <thead>
                  <tr>
                    <th scope={"col"}>
                      {"Factor"}
                    </th>
                    <th scope={"col"}>
                      {"App Store app"}
                    </th>
                    <th scope={"col"}>
                      {"Custom app"}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>
                      {"Best fit"}
                    </td>
                    <td>
                      {"Common commerce workflows"}
                    </td>
                    <td>
                      {"Specific requirements and integrations"}
                    </td>
                  </tr>
                  <tr>
                    <td>
                      {"Cost"}
                    </td>
                    <td>
                      {"Subscription, usage or other vendor fees"}
                    </td>
                    <td>
                      {"Development, hosting and ongoing maintenance"}
                    </td>
                  </tr>
                  <tr>
                    <td>
                      {"Flexibility"}
                    </td>
                    <td>
                      {"Configuration within vendor features"}
                    </td>
                    <td>
                      {"Custom rules within supported platform limits"}
                    </td>
                  </tr>
                  <tr>
                    <td>
                      {"Performance"}
                    </td>
                    <td>
                      {"Depends on the app and its implementation"}
                    </td>
                    <td>
                      {"Can be optimized for the specific workflow"}
                    </td>
                  </tr>
                  <tr>
                    <td>
                      {"Data handling"}
                    </td>
                    <td>
                      {"Depends on the vendor and its policies"}
                    </td>
                    <td>
                      {"Define storage, access and retention deliberately"}
                    </td>
                  </tr>
                  <tr>
                    <td>
                      {"Maintenance"}
                    </td>
                    <td>
                      {"Vendor manages much of the app"}
                    </td>
                    <td>
                      {"Requires assigned ownership and support"}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            {"\n"}
            <div className={"callout [margin:26px_0_0] [padding:21px_22px] [border:1px_solid_rgba(198,255,61,.22)] [background:linear-gradient(120deg,rgba(198,255,61,.09),rgba(198,255,61,.025))] [border-radius:12px] [display:flex] [gap:15px] [align-items:flex-start] max-[420px]:[padding:16px]"}>
              <svg className={""} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.65"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
                <path d={"m5 12 4 4L19 6"} />
              </svg>
              <p>
                <strong>
                  {"My recommendation:"}
                </strong>
                {" use an existing app if it solves the problem reliably. Build custom when the extra control, integration depth or business value justifies the investment."}
              </p>
            </div>
            {"\n"}
            <p style={{"marginTop":"18px"}}>
              {"Choose the app distribution model before implementation. Shopify recommends custom distribution for a specific merchant and public distribution for apps intended for multiple merchants. The choice cannot be changed later; public distribution requires Shopify review. See "}
              <a href={"https://shopify.dev/docs/apps/launch/distribution"} target={"_blank"} rel={"noopener noreferrer"}>
                {"Shopify's current app distribution requirements"}
              </a>
              {" and verify API, plan and review requirements against the intended app."}
            </p>
            {"\n"}
          </section>
          {"\n"}
          <section className={"article-section reveal [padding:0_0_52px] [margin:0_0_52px] [border-bottom:1px_solid_var(--line)] [scroll-margin-top:16px] max-[760px]:[padding-bottom:38px] max-[760px]:[margin-bottom:38px]"} id={"development-process"}>
            {"\n"}
            <h2>
              {"My Shopify app development process"}
            </h2>
            {"\n"}
            <p>
              {"I prefer a staged build with clear requirements, regular demonstrations and time for validation. Each stage reduces uncertainty before the app is used in production."}
            </p>
            {"\n"}
            <div className={"steps [margin:25px_0_0] [position:relative] [display:grid] [gap:20px] before:[content:\"\"] before:[position:absolute] before:[left:20px] before:[top:20px] before:[bottom:20px] before:[width:1px] before:[background:linear-gradient(var(--lime),var(--line))]"}>
              <div className={"step [display:grid] [grid-template-columns:42px_1fr] [gap:17px] [position:relative] [align-items:start] max-[420px]:[gap:12px]"}>
                <span className={"step-mark [margin-top:0] [transform:translateY(15px)] [width:42px] [height:42px] [background:var(--surface2)] [border:1px_solid_rgba(198,255,61,.3)] [border-radius:50%] [color:var(--lime)] [display:grid] [place-items:center]"}>
                  <svg className={""} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.65"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
                    <path d={"M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01"} />
                  </svg>
                </span>
                <div className={"step-body [border:1px_solid_var(--line)] [border-radius:12px] [padding:17px_19px] [background:var(--surface)] max-[420px]:[padding:14px]"}>
                  <h3>
                    {"Discovery and feasibility"}
                  </h3>
                  <p>
                    {"Map the existing workflow, user roles, required data and failure scenarios. Confirm that a custom app is the right solution."}
                  </p>
                  <small>
                    {"Requirements · Scope · Acceptance criteria"}
                  </small>
                </div>
              </div>
              <div className={"step [display:grid] [grid-template-columns:42px_1fr] [gap:17px] [position:relative] [align-items:start] max-[420px]:[gap:12px]"}>
                <span className={"step-mark [margin-top:0] [transform:translateY(15px)] [width:42px] [height:42px] [background:var(--surface2)] [border:1px_solid_rgba(198,255,61,.3)] [border-radius:50%] [color:var(--lime)] [display:grid] [place-items:center]"}>
                  <svg className={""} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.65"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
                    <path d={"M10 13a4 4 0 0 0 6 .4l4-4a4 4 0 0 0-6-6l-2 2m2 6a4 4 0 0 0-6-.4l-4 4a4 4 0 0 0 6 6l2-2"} />
                  </svg>
                </span>
                <div className={"step-body [border:1px_solid_var(--line)] [border-radius:12px] [padding:17px_19px] [background:var(--surface)] max-[420px]:[padding:14px]"}>
                  <h3>
                    {"Architecture and estimate"}
                  </h3>
                  <p>
                    {"Select the app distribution model, APIs and extensions; plan authentication, storage, hosting and integration boundaries."}
                  </p>
                  <small>
                    {"Data flow · Permissions · Estimate"}
                  </small>
                </div>
              </div>
              <div className={"step [display:grid] [grid-template-columns:42px_1fr] [gap:17px] [position:relative] [align-items:start] max-[420px]:[gap:12px]"}>
                <span className={"step-mark [margin-top:0] [transform:translateY(15px)] [width:42px] [height:42px] [background:var(--surface2)] [border:1px_solid_rgba(198,255,61,.3)] [border-radius:50%] [color:var(--lime)] [display:grid] [place-items:center]"}>
                  <svg className={""} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.65"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
                    <rect x={"3"} y={"4"} width={"18"} height={"16"} rx={"2"} />
                    <path d={"M3 9h18M9 9v11"} />
                  </svg>
                </span>
                <div className={"step-body [border:1px_solid_var(--line)] [border-radius:12px] [padding:17px_19px] [background:var(--surface)] max-[420px]:[padding:14px]"}>
                  <h3>
                    {"Interface and user experience"}
                  </h3>
                  <p>
                    {"Design admin screens and merchant interactions around the people who will operate the app every day."}
                  </p>
                  <small>
                    {"UI flows · Validation · Feedback"}
                  </small>
                </div>
              </div>
              <div className={"step [display:grid] [grid-template-columns:42px_1fr] [gap:17px] [position:relative] [align-items:start] max-[420px]:[gap:12px]"}>
                <span className={"step-mark [margin-top:0] [transform:translateY(15px)] [width:42px] [height:42px] [background:var(--surface2)] [border:1px_solid_rgba(198,255,61,.3)] [border-radius:50%] [color:var(--lime)] [display:grid] [place-items:center]"}>
                  <svg className={""} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.65"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
                    <path d={"m8 6-6 6 6 6m8-12 6 6-6 6m-3-15-4 18"} />
                  </svg>
                </span>
                <div className={"step-body [border:1px_solid_var(--line)] [border-radius:12px] [padding:17px_19px] [background:var(--surface)] max-[420px]:[padding:14px]"}>
                  <h3>
                    {"Full-stack implementation"}
                  </h3>
                  <p>
                    {"Build the interface, backend logic, integrations and background tasks in manageable increments with demonstrations."}
                  </p>
                  <small>
                    {"Frontend · Backend · Integrations"}
                  </small>
                </div>
              </div>
              <div className={"step [display:grid] [grid-template-columns:42px_1fr] [gap:17px] [position:relative] [align-items:start] max-[420px]:[gap:12px]"}>
                <span className={"step-mark [margin-top:0] [transform:translateY(15px)] [width:42px] [height:42px] [background:var(--surface2)] [border:1px_solid_rgba(198,255,61,.3)] [border-radius:50%] [color:var(--lime)] [display:grid] [place-items:center]"}>
                  <svg className={""} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.65"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
                    <path d={"M12 3 4 7v5c0 5 3.5 8 8 9 4.5-1 8-4 8-9V7l-8-4Z"} />
                    <path d={"m8 12 2.5 2.5L16 9"} />
                  </svg>
                </span>
                <div className={"step-body [border:1px_solid_var(--line)] [border-radius:12px] [padding:17px_19px] [background:var(--surface)] max-[420px]:[padding:14px]"}>
                  <h3>
                    {"Testing and release readiness"}
                  </h3>
                  <p>
                    {"Test on a development store, review edge cases, permissions, retries, app conflicts and relevant performance concerns."}
                  </p>
                  <small>
                    {"QA · UAT · Error handling"}
                  </small>
                </div>
              </div>
              <div className={"step [display:grid] [grid-template-columns:42px_1fr] [gap:17px] [position:relative] [align-items:start] max-[420px]:[gap:12px]"}>
                <span className={"step-mark [margin-top:0] [transform:translateY(15px)] [width:42px] [height:42px] [background:var(--surface2)] [border:1px_solid_rgba(198,255,61,.3)] [border-radius:50%] [color:var(--lime)] [display:grid] [place-items:center]"}>
                  <svg className={""} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.65"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
                    <path d={"M20 7v5h-5M4 17v-5h5M5 10a7 7 0 0 1 12-4l3 6M19 14a7 7 0 0 1-12 4l-3-6"} />
                  </svg>
                </span>
                <div className={"step-body [border:1px_solid_var(--line)] [border-radius:12px] [padding:17px_19px] [background:var(--surface)] max-[420px]:[padding:14px]"}>
                  <h3>
                    {"Deployment and handover"}
                  </h3>
                  <p>
                    {"Deploy safely, validate the live integration, document setup and ownership, and agree on monitoring and maintenance."}
                  </p>
                  <small>
                    {"Launch · Documentation · Support"}
                  </small>
                </div>
              </div>
            </div>
          </section>
          {"\n"}
          <section className={"article-section reveal [padding:0_0_52px] [margin:0_0_52px] [border-bottom:1px_solid_var(--line)] [scroll-margin-top:16px] max-[760px]:[padding-bottom:38px] max-[760px]:[margin-bottom:38px]"} id={"developer-checklist"}>
            {"\n"}
            <h2>
              {"Developer checklist before launch"}
            </h2>
            <p>
              {"Before deploying an app, I validate the workflow and its operational risks. Expand each item for the key checks."}
            </p>
            <div className={"accordions [display:grid] [gap:10px] [margin-top:24px]"}>
              <div className={"faq [border:1px_solid_var(--line)] [background:var(--surface)] [border-radius:11px] [overflow:hidden]"}>
                <h3>
                  <button type={"button"} id={"check-1-button"} aria-expanded={"false"} aria-controls={"check-1-panel"}>
                    <span>
                      {"Authentication and data access"}
                    </span>
                    <svg className={"faq-icon [width:22px] [height:22px] [flex:none] [color:var(--lime)]"} viewBox={"0 0 24 24"} fill={"none"} aria-hidden={"true"}>
                      <path className={"v"} d={"M12 5v14"} stroke={"currentColor"} strokeWidth={"1.8"} strokeLinecap={"round"} />
                      <path d={"M5 12h14"} stroke={"currentColor"} strokeWidth={"1.8"} strokeLinecap={"round"} />
                    </svg>
                  </button>
                </h3>
                <div className={"faq-panel [height:auto] [overflow:hidden] [transition:height_.35s_cubic-bezier(.2,.7,.2,1)]"} id={"check-1-panel"} role={"region"} aria-labelledby={"check-1-button"}>
                  <div className={"faq-content [padding:0_21px_20px] [color:#bfc5b8] max-[420px]:[padding:0_16px_16px]"}>
                    <p>
                      {"Use only the permissions required by the application. Keep credentials outside client-side code, validate requests, apply appropriate access controls and establish a data retention policy. Review the app’s privacy and platform obligations."}
                    </p>
                  </div>
                </div>
              </div>
              <div className={"faq [border:1px_solid_var(--line)] [background:var(--surface)] [border-radius:11px] [overflow:hidden]"}>
                <h3>
                  <button type={"button"} id={"check-2-button"} aria-expanded={"false"} aria-controls={"check-2-panel"}>
                    <span>
                      {"APIs, webhooks and synchronization"}
                    </span>
                    <svg className={"faq-icon [width:22px] [height:22px] [flex:none] [color:var(--lime)]"} viewBox={"0 0 24 24"} fill={"none"} aria-hidden={"true"}>
                      <path className={"v"} d={"M12 5v14"} stroke={"currentColor"} strokeWidth={"1.8"} strokeLinecap={"round"} />
                      <path d={"M5 12h14"} stroke={"currentColor"} strokeWidth={"1.8"} strokeLinecap={"round"} />
                    </svg>
                  </button>
                </h3>
                <div className={"faq-panel [height:auto] [overflow:hidden] [transition:height_.35s_cubic-bezier(.2,.7,.2,1)]"} id={"check-2-panel"} role={"region"} aria-labelledby={"check-2-button"}>
                  <div className={"faq-content [padding:0_21px_20px] [color:#bfc5b8] max-[420px]:[padding:0_16px_16px]"}>
                    <p>
                      {"Verify relevant webhook signatures, account for duplicate or delayed events, handle API limits and queue background work. Define retry behavior, idempotency and periodic data reconciliation."}
                    </p>
                  </div>
                </div>
              </div>
              <div className={"faq [border:1px_solid_var(--line)] [background:var(--surface)] [border-radius:11px] [overflow:hidden]"}>
                <h3>
                  <button type={"button"} id={"check-3-button"} aria-expanded={"false"} aria-controls={"check-3-panel"}>
                    <span>
                      {"App extensions and store behavior"}
                    </span>
                    <svg className={"faq-icon [width:22px] [height:22px] [flex:none] [color:var(--lime)]"} viewBox={"0 0 24 24"} fill={"none"} aria-hidden={"true"}>
                      <path className={"v"} d={"M12 5v14"} stroke={"currentColor"} strokeWidth={"1.8"} strokeLinecap={"round"} />
                      <path d={"M5 12h14"} stroke={"currentColor"} strokeWidth={"1.8"} strokeLinecap={"round"} />
                    </svg>
                  </button>
                </h3>
                <div className={"faq-panel [height:auto] [overflow:hidden] [transition:height_.35s_cubic-bezier(.2,.7,.2,1)]"} id={"check-3-panel"} role={"region"} aria-labelledby={"check-3-button"}>
                  <div className={"faq-content [padding:0_21px_20px] [color:#bfc5b8] max-[420px]:[padding:0_16px_16px]"}>
                    <p>
                      {"Validate extension availability for the specific store and app model. Test installation, configuration, responsive storefront behavior, cart and checkout interactions, uninstall behavior and conflicts with existing apps."}
                    </p>
                  </div>
                </div>
              </div>
              <div className={"faq [border:1px_solid_var(--line)] [background:var(--surface)] [border-radius:11px] [overflow:hidden]"}>
                <h3>
                  <button type={"button"} id={"check-4-button"} aria-expanded={"false"} aria-controls={"check-4-panel"}>
                    <span>
                      {"Deployment, monitoring and handover"}
                    </span>
                    <svg className={"faq-icon [width:22px] [height:22px] [flex:none] [color:var(--lime)]"} viewBox={"0 0 24 24"} fill={"none"} aria-hidden={"true"}>
                      <path className={"v"} d={"M12 5v14"} stroke={"currentColor"} strokeWidth={"1.8"} strokeLinecap={"round"} />
                      <path d={"M5 12h14"} stroke={"currentColor"} strokeWidth={"1.8"} strokeLinecap={"round"} />
                    </svg>
                  </button>
                </h3>
                <div className={"faq-panel [height:auto] [overflow:hidden] [transition:height_.35s_cubic-bezier(.2,.7,.2,1)]"} id={"check-4-panel"} role={"region"} aria-labelledby={"check-4-button"}>
                  <div className={"faq-content [padding:0_21px_20px] [color:#bfc5b8] max-[420px]:[padding:0_16px_16px]"}>
                    <p>
                      {"Test production configuration, backups where applicable, alerts, error logs, rollback procedures and ownership. Document the repository, environment variables, deployment process and maintenance responsibilities."}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>
          {"\n"}
          <section className={"article-section reveal [padding:0_0_52px] [margin:0_0_52px] [border-bottom:1px_solid_var(--line)] [scroll-margin-top:16px] max-[760px]:[padding-bottom:38px] max-[760px]:[margin-bottom:38px]"} id={"success-metrics"}>
            {"\n"}
            <h2>
              {"How to measure whether the app is worth building"}
            </h2>
            {"\n"}
            <p>
              {"Define a baseline before development. After release, compare the same indicators to understand if the app solves the original problem—not just whether it works."}
            </p>
            {"\n"}
            <div className={"metrics [display:grid] [grid-template-columns:repeat(2,minmax(0,1fr))] [gap:12px] [margin:24px_0]"}>
              <div className={"metric [padding:17px_18px] [border:1px_solid_var(--line)] [border-radius:12px] [background:var(--surface)] [position:relative] [overflow:hidden] before:[content:\"\"] before:[position:absolute] before:[top:0] before:[left:0] before:[width:32px] before:[height:2px] before:[background:var(--lime)]"}>
                <h3>
                  <svg className={""} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.65"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
                    <circle cx={"12"} cy={"12"} r={"9"} />
                    <path d={"M12 7v5l4 2"} />
                  </svg>
                  {"Time saved"}
                </h3>
                <p>
                  {"Compare weekly manual work before and after the automation."}
                </p>
              </div>
              <div className={"metric [padding:17px_18px] [border:1px_solid_var(--line)] [border-radius:12px] [background:var(--surface)] [position:relative] [overflow:hidden] before:[content:\"\"] before:[position:absolute] before:[top:0] before:[left:0] before:[width:32px] before:[height:2px] before:[background:var(--lime)]"}>
                <h3>
                  <svg className={""} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.65"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
                    <path d={"M4 4v16h16M8 15l4-4 3 3 5-6"} />
                  </svg>
                  {"Operating cost"}
                </h3>
                <p>
                  {"Track subscriptions replaced against hosting, support and development costs."}
                </p>
              </div>
              <div className={"metric [padding:17px_18px] [border:1px_solid_var(--line)] [border-radius:12px] [background:var(--surface)] [position:relative] [overflow:hidden] before:[content:\"\"] before:[position:absolute] before:[top:0] before:[left:0] before:[width:32px] before:[height:2px] before:[background:var(--lime)]"}>
                <h3>
                  <svg className={""} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.65"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
                    <path d={"M20 7v5h-5M4 17v-5h5M5 10a7 7 0 0 1 12-4l3 6M19 14a7 7 0 0 1-12 4l-3-6"} />
                  </svg>
                  {"Sync reliability"}
                </h3>
                <p>
                  {"Measure processing latency, failed jobs and reconciliation errors."}
                </p>
              </div>
              <div className={"metric [padding:17px_18px] [border:1px_solid_var(--line)] [border-radius:12px] [background:var(--surface)] [position:relative] [overflow:hidden] before:[content:\"\"] before:[position:absolute] before:[top:0] before:[left:0] before:[width:32px] before:[height:2px] before:[background:var(--lime)]"}>
                <h3>
                  <svg className={""} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.65"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
                    <path d={"m12 3 9 5v8l-9 5-9-5V8l9-5ZM3 8l9 5 9-5M12 13v8"} />
                  </svg>
                  {"Order accuracy"}
                </h3>
                <p>
                  {"Compare inventory mismatches, duplicate records and manual corrections."}
                </p>
              </div>
              <div className={"metric [padding:17px_18px] [border:1px_solid_var(--line)] [border-radius:12px] [background:var(--surface)] [position:relative] [overflow:hidden] before:[content:\"\"] before:[position:absolute] before:[top:0] before:[left:0] before:[width:32px] before:[height:2px] before:[background:var(--lime)]"}>
                <h3>
                  <svg className={""} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.65"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
                    <path d={"m13 2-9 12h7l-1 8 10-12h-7l1-8Z"} />
                  </svg>
                  {"Store performance"}
                </h3>
                <p>
                  {"Check page speed and interaction behavior when the app adds storefront code."}
                </p>
              </div>
              <div className={"metric [padding:17px_18px] [border:1px_solid_var(--line)] [border-radius:12px] [background:var(--surface)] [position:relative] [overflow:hidden] before:[content:\"\"] before:[position:absolute] before:[top:0] before:[left:0] before:[width:32px] before:[height:2px] before:[background:var(--lime)]"}>
                <h3>
                  <svg className={""} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.65"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
                    <circle cx={"10"} cy={"8"} r={"4"} />
                    <path d={"M3 21v-2a7 7 0 0 1 14 0v2m2-14a3 3 0 0 1 0 6m0 3c2 0 3 2 3 5"} />
                  </svg>
                  {"Commerce outcomes"}
                </h3>
                <p>
                  {"For relevant features, monitor conversion, checkout completion or average order value."}
                </p>
              </div>
              <div className={"metric [padding:17px_18px] [border:1px_solid_var(--line)] [border-radius:12px] [background:var(--surface)] [position:relative] [overflow:hidden] before:[content:\"\"] before:[position:absolute] before:[top:0] before:[left:0] before:[width:32px] before:[height:2px] before:[background:var(--lime)]"}>
                <h3>
                  <svg className={""} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.65"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
                    <path d={"M12 3 4 7v5c0 5 3.5 8 8 9 4.5-1 8-4 8-9V7l-8-4Z"} />
                    <path d={"m8 12 2.5 2.5L16 9"} />
                  </svg>
                  {"App availability"}
                </h3>
                <p>
                  {"Monitor error rates, uptime and recovery time for critical workflows."}
                </p>
              </div>
              <div className={"metric [padding:17px_18px] [border:1px_solid_var(--line)] [border-radius:12px] [background:var(--surface)] [position:relative] [overflow:hidden] before:[content:\"\"] before:[position:absolute] before:[top:0] before:[left:0] before:[width:32px] before:[height:2px] before:[background:var(--lime)]"}>
                <h3>
                  <svg className={""} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.65"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
                    <rect x={"3"} y={"4"} width={"18"} height={"16"} rx={"2"} />
                    <path d={"M3 9h18M9 9v11"} />
                  </svg>
                  {"Merchant usability"}
                </h3>
                <p>
                  {"Track task completion and feedback from staff operating the app."}
                </p>
              </div>
            </div>
            <p>
              {"These are measurement criteria, not promised outcomes. The right targets depend on the app’s scope and the store’s baseline."}
            </p>
          </section>
          {"\n"}
          <section className={"article-section reveal [padding:0_0_52px] [margin:0_0_52px] [border-bottom:1px_solid_var(--line)] [scroll-margin-top:16px] max-[760px]:[padding-bottom:38px] max-[760px]:[margin-bottom:38px]"} id={"use-cases"}>
            {"\n"}
            <h2>
              {"Practical custom Shopify app use cases"}
            </h2>
            <p>
              {"Here are examples of requirements that can benefit from custom development, subject to Shopify capabilities and the business rules involved."}
            </p>
            <div className={"use-cases [display:grid] [gap:10px] [margin:24px_0_0]"}>
              <div className={"case [display:grid] [grid-template-columns:41px_minmax(0,1fr)_minmax(0,.85fr)] [gap:14px] [align-items:center] [border:1px_solid_var(--line)] [border-radius:10px] [padding:15px] [background:var(--surface)] max-[760px]:[grid-template-columns:29px_minmax(0,1fr)] max-[760px]:[gap:8px] max-[760px]:[padding:12px]"}>
                <svg className={""} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.65"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
                  <path d={"M20 7v5h-5M4 17v-5h5M5 10a7 7 0 0 1 12-4l3 6M19 14a7 7 0 0 1-12 4l-3-6"} />
                </svg>
                <strong>
                  {"ERP & inventory synchronization"}
                </strong>
                <span>
                  {"Stock, fulfillment and order updates"}
                </span>
              </div>
              <div className={"case [display:grid] [grid-template-columns:41px_minmax(0,1fr)_minmax(0,.85fr)] [gap:14px] [align-items:center] [border:1px_solid_var(--line)] [border-radius:10px] [padding:15px] [background:var(--surface)] max-[760px]:[grid-template-columns:29px_minmax(0,1fr)] max-[760px]:[gap:8px] max-[760px]:[padding:12px]"}>
                <svg className={""} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.65"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
                  <rect x={"3"} y={"4"} width={"18"} height={"16"} rx={"2"} />
                  <path d={"M3 9h18M9 9v11"} />
                </svg>
                <strong>
                  {"Product configuration"}
                </strong>
                <span>
                  {"Personalization and custom product inputs"}
                </span>
              </div>
              <div className={"case [display:grid] [grid-template-columns:41px_minmax(0,1fr)_minmax(0,.85fr)] [gap:14px] [align-items:center] [border:1px_solid_var(--line)] [border-radius:10px] [padding:15px] [background:var(--surface)] max-[760px]:[grid-template-columns:29px_minmax(0,1fr)] max-[760px]:[gap:8px] max-[760px]:[padding:12px]"}>
                <svg className={""} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.65"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
                  <circle cx={"10"} cy={"8"} r={"4"} />
                  <path d={"M3 21v-2a7 7 0 0 1 14 0v2m2-14a3 3 0 0 1 0 6m0 3c2 0 3 2 3 5"} />
                </svg>
                <strong>
                  {"Wholesale & B2B workflows"}
                </strong>
                <span>
                  {"Customer-specific rules and automation"}
                </span>
              </div>
              <div className={"case [display:grid] [grid-template-columns:41px_minmax(0,1fr)_minmax(0,.85fr)] [gap:14px] [align-items:center] [border:1px_solid_var(--line)] [border-radius:10px] [padding:15px] [background:var(--surface)] max-[760px]:[grid-template-columns:29px_minmax(0,1fr)] max-[760px]:[gap:8px] max-[760px]:[padding:12px]"}>
                <svg className={""} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.65"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
                  <path d={"m13 2-9 12h7l-1 8 10-12h-7l1-8Z"} />
                </svg>
                <strong>
                  {"Discounts & shipping logic"}
                </strong>
                <span>
                  {"Eligible custom commerce rules"}
                </span>
              </div>
              <div className={"case [display:grid] [grid-template-columns:41px_minmax(0,1fr)_minmax(0,.85fr)] [gap:14px] [align-items:center] [border:1px_solid_var(--line)] [border-radius:10px] [padding:15px] [background:var(--surface)] max-[760px]:[grid-template-columns:29px_minmax(0,1fr)] max-[760px]:[gap:8px] max-[760px]:[padding:12px]"}>
                <svg className={""} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.65"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
                  <path d={"m12 3 9 5v8l-9 5-9-5V8l9-5ZM3 8l9 5 9-5M12 13v8"} />
                </svg>
                <strong>
                  {"Order routing"}
                </strong>
                <span>
                  {"Warehouse assignment and fulfillment tasks"}
                </span>
              </div>
              <div className={"case [display:grid] [grid-template-columns:41px_minmax(0,1fr)_minmax(0,.85fr)] [gap:14px] [align-items:center] [border:1px_solid_var(--line)] [border-radius:10px] [padding:15px] [background:var(--surface)] max-[760px]:[grid-template-columns:29px_minmax(0,1fr)] max-[760px]:[gap:8px] max-[760px]:[padding:12px]"}>
                <svg className={""} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.65"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
                  <path d={"M10 13a4 4 0 0 0 6 .4l4-4a4 4 0 0 0-6-6l-2 2m2 6a4 4 0 0 0-6-.4l-4 4a4 4 0 0 0 6 6l2-2"} />
                </svg>
                <strong>
                  {"Subscription integrations"}
                </strong>
                <span>
                  {"Recurring purchase workflows and compatible systems"}
                </span>
              </div>
              <div className={"case [display:grid] [grid-template-columns:41px_minmax(0,1fr)_minmax(0,.85fr)] [gap:14px] [align-items:center] [border:1px_solid_var(--line)] [border-radius:10px] [padding:15px] [background:var(--surface)] max-[760px]:[grid-template-columns:29px_minmax(0,1fr)] max-[760px]:[gap:8px] max-[760px]:[padding:12px]"}>
                <svg className={""} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.65"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
                  <path d={"M4 4v16h16M8 15l4-4 3 3 5-6"} />
                </svg>
                <strong>
                  {"Custom dashboards & reports"}
                </strong>
                <span>
                  {"Operational insights and export automation"}
                </span>
              </div>
              <div className={"case [display:grid] [grid-template-columns:41px_minmax(0,1fr)_minmax(0,.85fr)] [gap:14px] [align-items:center] [border:1px_solid_var(--line)] [border-radius:10px] [padding:15px] [background:var(--surface)] max-[760px]:[grid-template-columns:29px_minmax(0,1fr)] max-[760px]:[gap:8px] max-[760px]:[padding:12px]"}>
                <svg viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.65"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
                  <path d={"M12 3l2.7 5.6 6.3.9-4.5 4.4 1.1 6.2-5.6-3-5.6 3 1.1-6.2L3 9.5l6.3-.9L12 3Z"} />
                </svg>
                <strong>
                  {"Loyalty & rewards"}
                </strong>
                <span>
                  {"Customer incentives and reward workflows"}
                </span>
              </div>
              <div className={"case [display:grid] [grid-template-columns:41px_minmax(0,1fr)_minmax(0,.85fr)] [gap:14px] [align-items:center] [border:1px_solid_var(--line)] [border-radius:10px] [padding:15px] [background:var(--surface)] max-[760px]:[grid-template-columns:29px_minmax(0,1fr)] max-[760px]:[gap:8px] max-[760px]:[padding:12px]"}>
                <svg className={""} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.65"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
                  <path d={"M4 10v10h16V10M3 10l2-6h14l2 6M3 10c0 4 6 4 6 0 0 4 6 4 6 0 0 4 6 4 6 0M10 20v-6h4v6"} />
                </svg>
                <strong>
                  {"Marketplace connectors"}
                </strong>
                <span>
                  {"Catalog and order exchange"}
                </span>
              </div>
            </div>
          </section>
          {"\n"}
          <section className={"article-section reveal [padding:0_0_52px] [margin:0_0_52px] [border-bottom:1px_solid_var(--line)] [scroll-margin-top:16px] max-[760px]:[padding-bottom:38px] max-[760px]:[margin-bottom:38px]"} id={"faq"}>
            <h2>
              {"Custom Shopify app development FAQs"}
            </h2>
            <div className={"accordions [display:grid] [gap:10px] [margin-top:24px]"}>
              <div className={"faq [border:1px_solid_var(--line)] [background:var(--surface)] [border-radius:11px] [overflow:hidden]"}>
                <h3>
                  <button type={"button"} id={"faq-1-button"} aria-expanded={"false"} aria-controls={"faq-1-panel"}>
                    <span>
                      {"What is custom Shopify app development?"}
                    </span>
                    <svg className={"faq-icon [width:22px] [height:22px] [flex:none] [color:var(--lime)]"} viewBox={"0 0 24 24"} fill={"none"} aria-hidden={"true"}>
                      <path className={"v"} d={"M12 5v14"} stroke={"currentColor"} strokeWidth={"1.8"} strokeLinecap={"round"} />
                      <path d={"M5 12h14"} stroke={"currentColor"} strokeWidth={"1.8"} strokeLinecap={"round"} />
                    </svg>
                  </button>
                </h3>
                <div className={"faq-panel [height:auto] [overflow:hidden] [transition:height_.35s_cubic-bezier(.2,.7,.2,1)]"} id={"faq-1-panel"} role={"region"} aria-labelledby={"faq-1-button"}>
                  <div className={"faq-content [padding:0_21px_20px] [color:#bfc5b8] max-[420px]:[padding:0_16px_16px]"}>
                    <p>
                      {"It means building software tailored to a Shopify store or a wider group of merchants. An app might automate back-office tasks, connect external systems or add storefront functionality using Shopify’s supported APIs and extensions."}
                    </p>
                  </div>
                </div>
              </div>
              <div className={"faq [border:1px_solid_var(--line)] [background:var(--surface)] [border-radius:11px] [overflow:hidden]"}>
                <h3>
                  <button type={"button"} id={"faq-2-button"} aria-expanded={"false"} aria-controls={"faq-2-panel"}>
                    <span>
                      {"How much does a custom Shopify app cost?"}
                    </span>
                    <svg className={"faq-icon [width:22px] [height:22px] [flex:none] [color:var(--lime)]"} viewBox={"0 0 24 24"} fill={"none"} aria-hidden={"true"}>
                      <path className={"v"} d={"M12 5v14"} stroke={"currentColor"} strokeWidth={"1.8"} strokeLinecap={"round"} />
                      <path d={"M5 12h14"} stroke={"currentColor"} strokeWidth={"1.8"} strokeLinecap={"round"} />
                    </svg>
                  </button>
                </h3>
                <div className={"faq-panel [height:auto] [overflow:hidden] [transition:height_.35s_cubic-bezier(.2,.7,.2,1)]"} id={"faq-2-panel"} role={"region"} aria-labelledby={"faq-2-button"}>
                  <div className={"faq-content [padding:0_21px_20px] [color:#bfc5b8] max-[420px]:[padding:0_16px_16px]"}>
                    <p>
                      {"The budget depends on the workflow, data sources, admin experience, distribution model and complexity of the integrations. I scope the requirements and estimate development, hosting and ongoing maintenance separately before committing to a build."}
                    </p>
                  </div>
                </div>
              </div>
              <div className={"faq [border:1px_solid_var(--line)] [background:var(--surface)] [border-radius:11px] [overflow:hidden]"}>
                <h3>
                  <button type={"button"} id={"faq-3-button"} aria-expanded={"false"} aria-controls={"faq-3-panel"}>
                    <span>
                      {"How long does it take to develop a Shopify app?"}
                    </span>
                    <svg className={"faq-icon [width:22px] [height:22px] [flex:none] [color:var(--lime)]"} viewBox={"0 0 24 24"} fill={"none"} aria-hidden={"true"}>
                      <path className={"v"} d={"M12 5v14"} stroke={"currentColor"} strokeWidth={"1.8"} strokeLinecap={"round"} />
                      <path d={"M5 12h14"} stroke={"currentColor"} strokeWidth={"1.8"} strokeLinecap={"round"} />
                    </svg>
                  </button>
                </h3>
                <div className={"faq-panel [height:auto] [overflow:hidden] [transition:height_.35s_cubic-bezier(.2,.7,.2,1)]"} id={"faq-3-panel"} role={"region"} aria-labelledby={"faq-3-button"}>
                  <div className={"faq-content [padding:0_21px_20px] [color:#bfc5b8] max-[420px]:[padding:0_16px_16px]"}>
                    <p>
                      {"A focused automation can take a few weeks, while a multi-system app or a product for multiple merchants may take considerably longer. Discovery, testing, deployment and any required app review should be included in the schedule."}
                    </p>
                  </div>
                </div>
              </div>
              <div className={"faq [border:1px_solid_var(--line)] [background:var(--surface)] [border-radius:11px] [overflow:hidden]"}>
                <h3>
                  <button type={"button"} id={"faq-4-button"} aria-expanded={"false"} aria-controls={"faq-4-panel"}>
                    <span>
                      {"What is the difference between a custom app and a public app?"}
                    </span>
                    <svg className={"faq-icon [width:22px] [height:22px] [flex:none] [color:var(--lime)]"} viewBox={"0 0 24 24"} fill={"none"} aria-hidden={"true"}>
                      <path className={"v"} d={"M12 5v14"} stroke={"currentColor"} strokeWidth={"1.8"} strokeLinecap={"round"} />
                      <path d={"M5 12h14"} stroke={"currentColor"} strokeWidth={"1.8"} strokeLinecap={"round"} />
                    </svg>
                  </button>
                </h3>
                <div className={"faq-panel [height:auto] [overflow:hidden] [transition:height_.35s_cubic-bezier(.2,.7,.2,1)]"} id={"faq-4-panel"} role={"region"} aria-labelledby={"faq-4-button"}>
                  <div className={"faq-content [padding:0_21px_20px] [color:#bfc5b8] max-[420px]:[padding:0_16px_16px]"}>
                    <p>
                      {"A custom app is built for a particular merchant or business workflow. A publicly distributed app is designed for multiple merchants and brings extra requirements around onboarding, isolation, billing, support and the relevant Shopify review process. I choose the distribution model before development."}
                    </p>
                  </div>
                </div>
              </div>
              <div className={"faq [border:1px_solid_var(--line)] [background:var(--surface)] [border-radius:11px] [overflow:hidden]"}>
                <h3>
                  <button type={"button"} id={"faq-5-button"} aria-expanded={"false"} aria-controls={"faq-5-panel"}>
                    <span>
                      {"Will I own the source code?"}
                    </span>
                    <svg className={"faq-icon [width:22px] [height:22px] [flex:none] [color:var(--lime)]"} viewBox={"0 0 24 24"} fill={"none"} aria-hidden={"true"}>
                      <path className={"v"} d={"M12 5v14"} stroke={"currentColor"} strokeWidth={"1.8"} strokeLinecap={"round"} />
                      <path d={"M5 12h14"} stroke={"currentColor"} strokeWidth={"1.8"} strokeLinecap={"round"} />
                    </svg>
                  </button>
                </h3>
                <div className={"faq-panel [height:auto] [overflow:hidden] [transition:height_.35s_cubic-bezier(.2,.7,.2,1)]"} id={"faq-5-panel"} role={"region"} aria-labelledby={"faq-5-button"}>
                  <div className={"faq-content [padding:0_21px_20px] [color:#bfc5b8] max-[420px]:[padding:0_16px_16px]"}>
                    <p>
                      {"I prefer to agree on code ownership, repository access, documentation and deployment handover at the start. The final terms should also account for third-party libraries, licenses, infrastructure and any ongoing support arrangement."}
                    </p>
                  </div>
                </div>
              </div>
              <div className={"faq [border:1px_solid_var(--line)] [background:var(--surface)] [border-radius:11px] [overflow:hidden]"}>
                <h3>
                  <button type={"button"} id={"faq-6-button"} aria-expanded={"false"} aria-controls={"faq-6-panel"}>
                    <span>
                      {"Can a custom app replace several paid apps?"}
                    </span>
                    <svg className={"faq-icon [width:22px] [height:22px] [flex:none] [color:var(--lime)]"} viewBox={"0 0 24 24"} fill={"none"} aria-hidden={"true"}>
                      <path className={"v"} d={"M12 5v14"} stroke={"currentColor"} strokeWidth={"1.8"} strokeLinecap={"round"} />
                      <path d={"M5 12h14"} stroke={"currentColor"} strokeWidth={"1.8"} strokeLinecap={"round"} />
                    </svg>
                  </button>
                </h3>
                <div className={"faq-panel [height:auto] [overflow:hidden] [transition:height_.35s_cubic-bezier(.2,.7,.2,1)]"} id={"faq-6-panel"} role={"region"} aria-labelledby={"faq-6-button"}>
                  <div className={"faq-content [padding:0_21px_20px] [color:#bfc5b8] max-[420px]:[padding:0_16px_16px]"}>
                    <p>
                      {"Sometimes. Consolidating overlapping workflows may reduce subscriptions and complexity, but custom software also needs hosting, maintenance and monitoring. I compare the full cost and feature coverage before recommending replacement."}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>
          {"\n"}
          <section className={"cta-band reveal [padding:30px] [border:1px_solid_rgba(198,255,61,.24)] [border-radius:16px] [background:radial-gradient(ellipse_at_85%_0,rgba(198,255,61,.12),transparent_55%),var(--surface)] [display:flex] [align-items:center] [justify-content:space-between] [gap:25px] max-[760px]:[padding:23px] max-[760px]:[display:block]"} aria-label={"Contact Deepak Sharma"}>
            <div>
              <h2>
                {"Have an app idea or a workflow to improve?"}
              </h2>
              <p>
                {"Tell me what you want to achieve. I can help you evaluate an existing app, a lean custom integration or a complete app build."}
              </p>
            </div>
            <a className={"btn [display:inline-flex] [align-items:center] [gap:10px] [border-radius:8px] [padding:13px_16px] [font-weight:750] [font-size:14px] [border:1px_solid_var(--lime)] [background:var(--lime)] [color:#11140d] [white-space:nowrap] [flex:none]"} href={"/contact"}>
              {"Discuss a project"}
              <svg className={""} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.65"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
                <path d={"M5 12h14m-6-6 6 6-6 6"} />
              </svg>
            </a>
          </section>
          {"\n"}
        </article>
      </div>
    </main>
    <footer className={"footer-note [padding:0_0_38px] [color:#84897f] [font-size:12px] [text-align:center] max-[760px]:[padding-bottom:28px]"}>
      {"Written by Deepak Sharma · Freelance Full-Stack Developer"}
    </footer>
      </>
    </ReferenceBlogArticle>
  );
}
