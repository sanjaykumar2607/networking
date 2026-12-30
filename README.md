# Network Portfolio · Sanjay Kumar Tummala

[View live portfolio](https://sanjaykumar2607.github.io/networkportfolio/) · [Download source ZIP](https://github.com/sanjaykumar2607/networkportfolio/archive/refs/heads/main.zip)

I build simulated campus and branch networks in GNS3 and Cisco Packet Tracer. To check how a network behaves, I compare Cisco IOS routing tables and interface states with the packets a client actually sends and receives.

**10 completed simulations** · **12 lab exercises**

[Labs](https://sanjaykumar2607.github.io/networkportfolio/#labs) · [Certifications and training](https://sanjaykumar2607.github.io/networkportfolio/#courses) · [Main portfolio](https://sanjaykumar2607.github.io/)

## DHCP lab evidence

Follow the same check across the [IOS pool](https://drive.google.com/file/d/1Cde8Lesw78p_HPGM_8ic9cYSiSKgFWD5/view), [client exchange](https://drive.google.com/file/d/1D3qXkZ38uh5bfpdiz908MsJ3nYE_e0OZ/view) and [Wireshark packet details](https://drive.google.com/file/d/1FyWgMwZedPPPdmQggKqFQuul-GDV3fG2/view). Compare the address in the ACK with the router lease and the client configuration.

## Selected projects

| Scenario | What I tested | What to look for |
| --- | --- | --- |
| Multi-area OSPF | Took a link down and compared next hops after convergence | Neighbor states and inter-area routes |
| Enterprise switching | Checked VLAN trunks, spanning-tree roles and LACP bundles | Which links forward traffic and which prevent loops |
| DHCP address management | Matched a client lease to the router binding table | Discover, Offer, Request and Acknowledge in Wireshark |
| Gateway redundancy | Checked HSRP and VRRP role changes during failover | Client connectivity through the virtual gateway |
| Banking WAN/LAN | Traced traffic from branch LANs to the head office | Default routes and hop-by-hop reachability |

Open **Projects** and select **View Details** to explore the topology and verification steps. **View All Projects** expands the first nine cards into all ten completed simulations. Animated diagrams and example CLI output illustrate each scenario. Original lab captures appear where available.

## Download and edit

1. [Download the source ZIP](https://github.com/sanjaykumar2607/networkportfolio/archive/refs/heads/main.zip) and extract it. Open `networkportfolio-main/index.html` in a browser. No package installation or build step is required.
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
