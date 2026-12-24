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
      slug="shopify-themes-dawn-design-mobile-ux-guide"
      title="Best Shopify Themes, Dawn Customization & Mobile UX (2027) | Deepak Sharma"
      description="Compare free Shopify themes, customize Dawn with Liquid or no-code tools, and improve mobile product pages and store performance."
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
              Shopify theme design in 2027:{" "}
              <span
                className="text-[#c6ff3d]"
              >
                Build a faster, better buying journey
              </span>
            </h1>
            <p
              className="max-w-[620px] text-[18px] leading-[1.75] text-[#c3c8bd]"
            >
              Compare free themes, customize Dawn, improve the mobile shopping experience, and choose between visual theme editing and Liquid development with a maintainable architecture.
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
              aria-label="Editable theme with desktop and mobile layouts"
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
                  x="45"
                  y="51"
                  width="356"
                  height="256"
                  rx="17"
                  fill="#1a2017"
                  stroke="#5d7643"
                 />
                <rect
                  x="61"
                  y="69"
                  width="324"
                  height="27"
                  rx="7"
                  fill="#293123"
                  stroke="#3f5133"
                 />
                <text
                  x="77"
                  y="87"
                  fontSize="11"
                  fill="#c6ff3d"
                  fontWeight="700"
                  textAnchor="start"
                >
                  EDITABLE SHOPIFY THEME
                </text>
                <rect
                  x="62"
                  y="107"
                  width="106"
                  height="181"
                  rx="9"
                  fill="#222a1e"
                  stroke="#39472f"
                 />
                <text
                  x="75"
                  y="129"
                  fontSize="11"
                  fill="#b9c5b1"
                  fontWeight="700"
                  textAnchor="start"
                >
                  SECTIONS
                </text>
                <rect
                  x="72"
                  y="144"
                  width="85"
                  height="20"
                  rx="5"
                  fill="#2a3623"
                  stroke="#486039"
                 />
                <text
                  x="78"
                  y="158"
                  fontSize="10"
                  fill="#b8c1ad"
                  fontWeight="500"
                  textAnchor="start"
                >
                  Header
                </text>
                <rect
                  x="72"
                  y="170"
                  width="85"
                  height="20"
                  rx="5"
                  fill="#2a3623"
                  stroke="#486039"
                 />
                <text
                  x="78"
                  y="184"
                  fontSize="10"
                  fill="#b8c1ad"
                  fontWeight="500"
                  textAnchor="start"
                >
                  Hero
                </text>
                <rect
                  x="72"
                  y="196"
                  width="85"
                  height="20"
                  rx="5"
                  fill="#2a3623"
                  stroke="#486039"
                 />
                <text
                  x="78"
                  y="210"
                  fontSize="10"
                  fill="#b8c1ad"
                  fontWeight="500"
                  textAnchor="start"
                >
                  Products
                </text>
                <rect
                  x="72"
                  y="222"
                  width="85"
                  height="20"
                  rx="5"
                  fill="#2a3623"
                  stroke="#486039"
                 />
                <text
                  x="78"
                  y="236"
                  fontSize="10"
                  fill="#b8c1ad"
                  fontWeight="500"
                  textAnchor="start"
                >
                  Sizing
                </text>
                <rect
                  x="72"
                  y="248"
                  width="85"
                  height="20"
                  rx="5"
                  fill="#2a3623"
                  stroke="#486039"
                 />
                <text
                  x="78"
                  y="262"
                  fontSize="10"
                  fill="#b8c1ad"
                  fontWeight="500"
                  textAnchor="start"
                >
                  Cart
                </text>
                <rect
                  x="180"
                  y="107"
                  width="205"
                  height="81"
                  rx="9"
                  fill="#33502a"
                  stroke="#759b48"
                 />
                <path
                  d="m180 183 53-42 29 27 32-36 91 56"
                  fill="#456934"
                  stroke="#87a864"
                  strokeWidth="1.5"
                 />
                <rect
                  x="180"
                  y="200"
                  width="63"
                  height="76"
                  rx="7"
                  fill="#2c3925"
                  stroke="#526a40"
                 />
                <rect
                  x="252"
                  y="200"
                  width="63"
                  height="76"
                  rx="7"
                  fill="#2c3925"
                  stroke="#526a40"
                 />
                <rect
                  x="324"
                  y="200"
                  width="61"
                  height="76"
                  rx="7"
                  fill="#2c3925"
                  stroke="#526a40"
                 />
                <g
                  className="motion-float"
                >
                  <rect
                    x="350"
                    y="98"
                    width="129"
                    height="237"
                    rx="18"
                    fill="#11160f"
                    stroke="#91b74e"
                   />
                  <rect
                    x="364"
                    y="115"
                    width="101"
                    height="19"
                    rx="5"
                    fill="#293722"
                    stroke="#4b6436"
                   />
                  <rect
                    x="364"
                    y="143"
                    width="101"
                    height="75"
                    rx="7"
                    fill="#446e34"
                    stroke="#789c4d"
                   />
                  <text
                    x="375"
                    y="237"
                    fontSize="11"
                    fill="#e1ecd4"
                    fontWeight="700"
                    textAnchor="start"
                  >
                    PRODUCT
                  </text>
                  <rect
                    x="365"
                    y="247"
                    width="26"
                    height="18"
                    rx="4"
                    fill="#2a3d22"
                    stroke="#63833e"
                   />
                  <rect
                    x="397"
                    y="247"
                    width="26"
                    height="18"
                    rx="4"
                    fill="#2a3d22"
                    stroke="#63833e"
                   />
                  <rect
                    x="429"
                    y="247"
                    width="26"
                    height="18"
                    rx="4"
                    fill="#2a3d22"
                    stroke="#63833e"
                   />
                  <rect
                    x="364"
                    y="279"
                    width="101"
                    height="31"
                    rx="7"
                    fill="#c6ff3d"
                    stroke="#c6ff3d"
                   />
                  <text
                    x="414"
                    y="299"
                    fontSize="10"
                    fill="#17200e"
                    fontWeight="800"
                    textAnchor="middle"
                  >
                    ADD TO CART
                  </text>
                </g>
                <circle
                  cx="162"
                  cy="207"
                  r="5"
                  fill="#c6ff3d"
                  className="motion-pulse"
                 />
                <circle
                  cx="162"
                  cy="207"
                  r="11"
                  fill="none"
                  stroke="#c6ff3d"
                  opacity=".35"
                  className="motion-ring"
                 />
                <path
                  d="M170 207 H183"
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
                    x="3"
                    y="4"
                    width="18"
                    height="16"
                    rx="2"
                   />
                  <path
                    d="M3 9h18M9 9v11"
                   />
                </svg>
                <p
                  className="text-sm font-bold leading-tight"
                >
                  Theme
                </p>
                <p
                  className="mt-1 text-xs leading-snug text-[#a5aaa0]"
                >
                  Editable foundation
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
                    x="7"
                    y="2"
                    width="10"
                    height="20"
                    rx="2"
                   />
                  <path
                    d="M11 18h2"
                   />
                </svg>
                <p
                  className="text-sm font-bold leading-tight"
                >
                  Mobile
                </p>
                <p
                  className="mt-1 text-xs leading-snug text-[#a5aaa0]"
                >
                  Friction-free UX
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
                  Code
                </p>
                <p
                  className="mt-1 text-xs leading-snug text-[#a5aaa0]"
                >
                  Maintainable sections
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
                  href="#free-themes"
                  className="block rounded-r-md border-l-2 border-transparent px-3 py-2 text-[13px] leading-snug text-[#aeb4a7] transition hover:bg-[#20231e] hover:text-white"
                >
                  Best free Shopify themes
                </a>
                <a
                  data-toc=""
                  href="#dawn"
                  className="block rounded-r-md border-l-2 border-transparent px-3 py-2 text-[13px] leading-snug text-[#aeb4a7] transition hover:bg-[#20231e] hover:text-white"
                >
                  Dawn theme customization
                </a>
                <a
                  data-toc=""
                  href="#mobile"
                  className="block rounded-r-md border-l-2 border-transparent px-3 py-2 text-[13px] leading-snug text-[#aeb4a7] transition hover:bg-[#20231e] hover:text-white"
                >
                  Mobile conversion improvements
                </a>
                <a
                  data-toc=""
                  href="#liquid"
                  className="block rounded-r-md border-l-2 border-transparent px-3 py-2 text-[13px] leading-snug text-[#aeb4a7] transition hover:bg-[#20231e] hover:text-white"
                >
                  Liquid vs. no-code design
                </a>
                <a
                  data-toc=""
                  href="#performance"
                  className="block rounded-r-md border-l-2 border-transparent px-3 py-2 text-[13px] leading-snug text-[#aeb4a7] transition hover:bg-[#20231e] hover:text-white"
                >
                  Theme speed optimization
                </a>
                <a
                  data-toc=""
                  href="#redesign"
                  className="block rounded-r-md border-l-2 border-transparent px-3 py-2 text-[13px] leading-snug text-[#aeb4a7] transition hover:bg-[#20231e] hover:text-white"
                >
                  When to redesign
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
                  href="#free-themes"
                  className="block rounded-r-md border-l-2 border-transparent px-3 py-2 text-[13px] leading-snug text-[#aeb4a7] transition hover:bg-[#20231e] hover:text-white"
                >
                  Best free Shopify themes
                </a>
                <a
                  data-toc=""
                  href="#dawn"
                  className="block rounded-r-md border-l-2 border-transparent px-3 py-2 text-[13px] leading-snug text-[#aeb4a7] transition hover:bg-[#20231e] hover:text-white"
                >
                  Dawn theme customization
                </a>
                <a
                  data-toc=""
                  href="#mobile"
                  className="block rounded-r-md border-l-2 border-transparent px-3 py-2 text-[13px] leading-snug text-[#aeb4a7] transition hover:bg-[#20231e] hover:text-white"
                >
                  Mobile conversion improvements
                </a>
                <a
                  data-toc=""
                  href="#liquid"
                  className="block rounded-r-md border-l-2 border-transparent px-3 py-2 text-[13px] leading-snug text-[#aeb4a7] transition hover:bg-[#20231e] hover:text-white"
                >
                  Liquid vs. no-code design
                </a>
                <a
                  data-toc=""
                  href="#performance"
                  className="block rounded-r-md border-l-2 border-transparent px-3 py-2 text-[13px] leading-snug text-[#aeb4a7] transition hover:bg-[#20231e] hover:text-white"
                >
                  Theme speed optimization
                </a>
                <a
                  data-toc=""
                  href="#redesign"
                  className="block rounded-r-md border-l-2 border-transparent px-3 py-2 text-[13px] leading-snug text-[#aeb4a7] transition hover:bg-[#20231e] hover:text-white"
                >
                  When to redesign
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
                A good Shopify theme makes it easy to discover the right product, understand it, choose a variant and check out. Start with an editable theme that matches your catalog and merchandising needs; add custom code only where ordinary theme settings cannot provide the desired experience. Measure usability and performance on real devices.
              </p>
            </div>
            <p
              className="mt-4 text-xs leading-relaxed text-[#a5aaa0]"
            >
              2027 planning edition • Platform facts checked 24 December 2026. Pricing, availability and features may change; check linked official sources. Illustrative scenarios are not claims of past client results.
            </p>
          </section>

          <section
            id="free-themes"
            data-chapter=""
            className="scroll-mt-24 border-b border-[#30352c] pb-12 pt-12 first:pt-0"
          >
            <h2
              className="mb-4 text-[clamp(26px,3.3vw,40px)] font-bold leading-[1.13] tracking-[-.045em] text-[#f7f8f4]"
            >
              Best Free Shopify Themes in 2027: Speed, Design &amp; Conversion Compared
            </h2>
            <p
              className="mb-6 border-l-2 border-[#c6ff3d] pl-4 text-[18px] font-medium leading-[1.7] text-[#e1e7d9]"
            >
              Choose the theme around your product type and store operations rather than a universal ranking.
            </p>
            <p
              className="mb-5 text-[17px] leading-[1.85] text-[#c3c8bd]"
            >
              Shopify's official Theme Store lists Dawn and Horizon as free themes at the December 2026 review. Dawn uses a minimal, media-first approach; Horizon provides a polished starting point and modular editing options. Explore current theme listings, presences of needed templates and the specific theme version before deciding.
            </p>
            <p
              className="mb-5 text-[17px] leading-[1.85] text-[#c3c8bd]"
            >
              Test each candidate using the same realistic product catalog. Include multi-variant products, sale items, sold-out items, collections with filters, a mobile menu and a cart. A beautiful demo uses carefully selected media and may not represent your own photography, catalog or scripts.
            </p>
            <p
              className="mb-5 text-[17px] leading-[1.85] text-[#c3c8bd]"
            >
              Speed is not a permanent property of a theme name. Image sizes, font loading, third-party JavaScript, tracking scripts, app embeds and custom code all affect performance. Compare an equivalent test setup using lab measurements and validate with field data where available. A score alone does not prove improved conversion.
            </p>
            <p
              className="mb-5 text-[17px] leading-[1.85] text-[#c3c8bd]"
            >
              Decide what can be managed in the theme editor. A merchant should be able to update regular promotions, copy, collection images and layout without a developer. Pages requiring custom logic can benefit from a small set of well-defined reusable sections.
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
                      Theme
                    </th>
                    <th
                      scope="col"
                      className="min-w-[115px] p-3 font-bold sm:p-4"
                    >
                      Strength
                    </th>
                    <th
                      scope="col"
                      className="min-w-[115px] p-3 font-bold sm:p-4"
                    >
                      Test before choosing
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
                      Dawn
                    </td>
                    <td
                      className="p-3 align-top text-[#c3c8bd] sm:p-4"
                    >
                      Minimal product-focused presentation
                    </td>
                    <td
                      className="p-3 align-top text-[#c3c8bd] sm:p-4"
                    >
                      Actual catalog navigation, media, variant handling
                    </td>
                  </tr>
                  <tr
                    className="border-t border-[#30352c] bg-[#191b18]"
                  >
                    <td
                      className="p-3 align-top text-[#c3c8bd] sm:p-4"
                    >
                      Horizon
                    </td>
                    <td
                      className="p-3 align-top text-[#c3c8bd] sm:p-4"
                    >
                      Modular modern setup
                    </td>
                    <td
                      className="p-3 align-top text-[#c3c8bd] sm:p-4"
                    >
                      Block flexibility, template and app compatibility
                    </td>
                  </tr>
                  <tr
                    className="border-t border-[#30352c] bg-[#191b18]"
                  >
                    <td
                      className="p-3 align-top text-[#c3c8bd] sm:p-4"
                    >
                      Other free themes
                    </td>
                    <td
                      className="p-3 align-top text-[#c3c8bd] sm:p-4"
                    >
                      Different visual style and features
                    </td>
                    <td
                      className="p-3 align-top text-[#c3c8bd] sm:p-4"
                    >
                      Theme listing, mobile flows, support and update path
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <section
            id="dawn"
            data-chapter=""
            className="scroll-mt-24 border-b border-[#30352c] pb-12 pt-12 first:pt-0"
          >
            <h2
              className="mb-4 text-[clamp(26px,3.3vw,40px)] font-bold leading-[1.13] tracking-[-.045em] text-[#f7f8f4]"
            >
              Shopify Dawn Theme Customization: How to Build a Unique Store Without Starting From Scratch
            </h2>
            <p
              className="mb-6 border-l-2 border-[#c6ff3d] pl-4 text-[18px] font-medium leading-[1.7] text-[#e1e7d9]"
            >
              Dawn can support a distinctive brand through clear design direction, section architecture and careful enhancement.
            </p>
            <p
              className="mb-5 text-[17px] leading-[1.85] text-[#c3c8bd]"
            >
              Duplicate the published theme before changing code. Review existing customizations, app embeds, templates, and the theme version. Define color tokens, typography, spacing, button hierarchy, cards and image ratios before working section by section. Avoid one-off overrides that diverge across templates.
            </p>
            <p
              className="mb-5 text-[17px] leading-[1.85] text-[#c3c8bd]"
            >
              Use the theme editor first: sections, blocks, templates, theme settings and dynamic data sources where compatible. Product metafields can provide specifications, care instructions, ingredients or size-related information independently of fixed template content.
            </p>
            <p
              className="mb-5 text-[17px] leading-[1.85] text-[#c3c8bd]"
            >
              For a custom section, define the Liquid markup, schema settings, block types and responsive behavior. Give merchants controls that serve real editing needs: headline, media, colors, alignment, desktop/mobile layout and spacing. Do not add dozens of unnecessary settings that make editing fragile.
            </p>
            <p
              className="mb-5 text-[17px] leading-[1.85] text-[#c3c8bd]"
            >
              Test the section in the theme editor and storefront, including add/remove/reorder actions and cases where fields are empty. Scope JavaScript to the section instance to avoid conflicts when the merchant adds multiple blocks. Make sure a theme update can be evaluated safely in a draft copy.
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
                      d="M12 3a9 9 0 1 0 0 18h2a2 2 0 0 0 1-4c-1-1 0-3 2-3h2A9 9 0 0 0 12 3ZM7 9h.01M11 6h.01M16 8h.01M6 14h.01"
                     />
                  </svg>
                </div>
                <div>
                  <h3
                    className="mb-1 font-semibold leading-snug text-[#f7f8f4]"
                  >
                    Design system
                  </h3>
                  <p
                    className="text-sm leading-relaxed text-[#a5aaa0]"
                  >
                    Consistent typography, spacing, component states and responsive widths.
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
                    Theme editor
                  </h3>
                  <p
                    className="text-sm leading-relaxed text-[#a5aaa0]"
                  >
                    Reusable sections, blocks, data sources and template settings.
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
                    Liquid development
                  </h3>
                  <p
                    className="text-sm leading-relaxed text-[#a5aaa0]"
                  >
                    Scoped code for unique interactions, data rendering or layout requirements.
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
                    Release
                  </h3>
                  <p
                    className="text-sm leading-relaxed text-[#a5aaa0]"
                  >
                    Duplicate theme, test on representative devices, document code and deploy.
                  </p>
                </div>
              </div>
            </div>
          </section>

          <section
            id="mobile"
            data-chapter=""
            className="scroll-mt-24 border-b border-[#30352c] pb-12 pt-12 first:pt-0"
          >
            <h2
              className="mb-4 text-[clamp(26px,3.3vw,40px)] font-bold leading-[1.13] tracking-[-.045em] text-[#f7f8f4]"
            >
              Shopify Mobile Conversion Optimization: 12 Design Improvements That Turn Visitors Into Buyers
            </h2>
            <p
              className="mb-6 border-l-2 border-[#c6ff3d] pl-4 text-[18px] font-medium leading-[1.7] text-[#e1e7d9]"
            >
              The goal is to remove purchase friction, not to add more visual elements.
            </p>
            <p
              className="mb-5 text-[17px] leading-[1.85] text-[#c3c8bd]"
            >
              Review actual mobile conversion funnels by landing page, device and channel. Watch for product page exits, low add-to-cart activity, checkout abandonment and support queries. User testing can help reveal issues that analytics alone cannot explain, such as a hidden size guide or confusing shipping promise.
            </p>
            <p
              className="mb-5 text-[17px] leading-[1.85] text-[#c3c8bd]"
            >
              Prioritize tasks that affect the buyer's ability to complete a purchase. A customer arriving from a product ad should quickly recognize the product, see meaningful images, understand the price, find available variants, confirm relevant policy details and proceed to purchase.
            </p>
            <p
              className="mb-5 text-[17px] leading-[1.85] text-[#c3c8bd]"
            >
              Make mobile changes in a draft theme, verify tablet and desktop too, then release in a controlled way. Evaluate successful purchases, revenue per session, returns, page experience and error rates together. Conversion improvements depend on the audience, offer and traffic mix; no layout guarantees a particular increase.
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
                      d="M4 5h16M12 5v15m-4 0h8M4 5v3m16-3v3"
                     />
                  </svg>
                </div>
                <div>
                  <h3
                    className="mb-1 font-semibold leading-snug text-[#f7f8f4]"
                  >
                    1. Clear product headline
                  </h3>
                  <p
                    className="text-sm leading-relaxed text-[#a5aaa0]"
                  >
                    Use recognizable names and relevant details close to the price.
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
                    2. Fast meaningful imagery
                  </h3>
                  <p
                    className="text-sm leading-relaxed text-[#a5aaa0]"
                  >
                    Choose responsive image sizes and show useful product views.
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
                    3. Visible primary action
                  </h3>
                  <p
                    className="text-sm leading-relaxed text-[#a5aaa0]"
                  >
                    Keep purchase or selection controls easy to find without obstructing content.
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
                    4. Variant clarity
                  </h3>
                  <p
                    className="text-sm leading-relaxed text-[#a5aaa0]"
                  >
                    Distinguish selected, available and unavailable options.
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
                      d="M3 15 15 3l6 6L9 21zM12 6l3 3m-6 0 2 2m-5 1 3 3"
                     />
                  </svg>
                </div>
                <div>
                  <h3
                    className="mb-1 font-semibold leading-snug text-[#f7f8f4]"
                  >
                    5. Size and specification guidance
                  </h3>
                  <p
                    className="text-sm leading-relaxed text-[#a5aaa0]"
                  >
                    Answer fit, dimensions and compatibility questions beside selection.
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
                    6. Honest delivery promise
                  </h3>
                  <p
                    className="text-sm leading-relaxed text-[#a5aaa0]"
                  >
                    Show realistic shipping information at the right stage.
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
                    7. Trust and policies
                  </h3>
                  <p
                    className="text-sm leading-relaxed text-[#a5aaa0]"
                  >
                    Offer visible returns, support and verified review context.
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
                    8. Simple navigation
                  </h3>
                  <p
                    className="text-sm leading-relaxed text-[#a5aaa0]"
                  >
                    Make search, collections and filters easy to use.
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
                      d="M12 5h.01M4 8l8 2 8-2M12 10v5m-5 6 5-6 5 6"
                     />
                  </svg>
                </div>
                <div>
                  <h3
                    className="mb-1 font-semibold leading-snug text-[#f7f8f4]"
                  >
                    9. Keyboard and touch accessibility
                  </h3>
                  <p
                    className="text-sm leading-relaxed text-[#a5aaa0]"
                  >
                    Keep tap areas, labels, focus and contrast usable.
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
                      d="m13 2-9 12h7l-1 8 10-13h-7z"
                     />
                  </svg>
                </div>
                <div>
                  <h3
                    className="mb-1 font-semibold leading-snug text-[#f7f8f4]"
                  >
                    10. Optimized script load
                  </h3>
                  <p
                    className="text-sm leading-relaxed text-[#a5aaa0]"
                  >
                    Remove redundant widgets and avoid blocking critical interactions.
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
                      d="M2 3h3l3 13h11l3-9H6m3 14h.01m9 0h.01"
                     />
                  </svg>
                </div>
                <div>
                  <h3
                    className="mb-1 font-semibold leading-snug text-[#f7f8f4]"
                  >
                    11. Clear cart totals
                  </h3>
                  <p
                    className="text-sm leading-relaxed text-[#a5aaa0]"
                  >
                    Show discount and shipping explanations without surprises.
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
                    12. Real checkout tests
                  </h3>
                  <p
                    className="text-sm leading-relaxed text-[#a5aaa0]"
                  >
                    Test payments, address errors, discounts and order confirmation.
                  </p>
                </div>
              </div>
            </div>
          </section>

          <section
            id="liquid"
            data-chapter=""
            className="scroll-mt-24 border-b border-[#30352c] pb-12 pt-12 first:pt-0"
          >
            <h2
              className="mb-4 text-[clamp(26px,3.3vw,40px)] font-bold leading-[1.13] tracking-[-.045em] text-[#f7f8f4]"
            >
              Shopify Theme Customization: Liquid Coding vs. No-Code Design — Which Is Better?
            </h2>
            <p
              className="mb-6 border-l-2 border-[#c6ff3d] pl-4 text-[18px] font-medium leading-[1.7] text-[#e1e7d9]"
            >
              Use no-code settings for standard content and structure; use Liquid or extensions for requirements that cannot be handled maintainably by settings.
            </p>
            <p
              className="mb-5 text-[17px] leading-[1.85] text-[#c3c8bd]"
            >
              The theme editor is ideal for common merchandising tasks because it is accessible to store owners. Update wording, images, collection content, colors and supported page sections without rewriting a theme. Compatible app blocks can add additional functionality while preserving a normal editor workflow.
            </p>
            <p
              className="mb-5 text-[17px] leading-[1.85] text-[#c3c8bd]"
            >
              Liquid is Shopify's templating language used to render storefront content from Shopify data. HTML, CSS and JavaScript can extend design and interaction. Liquid is not a replacement for all backend requirements, and changing theme files does not bypass the platform's checkout or API constraints.
            </p>
            <p
              className="mb-5 text-[17px] leading-[1.85] text-[#c3c8bd]"
            >
              For advanced customization, use small components with a predictable schema. Prefer theme-compatible app blocks over direct app code injection when available. Keep asset loading and data fetching efficient, and make changes safe across theme editor re-render events.
            </p>
            <p
              className="mb-5 text-[17px] leading-[1.85] text-[#c3c8bd]"
            >
              I can develop custom theme sections, redesign storefronts, improve UX, write Liquid code and integrate apps. The decision should be driven by the merchant's content-editing needs, performance and long-term maintainability, not a preference for custom code everywhere.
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
                      Requirement
                    </th>
                    <th
                      scope="col"
                      className="min-w-[115px] p-3 font-bold sm:p-4"
                    >
                      Recommended approach
                    </th>
                    <th
                      scope="col"
                      className="min-w-[115px] p-3 font-bold sm:p-4"
                    >
                      Why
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
                      Edit standard page content
                    </td>
                    <td
                      className="p-3 align-top text-[#c3c8bd] sm:p-4"
                    >
                      Theme editor
                    </td>
                    <td
                      className="p-3 align-top text-[#c3c8bd] sm:p-4"
                    >
                      Merchant can update independently
                    </td>
                  </tr>
                  <tr
                    className="border-t border-[#30352c] bg-[#191b18]"
                  >
                    <td
                      className="p-3 align-top text-[#c3c8bd] sm:p-4"
                    >
                      Reusable branded sections
                    </td>
                    <td
                      className="p-3 align-top text-[#c3c8bd] sm:p-4"
                    >
                      Liquid and schema
                    </td>
                    <td
                      className="p-3 align-top text-[#c3c8bd] sm:p-4"
                    >
                      Custom behavior with editor controls
                    </td>
                  </tr>
                  <tr
                    className="border-t border-[#30352c] bg-[#191b18]"
                  >
                    <td
                      className="p-3 align-top text-[#c3c8bd] sm:p-4"
                    >
                      App-provided UI
                    </td>
                    <td
                      className="p-3 align-top text-[#c3c8bd] sm:p-4"
                    >
                      Compatible app blocks
                    </td>
                    <td
                      className="p-3 align-top text-[#c3c8bd] sm:p-4"
                    >
                      Use supported integration path
                    </td>
                  </tr>
                  <tr
                    className="border-t border-[#30352c] bg-[#191b18]"
                  >
                    <td
                      className="p-3 align-top text-[#c3c8bd] sm:p-4"
                    >
                      Backend workflows
                    </td>
                    <td
                      className="p-3 align-top text-[#c3c8bd] sm:p-4"
                    >
                      App/API integration
                    </td>
                    <td
                      className="p-3 align-top text-[#c3c8bd] sm:p-4"
                    >
                      Theme code is not the backend
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <section
            id="performance"
            data-chapter=""
            className="scroll-mt-24 border-b border-[#30352c] pb-12 pt-12 first:pt-0"
          >
            <h2
              className="mb-4 text-[clamp(26px,3.3vw,40px)] font-bold leading-[1.13] tracking-[-.045em] text-[#f7f8f4]"
            >
              How can I speed up a Shopify theme without breaking features?
            </h2>
            <p
              className="mb-6 border-l-2 border-[#c6ff3d] pl-4 text-[18px] font-medium leading-[1.7] text-[#e1e7d9]"
            >
              Start with measurement and reduce work that does not help the current buyer.
            </p>
            <p
              className="mb-5 text-[17px] leading-[1.85] text-[#c3c8bd]"
            >
              Collect data from representative product, collection and home pages with the same device conditions. Monitor Largest Contentful Paint, Interaction to Next Paint and Cumulative Layout Shift where reliable measurements are available. Use browser diagnostics to identify slow resources, heavy scripts, excessive DOM and layout instability.
            </p>
            <p
              className="mb-5 text-[17px] leading-[1.85] text-[#c3c8bd]"
            >
              Ensure hero and product images use appropriately sized formats and responsive sources. Do not lazy load the likely above-the-fold main image indiscriminately; reserve image dimensions to avoid layout shift. Review web fonts, animation, app widgets and requests initiated before they are needed.
            </p>
            <p
              className="mb-5 text-[17px] leading-[1.85] text-[#c3c8bd]"
            >
              Check whether a legacy app left assets or snippets after removal. Make changes in a duplicate theme and verify checkout and key app functionality. Measure success after release and avoid deleting tracking or accessibility features without understanding their role.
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
                      d="M4 19a9 9 0 1 1 16 0H4Zm8-6 5-5M7 13h.01M12 7h.01M17 13h.01"
                     />
                  </svg>
                </div>
                <div>
                  <h3
                    className="mb-1 font-semibold leading-snug text-[#f7f8f4]"
                  >
                    Measure
                  </h3>
                  <p
                    className="text-sm leading-relaxed text-[#a5aaa0]"
                  >
                    Same templates, same conditions, baseline and post-change checks.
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
                      d="m13 2-9 12h7l-1 8 10-13h-7z"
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
                    Media, scripts, app embeds, font loading and layout stability.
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
                      d="m5 12 4 4L19 6"
                     />
                  </svg>
                </div>
                <div>
                  <h3
                    className="mb-1 font-semibold leading-snug text-[#f7f8f4]"
                  >
                    Verify
                  </h3>
                  <p
                    className="text-sm leading-relaxed text-[#a5aaa0]"
                  >
                    Variant selection, cart, consent, checkout and theme editor must still work.
                  </p>
                </div>
              </div>
            </div>
          </section>

          <section
            id="redesign"
            data-chapter=""
            className="scroll-mt-24 border-b border-[#30352c] pb-12 pt-12 first:pt-0"
          >
            <h2
              className="mb-4 text-[clamp(26px,3.3vw,40px)] font-bold leading-[1.13] tracking-[-.045em] text-[#f7f8f4]"
            >
              When should you redesign a Shopify storefront?
            </h2>
            <p
              className="mb-6 border-l-2 border-[#c6ff3d] pl-4 text-[18px] font-medium leading-[1.7] text-[#e1e7d9]"
            >
              Redesign when the current buying experience or content architecture prevents a measurable business goal.
            </p>
            <p
              className="mb-5 text-[17px] leading-[1.85] text-[#c3c8bd]"
            >
              Gather evidence from support requests, user testing, search behavior and the conversion funnel. If product information is missing, improve the product template before replacing the whole theme. If the root cause is pricing, shipping or traffic quality, design alone is unlikely to fix it.
            </p>
            <p
              className="mb-5 text-[17px] leading-[1.85] text-[#c3c8bd]"
            >
              Create mobile and desktop mockups for the most important templates. Align business goals, actual product assets and brand tone. Review real edge cases including empty collections, out-of-stock products, long names, localization and errors.
            </p>
            <p
              className="mb-5 text-[17px] leading-[1.85] text-[#c3c8bd]"
            >
              Document the implementation plan, ownership of content, expected events and success criteria. Launch with a rollback-ready theme, compare like-for-like business metrics and review unexpected changes.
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
                    <rect
                      x="3"
                      y="4"
                      width="18"
                      height="16"
                      rx="2"
                     />
                    <path
                      d="M3 9h18M8 9v11m3-8h7m-7 4h5"
                     />
                  </svg>
                </span>
                <div>
                  <h3
                    className="text-lg font-semibold leading-snug tracking-tight text-[#f7f8f4]"
                  >
                    Illustrative theme scenario
                  </h3>
                  <p
                    className="mt-2 text-sm leading-relaxed text-[#a5aaa0]"
                  >
                    A fashion store has attractive desktop pages but confusing mobile sizing and variant choices.
                  </p>
                </div>
              </div>
              <p
                className="mt-6 text-[17px] leading-[1.85] text-[#c3c8bd]"
              >
                Make the size guide discoverable, show variant availability and product images consistently, simplify cart interactions, optimize media and test the mobile funnel. Measure product-page add-to-cart and purchase completion with returns and traffic mix considered.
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
                  Audit real catalog and representative devices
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
                  Choose a compatible theme and duplicate it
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
                  Set design tokens and section architecture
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
                  Build editable sections and templates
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
                  Test variants, search, cart and accessibility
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
                  Measure performance before and after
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
                  Document updates and handover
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
              Practical answers to common questions about themes &amp; design.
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
                    What is the best free Shopify theme?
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
                  The best fit depends on your catalog and requirements. Dawn and Horizon were listed free in December 2026; test current versions with actual products.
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
                    Is Dawn good for conversion?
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
                  Dawn is a flexible, product-focused starting point; conversion depends on offer, traffic, design, speed, checkout and product information.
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
                    Can I customize Dawn without coding?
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
                  Many visual changes can be made in the theme editor. Unique sections, interactions or data handling may require Liquid or JavaScript.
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
                    Does editing Liquid affect updates?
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
                  Custom changes can conflict with theme updates. Keep draft backups, code documentation and a repeatable testing procedure.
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
                    How can I make my Shopify store faster?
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
                  Measure key pages, optimize responsive media, remove redundant scripts and app embeds, and verify all features after changes.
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
                    What causes mobile checkout abandonment?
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
                  Possible causes include unexpected shipping, payment errors, confusing variants, poor trust, input friction and traffic quality. Diagnose using data and tests.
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
                    Should I use a page builder or custom sections?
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
                  A page builder may suit some merchandising workflows; native/custom sections can be a maintainable alternative. Compare performance, editing freedom and update costs.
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
                    Can I create different mobile and desktop layouts?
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
                  Yes, theme settings and responsive code can control layout where appropriate, but all content and controls must remain accessible.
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
                    Can I redesign without changing product URLs?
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
                  Often yes when editing or replacing a theme within the same store. Verify URLs, metadata, structured data and navigation after publishing.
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
                    Do you develop custom Shopify themes?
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
                  I provide theme development, customization, redesign and performance services. Share your store and the templates you need improved.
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
                  href="https://themes.shopify.com/themes/dawn/presets/dawn"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Dawn theme listing
                </a>
              </li>
              <li>
                <a
                  className="text-[#c6ff3d] underline decoration-[#526a36] underline-offset-4 hover:decoration-[#c6ff3d]"
                  href="https://themes.shopify.com/themes/horizon/presets/horizon"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Horizon theme listing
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
              <li>
                <a
                  className="text-[#c6ff3d] underline decoration-[#526a36] underline-offset-4 hover:decoration-[#c6ff3d]"
                  href="https://help.shopify.com/en/manual/online-store/themes/theme-structure"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Theme structure
                </a>
              </li>
              <li>
                <a
                  className="text-[#c6ff3d] underline decoration-[#526a36] underline-offset-4 hover:decoration-[#c6ff3d]"
                  href="https://help.shopify.com/en/manual/online-store/themes/managing-themes/updating-themes"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Theme updates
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
                Improve your Shopify design and performance.
              </h2>
              <p
                className="mb-6 text-[17px] leading-relaxed text-[#c3c8bd]"
              >
                I’m Deepak Sharma, a freelance Shopify developer with 5+ years of experience. I can review your theme, mobile buying journey and performance to identify practical improvements in usability, speed and maintainability.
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
