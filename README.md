# Sanjay Kumar Tummala · Network Engineering

[Download ZIP](https://github.com/sanjaykumar2607/networking/archive/refs/heads/main.zip) · [Live portfolio](https://sanjaykumar2607.github.io/networking/) · [Projects](https://sanjaykumar2607.github.io/networking/#projects) · [Labs](https://sanjaykumar2607.github.io/networking/#labs) · [Resume](https://drive.google.com/file/d/1HjS7RgU5bsmbgRA_WjlezK-vCQRtqi5F/view)

I build simulated networks in GNS3 and Cisco Packet Tracer. I use Cisco IOS commands and Wireshark captures to check how traffic moves and what changes when a link fails.

## Selected projects

| Project | What I checked |
| --- | --- |
| Enterprise DHCP | Matched client leases to router bindings and the four DHCP messages in Wireshark. |
| Enterprise switching | Checked VLAN trunks, spanning-tree port roles and LACP bundles. |
| Multi-area OSPF | Compared neighbor states, inter-area routes and next hops after a link outage. |
| Gateway redundancy | Tested client connectivity during HSRP and VRRP role changes. |
| Banking WAN/LAN | Traced traffic from branch networks to the head office. |

The portfolio covers **10 completed simulations**, **9 planned projects** and **12 lab exercises**. Select **View All Projects** to expand the initial nine cards. Animated diagrams and sample CLI output illustrate the scenarios. Lab captures are linked separately where available.

## Download and edit

1. [Download the source ZIP](https://github.com/sanjaykumar2607/networking/archive/refs/heads/main.zip) and extract it. Open `networking-main/index.html` in a browser. No package installation or build step is required.
2. Open the extracted folder in VS Code or another text editor. Change a heading in `index.html`, save it, then refresh the browser.
3. For a local web server, run `python -m http.server 8000 --bind 127.0.0.1` from the folder containing `index.html` and visit [localhost:8000](http://localhost:8000).

To keep your own changes on GitHub, fork this repository and clone your fork. Local edits do not affect the live portfolio.

## Where to make changes

| To change | Edit |
| --- | --- |
| Headings, introduction and page sections | [index.html](index.html) |
| Contact links, resume and profile data | [content/portfolio.js](content/portfolio.js) |
| Project catalog and lab exercises | [content/catalog.js](content/catalog.js) |
| Case study details | [details-core.js](content/details-core.js) and [details-more.js](content/details-more.js) |
| Credentials | [content/certifications.js](content/certifications.js) |
| Card order, interactions and navigation | [scripts/app.js](scripts/app.js) |
| Diagrams and walkthroughs | [topology.js](scripts/topology.js), [guide.js](scripts/guide.js) and [walk.js](scripts/walk.js) |
| Colors, spacing and responsive layouts | [styles](styles), starting with [front.css](styles/front.css) |
| Local images and fonts | [assets](assets) |

Keep the script order in `index.html` intact. When editing a project, keep its ID consistent across content, diagrams and navigation. Check both themes and mobile widths before publishing.

## Hosting and external resources

GitHub Pages serves the root of `main`. The hero video, lab captures and resume preview need an internet connection. The ZIP contains the website source and local assets. It does not include GNS3 appliance images, private documents or the remote PDF.

Before publishing a personal copy, replace the profile, project claims, contact details, media and Drive links with your own. Keep private files out of version control.

Font licenses are included for [Manrope](assets/fonts/manrope-LICENSE.txt) and [JetBrains Mono](assets/fonts/jetbrains-mono-LICENSE.txt).
