# Sanjay Kumar Tummala · Network Engineering

[Live portfolio](https://sanjaykumar2607.github.io/networking/) · [Projects](https://sanjaykumar2607.github.io/networking/#projects) · [Labs](https://sanjaykumar2607.github.io/networking/#labs) · [Resume](https://drive.google.com/file/d/1HjS7RgU5bsmbgRA_WjlezK-vCQRtqi5F/view)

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

## Run locally

From the repository root, run `python -m http.server 8000 --bind 127.0.0.1` and open [localhost:8000](http://localhost:8000). No build step is required. Drive previews and external video need internet access.

## Maintain the site

- `index.html` and `site/front.css` define the page and responsive layout.
- `site/app.js` renders cards and handles navigation.
- `site/data.js`, `content.js` and `site/details-core.js` contain profile and project content.
- `site/topology.js` and `site/guide.js` animate the walkthroughs.
- GitHub Pages serves the site from the repository root. Keep resume files and private documents outside the repository.

Manrope and JetBrains Mono are distributed with their [Manrope](site/manrope-LICENSE.txt) and [JetBrains Mono](site/jetbrains-mono-LICENSE.txt) licenses.
