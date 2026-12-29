const maps = [
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 230"><defs><pattern id="dots" width="18" height="18" patternUnits="userSpaceOnUse"><circle cx="9" cy="9" r="1" fill="#28425c"/></pattern><linearGradient id="g" x2="0" y2="1"><stop stop-color="#265077"/><stop offset="1" stop-color="#0c213d"/></linearGradient></defs><rect width="600" height="230" fill="#09172b"/><rect width="600" height="230" fill="url(#dots)"/><g transform="translate(0 0)"><path d="M70,108L265,108" stroke="#314f69" stroke-width="3"/></g><g transform="translate(0 0)"><path d="M265,108L475,54" stroke="#314f69" stroke-width="3"/></g><g transform="translate(0 0)"><path d="M265,108L475,163" stroke="#314f69" stroke-width="3"/></g><g transform="translate(70,108)" stroke="#45ead4" stroke-width="2" fill="url(#g)"><rect x="-26" y="-21" width="52" height="35" rx="4"/><path d="M0 14v8m-16 0h32M-16 -12l7 7-7 7m12 0h12"/><text y="47" fill="#e2efff" stroke="#09172b" paint-order="stroke" stroke-width="6" font-family="Consolas,monospace" font-size="17" text-anchor="middle">Clients</text></g><g transform="translate(265,108)" stroke="#45ead4" stroke-width="2" fill="url(#g)"><rect x="-35" y="-15" width="70" height="32" rx="5"/><path d="M-32 -3h64M-26 7h53" stroke-dasharray="6 3" stroke-width="5"/><text y="47" fill="#e2efff" stroke="#09172b" paint-order="stroke" stroke-width="6" font-family="Consolas,monospace" font-size="17" text-anchor="middle">Access</text></g><g transform="translate(475,54)" stroke="#45ead4" stroke-width="2" fill="url(#g)"><path d="M-31 -10v21a31 11 0 0 0 62 0v-21Z"/><ellipse cy="-10" rx="31" ry="12"/><path stroke="white" fill="none" d="M-16 -15L16 -5h-8m8 0-3-5M16 -15L-16 -5h8m-8 0 3-5"/><text y="47" fill="#e2efff" stroke="#09172b" paint-order="stroke" stroke-width="6" font-family="Consolas,monospace" font-size="17" text-anchor="middle">DHCP</text></g><g transform="translate(475,163)" stroke="#45ead4" stroke-width="2" fill="url(#g)"><rect x="-26" y="-21" width="52" height="35" rx="4"/><path d="M0 14v8m-16 0h32M-16 -12l7 7-7 7m12 0h12"/><text y="47" fill="#e2efff" stroke="#09172b" paint-order="stroke" stroke-width="6" font-family="Consolas,monospace" font-size="17" text-anchor="middle">Server</text></g></svg>',
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 230"><defs><pattern id="dots" width="18" height="18" patternUnits="userSpaceOnUse"><circle cx="9" cy="9" r="1" fill="#28425c"/></pattern><linearGradient id="g" x2="0" y2="1"><stop stop-color="#265077"/><stop offset="1" stop-color="#0c213d"/></linearGradient></defs><rect width="600" height="230" fill="#09172b"/><rect width="600" height="230" fill="url(#dots)"/><g transform="translate(0 0)"><path d="M65,105L221.66666666666666,105" stroke="#314f69" stroke-width="3"/></g><g transform="translate(0 -8)"><path d="M221.66666666666666,105L378.3333333333333,105" stroke="#314f69" stroke-width="3"/></g><g transform="translate(0 0)"><path d="M378.3333333333333,105L535,105" stroke="#314f69" stroke-width="3"/></g><g transform="translate(0 8)"><path d="M221.66666666666666,105L378.3333333333333,105" stroke="#314f69" stroke-width="3"/></g><g transform="translate(65,105)" stroke="#73bcff" stroke-width="2" fill="url(#g)"><rect x="-26" y="-21" width="52" height="35" rx="4"/><path d="M0 14v8m-16 0h32M-16 -12l7 7-7 7m12 0h12"/><text y="47" fill="#e2efff" stroke="#09172b" paint-order="stroke" stroke-width="6" font-family="Consolas,monospace" font-size="17" text-anchor="middle">VLAN-10</text></g><g transform="translate(221.66666666666666,105)" stroke="#73bcff" stroke-width="2" fill="url(#g)"><rect x="-35" y="-15" width="70" height="32" rx="5"/><path d="M-32 -3h64M-26 7h53" stroke-dasharray="6 3" stroke-width="5"/><text y="47" fill="#e2efff" stroke="#09172b" paint-order="stroke" stroke-width="6" font-family="Consolas,monospace" font-size="17" text-anchor="middle">SW1</text></g><g transform="translate(378.3333333333333,105)" stroke="#73bcff" stroke-width="2" fill="url(#g)"><rect x="-35" y="-15" width="70" height="32" rx="5"/><path d="M-32 -3h64M-26 7h53" stroke-dasharray="6 3" stroke-width="5"/><text y="47" fill="#e2efff" stroke="#09172b" paint-order="stroke" stroke-width="6" font-family="Consolas,monospace" font-size="17" text-anchor="middle">SW2</text></g><g transform="translate(535,105)" stroke="#73bcff" stroke-width="2" fill="url(#g)"><path d="M-31 -10v21a31 11 0 0 0 62 0v-21Z"/><ellipse cy="-10" rx="31" ry="12"/><path stroke="white" fill="none" d="M-16 -15L16 -5h-8m8 0-3-5M16 -15L-16 -5h8m-8 0 3-5"/><text y="47" fill="#e2efff" stroke="#09172b" paint-order="stroke" stroke-width="6" font-family="Consolas,monospace" font-size="17" text-anchor="middle">Gateway</text></g></svg>',
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 230"><defs><pattern id="dots" width="18" height="18" patternUnits="userSpaceOnUse"><circle cx="9" cy="9" r="1" fill="#28425c"/></pattern><linearGradient id="g" x2="0" y2="1"><stop stop-color="#265077"/><stop offset="1" stop-color="#0c213d"/></linearGradient></defs><rect width="600" height="230" fill="#09172b"/><rect width="600" height="230" fill="url(#dots)"/><g transform="translate(0 0)"><path d="M200,48L400,48" stroke="#314f69" stroke-width="3"/></g><g transform="translate(0 0)"><path d="M200,48L100,160" stroke="#314f69" stroke-width="3"/></g><g transform="translate(0 0)"><path d="M200,48L300,160" stroke="#314f69" stroke-width="3"/></g><g transform="translate(0 0)"><path d="M200,48L500,160" stroke="#314f69" stroke-width="3"/></g><g transform="translate(0 0)"><path d="M400,48L100,160" stroke="#314f69" stroke-width="3"/></g><g transform="translate(0 0)"><path d="M400,48L300,160" stroke="#314f69" stroke-width="3"/></g><g transform="translate(0 0)"><path d="M400,48L500,160" stroke="#314f69" stroke-width="3"/></g><g transform="translate(100,160)" stroke="#b59aff" stroke-width="2" fill="url(#g)"><rect x="-35" y="-15" width="70" height="32" rx="5"/><path d="M-32 -3h64M-26 7h53" stroke-dasharray="6 3" stroke-width="5"/><text y="47" fill="#e2efff" stroke="#09172b" paint-order="stroke" stroke-width="6" font-family="Consolas,monospace" font-size="17" text-anchor="middle">Floor-1</text></g><g transform="translate(300,160)" stroke="#b59aff" stroke-width="2" fill="url(#g)"><rect x="-35" y="-15" width="70" height="32" rx="5"/><path d="M-32 -3h64M-26 7h53" stroke-dasharray="6 3" stroke-width="5"/><text y="47" fill="#e2efff" stroke="#09172b" paint-order="stroke" stroke-width="6" font-family="Consolas,monospace" font-size="17" text-anchor="middle">Floor-2</text></g><g transform="translate(500,160)" stroke="#b59aff" stroke-width="2" fill="url(#g)"><rect x="-35" y="-15" width="70" height="32" rx="5"/><path d="M-32 -3h64M-26 7h53" stroke-dasharray="6 3" stroke-width="5"/><text y="47" fill="#e2efff" stroke="#09172b" paint-order="stroke" stroke-width="6" font-family="Consolas,monospace" font-size="17" text-anchor="middle">Floor-3</text></g><g transform="translate(200,48)" stroke="#b59aff" stroke-width="2" fill="url(#g)"><path d="M-31 -10v21a31 11 0 0 0 62 0v-21Z"/><ellipse cy="-10" rx="31" ry="12"/><path stroke="white" fill="none" d="M-16 -15L16 -5h-8m8 0-3-5M16 -15L-16 -5h8m-8 0 3-5"/><text y="47" fill="#e2efff" stroke="#09172b" paint-order="stroke" stroke-width="6" font-family="Consolas,monospace" font-size="17" text-anchor="middle">Dist-1</text></g><g transform="translate(400,48)" stroke="#b59aff" stroke-width="2" fill="url(#g)"><path d="M-31 -10v21a31 11 0 0 0 62 0v-21Z"/><ellipse cy="-10" rx="31" ry="12"/><path stroke="white" fill="none" d="M-16 -15L16 -5h-8m8 0-3-5M16 -15L-16 -5h8m-8 0 3-5"/><text y="47" fill="#e2efff" stroke="#09172b" paint-order="stroke" stroke-width="6" font-family="Consolas,monospace" font-size="17" text-anchor="middle">Dist-2</text></g></svg>',
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 230"><defs><pattern id="dots" width="18" height="18" patternUnits="userSpaceOnUse"><circle cx="9" cy="9" r="1" fill="#28425c"/></pattern><linearGradient id="g" x2="0" y2="1"><stop stop-color="#265077"/><stop offset="1" stop-color="#0c213d"/></linearGradient></defs><rect width="600" height="230" fill="#09172b"/><rect width="600" height="230" fill="url(#dots)"/><g transform="translate(0 0)"><path d="M85,54L302,108" stroke="#314f69" stroke-width="3"/></g><g transform="translate(0 0)"><path d="M302,108L505,108" stroke="#314f69" stroke-width="3"/></g><g transform="translate(0 0)"><path d="M85,163L302,108" stroke="#314f69" stroke-width="3"/></g><g transform="translate(85,54)" stroke="#45ead4" stroke-width="2" fill="url(#g)"><rect x="-26" y="-21" width="52" height="35" rx="4"/><path d="M0 14v8m-16 0h32M-16 -12l7 7-7 7m12 0h12"/><text y="47" fill="#e2efff" stroke="#09172b" paint-order="stroke" stroke-width="6" font-family="Consolas,monospace" font-size="17" text-anchor="middle">LAN</text></g><g transform="translate(302,108)" stroke="#45ead4" stroke-width="2" fill="url(#g)"><path d="M-31 -10v21a31 11 0 0 0 62 0v-21Z"/><ellipse cy="-10" rx="31" ry="12"/><path stroke="white" fill="none" d="M-16 -15L16 -5h-8m8 0-3-5M16 -15L-16 -5h8m-8 0 3-5"/><text y="47" fill="#e2efff" stroke="#09172b" paint-order="stroke" stroke-width="6" font-family="Consolas,monospace" font-size="17" text-anchor="middle">NAT</text></g><g transform="translate(505,108)" stroke="#45ead4" stroke-width="2" fill="url(#g)"><path d="M-31 -10v21a31 11 0 0 0 62 0v-21Z"/><ellipse cy="-10" rx="31" ry="12"/><path stroke="white" fill="none" d="M-16 -15L16 -5h-8m8 0-3-5M16 -15L-16 -5h8m-8 0 3-5"/><text y="47" fill="#e2efff" stroke="#09172b" paint-order="stroke" stroke-width="6" font-family="Consolas,monospace" font-size="17" text-anchor="middle">ISP</text></g><g transform="translate(85,163)" stroke="#45ead4" stroke-width="2" fill="url(#g)"><rect x="-26" y="-21" width="52" height="35" rx="4"/><path d="M0 14v8m-16 0h32M-16 -12l7 7-7 7m12 0h12"/><text y="47" fill="#e2efff" stroke="#09172b" paint-order="stroke" stroke-width="6" font-family="Consolas,monospace" font-size="17" text-anchor="middle">Web</text></g></svg>',
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 230"><defs><pattern id="dots" width="18" height="18" patternUnits="userSpaceOnUse"><circle cx="9" cy="9" r="1" fill="#28425c"/></pattern><linearGradient id="g" x2="0" y2="1"><stop stop-color="#265077"/><stop offset="1" stop-color="#0c213d"/></linearGradient></defs><rect width="600" height="230" fill="#09172b"/><rect width="600" height="230" fill="url(#dots)"/><g transform="translate(0 0)"><path d="M65,105L221.66666666666666,105" stroke="#314f69" stroke-width="3"/></g><g transform="translate(0 0)"><path d="M221.66666666666666,105L378.3333333333333,105" stroke="#314f69" stroke-width="3"/></g><g transform="translate(0 0)"><path d="M378.3333333333333,105L535,105" stroke="#314f69" stroke-width="3"/></g><g transform="translate(65,105)" stroke="#73bcff" stroke-width="2" fill="url(#g)"><path d="M-31 -10v21a31 11 0 0 0 62 0v-21Z"/><ellipse cy="-10" rx="31" ry="12"/><path stroke="white" fill="none" d="M-16 -15L16 -5h-8m8 0-3-5M16 -15L-16 -5h8m-8 0 3-5"/><text y="47" fill="#e2efff" stroke="#09172b" paint-order="stroke" stroke-width="6" font-family="Consolas,monospace" font-size="17" text-anchor="middle">Area-1</text></g><g transform="translate(221.66666666666666,105)" stroke="#73bcff" stroke-width="2" fill="url(#g)"><path d="M-31 -10v21a31 11 0 0 0 62 0v-21Z"/><ellipse cy="-10" rx="31" ry="12"/><path stroke="white" fill="none" d="M-16 -15L16 -5h-8m8 0-3-5M16 -15L-16 -5h8m-8 0 3-5"/><text y="47" fill="#e2efff" stroke="#09172b" paint-order="stroke" stroke-width="6" font-family="Consolas,monospace" font-size="17" text-anchor="middle">ABR-1</text></g><g transform="translate(378.3333333333333,105)" stroke="#73bcff" stroke-width="2" fill="url(#g)"><path d="M-31 -10v21a31 11 0 0 0 62 0v-21Z"/><ellipse cy="-10" rx="31" ry="12"/><path stroke="white" fill="none" d="M-16 -15L16 -5h-8m8 0-3-5M16 -15L-16 -5h8m-8 0 3-5"/><text y="47" fill="#e2efff" stroke="#09172b" paint-order="stroke" stroke-width="6" font-family="Consolas,monospace" font-size="17" text-anchor="middle">ABR-2</text></g><g transform="translate(535,105)" stroke="#73bcff" stroke-width="2" fill="url(#g)"><path d="M-31 -10v21a31 11 0 0 0 62 0v-21Z"/><ellipse cy="-10" rx="31" ry="12"/><path stroke="white" fill="none" d="M-16 -15L16 -5h-8m8 0-3-5M16 -15L-16 -5h8m-8 0 3-5"/><text y="47" fill="#e2efff" stroke="#09172b" paint-order="stroke" stroke-width="6" font-family="Consolas,monospace" font-size="17" text-anchor="middle">Area-2</text></g></svg>',
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 230"><defs><pattern id="dots" width="18" height="18" patternUnits="userSpaceOnUse"><circle cx="9" cy="9" r="1" fill="#28425c"/></pattern><linearGradient id="g" x2="0" y2="1"><stop stop-color="#265077"/><stop offset="1" stop-color="#0c213d"/></linearGradient></defs><rect width="600" height="230" fill="#09172b"/><rect width="600" height="230" fill="url(#dots)"/><g transform="translate(0 0)"><path d="M70,108L265,108" stroke="#314f69" stroke-width="3"/></g><g transform="translate(0 0)"><path d="M265,108L475,54" stroke="#314f69" stroke-width="3"/></g><g transform="translate(0 0)"><path d="M265,108L475,163" stroke="#314f69" stroke-width="3"/></g><g transform="translate(70,108)" stroke="#b59aff" stroke-width="2" fill="url(#g)"><rect x="-26" y="-21" width="52" height="35" rx="4"/><path d="M0 14v8m-16 0h32M-16 -12l7 7-7 7m12 0h12"/><text y="47" fill="#e2efff" stroke="#09172b" paint-order="stroke" stroke-width="6" font-family="Consolas,monospace" font-size="17" text-anchor="middle">Client</text></g><g transform="translate(265,108)" stroke="#b59aff" stroke-width="2" fill="url(#g)"><rect x="-35" y="-15" width="70" height="32" rx="5"/><path d="M-32 -3h64M-26 7h53" stroke-dasharray="6 3" stroke-width="5"/><text y="47" fill="#e2efff" stroke="#09172b" paint-order="stroke" stroke-width="6" font-family="Consolas,monospace" font-size="17" text-anchor="middle">Access</text></g><g transform="translate(475,54)" stroke="#b59aff" stroke-width="2" fill="url(#g)"><path d="M-31 -10v21a31 11 0 0 0 62 0v-21Z"/><ellipse cy="-10" rx="31" ry="12"/><path stroke="white" fill="none" d="M-16 -15L16 -5h-8m8 0-3-5M16 -15L-16 -5h8m-8 0 3-5"/><text y="47" fill="#e2efff" stroke="#09172b" paint-order="stroke" stroke-width="6" font-family="Consolas,monospace" font-size="17" text-anchor="middle">Primary</text></g><g transform="translate(475,163)" stroke="#b59aff" stroke-width="2" fill="url(#g)"><path d="M-31 -10v21a31 11 0 0 0 62 0v-21Z"/><ellipse cy="-10" rx="31" ry="12"/><path stroke="white" fill="none" d="M-16 -15L16 -5h-8m8 0-3-5M16 -15L-16 -5h8m-8 0 3-5"/><text y="47" fill="#e2efff" stroke="#09172b" paint-order="stroke" stroke-width="6" font-family="Consolas,monospace" font-size="17" text-anchor="middle">Backup</text></g></svg>',
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 230"><defs><pattern id="dots" width="18" height="18" patternUnits="userSpaceOnUse"><circle cx="9" cy="9" r="1" fill="#28425c"/></pattern><linearGradient id="g" x2="0" y2="1"><stop stop-color="#265077"/><stop offset="1" stop-color="#0c213d"/></linearGradient></defs><rect width="600" height="230" fill="#09172b"/><rect width="600" height="230" fill="url(#dots)"/><g transform="translate(0 0)"><path d="M65,105L221.66666666666666,105" stroke="#314f69" stroke-width="3"/></g><g transform="translate(0 0)"><path d="M221.66666666666666,105L378.3333333333333,105" stroke="#314f69" stroke-width="3"/></g><g transform="translate(0 0)"><path d="M378.3333333333333,105L535,105" stroke="#314f69" stroke-width="3"/></g><g transform="translate(65,105)" stroke="#45ead4" stroke-width="2" fill="url(#g)"><rect x="-26" y="-21" width="52" height="35" rx="4"/><path d="M0 14v8m-16 0h32M-16 -12l7 7-7 7m12 0h12"/><text y="47" fill="#e2efff" stroke="#09172b" paint-order="stroke" stroke-width="6" font-family="Consolas,monospace" font-size="17" text-anchor="middle">Host</text></g><g transform="translate(221.66666666666666,105)" stroke="#45ead4" stroke-width="2" fill="url(#g)"><path d="M-31 -10v21a31 11 0 0 0 62 0v-21Z"/><ellipse cy="-10" rx="31" ry="12"/><path stroke="white" fill="none" d="M-16 -15L16 -5h-8m8 0-3-5M16 -15L-16 -5h8m-8 0 3-5"/><text y="47" fill="#e2efff" stroke="#09172b" paint-order="stroke" stroke-width="6" font-family="Consolas,monospace" font-size="17" text-anchor="middle">R1</text></g><g transform="translate(378.3333333333333,105)" stroke="#45ead4" stroke-width="2" fill="url(#g)"><path d="M-31 -10v21a31 11 0 0 0 62 0v-21Z"/><ellipse cy="-10" rx="31" ry="12"/><path stroke="white" fill="none" d="M-16 -15L16 -5h-8m8 0-3-5M16 -15L-16 -5h8m-8 0 3-5"/><text y="47" fill="#e2efff" stroke="#09172b" paint-order="stroke" stroke-width="6" font-family="Consolas,monospace" font-size="17" text-anchor="middle">R2</text></g><g transform="translate(535,105)" stroke="#45ead4" stroke-width="2" fill="url(#g)"><rect x="-26" y="-21" width="52" height="35" rx="4"/><path d="M0 14v8m-16 0h32M-16 -12l7 7-7 7m12 0h12"/><text y="47" fill="#e2efff" stroke="#09172b" paint-order="stroke" stroke-width="6" font-family="Consolas,monospace" font-size="17" text-anchor="middle">Server</text></g></svg>',
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 230"><defs><pattern id="dots" width="18" height="18" patternUnits="userSpaceOnUse"><circle cx="9" cy="9" r="1" fill="#28425c"/></pattern><linearGradient id="g" x2="0" y2="1"><stop stop-color="#265077"/><stop offset="1" stop-color="#0c213d"/></linearGradient></defs><rect width="600" height="230" fill="#09172b"/><rect width="600" height="230" fill="url(#dots)"/><g transform="translate(0 0)"><path d="M65,105L300,105" stroke="#314f69" stroke-width="3"/></g><g transform="translate(0 0)"><path d="M300,105L535,105" stroke="#314f69" stroke-width="3"/></g><g transform="translate(65,105)" stroke="#73bcff" stroke-width="2" fill="url(#g)"><rect x="-26" y="-21" width="52" height="35" rx="4"/><path d="M0 14v8m-16 0h32M-16 -12l7 7-7 7m12 0h12"/><text y="47" fill="#e2efff" stroke="#09172b" paint-order="stroke" stroke-width="6" font-family="Consolas,monospace" font-size="17" text-anchor="middle">LAN</text></g><g transform="translate(300,105)" stroke="#73bcff" stroke-width="2" fill="url(#g)"><path d="M-31 -10v21a31 11 0 0 0 62 0v-21Z"/><ellipse cy="-10" rx="31" ry="12"/><path stroke="white" fill="none" d="M-16 -15L16 -5h-8m8 0-3-5M16 -15L-16 -5h8m-8 0 3-5"/><text y="47" fill="#e2efff" stroke="#09172b" paint-order="stroke" stroke-width="6" font-family="Consolas,monospace" font-size="17" text-anchor="middle">AS65001</text></g><g transform="translate(535,105)" stroke="#73bcff" stroke-width="2" fill="url(#g)"><path d="M-31 -10v21a31 11 0 0 0 62 0v-21Z"/><ellipse cy="-10" rx="31" ry="12"/><path stroke="white" fill="none" d="M-16 -15L16 -5h-8m8 0-3-5M16 -15L-16 -5h8m-8 0 3-5"/><text y="47" fill="#e2efff" stroke="#09172b" paint-order="stroke" stroke-width="6" font-family="Consolas,monospace" font-size="17" text-anchor="middle">AS65002</text></g></svg>',
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 230"><defs><pattern id="dots" width="18" height="18" patternUnits="userSpaceOnUse"><circle cx="9" cy="9" r="1" fill="#28425c"/></pattern><linearGradient id="g" x2="0" y2="1"><stop stop-color="#265077"/><stop offset="1" stop-color="#0c213d"/></linearGradient></defs><rect width="600" height="230" fill="#09172b"/><rect width="600" height="230" fill="url(#dots)"/><g transform="translate(0 0)"><path d="M65,105L182.5,105" stroke="#314f69" stroke-width="3"/></g><g transform="translate(0 0)"><path d="M182.5,105L300,105" stroke="#314f69" stroke-width="3"/></g><g transform="translate(0 0)"><path d="M300,105L417.5,105" stroke="#314f69" stroke-width="3"/></g><g transform="translate(0 0)"><path d="M417.5,105L535,105" stroke="#314f69" stroke-width="3"/></g><g transform="translate(65,105)" stroke="#b59aff" stroke-width="2" fill="url(#g)"><path d="M-31 -10v21a31 11 0 0 0 62 0v-21Z"/><ellipse cy="-10" rx="31" ry="12"/><path stroke="white" fill="none" d="M-16 -15L16 -5h-8m8 0-3-5M16 -15L-16 -5h8m-8 0 3-5"/><text y="47" fill="#e2efff" stroke="#09172b" paint-order="stroke" stroke-width="6" font-family="Consolas,monospace" font-size="17" text-anchor="middle">CE1</text></g><g transform="translate(182.5,105)" stroke="#b59aff" stroke-width="2" fill="url(#g)"><path d="M-31 -10v21a31 11 0 0 0 62 0v-21Z"/><ellipse cy="-10" rx="31" ry="12"/><path stroke="white" fill="none" d="M-16 -15L16 -5h-8m8 0-3-5M16 -15L-16 -5h8m-8 0 3-5"/><text y="47" fill="#e2efff" stroke="#09172b" paint-order="stroke" stroke-width="6" font-family="Consolas,monospace" font-size="17" text-anchor="middle">PE1</text></g><g transform="translate(300,105)" stroke="#b59aff" stroke-width="2" fill="url(#g)"><path d="M-31 -10v21a31 11 0 0 0 62 0v-21Z"/><ellipse cy="-10" rx="31" ry="12"/><path stroke="white" fill="none" d="M-16 -15L16 -5h-8m8 0-3-5M16 -15L-16 -5h8m-8 0 3-5"/><text y="47" fill="#e2efff" stroke="#09172b" paint-order="stroke" stroke-width="6" font-family="Consolas,monospace" font-size="17" text-anchor="middle">Core</text></g><g transform="translate(417.5,105)" stroke="#b59aff" stroke-width="2" fill="url(#g)"><path d="M-31 -10v21a31 11 0 0 0 62 0v-21Z"/><ellipse cy="-10" rx="31" ry="12"/><path stroke="white" fill="none" d="M-16 -15L16 -5h-8m8 0-3-5M16 -15L-16 -5h8m-8 0 3-5"/><text y="47" fill="#e2efff" stroke="#09172b" paint-order="stroke" stroke-width="6" font-family="Consolas,monospace" font-size="17" text-anchor="middle">PE2</text></g><g transform="translate(535,105)" stroke="#b59aff" stroke-width="2" fill="url(#g)"><path d="M-31 -10v21a31 11 0 0 0 62 0v-21Z"/><ellipse cy="-10" rx="31" ry="12"/><path stroke="white" fill="none" d="M-16 -15L16 -5h-8m8 0-3-5M16 -15L-16 -5h8m-8 0 3-5"/><text y="47" fill="#e2efff" stroke="#09172b" paint-order="stroke" stroke-width="6" font-family="Consolas,monospace" font-size="17" text-anchor="middle">CE2</text></g></svg>',
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 230"><defs><pattern id="dots" width="18" height="18" patternUnits="userSpaceOnUse"><circle cx="9" cy="9" r="1" fill="#28425c"/></pattern><linearGradient id="g" x2="0" y2="1"><stop stop-color="#265077"/><stop offset="1" stop-color="#0c213d"/></linearGradient></defs><rect width="600" height="230" fill="#09172b"/><rect width="600" height="230" fill="url(#dots)"/><g transform="translate(0 0)"><path d="M65,105L182.5,105" stroke="#314f69" stroke-width="3"/></g><g transform="translate(0 0)"><path d="M182.5,105L300,105" stroke="#314f69" stroke-width="3"/></g><g transform="translate(0 0)"><path d="M300,105L417.5,105" stroke="#314f69" stroke-width="3"/></g><g transform="translate(0 0)"><path d="M417.5,105L535,105" stroke="#314f69" stroke-width="3"/></g><g transform="translate(65,105)" stroke="#45ead4" stroke-width="2" fill="url(#g)"><rect x="-35" y="-15" width="70" height="32" rx="5"/><path d="M-32 -3h64M-26 7h53" stroke-dasharray="6 3" stroke-width="5"/><text y="47" fill="#e2efff" stroke="#09172b" paint-order="stroke" stroke-width="6" font-family="Consolas,monospace" font-size="17" text-anchor="middle">HQ</text></g><g transform="translate(182.5,105)" stroke="#45ead4" stroke-width="2" fill="url(#g)"><path d="M-31 -10v21a31 11 0 0 0 62 0v-21Z"/><ellipse cy="-10" rx="31" ry="12"/><path stroke="white" fill="none" d="M-16 -15L16 -5h-8m8 0-3-5M16 -15L-16 -5h8m-8 0 3-5"/><text y="47" fill="#e2efff" stroke="#09172b" paint-order="stroke" stroke-width="6" font-family="Consolas,monospace" font-size="17" text-anchor="middle">HO</text></g><g transform="translate(300,105)" stroke="#45ead4" stroke-width="2" fill="url(#g)"><path d="M-31 -10v21a31 11 0 0 0 62 0v-21Z"/><ellipse cy="-10" rx="31" ry="12"/><path stroke="white" fill="none" d="M-16 -15L16 -5h-8m8 0-3-5M16 -15L-16 -5h8m-8 0 3-5"/><text y="47" fill="#e2efff" stroke="#09172b" paint-order="stroke" stroke-width="6" font-family="Consolas,monospace" font-size="17" text-anchor="middle">WAN</text></g><g transform="translate(417.5,105)" stroke="#45ead4" stroke-width="2" fill="url(#g)"><path d="M-31 -10v21a31 11 0 0 0 62 0v-21Z"/><ellipse cy="-10" rx="31" ry="12"/><path stroke="white" fill="none" d="M-16 -15L16 -5h-8m8 0-3-5M16 -15L-16 -5h8m-8 0 3-5"/><text y="47" fill="#e2efff" stroke="#09172b" paint-order="stroke" stroke-width="6" font-family="Consolas,monospace" font-size="17" text-anchor="middle">Branch</text></g><g transform="translate(535,105)" stroke="#45ead4" stroke-width="2" fill="url(#g)"><rect x="-35" y="-15" width="70" height="32" rx="5"/><path d="M-32 -3h64M-26 7h53" stroke-dasharray="6 3" stroke-width="5"/><text y="47" fill="#e2efff" stroke="#09172b" paint-order="stroke" stroke-width="6" font-family="Consolas,monospace" font-size="17" text-anchor="middle">LAN</text></g></svg>',
];
const pathsByProject = [
  [
    ["012", "Discover", "A client broadcasts to find a DHCP server. The access switch forwards the request."],
    ["210", "Offer", "The router offers an available address and lease settings."],
    ["012", "Request", "The client requests the offered address and identifies the chosen server."],
    [
      "210",
      "Acknowledge",
      "The server confirms the lease. Check the binding table for the assigned address.",
    ],
  ],
  [
    ["01", "Access port", "An untagged frame arrives on a port assigned to VLAN 10."],
    ["12", "Trunk link", "The switch adds an 802.1Q tag. One member of the port-channel carries this frame."],
    [
      "23",
      "Default gateway",
      "The router receives the tagged frame on its VLAN 10 subinterface for routing.",
    ],
  ],
  [
    ["03", "Primary path", "Floor 1 sends traffic to the first distribution router."],
    ["34", "Routing adjacency", "The distribution routers exchange OSPF information over their shared link."],
    [
      "04",
      "Alternate uplink",
      "If the primary uplink fails, the second uplink provides another path after convergence.",
    ],
  ],
  [
    ["01", "Private source", "Host 192.168.10.11 sends a TCP request to the edge router."],
    ["12", "Translate", "PAT replaces the source with 203.0.113.1 and records the port mapping."],
    ["210", "Return traffic", "The router uses the mapping to forward the reply to the original host."],
  ],
  [
    ["01", "Area 1", "The first area border router learns the networks in Area 1."],
    ["12", "Area 0", "The border routers exchange summary information across the backbone."],
    [
      "23",
      "Area 2",
      "The second border router advertises the remote network into Area 2. Look for O IA in the routing table.",
    ],
  ],
  [
    ["012", "Active gateway", "The client uses a virtual IP. The active gateway forwards the traffic."],
    [
      "21",
      "Priority change",
      "An uplink failure reduces the tracked priority. The switch still connects both routers.",
    ],
    ["013", "Failover", "The standby router takes over. The client keeps the same gateway address."],
  ],
  [
    ["01", "Choose an address", "The client selects IPv6 for a destination with an IPv6 address."],
    ["12", "Route IPv6", "The routers use the IPv6 routing table independently of their IPv4 routes."],
    [
      "23",
      "Reach the server",
      "The final router resolves the server’s link-layer address and delivers the packet.",
    ],
  ],
  [
    ["12", "Peer across ASes", "The enterprise router establishes an eBGP session with AS 65002."],
    ["21", "Receive a prefix", "The provider advertises 203.0.113.0/24 to AS 65001."],
    [
      "012",
      "Forward traffic",
      "Once the route is installed, client traffic for that prefix can follow the selected next hop.",
    ],
  ],
  [
    ["01", "Enter the VPN", "The provider edge uses the customer-facing interface to select a VRF."],
    ["123", "Label switching", "The provider core forwards labelled traffic to the remote provider edge."],
    [
      "34",
      "Deliver to site",
      "The VPN label identifies the forwarding context for the remote customer site.",
    ],
  ],
  [
    ["01", "Head office", "Traffic for the branch leaves the local subnet through the head-office gateway."],
    [
      "123",
      "Cross the WAN",
      "The edge forwards traffic toward the WAN next hop. The cloud represents the provider network.",
    ],
    [
      "34",
      "Branch delivery",
      "The branch router delivers the packet to the destination LAN. Check the return path with ping.",
    ],
  ],
];
const checks = [
  [
    [
      "192.168.1.10",
      "A lease was assigned",
      "Automatic means the server allocated this address dynamically. The client ID identifies the lease holder.",
    ],
    [
      "7 days",
      "Lease duration",
      "The OFFICE pool offers a seven-day lease. Clients normally renew before it expires.",
    ],
  ],
  [
    ["USERS", "VLAN membership", "VLAN 10 is active. Gi0/1 and Gi0/2 are its access ports."],
    ["Po1 ", "Trunk state", "Po1 is trunking with 802.1Q. VLAN 1 is the native VLAN."],
    [
      "Po1(SU)",
      "Bundled links",
      "S means Layer 2 and U means in use. Both (P) ports are bundled in the channel.",
    ],
  ],
  [
    [
      "FULL/DR",
      "OSPF adjacency",
      "FULL means the routers have synchronised their databases. DR identifies the designated router.",
    ],
    [
      "Gi0/0.10",
      "Active gateway",
      "The local router is active for group 10. Clients use 192.168.10.1 as their gateway.",
    ],
    [
      "192.168.30.0",
      "Route installed",
      "O identifies an OSPF route. The next hop for this subnet is 10.0.0.2.",
    ],
  ],
  [
    [
      "49152",
      "Follow the translation",
      "Inside local is the original host, 192.168.10.11. Inside global is 203.0.113.1. This example preserves TCP port 49152.",
    ],
    [
      "Hits:",
      "Translation lookups",
      "A hit found an existing mapping. A miss can trigger a new mapping and does not by itself prove packet loss.",
    ],
  ],
  [
    ["FULL/DR", "Neighbour ready", "The local router has synchronised with neighbour 2.2.2.2."],
    ["area border router", "Router role", "On R2, this confirms that the router connects Area 1 to Area 0."],
    [
      "O IA",
      "Inter-area route",
      "O IA marks an OSPF route from another area. Traffic for 10.2.2.0/24 goes via 10.0.12.2.",
    ],
  ],
  [
    [
      "192.168.10.254",
      "Standby role",
      "The local router is standby. Router 192.168.10.2 is active for virtual IP 192.168.10.254.",
    ],
    [
      "is Down",
      "Tracked link down",
      "The tracked uplink is down. Tracking can reduce this router’s priority.",
    ],
    [
      "Backup",
      "VRRP comparison",
      "In this separate VRRP example the local router is backup for 192.168.10.253.",
    ],
  ],
  [
    [
      "2001:DB8:1",
      "IPv6 address",
      "This is the configured IPv6 address. FE80 identifies the link-local address.",
    ],
    [
      "REACH",
      "Neighbour resolved",
      "REACH means the neighbour was recently confirmed reachable on the local link.",
    ],
    ["5/5", "IPv6 reachability", "All five ICMPv6 echo requests received replies."],
  ],
  [
    [
      "00:08:19",
      "Session established",
      "The last column shows one received prefix. A number here indicates an established BGP session.",
    ],
    [
      "203.0.113.0",
      "Best path",
      "The asterisk marks a valid path and > marks the selected path. The next hop is 10.0.0.2.",
    ],
  ],
  [
    ["65000:100", "VRF assignment", "Gi0/2 belongs to CUSTOMER_A. The route distinguisher is 65000:100."],
    [
      "192.168.2.0",
      "Remote customer route",
      "B marks a BGP route inside the customer routing table. The next hop is 4.4.4.4.",
    ],
    [
      "State: Oper",
      "Label distribution",
      "Oper means the LDP session is operational. This alone does not confirm end-to-end delivery.",
    ],
  ],
  [
    [
      "192.168.20.0/23",
      "Branch summary",
      "The static route covers both branch VLANs. The WAN next hop is 10.0.0.2.",
    ],
    [
      "5/5",
      "Branch reachable",
      "Five replies came back. The average round-trip time was 14 ms in this example.",
    ],
    [
      "16 msec *",
      "Trace the path",
      "The second hop reached the branch host. One probe timed out, shown by the asterisk.",
    ],
  ],
];
function walkthrough(p) {
  const id = projects.indexOf(p),
    steps = pathsByProject[id];
  const box = $("#walk");
  box.innerHTML =
    '<div class="map"><div class="maphead">Network topology <span>Illustration</span></div>' +
    maps[id] +
    '</div><div class="guide"><div class="maphead">Packet flow <button id="run">Play</button></div><div id="stages"></div><p id="explain"></p></div>';
  const svg = box.querySelector("svg"),
    nodes = [...svg.querySelectorAll("g[stroke]")];
  svg.setAttribute("aria-label", p.short + " network diagram");
  svg.setAttribute("role", "img");
  let at = 0,
    animation;
  const run = $("#run"),
    reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  function pause() {
    clearInterval(timer);
    timer = null;
    animation?.pause();
    run.textContent = "Play";
  }
  function draw(n) {
    at = n;
    const [route, name, note] = steps[n],
      ids = [...route].map(Number);
    nodes.forEach((node, i) => node.classList.toggle("lit", ids.includes(i)));
    const points = ids.map((i) => {
      const m = nodes[i].transform.baseVal[0].matrix;
      return m.e + "," + m.f;
    });
    const path = "M" + points.join("L");
    svg.querySelector(".trail")?.remove();
    svg.insertAdjacentHTML(
      "beforeend",
      '<g class="trail"><path d="' +
        path +
        '" fill="none" stroke="#51eed3" stroke-width="3" stroke-dasharray="7 6"/><circle r="7" fill="white" stroke="#50ffe2" stroke-width="4"/></g>',
    );
    const trail = svg.querySelector(".trail");
    svg.insertBefore(trail, nodes[0]);
    const dot = trail.querySelector("circle");
    dot.style.offsetPath = 'path("' + path + '")';
    dot.style.offsetDistance = "50%";
    animation?.cancel();
    if (!reduce || timer)
      animation = dot.animate([{ offsetDistance: "0%" }, { offsetDistance: "100%" }], {
        duration: 2100,
        iterations: timer ? Infinity : 1,
      });
    box.querySelectorAll("#stages button").forEach((b, i) => b.setAttribute("aria-pressed", i === n));
    $("#explain").innerHTML = "<bdi>" + ids.map((i) => nodes[i].textContent).join(" → ") + "</bdi>" + note;
  }
  steps.forEach(([r, title], i) => {
    let b = document.createElement("button");
    b.textContent = "0" + (i + 1) + "   " + title;
    b.onclick = () => {
      pause();
      draw(i);
    };
    $("#stages").append(b);
  });
  function play() {
    timer = setInterval(() => draw((at + 1) % steps.length), 6300);
    run.textContent = "Pause";
    draw(at);
  }
  run.onclick = () => (timer ? pause() : play());
  pause();
  draw(0);
  if (!reduce) play();
  return pause;
}
function terminal(p) {
  const groups = [];
  for (const line of p.cli.lines) {
    if (line.startsWith("Sanjay#")) {
      if (line.length > 7) groups.push({ cmd: line.slice(7).trim(), lines: [] });
    } else if (line.trim()) groups.at(-1).lines.push(line);
  }
  const box = $("#console");
  box.innerHTML =
    '<div class="maphead">CLI walkthrough <span>Example output</span></div><div id="commands"></div><div id="screen"></div>';
  groups.forEach(({ cmd, lines }, i) => {
    const [match, title, note] = checks[projects.indexOf(p)][i];
    const button = document.createElement("button");
    button.textContent = cmd;
    button.onclick = () => {
      box.querySelectorAll("#commands button").forEach((t) => t.setAttribute("aria-pressed", t === button));
      $("#screen").innerHTML =
        '<div class="termbar">Sanjay · Cisco IOS <button id="wrap">Wrap lines</button></div><pre tabindex="0"><span>Sanjay# ' +
        escapeText(cmd) +
        "</span>" +
        lines
          .map((l) => '<span class="' + (l.includes(match) ? "key" : "") + '">' + escapeText(l) + "</span>")
          .join("") +
        '</pre><div class="reading"><bdi>' +
        title +
        "</bdi>" +
        note +
        "</div>";
      $("#wrap").onclick = (e) => {
        e.target.textContent = $("#screen pre").classList.toggle("wrapped")
          ? "Preserve columns"
          : "Wrap lines";
      };
      if (matchMedia("(max-width:760px)").matches) document.querySelector("#wrap").click();
    };
    $("#commands").append(button);
  });
  $("#commands button").click();
}
