import ReferenceBlogArticle, { type ArticleMetadata } from '../blog-reference/ReferenceBlogArticle';

const data =   {
    "slug": "shopify-2-0-migration",
    "title": "Shopify 2.0 Migration | Deepak Sharma",
    "h1": "Shopify 2.0 Migration make the theme easier to edit and maintain.",
    "description": "Moving from a vintage Shopify theme to Online Store 2.0 is primarily a storefront code and content upgrade, not a transfer to a different commerce platform. The goal is a maintainable theme with more reusable and editable sections. A practical guide by Deepak Sharma, freelance full-stack developer with 6+ years of experience."
  } satisfies ArticleMetadata;

export default function ShopifyTwo0Migration() {
  return (
    <ReferenceBlogArticle data={data}>
      <>
    <header className={"hero [padding:45px_0_82px] [position:relative] max-[760px]:[padding:38px_0_48px]"}>
      <div className={"wrap hero-grid [width:min(var(--max),calc(100%_-_56px))] [margin:auto] max-[760px]:[width:calc(100%_-_32px)] [display:grid] [grid-template-columns:minmax(0,1.12fr)_minmax(0,.88fr)] [gap:55px] [align-items:center] max-[1050px]:[gap:30px] max-[760px]:[grid-template-columns:1fr] max-[760px]:[gap:28px]"}>
        <div className={"hero-copy"}>
          <h1>
            {"Shopify 2.0 Migration "}
            <em>
              {"make the theme easier to edit and maintain."}
            </em>
          </h1>
          <p>
            {"Moving from a vintage Shopify theme to Online Store 2.0 is primarily a storefront code and content upgrade, not a transfer to a different commerce platform. The goal is a maintainable theme with more reusable and editable sections."}
          </p>
          <div className={"author [display:flex] [align-items:center] [gap:12px] [margin-top:32px] max-[760px]:[margin-top:22px]"}>
            <span className={"author-mark [height:42px] [width:42px] [border:1px_solid_#444d38] [border-radius:50%] [color:var(--lime)] [background:var(--surface)] [display:grid] [place-items:center] [font-weight:750] [font-size:14px]"} aria-hidden={"true"}>
              {"DS"}
            </span>
            <div>
              <strong>
                {"Deepak Sharma"}
              </strong>
              <small>
                {"Freelance Full-Stack Developer Â· 6+ years of experience"}
              </small>
            </div>
          </div>
        </div>
        <div className={"hero-art [min-width:0] [position:relative] [display:flex] [flex-direction:column] [align-items:center] [justify-content:center] max-[760px]:[max-width:520px] max-[760px]:[margin:auto] max-[760px]:[width:100%]"}>
          <div className={"art-glow [position:absolute] [width:100%] [height:75%] [border-radius:50%] [background:radial-gradient(ellipse,rgba(198,255,61,.13),transparent_72%)] [filter:blur(12px)]"} />
          <svg viewBox={"0 0 520 360"} fill={"none"} role={"img"} aria-label={"Illustration: Legacy templates, Reusable sections, Editable theme"}>
            <defs>
              <pattern id={"art-dots"} width={"18"} height={"18"} patternUnits={"userSpaceOnUse"}>
                <circle cx={"1"} cy={"1"} r={"1"} fill={"#C6FF3D"} opacity={".18"} />
              </pattern>
              <radialGradient id={"art-glow"}>
                <stop stopColor={"#C6FF3D"} stopOpacity={".12"} />
                <stop offset={"1"} stopColor={"#C6FF3D"} stopOpacity={"0"} />
              </radialGradient>
            </defs>
            <rect x={"14"} y={"9"} width={"492"} height={"342"} rx={"22"} fill={"url(#art-dots)"} opacity={".72"} />
            <circle cx={"260"} cy={"180"} r={"163"} fill={"url(#art-glow)"} />
            <g className={"orbit-rotor [transform-origin:260px_180px] [animation:orbit_30s_linear_infinite]"}>
              <circle cx={"260"} cy={"180"} r={"157"} stroke={"#C6FF3D"} strokeOpacity={".2"} strokeDasharray={"3 10"} />
              <circle cx={"417"} cy={"180"} r={"4.5"} fill={"#C6FF3D"} />
              <circle cx={"103"} cy={"180"} r={"3"} fill={"#C6FF3D"} opacity={".65"} />
            </g>
            <path d={"M158 112H203M158 247H203M362 180H401"} stroke={"#C6FF3D"} strokeOpacity={".2"} strokeWidth={"2"} fill={"none"} />
            <path className={"flow [stroke-dasharray:6_8] [animation:flow_1.8s_linear_infinite]"} d={"M158 112H203M158 247H203M362 180H401"} stroke={"#C6FF3D"} strokeWidth={"1.8"} fill={"none"} strokeLinecap={"round"} />
            <rect x={"15"} y={"48"} width={"135"} height={"125"} rx={"12"} fill={"#1c2119"} stroke={"#46523b"} />
            <path d={"M27 48h111q12 0 12 12v13H15v-13q0-12 12-12Z"} fill={"#30372a"} />
            <circle cx={"27"} cy={"60"} r={"2.5"} fill={"#C6FF3D"} />
            <circle cx={"37"} cy={"60"} r={"2.5"} fill={"#8fae46"} />
            <circle cx={"47"} cy={"60"} r={"2.5"} fill={"#667a3c"} />
            <text x={"141"} y={"64"} font-family={"system-ui,sans-serif"} font-size={"9"} font-weight={"600"} textAnchor={"end"} fill={"#e6ebdf"}>
              {"Liquid"}
            </text>
            <rect x={"27"} y={"85"} width={"111"} height={"75"} rx={"6"} fill={"#151814"} stroke={"#353d2d"} />
            <path className={"code-line [animation:codePulse_4s_ease-in-out_infinite]"} d={"M36 98h68.25"} stroke={"#C6FF3D"} strokeWidth={"3"} strokeLinecap={"round"} />
            <path className={"code-line [animation:codePulse_4s_ease-in-out_infinite]"} d={"M36 111h79.17"} stroke={"#b1b9a6"} strokeWidth={"3"} strokeLinecap={"round"} />
            <path className={"code-line [animation:codePulse_4s_ease-in-out_infinite]"} d={"M36 124h50.050000000000004"} stroke={"#b1b9a6"} strokeWidth={"3"} strokeLinecap={"round"} />
            <path className={"code-line [animation:codePulse_4s_ease-in-out_infinite]"} d={"M36 137h63.699999999999996"} stroke={"#C6FF3D"} strokeWidth={"3"} strokeLinecap={"round"} />
            <path className={"code-line [animation:codePulse_4s_ease-in-out_infinite]"} d={"M36 150h39.13"} stroke={"#b1b9a6"} strokeWidth={"3"} strokeLinecap={"round"} />
            <rect x={"15"} y={"184"} width={"135"} height={"125"} rx={"12"} fill={"#1c2119"} stroke={"#46523b"} />
            <path d={"M27 184h111q12 0 12 12v13H15v-13q0-12 12-12Z"} fill={"#30372a"} />
            <circle cx={"27"} cy={"196"} r={"2.5"} fill={"#C6FF3D"} />
            <circle cx={"37"} cy={"196"} r={"2.5"} fill={"#8fae46"} />
            <circle cx={"47"} cy={"196"} r={"2.5"} fill={"#667a3c"} />
            <text x={"141"} y={"200"} font-family={"system-ui,sans-serif"} font-size={"9"} font-weight={"600"} textAnchor={"end"} fill={"#e6ebdf"}>
              {"App code"}
            </text>
            <rect x={"27"} y={"221"} width={"111"} height={"75"} rx={"6"} fill={"#151814"} stroke={"#353d2d"} />
            <path className={"code-line [animation:codePulse_4s_ease-in-out_infinite]"} d={"M36 234h68.25"} stroke={"#C6FF3D"} strokeWidth={"3"} strokeLinecap={"round"} />
            <path className={"code-line [animation:codePulse_4s_ease-in-out_infinite]"} d={"M36 247h79.17"} stroke={"#b1b9a6"} strokeWidth={"3"} strokeLinecap={"round"} />
            <path className={"code-line [animation:codePulse_4s_ease-in-out_infinite]"} d={"M36 260h50.050000000000004"} stroke={"#b1b9a6"} strokeWidth={"3"} strokeLinecap={"round"} />
            <path className={"code-line [animation:codePulse_4s_ease-in-out_infinite]"} d={"M36 273h63.699999999999996"} stroke={"#C6FF3D"} strokeWidth={"3"} strokeLinecap={"round"} />
            <path className={"code-line [animation:codePulse_4s_ease-in-out_infinite]"} d={"M36 286h39.13"} stroke={"#b1b9a6"} strokeWidth={"3"} strokeLinecap={"round"} />
            <rect x={"203"} y={"86"} width={"159"} height={"185"} rx={"12"} fill={"#1c2119"} stroke={"#809d45"} />
            <path d={"M215 86h135q12 0 12 12v13H203v-13q0-12 12-12Z"} fill={"#30372a"} />
            <circle cx={"215"} cy={"98"} r={"2.5"} fill={"#C6FF3D"} />
            <circle cx={"225"} cy={"98"} r={"2.5"} fill={"#8fae46"} />
            <circle cx={"235"} cy={"98"} r={"2.5"} fill={"#667a3c"} />
            <text x={"353"} y={"102"} font-family={"system-ui,sans-serif"} font-size={"9"} font-weight={"600"} textAnchor={"end"} fill={"#e6ebdf"}>
              {"JSON sections"}
            </text>
            <rect x={"215"} y={"123"} width={"58.05"} height={"72.9"} rx={"6"} fill={"#3b472d"} stroke={"#596b37"} />
            <path d={"M223 177.0l16.2 -18.900000000000002 13.5 9.450000000000001 14.85 -25.65"} stroke={"#C6FF3D"} strokeWidth={"2"} fill={"none"} strokeLinecap={"round"} opacity={".8"} />
            <path d={"M283.85 131h56.699999999999996"} stroke={"#e7ecdf"} strokeWidth={"3.2"} strokeLinecap={"round"} />
            <path d={"M283.85 144h44.550000000000004"} stroke={"#a5aaa0"} strokeWidth={"3.2"} strokeLinecap={"round"} />
            <path d={"M283.85 157h52.65"} stroke={"#6f7963"} strokeWidth={"3.2"} strokeLinecap={"round"} />
            <rect x={"283.85"} y={"177.0"} width={"47.25"} height={"18.900000000000002"} rx={"4"} fill={"#C6FF3D"} stroke={"#C6FF3D"} />
            <rect x={"215.0"} y={"210.75"} width={"41.85"} height={"39.15"} rx={"5"} fill={"#252d20"} stroke={"#3c4731"} />
            <rect x={"261.575"} y={"210.75"} width={"41.85"} height={"39.15"} rx={"5"} fill={"#252d20"} stroke={"#3c4731"} />
            <rect x={"308.15"} y={"210.75"} width={"41.85"} height={"39.15"} rx={"5"} fill={"#252d20"} stroke={"#3c4731"} />
            <g transform={"translate(0 0)"}>
              <g className={"module-float alt [animation:float_5.5s_ease-in-out_infinite]"}>
                <rect x={"402"} y={"137"} width={"106"} height={"88"} rx={"12"} fill={"#20231e"} stroke={"#526040"} />
                <g transform={"translate(441.0 152) scale(1.1667)"} stroke={"#C6FF3D"} fill={"none"} strokeWidth={"1.55"} strokeLinecap={"round"} strokeLinejoin={"round"}>
                  <rect x={"3"} y={"3"} width={"7"} height={"7"} rx={"1.5"} />
                  <rect x={"14"} y={"3"} width={"7"} height={"7"} rx={"1.5"} />
                  <rect x={"3"} y={"14"} width={"7"} height={"7"} rx={"1.5"} />
                  <rect x={"14"} y={"14"} width={"7"} height={"7"} rx={"1.5"} />
                </g>
                <text x={"455.0"} y={"191.0"} font-family={"system-ui,sans-serif"} font-size={"12.5"} font-weight={"600"} textAnchor={"middle"} fill={"#f7f8f4"}>
                  {"Editor"}
                </text>
              </g>
            </g>
          </svg>
          <div className={"hero-insights [display:grid] [grid-template-columns:repeat(3,minmax(0,1fr))] [gap:10px] [width:100%] [margin-top:8px] [position:relative] max-[760px]:[gap:7px]"}>
            <div className={"hero-insight [padding:13px_12px] [background:rgba(25,27,24,.85)] [border:1px_solid_rgba(198,255,61,.22)] [border-radius:11px] [min-height:72px] max-[760px]:[padding:11px_9px] max-[760px]:[min-height:84px] max-[420px]:[min-height:0]"}>
              <svg className={""} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.65"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
                <path d={"m8 6-6 6 6 6m8-12 6 6-6 6m-3-15-4 18"} />
              </svg>
              <strong>
                {"Legacy templates"}
              </strong>
            </div>
            <div className={"hero-insight [padding:13px_12px] [background:rgba(25,27,24,.85)] [border:1px_solid_rgba(198,255,61,.22)] [border-radius:11px] [min-height:72px] max-[760px]:[padding:11px_9px] max-[760px]:[min-height:84px] max-[420px]:[min-height:0]"}>
              <svg className={""} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.65"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
                <rect x={"3"} y={"4"} width={"18"} height={"16"} rx={"2"} />
                <path d={"M3 9h18M9 9v11"} />
              </svg>
              <strong>
                {"Reusable sections"}
              </strong>
            </div>
            <div className={"hero-insight [padding:13px_12px] [background:rgba(25,27,24,.85)] [border:1px_solid_rgba(198,255,61,.22)] [border-radius:11px] [min-height:72px] max-[760px]:[padding:11px_9px] max-[760px]:[min-height:84px] max-[420px]:[min-height:0]"}>
              <svg className={""} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.65"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
                <rect x={"3"} y={"3"} width={"7"} height={"7"} rx={"1.5"} />
                <rect x={"14"} y={"3"} width={"7"} height={"7"} rx={"1.5"} />
                <rect x={"3"} y={"14"} width={"7"} height={"7"} rx={"1.5"} />
                <rect x={"14"} y={"14"} width={"7"} height={"7"} rx={"1.5"} />
              </svg>
              <strong>
                {"Editable theme"}
              </strong>
            </div>
          </div>
        </div>
      </div>
    </header>
    <main className={"article-shell [border-top:1px_solid_rgba(255,255,255,.045)] [padding:60px_0_90px] [background:linear-gradient(180deg,#151613,var(--bg)_300px)] max-[760px]:[padding:32px_0_62px]"}>
      <div className={"wrap article-layout [width:min(var(--max),calc(100%_-_56px))] [margin:auto] max-[760px]:[width:calc(100%_-_32px)] [display:grid] [grid-template-columns:250px_minmax(0,760px)] [gap:76px] [align-items:start] [justify-content:center] max-[1050px]:[grid-template-columns:210px_minmax(0,760px)] max-[1050px]:[gap:38px] max-[760px]:[display:block]"}>
        <aside className={"toc [position:sticky] [top:80px]  [border:1px_solid_var(--line)] [background:rgba(25,27,24,.9)] [backdrop-filter:blur(14px)] [border-radius:14px] [padding:20px_17px] [max-height:calc(100vh_-_56px)] [overflow:auto] [scrollbar-width:thin] [scrollbar-color:var(--line)_transparent] max-[760px]:[position:relative] max-[760px]:[top:auto] max-[760px]:[margin-bottom:36px] max-[760px]:[max-height:none]"}>
          <p className={"toc-head [font-size:12px] [font-weight:800] [letter-spacing:.1em] [text-transform:uppercase] [color:var(--muted)] [margin:0_0_14px]"}>
            {"On this page"}
          </p>
          <nav id={"toc-nav"} aria-label={"Article table of contents"}>
            <a href={"#short-answer"}>
              {"The short answer"}
            </a>
            <a href={"#challenges"}>
              {"What to watch for"}
            </a>
            <a href={"#scope"}>
              {"Theme scope"}
            </a>
            <a href={"#comparison"}>
              {"Compare approaches"}
            </a>
            <a href={"#developer-process"}>
              {"Development process"}
            </a>
            <a href={"#developer-checklist"}>
              {"Developer checklist"}
            </a>
            <a href={"#success-metrics"}>
              {"Success metrics"}
            </a>
            <a href={"#faq"}>
              {"FAQs"}
            </a>
          </nav>
          <div className={"toc-note [margin-top:18px] [padding-top:15px] [border-top:1px_solid_var(--line)] [font-size:12px] [color:var(--muted)] max-[760px]:[display:none]"}>
            {"A practical developer guide."}
            <div className={"reading-track [height:3px] [background:var(--line)] [border-radius:9px] [overflow:hidden] [margin-top:12px]"} aria-hidden={"true"}>
              <div className={"reading-fill [height:100%] [width:0] [background:var(--lime)] [transition:width_.12s_linear]"} />
            </div>
          </div>
        </aside>
        <article className={"article [min-width:0]"}>
          <section className={"article-section reveal [padding:0_0_52px] [margin:0_0_52px] [border-bottom:1px_solid_var(--line)] [scroll-margin-top:16px] max-[760px]:[padding-bottom:38px] max-[760px]:[margin-bottom:38px]"} id={"short-answer"}>
            <h2>
              {"What Shopify 2.0 Migration involves"}
            </h2>
            <p className={"lead [font-size:19px] [line-height:1.7]"}>
              {"Moving from a vintage Shopify theme to Online Store 2.0 is primarily a storefront code and content upgrade, not a transfer to a different commerce platform. The goal is a maintainable theme with more reusable and editable sections."}
            </p>
            <p>
              {"The work spans responsive templates, reusable sections, structured product content and the code that powers the merchant and customer experience."}
            </p>
            <div className={"callout [margin:26px_0_0] [padding:21px_22px] [border:1px_solid_rgba(198,255,61,.22)] [background:linear-gradient(120deg,rgba(198,255,61,.09),rgba(198,255,61,.025))] [border-radius:12px] [display:flex] [gap:15px] [align-items:flex-start] max-[420px]:[padding:16px]"}>
              <svg className={""} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.65"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
                <rect x={"3"} y={"4"} width={"18"} height={"16"} rx={"2"} />
                <path d={"m7 9 3 3-3 3m6 0h4"} />
              </svg>
              <p>
                <strong>
                  {"My approach:"}
                </strong>
                {" Keep the published theme intact while developing the replacement. Audit existing snippets, templates, app dependencies and business-critical behavior first."}
              </p>
            </div>
          </section>
          {"\n"}
          <section className={"article-section reveal [padding:0_0_52px] [margin:0_0_52px] [border-bottom:1px_solid_var(--line)] [scroll-margin-top:16px] max-[760px]:[padding-bottom:38px] max-[760px]:[margin-bottom:38px]"} id={"challenges"}>
            <h2>
              {"What to review before rebuilding the theme"}
            </h2>
            <p>
              {"These are the areas I would investigate before accepting the scope or choosing an implementation."}
            </p>
            <div className={"problem-grid [display:grid] [grid-template-columns:1fr_1fr] [gap:1px] [border:1px_solid_var(--line)] [border-radius:13px] [overflow:hidden] [background:var(--line)] [margin:24px_0]"}>
              <div className={"problem [padding:19px] [background:var(--surface)] [display:flex] [align-items:flex-start] [gap:12px] max-[760px]:[padding:14px] max-[760px]:[gap:9px]"}>
                <svg className={""} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.65"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
                  <path d={"M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01"} />
                </svg>
                <div>
                  <strong>
                    {"Fixed templates"}
                  </strong>
                  <p>
                    {"Legacy Liquid templates may couple layouts to code changes."}
                  </p>
                </div>
              </div>
              <div className={"problem [padding:19px] [background:var(--surface)] [display:flex] [align-items:flex-start] [gap:12px] max-[760px]:[padding:14px] max-[760px]:[gap:9px]"}>
                <svg className={""} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.65"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
                  <path d={"m13 2-9 12h7l-1 8 10-12h-7l1-8Z"} />
                </svg>
                <div>
                  <strong>
                    {"Section access"}
                  </strong>
                  <p>
                    {"Content editors need flexibility beyond the homepage."}
                  </p>
                </div>
              </div>
              <div className={"problem [padding:19px] [background:var(--surface)] [display:flex] [align-items:flex-start] [gap:12px] max-[760px]:[padding:14px] max-[760px]:[gap:9px]"}>
                <svg className={""} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.65"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
                  <path d={"M10 13a4 4 0 0 0 6 .4l4-4a4 4 0 0 0-6-6l-2 2m2 6a4 4 0 0 0-6-.4l-4 4a4 4 0 0 0 6 6l2-2"} />
                </svg>
                <div>
                  <strong>
                    {"Injected app code"}
                  </strong>
                  <p>
                    {"Identify application snippets and decide which can use supported blocks or embeds."}
                  </p>
                </div>
              </div>
              <div className={"problem [padding:19px] [background:var(--surface)] [display:flex] [align-items:flex-start] [gap:12px] max-[760px]:[padding:14px] max-[760px]:[gap:9px]"}>
                <svg className={""} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.65"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
                  <rect x={"3"} y={"4"} width={"18"} height={"16"} rx={"2"} />
                  <path d={"M3 9h18M9 9v11"} />
                </svg>
                <div>
                  <strong>
                    {"Product specifications"}
                  </strong>
                  <p>
                    {"Structured product content belongs in appropriate metafields or references rather than duplicated markup."}
                  </p>
                </div>
              </div>
              <div className={"problem [padding:19px] [background:var(--surface)] [display:flex] [align-items:flex-start] [gap:12px] max-[760px]:[padding:14px] max-[760px]:[gap:9px]"}>
                <svg className={""} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.65"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
                  <path d={"M12 3 4 7v5c0 5 3.5 8 8 9 4.5-1 8-4 8-9V7l-8-4Z"} />
                  <path d={"m8 12 2.5 2.5L16 9"} />
                </svg>
                <div>
                  <strong>
                    {"Theme updates"}
                  </strong>
                  <p>
                    {"Heavily modified themes need an upgrade path that preserves important custom behavior."}
                  </p>
                </div>
              </div>
              <div className={"problem [padding:19px] [background:var(--surface)] [display:flex] [align-items:flex-start] [gap:12px] max-[760px]:[padding:14px] max-[760px]:[gap:9px]"}>
                <svg className={""} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.65"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
                  <path d={"M20 7v5h-5M4 17v-5h5M5 10a7 7 0 0 1 12-4l3 6M19 14a7 7 0 0 1-12 4l-3-6"} />
                </svg>
                <div>
                  <strong>
                    {"Mobile and speed"}
                  </strong>
                  <p>
                    {"Measure current templates and remove unused code only after verifying dependencies."}
                  </p>
                </div>
              </div>
            </div>
            <p>
              {"Choose between rebuilding the existing design and starting with a suitable current theme. Examples include vintage Debut, Brooklyn, Narrative or a custom legacy theme; assess code and features, not just the theme name."}
            </p>
          </section>
          {"\n"}
          <section className={"article-section reveal [padding:0_0_52px] [margin:0_0_52px] [border-bottom:1px_solid_var(--line)] [scroll-margin-top:16px] max-[760px]:[padding-bottom:38px] max-[760px]:[margin-bottom:38px]"} id={"scope"}>
            <h2>
              {"How I map the theme and its features"}
            </h2>
            <p>
              {"Define the expected destination and its acceptance check for each requirement. These are planning examples, subject to the actual store and platform capabilities."}
            </p>
            <div className={"topic-map [display:grid] [grid-template-columns:1fr_1fr] [gap:12px] [margin:24px_0] max-[760px]:[gap:10px]"}>
              <div className={"feature-card [border:1px_solid_var(--line)] [border-radius:12px] [padding:22px] [background:var(--surface)] [min-width:0] [transition:border-color_.2s,transform_.2s] hover:[border-color:#66784a] hover:[transform:translateY(-2px)] max-[760px]:[padding:16px]"}>
                <span className={"feature-icon"}>
                  <svg className={""} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.65"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
                    <path d={"m12 3 9 5v8l-9 5-9-5V8l9-5ZM3 8l9 5 9-5M12 13v8"} />
                  </svg>
                </span>
                <h3>
                  {"Legacy templates"}
                </h3>
                <p>
                  {"JSON templates and relevant Liquid sections"}
                </p>
                <div className={"verify-line [border-top:1px_solid_var(--line)] [margin-top:auto] [padding-top:12px] [color:#b9c3ad] [font-size:12px] [line-height:1.55]"}>
                  <strong>
                    {"Verify:"}
                  </strong>
                  {" Check template assignments"}
                </div>
              </div>
              <div className={"feature-card [border:1px_solid_var(--line)] [border-radius:12px] [padding:22px] [background:var(--surface)] [min-width:0] [transition:border-color_.2s,transform_.2s] hover:[border-color:#66784a] hover:[transform:translateY(-2px)] max-[760px]:[padding:16px]"}>
                <span className={"feature-icon"}>
                  <svg className={""} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.65"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
                    <path d={"M10 13a4 4 0 0 0 6 .4l4-4a4 4 0 0 0-6-6l-2 2m2 6a4 4 0 0 0-6-.4l-4 4a4 4 0 0 0 6 6l2-2"} />
                  </svg>
                </span>
                <h3>
                  {"Custom hardcoded features"}
                </h3>
                <p>
                  {"Reusable sections, blocks and settings"}
                </p>
                <div className={"verify-line [border-top:1px_solid_var(--line)] [margin-top:auto] [padding-top:12px] [color:#b9c3ad] [font-size:12px] [line-height:1.55]"}>
                  <strong>
                    {"Verify:"}
                  </strong>
                  {" Test theme editor controls"}
                </div>
              </div>
              <div className={"feature-card [border:1px_solid_var(--line)] [border-radius:12px] [padding:22px] [background:var(--surface)] [min-width:0] [transition:border-color_.2s,transform_.2s] hover:[border-color:#66784a] hover:[transform:translateY(-2px)] max-[760px]:[padding:16px]"}>
                <span className={"feature-icon"}>
                  <svg className={""} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.65"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
                    <path d={"M6 3h8l4 4v14H6zM14 3v5h4M9 12h6M9 16h6"} />
                  </svg>
                </span>
                <h3>
                  {"App snippets"}
                </h3>
                <p>
                  {"Compatible app blocks or embeds"}
                </p>
                <div className={"verify-line [border-top:1px_solid_var(--line)] [margin-top:auto] [padding-top:12px] [color:#b9c3ad] [font-size:12px] [line-height:1.55]"}>
                  <strong>
                    {"Verify:"}
                  </strong>
                  {" Test installation and core features"}
                </div>
              </div>
              <div className={"feature-card [border:1px_solid_var(--line)] [border-radius:12px] [padding:22px] [background:var(--surface)] [min-width:0] [transition:border-color_.2s,transform_.2s] hover:[border-color:#66784a] hover:[transform:translateY(-2px)] max-[760px]:[padding:16px]"}>
                <span className={"feature-icon"}>
                  <svg className={""} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.65"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
                    <rect x={"3"} y={"4"} width={"18"} height={"16"} rx={"2"} />
                    <path d={"M3 9h18M9 9v11"} />
                  </svg>
                </span>
                <h3>
                  {"Product content"}
                </h3>
                <p>
                  {"Metafields or structured content"}
                </p>
                <div className={"verify-line [border-top:1px_solid_var(--line)] [margin-top:auto] [padding-top:12px] [color:#b9c3ad] [font-size:12px] [line-height:1.55]"}>
                  <strong>
                    {"Verify:"}
                  </strong>
                  {" Verify dynamic sources"}
                </div>
              </div>
              <div className={"feature-card [border:1px_solid_var(--line)] [border-radius:12px] [padding:22px] [background:var(--surface)] [min-width:0] [transition:border-color_.2s,transform_.2s] hover:[border-color:#66784a] hover:[transform:translateY(-2px)] max-[760px]:[padding:16px]"}>
                <span className={"feature-icon"}>
                  <svg className={""} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.65"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
                    <path d={"M20 7v5h-5M4 17v-5h5M5 10a7 7 0 0 1 12-4l3 6M19 14a7 7 0 0 1-12 4l-3-6"} />
                  </svg>
                </span>
                <h3>
                  {"Visual layout"}
                </h3>
                <p>
                  {"Updated or replacement theme"}
                </p>
                <div className={"verify-line [border-top:1px_solid_var(--line)] [margin-top:auto] [padding-top:12px] [color:#b9c3ad] [font-size:12px] [line-height:1.55]"}>
                  <strong>
                    {"Verify:"}
                  </strong>
                  {" Compare responsive key pages"}
                </div>
              </div>
              <div className={"feature-card [border:1px_solid_var(--line)] [border-radius:12px] [padding:22px] [background:var(--surface)] [min-width:0] [transition:border-color_.2s,transform_.2s] hover:[border-color:#66784a] hover:[transform:translateY(-2px)] max-[760px]:[padding:16px]"}>
                <span className={"feature-icon"}>
                  <svg className={""} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.65"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
                    <path d={"M12 3 4 7v5c0 5 3.5 8 8 9 4.5-1 8-4 8-9V7l-8-4Z"} />
                    <path d={"m8 12 2.5 2.5L16 9"} />
                  </svg>
                </span>
                <h3>
                  {"Published theme"}
                </h3>
                <p>
                  {"Development copy and release plan"}
                </p>
                <div className={"verify-line [border-top:1px_solid_var(--line)] [margin-top:auto] [padding-top:12px] [color:#b9c3ad] [font-size:12px] [line-height:1.55]"}>
                  <strong>
                    {"Verify:"}
                  </strong>
                  {" Test preview and rollback"}
                </div>
              </div>
            </div>
          </section>
          {"\n"}
          <section className={"article-section reveal [padding:0_0_52px] [margin:0_0_52px] [border-bottom:1px_solid_var(--line)] [scroll-margin-top:16px] max-[760px]:[padding-bottom:38px] max-[760px]:[margin-bottom:38px]"} id={"comparison"}>
            <h2>
              {"Compare the implementation paths"}
            </h2>
            <p>
              {"Use these comparisons as a planning guide rather than a guarantee that one approach is always better. Review the specific source, store configuration and requirements."}
            </p>
            <div className={"comparison-grid [display:grid] [gap:12px] [margin:24px_0]"}>
              <div className={"compare-pair [border:1px_solid_var(--line)] [border-radius:12px] [overflow:hidden] [background:var(--surface)]"}>
                <h3>
                  {"Templates"}
                </h3>
                <div className={"pair-columns [display:grid] [grid-template-columns:1fr_1fr]"}>
                  <div>
                    <small>
                      {"Vintage theme"}
                    </small>
                    <p>
                      {"Legacy Liquid layouts may be tightly coupled"}
                    </p>
                  </div>
                  <div>
                    <small>
                      {"Online Store 2.0 theme"}
                    </small>
                    <p>
                      {"Eligible JSON layouts with configurable sections"}
                    </p>
                  </div>
                </div>
              </div>
              <div className={"compare-pair [border:1px_solid_var(--line)] [border-radius:12px] [overflow:hidden] [background:var(--surface)]"}>
                <h3>
                  {"Apps"}
                </h3>
                <div className={"pair-columns [display:grid] [grid-template-columns:1fr_1fr]"}>
                  <div>
                    <small>
                      {"Vintage theme"}
                    </small>
                    <p>
                      {"Injected snippets and manual modifications"}
                    </p>
                  </div>
                  <div>
                    <small>
                      {"Online Store 2.0 theme"}
                    </small>
                    <p>
                      {"Supported app blocks and embeds where available"}
                    </p>
                  </div>
                </div>
              </div>
              <div className={"compare-pair [border:1px_solid_var(--line)] [border-radius:12px] [overflow:hidden] [background:var(--surface)]"}>
                <h3>
                  {"Product information"}
                </h3>
                <div className={"pair-columns [display:grid] [grid-template-columns:1fr_1fr]"}>
                  <div>
                    <small>
                      {"Vintage theme"}
                    </small>
                    <p>
                      {"Hardcoded text and custom code"}
                    </p>
                  </div>
                  <div>
                    <small>
                      {"Online Store 2.0 theme"}
                    </small>
                    <p>
                      {"Structured content and dynamic sources where appropriate"}
                    </p>
                  </div>
                </div>
              </div>
              <div className={"compare-pair [border:1px_solid_var(--line)] [border-radius:12px] [overflow:hidden] [background:var(--surface)]"}>
                <h3>
                  {"Editorial changes"}
                </h3>
                <div className={"pair-columns [display:grid] [grid-template-columns:1fr_1fr]"}>
                  <div>
                    <small>
                      {"Vintage theme"}
                    </small>
                    <p>
                      {"May require code edits"}
                    </p>
                  </div>
                  <div>
                    <small>
                      {"Online Store 2.0 theme"}
                    </small>
                    <p>
                      {"Reusable section settings and templates"}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>
          {"\n"}
          <section className={"article-section reveal [padding:0_0_52px] [margin:0_0_52px] [border-bottom:1px_solid_var(--line)] [scroll-margin-top:16px] max-[760px]:[padding-bottom:38px] max-[760px]:[margin-bottom:38px]"} id={"developer-process"}>
            <h2>
              {"My theme development workflow"}
            </h2>
            <p>
              {"I prefer a phased approach with clear acceptance criteria and approval before a live release."}
            </p>
            <div className={"stage-grid [display:grid] [grid-template-columns:repeat(2,minmax(0,1fr))] [gap:12px] [margin-top:24px] max-[760px]:[gap:10px]"}>
              <div className={"step-body [border:1px_solid_var(--line)] [border-radius:12px] [padding:17px_19px] [background:var(--surface)] max-[420px]:[padding:14px]"}>
                <span className={"step-mark [margin-top:0] [transform:translateY(15px)] [width:42px] [height:42px] [background:var(--surface2)] [border:1px_solid_rgba(198,255,61,.3)] [border-radius:50%] [color:var(--lime)] [display:grid] [place-items:center]"}>
                  <svg className={""} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.65"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
                    <path d={"M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01"} />
                  </svg>
                </span>
                <h3>
                  {"Audit the current theme"}
                </h3>
                <p>
                  {"Inventory templates, snippets, apps and custom functionality."}
                </p>
              </div>
              <div className={"step-body [border:1px_solid_var(--line)] [border-radius:12px] [padding:17px_19px] [background:var(--surface)] max-[420px]:[padding:14px]"}>
                <span className={"step-mark [margin-top:0] [transform:translateY(15px)] [width:42px] [height:42px] [background:var(--surface2)] [border:1px_solid_rgba(198,255,61,.3)] [border-radius:50%] [color:var(--lime)] [display:grid] [place-items:center]"}>
                  <svg className={""} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.65"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
                    <path d={"m12 3 9 5-9 5-9-5 9-5Zm-9 9 9 5 9-5m-18 4 9 5 9-5"} />
                  </svg>
                </span>
                <h3>
                  {"Choose a theme upgrade path"}
                </h3>
                <p>
                  {"Decide which design elements stay and which should be replaced."}
                </p>
              </div>
              <div className={"step-body [border:1px_solid_var(--line)] [border-radius:12px] [padding:17px_19px] [background:var(--surface)] max-[420px]:[padding:14px]"}>
                <span className={"step-mark [margin-top:0] [transform:translateY(15px)] [width:42px] [height:42px] [background:var(--surface2)] [border:1px_solid_rgba(198,255,61,.3)] [border-radius:50%] [color:var(--lime)] [display:grid] [place-items:center]"}>
                  <svg className={""} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.65"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
                    <path d={"m8 6-6 6 6 6m8-12 6 6-6 6m-3-15-4 18"} />
                  </svg>
                </span>
                <h3>
                  {"Rebuild template architecture"}
                </h3>
                <p>
                  {"Create sections, schema settings, blocks and reusable layouts."}
                </p>
              </div>
              <div className={"step-body [border:1px_solid_var(--line)] [border-radius:12px] [padding:17px_19px] [background:var(--surface)] max-[420px]:[padding:14px]"}>
                <span className={"step-mark [margin-top:0] [transform:translateY(15px)] [width:42px] [height:42px] [background:var(--surface2)] [border:1px_solid_rgba(198,255,61,.3)] [border-radius:50%] [color:var(--lime)] [display:grid] [place-items:center]"}>
                  <svg className={""} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.65"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
                    <path d={"M12 3 4 7v5c0 5 3.5 8 8 9 4.5-1 8-4 8-9V7l-8-4Z"} />
                    <path d={"m8 12 2.5 2.5L16 9"} />
                  </svg>
                </span>
                <h3>
                  {"Reconnect content and apps"}
                </h3>
                <p>
                  {"Map metafields, custom content and compatible extensions."}
                </p>
              </div>
              <div className={"step-body [border:1px_solid_var(--line)] [border-radius:12px] [padding:17px_19px] [background:var(--surface)] max-[420px]:[padding:14px]"}>
                <span className={"step-mark [margin-top:0] [transform:translateY(15px)] [width:42px] [height:42px] [background:var(--surface2)] [border:1px_solid_rgba(198,255,61,.3)] [border-radius:50%] [color:var(--lime)] [display:grid] [place-items:center]"}>
                  <svg className={""} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.65"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
                    <path d={"M20 7v5h-5M4 17v-5h5M5 10a7 7 0 0 1 12-4l3 6M19 14a7 7 0 0 1-12 4l-3-6"} />
                  </svg>
                </span>
                <h3>
                  {"Test in preview"}
                </h3>
                <p>
                  {"Compare desktop/mobile, product interactions, structured data and performance."}
                </p>
              </div>
              <div className={"step-body [border:1px_solid_var(--line)] [border-radius:12px] [padding:17px_19px] [background:var(--surface)] max-[420px]:[padding:14px]"}>
                <span className={"step-mark [margin-top:0] [transform:translateY(15px)] [width:42px] [height:42px] [background:var(--surface2)] [border:1px_solid_rgba(198,255,61,.3)] [border-radius:50%] [color:var(--lime)] [display:grid] [place-items:center]"}>
                  <svg className={""} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.65"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
                    <path d={"m5 12 4 4L19 6"} />
                  </svg>
                </span>
                <h3>
                  {"Publish and hand over"}
                </h3>
                <p>
                  {"Retain the previous theme as appropriate and document editor workflows."}
                </p>
              </div>
            </div>
          </section>
          {"\n"}
          <section className={"article-section reveal [padding:0_0_52px] [margin:0_0_52px] [border-bottom:1px_solid_var(--line)] [scroll-margin-top:16px] max-[760px]:[padding-bottom:38px] max-[760px]:[margin-bottom:38px]"} id={"developer-checklist"}>
            <h2>
              {"Theme readiness checklist"}
            </h2>
            <p className={"checklist-lead [color:var(--muted)] [font-size:14px]"}>
              {"Before publishing the replacement theme, review these checks with the merchant or responsible team. Expand each item for the validation details."}
            </p>
            <div className={"accordions [display:grid] [gap:10px] [margin-top:24px]"}>
              <div className={"faq [border:1px_solid_var(--line)] [background:var(--surface)] [border-radius:11px] [overflow:hidden]"}>
                <h3>
                  <button type={"button"} id={"check-1-button"} aria-expanded={"false"} aria-controls={"check-1-panel"}>
                    <span>
                      {"Legacy templates"}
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
                      {"Planned implementation: JSON templates and relevant Liquid sections. Validation: Check template assignments. Record any gaps or limitations and agree on the acceptance criteria before release."}
                    </p>
                  </div>
                </div>
              </div>
              <div className={"faq [border:1px_solid_var(--line)] [background:var(--surface)] [border-radius:11px] [overflow:hidden]"}>
                <h3>
                  <button type={"button"} id={"check-2-button"} aria-expanded={"false"} aria-controls={"check-2-panel"}>
                    <span>
                      {"Custom hardcoded features"}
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
                      {"Planned implementation: Reusable sections, blocks and settings. Validation: Test theme editor controls. Record any gaps or limitations and agree on the acceptance criteria before release."}
                    </p>
                  </div>
                </div>
              </div>
              <div className={"faq [border:1px_solid_var(--line)] [background:var(--surface)] [border-radius:11px] [overflow:hidden]"}>
                <h3>
                  <button type={"button"} id={"check-3-button"} aria-expanded={"false"} aria-controls={"check-3-panel"}>
                    <span>
                      {"App snippets"}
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
                      {"Planned implementation: Compatible app blocks or embeds. Validation: Test installation and core features. Record any gaps or limitations and agree on the acceptance criteria before release."}
                    </p>
                  </div>
                </div>
              </div>
              <div className={"faq [border:1px_solid_var(--line)] [background:var(--surface)] [border-radius:11px] [overflow:hidden]"}>
                <h3>
                  <button type={"button"} id={"check-4-button"} aria-expanded={"false"} aria-controls={"check-4-panel"}>
                    <span>
                      {"Product content"}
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
                      {"Planned implementation: Metafields or structured content. Validation: Verify dynamic sources. Record any gaps or limitations and agree on the acceptance criteria before release."}
                    </p>
                  </div>
                </div>
              </div>
              <div className={"faq [border:1px_solid_var(--line)] [background:var(--surface)] [border-radius:11px] [overflow:hidden]"}>
                <h3>
                  <button type={"button"} id={"check-5-button"} aria-expanded={"false"} aria-controls={"check-5-panel"}>
                    <span>
                      {"Visual layout"}
                    </span>
                    <svg className={"faq-icon [width:22px] [height:22px] [flex:none] [color:var(--lime)]"} viewBox={"0 0 24 24"} fill={"none"} aria-hidden={"true"}>
                      <path className={"v"} d={"M12 5v14"} stroke={"currentColor"} strokeWidth={"1.8"} strokeLinecap={"round"} />
                      <path d={"M5 12h14"} stroke={"currentColor"} strokeWidth={"1.8"} strokeLinecap={"round"} />
                    </svg>
                  </button>
                </h3>
                <div className={"faq-panel [height:auto] [overflow:hidden] [transition:height_.35s_cubic-bezier(.2,.7,.2,1)]"} id={"check-5-panel"} role={"region"} aria-labelledby={"check-5-button"}>
                  <div className={"faq-content [padding:0_21px_20px] [color:#bfc5b8] max-[420px]:[padding:0_16px_16px]"}>
                    <p>
                      {"Planned implementation: Updated or replacement theme. Validation: Compare responsive key pages. Record any gaps or limitations and agree on the acceptance criteria before release."}
                    </p>
                  </div>
                </div>
              </div>
              <div className={"faq [border:1px_solid_var(--line)] [background:var(--surface)] [border-radius:11px] [overflow:hidden]"}>
                <h3>
                  <button type={"button"} id={"check-6-button"} aria-expanded={"false"} aria-controls={"check-6-panel"}>
                    <span>
                      {"Published theme"}
                    </span>
                    <svg className={"faq-icon [width:22px] [height:22px] [flex:none] [color:var(--lime)]"} viewBox={"0 0 24 24"} fill={"none"} aria-hidden={"true"}>
                      <path className={"v"} d={"M12 5v14"} stroke={"currentColor"} strokeWidth={"1.8"} strokeLinecap={"round"} />
                      <path d={"M5 12h14"} stroke={"currentColor"} strokeWidth={"1.8"} strokeLinecap={"round"} />
                    </svg>
                  </button>
                </h3>
                <div className={"faq-panel [height:auto] [overflow:hidden] [transition:height_.35s_cubic-bezier(.2,.7,.2,1)]"} id={"check-6-panel"} role={"region"} aria-labelledby={"check-6-button"}>
                  <div className={"faq-content [padding:0_21px_20px] [color:#bfc5b8] max-[420px]:[padding:0_16px_16px]"}>
                    <p>
                      {"Planned implementation: Development copy and release plan. Validation: Test preview and rollback. Record any gaps or limitations and agree on the acceptance criteria before release."}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>
          {"\n"}
          <section className={"article-section reveal [padding:0_0_52px] [margin:0_0_52px] [border-bottom:1px_solid_var(--line)] [scroll-margin-top:16px] max-[760px]:[padding-bottom:38px] max-[760px]:[margin-bottom:38px]"} id={"success-metrics"}>
            <h2>
              {"How I measure the quality of the theme"}
            </h2>
            <p>
              {"Set a baseline before the work and compare the same outcomes afterward. Actual results depend on the store, implementation and business context."}
            </p>
            <div className={"metrics [display:grid] [grid-template-columns:repeat(2,minmax(0,1fr))] [gap:12px] [margin:24px_0]"}>
              <div className={"metric [padding:17px_18px] [border:1px_solid_var(--line)] [border-radius:12px] [background:var(--surface)] [position:relative] [overflow:hidden] before:[content:\"\"] before:[position:absolute] before:[top:0] before:[left:0] before:[width:32px] before:[height:2px] before:[background:var(--lime)]"}>
                <h3>
                  <svg className={""} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.65"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
                    <path d={"m5 12 4 4L19 6"} />
                  </svg>
                  {"Editor usability"}
                </h3>
                <p>
                  {"Time staff need for routine content changes."}
                </p>
              </div>
              <div className={"metric [padding:17px_18px] [border:1px_solid_var(--line)] [border-radius:12px] [background:var(--surface)] [position:relative] [overflow:hidden] before:[content:\"\"] before:[position:absolute] before:[top:0] before:[left:0] before:[width:32px] before:[height:2px] before:[background:var(--lime)]"}>
                <h3>
                  <svg className={""} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.65"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
                    <path d={"M20 7v5h-5M4 17v-5h5M5 10a7 7 0 0 1 12-4l3 6M19 14a7 7 0 0 1-12 4l-3-6"} />
                  </svg>
                  {"Template coverage"}
                </h3>
                <p>
                  {"Check representative product, collection and page layouts."}
                </p>
              </div>
              <div className={"metric [padding:17px_18px] [border:1px_solid_var(--line)] [border-radius:12px] [background:var(--surface)] [position:relative] [overflow:hidden] before:[content:\"\"] before:[position:absolute] before:[top:0] before:[left:0] before:[width:32px] before:[height:2px] before:[background:var(--lime)]"}>
                <h3>
                  <svg className={""} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.65"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
                    <path d={"M4 4v16h16M8 15l4-4 3 3 5-6"} />
                  </svg>
                  {"Performance"}
                </h3>
                <p>
                  {"Measure Core Web Vitals and script impact before and after."}
                </p>
              </div>
              <div className={"metric [padding:17px_18px] [border:1px_solid_var(--line)] [border-radius:12px] [background:var(--surface)] [position:relative] [overflow:hidden] before:[content:\"\"] before:[position:absolute] before:[top:0] before:[left:0] before:[width:32px] before:[height:2px] before:[background:var(--lime)]"}>
                <h3>
                  <svg className={""} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.65"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
                    <circle cx={"12"} cy={"12"} r={"9"} />
                    <path d={"M12 7v5l4 2"} />
                  </svg>
                  {"App functionality"}
                </h3>
                <p>
                  {"Validate app blocks and shopping workflows after publishing."}
                </p>
              </div>
            </div>
          </section>
          {"\n"}
          <section className={"article-section reveal [padding:0_0_52px] [margin:0_0_52px] [border-bottom:1px_solid_var(--line)] [scroll-margin-top:16px] max-[760px]:[padding-bottom:38px] max-[760px]:[margin-bottom:38px]"} id={"faq"}>
            <h2>
              {"Shopify 2.0 Migration FAQs"}
            </h2>
            <div className={"accordions [display:grid] [gap:10px] [margin-top:24px]"}>
              <div className={"faq [border:1px_solid_var(--line)] [background:var(--surface)] [border-radius:11px] [overflow:hidden]"}>
                <h3>
                  <button type={"button"} id={"faq-1-button"} aria-expanded={"false"} aria-controls={"faq-1-panel"}>
                    <span>
                      {"What is a Shopify 2.0 migration?"}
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
                      {"It is a theme upgrade to the Online Store 2.0 architecture, using eligible JSON templates, reusable sections, app blocks and dynamic content."}
                    </p>
                  </div>
                </div>
              </div>
              <div className={"faq [border:1px_solid_var(--line)] [background:var(--surface)] [border-radius:11px] [overflow:hidden]"}>
                <h3>
                  <button type={"button"} id={"faq-2-button"} aria-expanded={"false"} aria-controls={"faq-2-panel"}>
                    <span>
                      {"How do I know if my Shopify theme is vintage?"}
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
                      {"Look at template files and theme editor behavior. A theme may be customized, so version alone is not a complete test."}
                    </p>
                  </div>
                </div>
              </div>
              <div className={"faq [border:1px_solid_var(--line)] [background:var(--surface)] [border-radius:11px] [overflow:hidden]"}>
                <h3>
                  <button type={"button"} id={"faq-3-button"} aria-expanded={"false"} aria-controls={"faq-3-panel"}>
                    <span>
                      {"Will I lose my design in a Shopify 2.0 migration?"}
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
                      {"Not necessarily. I can plan a close visual rebuild or a redesign, but interactions and theme-specific features need deliberate recreation and QA."}
                    </p>
                  </div>
                </div>
              </div>
              <div className={"faq [border:1px_solid_var(--line)] [background:var(--surface)] [border-radius:11px] [overflow:hidden]"}>
                <h3>
                  <button type={"button"} id={"faq-4-button"} aria-expanded={"false"} aria-controls={"faq-4-panel"}>
                    <span>
                      {"Will the upgrade affect my SEO?"}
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
                      {"Store URLs usually do not need to change for a theme-only upgrade, but metadata, structured data, links and rendering must still be tested."}
                    </p>
                  </div>
                </div>
              </div>
              <div className={"faq [border:1px_solid_var(--line)] [background:var(--surface)] [border-radius:11px] [overflow:hidden]"}>
                <h3>
                  <button type={"button"} id={"faq-5-button"} aria-expanded={"false"} aria-controls={"faq-5-panel"}>
                    <span>
                      {"How long does a Shopify 2.0 migration take?"}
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
                      {"Time depends on custom templates, apps, content and how much of the design changes. Test the development theme before publishing."}
                    </p>
                  </div>
                </div>
              </div>
              <div className={"faq [border:1px_solid_var(--line)] [background:var(--surface)] [border-radius:11px] [overflow:hidden]"}>
                <h3>
                  <button type={"button"} id={"faq-6-button"} aria-expanded={"false"} aria-controls={"faq-6-panel"}>
                    <span>
                      {"Do I have to upgrade to Shopify 2.0?"}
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
                      {"A working vintage theme does not require an immediate redesign just because it is older. Evaluate maintainability, feature requirements and the cost of future changes."}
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
                {"Planning an Online Store 2.0 upgrade?"}
              </h2>
              <p>
                {"Share your theme, apps and custom features. I can help evaluate the best upgrade path."}
              </p>
            </div>
            <a className={"btn [display:inline-flex] [align-items:center] [gap:10px] [border-radius:8px] [padding:13px_16px] [font-weight:750] [font-size:14px] [border:1px_solid_var(--lime)] [background:var(--lime)] [color:#11140d] [white-space:nowrap] [flex:none]"} href={"/contact"}>
              {"Claim Free Website Audit"}
              <svg className={""} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.65"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
                <path d={"M5 12h14m-6-6 6 6-6 6"} />
              </svg>
            </a>
          </section>
        </article>
      </div>
    </main>
    <footer className={"footer-note [padding:0_0_38px] [color:#84897f] [font-size:12px] [text-align:center] max-[760px]:[padding-bottom:28px]"}>
      {"Written by Deepak Sharma Â· Freelance Full-Stack Developer"}
    </footer>
      </>
    </ReferenceBlogArticle>
  );
}
