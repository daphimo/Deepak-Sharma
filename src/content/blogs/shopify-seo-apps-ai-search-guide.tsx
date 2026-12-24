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
      slug="shopify-seo-apps-ai-search-guide"
      title="Shopify SEO Checklist, Apps & AI Search Guide (2027) | Deepak Sharma"
      description="Use a 25-step Shopify SEO checklist, choose useful apps, work with Shopify AI tools and optimize discovery in organic and AI search."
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
              Make your Shopify store discoverable:{" "}
              <span
                className="text-[#c6ff3d]"
              >
                Apps, search and responsible AI
              </span>
            </h1>
            <p
              className="max-w-[620px] text-[18px] leading-[1.75] text-[#c3c8bd]"
            >
              A technical and content-led guide to better crawlability, product discoverability, useful Shopify apps, AI-assisted merchandising and the foundations of visibility in Google and AI-powered search.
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
              aria-label="Search discovery network with content index data and AI"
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
                  x="113"
                  y="107"
                  width="295"
                  height="142"
                  rx="20"
                  fill="#25331e"
                  stroke="#81a84b"
                 />
                <rect
                  x="130"
                  y="125"
                  width="261"
                  height="41"
                  rx="9"
                  fill="#11180f"
                  stroke="#58753a"
                 />
                <circle
                  cx="151"
                  cy="145"
                  r="8"
                  fill="none"
                  stroke="#c6ff3d"
                  strokeWidth="2"
                 />
                <path
                  d="m157 151 7 7"
                  stroke="#c6ff3d"
                  strokeWidth="2"
                 />
                <text
                  x="180"
                  y="151"
                  fontSize="12"
                  fill="#e0efd0"
                  fontWeight="600"
                  textAnchor="start"
                >
                  How can I find this product?
                </text>
                <text
                  x="147"
                  y="193"
                  fontSize="11"
                  fill="#c6ff3d"
                  fontWeight="700"
                  textAnchor="start"
                >
                  HELPFUL ANSWER
                </text>
                <rect
                  x="146"
                  y="204"
                  width="215"
                  height="4"
                  rx="2"
                  fill="#66814b"
                  stroke="#66814b"
                 />
                <rect
                  x="146"
                  y="214"
                  width="184"
                  height="4"
                  rx="2"
                  fill="#66814b"
                  stroke="#66814b"
                 />
                <rect
                  x="146"
                  y="224"
                  width="126"
                  height="4"
                  rx="2"
                  fill="#66814b"
                  stroke="#66814b"
                 />
                <rect
                  x="22"
                  y="36"
                  width="124"
                  height="62"
                  rx="13"
                  fill="#1b2318"
                  stroke="#536b3c"
                 />
                <text
                  x="35"
                  y="60"
                  fontSize="12"
                  fill="#c6ff3d"
                  fontWeight="700"
                  textAnchor="start"
                >
                  CONTENT
                </text>
                <text
                  x="35"
                  y="80"
                  fontSize="10"
                  fill="#b8c1ad"
                  fontWeight="500"
                  textAnchor="start"
                >
                  original facts
                </text>
                <rect
                  x="374"
                  y="36"
                  width="124"
                  height="62"
                  rx="13"
                  fill="#1b2318"
                  stroke="#536b3c"
                 />
                <text
                  x="387"
                  y="60"
                  fontSize="12"
                  fill="#c6ff3d"
                  fontWeight="700"
                  textAnchor="start"
                >
                  INDEX
                </text>
                <text
                  x="387"
                  y="80"
                  fontSize="10"
                  fill="#b8c1ad"
                  fontWeight="500"
                  textAnchor="start"
                >
                  valid URLs
                </text>
                <rect
                  x="22"
                  y="283"
                  width="124"
                  height="62"
                  rx="13"
                  fill="#1b2318"
                  stroke="#536b3c"
                 />
                <text
                  x="35"
                  y="307"
                  fontSize="12"
                  fill="#c6ff3d"
                  fontWeight="700"
                  textAnchor="start"
                >
                  DATA
                </text>
                <text
                  x="35"
                  y="327"
                  fontSize="10"
                  fill="#b8c1ad"
                  fontWeight="500"
                  textAnchor="start"
                >
                  product schema
                </text>
                <rect
                  x="374"
                  y="283"
                  width="124"
                  height="62"
                  rx="13"
                  fill="#1b2318"
                  stroke="#536b3c"
                 />
                <text
                  x="387"
                  y="307"
                  fontSize="12"
                  fill="#c6ff3d"
                  fontWeight="700"
                  textAnchor="start"
                >
                  AI
                </text>
                <text
                  x="387"
                  y="327"
                  fontSize="10"
                  fill="#b8c1ad"
                  fontWeight="500"
                  textAnchor="start"
                >
                  grounded answers
                </text>
                <path
                  d="M146 67 H186 V107"
                  fill="none"
                  stroke="#c6ff3d"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeDasharray="5 9"
                  className="motion-dash"
                 />
                <path
                  d="M374 67 H334 V107"
                  fill="none"
                  stroke="#c6ff3d"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeDasharray="5 9"
                  className="motion-dash"
                 />
                <path
                  d="M146 314 H186 V249"
                  fill="none"
                  stroke="#c6ff3d"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeDasharray="5 9"
                  className="motion-dash"
                 />
                <path
                  d="M374 314 H334 V249"
                  fill="none"
                  stroke="#c6ff3d"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeDasharray="5 9"
                  className="motion-dash"
                 />
                <circle
                  cx="186"
                  cy="67"
                  r="5"
                  fill="#c6ff3d"
                  className="motion-pulse"
                 />
                <circle
                  cx="186"
                  cy="67"
                  r="11"
                  fill="none"
                  stroke="#c6ff3d"
                  opacity=".35"
                  className="motion-ring"
                 />
                <circle
                  cx="334"
                  cy="314"
                  r="5"
                  fill="#c6ff3d"
                  className="motion-pulse"
                 />
                <circle
                  cx="334"
                  cy="314"
                  r="11"
                  fill="none"
                  stroke="#c6ff3d"
                  opacity=".35"
                  className="motion-ring"
                 />
                <path
                  d="m452 181 5-15 5 15 15 5-15 5-5 15-5-15-15-5Z"
                  fill="#c6ff3d"
                  className="motion-pulse"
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
                  <circle
                    cx="10"
                    cy="10"
                    r="6"
                   />
                  <path
                    d="m14.3 14.3 5.7 5.7"
                   />
                </svg>
                <p
                  className="text-sm font-bold leading-tight"
                >
                  Search
                </p>
                <p
                  className="mt-1 text-xs leading-snug text-[#a5aaa0]"
                >
                  Crawl &amp; index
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
                  <rect
                    x="3"
                    y="3"
                    width="7"
                    height="7"
                    rx="1"
                   />
                  <rect
                    x="14"
                    y="3"
                    width="7"
                    height="7"
                    rx="1"
                   />
                  <rect
                    x="3"
                    y="14"
                    width="7"
                    height="7"
                    rx="1"
                   />
                  <rect
                    x="14"
                    y="14"
                    width="7"
                    height="7"
                    rx="1"
                   />
                </svg>
                <p
                  className="text-sm font-bold leading-tight"
                >
                  Apps
                </p>
                <p
                  className="mt-1 text-xs leading-snug text-[#a5aaa0]"
                >
                  Solve real needs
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
                    d="m12 2 2.5 7.5L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5L12 2z"
                   />
                </svg>
                <p
                  className="text-sm font-bold leading-tight"
                >
                  AI
                </p>
                <p
                  className="mt-1 text-xs leading-snug text-[#a5aaa0]"
                >
                  Review &amp; verify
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
                  href="#seo-checklist"
                  className="block rounded-r-md border-l-2 border-transparent px-3 py-2 text-[13px] leading-snug text-[#aeb4a7] transition hover:bg-[#20231e] hover:text-white"
                >
                  25-step SEO checklist
                </a>
                <a
                  data-toc=""
                  href="#magic"
                  className="block rounded-r-md border-l-2 border-transparent px-3 py-2 text-[13px] leading-snug text-[#aeb4a7] transition hover:bg-[#20231e] hover:text-white"
                >
                  Shopify Magic &amp; Sidekick
                </a>
                <a
                  data-toc=""
                  href="#apps"
                  className="block rounded-r-md border-l-2 border-transparent px-3 py-2 text-[13px] leading-snug text-[#aeb4a7] transition hover:bg-[#20231e] hover:text-white"
                >
                  Essential Shopify apps
                </a>
                <a
                  data-toc=""
                  href="#ai-search"
                  className="block rounded-r-md border-l-2 border-transparent px-3 py-2 text-[13px] leading-snug text-[#aeb4a7] transition hover:bg-[#20231e] hover:text-white"
                >
                  AI search optimization
                </a>
                <a
                  data-toc=""
                  href="#measurement"
                  className="block rounded-r-md border-l-2 border-transparent px-3 py-2 text-[13px] leading-snug text-[#aeb4a7] transition hover:bg-[#20231e] hover:text-white"
                >
                  SEO &amp; app measurement
                </a>
                <a
                  data-toc=""
                  href="#engineering"
                  className="block rounded-r-md border-l-2 border-transparent px-3 py-2 text-[13px] leading-snug text-[#aeb4a7] transition hover:bg-[#20231e] hover:text-white"
                >
                  SEO-friendly app development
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
                  href="#seo-checklist"
                  className="block rounded-r-md border-l-2 border-transparent px-3 py-2 text-[13px] leading-snug text-[#aeb4a7] transition hover:bg-[#20231e] hover:text-white"
                >
                  25-step SEO checklist
                </a>
                <a
                  data-toc=""
                  href="#magic"
                  className="block rounded-r-md border-l-2 border-transparent px-3 py-2 text-[13px] leading-snug text-[#aeb4a7] transition hover:bg-[#20231e] hover:text-white"
                >
                  Shopify Magic &amp; Sidekick
                </a>
                <a
                  data-toc=""
                  href="#apps"
                  className="block rounded-r-md border-l-2 border-transparent px-3 py-2 text-[13px] leading-snug text-[#aeb4a7] transition hover:bg-[#20231e] hover:text-white"
                >
                  Essential Shopify apps
                </a>
                <a
                  data-toc=""
                  href="#ai-search"
                  className="block rounded-r-md border-l-2 border-transparent px-3 py-2 text-[13px] leading-snug text-[#aeb4a7] transition hover:bg-[#20231e] hover:text-white"
                >
                  AI search optimization
                </a>
                <a
                  data-toc=""
                  href="#measurement"
                  className="block rounded-r-md border-l-2 border-transparent px-3 py-2 text-[13px] leading-snug text-[#aeb4a7] transition hover:bg-[#20231e] hover:text-white"
                >
                  SEO &amp; app measurement
                </a>
                <a
                  data-toc=""
                  href="#engineering"
                  className="block rounded-r-md border-l-2 border-transparent px-3 py-2 text-[13px] leading-snug text-[#aeb4a7] transition hover:bg-[#20231e] hover:text-white"
                >
                  SEO-friendly app development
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
                Improve discoverability by publishing accurate, helpful, original content on accessible, indexable pages, with clear product data, relevant internal links and a fast shopping experience. Shopify apps and AI tools can help accelerate work, but they cannot guarantee ranking, recommendation, indexing or sales.
              </p>
            </div>
            <p
              className="mt-4 text-xs leading-relaxed text-[#a5aaa0]"
            >
              2027 planning edition • Platform facts checked 24 December 2026. Pricing, availability and features may change; check linked official sources. Illustrative scenarios are not claims of past client results.
            </p>
          </section>

          <section
            id="seo-checklist"
            data-chapter=""
            className="scroll-mt-24 border-b border-[#30352c] pb-12 pt-12 first:pt-0"
          >
            <h2
              className="mb-4 text-[clamp(26px,3.3vw,40px)] font-bold leading-[1.13] tracking-[-.045em] text-[#f7f8f4]"
            >
              Shopify SEO Checklist for 2027: 25 Steps to Improve Rankings &amp; Organic Traffic
            </h2>
            <p
              className="mb-6 border-l-2 border-[#c6ff3d] pl-4 text-[18px] font-medium leading-[1.7] text-[#e1e7d9]"
            >
              SEO is a long-term system for helping customers and search engines discover appropriate pages. Prioritize indexability, useful content, reliable performance and measurement.
            </p>
            <p
              className="mb-5 text-[17px] leading-[1.85] text-[#c3c8bd]"
            >
              Identify search intent through actual queries, site search, support tickets, Search Console data and relevant search results. Map broad purchase intent to collections, specific purchase intent to product pages and research intent to helpful guides. Avoid creating multiple nearly identical pages for the same question.
            </p>
            <p
              className="mb-5 text-[17px] leading-[1.85] text-[#c3c8bd]"
            >
              Shopify automatically generates a sitemap.xml listing eligible products, collections, pages and blog posts. Verify sitemap discovery, canonical tags and key indexable URLs in Search Console. An indexable URL is not guaranteed to be indexed, and inclusion in a sitemap does not guarantee ranking.
            </p>
            <p
              className="mb-5 text-[17px] leading-[1.85] text-[#c3c8bd]"
            >
              Use unique titles and descriptions that truthfully describe each page. Build detailed, helpful product data from first-hand business knowledge. Include appropriateness, dimensions, use cases, materials, care, availability and genuine customer FAQs. Consistent product facts matter both on the page and in any merchant feed.
            </p>
            <p
              className="mb-5 text-[17px] leading-[1.85] text-[#c3c8bd]"
            >
              Monitor the results by template type, market, query and device. Compare periods while accounting for changes to inventory, pricing, tracking consent, competition, seasonality and promotions. Do not report revenue improvement as an SEO outcome without checking attribution.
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
                    1. Map query intent
                  </h3>
                  <p
                    className="text-sm leading-relaxed text-[#a5aaa0]"
                  >
                    Decide which product, collection or guide should answer each meaningful query.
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
                      d="M3 4h18v13H3zM7 21h10m-5-4v4M7 12l3-3 3 3 4-5"
                     />
                  </svg>
                </div>
                <div>
                  <h3
                    className="mb-1 font-semibold leading-snug text-[#f7f8f4]"
                  >
                    2. Verify Search Console
                  </h3>
                  <p
                    className="text-sm leading-relaxed text-[#a5aaa0]"
                  >
                    Use the correct domain property and inspect important URLs.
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
                      d="M3 5l6-2 6 2 6-2v16l-6 2-6-2-6 2zM9 3v16m6-14v16"
                     />
                  </svg>
                </div>
                <div>
                  <h3
                    className="mb-1 font-semibold leading-snug text-[#f7f8f4]"
                  >
                    3. Submit sitemap
                  </h3>
                  <p
                    className="text-sm leading-relaxed text-[#a5aaa0]"
                  >
                    Check the generated sitemap.xml and index coverage.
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
                      d="m8 16-3 3a4 4 0 0 0 6 0l2-2m3-9 3-3a4 4 0 0 0-6-0l-2 2M4 4l4 4m8 8 4 4M4 11h3m10 2h3"
                     />
                  </svg>
                </div>
                <div>
                  <h3
                    className="mb-1 font-semibold leading-snug text-[#f7f8f4]"
                  >
                    4. Fix broken URLs
                  </h3>
                  <p
                    className="text-sm leading-relaxed text-[#a5aaa0]"
                  >
                    Find and resolve important 404s.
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
                    5. Review redirects
                  </h3>
                  <p
                    className="text-sm leading-relaxed text-[#a5aaa0]"
                  >
                    Avoid chains and irrelevant destinations.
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
                      d="M8 8h12v13H8zM16 8V3H3v13h5"
                     />
                  </svg>
                </div>
                <div>
                  <h3
                    className="mb-1 font-semibold leading-snug text-[#f7f8f4]"
                  >
                    6. Check canonicals
                  </h3>
                  <p
                    className="text-sm leading-relaxed text-[#a5aaa0]"
                  >
                    Ensure preferred pages are consistent.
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
                      d="M5 10h14v11H5zM8 10V7a4 4 0 1 1 8 0v3m-4 4v3"
                     />
                  </svg>
                </div>
                <div>
                  <h3
                    className="mb-1 font-semibold leading-snug text-[#f7f8f4]"
                  >
                    7. Review indexing rules
                  </h3>
                  <p
                    className="text-sm leading-relaxed text-[#a5aaa0]"
                  >
                    Avoid unintentionally blocked money pages.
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
                      d="M4 5h16M12 5v15m-4 0h8M4 5v3m16-3v3"
                     />
                  </svg>
                </div>
                <div>
                  <h3
                    className="mb-1 font-semibold leading-snug text-[#f7f8f4]"
                  >
                    8. Improve titles
                  </h3>
                  <p
                    className="text-sm leading-relaxed text-[#a5aaa0]"
                  >
                    Write descriptive, unique page titles.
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
                    9. Improve descriptions
                  </h3>
                  <p
                    className="text-sm leading-relaxed text-[#a5aaa0]"
                  >
                    Summarize the actual page content honestly.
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
                      d="M4 5v14M12 5v14M4 12h8m5-3h4l-4 6h4"
                     />
                  </svg>
                </div>
                <div>
                  <h3
                    className="mb-1 font-semibold leading-snug text-[#f7f8f4]"
                  >
                    10. Use meaningful headings
                  </h3>
                  <p
                    className="text-sm leading-relaxed text-[#a5aaa0]"
                  >
                    One logical page hierarchy.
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
                    11. Add product specifics
                  </h3>
                  <p
                    className="text-sm leading-relaxed text-[#a5aaa0]"
                  >
                    Answer selection and usage questions accurately.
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
                    12. Develop collection content
                  </h3>
                  <p
                    className="text-sm leading-relaxed text-[#a5aaa0]"
                  >
                    Explain category options and guide selection.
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
                      d="M12 6c-3-3-6-3-10-2v15c4-1 7-1 10 2 3-3 6-3 10-2V4c-4-1-7-1-10 2Zm0 0v15"
                     />
                  </svg>
                </div>
                <div>
                  <h3
                    className="mb-1 font-semibold leading-snug text-[#f7f8f4]"
                  >
                    13. Add helpful buying guides
                  </h3>
                  <p
                    className="text-sm leading-relaxed text-[#a5aaa0]"
                  >
                    Answer the customer's research intent with real expertise.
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
                      d="M10 13a4 4 0 0 0 6 0l4-4a4 4 0 0 0-6-6l-2 2m2 6a4 4 0 0 0-6 0l-4 4a4 4 0 0 0 6 6l2-2"
                     />
                  </svg>
                </div>
                <div>
                  <h3
                    className="mb-1 font-semibold leading-snug text-[#f7f8f4]"
                  >
                    14. Internal linking
                  </h3>
                  <p
                    className="text-sm leading-relaxed text-[#a5aaa0]"
                  >
                    Guide visitors from related articles to useful collections.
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
                      d="m5 3 15 10-7 1-3 7-5-18Z"
                     />
                  </svg>
                </div>
                <div>
                  <h3
                    className="mb-1 font-semibold leading-snug text-[#f7f8f4]"
                  >
                    15. Use descriptive links
                  </h3>
                  <p
                    className="text-sm leading-relaxed text-[#a5aaa0]"
                  >
                    Avoid vague link labels.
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
                    16. Optimize images
                  </h3>
                  <p
                    className="text-sm leading-relaxed text-[#a5aaa0]"
                  >
                    Responsive dimensions, accurate alt text and efficient media.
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
                    17. Verify structured data
                  </h3>
                  <p
                    className="text-sm leading-relaxed text-[#a5aaa0]"
                  >
                    Check product markup against visible prices and availability.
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
                      d="M4 5h.01M8 5h12M4 12h.01M8 12h12M4 19h.01M8 19h12"
                     />
                  </svg>
                </div>
                <div>
                  <h3
                    className="mb-1 font-semibold leading-snug text-[#f7f8f4]"
                  >
                    18. Validate feeds
                  </h3>
                  <p
                    className="text-sm leading-relaxed text-[#a5aaa0]"
                  >
                    Keep Merchant Center attributes and site product data aligned.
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
                    19. Monitor Core Web Vitals
                  </h3>
                  <p
                    className="text-sm leading-relaxed text-[#a5aaa0]"
                  >
                    Use reliable field and lab data where appropriate.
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
                      d="M7 2h10a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2Zm3 16h4"
                     />
                  </svg>
                </div>
                <div>
                  <h3
                    className="mb-1 font-semibold leading-snug text-[#f7f8f4]"
                  >
                    20. Improve mobile UX
                  </h3>
                  <p
                    className="text-sm leading-relaxed text-[#a5aaa0]"
                  >
                    Make selection, checkout and navigation accessible.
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
                      d="M5 8a3 3 0 1 1 0-6 3 3 0 0 1 0 6Zm0 14a3 3 0 1 1 0-6 3 3 0 0 1 0 6ZM7 7l14 13M7 17 21 4"
                     />
                  </svg>
                </div>
                <div>
                  <h3
                    className="mb-1 font-semibold leading-snug text-[#f7f8f4]"
                  >
                    21. Remove thin duplicates
                  </h3>
                  <p
                    className="text-sm leading-relaxed text-[#a5aaa0]"
                  >
                    Consolidate overlapping pages when appropriate.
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
                      d="M12 22a10 10 0 1 1 0-20 10 10 0 0 1 0 20Zm0 0c6-6 6-14 0-20-6 6-6 14 0 20ZM2 12h20"
                     />
                  </svg>
                </div>
                <div>
                  <h3
                    className="mb-1 font-semibold leading-snug text-[#f7f8f4]"
                  >
                    22. Review localization
                  </h3>
                  <p
                    className="text-sm leading-relaxed text-[#a5aaa0]"
                  >
                    Ensure translated content, market URLs and signals make sense.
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
                      d="M10 13a4 4 0 0 0 6 0l4-4a4 4 0 0 0-6-6l-2 2m2 6a4 4 0 0 0-6 0l-4 4a4 4 0 0 0 6 6l2-2"
                     />
                  </svg>
                </div>
                <div>
                  <h3
                    className="mb-1 font-semibold leading-snug text-[#f7f8f4]"
                  >
                    23. Monitor backlinks
                  </h3>
                  <p
                    className="text-sm leading-relaxed text-[#a5aaa0]"
                  >
                    Earn relevant mentions through useful assets and relationships.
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
                    24. Track meaningful metrics
                  </h3>
                  <p
                    className="text-sm leading-relaxed text-[#a5aaa0]"
                  >
                    Segment impressions, clicks, conversions and revenue.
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
                      d="M13 6l5 5M4 20l5-1L21 7l-5-5L4 14z"
                     />
                  </svg>
                </div>
                <div>
                  <h3
                    className="mb-1 font-semibold leading-snug text-[#f7f8f4]"
                  >
                    25. Maintain content
                  </h3>
                  <p
                    className="text-sm leading-relaxed text-[#a5aaa0]"
                  >
                    Review products, references and dates regularly.
                  </p>
                </div>
              </div>
            </div>
          </section>

          <section
            id="magic"
            data-chapter=""
            className="scroll-mt-24 border-b border-[#30352c] pb-12 pt-12 first:pt-0"
          >
            <h2
              className="mb-4 text-[clamp(26px,3.3vw,40px)] font-bold leading-[1.13] tracking-[-.045em] text-[#f7f8f4]"
            >
              Shopify Magic AI: How to Use Shopify's AI Tools to Build &amp; Grow Your Store
            </h2>
            <p
              className="mb-6 border-l-2 border-[#c6ff3d] pl-4 text-[18px] font-medium leading-[1.7] text-[#e1e7d9]"
            >
              Shopify's AI-powered capabilities, including Sidekick, can assist merchants with content and admin tasks. Availability and interfaces can vary by store and plan.
            </p>
            <p
              className="mb-5 text-[17px] leading-[1.85] text-[#c3c8bd]"
            >
              Use AI to create a first draft from reliable product facts, not to invent benefits or specifications. Provide the product name, verified features, intended audience, permitted claims, materials, tone and examples of your brand language. Review the result against the actual product information before publishing.
            </p>
            <p
              className="mb-5 text-[17px] leading-[1.85] text-[#c3c8bd]"
            >
              Sidekick can assist with tasks supported in the Shopify admin; verify the current interface and your plan's access. Use it to clarify a workflow, prepare content drafts or think through a merchandising task. For sensitive changes, confirm the underlying business data and review proposed actions.
            </p>
            <p
              className="mb-5 text-[17px] leading-[1.85] text-[#c3c8bd]"
            >
              Ask AI to create multiple alternative descriptions based on customer objections, then choose the version that answers the actual question. Reuse the same factual source across translations and channels. Do not generate fake customer reviews, copied competitor content, misleading medical claims or fabricated performance metrics.
            </p>
            <p
              className="mb-5 text-[17px] leading-[1.85] text-[#c3c8bd]"
            >
              For code generation, work in a duplicate theme. Review Liquid, JavaScript, schemas, accessibility and error handling before publishing. AI is an assistant, not a substitute for a release process.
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
                      d="M6 3h8l4 4v14H6zM14 3v5h4M9 12h6m-6 4h6"
                     />
                  </svg>
                </div>
                <div>
                  <h3
                    className="mb-1 font-semibold leading-snug text-[#f7f8f4]"
                  >
                    Good input
                  </h3>
                  <p
                    className="text-sm leading-relaxed text-[#a5aaa0]"
                  >
                    Approved facts, target audience, constraints, style and intended output.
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
                      d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12Zm10 3a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z"
                     />
                  </svg>
                </div>
                <div>
                  <h3
                    className="mb-1 font-semibold leading-snug text-[#f7f8f4]"
                  >
                    Human review
                  </h3>
                  <p
                    className="text-sm leading-relaxed text-[#a5aaa0]"
                  >
                    Accuracy, rights, claims, accessibility and actual feature behavior.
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
                    Controlled release
                  </h3>
                  <p
                    className="text-sm leading-relaxed text-[#a5aaa0]"
                  >
                    Draft theme, preview and end-to-end testing before publishing.
                  </p>
                </div>
              </div>
            </div>
          </section>

          <section
            id="apps"
            data-chapter=""
            className="scroll-mt-24 border-b border-[#30352c] pb-12 pt-12 first:pt-0"
          >
            <h2
              className="mb-4 text-[clamp(26px,3.3vw,40px)] font-bold leading-[1.13] tracking-[-.045em] text-[#f7f8f4]"
            >
              Best Shopify Apps in 2027: Essential Tools for SEO, Conversion &amp; Store Performance
            </h2>
            <p
              className="mb-6 border-l-2 border-[#c6ff3d] pl-4 text-[18px] font-medium leading-[1.7] text-[#e1e7d9]"
            >
              The best app is the one that solves a defined problem with an acceptable effect on cost, privacy, reliability and performance.
            </p>
            <p
              className="mb-5 text-[17px] leading-[1.85] text-[#c3c8bd]"
            >
              Use a requirements inventory before adding tools. Shopify's own Search &amp; Discovery app is one option for product discovery capabilities in compatible themes, and Shopify Flow may help with supported automation needs; verify current availability and compatibility. For external providers, compare the current Shopify App Store listings and actual documentation rather than relying on a static top-ten ranking.
            </p>
            <p
              className="mb-5 text-[17px] leading-[1.85] text-[#c3c8bd]"
            >
              An SEO app may help identify metadata or structured data issues, but installing one does not automatically improve rankings. Check existing theme markup and avoid duplicate Product schema. For reviews, verify legitimate review collection, display and moderation practices.
            </p>
            <p
              className="mb-5 text-[17px] leading-[1.85] text-[#c3c8bd]"
            >
              For conversion tools, evaluate whether the feature answers a real friction point, such as variant selection, product discovery or clear delivery communication. Test the effect on buyer behavior and script load. A widget that adds another pop-up or blocks keyboard focus can harm usability.
            </p>
            <p
              className="mb-5 text-[17px] leading-[1.85] text-[#c3c8bd]"
            >
              Plan a quarterly app audit: identify owner, billing, permissions, data handling, dependencies, page impact, duplication, actual usage and uninstall steps. For a workflow involving several incompatible apps, a dedicated integration may be simpler, but it must be scoped and maintained.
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
                      App category
                    </th>
                    <th
                      scope="col"
                      className="min-w-[115px] p-3 font-bold sm:p-4"
                    >
                      Purpose
                    </th>
                    <th
                      scope="col"
                      className="min-w-[115px] p-3 font-bold sm:p-4"
                    >
                      Evaluation criteria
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
                      Search &amp; discovery
                    </td>
                    <td
                      className="p-3 align-top text-[#c3c8bd] sm:p-4"
                    >
                      Find suitable products
                    </td>
                    <td
                      className="p-3 align-top text-[#c3c8bd] sm:p-4"
                    >
                      Filter accuracy, mobile accessibility, relevance
                    </td>
                  </tr>
                  <tr
                    className="border-t border-[#30352c] bg-[#191b18]"
                  >
                    <td
                      className="p-3 align-top text-[#c3c8bd] sm:p-4"
                    >
                      Reviews
                    </td>
                    <td
                      className="p-3 align-top text-[#c3c8bd] sm:p-4"
                    >
                      Show authentic customer feedback
                    </td>
                    <td
                      className="p-3 align-top text-[#c3c8bd] sm:p-4"
                    >
                      Collection workflow, data portability, script weight
                    </td>
                  </tr>
                  <tr
                    className="border-t border-[#30352c] bg-[#191b18]"
                  >
                    <td
                      className="p-3 align-top text-[#c3c8bd] sm:p-4"
                    >
                      SEO / data
                    </td>
                    <td
                      className="p-3 align-top text-[#c3c8bd] sm:p-4"
                    >
                      Diagnose technical issues
                    </td>
                    <td
                      className="p-3 align-top text-[#c3c8bd] sm:p-4"
                    >
                      Duplicate markup, accuracy, meaningful outputs
                    </td>
                  </tr>
                  <tr
                    className="border-t border-[#30352c] bg-[#191b18]"
                  >
                    <td
                      className="p-3 align-top text-[#c3c8bd] sm:p-4"
                    >
                      Email / lifecycle
                    </td>
                    <td
                      className="p-3 align-top text-[#c3c8bd] sm:p-4"
                    >
                      Communicate with opted-in customers
                    </td>
                    <td
                      className="p-3 align-top text-[#c3c8bd] sm:p-4"
                    >
                      Consent, deliverability, accurate event mapping
                    </td>
                  </tr>
                  <tr
                    className="border-t border-[#30352c] bg-[#191b18]"
                  >
                    <td
                      className="p-3 align-top text-[#c3c8bd] sm:p-4"
                    >
                      Automation
                    </td>
                    <td
                      className="p-3 align-top text-[#c3c8bd] sm:p-4"
                    >
                      Reduce repetitive tasks
                    </td>
                    <td
                      className="p-3 align-top text-[#c3c8bd] sm:p-4"
                    >
                      Retries, permissions, observability, ownership
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <section
            id="ai-search"
            data-chapter=""
            className="scroll-mt-24 border-b border-[#30352c] pb-12 pt-12 first:pt-0"
          >
            <h2
              className="mb-4 text-[clamp(26px,3.3vw,40px)] font-bold leading-[1.13] tracking-[-.045em] text-[#f7f8f4]"
            >
              Shopify AI Search Optimization: How to Make Your Store Discoverable in AI Search &amp; Recommendations
            </h2>
            <p
              className="mb-6 border-l-2 border-[#c6ff3d] pl-4 text-[18px] font-medium leading-[1.7] text-[#e1e7d9]"
            >
              Search visibility in AI-powered experiences starts with the same essentials as ordinary search: reliable, helpful, accessible content with clear facts.
            </p>
            <p
              className="mb-5 text-[17px] leading-[1.85] text-[#c3c8bd]"
            >
              Google's guidance describes generative AI search as rooted in core Search quality and ranking systems. Write for the question a person is trying to resolve. Put a concise, useful answer near the top, then explain examples, limitations and decision factors. Organize content with descriptive headings and meaningful links.
            </p>
            <p
              className="mb-5 text-[17px] leading-[1.85] text-[#c3c8bd]"
            >
              Create material competitors cannot easily duplicate: firsthand implementation notes, anonymized technical lessons where authorized, screenshots from your own work, before-and-after performance comparisons with documented dates and a consistent measurement method, and precise explanations of what was tested. Do not invent client work, statistics or testimonials.
            </p>
            <p
              className="mb-5 text-[17px] leading-[1.85] text-[#c3c8bd]"
            >
              Maintain consistent organization information, author or editorial ownership, service details, contact channels and update dates. Keep important content visible without requiring a complex JavaScript interaction. Use accurate schema corresponding to visible content; no special AI schema guarantees inclusion in generated responses.
            </p>
            <p
              className="mb-5 text-[17px] leading-[1.85] text-[#c3c8bd]"
            >
              For ecommerce products, keep product attributes, price, availability, delivery and merchant feeds accurate. For service guides, explain who a solution is suitable for, how it is implemented, possible trade-offs and what evidence would validate success. Avoid repetitive keyword stuffing and manufactured mentions.
            </p>
            <p
              className="mb-5 text-[17px] leading-[1.85] text-[#c3c8bd]"
            >
              I cannot guarantee that Google, ChatGPT or another AI system will cite or recommend a specific page. Track qualified organic traffic and referrals when observable, test search intent and improve the site based on customer questions rather than promises of guaranteed rankings.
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
                      d="M3 4h18v13H9l-6 4zM7 8h10M7 12h7"
                     />
                  </svg>
                </div>
                <div>
                  <h3
                    className="mb-1 font-semibold leading-snug text-[#f7f8f4]"
                  >
                    Answer first
                  </h3>
                  <p
                    className="text-sm leading-relaxed text-[#a5aaa0]"
                  >
                    Provide a direct, useful explanation before a long introduction.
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
                      d="M12 6c-3-3-6-3-10-2v15c4-1 7-1 10 2 3-3 6-3 10-2V4c-4-1-7-1-10 2Zm0 0v15"
                     />
                  </svg>
                </div>
                <div>
                  <h3
                    className="mb-1 font-semibold leading-snug text-[#f7f8f4]"
                  >
                    Add first-hand value
                  </h3>
                  <p
                    className="text-sm leading-relaxed text-[#a5aaa0]"
                  >
                    Publish verified experience, process details and measured results with permission.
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
                      d="M11 19a8 8 0 1 1 0-16 8 8 0 0 1 0 16Zm6-2 4 4"
                     />
                  </svg>
                </div>
                <div>
                  <h3
                    className="mb-1 font-semibold leading-snug text-[#f7f8f4]"
                  >
                    Make it crawlable
                  </h3>
                  <p
                    className="text-sm leading-relaxed text-[#a5aaa0]"
                  >
                    Semantic HTML, internal links, valid sitemap and correct indexing.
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
                      d="M4 6c0-2 4-3 8-3s8 1 8 3-4 3-8 3-8-1-8-3Zm0 0v12c0 2 4 3 8 3s8-1 8-3V6M4 12c0 2 4 3 8 3s8-1 8-3"
                     />
                  </svg>
                </div>
                <div>
                  <h3
                    className="mb-1 font-semibold leading-snug text-[#f7f8f4]"
                  >
                    Keep facts consistent
                  </h3>
                  <p
                    className="text-sm leading-relaxed text-[#a5aaa0]"
                  >
                    Product feeds, business identity, claims and current platform information.
                  </p>
                </div>
              </div>
            </div>
          </section>

          <section
            id="measurement"
            data-chapter=""
            className="scroll-mt-24 border-b border-[#30352c] pb-12 pt-12 first:pt-0"
          >
            <h2
              className="mb-4 text-[clamp(26px,3.3vw,40px)] font-bold leading-[1.13] tracking-[-.045em] text-[#f7f8f4]"
            >
              How do I measure Shopify SEO, app impact and AI-assisted content?
            </h2>
            <p
              className="mb-6 border-l-2 border-[#c6ff3d] pl-4 text-[18px] font-medium leading-[1.7] text-[#e1e7d9]"
            >
              Establish a baseline and choose success metrics before changing the site.
            </p>
            <p
              className="mb-5 text-[17px] leading-[1.85] text-[#c3c8bd]"
            >
              Monitor search impressions and clicks by relevant query group, index coverage and high-value landing pages. Add business metrics such as organic purchase revenue, lead forms, conversion, average order value and returns with attribution caveats. A growing impression count does not necessarily mean qualified traffic.
            </p>
            <p
              className="mb-5 text-[17px] leading-[1.85] text-[#c3c8bd]"
            >
              Measure performance changes by template and device after installing or removing apps. Record which version of the store changed and avoid attributing an outcome to one app when pricing, promotions or traffic mix shifted at the same time.
            </p>
            <p
              className="mb-5 text-[17px] leading-[1.85] text-[#c3c8bd]"
            >
              Review AI-assisted content for factual accuracy, originality, source quality and customer usefulness. Track support questions and search queries that still lack good answers. Update the highest-value pages rather than creating a large volume of nearly identical articles.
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
                    Discovery
                  </h3>
                  <p
                    className="text-sm leading-relaxed text-[#a5aaa0]"
                  >
                    Impressions, clicks, indexability and landing-page relevance.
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
                    Experience
                  </h3>
                  <p
                    className="text-sm leading-relaxed text-[#a5aaa0]"
                  >
                    Real-user performance, conversion funnel and error reports.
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
                    Business
                  </h3>
                  <p
                    className="text-sm leading-relaxed text-[#a5aaa0]"
                  >
                    Qualified leads, contribution, purchases and customer support signals.
                  </p>
                </div>
              </div>
            </div>
          </section>

          <section
            id="engineering"
            data-chapter=""
            className="scroll-mt-24 border-b border-[#30352c] pb-12 pt-12 first:pt-0"
          >
            <h2
              className="mb-4 text-[clamp(26px,3.3vw,40px)] font-bold leading-[1.13] tracking-[-.045em] text-[#f7f8f4]"
            >
              How do I implement and maintain SEO-friendly Shopify apps?
            </h2>
            <p
              className="mb-6 border-l-2 border-[#c6ff3d] pl-4 text-[18px] font-medium leading-[1.7] text-[#e1e7d9]"
            >
              Make technical improvements observable, reversible and understandable to the store owner.
            </p>
            <p
              className="mb-5 text-[17px] leading-[1.85] text-[#c3c8bd]"
            >
              Audit existing app embeds, theme code, analytics, structured data and integration dependencies before changing the stack. Document which service writes each piece of product or customer data. Use the supported APIs and permissions required for the task.
            </p>
            <p
              className="mb-5 text-[17px] leading-[1.85] text-[#c3c8bd]"
            >
              Test new settings in a safe environment and verify that apps do not add conflicting content, event handlers, price updates or tracking scripts. Keep a process for app failure, data sync retries and removal. Review privacy and consent responsibilities for integrations handling personal information.
            </p>
            <p
              className="mb-5 text-[17px] leading-[1.85] text-[#c3c8bd]"
            >
              As a freelance Shopify developer, I can support technical SEO improvements, theme performance, custom app development and integrations. A useful scope defines the problem, baseline, implementation, QA and measurement rather than promising an automatic ranking improvement.
            </p>
          </section>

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
                    <circle
                      cx="10"
                      cy="10"
                      r="6"
                     />
                    <path
                      d="m14.3 14.3 5.7 5.7M10 7v6m-3-3h6"
                     />
                  </svg>
                </span>
                <div>
                  <h3
                    className="text-lg font-semibold leading-snug tracking-tight text-[#f7f8f4]"
                  >
                    Illustrative SEO scenario
                  </h3>
                  <p
                    className="mt-2 text-sm leading-relaxed text-[#a5aaa0]"
                  >
                    A store has hundreds of products but duplicate descriptions, thin collections and several unused widgets.
                  </p>
                </div>
              </div>
              <p
                className="mt-6 text-[17px] leading-[1.85] text-[#c3c8bd]"
              >
                Identify important landing pages, enrich accurate product information, consolidate redundant content, optimize navigation and remove unnecessary scripts safely. Track index coverage, relevant search queries and actual qualified conversions over time.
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
                  Map genuine customer questions and search intent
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
                  Verify indexability, sitemap and canonicals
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
                  Improve product and collection information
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
                  Audit apps and duplicate scripts or schema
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
                  Publish first-hand evidence where authorized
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
                  Check accurate business and product data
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
                  Monitor organic outcomes and maintain content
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
              Practical answers to common questions about apps, seo &amp; ai.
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
                    How do I improve Shopify SEO in 2027?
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
                  Improve indexability, search intent coverage, titles, useful product content, internal links, performance and accurate data. Use Search Console for diagnosis.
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
                    Does Shopify automatically generate a sitemap?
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
                  Yes, Shopify generates sitemap.xml with links to relevant store resources. Submit the correct domain's sitemap and verify indexable pages.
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
                    Do Shopify SEO apps guarantee rankings?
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
                  No. Apps can assist with specific technical tasks, but search visibility depends on many factors including content and competition.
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
                    Can Shopify Magic or Sidekick write product descriptions?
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
                  Yes, supported AI features can draft descriptions from supplied information. Check all claims and facts before publishing.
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
                    How do I make my website appear in ChatGPT or Google AI search?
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
                  Publish unique, reliable, crawlable content with clear facts and relevant links. AI mentions and rankings cannot be guaranteed.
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
                    Does FAQ schema guarantee an AI answer or rich result?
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
                  No. Structured data may help eligible search features, but it does not guarantee indexing, ranking, rich results or AI recommendations.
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
                    Should I publish articles generated entirely by AI?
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
                  Prioritize accurate, useful, original articles. Review facts, add firsthand value, cite sources and avoid repetitive low-value mass content.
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
                    How many apps should a Shopify store use?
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
                  There is no universal number. Use apps that solve actual business needs, and audit recurring cost, data permissions, compatibility and performance.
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
                    How do I test whether an app slows my store?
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
                  Compare equivalent page measurements before and after installation, inspect script loading, and verify key shopping interactions.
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
                    Can you optimize my Shopify store for SEO and AI discovery?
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
                  I can help with technical SEO, content architecture, theme performance and integrations. Results depend on site quality, demand and competition.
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
                  href="https://developers.google.com/search/docs/fundamentals/ai-optimization-guide"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Google AI search optimization guidance
                </a>
              </li>
              <li>
                <a
                  className="text-[#c6ff3d] underline decoration-[#526a36] underline-offset-4 hover:decoration-[#c6ff3d]"
                  href="https://developers.google.com/search/docs/fundamentals/using-gen-ai-content"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Google guidance on generative AI content
                </a>
              </li>
              <li>
                <a
                  className="text-[#c6ff3d] underline decoration-[#526a36] underline-offset-4 hover:decoration-[#c6ff3d]"
                  href="https://help.shopify.com/en/manual/promoting-marketing/seo/find-site-map"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Shopify sitemap help
                </a>
              </li>
              <li>
                <a
                  className="text-[#c6ff3d] underline decoration-[#526a36] underline-offset-4 hover:decoration-[#c6ff3d]"
                  href="https://help.shopify.com/en/manual/products/details/product-descriptions/generate"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Shopify Sidekick product descriptions
                </a>
              </li>
              <li>
                <a
                  className="text-[#c6ff3d] underline decoration-[#526a36] underline-offset-4 hover:decoration-[#c6ff3d]"
                  href="https://help.shopify.com/en/manual/online-store/themes/customizing-themes/apps"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Shopify theme app integrations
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
                Make your Shopify store easier to discover.
              </h2>
              <p
                className="mb-6 text-[17px] leading-relaxed text-[#c3c8bd]"
              >
                I’m Deepak Sharma, an independent Shopify developer with 5+ years of experience. I can help you identify technical SEO issues, unnecessary app overhead and performance opportunities, then recommend practical improvements for your store.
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
