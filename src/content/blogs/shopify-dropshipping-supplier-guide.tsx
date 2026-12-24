import ImportedGuideArticle from "./ImportedGuideArticle";

const styles = String.raw`
*,:after,:before {
  --tw-border-spacing-x:0;
  --tw-border-spacing-y:0;
  --tw-translate-x:0;
  --tw-translate-y:0;
  --tw-rotate:0;
  --tw-skew-x:0;
  --tw-skew-y:0;
  --tw-scale-x:1;
  --tw-scale-y:1;
  --tw-pan-x: ;
  --tw-pan-y: ;
  --tw-pinch-zoom: ;
  --tw-scroll-snap-strictness:proximity;
  --tw-gradient-from-position: ;
  --tw-gradient-via-position: ;
  --tw-gradient-to-position: ;
  --tw-ordinal: ;
  --tw-slashed-zero: ;
  --tw-numeric-figure: ;
  --tw-numeric-spacing: ;
  --tw-numeric-fraction: ;
  --tw-ring-inset: ;
  --tw-ring-offset-width:0px;
  --tw-ring-offset-color:#fff;
  --tw-ring-color:rgba(59,130,246,.5);
  --tw-ring-offset-shadow:0 0 #0000;
  --tw-ring-shadow:0 0 #0000;
  --tw-shadow:0 0 #0000;
  --tw-shadow-colored:0 0 #0000;
  --tw-blur: ;
  --tw-brightness: ;
  --tw-contrast: ;
  --tw-grayscale: ;
  --tw-hue-rotate: ;
  --tw-invert: ;
  --tw-saturate: ;
  --tw-sepia: ;
  --tw-drop-shadow: ;
  --tw-backdrop-blur: ;
  --tw-backdrop-brightness: ;
  --tw-backdrop-contrast: ;
  --tw-backdrop-grayscale: ;
  --tw-backdrop-hue-rotate: ;
  --tw-backdrop-invert: ;
  --tw-backdrop-opacity: ;
  --tw-backdrop-saturate: ;
  --tw-backdrop-sepia: ;
  --tw-contain-size: ;
  --tw-contain-layout: ;
  --tw-contain-paint: ;
  --tw-contain-style: ;
}
::backdrop {
  --tw-border-spacing-x:0;
  --tw-border-spacing-y:0;
  --tw-translate-x:0;
  --tw-translate-y:0;
  --tw-rotate:0;
  --tw-skew-x:0;
  --tw-skew-y:0;
  --tw-scale-x:1;
  --tw-scale-y:1;
  --tw-pan-x: ;
  --tw-pan-y: ;
  --tw-pinch-zoom: ;
  --tw-scroll-snap-strictness:proximity;
  --tw-gradient-from-position: ;
  --tw-gradient-via-position: ;
  --tw-gradient-to-position: ;
  --tw-ordinal: ;
  --tw-slashed-zero: ;
  --tw-numeric-figure: ;
  --tw-numeric-spacing: ;
  --tw-numeric-fraction: ;
  --tw-ring-inset: ;
  --tw-ring-offset-width:0px;
  --tw-ring-offset-color:#fff;
  --tw-ring-color:rgba(59,130,246,.5);
  --tw-ring-offset-shadow:0 0 #0000;
  --tw-ring-shadow:0 0 #0000;
  --tw-shadow:0 0 #0000;
  --tw-shadow-colored:0 0 #0000;
  --tw-blur: ;
  --tw-brightness: ;
  --tw-contrast: ;
  --tw-grayscale: ;
  --tw-hue-rotate: ;
  --tw-invert: ;
  --tw-saturate: ;
  --tw-sepia: ;
  --tw-drop-shadow: ;
  --tw-backdrop-blur: ;
  --tw-backdrop-brightness: ;
  --tw-backdrop-contrast: ;
  --tw-backdrop-grayscale: ;
  --tw-backdrop-hue-rotate: ;
  --tw-backdrop-invert: ;
  --tw-backdrop-opacity: ;
  --tw-backdrop-saturate: ;
  --tw-backdrop-sepia: ;
  --tw-contain-size: ;
  --tw-contain-layout: ;
  --tw-contain-paint: ;
  --tw-contain-style: ;
}
/*! tailwindcss v3.4.17 | MIT License | https://tailwindcss.com*/
*,:after,:before {
  box-sizing:border-box;
  border:0 solid #e5e7eb;
}
:after,:before {
  --tw-content:"";
}
:host,html {
  line-height:1.5;
  -webkit-text-size-adjust:100%;
  -moz-tab-size:4;
  -o-tab-size:4;
  tab-size:4;
  font-family:ui-sans-serif,system-ui,sans-serif,Apple Color Emoji,Segoe UI Emoji,Segoe UI Symbol,Noto Color Emoji;
  font-feature-settings:normal;
  font-variation-settings:normal;
  -webkit-tap-highlight-color:transparent;
}
body {
  margin:0;
  line-height:inherit;
}
hr {
  height:0;
  color:inherit;
  border-top-width:1px;
}
abbr:where([title]) {
  -webkit-text-decoration:underline dotted;
  text-decoration:underline dotted;
}
h1,h2,h3,h4,h5,h6 {
  font-size:inherit;
  font-weight:inherit;
}
a {
  color:#c6ff3d;
  text-decoration:inherit;
}
b,strong {
  font-weight:bolder;
}
code,kbd,pre,samp {
  font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,Liberation Mono,Courier New,monospace;
  font-feature-settings:normal;
  font-variation-settings:normal;
  font-size:1em;
}
small {
  font-size:80%;
}
sub,sup {
  font-size:75%;
  line-height:0;
  position:relative;
  vertical-align:baseline;
}
sub {
  bottom:-.25em;
}
sup {
  top:-.5em;
}
table {
  text-indent:0;
  border-color:inherit;
  border-collapse:collapse;
}
button,input,optgroup,select,textarea {
  font-family:inherit;
  font-feature-settings:inherit;
  font-variation-settings:inherit;
  font-size:100%;
  font-weight:inherit;
  line-height:inherit;
  letter-spacing:inherit;
  color:inherit;
  margin:0;
  padding:0;
}
button,select {
  text-transform:none;
}
button,input:where([type=button]),input:where([type=reset]),input:where([type=submit]) {
  -webkit-appearance:button;
  background-color:transparent;
  background-image:none;
}
:-moz-focusring {
  outline:auto;
}
:-moz-ui-invalid {
  box-shadow:none;
}
progress {
  vertical-align:baseline;
}
::-webkit-inner-spin-button,::-webkit-outer-spin-button {
  height:auto;
}
[type=search] {
  -webkit-appearance:textfield;
  outline-offset:-2px;
}
::-webkit-search-decoration {
  -webkit-appearance:none;
}
::-webkit-file-upload-button {
  -webkit-appearance:button;
  font:inherit;
}
summary {
  display:list-item;
}
blockquote,dd,dl,figure,h1,h2,h3,h4,h5,h6,hr,p,pre {
  margin:0;
}
fieldset {
  margin:0;
}
fieldset,legend {
  padding:0;
}
menu,ol,ul {
  list-style:none;
  margin:0;
  padding:0;
}
dialog {
  padding:0;
}
textarea {
  resize:vertical;
}
input::-moz-placeholder,textarea::-moz-placeholder {
  opacity:1;
  color:#9ca3af;
}
input::placeholder,textarea::placeholder {
  opacity:1;
  color:#9ca3af;
}
[role=button],button {
  cursor:pointer;
}
:disabled {
  cursor:default;
}
audio,canvas,embed,iframe,img,object,svg,video {
  display:block;
  vertical-align:middle;
}
img,video {
  max-width:100%;
  height:auto;
}
[hidden]:where(:not([hidden=until-found])) {
  display:none;
}
.sr-only {
  position:absolute;
  width:1px;
  height:1px;
  padding:0;
  margin:-1px;
  overflow:hidden;
  clip:rect(0,0,0,0);
  white-space:nowrap;
  border-width:0;
}
.visible {
  visibility:visible;
}
.static {
  position:static;
}
.fixed {
  position:fixed;
}
.relative {
  position:relative;
}
.inset-x-0 {
  left:0;
  right:0;
}
.top-0 {
  top:0;
}
.z-50 {
  z-index:50;
}
.m-0 {
  margin:0;
}
.mx-auto {
  margin-left:auto;
  margin-right:auto;
}
.my-7 {
  margin-top:1.75rem;
  margin-bottom:1.75rem;
}
.my-8 {
  margin-top:2rem;
  margin-bottom:2rem;
}
.mb-1 {
  margin-bottom:.25rem;
}
.mb-2 {
  margin-bottom:.5rem;
}
.mb-3 {
  margin-bottom:.75rem;
}
.mb-4 {
  margin-bottom:1rem;
}
.mb-5 {
  margin-bottom:1.25rem;
}
.mb-6 {
  margin-bottom:1.5rem;
}
.ml-1 {
  margin-left:.25rem;
}
.mt-0\.5 {
  margin-top:.125rem;
}
.mt-1 {
  margin-top:.25rem;
}
.mt-2 {
  margin-top:.5rem;
}
.mt-3 {
  margin-top:.75rem;
}
.mt-4 {
  margin-top:1rem;
}
.mt-5 {
  margin-top:1.25rem;
}
.mt-6 {
  margin-top:1.5rem;
}
.mt-7 {
  margin-top:1.75rem;
}
.mt-8 {
  margin-top:2rem;
}
.block {
  display:block;
}
.inline {
  display:inline;
}
.flex {
  display:flex;
}
.inline-flex {
  display:inline-flex;
}
.table {
  display:table;
}
.grid {
  display:grid;
}
.contents {
  display:contents;
}
.hidden {
  display:none;
}
.h-1 {
  height:.25rem;
}
.h-1\.5 {
  height:.375rem;
}
.h-10 {
  height:2.5rem;
}
.h-12 {
  height:3rem;
}
.h-4 {
  height:1rem;
}
.h-5 {
  height:1.25rem;
}
.h-7 {
  height:1.75rem;
}
.h-9 {
  height:2.25rem;
}
.h-full {
  height:100%;
}
.min-h-12 {
  min-height:3rem;
}
.w-0 {
  width:0;
}
.w-10 {
  width:2.5rem;
}
.w-12 {
  width:3rem;
}
.w-4 {
  width:1rem;
}
.w-5 {
  width:1.25rem;
}
.w-7 {
  width:1.75rem;
}
.w-9 {
  width:2.25rem;
}
.w-fit {
  width:-moz-fit-content;
  width:fit-content;
}
.w-full {
  width:100%;
}
.min-w-0 {
  min-width:0;
}
.min-w-\[115px\] {
  min-width:115px;
}
.min-w-\[180px\] {
  min-width:180px;
}
.max-w-\[1240px\] {
  max-width:1240px;
}
.max-w-\[620px\] {
  max-width:620px;
}
.max-w-\[650px\] {
  max-width:650px;
}
.flex-1 {
  flex:1 1 0%;
}
.shrink-0 {
  flex-shrink:0;
}
.border-collapse {
  border-collapse:collapse;
}
.cursor-pointer {
  cursor:pointer;
}
.resize {
  resize:both;
}
.scroll-mt-24 {
  scroll-margin-top:6rem;
}
.list-disc {
  list-style-type:disc;
}
.grid-cols-3 {
  grid-template-columns:repeat(3,minmax(0,1fr));
}
.flex-wrap {
  flex-wrap:wrap;
}
.place-items-center {
  place-items:center;
}
.items-start {
  align-items:flex-start;
}
.items-end {
  align-items:flex-end;
}
.items-center {
  align-items:center;
}
.justify-center {
  justify-content:center;
}
.justify-between {
  justify-content:space-between;
}
.gap-10 {
  gap:2.5rem;
}
.gap-2 {
  gap:.5rem;
}
.gap-3 {
  gap:.75rem;
}
.gap-4 {
  gap:1rem;
}
.gap-5 {
  gap:1.25rem;
}
.gap-9 {
  gap:2.25rem;
}
.gap-x-5 {
  -moz-column-gap:1.25rem;
  column-gap:1.25rem;
}
.gap-y-3 {
  row-gap:.75rem;
}
.space-y-1>:not([hidden])~:not([hidden]) {
  --tw-space-y-reverse:0;
  margin-top:calc(.25rem*(1 - var(--tw-space-y-reverse)));
  margin-bottom:calc(.25rem*var(--tw-space-y-reverse));
}
.space-y-2>:not([hidden])~:not([hidden]) {
  --tw-space-y-reverse:0;
  margin-top:calc(.5rem*(1 - var(--tw-space-y-reverse)));
  margin-bottom:calc(.5rem*var(--tw-space-y-reverse));
}
.overflow-hidden {
  overflow:hidden;
}
.overflow-visible {
  overflow:visible;
}
.overflow-x-auto {
  overflow-x:auto;
}
.rounded-2xl {
  border-radius:1rem;
}
.rounded-full {
  border-radius:9999px;
}
.rounded-lg {
  border-radius:.5rem;
}
.rounded-xl {
  border-radius:.75rem;
}
.rounded-r-md {
  border-top-right-radius:.375rem;
  border-bottom-right-radius:.375rem;
}
.border {
  border-width:1px;
}
.border-b {
  border-bottom-width:1px;
}
.border-l-2 {
  border-left-width:2px;
}
.border-t {
  border-top-width:1px;
}
.border-\[\#30352c\] {
  --tw-border-opacity:1;
  border-color:rgb(48 53 44/var(--tw-border-opacity,1));
}
.border-\[\#444d38\] {
  --tw-border-opacity:1;
  border-color:rgb(68 77 56/var(--tw-border-opacity,1));
}
.border-\[\#455638\] {
  --tw-border-opacity:1;
  border-color:rgb(69 86 56/var(--tw-border-opacity,1));
}
.border-\[\#465c30\] {
  --tw-border-opacity:1;
  border-color:rgb(70 92 48/var(--tw-border-opacity,1));
}
.border-\[\#536b36\] {
  --tw-border-opacity:1;
  border-color:rgb(83 107 54/var(--tw-border-opacity,1));
}
.border-\[\#597c34\] {
  --tw-border-opacity:1;
  border-color:rgb(89 124 52/var(--tw-border-opacity,1));
}
.border-\[\#607f32\] {
  --tw-border-opacity:1;
  border-color:rgb(96 127 50/var(--tw-border-opacity,1));
}
.border-\[\#668b3b\] {
  --tw-border-opacity:1;
  border-color:rgb(102 139 59/var(--tw-border-opacity,1));
}
.border-\[\#c6ff3d\] {
  --tw-border-opacity:1;
  border-color:rgb(198 255 61/var(--tw-border-opacity,1));
}
.border-transparent {
  border-color:transparent;
}
.bg-\[\#121311\] {
  --tw-bg-opacity:1;
  background-color:rgb(18 19 17/var(--tw-bg-opacity,1));
}
.bg-\[\#191b18\] {
  --tw-bg-opacity:1;
  background-color:rgb(25 27 24/var(--tw-bg-opacity,1));
}
.bg-\[\#20231e\] {
  --tw-bg-opacity:1;
  background-color:rgb(32 35 30/var(--tw-bg-opacity,1));
}
.bg-\[\#202a19\] {
  --tw-bg-opacity:1;
  background-color:rgb(32 42 25/var(--tw-bg-opacity,1));
}
.bg-\[\#26321b\] {
  --tw-bg-opacity:1;
  background-color:rgb(38 50 27/var(--tw-bg-opacity,1));
}
.bg-\[\#30352c\] {
  --tw-bg-opacity:1;
  background-color:rgb(48 53 44/var(--tw-bg-opacity,1));
}
.bg-\[\#c6ff3d\] {
  --tw-bg-opacity:1;
  background-color:rgb(198 255 61/var(--tw-bg-opacity,1));
}
.bg-\[linear-gradient\(135deg\2c \#26321b\2c \#191b18\)\] {
  background-image:linear-gradient(135deg,#26321b,#191b18);
}
.bg-\[radial-gradient\(ellipse_at_78\%_20\%\2c \#222b16_0\%\2c \#121311_61\%\)\] {
  background-image:radial-gradient(ellipse at 78% 20%,#222b16 0,#121311 61%);
}
.bg-\[radial-gradient\(ellipse_at_top_right\2c \#344820\2c \#191b18_75\%\)\] {
  background-image:radial-gradient(ellipse at top right,#344820,#191b18 75%);
}
.p-3 {
  padding:.75rem;
}
.p-4 {
  padding:1rem;
}
.p-5 {
  padding:1.25rem;
}
.p-6 {
  padding:1.5rem;
}
.px-3 {
  padding-left:.75rem;
  padding-right:.75rem;
}
.px-4 {
  padding-left:1rem;
  padding-right:1rem;
}
.px-5 {
  padding-left:1.25rem;
  padding-right:1.25rem;
}
.py-10 {
  padding-top:2.5rem;
  padding-bottom:2.5rem;
}
.py-12 {
  padding-top:3rem;
  padding-bottom:3rem;
}
.py-2 {
  padding-top:.5rem;
  padding-bottom:.5rem;
}
.py-3 {
  padding-top:.75rem;
  padding-bottom:.75rem;
}
.py-5 {
  padding-top:1.25rem;
  padding-bottom:1.25rem;
}
.py-7 {
  padding-top:1.75rem;
  padding-bottom:1.75rem;
}
.pb-10 {
  padding-bottom:2.5rem;
}
.pb-12 {
  padding-bottom:3rem;
}
.pb-14 {
  padding-bottom:3.5rem;
}
.pb-5 {
  padding-bottom:1.25rem;
}
.pl-4 {
  padding-left:1rem;
}
.pl-5 {
  padding-left:1.25rem;
}
.pt-12 {
  padding-top:3rem;
}
.pt-4 {
  padding-top:1rem;
}
.pt-6 {
  padding-top:1.5rem;
}
.text-left {
  text-align:left;
}
.align-top {
  vertical-align:top;
}
.text-2xl {
  font-size:1.5rem;
  line-height:2rem;
}
.text-3xl {
  font-size:1.875rem;
  line-height:2.25rem;
}
.text-\[10px\] {
  font-size:10px;
}
.text-\[13px\] {
  font-size:13px;
}
.text-\[16px\] {
  font-size:16px;
}
.text-\[17px\] {
  font-size:17px;
}
.text-\[18px\] {
  font-size:18px;
}
.text-\[19px\] {
  font-size:19px;
}
.text-\[clamp\(26px\2c 3\.3vw\2c 40px\)\] {
  font-size:clamp(26px,3.3vw,40px);
}
.text-\[clamp\(38px\2c 5vw\2c 68px\)\] {
  font-size:clamp(38px,5vw,68px);
}
.text-base {
  font-size:1rem;
  line-height:1.5rem;
}
.text-lg {
  font-size:1.125rem;
  line-height:1.75rem;
}
.text-sm {
  font-size:.875rem;
  line-height:1.25rem;
}
.text-xs {
  font-size:.75rem;
  line-height:1rem;
}
.font-bold {
  font-weight:700;
}
.font-medium {
  font-weight:500;
}
.font-semibold {
  font-weight:600;
}
.uppercase {
  text-transform:uppercase;
}
.leading-\[1\.03\] {
  line-height:1.03;
}
.leading-\[1\.13\] {
  line-height:1.13;
}
.leading-\[1\.75\] {
  line-height:1.75;
}
.leading-\[1\.7\] {
  line-height:1.7;
}
.leading-\[1\.85\] {
  line-height:1.85;
}
.leading-relaxed {
  line-height:1.625;
}
.leading-snug {
  line-height:1.375;
}
.leading-tight {
  line-height:1.25;
}
.tracking-\[-\.045em\] {
  letter-spacing:-.045em;
}
.tracking-\[-\.06em\] {
  letter-spacing:-.06em;
}
.tracking-\[\.13em\] {
  letter-spacing:.13em;
}
.tracking-tight {
  letter-spacing:-.025em;
}
.tracking-wider {
  letter-spacing:.05em;
}
.text-\[\#121311\] {
  --tw-text-opacity:1;
  color:rgb(18 19 17/var(--tw-text-opacity,1));
}
.text-\[\#a5aaa0\] {
  --tw-text-opacity:1;
  color:rgb(165 170 160/var(--tw-text-opacity,1));
}
.text-\[\#aeb4a7\] {
  --tw-text-opacity:1;
  color:rgb(174 180 167/var(--tw-text-opacity,1));
}
.text-\[\#c3c8bd\] {
  --tw-text-opacity:1;
  color:rgb(195 200 189/var(--tw-text-opacity,1));
}
.text-\[\#c6ff3d\] {
  --tw-text-opacity:1;
  color:rgb(198 255 61/var(--tw-text-opacity,1));
}
.text-\[\#dbe1d3\] {
  --tw-text-opacity:1;
  color:rgb(219 225 211/var(--tw-text-opacity,1));
}
.text-\[\#dfe4da\] {
  --tw-text-opacity:1;
  color:rgb(223 228 218/var(--tw-text-opacity,1));
}
.text-\[\#e1e7d9\] {
  --tw-text-opacity:1;
  color:rgb(225 231 217/var(--tw-text-opacity,1));
}
.text-\[\#e6eddc\] {
  --tw-text-opacity:1;
  color:rgb(230 237 220/var(--tw-text-opacity,1));
}
.text-\[\#f7f8f4\] {
  --tw-text-opacity:1;
  color:rgb(247 248 244/var(--tw-text-opacity,1));
}
.text-white {
  --tw-text-opacity:1;
  color:rgb(255 255 255/var(--tw-text-opacity,1));
}
.underline {
  text-decoration-line:underline;
}
.decoration-\[\#526a36\] {
  text-decoration-color:#526a36;
}
.underline-offset-4 {
  text-underline-offset:4px;
}
.antialiased {
  -webkit-font-smoothing:antialiased;
  -moz-osx-font-smoothing:grayscale;
}
.accent-\[\#c6ff3d\] {
  accent-color:#c6ff3d;
}
.ring {
  --tw-ring-offset-shadow:var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);
  --tw-ring-shadow:var(--tw-ring-inset) 0 0 0 calc(3px + var(--tw-ring-offset-width)) var(--tw-ring-color);
  box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow,0 0 #0000);
}
.filter {
  filter:var(--tw-blur) var(--tw-brightness) var(--tw-contrast) var(--tw-grayscale) var(--tw-hue-rotate) var(--tw-invert) var(--tw-saturate) var(--tw-sepia) var(--tw-drop-shadow);
}
.transition {
  transition-property:color,background-color,border-color,text-decoration-color,fill,stroke,opacity,box-shadow,transform,filter,-webkit-backdrop-filter;
  transition-property:color,background-color,border-color,text-decoration-color,fill,stroke,opacity,box-shadow,transform,filter,backdrop-filter;
  transition-property:color,background-color,border-color,text-decoration-color,fill,stroke,opacity,box-shadow,transform,filter,backdrop-filter,-webkit-backdrop-filter;
  transition-timing-function:cubic-bezier(.4,0,.2,1);
  transition-duration:.15s;
}
.transition-all {
  transition-property:all;
  transition-timing-function:cubic-bezier(.4,0,.2,1);
  transition-duration:.15s;
}
.ease-in-out {
  transition-timing-function:cubic-bezier(.4,0,.2,1);
}
.first\:pt-0:first-child {
  padding-top:0;
}
.last\:border-0:last-child {
  border-width:0;
}
.hover\:border-\[\#8cb643\]:hover {
  --tw-border-opacity:1;
  border-color:rgb(140 182 67/var(--tw-border-opacity,1));
}
.hover\:bg-\[\#20231e\]:hover {
  --tw-bg-opacity:1;
  background-color:rgb(32 35 30/var(--tw-bg-opacity,1));
}
.hover\:bg-\[\#262c1c\]:hover {
  --tw-bg-opacity:1;
  background-color:rgb(38 44 28/var(--tw-bg-opacity,1));
}
.hover\:bg-\[\#26321b\]:hover {
  --tw-bg-opacity:1;
  background-color:rgb(38 50 27/var(--tw-bg-opacity,1));
}
.hover\:bg-\[\#dcff83\]:hover {
  --tw-bg-opacity:1;
  background-color:rgb(220 255 131/var(--tw-bg-opacity,1));
}
.hover\:text-\[\#c6ff3d\]:hover {
  --tw-text-opacity:1;
  color:rgb(198 255 61/var(--tw-text-opacity,1));
}
.hover\:text-white:hover {
  --tw-text-opacity:1;
  color:rgb(255 255 255/var(--tw-text-opacity,1));
}
.hover\:decoration-\[\#c6ff3d\]:hover {
  text-decoration-color:#c6ff3d;
}
.focus\:not-sr-only:focus {
  position:static;
  width:auto;
  height:auto;
  padding:0;
  margin:0;
  overflow:visible;
  clip:auto;
  white-space:normal;
}
.focus\:fixed:focus {
  position:fixed;
}
.focus\:left-4:focus {
  left:1rem;
}
.focus\:top-4:focus {
  top:1rem;
}
.focus\:z-50:focus {
  z-index:50;
}
.focus\:rounded-lg:focus {
  border-radius:.5rem;
}
.focus\:border-\[\#c6ff3d\]:focus {
  --tw-border-opacity:1;
  border-color:rgb(198 255 61/var(--tw-border-opacity,1));
}
.focus\:bg-\[\#c6ff3d\]:focus {
  --tw-bg-opacity:1;
  background-color:rgb(198 255 61/var(--tw-bg-opacity,1));
}
.focus\:p-3:focus {
  padding:.75rem;
}
.focus\:text-\[\#121311\]:focus {
  --tw-text-opacity:1;
  color:rgb(18 19 17/var(--tw-text-opacity,1));
}
.focus\:outline-none:focus {
  outline:2px solid transparent;
  outline-offset:2px;
}
.focus-visible\:outline:focus-visible {
  outline-style:solid;
}
.focus-visible\:outline-2:focus-visible {
  outline-width:2px;
}
.focus-visible\:outline-offset-4:focus-visible {
  outline-offset:4px;
}
.focus-visible\:outline-\[\#c6ff3d\]:focus-visible {
  outline-color:#c6ff3d;
}
@media (min-width:640px) {
  .sm\:block {
    display:block;
  }
  .sm\:grid-cols-2 {
    grid-template-columns:repeat(2,minmax(0,1fr));
  }
  .sm\:gap-3 {
    gap:.75rem;
  }
  .sm\:p-4 {
    padding:1rem;
  }
  .sm\:p-5 {
    padding:1.25rem;
  }
  .sm\:p-7 {
    padding:1.75rem;
  }
  .sm\:p-9 {
    padding:2.25rem;
  }
  .sm\:px-5 {
    padding-left:1.25rem;
    padding-right:1.25rem;
  }
  .sm\:px-8 {
    padding-left:2rem;
    padding-right:2rem;
  }
  .sm\:text-4xl {
    font-size:2.25rem;
    line-height:2.5rem;
  }
}
@media (min-width:1024px) {
  .lg\:sticky {
    position:sticky;
  }
  .lg\:top-6 {
    top:1.5rem;
  }
  .lg\:block {
    display:block;
  }
  .lg\:hidden {
    display:none;
  }
  .lg\:max-h-\[calc\(100vh-48px\)\] {
    max-height:calc(100vh - 48px);
  }
  .lg\:grid-cols-\[1\.1fr_\.9fr\] {
    grid-template-columns:1.1fr .9fr;
  }
  .lg\:grid-cols-\[250px_minmax\(0\2c 1fr\)\] {
    grid-template-columns:250px minmax(0,1fr);
  }
  .lg\:gap-14 {
    gap:3.5rem;
  }
  .lg\:gap-16 {
    gap:4rem;
  }
  .lg\:overflow-auto {
    overflow:auto;
  }
  .lg\:py-16 {
    padding-top:4rem;
    padding-bottom:4rem;
  }
  .lg\:pb-20 {
    padding-bottom:5rem;
  }
  .lg\:pt-20 {
    padding-top:5rem;
  }
}
html {
  scroll-behavior:smooth;
  scroll-padding-top:84px;
}
body {
  font-family:Inter,ui-sans-serif,system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;
}
::selection {
  background:#c6ff3d;
  color:#121311;
}
a:focus-visible,button:focus-visible,input:focus-visible,select:focus-visible,summary:focus-visible {
  outline:2px solid #c6ff3d;
  outline-offset:4px;
}
summary::-webkit-details-marker {
  display:none;
}
summary {
  list-style:none;
}
details[open] summary svg {
  transform:rotate(180deg);
}
[data-toc][aria-current="location"] {
  color:#c6ff3d;
  background:#26321b;
  border-left-color:#c6ff3d;
}
.motion-float {
  animation:float 5s ease-in-out infinite;
  transform-box:fill-box;
  transform-origin:center;
}
.motion-dash {
  animation:dash 2s linear infinite;
}
.motion-pulse {
  animation:pulse 2.8s ease-in-out infinite;
}
.motion-ring {
  animation:ring 2.8s ease-in-out infinite;
  transform-box:fill-box;
  transform-origin:center;
}
.motion-bars {
  animation:bars 5s ease-in-out infinite;
  transform-box:fill-box;
  transform-origin:left;
}
.motion-pulse:nth-child(2n) {
  animation-delay:-1.2s;
}
@keyframes float {
  50% {
    transform:translateY(-7px);
  }
}
@keyframes dash {
  to {
    stroke-dashoffset:-28;
  }
}
@keyframes pulse {
  50% {
    opacity:.46;
  }
}
@keyframes ring {
  70%,100% {
    transform:scale(1.5);
    opacity:0;
  }
}
@keyframes bars {
  50% {
    transform:scaleX(.84);
  }
}
@media (prefers-reduced-motion:reduce) {
  html {
    scroll-behavior:auto;
  }
  *,*::before,*::after {
    animation:none!important;
    transition:none!important;
  }
}
@media print {
  body {
    background:#fff!important;
    color:#111!important;
  }
  header,main,section,article,aside,footer,div {
    background:transparent!important;
  }
  p,h1,h2,h3,li,td,th,summary {
    color:#111!important;
  }
  [data-no-print] {
    display:none!important;
  }
}
[data-toc] {
  overflow-wrap:anywhere;
  line-height:1.4;
}
html {
  scroll-padding-top:24px;
}
details[open] summary svg:first-child {
  transform:none;
}
`;

export default function GuideArticle() {
  return (
    <ImportedGuideArticle
      slug="shopify-dropshipping-supplier-guide"
      title="Shopify Dropshipping & Supplier Guide (2027) | Deepak Sharma"
      description="Learn how to launch Shopify dropshipping and print-on-demand, vet suppliers, calculate margins, avoid common mistakes and automate fulfillment."
      styles={styles}
    >
      <a
        href="#article"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-[#c6ff3d] focus:p-3 focus:text-[#121311]"
      >
        Skip to article
      </a>
      <div
        className="fixed inset-x-0 top-0 z-50 h-1 bg-[#30352c]"
        data-no-print=""
      >
        <div
          id="reading-progress"
          className="h-full w-0 bg-[#c6ff3d]"
         />
      </div>

      <section
        className="relative overflow-hidden border-b border-[#30352c] bg-[radial-gradient(ellipse_at_78%_20%,#222b16_0%,#121311_61%)]"
      >
        <div
          className="mx-auto grid max-w-[1240px] items-center gap-10 px-5 pb-14 pt-12 sm:px-8 lg:grid-cols-[1.1fr_.9fr] lg:gap-14 lg:pb-20 lg:pt-20"
        >
          <div>
            <h1
              className="mb-6 text-[clamp(38px,5vw,68px)] font-bold leading-[1.03] tracking-[-.06em]"
            >
              Build a dropshipping business:{" "}
              <span
                className="text-[#c6ff3d]"
              >
                Sourcing, margins and fulfillment
              </span>
            </h1>
            <p
              className="max-w-[620px] text-[18px] leading-[1.75] text-[#c3c8bd]"
            >
              Understand how supplier-led fulfillment works, validate products before investing in promotion, calculate realistic contribution margins, and design a Shopify store that earns customer trust.
            </p>
            <div
              className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3 text-sm text-[#a5aaa0]"
            >
              <span
                className="flex items-center gap-3"
              >
                <span
                  className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-[#465c30] bg-[#202a19] text-xs font-bold text-[#c6ff3d]"
                >
                  DS
                </span>
                <span>
                  <strong
                    className="block text-sm text-white"
                  >
                    Deepak Sharma
                  </strong>
                  <span
                    className="text-xs"
                  >
                    Freelance Shopify Developer · 5+ Years of Experience
                  </span>
                </span>
              </span>
            </div>
          </div>
          <div
            className="min-w-0"
          >
            <svg
              viewBox="0 0 520 380"
              className="relative w-full overflow-visible"
              role="img"
              aria-label="Supplier to storefront to fulfillment and customer network"
            >
              <defs>
                <pattern
                  id="grid"
                  width="24"
                  height="24"
                  patternUnits="userSpaceOnUse"
                >
                  <path
                    d="M24 0H0V24"
                    fill="none"
                    stroke="#34402c"
                    strokeOpacity=".43"
                   />
                </pattern>
                <radialGradient
                  id="artglow"
                >
                  <stop
                    stopColor="#78a130"
                    stopOpacity=".19"
                   />
                  <stop
                    offset="1"
                    stopColor="#121311"
                    stopOpacity="0"
                   />
                </radialGradient>
              </defs>
              <rect
                x="0"
                y="0"
                width="520"
                height="380"
                rx="26"
                fill="url(#artglow)"
               />
              <rect
                x="0"
                y="0"
                width="520"
                height="380"
                rx="26"
                fill="url(#grid)"
               />
              <g
                fontFamily="Inter,system-ui,sans-serif"
              >
                <rect
                  x="178"
                  y="108"
                  width="164"
                  height="152"
                  rx="22"
                  fill="#25331d"
                  stroke="#83ab43"
                 />
                <text
                  x="260"
                  y="137"
                  fontSize="12"
                  fill="#c6ff3d"
                  fontWeight="700"
                  textAnchor="middle"
                >
                  FULFILLMENT
                </text>
                <g
                  className="motion-float"
                >
                  <path
                    d="m212 169 48-28 48 28-48 28-48-28v52l48 28 48-28v-52M260 197v52m-24-94 48 28"
                    fill="#1a2715"
                    stroke="#c6ff3d"
                    strokeWidth="2.3"
                    strokeLinejoin="round"
                   />
                </g>
                <rect
                  x="26"
                  y="46"
                  width="124"
                  height="65"
                  rx="13"
                  fill="#1c2419"
                  stroke="#4d633a"
                 />
                <text
                  x="40"
                  y="72"
                  fontSize="12"
                  fill="#c6ff3d"
                  fontWeight="700"
                  textAnchor="start"
                >
                  SUPPLIER
                </text>
                <text
                  x="40"
                  y="91"
                  fontSize="11"
                  fill="#b8c1ad"
                  fontWeight="500"
                  textAnchor="start"
                >
                  samples
                </text>
                <rect
                  x="370"
                  y="46"
                  width="124"
                  height="65"
                  rx="13"
                  fill="#1c2419"
                  stroke="#4d633a"
                 />
                <text
                  x="384"
                  y="72"
                  fontSize="12"
                  fill="#c6ff3d"
                  fontWeight="700"
                  textAnchor="start"
                >
                  STORE
                </text>
                <text
                  x="384"
                  y="91"
                  fontSize="11"
                  fill="#b8c1ad"
                  fontWeight="500"
                  textAnchor="start"
                >
                  orders
                </text>
                <rect
                  x="26"
                  y="270"
                  width="124"
                  height="65"
                  rx="13"
                  fill="#1c2419"
                  stroke="#4d633a"
                 />
                <text
                  x="40"
                  y="296"
                  fontSize="12"
                  fill="#c6ff3d"
                  fontWeight="700"
                  textAnchor="start"
                >
                  STOCK
                </text>
                <text
                  x="40"
                  y="315"
                  fontSize="11"
                  fill="#b8c1ad"
                  fontWeight="500"
                  textAnchor="start"
                >
                  sync
                </text>
                <rect
                  x="370"
                  y="270"
                  width="124"
                  height="65"
                  rx="13"
                  fill="#1c2419"
                  stroke="#4d633a"
                 />
                <text
                  x="384"
                  y="296"
                  fontSize="12"
                  fill="#c6ff3d"
                  fontWeight="700"
                  textAnchor="start"
                >
                  CUSTOMER
                </text>
                <text
                  x="384"
                  y="315"
                  fontSize="11"
                  fill="#b8c1ad"
                  fontWeight="500"
                  textAnchor="start"
                >
                  tracking
                </text>
                <path
                  d="M150 80 H215 V108"
                  fill="none"
                  stroke="#c6ff3d"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeDasharray="5 9"
                  className="motion-dash"
                 />
                <path
                  d="M370 80 H305 V108"
                  fill="none"
                  stroke="#c6ff3d"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeDasharray="5 9"
                  className="motion-dash"
                 />
                <path
                  d="M178 226 H121 V270"
                  fill="none"
                  stroke="#c6ff3d"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeDasharray="5 9"
                  className="motion-dash"
                 />
                <path
                  d="M342 226 H400 V270"
                  fill="none"
                  stroke="#c6ff3d"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeDasharray="5 9"
                  className="motion-dash"
                 />
                <circle
                  cx="121"
                  cy="226"
                  r="5"
                  fill="#c6ff3d"
                  className="motion-pulse"
                 />
                <circle
                  cx="121"
                  cy="226"
                  r="11"
                  fill="none"
                  stroke="#c6ff3d"
                  opacity=".35"
                  className="motion-ring"
                 />
                <circle
                  cx="400"
                  cy="226"
                  r="5"
                  fill="#c6ff3d"
                  className="motion-pulse"
                 />
                <circle
                  cx="400"
                  cy="226"
                  r="11"
                  fill="none"
                  stroke="#c6ff3d"
                  opacity=".35"
                  className="motion-ring"
                 />
              </g>
            </svg>
            <div
              className="mt-3 grid grid-cols-3 gap-2 sm:gap-3"
            >
              <div
                className="rounded-2xl border border-[#30352c] bg-[#191b18] min-w-0 p-3"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  className="mb-2 h-5 w-5 text-[#c6ff3d]"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path
                    d="m3 8 9-5 9 5-9 5-9-5v9l9 5 9-5V8M12 13v9"
                   />
                </svg>
                <p
                  className="text-sm font-bold leading-tight"
                >
                  Source
                </p>
                <p
                  className="mt-1 text-xs leading-snug text-[#a5aaa0]"
                >
                  Verify suppliers
                </p>
              </div>
              <div
                className="rounded-2xl border border-[#30352c] bg-[#191b18] min-w-0 p-3"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  className="mb-2 h-5 w-5 text-[#c6ff3d]"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path
                    d="M3 3h2l2 13h11l3-9H6m3 13h.01M18 20h.01"
                   />
                </svg>
                <p
                  className="text-sm font-bold leading-tight"
                >
                  Sell
                </p>
                <p
                  className="mt-1 text-xs leading-snug text-[#a5aaa0]"
                >
                  Validate demand
                </p>
              </div>
              <div
                className="rounded-2xl border border-[#30352c] bg-[#191b18] min-w-0 p-3"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  className="mb-2 h-5 w-5 text-[#c6ff3d]"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path
                    d="M3 6h12v11H3zM15 10h4l3 4v3h-7M6 20h.01M19 20h.01"
                   />
                </svg>
                <p
                  className="text-sm font-bold leading-tight"
                >
                  Ship
                </p>
                <p
                  className="mt-1 text-xs leading-snug text-[#a5aaa0]"
                >
                  Reliable fulfillment
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <main
        id="article"
        className="mx-auto grid max-w-[1240px] items-start gap-9 px-5 py-10 sm:px-8 lg:grid-cols-[250px_minmax(0,1fr)] lg:gap-16 lg:py-16"
      >

        <aside
          className="min-w-0 lg:sticky lg:top-[78px] lg:max-h-[calc(100vh-48px)] lg:overflow-auto"
          data-no-print=""
        >
          <div
            className="rounded-2xl border border-[#30352c] bg-[#191b18] p-4"
          >
            <details
              className="lg:hidden"
            >
              <summary
                className="flex cursor-pointer items-center justify-between gap-3 font-bold"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  className="h-5 w-5 text-[#c6ff3d]"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path
                    d="M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01"
                   />
                </svg>
                {" "}On this page{" "}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  className="h-5 w-5 shrink-0"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path
                    d="m6 9 6 6 6-6"
                   />
                </svg>
              </summary>
              <nav
                aria-label="Mobile contents"
                className="mt-4 space-y-1"
              >
                <a
                  data-toc=""
                  href="#short-answer"
                  className="block rounded-r-md border-l-2 border-transparent px-3 py-2 text-[13px] leading-snug text-[#aeb4a7] transition hover:bg-[#20231e] hover:text-white"
                >
                  Quick answer
                </a>
                <a
                  data-toc=""
                  href="#dropshipping"
                  className="block rounded-r-md border-l-2 border-transparent px-3 py-2 text-[13px] leading-snug text-[#aeb4a7] transition hover:bg-[#20231e] hover:text-white"
                >
                  Starting a dropshipping store
                </a>
                <a
                  data-toc=""
                  href="#suppliers"
                  className="block rounded-r-md border-l-2 border-transparent px-3 py-2 text-[13px] leading-snug text-[#aeb4a7] transition hover:bg-[#20231e] hover:text-white"
                >
                  Finding reliable suppliers
                </a>
                <a
                  data-toc=""
                  href="#pod"
                  className="block rounded-r-md border-l-2 border-transparent px-3 py-2 text-[13px] leading-snug text-[#aeb4a7] transition hover:bg-[#20231e] hover:text-white"
                >
                  Print-on-demand guide
                </a>
                <a
                  data-toc=""
                  href="#failures"
                  className="block rounded-r-md border-l-2 border-transparent px-3 py-2 text-[13px] leading-snug text-[#aeb4a7] transition hover:bg-[#20231e] hover:text-white"
                >
                  9 dropshipping mistakes
                </a>
                <a
                  data-toc=""
                  href="#profit"
                  className="block rounded-r-md border-l-2 border-transparent px-3 py-2 text-[13px] leading-snug text-[#aeb4a7] transition hover:bg-[#20231e] hover:text-white"
                >
                  Profit per order
                </a>
                <a
                  data-toc=""
                  href="#fulfillment"
                  className="block rounded-r-md border-l-2 border-transparent px-3 py-2 text-[13px] leading-snug text-[#aeb4a7] transition hover:bg-[#20231e] hover:text-white"
                >
                  Supplier apps &amp; fulfillment
                </a>
                <a
                  data-toc=""
                  href="#calculator"
                  className="block rounded-r-md border-l-2 border-transparent px-3 py-2 text-[13px] leading-snug text-[#aeb4a7] transition hover:bg-[#20231e] hover:text-white"
                >
                  Contribution calculator
                </a>
                <a
                  data-toc=""
                  href="#example"
                  className="block rounded-r-md border-l-2 border-transparent px-3 py-2 text-[13px] leading-snug text-[#aeb4a7] transition hover:bg-[#20231e] hover:text-white"
                >
                  Practical example
                </a>
                <a
                  data-toc=""
                  href="#checklist"
                  className="block rounded-r-md border-l-2 border-transparent px-3 py-2 text-[13px] leading-snug text-[#aeb4a7] transition hover:bg-[#20231e] hover:text-white"
                >
                  Implementation checklist
                </a>
                <a
                  data-toc=""
                  href="#faq"
                  className="block rounded-r-md border-l-2 border-transparent px-3 py-2 text-[13px] leading-snug text-[#aeb4a7] transition hover:bg-[#20231e] hover:text-white"
                >
                  FAQs
                </a>
                <a
                  data-toc=""
                  href="#sources"
                  className="block rounded-r-md border-l-2 border-transparent px-3 py-2 text-[13px] leading-snug text-[#aeb4a7] transition hover:bg-[#20231e] hover:text-white"
                >
                  Sources &amp; further reading
                </a>
              </nav>
            </details>
            <div
              className="hidden lg:block"
            >
              <h2
                className="mb-4 text-xs font-bold uppercase tracking-[.13em] text-[#a5aaa0]"
              >
                On this page
              </h2>
              <nav
                aria-label="Article contents"
                className="space-y-1"
              >
                <a
                  data-toc=""
                  href="#short-answer"
                  className="block rounded-r-md border-l-2 border-transparent px-3 py-2 text-[13px] leading-snug text-[#aeb4a7] transition hover:bg-[#20231e] hover:text-white"
                >
                  Quick answer
                </a>
                <a
                  data-toc=""
                  href="#dropshipping"
                  className="block rounded-r-md border-l-2 border-transparent px-3 py-2 text-[13px] leading-snug text-[#aeb4a7] transition hover:bg-[#20231e] hover:text-white"
                >
                  Starting a dropshipping store
                </a>
                <a
                  data-toc=""
                  href="#suppliers"
                  className="block rounded-r-md border-l-2 border-transparent px-3 py-2 text-[13px] leading-snug text-[#aeb4a7] transition hover:bg-[#20231e] hover:text-white"
                >
                  Finding reliable suppliers
                </a>
                <a
                  data-toc=""
                  href="#pod"
                  className="block rounded-r-md border-l-2 border-transparent px-3 py-2 text-[13px] leading-snug text-[#aeb4a7] transition hover:bg-[#20231e] hover:text-white"
                >
                  Print-on-demand guide
                </a>
                <a
                  data-toc=""
                  href="#failures"
                  className="block rounded-r-md border-l-2 border-transparent px-3 py-2 text-[13px] leading-snug text-[#aeb4a7] transition hover:bg-[#20231e] hover:text-white"
                >
                  9 dropshipping mistakes
                </a>
                <a
                  data-toc=""
                  href="#profit"
                  className="block rounded-r-md border-l-2 border-transparent px-3 py-2 text-[13px] leading-snug text-[#aeb4a7] transition hover:bg-[#20231e] hover:text-white"
                >
                  Profit per order
                </a>
                <a
                  data-toc=""
                  href="#fulfillment"
                  className="block rounded-r-md border-l-2 border-transparent px-3 py-2 text-[13px] leading-snug text-[#aeb4a7] transition hover:bg-[#20231e] hover:text-white"
                >
                  Supplier apps &amp; fulfillment
                </a>
                <a
                  data-toc=""
                  href="#calculator"
                  className="block rounded-r-md border-l-2 border-transparent px-3 py-2 text-[13px] leading-snug text-[#aeb4a7] transition hover:bg-[#20231e] hover:text-white"
                >
                  Contribution calculator
                </a>
                <a
                  data-toc=""
                  href="#example"
                  className="block rounded-r-md border-l-2 border-transparent px-3 py-2 text-[13px] leading-snug text-[#aeb4a7] transition hover:bg-[#20231e] hover:text-white"
                >
                  Practical example
                </a>
                <a
                  data-toc=""
                  href="#checklist"
                  className="block rounded-r-md border-l-2 border-transparent px-3 py-2 text-[13px] leading-snug text-[#aeb4a7] transition hover:bg-[#20231e] hover:text-white"
                >
                  Implementation checklist
                </a>
                <a
                  data-toc=""
                  href="#faq"
                  className="block rounded-r-md border-l-2 border-transparent px-3 py-2 text-[13px] leading-snug text-[#aeb4a7] transition hover:bg-[#20231e] hover:text-white"
                >
                  FAQs
                </a>
                <a
                  data-toc=""
                  href="#sources"
                  className="block rounded-r-md border-l-2 border-transparent px-3 py-2 text-[13px] leading-snug text-[#aeb4a7] transition hover:bg-[#20231e] hover:text-white"
                >
                  Sources &amp; further reading
                </a>
              </nav>
            </div>
          </div>
        </aside>

        <article
          className="min-w-0"
        >

          <section
            id="short-answer"
            data-chapter=""
            className="scroll-mt-24 border-b border-[#30352c] pb-10"
          >
            <h2
              className="mb-4 text-[clamp(26px,3.3vw,40px)] font-bold leading-[1.13] tracking-[-.045em] text-[#f7f8f4]"
            >
              Quick answer
            </h2>
            <div
              className="rounded-2xl border border-[#607f32] bg-[linear-gradient(135deg,#26321b,#191b18)] p-5 sm:p-7"
            >
              <p
                className="text-[19px] font-medium leading-[1.75] text-[#e6eddc]"
              >
                Dropshipping is a fulfillment model in which a supplier ships orders to the customer. The merchant still owns the customer experience, pricing, product accuracy, refunds, compliance, marketing and support. A profitable store needs validated demand, dependable suppliers and positive contribution after every variable expense, not just a large markup.
              </p>
            </div>
            <p
              className="mt-4 text-xs leading-relaxed text-[#a5aaa0]"
            >
              2027 planning edition • Platform facts checked 24 December 2026. Pricing, availability and features may change; check linked official sources. Illustrative scenarios are not claims of past client results.
            </p>
          </section>

          <section
            id="dropshipping"
            data-chapter=""
            className="scroll-mt-24 border-b border-[#30352c] pb-12 pt-12 first:pt-0"
          >
            <h2
              className="mb-4 text-[clamp(26px,3.3vw,40px)] font-bold leading-[1.13] tracking-[-.045em] text-[#f7f8f4]"
            >
              Shopify Dropshipping in 2027: How to Build a Profitable Store Without Inventory
            </h2>
            <p
              className="mb-6 border-l-2 border-[#c6ff3d] pl-4 text-[18px] font-medium leading-[1.7] text-[#e1e7d9]"
            >
              Dropshipping reduces the need to purchase and store inventory upfront. It does not remove business risk or guarantee profit.
            </p>
            <p
              className="mb-5 text-[17px] leading-[1.85] text-[#c3c8bd]"
            >
              Start by choosing a specific customer and problem. A store selling a random selection of viral products competes largely on price and advertising. Research the customer's buying language, existing alternatives, delivery expectations, objections, return likelihood and willingness to pay. Verify that the product can actually be sold and shipped to your market.
            </p>
            <p
              className="mb-5 text-[17px] leading-[1.85] text-[#c3c8bd]"
            >
              Build a small catalog of products you can confidently explain and demonstrate. Order samples from suppliers and evaluate materials, sizing, packaging, tracking, delivery performance and the actual quality of product photos. Verify your rights to use supplier images and avoid counterfeit products, unsupported health claims or unauthorized trademarks.
            </p>
            <p
              className="mb-5 text-[17px] leading-[1.85] text-[#c3c8bd]"
            >
              Set your SKU system and map the supplier variant identifiers to Shopify variants. Test what happens when stock runs out, a customer edits an address, a supplier changes price or several items require different shipments. An app can help move data, but it does not automatically solve poor fulfillment.
            </p>
            <p
              className="mb-5 text-[17px] leading-[1.85] text-[#c3c8bd]"
            >
              Create product pages that describe what the buyer receives, sizes, materials, delivery estimates and returns. Make shipping promises based on real supplier service levels. Start with a limited marketing test and track net contribution rather than traffic volume or gross revenue alone.
            </p>
            <div
              className="my-7 grid gap-3 sm:grid-cols-2"
            >
              <div
                className="rounded-2xl border border-[#30352c] bg-[#191b18] flex gap-3 p-4"
              >
                <div
                  className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-[#455638] bg-[#26321b] text-[#c6ff3d]"
                >
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    className="h-4 w-4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path
                      d="M12 22a10 10 0 1 1 0-20 10 10 0 0 1 0 20Zm0-5a5 5 0 1 1 0-10 5 5 0 0 1 0 10Zm0-5h.01"
                     />
                  </svg>
                </div>
                <div>
                  <h3
                    className="mb-1 font-semibold leading-snug text-[#f7f8f4]"
                  >
                    Product fit
                  </h3>
                  <p
                    className="text-sm leading-relaxed text-[#a5aaa0]"
                  >
                    Confirm demand, legitimate sourcing, margin and legal selling eligibility.
                  </p>
                </div>
              </div>
              <div
                className="rounded-2xl border border-[#30352c] bg-[#191b18] flex gap-3 p-4"
              >
                <div
                  className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-[#455638] bg-[#26321b] text-[#c6ff3d]"
                >
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    className="h-4 w-4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path
                      d="M12 3 3 7v5c0 4 4 8 9 10 5-2 9-6 9-10V7z"
                     />
                  </svg>
                </div>
                <div>
                  <h3
                    className="mb-1 font-semibold leading-snug text-[#f7f8f4]"
                  >
                    Supplier reliability
                  </h3>
                  <p
                    className="text-sm leading-relaxed text-[#a5aaa0]"
                  >
                    Order samples, test tracking, document delivery and refund terms.
                  </p>
                </div>
              </div>
              <div
                className="rounded-2xl border border-[#30352c] bg-[#191b18] flex gap-3 p-4"
              >
                <div
                  className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-[#455638] bg-[#26321b] text-[#c6ff3d]"
                >
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    className="h-4 w-4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path
                      d="M3 10l2-6h14l2 6M3 10h18v3a3 3 0 0 1-6 0 3 3 0 0 1-6 0 3 3 0 0 1-6 0v-3Zm2 5v6h14v-6"
                     />
                  </svg>
                </div>
                <div>
                  <h3
                    className="mb-1 font-semibold leading-snug text-[#f7f8f4]"
                  >
                    Store experience
                  </h3>
                  <p
                    className="text-sm leading-relaxed text-[#a5aaa0]"
                  >
                    Explain product benefits honestly, variants, delivery and support clearly.
                  </p>
                </div>
              </div>
              <div
                className="rounded-2xl border border-[#30352c] bg-[#191b18] flex gap-3 p-4"
              >
                <div
                  className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-[#455638] bg-[#26321b] text-[#c6ff3d]"
                >
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    className="h-4 w-4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path
                      d="M5 2h14v20H5zM8 5h8v4H8zM8 12h.01m4 0h.01m4 0h.01M8 16h.01m4 0h.01m4 0h.01M8 19h.01m4 0h.01m4 0h.01"
                     />
                  </svg>
                </div>
                <div>
                  <h3
                    className="mb-1 font-semibold leading-snug text-[#f7f8f4]"
                  >
                    Economics
                  </h3>
                  <p
                    className="text-sm leading-relaxed text-[#a5aaa0]"
                  >
                    Measure real delivery expense, returns and acquisition cost before scaling.
                  </p>
                </div>
              </div>
            </div>
          </section>

          <section
            id="suppliers"
            data-chapter=""
            className="scroll-mt-24 border-b border-[#30352c] pb-12 pt-12 first:pt-0"
          >
            <h2
              className="mb-4 text-[clamp(26px,3.3vw,40px)] font-bold leading-[1.13] tracking-[-.045em] text-[#f7f8f4]"
            >
              Best Dropshipping Suppliers for Shopify: How to Find Reliable Partners &amp; Avoid Scams
            </h2>
            <p
              className="mb-6 border-l-2 border-[#c6ff3d] pl-4 text-[18px] font-medium leading-[1.7] text-[#e1e7d9]"
            >
              The best supplier is the one whose service and product quality match your promises to a specific customer.
            </p>
            <p
              className="mb-5 text-[17px] leading-[1.85] text-[#c3c8bd]"
            >
              Compare local wholesalers, direct manufacturers, print partners and established supplier platforms. A local fulfillment partner may have higher unit cost but improve delivery times and customer returns. International sourcing can broaden selection, but customs, duties and longer delivery must be understood before advertising.
            </p>
            <p
              className="mb-5 text-[17px] leading-[1.85] text-[#c3c8bd]"
            >
              Ask potential suppliers for business identity, location, product documentation, stock update frequency, fulfillment cut-off, delivery service levels, return address, defect handling, packing rules and tracking procedures. Assess answers in writing rather than relying on a large product catalog or online badge.
            </p>
            <p
              className="mb-5 text-[17px] leading-[1.85] text-[#c3c8bd]"
            >
              Test at least one order from the actual shipping region before onboarding. Inspect packaging, barcode labels, quality, and whether delivery estimates match observed performance. Repeat on a different variant or address where appropriate. Never accept a supplier's advertised shipping duration as a guarantee.
            </p>
            <p
              className="mb-5 text-[17px] leading-[1.85] text-[#c3c8bd]"
            >
              Watch for unexpected upfront charges, incomplete business information, requests to use unsafe payment arrangements, unverifiable tracking, inconsistent samples and pressure to order expensive memberships before testing. Verify the independent company's identity and contractual terms; no directory guarantees reliability.
            </p>
            <p
              className="mb-5 text-[17px] leading-[1.85] text-[#c3c8bd]"
            >
              Build a backup plan for high-selling products. A substitution cannot occur without the customer's knowledge if the product materially changes. Pause listings when stock information is unreliable, and notify buyers promptly if an order cannot be fulfilled.
            </p>
            <div
              className="my-7 overflow-x-auto rounded-2xl border border-[#30352c]"
              tabIndex={0}
              role="region"
              aria-label="Comparison table"
            >
              <table
                className="w-full border-collapse text-left text-sm leading-relaxed"
              >
                <thead
                  className="bg-[#26321b] text-[#c6ff3d]"
                >
                  <tr>
                    <th
                      scope="col"
                      className="min-w-[115px] p-3 font-bold sm:p-4"
                    >
                      Supplier test
                    </th>
                    <th
                      scope="col"
                      className="min-w-[115px] p-3 font-bold sm:p-4"
                    >
                      What to verify
                    </th>
                    <th
                      scope="col"
                      className="min-w-[115px] p-3 font-bold sm:p-4"
                    >
                      Reject when
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr
                    className="border-t border-[#30352c] bg-[#191b18]"
                  >
                    <td
                      className="p-3 align-top text-[#c3c8bd] sm:p-4"
                    >
                      Sample order
                    </td>
                    <td
                      className="p-3 align-top text-[#c3c8bd] sm:p-4"
                    >
                      Product, packing, tracking
                    </td>
                    <td
                      className="p-3 align-top text-[#c3c8bd] sm:p-4"
                    >
                      Sample materially differs
                    </td>
                  </tr>
                  <tr
                    className="border-t border-[#30352c] bg-[#191b18]"
                  >
                    <td
                      className="p-3 align-top text-[#c3c8bd] sm:p-4"
                    >
                      Stock feed
                    </td>
                    <td
                      className="p-3 align-top text-[#c3c8bd] sm:p-4"
                    >
                      Update frequency and exceptions
                    </td>
                    <td
                      className="p-3 align-top text-[#c3c8bd] sm:p-4"
                    >
                      Unavailable variants still listed
                    </td>
                  </tr>
                  <tr
                    className="border-t border-[#30352c] bg-[#191b18]"
                  >
                    <td
                      className="p-3 align-top text-[#c3c8bd] sm:p-4"
                    >
                      Returns
                    </td>
                    <td
                      className="p-3 align-top text-[#c3c8bd] sm:p-4"
                    >
                      Address and responsibility
                    </td>
                    <td
                      className="p-3 align-top text-[#c3c8bd] sm:p-4"
                    >
                      No workable defect process
                    </td>
                  </tr>
                  <tr
                    className="border-t border-[#30352c] bg-[#191b18]"
                  >
                    <td
                      className="p-3 align-top text-[#c3c8bd] sm:p-4"
                    >
                      Business identity
                    </td>
                    <td
                      className="p-3 align-top text-[#c3c8bd] sm:p-4"
                    >
                      Contact and documentation
                    </td>
                    <td
                      className="p-3 align-top text-[#c3c8bd] sm:p-4"
                    >
                      Identity or terms unverifiable
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div
              className="my-7 grid gap-3 sm:grid-cols-2"
            >
              <div
                className="rounded-2xl border border-[#30352c] bg-[#191b18] flex gap-3 p-4"
              >
                <div
                  className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-[#455638] bg-[#26321b] text-[#c6ff3d]"
                >
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    className="h-4 w-4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path
                      d="M12 3 3 7v5c0 4 4 8 9 10 5-2 9-6 9-10V7z"
                     />
                  </svg>
                </div>
                <div>
                  <h3
                    className="mb-1 font-semibold leading-snug text-[#f7f8f4]"
                  >
                    Quality and trust
                  </h3>
                  <p
                    className="text-sm leading-relaxed text-[#a5aaa0]"
                  >
                    Sample accuracy, documentation, legitimate brand rights and valid contact details.
                  </p>
                </div>
              </div>
              <div
                className="rounded-2xl border border-[#30352c] bg-[#191b18] flex gap-3 p-4"
              >
                <div
                  className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-[#455638] bg-[#26321b] text-[#c6ff3d]"
                >
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    className="h-4 w-4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path
                      d="M2 5h13v12H2zM15 9h4l3 4v4h-7M7 20a2 2 0 1 0 0-4 2 2 0 0 0 0 4Zm11 0a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z"
                     />
                  </svg>
                </div>
                <div>
                  <h3
                    className="mb-1 font-semibold leading-snug text-[#f7f8f4]"
                  >
                    Delivery and returns
                  </h3>
                  <p
                    className="text-sm leading-relaxed text-[#a5aaa0]"
                  >
                    Shipping origin, tracking accuracy, written defect and return policies.
                  </p>
                </div>
              </div>
              <div
                className="rounded-2xl border border-[#30352c] bg-[#191b18] flex gap-3 p-4"
              >
                <div
                  className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-[#455638] bg-[#26321b] text-[#c6ff3d]"
                >
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    className="h-4 w-4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path
                      d="M8 3v5m8-5v5M5 8h14v3a7 7 0 0 1-7 7v4m-7-11v-3"
                     />
                  </svg>
                </div>
                <div>
                  <h3
                    className="mb-1 font-semibold leading-snug text-[#f7f8f4]"
                  >
                    Integration
                  </h3>
                  <p
                    className="text-sm leading-relaxed text-[#a5aaa0]"
                  >
                    Stock sync, variant mapping, duplicate-order prevention and status updates.
                  </p>
                </div>
              </div>
              <div
                className="rounded-2xl border border-[#30352c] bg-[#191b18] flex gap-3 p-4"
              >
                <div
                  className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-[#455638] bg-[#26321b] text-[#c6ff3d]"
                >
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    className="h-4 w-4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path
                      d="M20 7V4H5v16h15v-5M3 7h17m-5 5h6v3h-6z"
                     />
                  </svg>
                </div>
                <div>
                  <h3
                    className="mb-1 font-semibold leading-snug text-[#f7f8f4]"
                  >
                    Cost
                  </h3>
                  <p
                    className="text-sm leading-relaxed text-[#a5aaa0]"
                  >
                    Product cost, shipping, currency changes, customs, returns and service costs.
                  </p>
                </div>
              </div>
            </div>
          </section>

          <section
            id="pod"
            data-chapter=""
            className="scroll-mt-24 border-b border-[#30352c] pb-12 pt-12 first:pt-0"
          >
            <h2
              className="mb-4 text-[clamp(26px,3.3vw,40px)] font-bold leading-[1.13] tracking-[-.045em] text-[#f7f8f4]"
            >
              Shopify Print-on-Demand: Startup Costs, Profit Margins &amp; How to Get Started
            </h2>
            <p
              className="mb-6 border-l-2 border-[#c6ff3d] pl-4 text-[18px] font-medium leading-[1.7] text-[#e1e7d9]"
            >
              Print-on-demand is a specialized supplier fulfillment model where products are manufactured or printed after a purchase.
            </p>
            <p
              className="mb-5 text-[17px] leading-[1.85] text-[#c3c8bd]"
            >
              Choose your audience and designs before selecting a supplier. Artwork should be original or properly licensed; do not assume an image found online can be printed on a product. Compare print methods, garment fit, print placement, available sizes, sample costs and shipping regions.
            </p>
            <p
              className="mb-5 text-[17px] leading-[1.85] text-[#c3c8bd]"
            >
              Connect an appropriate print partner such as Printful or another eligible provider after checking the current Shopify integration and commercial terms. Publish only the variants and regions you have tested. Verify resolution and placement of uploaded design assets and use representative imagery.
            </p>
            <p
              className="mb-5 text-[17px] leading-[1.85] text-[#c3c8bd]"
            >
              Expect to pay for design, samples, a Shopify subscription, fulfillment and shipping per order, and marketing. Small-volume per-item production typically limits the margin available compared with ordering stock in bulk. Consider the cash-flow gap between the supplier charging you and the payment provider settling your sale.
            </p>
            <p
              className="mb-5 text-[17px] leading-[1.85] text-[#c3c8bd]"
            >
              Here is an illustrative scenario in USD: a shirt sells for $30 after discount, production costs $12, subsidized shipping is $4, payment costs are $1.20, returns reserve is $1.50, and acquisition is $7. The remaining contribution is $4.30 before overhead and taxes. Replace these hypothetical numbers with actual supplier invoices and advertising performance.
            </p>
            <div
              className="my-7 grid gap-3 sm:grid-cols-2"
            >
              <div
                className="rounded-2xl border border-[#30352c] bg-[#191b18] flex gap-3 p-4"
              >
                <div
                  className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-[#455638] bg-[#26321b] text-[#c6ff3d]"
                >
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    className="h-4 w-4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path
                      d="M11 19a8 8 0 1 1 0-16 8 8 0 0 1 0 16Zm6-2 4 4"
                     />
                  </svg>
                </div>
                <div>
                  <h3
                    className="mb-1 font-semibold leading-snug text-[#f7f8f4]"
                  >
                    Research
                  </h3>
                  <p
                    className="text-sm leading-relaxed text-[#a5aaa0]"
                  >
                    Niche, designs and customer willingness to pay.
                  </p>
                </div>
              </div>
              <div
                className="rounded-2xl border border-[#30352c] bg-[#191b18] flex gap-3 p-4"
              >
                <div
                  className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-[#455638] bg-[#26321b] text-[#c6ff3d]"
                >
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    className="h-4 w-4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path
                      d="M3 4h18v16H3zM3 16l5-5 4 4 3-3 6 6M16 8h.01"
                     />
                  </svg>
                </div>
                <div>
                  <h3
                    className="mb-1 font-semibold leading-snug text-[#f7f8f4]"
                  >
                    Sample
                  </h3>
                  <p
                    className="text-sm leading-relaxed text-[#a5aaa0]"
                  >
                    Inspect fit, print quality, packaging and shipping.
                  </p>
                </div>
              </div>
              <div
                className="rounded-2xl border border-[#30352c] bg-[#191b18] flex gap-3 p-4"
              >
                <div
                  className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-[#455638] bg-[#26321b] text-[#c6ff3d]"
                >
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    className="h-4 w-4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path
                      d="M3 10l2-6h14l2 6M3 10h18v3a3 3 0 0 1-6 0 3 3 0 0 1-6 0 3 3 0 0 1-6 0v-3Zm2 5v6h14v-6"
                     />
                  </svg>
                </div>
                <div>
                  <h3
                    className="mb-1 font-semibold leading-snug text-[#f7f8f4]"
                  >
                    Publish
                  </h3>
                  <p
                    className="text-sm leading-relaxed text-[#a5aaa0]"
                  >
                    Accurate sizes, product specifications, mockups and fulfillment times.
                  </p>
                </div>
              </div>
              <div
                className="rounded-2xl border border-[#30352c] bg-[#191b18] flex gap-3 p-4"
              >
                <div
                  className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-[#455638] bg-[#26321b] text-[#c6ff3d]"
                >
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    className="h-4 w-4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path
                      d="M4 3v17h17M8 15l4-5 4 3 5-7"
                     />
                  </svg>
                </div>
                <div>
                  <h3
                    className="mb-1 font-semibold leading-snug text-[#f7f8f4]"
                  >
                    Optimize
                  </h3>
                  <p
                    className="text-sm leading-relaxed text-[#a5aaa0]"
                  >
                    Test creatives, conversion, customer feedback and contribution.
                  </p>
                </div>
              </div>
            </div>
          </section>

          <section
            id="failures"
            data-chapter=""
            className="scroll-mt-24 border-b border-[#30352c] pb-12 pt-12 first:pt-0"
          >
            <h2
              className="mb-4 text-[clamp(26px,3.3vw,40px)] font-bold leading-[1.13] tracking-[-.045em] text-[#f7f8f4]"
            >
              Why Shopify Dropshipping Stores Fail: 9 Mistakes That Kill Profitability
            </h2>
            <p
              className="mb-6 border-l-2 border-[#c6ff3d] pl-4 text-[18px] font-medium leading-[1.7] text-[#e1e7d9]"
            >
              The challenge is usually not creating the store; it is making the entire offer dependable and financially sustainable.
            </p>
            <p
              className="mb-5 text-[17px] leading-[1.85] text-[#c3c8bd]"
            >
              Track customer complaints and contribution alongside advertising performance. A campaign can appear successful in a dashboard while refunds and delayed deliveries erase profits. Review paid acquisition spend, shipping, refund timing and product quality together.
            </p>
            <p
              className="mb-5 text-[17px] leading-[1.85] text-[#c3c8bd]"
            >
              Do not copy product descriptions or imagery without permission or misrepresent the product's origin, stock or shipping. The merchant must set an accurate expectation and maintain responsive support even when the supplier controls fulfillment.
            </p>
            <p
              className="mb-5 text-[17px] leading-[1.85] text-[#c3c8bd]"
            >
              As a freelance Shopify developer, I can help with ecommerce store architecture, supplier app integrations, editable product templates and performance issues. Supplier selection and market validation remain business judgments; neither store design nor automation can guarantee profitable demand.
            </p>
            <div
              className="my-7 grid gap-3 sm:grid-cols-2"
            >
              <div
                className="rounded-2xl border border-[#30352c] bg-[#191b18] flex gap-3 p-4"
              >
                <div
                  className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-[#455638] bg-[#26321b] text-[#c6ff3d]"
                >
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    className="h-4 w-4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path
                      d="M12 22a10 10 0 1 1 0-20 10 10 0 0 1 0 20Zm0-5a5 5 0 1 1 0-10 5 5 0 0 1 0 10Zm0-5h.01"
                     />
                  </svg>
                </div>
                <div>
                  <h3
                    className="mb-1 font-semibold leading-snug text-[#f7f8f4]"
                  >
                    1. No audience focus
                  </h3>
                  <p
                    className="text-sm leading-relaxed text-[#a5aaa0]"
                  >
                    Select a problem and customer rather than chasing every trending product.
                  </p>
                </div>
              </div>
              <div
                className="rounded-2xl border border-[#30352c] bg-[#191b18] flex gap-3 p-4"
              >
                <div
                  className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-[#455638] bg-[#26321b] text-[#c6ff3d]"
                >
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    className="h-4 w-4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path
                      d="M3 7l9-4 9 4-9 4-9-4v10l9 4 9-4V7m-9 4v10m-4-16 9 4"
                     />
                  </svg>
                </div>
                <div>
                  <h3
                    className="mb-1 font-semibold leading-snug text-[#f7f8f4]"
                  >
                    2. Untested suppliers
                  </h3>
                  <p
                    className="text-sm leading-relaxed text-[#a5aaa0]"
                  >
                    Request samples and track shipment performance.
                  </p>
                </div>
              </div>
              <div
                className="rounded-2xl border border-[#30352c] bg-[#191b18] flex gap-3 p-4"
              >
                <div
                  className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-[#455638] bg-[#26321b] text-[#c6ff3d]"
                >
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    className="h-4 w-4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path
                      d="M20 7V4H5v16h15v-5M3 7h17m-5 5h6v3h-6z"
                     />
                  </svg>
                </div>
                <div>
                  <h3
                    className="mb-1 font-semibold leading-snug text-[#f7f8f4]"
                  >
                    3. Weak margins
                  </h3>
                  <p
                    className="text-sm leading-relaxed text-[#a5aaa0]"
                  >
                    Include returns, shipping, fees and acquisition cost in contribution.
                  </p>
                </div>
              </div>
              <div
                className="rounded-2xl border border-[#30352c] bg-[#191b18] flex gap-3 p-4"
              >
                <div
                  className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-[#455638] bg-[#26321b] text-[#c6ff3d]"
                >
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    className="h-4 w-4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path
                      d="M2 5h13v12H2zM15 9h4l3 4v4h-7M7 20a2 2 0 1 0 0-4 2 2 0 0 0 0 4Zm11 0a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z"
                     />
                  </svg>
                </div>
                <div>
                  <h3
                    className="mb-1 font-semibold leading-snug text-[#f7f8f4]"
                  >
                    4. Misleading delivery
                  </h3>
                  <p
                    className="text-sm leading-relaxed text-[#a5aaa0]"
                  >
                    Use realistic delivery ranges and clear tracking communication.
                  </p>
                </div>
              </div>
              <div
                className="rounded-2xl border border-[#30352c] bg-[#191b18] flex gap-3 p-4"
              >
                <div
                  className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-[#455638] bg-[#26321b] text-[#c6ff3d]"
                >
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    className="h-4 w-4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path
                      d="M6 3h8l4 4v14H6zM14 3v5h4M9 12h6m-6 4h6"
                     />
                  </svg>
                </div>
                <div>
                  <h3
                    className="mb-1 font-semibold leading-snug text-[#f7f8f4]"
                  >
                    5. Generic product pages
                  </h3>
                  <p
                    className="text-sm leading-relaxed text-[#a5aaa0]"
                  >
                    Create original explanations, helpful media and clear variant choices.
                  </p>
                </div>
              </div>
              <div
                className="rounded-2xl border border-[#30352c] bg-[#191b18] flex gap-3 p-4"
              >
                <div
                  className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-[#455638] bg-[#26321b] text-[#c6ff3d]"
                >
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    className="h-4 w-4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path
                      d="M8 3v5m8-5v5M5 8h14v3a7 7 0 0 1-7 7v4m-7-11v-3"
                     />
                  </svg>
                </div>
                <div>
                  <h3
                    className="mb-1 font-semibold leading-snug text-[#f7f8f4]"
                  >
                    6. Excessive apps
                  </h3>
                  <p
                    className="text-sm leading-relaxed text-[#a5aaa0]"
                  >
                    Choose only tools that solve necessary workflows.
                  </p>
                </div>
              </div>
              <div
                className="rounded-2xl border border-[#30352c] bg-[#191b18] flex gap-3 p-4"
              >
                <div
                  className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-[#455638] bg-[#26321b] text-[#c6ff3d]"
                >
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    className="h-4 w-4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path
                      d="M3 7h16m-4-4 4 4-4 4M21 17H5m4-4-4 4 4 4"
                     />
                  </svg>
                </div>
                <div>
                  <h3
                    className="mb-1 font-semibold leading-snug text-[#f7f8f4]"
                  >
                    7. Broken stock sync
                  </h3>
                  <p
                    className="text-sm leading-relaxed text-[#a5aaa0]"
                  >
                    Map variants and handle supplier outages.
                  </p>
                </div>
              </div>
              <div
                className="rounded-2xl border border-[#30352c] bg-[#191b18] flex gap-3 p-4"
              >
                <div
                  className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-[#455638] bg-[#26321b] text-[#c6ff3d]"
                >
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    className="h-4 w-4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path
                      d="M3 4h18v13H9l-6 4zM7 8h10M7 12h7"
                     />
                  </svg>
                </div>
                <div>
                  <h3
                    className="mb-1 font-semibold leading-snug text-[#f7f8f4]"
                  >
                    8. Poor customer service
                  </h3>
                  <p
                    className="text-sm leading-relaxed text-[#a5aaa0]"
                  >
                    Give buyers a reliable contact and fair issue-resolution process.
                  </p>
                </div>
              </div>
              <div
                className="rounded-2xl border border-[#30352c] bg-[#191b18] flex gap-3 p-4"
              >
                <div
                  className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-[#455638] bg-[#26321b] text-[#c6ff3d]"
                >
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    className="h-4 w-4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path
                      d="M4 3v17h17M8 15l4-5 4 3 5-7"
                     />
                  </svg>
                </div>
                <div>
                  <h3
                    className="mb-1 font-semibold leading-snug text-[#f7f8f4]"
                  >
                    9. Scaling too early
                  </h3>
                  <p
                    className="text-sm leading-relaxed text-[#a5aaa0]"
                  >
                    Expand after quality, contribution and fulfillment have been verified.
                  </p>
                </div>
              </div>
            </div>
          </section>

          <section
            id="profit"
            data-chapter=""
            className="scroll-mt-24 border-b border-[#30352c] pb-12 pt-12 first:pt-0"
          >
            <h2
              className="mb-4 text-[clamp(26px,3.3vw,40px)] font-bold leading-[1.13] tracking-[-.045em] text-[#f7f8f4]"
            >
              How do I calculate dropshipping profit per order?
            </h2>
            <p
              className="mb-6 border-l-2 border-[#c6ff3d] pl-4 text-[18px] font-medium leading-[1.7] text-[#e1e7d9]"
            >
              Contribution margin is a more useful early decision metric than revenue or gross markup.
            </p>
            <p
              className="mb-5 text-[17px] leading-[1.85] text-[#c3c8bd]"
            >
              Start from net revenue after discounts, excluding collected taxes when appropriate. Subtract product cost, packaging, shipping subsidy, payment and applicable transaction costs, expected returns and fraud, and acquisition cost. What remains contributes to fixed costs and the business's profit.
            </p>
            <p
              className="mb-5 text-[17px] leading-[1.85] text-[#c3c8bd]"
            >
              An order with $50 net revenue, $20 supplier cost, $7 shipping, $2 fees, $3 returns reserve and $12 acquisition cost produces an illustrative $6 contribution. If monthly fixed costs are $300, fifty equivalent orders cover those fixed costs before taxes and other adjustments. This is arithmetic, not a forecast.
            </p>
            <p
              className="mb-5 text-[17px] leading-[1.85] text-[#c3c8bd]"
            >
              Measure by SKU, region and channel. A product with attractive headline margin might incur high return-to-origin charges or expensive acquisition in a specific country. Review supplier billing currency and checkout currency rather than assuming exchange rates are fixed.
            </p>
            <div
              className="my-7 grid gap-3 sm:grid-cols-2"
            >
              <div
                className="rounded-2xl border border-[#30352c] bg-[#191b18] flex gap-3 p-4"
              >
                <div
                  className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-[#455638] bg-[#26321b] text-[#c6ff3d]"
                >
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    className="h-4 w-4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path
                      d="M4 6c0-2 4-3 8-3s8 1 8 3-4 3-8 3-8-1-8-3Zm0 0v12c0 2 4 3 8 3s8-1 8-3V6M4 12c0 2 4 3 8 3s8-1 8-3"
                     />
                  </svg>
                </div>
                <div>
                  <h3
                    className="mb-1 font-semibold leading-snug text-[#f7f8f4]"
                  >
                    Revenue
                  </h3>
                  <p
                    className="text-sm leading-relaxed text-[#a5aaa0]"
                  >
                    Net sale after discounts.
                  </p>
                </div>
              </div>
              <div
                className="rounded-2xl border border-[#30352c] bg-[#191b18] flex gap-3 p-4"
              >
                <div
                  className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-[#455638] bg-[#26321b] text-[#c6ff3d]"
                >
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    className="h-4 w-4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path
                      d="M5 3h14v18l-4-2-3 2-3-2-4 2zM8 8h8m-8 4h8m-8 4h4"
                     />
                  </svg>
                </div>
                <div>
                  <h3
                    className="mb-1 font-semibold leading-snug text-[#f7f8f4]"
                  >
                    Variable costs
                  </h3>
                  <p
                    className="text-sm leading-relaxed text-[#a5aaa0]"
                  >
                    Product, delivery, payment, expected returns and acquisition.
                  </p>
                </div>
              </div>
              <div
                className="rounded-2xl border border-[#30352c] bg-[#191b18] flex gap-3 p-4"
              >
                <div
                  className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-[#455638] bg-[#26321b] text-[#c6ff3d]"
                >
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    className="h-4 w-4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path
                      d="M5 2h14v20H5zM8 5h8v4H8zM8 12h.01m4 0h.01m4 0h.01M8 16h.01m4 0h.01m4 0h.01M8 19h.01m4 0h.01m4 0h.01"
                     />
                  </svg>
                </div>
                <div>
                  <h3
                    className="mb-1 font-semibold leading-snug text-[#f7f8f4]"
                  >
                    Contribution
                  </h3>
                  <p
                    className="text-sm leading-relaxed text-[#a5aaa0]"
                  >
                    Net revenue less variable costs; subtract fixed costs for operating result.
                  </p>
                </div>
              </div>
            </div>
          </section>

          <section
            id="fulfillment"
            data-chapter=""
            className="scroll-mt-24 border-b border-[#30352c] pb-12 pt-12 first:pt-0"
          >
            <h2
              className="mb-4 text-[clamp(26px,3.3vw,40px)] font-bold leading-[1.13] tracking-[-.045em] text-[#f7f8f4]"
            >
              How do Shopify dropshipping apps and supplier fulfillment work?
            </h2>
            <p
              className="mb-6 border-l-2 border-[#c6ff3d] pl-4 text-[18px] font-medium leading-[1.7] text-[#e1e7d9]"
            >
              Design the integration around verifiable events and clear ownership, not just automatic order forwarding.
            </p>
            <p
              className="mb-5 text-[17px] leading-[1.85] text-[#c3c8bd]"
            >
              When a qualifying order is paid or confirmed according to your business rules, the supplier integration can transmit the appropriate SKU, quantity and address. It should record a supplier order reference and prevent duplicate submissions if a network request is retried.
            </p>
            <p
              className="mb-5 text-[17px] leading-[1.85] text-[#c3c8bd]"
            >
              Inventory and prices must have a source of truth. Decide how quickly supplier updates are imported, which products should be hidden when availability is uncertain, and who approves price changes. Keep an exception queue for failed orders rather than assuming a successful API call means a package was delivered.
            </p>
            <p
              className="mb-5 text-[17px] leading-[1.85] text-[#c3c8bd]"
            >
              When a supplier provides tracking, map it to the correct Shopify fulfillment and customer notification. Handle partial shipments, cancellation requests and refunds separately. Audit the process regularly with real orders and resolve personal data according to the applicable privacy obligations.
            </p>
          </section>
          <div
            id="calculator"
            data-chapter=""
            className="rounded-2xl border border-[#30352c] bg-[#191b18] my-8 scroll-mt-24 p-5 sm:p-7"
          >
            <h2
              className="mb-2 text-2xl font-bold tracking-tight"
            >
              Calculate contribution per order
            </h2>
            <p
              className="text-sm leading-relaxed text-[#a5aaa0] mb-5"
            >
              Illustrative inputs in $. Change the assumptions to match your own business; taxes and other overhead may need separate treatment.
            </p>
            <div
              className="grid gap-4 sm:grid-cols-2"
            >
              <label
                className="text-sm font-medium text-[#dfe4da]"
              >
                Net revenue per order ($)
                <input
                  className="mt-2 block w-full rounded-xl border border-[#444d38] bg-[#121311] px-3 py-3 text-base text-[#f7f8f4] focus:border-[#c6ff3d] focus:outline-none"
                  type="number"
                  min="0"
                  step="any"
                  defaultValue="50"
                  data-calc="0"
                  inputMode="decimal"
                 />
              </label>
              <label
                className="text-sm font-medium text-[#dfe4da]"
              >
                Product cost ($)
                <input
                  className="mt-2 block w-full rounded-xl border border-[#444d38] bg-[#121311] px-3 py-3 text-base text-[#f7f8f4] focus:border-[#c6ff3d] focus:outline-none"
                  type="number"
                  min="0"
                  step="any"
                  defaultValue="20"
                  data-calc="1"
                  inputMode="decimal"
                 />
              </label>
              <label
                className="text-sm font-medium text-[#dfe4da]"
              >
                Shipping &amp; packing ($)
                <input
                  className="mt-2 block w-full rounded-xl border border-[#444d38] bg-[#121311] px-3 py-3 text-base text-[#f7f8f4] focus:border-[#c6ff3d] focus:outline-none"
                  type="number"
                  min="0"
                  step="any"
                  defaultValue="7"
                  data-calc="2"
                  inputMode="decimal"
                 />
              </label>
              <label
                className="text-sm font-medium text-[#dfe4da]"
              >
                Payment-related fees ($)
                <input
                  className="mt-2 block w-full rounded-xl border border-[#444d38] bg-[#121311] px-3 py-3 text-base text-[#f7f8f4] focus:border-[#c6ff3d] focus:outline-none"
                  type="number"
                  min="0"
                  step="any"
                  defaultValue="2"
                  data-calc="3"
                  inputMode="decimal"
                 />
              </label>
              <label
                className="text-sm font-medium text-[#dfe4da]"
              >
                Returns allowance ($)
                <input
                  className="mt-2 block w-full rounded-xl border border-[#444d38] bg-[#121311] px-3 py-3 text-base text-[#f7f8f4] focus:border-[#c6ff3d] focus:outline-none"
                  type="number"
                  min="0"
                  step="any"
                  defaultValue="3"
                  data-calc="4"
                  inputMode="decimal"
                 />
              </label>
              <label
                className="text-sm font-medium text-[#dfe4da]"
              >
                Acquisition cost ($)
                <input
                  className="mt-2 block w-full rounded-xl border border-[#444d38] bg-[#121311] px-3 py-3 text-base text-[#f7f8f4] focus:border-[#c6ff3d] focus:outline-none"
                  type="number"
                  min="0"
                  step="any"
                  defaultValue="12"
                  data-calc="5"
                  inputMode="decimal"
                 />
              </label>
              <label
                className="text-sm font-medium text-[#dfe4da]"
              >
                Monthly fixed costs ($)
                <input
                  className="mt-2 block w-full rounded-xl border border-[#444d38] bg-[#121311] px-3 py-3 text-base text-[#f7f8f4] focus:border-[#c6ff3d] focus:outline-none"
                  type="number"
                  min="0"
                  step="any"
                  defaultValue="300"
                  data-calc="6"
                  inputMode="decimal"
                 />
              </label>
            </div>
            <div
              className="mt-5 grid gap-3 sm:grid-cols-2"
              aria-live="polite"
            >
              <div
                className="rounded-xl bg-[#26321b] p-4"
              >
                <p
                  className="text-sm leading-relaxed text-[#a5aaa0]"
                >
                  Contribution per order
                </p>
                <output
                  id="contribution"
                  className="mt-1 block text-3xl font-bold text-[#c6ff3d]"
                 />
              </div>
              <div
                className="rounded-xl bg-[#20231e] p-4"
              >
                <p
                  className="text-sm leading-relaxed text-[#a5aaa0]"
                >
                  Orders to cover fixed costs
                </p>
                <output
                  id="breakeven"
                  className="mt-1 block text-2xl font-bold"
                 />
              </div>
            </div>
          </div>

          <section
            id="example"
            data-chapter=""
            className="scroll-mt-24 border-b border-[#30352c] py-12"
          >
            <h2
              className="mb-4 text-[clamp(26px,3.3vw,40px)] font-bold leading-[1.13] tracking-[-.045em] text-[#f7f8f4]"
            >
              What this looks like in practice
            </h2>
            <div
              className="rounded-2xl border border-[#30352c] bg-[#191b18] p-5 sm:p-7"
            >
              <div
                className="flex items-start gap-3"
              >
                <span
                  className="grid h-12 w-12 shrink-0 place-items-center rounded-xl border border-[#597c34] bg-[#26321b] text-[#c6ff3d]"
                >
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    className="h-7 w-7"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path
                      d="m3 8 9-5 9 5-9 5-9-5v9l9 5 9-5V8M12 13v9M7.5 5.5l9 5"
                     />
                  </svg>
                </span>
                <div>
                  <h3
                    className="text-lg font-semibold leading-snug tracking-tight text-[#f7f8f4]"
                  >
                    Illustrative sourcing scenario
                  </h3>
                  <p
                    className="mt-2 text-sm leading-relaxed text-[#a5aaa0]"
                  >
                    A merchant lists products from two suppliers with different delivery regions.
                  </p>
                </div>
              </div>
              <p
                className="mt-6 text-[17px] leading-[1.85] text-[#c3c8bd]"
              >
                Use location-specific shipping and delivery promises, map every variant to its supplier, limit listings to verified stock, show clear partial-shipment messaging and measure contribution by supplier instead of treating all products alike.
              </p>
            </div>
          </section>

          <section
            id="checklist"
            data-chapter=""
            className="scroll-mt-24 border-b border-[#30352c] py-12"
          >
            <h2
              className="mb-4 text-[clamp(26px,3.3vw,40px)] font-bold leading-[1.13] tracking-[-.045em] text-[#f7f8f4]"
            >
              Implementation checklist
            </h2>
            <p
              className="mb-5 text-[17px] leading-[1.85] text-[#c3c8bd]"
            >
              Use this checklist while planning or auditing your store. Check each item only after you or your developer have verified it.
            </p>
            <div
              className="rounded-2xl border border-[#30352c] bg-[#191b18] p-5 sm:p-7"
            >
              <div
                className="mb-4 flex flex-wrap items-center justify-between gap-3"
              >
                <span
                  id="check-count"
                  className="text-sm font-semibold text-[#c6ff3d]"
                  aria-live="polite"
                >
                  0 / 7 completed
                </span>
                <button
                  id="reset-check"
                  type="button"
                  className="text-sm text-[#a5aaa0] underline underline-offset-4 hover:text-white"
                >
                  Reset
                </button>
              </div>
              <div
                className="mb-3 h-1.5 overflow-hidden rounded-full bg-[#30352c]"
              >
                <div
                  id="check-fill"
                  className="h-full w-0 rounded-full bg-[#c6ff3d] transition-all"
                 />
              </div>
              <label
                className="flex cursor-pointer items-start gap-3 border-b border-[#30352c] py-3 last:border-0"
              >
                <input
                  type="checkbox"
                  data-check=""
                  className="mt-1 h-5 w-5 shrink-0 accent-[#c6ff3d]"
                 />
                <span
                  className="leading-relaxed text-[#dbe1d3]"
                >
                  Define specific audience and product problem
                </span>
              </label>
              <label
                className="flex cursor-pointer items-start gap-3 border-b border-[#30352c] py-3 last:border-0"
              >
                <input
                  type="checkbox"
                  data-check=""
                  className="mt-1 h-5 w-5 shrink-0 accent-[#c6ff3d]"
                 />
                <span
                  className="leading-relaxed text-[#dbe1d3]"
                >
                  Verify supplier and order sample
                </span>
              </label>
              <label
                className="flex cursor-pointer items-start gap-3 border-b border-[#30352c] py-3 last:border-0"
              >
                <input
                  type="checkbox"
                  data-check=""
                  className="mt-1 h-5 w-5 shrink-0 accent-[#c6ff3d]"
                 />
                <span
                  className="leading-relaxed text-[#dbe1d3]"
                >
                  Evaluate shipping and returns by region
                </span>
              </label>
              <label
                className="flex cursor-pointer items-start gap-3 border-b border-[#30352c] py-3 last:border-0"
              >
                <input
                  type="checkbox"
                  data-check=""
                  className="mt-1 h-5 w-5 shrink-0 accent-[#c6ff3d]"
                 />
                <span
                  className="leading-relaxed text-[#dbe1d3]"
                >
                  Calculate true contribution per order
                </span>
              </label>
              <label
                className="flex cursor-pointer items-start gap-3 border-b border-[#30352c] py-3 last:border-0"
              >
                <input
                  type="checkbox"
                  data-check=""
                  className="mt-1 h-5 w-5 shrink-0 accent-[#c6ff3d]"
                 />
                <span
                  className="leading-relaxed text-[#dbe1d3]"
                >
                  Map SKUs and validate stock sync
                </span>
              </label>
              <label
                className="flex cursor-pointer items-start gap-3 border-b border-[#30352c] py-3 last:border-0"
              >
                <input
                  type="checkbox"
                  data-check=""
                  className="mt-1 h-5 w-5 shrink-0 accent-[#c6ff3d]"
                 />
                <span
                  className="leading-relaxed text-[#dbe1d3]"
                >
                  Test supplier order and tracking flow
                </span>
              </label>
              <label
                className="flex cursor-pointer items-start gap-3 border-b border-[#30352c] py-3 last:border-0"
              >
                <input
                  type="checkbox"
                  data-check=""
                  className="mt-1 h-5 w-5 shrink-0 accent-[#c6ff3d]"
                 />
                <span
                  className="leading-relaxed text-[#dbe1d3]"
                >
                  Monitor product quality before scaling
                </span>
              </label>
            </div>
          </section>

          <section
            id="faq"
            data-chapter=""
            className="scroll-mt-24 border-b border-[#30352c] py-12"
          >
            <h2
              className="mb-4 text-[clamp(26px,3.3vw,40px)] font-bold leading-[1.13] tracking-[-.045em] text-[#f7f8f4]"
            >
              Frequently asked questions
            </h2>
            <p
              className="mb-5 text-[17px] leading-[1.85] text-[#c3c8bd]"
            >
              Practical answers to common questions about dropshipping &amp; sourcing.
            </p>
            <div
              className="mb-5 flex flex-wrap items-end justify-between gap-3"
              data-no-print=""
            >
              <label
                className="min-w-[180px] flex-1 text-sm font-medium text-[#c3c8bd]"
              >
                Search these questions
                <input
                  type="search"
                  id="faq-search"
                  className="mt-2 block w-full rounded-xl border border-[#444d38] bg-[#121311] px-3 py-3 text-base text-[#f7f8f4] focus:border-[#c6ff3d] focus:outline-none"
                  placeholder="Type a question or keyword"
                 />
              </label>
              <div
                className="flex gap-3"
              >
                <button
                  id="open-faq"
                  className="py-3 text-sm font-semibold text-[#c6ff3d]"
                  type="button"
                >
                  Expand all
                </button>
                <button
                  id="close-faq"
                  className="py-3 text-sm text-[#a5aaa0]"
                  type="button"
                >
                  Collapse
                </button>
              </div>
            </div>
            <div
              className="grid gap-3"
            >
              <details
                data-faq=""
                className="rounded-2xl border border-[#30352c] bg-[#191b18] group overflow-hidden"
                open={true}
              >
                <summary
                  className="flex cursor-pointer items-center justify-between gap-4 p-4 font-semibold leading-snug hover:bg-[#20231e] sm:p-5"
                >
                  <h3
                    className="text-base leading-snug"
                  >
                    Is Shopify dropshipping profitable in 2027?
                  </h3>
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    className="h-5 w-5 shrink-0 text-[#c6ff3d] transition"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path
                      d="m6 9 6 6 6-6"
                     />
                  </svg>
                </summary>
                <p
                  className="border-t border-[#30352c] px-4 pb-5 pt-4 text-[16px] leading-relaxed text-[#c3c8bd] sm:px-5"
                >
                  It can be, but demand, margins, advertising, delivery, returns and supplier performance determine the outcome. Profit is not guaranteed.
                </p>
              </details>
              <details
                data-faq=""
                className="rounded-2xl border border-[#30352c] bg-[#191b18] group overflow-hidden"
              >
                <summary
                  className="flex cursor-pointer items-center justify-between gap-4 p-4 font-semibold leading-snug hover:bg-[#20231e] sm:p-5"
                >
                  <h3
                    className="text-base leading-snug"
                  >
                    Can I start dropshipping with no money?
                  </h3>
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    className="h-5 w-5 shrink-0 text-[#c6ff3d] transition"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path
                      d="m6 9 6 6 6-6"
                     />
                  </svg>
                </summary>
                <p
                  className="border-t border-[#30352c] px-4 pb-5 pt-4 text-[16px] leading-relaxed text-[#c3c8bd] sm:px-5"
                >
                  You may avoid buying bulk inventory, but samples, platform costs, fulfillment cash flow, marketing and returns typically still require a budget.
                </p>
              </details>
              <details
                data-faq=""
                className="rounded-2xl border border-[#30352c] bg-[#191b18] group overflow-hidden"
              >
                <summary
                  className="flex cursor-pointer items-center justify-between gap-4 p-4 font-semibold leading-snug hover:bg-[#20231e] sm:p-5"
                >
                  <h3
                    className="text-base leading-snug"
                  >
                    Which supplier is best for Shopify?
                  </h3>
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    className="h-5 w-5 shrink-0 text-[#c6ff3d] transition"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path
                      d="m6 9 6 6 6-6"
                     />
                  </svg>
                </summary>
                <p
                  className="border-t border-[#30352c] px-4 pb-5 pt-4 text-[16px] leading-relaxed text-[#c3c8bd] sm:px-5"
                >
                  There is no universal best. Compare the supplier's actual quality, regional delivery, pricing, return policy, availability data and integration reliability.
                </p>
              </details>
              <details
                data-faq=""
                className="rounded-2xl border border-[#30352c] bg-[#191b18] group overflow-hidden"
              >
                <summary
                  className="flex cursor-pointer items-center justify-between gap-4 p-4 font-semibold leading-snug hover:bg-[#20231e] sm:p-5"
                >
                  <h3
                    className="text-base leading-snug"
                  >
                    Do I need to order samples?
                  </h3>
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    className="h-5 w-5 shrink-0 text-[#c6ff3d] transition"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path
                      d="m6 9 6 6 6-6"
                     />
                  </svg>
                </summary>
                <p
                  className="border-t border-[#30352c] px-4 pb-5 pt-4 text-[16px] leading-relaxed text-[#c3c8bd] sm:px-5"
                >
                  Strongly consider ordering samples before promoting a product so you can verify quality, packaging, claims and delivery expectations.
                </p>
              </details>
              <details
                data-faq=""
                className="rounded-2xl border border-[#30352c] bg-[#191b18] group overflow-hidden"
              >
                <summary
                  className="flex cursor-pointer items-center justify-between gap-4 p-4 font-semibold leading-snug hover:bg-[#20231e] sm:p-5"
                >
                  <h3
                    className="text-base leading-snug"
                  >
                    What is the difference between dropshipping and print-on-demand?
                  </h3>
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    className="h-5 w-5 shrink-0 text-[#c6ff3d] transition"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path
                      d="m6 9 6 6 6-6"
                     />
                  </svg>
                </summary>
                <p
                  className="border-t border-[#30352c] px-4 pb-5 pt-4 text-[16px] leading-relaxed text-[#c3c8bd] sm:px-5"
                >
                  Both can use supplier fulfillment; print-on-demand adds custom artwork or personalization produced after the order.
                </p>
              </details>
              <details
                data-faq=""
                className="rounded-2xl border border-[#30352c] bg-[#191b18] group overflow-hidden"
              >
                <summary
                  className="flex cursor-pointer items-center justify-between gap-4 p-4 font-semibold leading-snug hover:bg-[#20231e] sm:p-5"
                >
                  <h3
                    className="text-base leading-snug"
                  >
                    Who handles returns?
                  </h3>
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    className="h-5 w-5 shrink-0 text-[#c6ff3d] transition"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path
                      d="m6 9 6 6 6-6"
                     />
                  </svg>
                </summary>
                <p
                  className="border-t border-[#30352c] px-4 pb-5 pt-4 text-[16px] leading-relaxed text-[#c3c8bd] sm:px-5"
                >
                  The merchant manages the customer-facing process. Supplier agreements determine where items go and who pays for defects or returns.
                </p>
              </details>
              <details
                data-faq=""
                className="rounded-2xl border border-[#30352c] bg-[#191b18] group overflow-hidden"
              >
                <summary
                  className="flex cursor-pointer items-center justify-between gap-4 p-4 font-semibold leading-snug hover:bg-[#20231e] sm:p-5"
                >
                  <h3
                    className="text-base leading-snug"
                  >
                    How do I avoid overselling?
                  </h3>
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    className="h-5 w-5 shrink-0 text-[#c6ff3d] transition"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path
                      d="m6 9 6 6 6-6"
                     />
                  </svg>
                </summary>
                <p
                  className="border-t border-[#30352c] px-4 pb-5 pt-4 text-[16px] leading-relaxed text-[#c3c8bd] sm:px-5"
                >
                  Synchronize accurate stock data, handle stale feeds, set appropriate availability rules, and monitor failed supplier transactions.
                </p>
              </details>
              <details
                data-faq=""
                className="rounded-2xl border border-[#30352c] bg-[#191b18] group overflow-hidden"
              >
                <summary
                  className="flex cursor-pointer items-center justify-between gap-4 p-4 font-semibold leading-snug hover:bg-[#20231e] sm:p-5"
                >
                  <h3
                    className="text-base leading-snug"
                  >
                    Can I sell branded products from suppliers?
                  </h3>
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    className="h-5 w-5 shrink-0 text-[#c6ff3d] transition"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path
                      d="m6 9 6 6 6-6"
                     />
                  </svg>
                </summary>
                <p
                  className="border-t border-[#30352c] px-4 pb-5 pt-4 text-[16px] leading-relaxed text-[#c3c8bd] sm:px-5"
                >
                  Only sell authentic, authorized products and use brand names and media according to applicable permissions.
                </p>
              </details>
              <details
                data-faq=""
                className="rounded-2xl border border-[#30352c] bg-[#191b18] group overflow-hidden"
              >
                <summary
                  className="flex cursor-pointer items-center justify-between gap-4 p-4 font-semibold leading-snug hover:bg-[#20231e] sm:p-5"
                >
                  <h3
                    className="text-base leading-snug"
                  >
                    What store metrics should I monitor?
                  </h3>
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    className="h-5 w-5 shrink-0 text-[#c6ff3d] transition"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path
                      d="m6 9 6 6 6-6"
                     />
                  </svg>
                </summary>
                <p
                  className="border-t border-[#30352c] px-4 pb-5 pt-4 text-[16px] leading-relaxed text-[#c3c8bd] sm:px-5"
                >
                  Contribution per order, fulfillment success, delivery time, return rate, conversion and acquisition cost by channel.
                </p>
              </details>
              <details
                data-faq=""
                className="rounded-2xl border border-[#30352c] bg-[#191b18] group overflow-hidden"
              >
                <summary
                  className="flex cursor-pointer items-center justify-between gap-4 p-4 font-semibold leading-snug hover:bg-[#20231e] sm:p-5"
                >
                  <h3
                    className="text-base leading-snug"
                  >
                    Can you integrate dropshipping suppliers?
                  </h3>
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    className="h-5 w-5 shrink-0 text-[#c6ff3d] transition"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path
                      d="m6 9 6 6 6-6"
                     />
                  </svg>
                </summary>
                <p
                  className="border-t border-[#30352c] px-4 pb-5 pt-4 text-[16px] leading-relaxed text-[#c3c8bd] sm:px-5"
                >
                  I can evaluate Shopify app integrations and custom workflows. Share the prospective suppliers, APIs and business rules for feasibility review.
                </p>
              </details>
            </div>
            <p
              id="faq-empty"
              hidden={true}
              className="mt-4 text-[#a5aaa0]"
            >
              No matching questions. Try a different search.
            </p>
          </section>

          <section
            id="sources"
            data-chapter=""
            className="scroll-mt-24 border-b border-[#30352c] py-12"
          >
            <h2
              className="mb-4 text-[clamp(26px,3.3vw,40px)] font-bold leading-[1.13] tracking-[-.045em] text-[#f7f8f4]"
            >
              Sources &amp; further reading
            </h2>
            <p
              className="mb-5 text-[17px] leading-[1.85] text-[#c3c8bd]"
            >
              Official product documentation and guidance used to verify platform facts. Reviewed 24 December 2026; check current details before implementation.
            </p>
            <ul
              className="list-disc space-y-2 pl-5 text-[16px] leading-relaxed"
            >
              <li>
                <a
                  className="text-[#c6ff3d] underline decoration-[#526a36] underline-offset-4 hover:decoration-[#c6ff3d]"
                  href="https://www.shopify.com/blog/dropshipping-guide"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Shopify dropshipping guide
                </a>
              </li>
              <li>
                <a
                  className="text-[#c6ff3d] underline decoration-[#526a36] underline-offset-4 hover:decoration-[#c6ff3d]"
                  href="https://www.shopify.com/blog/is-print-on-demand-profitable"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Print-on-demand profitability
                </a>
              </li>
              <li>
                <a
                  className="text-[#c6ff3d] underline decoration-[#526a36] underline-offset-4 hover:decoration-[#c6ff3d]"
                  href="https://www.shopify.com/blog/print-on-demand-vs-dropshipping"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Print on demand vs dropshipping
                </a>
              </li>
              <li>
                <a
                  className="text-[#c6ff3d] underline decoration-[#526a36] underline-offset-4 hover:decoration-[#c6ff3d]"
                  href="https://help.shopify.com/en/manual/fulfillment/fulfilling-orders"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Shopify fulfillment documentation
                </a>
              </li>
            </ul>
          </section>

          <section
            className="rounded-2xl border border-[#668b3b] bg-[radial-gradient(ellipse_at_top_right,#344820,#191b18_75%)] p-6 sm:p-9"
          >
            <div
              className="max-w-[650px]"
            >
              <h2
                className="mb-3 text-3xl font-bold leading-tight tracking-tight sm:text-4xl"
              >
                Build a more reliable dropshipping store.
              </h2>
              <p
                className="mb-6 text-[17px] leading-relaxed text-[#c3c8bd]"
              >
                I’m Deepak Sharma, a freelance Shopify developer with 5+ years of experience. I can review your storefront, product templates, supplier integrations and fulfillment flows to identify technical problems and improvements.
              </p>
              <div
                className="flex flex-wrap gap-3"
              >
                <a
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#c6ff3d] px-5 py-3 text-sm font-bold text-[#121311] transition hover:bg-[#dcff83] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c6ff3d]"
                  href="/contact"
                >
                  Claim Free Website Audit{" "}
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    className="h-5 w-5 shrink-0"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path
                      d="M5 12h14m-6-6 6 6-6 6"
                     />
                  </svg>
                </a>
              </div>
            </div>
          </section>
        </article>
      </main>
    </ImportedGuideArticle>
  );
}
