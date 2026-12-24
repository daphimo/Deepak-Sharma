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
      slug="shopify-pricing-store-setup-guide"
      title="Shopify Pricing & Store Setup in India (2027) | Deepak Sharma"
      description="Explore Shopify pricing in India, hidden costs, free trials, launch steps and DIY versus professional development. Includes a cost calculator."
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
              Starting a Shopify store in 2027:{" "}
              <span
                className="text-[#c6ff3d]"
              >
                The real cost of launching and scaling
              </span>
            </h1>
            <p
              className="max-w-[620px] text-[18px] leading-[1.75] text-[#c3c8bd]"
            >
              A practical guide for founders and retailers in India and beyond: choose a plan, calculate your total operating costs, configure a store correctly, and decide when hiring a freelance Shopify developer makes business sense.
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
              aria-label="Cost breakdown with plan and operating expenses"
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
                  x="78"
                  y="43"
                  width="310"
                  height="288"
                  rx="22"
                  fill="#191e17"
                  stroke="#475638"
                 />
                <rect
                  x="95"
                  y="62"
                  width="276"
                  height="39"
                  rx="10"
                  fill="#242d1e"
                  stroke="#394b2a"
                 />
                <text
                  x="112"
                  y="87"
                  fontSize="12"
                  fill="#c6ff3d"
                  fontWeight="700"
                  textAnchor="start"
                >
                  STORE COST BREAKDOWN
                </text>
                <text
                  x="113"
                  y="133"
                  fontSize="12"
                  fill="#b8c1ad"
                  fontWeight="500"
                  textAnchor="start"
                >
                  Subscription
                </text>
                <rect
                  x="230"
                  y="123"
                  width="116"
                  height="9"
                  rx="4"
                  fill="#2b3228"
                  stroke="#2b3228"
                 />
                <rect
                  x="230"
                  y="123"
                  width="71.68"
                  height="9"
                  rx="4"
                  fill="#c6ff3d"
                  opacity="0.96"
                  className="motion-bars"
                 />
                <text
                  x="113"
                  y="176"
                  fontSize="12"
                  fill="#b8c1ad"
                  fontWeight="500"
                  textAnchor="start"
                >
                  Theme / build
                </text>
                <rect
                  x="230"
                  y="166"
                  width="116"
                  height="9"
                  rx="4"
                  fill="#2b3228"
                  stroke="#2b3228"
                 />
                <rect
                  x="230"
                  y="166"
                  width="102.4"
                  height="9"
                  rx="4"
                  fill="#c6ff3d"
                  opacity="0.84"
                  className="motion-bars"
                 />
                <text
                  x="113"
                  y="219"
                  fontSize="12"
                  fill="#b8c1ad"
                  fontWeight="500"
                  textAnchor="start"
                >
                  Apps
                </text>
                <rect
                  x="230"
                  y="209"
                  width="116"
                  height="9"
                  rx="4"
                  fill="#2b3228"
                  stroke="#2b3228"
                 />
                <rect
                  x="230"
                  y="209"
                  width="46.08"
                  height="9"
                  rx="4"
                  fill="#c6ff3d"
                  opacity="0.72"
                  className="motion-bars"
                 />
                <text
                  x="113"
                  y="262"
                  fontSize="12"
                  fill="#b8c1ad"
                  fontWeight="500"
                  textAnchor="start"
                >
                  Operations
                </text>
                <rect
                  x="230"
                  y="252"
                  width="116"
                  height="9"
                  rx="4"
                  fill="#2b3228"
                  stroke="#2b3228"
                 />
                <rect
                  x="230"
                  y="252"
                  width="87.04"
                  height="9"
                  rx="4"
                  fill="#c6ff3d"
                  opacity="0.6"
                  className="motion-bars"
                 />
                <rect
                  x="106"
                  y="290"
                  width="252"
                  height="23"
                  rx="8"
                  fill="#26321b"
                  stroke="#58733a"
                 />
                <text
                  x="232"
                  y="306"
                  fontSize="11"
                  fill="#c6ff3d"
                  fontWeight="700"
                  textAnchor="middle"
                >
                  MODEL YOUR TOTAL COST
                </text>
                <g
                  className="motion-float"
                >
                  <rect
                    x="335"
                    y="34"
                    width="139"
                    height="92"
                    rx="15"
                    fill="#242c1e"
                    stroke="#718e43"
                   />
                  <text
                    x="352"
                    y="56"
                    fontSize="10"
                    fill="#c6ff3d"
                    fontWeight="700"
                    textAnchor="start"
                  >
                    LAUNCH PLAN
                  </text>
                  <text
                    x="352"
                    y="85"
                    fontSize="27"
                    fill="#eef9dc"
                    fontWeight="700"
                    textAnchor="start"
                  >
                    ₹ ↗
                  </text>
                  <text
                    x="352"
                    y="107"
                    fontSize="11"
                    fill="#b8c1ad"
                    fontWeight="500"
                    textAnchor="start"
                  >
                    Budget first
                  </text>
                </g>
                <circle
                  cx="388"
                  cy="231"
                  r="5"
                  fill="#c6ff3d"
                  className="motion-pulse"
                 />
                <circle
                  cx="388"
                  cy="231"
                  r="11"
                  fill="none"
                  stroke="#c6ff3d"
                  opacity=".35"
                  className="motion-ring"
                 />
                <path
                  d="M388 231 H448 V180"
                  fill="none"
                  stroke="#c6ff3d"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeDasharray="5 9"
                  className="motion-dash"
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
                  <rect
                    x="4"
                    y="3"
                    width="16"
                    height="18"
                    rx="2"
                   />
                  <path
                    d="M8 8h8M8 12h8M8 16h4"
                   />
                </svg>
                <p
                  className="text-sm font-bold leading-tight"
                >
                  Plan
                </p>
                <p
                  className="mt-1 text-xs leading-snug text-[#a5aaa0]"
                >
                  Recurring subscription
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
                    d="m8 6-6 6 6 6m8-12 6 6-6 6M14 4l-4 16"
                   />
                </svg>
                <p
                  className="text-sm font-bold leading-tight"
                >
                  Build
                </p>
                <p
                  className="mt-1 text-xs leading-snug text-[#a5aaa0]"
                >
                  Setup &amp; design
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
                  <circle
                    cx="12"
                    cy="12"
                    r="3"
                   />
                  <path
                    d="M12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2M5 19l2-2m10-10 2-2"
                   />
                </svg>
                <p
                  className="text-sm font-bold leading-tight"
                >
                  Operate
                </p>
                <p
                  className="mt-1 text-xs leading-snug text-[#a5aaa0]"
                >
                  Fees &amp; maintenance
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
                  href="#pricing"
                  className="block rounded-r-md border-l-2 border-transparent px-3 py-2 text-[13px] leading-snug text-[#aeb4a7] transition hover:bg-[#20231e] hover:text-white"
                >
                  Shopify plans &amp; costs
                </a>
                <a
                  data-toc=""
                  href="#start-india"
                  className="block rounded-r-md border-l-2 border-transparent px-3 py-2 text-[13px] leading-snug text-[#aeb4a7] transition hover:bg-[#20231e] hover:text-white"
                >
                  Starting a store in India
                </a>
                <a
                  data-toc=""
                  href="#is-free"
                  className="block rounded-r-md border-l-2 border-transparent px-3 py-2 text-[13px] leading-snug text-[#aeb4a7] transition hover:bg-[#20231e] hover:text-white"
                >
                  Free trials &amp; launch costs
                </a>
                <a
                  data-toc=""
                  href="#build-cost"
                  className="block rounded-r-md border-l-2 border-transparent px-3 py-2 text-[13px] leading-snug text-[#aeb4a7] transition hover:bg-[#20231e] hover:text-white"
                >
                  DIY vs. freelance development
                </a>
                <a
                  data-toc=""
                  href="#launch-budget"
                  className="block rounded-r-md border-l-2 border-transparent px-3 py-2 text-[13px] leading-snug text-[#aeb4a7] transition hover:bg-[#20231e] hover:text-white"
                >
                  First-year budget
                </a>
                <a
                  data-toc=""
                  href="#quality"
                  className="block rounded-r-md border-l-2 border-transparent px-3 py-2 text-[13px] leading-snug text-[#aeb4a7] transition hover:bg-[#20231e] hover:text-white"
                >
                  Launch readiness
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
                  href="#pricing"
                  className="block rounded-r-md border-l-2 border-transparent px-3 py-2 text-[13px] leading-snug text-[#aeb4a7] transition hover:bg-[#20231e] hover:text-white"
                >
                  Shopify plans &amp; costs
                </a>
                <a
                  data-toc=""
                  href="#start-india"
                  className="block rounded-r-md border-l-2 border-transparent px-3 py-2 text-[13px] leading-snug text-[#aeb4a7] transition hover:bg-[#20231e] hover:text-white"
                >
                  Starting a store in India
                </a>
                <a
                  data-toc=""
                  href="#is-free"
                  className="block rounded-r-md border-l-2 border-transparent px-3 py-2 text-[13px] leading-snug text-[#aeb4a7] transition hover:bg-[#20231e] hover:text-white"
                >
                  Free trials &amp; launch costs
                </a>
                <a
                  data-toc=""
                  href="#build-cost"
                  className="block rounded-r-md border-l-2 border-transparent px-3 py-2 text-[13px] leading-snug text-[#aeb4a7] transition hover:bg-[#20231e] hover:text-white"
                >
                  DIY vs. freelance development
                </a>
                <a
                  data-toc=""
                  href="#launch-budget"
                  className="block rounded-r-md border-l-2 border-transparent px-3 py-2 text-[13px] leading-snug text-[#aeb4a7] transition hover:bg-[#20231e] hover:text-white"
                >
                  First-year budget
                </a>
                <a
                  data-toc=""
                  href="#quality"
                  className="block rounded-r-md border-l-2 border-transparent px-3 py-2 text-[13px] leading-snug text-[#aeb4a7] transition hover:bg-[#20231e] hover:text-white"
                >
                  Launch readiness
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
                Shopify is a subscription-based commerce platform, not a free permanent store. Start with a plan that supports your required sales channels, then budget for your domain, payment processing, theme, apps, implementation and ongoing operations. Build the first version around a clear customer purchase journey rather than a long list of features.
              </p>
            </div>
            <p
              className="mt-4 text-xs leading-relaxed text-[#a5aaa0]"
            >
              2027 planning edition • Platform facts checked 24 December 2026. Pricing, availability and features may change; check linked official sources. Illustrative scenarios are not claims of past client results.
            </p>
          </section>

          <section
            id="pricing"
            data-chapter=""
            className="scroll-mt-24 border-b border-[#30352c] pb-12 pt-12 first:pt-0"
          >
            <h2
              className="mb-4 text-[clamp(26px,3.3vw,40px)] font-bold leading-[1.13] tracking-[-.045em] text-[#f7f8f4]"
            >
              Shopify Pricing in 2027: Plans, Hidden Costs &amp; What You Really Pay
            </h2>
            <p
              className="mb-6 border-l-2 border-[#c6ff3d] pl-4 text-[18px] font-medium leading-[1.7] text-[#e1e7d9]"
            >
              The subscription is only one line in the invoice. Compare the total monthly cost of running your business, not just the advertised starting price.
            </p>
            <p
              className="mb-5 text-[17px] leading-[1.85] text-[#c3c8bd]"
            >
              According to the December 24, 2026 review of Shopify India’s official pricing, the annual-billing equivalent for Basic is ₹1,499 per month, Grow is ₹5,599, and Advanced is ₹22,680. Plus starts at ₹1,75,000 per month on a three-year term. These are not confirmed 2027 prices; always check the live regional pricing page, contract terms, taxes, eligibility and payment rates before subscribing. Annual billing generally means paying the year upfront.
            </p>
            <p
              className="mb-5 text-[17px] leading-[1.85] text-[#c3c8bd]"
            >
              Basic often suits a small team validating its first store. Grow is worth evaluating when additional staff access and fee economics matter. Advanced may be valuable when complex multi-market operations or shipping requirements justify its cost. Plus should be assessed around business complexity, checkout requirements, integrations, volume and contract terms, not prestige.
            </p>
            <p
              className="mb-5 text-[17px] leading-[1.85] text-[#c3c8bd]"
            >
              Build your expense model using a single currency and separate fixed from variable costs. Include Shopify subscription, recurring app fees, domain renewal, gateway fees, any Shopify third-party transaction fees, shipping subsidies, inventory, creative, support and taxes. A theme purchase or initial implementation is generally an upfront expense; monthly operating costs continue after launch.
            </p>
            <p
              className="mb-5 text-[17px] leading-[1.85] text-[#c3c8bd]"
            >
              Calculate whether switching plans saves money by dividing the increase in fixed monthly plan cost by the difference in the applicable variable fee rate. Only compare fees that actually apply to your transactions. Also account for any functionality difference you would otherwise need an app or manual process to provide.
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
                      Plan (India)
                    </th>
                    <th
                      scope="col"
                      className="min-w-[115px] p-3 font-bold sm:p-4"
                    >
                      Annual-billing equivalent
                    </th>
                    <th
                      scope="col"
                      className="min-w-[115px] p-3 font-bold sm:p-4"
                    >
                      Typical reason to evaluate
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
                      Basic
                    </td>
                    <td
                      className="p-3 align-top text-[#c3c8bd] sm:p-4"
                    >
                      ₹1,499/month
                    </td>
                    <td
                      className="p-3 align-top text-[#c3c8bd] sm:p-4"
                    >
                      Small online business
                    </td>
                  </tr>
                  <tr
                    className="border-t border-[#30352c] bg-[#191b18]"
                  >
                    <td
                      className="p-3 align-top text-[#c3c8bd] sm:p-4"
                    >
                      Grow
                    </td>
                    <td
                      className="p-3 align-top text-[#c3c8bd] sm:p-4"
                    >
                      ₹5,599/month
                    </td>
                    <td
                      className="p-3 align-top text-[#c3c8bd] sm:p-4"
                    >
                      More team access and fee tradeoffs
                    </td>
                  </tr>
                  <tr
                    className="border-t border-[#30352c] bg-[#191b18]"
                  >
                    <td
                      className="p-3 align-top text-[#c3c8bd] sm:p-4"
                    >
                      Advanced
                    </td>
                    <td
                      className="p-3 align-top text-[#c3c8bd] sm:p-4"
                    >
                      ₹22,680/month
                    </td>
                    <td
                      className="p-3 align-top text-[#c3c8bd] sm:p-4"
                    >
                      Complex scaling requirements
                    </td>
                  </tr>
                  <tr
                    className="border-t border-[#30352c] bg-[#191b18]"
                  >
                    <td
                      className="p-3 align-top text-[#c3c8bd] sm:p-4"
                    >
                      Plus
                    </td>
                    <td
                      className="p-3 align-top text-[#c3c8bd] sm:p-4"
                    >
                      From ₹1,75,000/month
                    </td>
                    <td
                      className="p-3 align-top text-[#c3c8bd] sm:p-4"
                    >
                      Complex enterprise commerce (3-year term)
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
                      d="M3 5h18v14H3zM3 9h18m-14 6h4"
                     />
                  </svg>
                </div>
                <div>
                  <h3
                    className="mb-1 font-semibold leading-snug text-[#f7f8f4]"
                  >
                    Subscription
                  </h3>
                  <p
                    className="text-sm leading-relaxed text-[#a5aaa0]"
                  >
                    Select the plan for actual functionality, not a speculative revenue target.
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
                    Processing
                  </h3>
                  <p
                    className="text-sm leading-relaxed text-[#a5aaa0]"
                  >
                    Gateway charges and Shopify third-party transaction charges may both apply; check each provider's agreement.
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
                    Apps and customization
                  </h3>
                  <p
                    className="text-sm leading-relaxed text-[#a5aaa0]"
                  >
                    Evaluate recurring app costs, one-time implementation, updates and compatibility.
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
                      d="M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8Zm0-6v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2M5 19l2-2m10-10 2-2"
                     />
                  </svg>
                </div>
                <div>
                  <h3
                    className="mb-1 font-semibold leading-snug text-[#f7f8f4]"
                  >
                    Operations
                  </h3>
                  <p
                    className="text-sm leading-relaxed text-[#a5aaa0]"
                  >
                    Remember stock purchasing, packing, refunds, accounting, marketing and support.
                  </p>
                </div>
              </div>
            </div>
          </section>

          <section
            id="start-india"
            data-chapter=""
            className="scroll-mt-24 border-b border-[#30352c] pb-12 pt-12 first:pt-0"
          >
            <h2
              className="mb-4 text-[clamp(26px,3.3vw,40px)] font-bold leading-[1.13] tracking-[-.045em] text-[#f7f8f4]"
            >
              How to Start a Shopify Store in India: A Step-by-Step Guide for Beginners
            </h2>
            <p
              className="mb-6 border-l-2 border-[#c6ff3d] pl-4 text-[18px] font-medium leading-[1.7] text-[#e1e7d9]"
            >
              Start with the business fundamentals before choosing an attractive theme.
            </p>
            <p
              className="mb-5 text-[17px] leading-[1.85] text-[#c3c8bd]"
            >
              Decide which products you will sell, which states or countries you can serve, what your contribution margin must be, and what delivery promise you can reliably keep. Establish the legal business details and ask a local tax professional about applicable GST, invoicing, registration and product-specific rules; do not copy another merchant's configuration.
            </p>
            <p
              className="mb-5 text-[17px] leading-[1.85] text-[#c3c8bd]"
            >
              Create your store, choose an editable theme and build a small, complete catalog. Consistent SKUs, variant titles, weights, prices, inventory quantities and accurate product information make later integrations much easier. Structure collections around how customers shop, not the internal warehouse organization.
            </p>
            <p
              className="mb-5 text-[17px] leading-[1.85] text-[#c3c8bd]"
            >
              Connect an appropriate payment gateway available for your business, confirm underwriting and settlement terms, and configure prepaid or cash-on-delivery options only if your shipping workflow can support them. Test a successful payment, a failed payment, cancellation, refund and a real low-value order where possible. Do not collect money until the checkout and fulfillment path are verified.
            </p>
            <p
              className="mb-5 text-[17px] leading-[1.85] text-[#c3c8bd]"
            >
              Set shipping profiles and zones for the regions you actually serve. Test addresses where charges differ, ensure inventory is assigned to a valid location, and write honest delivery, returns and refund policies. Set up your branded domain, support mailbox, analytics and Search Console; publish after an end-to-end mobile test.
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
                    1. Foundation
                  </h3>
                  <p
                    className="text-sm leading-relaxed text-[#a5aaa0]"
                  >
                    Confirm brand, market, catalog, company information and unit economics.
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
                      d="M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z"
                     />
                  </svg>
                </div>
                <div>
                  <h3
                    className="mb-1 font-semibold leading-snug text-[#f7f8f4]"
                  >
                    2. Catalog &amp; store
                  </h3>
                  <p
                    className="text-sm leading-relaxed text-[#a5aaa0]"
                  >
                    Add products, collections, theme settings, product templates, navigation and accessible images.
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
                    3. Checkout &amp; delivery
                  </h3>
                  <p
                    className="text-sm leading-relaxed text-[#a5aaa0]"
                  >
                    Configure gateway, shipping, taxes, notification emails and returns.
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
                      d="M8 4H5v18h14V4h-3M8 2h8v5H8zM8 12h8m-8 4h8"
                     />
                  </svg>
                </div>
                <div>
                  <h3
                    className="mb-1 font-semibold leading-snug text-[#f7f8f4]"
                  >
                    4. Quality assurance
                  </h3>
                  <p
                    className="text-sm leading-relaxed text-[#a5aaa0]"
                  >
                    Test mobile, desktop, discounts, checkout, tracking and inventory changes.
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
                      d="M12 15 9 12c2-6 6-9 12-9 0 6-3 10-9 12ZM8 13H4l-2 5 6-1m3-1v5l5-2v-5m-8 3-4 4m11-13h.01"
                     />
                  </svg>
                </div>
                <div>
                  <h3
                    className="mb-1 font-semibold leading-snug text-[#f7f8f4]"
                  >
                    5. Launch
                  </h3>
                  <p
                    className="text-sm leading-relaxed text-[#a5aaa0]"
                  >
                    Connect domain, remove storefront password when ready, submit sitemap and monitor actual orders.
                  </p>
                </div>
              </div>
            </div>
          </section>

          <section
            id="is-free"
            data-chapter=""
            className="scroll-mt-24 border-b border-[#30352c] pb-12 pt-12 first:pt-0"
          >
            <h2
              className="mb-4 text-[clamp(26px,3.3vw,40px)] font-bold leading-[1.13] tracking-[-.045em] text-[#f7f8f4]"
            >
              Is Shopify Free? Understanding the Trial, Subscription &amp; Store Launch Costs
            </h2>
            <p
              className="mb-6 border-l-2 border-[#c6ff3d] pl-4 text-[18px] font-medium leading-[1.7] text-[#e1e7d9]"
            >
              A trial is an opportunity to evaluate the platform. Running a live paid commerce business requires a real operating budget.
            </p>
            <p
              className="mb-5 text-[17px] leading-[1.85] text-[#c3c8bd]"
            >
              Promotional offers can change by country, time and eligibility. Do not assume that the trial or discounted introductory period represents the ongoing price. Use the trial to evaluate theme flexibility, catalog import quality, admin workflows, payment methods and shipping options before choosing a plan.
            </p>
            <p
              className="mb-5 text-[17px] leading-[1.85] text-[#c3c8bd]"
            >
              Free themes can be excellent starting points, but they do not include your photography, copywriting, brand identity or custom functionality. Free apps can also have paid tiers, usage-based billing or limitations. Check the billing terms and whether the app adds a script to the storefront.
            </p>
            <p
              className="mb-5 text-[17px] leading-[1.85] text-[#c3c8bd]"
            >
              Do not launch with a half-built checkout just to beat the trial expiry date. A tested, smaller catalog with accurate shipping and returns information is generally more useful than a large catalog with broken variant selections or inconsistent stock. If you need more setup time, review current options with Shopify.
            </p>
            <p
              className="mb-5 text-[17px] leading-[1.85] text-[#c3c8bd]"
            >
              Domains and business email are separate decisions. A custom domain usually creates a more professional storefront; a dedicated customer-support inbox helps you keep service requests away from personal accounts.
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
                      d="M8 4H5v18h14V4h-3M8 2h8v5H8zM8 12h8m-8 4h8"
                     />
                  </svg>
                </div>
                <div>
                  <h3
                    className="mb-1 font-semibold leading-snug text-[#f7f8f4]"
                  >
                    Trial checklist
                  </h3>
                  <p
                    className="text-sm leading-relaxed text-[#a5aaa0]"
                  >
                    Build one product template, configure a sample collection, verify gateway eligibility, and map launch tasks.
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
                    Budget checklist
                  </h3>
                  <p
                    className="text-sm leading-relaxed text-[#a5aaa0]"
                  >
                    Reserve money for marketing tests, support, return handling, domain, apps and improvements after launch.
                  </p>
                </div>
              </div>
            </div>
          </section>

          <section
            id="build-cost"
            data-chapter=""
            className="scroll-mt-24 border-b border-[#30352c] pb-12 pt-12 first:pt-0"
          >
            <h2
              className="mb-4 text-[clamp(26px,3.3vw,40px)] font-bold leading-[1.13] tracking-[-.045em] text-[#f7f8f4]"
            >
              How Much Does It Cost to Build a Shopify Store? DIY vs. Freelance Development
            </h2>
            <p
              className="mb-6 border-l-2 border-[#c6ff3d] pl-4 text-[18px] font-medium leading-[1.7] text-[#e1e7d9]"
            >
              There is no universal store development price: scope, integrations, catalog complexity and design quality drive the estimate.
            </p>
            <p
              className="mb-5 text-[17px] leading-[1.85] text-[#c3c8bd]"
            >
              A DIY build is viable when the founder has time, uses existing theme capabilities, has prepared product data and can reliably test checkout and delivery. The trade-off is the time needed to learn the platform and the risk of overlooking technical details. If your launch has a deadline, count your own time as an economic cost.
            </p>
            <p
              className="mb-5 text-[17px] leading-[1.85] text-[#c3c8bd]"
            >
              A freelance Shopify developer can handle business discovery, visual configuration, section planning, product and collection templates, navigation, responsive testing and handover. Custom Liquid sections, complex variant experiences, wholesale workflows, migration of thousands of products or ERP connections require a different scope.
            </p>
            <p
              className="mb-5 text-[17px] leading-[1.85] text-[#c3c8bd]"
            >
              Before hiring a freelance Shopify developer, clarify what is included: number of unique templates, number of revisions, who enters products and content, paid theme/app licenses, analytics events, QA coverage, launch support and ongoing maintenance. The lowest quote may not include the features your store depends on.
            </p>
            <p
              className="mb-5 text-[17px] leading-[1.85] text-[#c3c8bd]"
            >
              My freelance work covers Shopify and Shopify Plus development, custom themes, migrations, integrations and performance improvements. A useful engagement starts by identifying the friction and business goal, then deciding which existing Shopify features can solve it before building custom functionality.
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
                      Cost type
                    </th>
                    <th
                      scope="col"
                      className="min-w-[115px] p-3 font-bold sm:p-4"
                    >
                      DIY
                    </th>
                    <th
                      scope="col"
                      className="min-w-[115px] p-3 font-bold sm:p-4"
                    >
                      Professional project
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
                      Theme configuration
                    </td>
                    <td
                      className="p-3 align-top text-[#c3c8bd] sm:p-4"
                    >
                      Merchant time
                    </td>
                    <td
                      className="p-3 align-top text-[#c3c8bd] sm:p-4"
                    >
                      Defined scope &amp; revisions
                    </td>
                  </tr>
                  <tr
                    className="border-t border-[#30352c] bg-[#191b18]"
                  >
                    <td
                      className="p-3 align-top text-[#c3c8bd] sm:p-4"
                    >
                      Custom functionality
                    </td>
                    <td
                      className="p-3 align-top text-[#c3c8bd] sm:p-4"
                    >
                      Apps or self-learning
                    </td>
                    <td
                      className="p-3 align-top text-[#c3c8bd] sm:p-4"
                    >
                      Requirements and engineering estimate
                    </td>
                  </tr>
                  <tr
                    className="border-t border-[#30352c] bg-[#191b18]"
                  >
                    <td
                      className="p-3 align-top text-[#c3c8bd] sm:p-4"
                    >
                      Testing
                    </td>
                    <td
                      className="p-3 align-top text-[#c3c8bd] sm:p-4"
                    >
                      Merchant-managed
                    </td>
                    <td
                      className="p-3 align-top text-[#c3c8bd] sm:p-4"
                    >
                      Documented device, checkout &amp; flow QA
                    </td>
                  </tr>
                  <tr
                    className="border-t border-[#30352c] bg-[#191b18]"
                  >
                    <td
                      className="p-3 align-top text-[#c3c8bd] sm:p-4"
                    >
                      After launch
                    </td>
                    <td
                      className="p-3 align-top text-[#c3c8bd] sm:p-4"
                    >
                      Self-managed fixes
                    </td>
                    <td
                      className="p-3 align-top text-[#c3c8bd] sm:p-4"
                    >
                      Optional maintenance plan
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
                      d="M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM4 21v-2a8 8 0 0 1 16 0v2"
                     />
                  </svg>
                </div>
                <div>
                  <h3
                    className="mb-1 font-semibold leading-snug text-[#f7f8f4]"
                  >
                    DIY
                  </h3>
                  <p
                    className="text-sm leading-relaxed text-[#a5aaa0]"
                  >
                    Good for straightforward catalog and founder-led validation. Allocate time to learn and test.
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
                      d="M3 4h18v16H3zM3 9h18m-12 0v11"
                     />
                  </svg>
                </div>
                <div>
                  <h3
                    className="mb-1 font-semibold leading-snug text-[#f7f8f4]"
                  >
                    Freelance developer setup
                  </h3>
                  <p
                    className="text-sm leading-relaxed text-[#a5aaa0]"
                  >
                    Good for a polished launch with clear templates, branding and handover.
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
                      d="m8 6-6 6 6 6m8-12 6 6-6 6m-2-15-4 18"
                     />
                  </svg>
                </div>
                <div>
                  <h3
                    className="mb-1 font-semibold leading-snug text-[#f7f8f4]"
                  >
                    Custom engineering
                  </h3>
                  <p
                    className="text-sm leading-relaxed text-[#a5aaa0]"
                  >
                    Good for non-standard business rules, complex design, integrations or large migrations.
                  </p>
                </div>
              </div>
            </div>
          </section>

          <section
            id="launch-budget"
            data-chapter=""
            className="scroll-mt-24 border-b border-[#30352c] pb-12 pt-12 first:pt-0"
          >
            <h2
              className="mb-4 text-[clamp(26px,3.3vw,40px)] font-bold leading-[1.13] tracking-[-.045em] text-[#f7f8f4]"
            >
              How should I calculate my first-year Shopify budget?
            </h2>
            <p
              className="mb-6 border-l-2 border-[#c6ff3d] pl-4 text-[18px] font-medium leading-[1.7] text-[#e1e7d9]"
            >
              Create a first-year forecast that distinguishes upfront expenses, fixed recurring costs and order-level expenses.
            </p>
            <p
              className="mb-5 text-[17px] leading-[1.85] text-[#c3c8bd]"
            >
              Use three scenarios: conservative orders, expected orders and higher-volume orders. In each scenario, estimate average order value after discounts, product cost, shipping, packaging, payment costs, returns allowance and acquisition cost. The contribution left per order should help cover fixed costs such as subscriptions and people.
            </p>
            <p
              className="mb-5 text-[17px] leading-[1.85] text-[#c3c8bd]"
            >
              An example of a simple cost model is a ₹2,000 net order less ₹750 product cost, ₹150 packing and delivery, ₹80 payment-related costs, ₹120 expected returns reserve and ₹400 acquisition cost. The illustrative contribution is ₹500 before fixed expenses and taxes. Replace every assumption with your real data; this example is not a gateway quote or profit forecast.
            </p>
            <p
              className="mb-5 text-[17px] leading-[1.85] text-[#c3c8bd]"
            >
              Review your actual Shopify bill and payment settlements after launch. Separate payouts from revenue: gateway deposits may exclude fees, refunds or adjustments. Avoid adding subscription costs directly to every order if your accounting already treats them as fixed monthly costs.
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
                      d="M20 7V4H5v16h15v-5M3 7h17m-5 5h6v3h-6z"
                     />
                  </svg>
                </div>
                <div>
                  <h3
                    className="mb-1 font-semibold leading-snug text-[#f7f8f4]"
                  >
                    Fixed costs
                  </h3>
                  <p
                    className="text-sm leading-relaxed text-[#a5aaa0]"
                  >
                    Subscription + recurring apps + support + other overhead.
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
                    Product cost + shipping + gateway and applicable transaction fees + returns + acquisition.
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
                    Decision point
                  </h3>
                  <p
                    className="text-sm leading-relaxed text-[#a5aaa0]"
                  >
                    Contribution per order × orders must help cover fixed costs; test the downside scenario.
                  </p>
                </div>
              </div>
            </div>
          </section>

          <section
            id="quality"
            data-chapter=""
            className="scroll-mt-24 border-b border-[#30352c] pb-12 pt-12 first:pt-0"
          >
            <h2
              className="mb-4 text-[clamp(26px,3.3vw,40px)] font-bold leading-[1.13] tracking-[-.045em] text-[#f7f8f4]"
            >
              What makes a Shopify store launch-ready?
            </h2>
            <p
              className="mb-6 border-l-2 border-[#c6ff3d] pl-4 text-[18px] font-medium leading-[1.7] text-[#e1e7d9]"
            >
              Launch readiness is a measured state: the buyer can discover, evaluate, purchase and receive a product, and the merchant can fulfill and support the order.
            </p>
            <p
              className="mb-5 text-[17px] leading-[1.85] text-[#c3c8bd]"
            >
              Start with accessibility, not just appearance. Check clear heading hierarchy, visually identifiable links, keyboard navigation, focus indicators, image alternative text, descriptive form fields and contrast. Run mobile tests on slower network conditions and ensure the product form stays responsive.
            </p>
            <p
              className="mb-5 text-[17px] leading-[1.85] text-[#c3c8bd]"
            >
              Review performance with representative product pages, collections and mobile traffic. Avoid adding duplicate page builders, tracking scripts and chat widgets without a business case. Verify that all required analytics events work after consent preferences are handled.
            </p>
            <p
              className="mb-5 text-[17px] leading-[1.85] text-[#c3c8bd]"
            >
              Create a handover document with owner access, store roles, licenses, theme update strategy, integration ownership and rollback instructions. A launch checklist is only useful when every failed test has an owner and a deadline.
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
                      d="M2 3h3l3 13h11l3-9H6m3 14h.01m9 0h.01"
                     />
                  </svg>
                </div>
                <div>
                  <h3
                    className="mb-1 font-semibold leading-snug text-[#f7f8f4]"
                  >
                    Buyer
                  </h3>
                  <p
                    className="text-sm leading-relaxed text-[#a5aaa0]"
                  >
                    Product details, variant selection, checkout, delivery and customer support.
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
                    Merchant
                  </h3>
                  <p
                    className="text-sm leading-relaxed text-[#a5aaa0]"
                  >
                    Correct inventory, payment reconciliation, fulfillment and refund workflow.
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
                      d="M4 19a9 9 0 1 1 16 0H4Zm8-6 5-5M7 13h.01M12 7h.01M17 13h.01"
                     />
                  </svg>
                </div>
                <div>
                  <h3
                    className="mb-1 font-semibold leading-snug text-[#f7f8f4]"
                  >
                    Technical
                  </h3>
                  <p
                    className="text-sm leading-relaxed text-[#a5aaa0]"
                  >
                    Search visibility, accessible UI, stable mobile performance and recovery plan.
                  </p>
                </div>
              </div>
            </div>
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
              Illustrative inputs in ₹. Change the assumptions to match your own business; taxes and other overhead may need separate treatment.
            </p>
            <div
              className="grid gap-4 sm:grid-cols-2"
            >
              <label
                className="text-sm font-medium text-[#dfe4da]"
              >
                Net revenue per order (₹)
                <input
                  className="mt-2 block w-full rounded-xl border border-[#444d38] bg-[#121311] px-3 py-3 text-base text-[#f7f8f4] focus:border-[#c6ff3d] focus:outline-none"
                  type="number"
                  min="0"
                  step="any"
                  defaultValue="2000"
                  data-calc="0"
                  inputMode="decimal"
                 />
              </label>
              <label
                className="text-sm font-medium text-[#dfe4da]"
              >
                Product cost (₹)
                <input
                  className="mt-2 block w-full rounded-xl border border-[#444d38] bg-[#121311] px-3 py-3 text-base text-[#f7f8f4] focus:border-[#c6ff3d] focus:outline-none"
                  type="number"
                  min="0"
                  step="any"
                  defaultValue="750"
                  data-calc="1"
                  inputMode="decimal"
                 />
              </label>
              <label
                className="text-sm font-medium text-[#dfe4da]"
              >
                Shipping &amp; packing (₹)
                <input
                  className="mt-2 block w-full rounded-xl border border-[#444d38] bg-[#121311] px-3 py-3 text-base text-[#f7f8f4] focus:border-[#c6ff3d] focus:outline-none"
                  type="number"
                  min="0"
                  step="any"
                  defaultValue="150"
                  data-calc="2"
                  inputMode="decimal"
                 />
              </label>
              <label
                className="text-sm font-medium text-[#dfe4da]"
              >
                Payment-related fees (₹)
                <input
                  className="mt-2 block w-full rounded-xl border border-[#444d38] bg-[#121311] px-3 py-3 text-base text-[#f7f8f4] focus:border-[#c6ff3d] focus:outline-none"
                  type="number"
                  min="0"
                  step="any"
                  defaultValue="80"
                  data-calc="3"
                  inputMode="decimal"
                 />
              </label>
              <label
                className="text-sm font-medium text-[#dfe4da]"
              >
                Returns allowance (₹)
                <input
                  className="mt-2 block w-full rounded-xl border border-[#444d38] bg-[#121311] px-3 py-3 text-base text-[#f7f8f4] focus:border-[#c6ff3d] focus:outline-none"
                  type="number"
                  min="0"
                  step="any"
                  defaultValue="120"
                  data-calc="4"
                  inputMode="decimal"
                 />
              </label>
              <label
                className="text-sm font-medium text-[#dfe4da]"
              >
                Acquisition cost (₹)
                <input
                  className="mt-2 block w-full rounded-xl border border-[#444d38] bg-[#121311] px-3 py-3 text-base text-[#f7f8f4] focus:border-[#c6ff3d] focus:outline-none"
                  type="number"
                  min="0"
                  step="any"
                  defaultValue="400"
                  data-calc="5"
                  inputMode="decimal"
                 />
              </label>
              <label
                className="text-sm font-medium text-[#dfe4da]"
              >
                Monthly fixed costs (₹)
                <input
                  className="mt-2 block w-full rounded-xl border border-[#444d38] bg-[#121311] px-3 py-3 text-base text-[#f7f8f4] focus:border-[#c6ff3d] focus:outline-none"
                  type="number"
                  min="0"
                  step="any"
                  defaultValue="20000"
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
                      d="M3 5h18v14H3zM3 9h18M7 14h4m3 0h3"
                     />
                  </svg>
                </span>
                <div>
                  <h3
                    className="text-lg font-semibold leading-snug tracking-tight text-[#f7f8f4]"
                  >
                    Illustrative budget scenario
                  </h3>
                  <p
                    className="mt-2 text-sm leading-relaxed text-[#a5aaa0]"
                  >
                    A small catalog is ready, but the owner needs a launch under a fixed budget.
                  </p>
                </div>
              </div>
              <p
                className="mt-6 text-[17px] leading-[1.85] text-[#c3c8bd]"
              >
                Prioritize a free editable theme, verified payment setup, collection navigation and complete product information. Defer complex loyalty and personalization until the baseline works. Measure order contribution and support issues rather than counting installed apps.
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
                  Confirm products, markets and launch goal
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
                  Model fixed and variable costs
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
                  Choose plan and draft theme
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
                  Validate payment provider and settlement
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
                  Test shipping, inventory and policies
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
                  Verify mobile, checkout and measurement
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
                  Assign post-launch support owner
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
              Practical answers to common questions about setup &amp; pricing.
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
                    How much does Shopify cost per month in India?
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
                  As reviewed on December 24, 2026, Basic is ₹1,499/month with yearly billing and ₹1,994/month with monthly billing. The higher plans have different rates. Taxes, apps and payment costs can be additional; see Shopify's live India pricing page.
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
                    Can I start a Shopify store without a paid theme?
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
                  Yes. A free compatible Shopify theme can support a complete branded store if it provides the features your catalog needs. You may still need content, product media, apps or custom development.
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
                    Is Shopify free forever?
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
                  No. Temporary trials and promotions are not a permanent full online store subscription.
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
                    How long does it take to build a Shopify store?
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
                  It depends on prepared content, catalog size, number of templates, integration complexity and review speed. A simple theme configuration is very different from an enterprise migration.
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
                    Can I launch Shopify without coding?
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
                  Yes, many standard stores use theme settings, sections and compatible apps. Custom behaviors or deeper integrations may require Liquid, JavaScript or API engineering.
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
                    Do I need a business registration or GST to sell online in India?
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
                  Requirements depend on your business, product, turnover, location and sales arrangements. Consult a qualified Indian tax or legal professional and verify your gateway's onboarding requirements.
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
                    Can I use cash on delivery?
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
                  Yes, manual payment methods such as COD can be configured when appropriate. Plan verification, return-to-origin handling, courier collection and reconciliation.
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
                    Should a new store start with Shopify Plus?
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
                  Not automatically. Choose a plan around required capabilities, operating model and cost. Compare Plus against lower-tier alternatives using actual requirements.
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
                    How do I reduce Shopify app fees?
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
                  Audit usage, identify duplicate features, remove unused apps safely, and see whether one theme feature or integration can replace multiple subscriptions.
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
                    Can you build and maintain my Shopify store?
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
                  I provide Shopify development, theme customization, migration, integration and performance services. Share your requirements for a scoped discussion.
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
                  href="https://www.shopify.com/in/pricing"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Shopify India pricing
                </a>
              </li>
              <li>
                <a
                  className="text-[#c6ff3d] underline decoration-[#526a36] underline-offset-4 hover:decoration-[#c6ff3d]"
                  href="https://help.shopify.com/en/manual/intro-to-shopify/pricing-plans/pricing-overview"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Shopify billing overview
                </a>
              </li>
              <li>
                <a
                  className="text-[#c6ff3d] underline decoration-[#526a36] underline-offset-4 hover:decoration-[#c6ff3d]"
                  href="https://help.shopify.com/en/manual/payments/third-party-providers/payment-gateway-availability"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Shopify payment gateway availability
                </a>
              </li>
              <li>
                <a
                  className="text-[#c6ff3d] underline decoration-[#526a36] underline-offset-4 hover:decoration-[#c6ff3d]"
                  href="https://help.shopify.com/en/manual/online-store/themes/customizing-themes/theme-editor"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Shopify theme editor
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
                Build your Shopify store with confidence.
              </h2>
              <p
                className="mb-6 text-[17px] leading-relaxed text-[#c3c8bd]"
              >
                I’m Deepak Sharma, a freelance Shopify developer with 5+ years of experience. I can review your existing store or planned setup, identify technical and usability issues, and recommend the next steps for a maintainable launch.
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
