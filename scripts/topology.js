const atlas = {
  "dhcp-ipam": [
    "PC 1~.10,PC 2~.11,PC 3~.12,PC 4~.13|SW1~Access|R1~DHCP · .1,Server~Static IP,Printer~Reserved",
    "Discover:AEF,BEF,CEF,DEF:Each client broadcasts to locate a DHCP server. The highlighted paths show requests reaching R1.",
    "Offer:FEA,FEB,FEC,FED:R1 offers each client a different address from the office pool.",
    "Request:AEF,BEF,CEF,DEF:Clients request the offered addresses. Static devices stay outside the lease pool.",
    "ACK:FEA,FEB,FEC,FED:The router confirms the leases. The client address labels show the example assignments.",
    "Local traffic:AEG,BEH:Clients reach the server and printer through the switch without using the gateway.",
  ],
  "enterprise-switching": [
    "PC 1~VLAN 10,PC 2~VLAN 10|SW1~Access|SW2~Access|R1~802.1Q,Server~VLAN 20,Server 2~VLAN 20",
    "Access:AC,BC:Untagged user traffic enters VLAN 10.",
    "LACP:ACDE,BCDE:Two physical links form one logical channel. A given flow uses one member.",
    "Routing:EDF,EDG:R1 routes between VLANs and sends the frames back over the tagged trunk.",
    "Return:FDE,EDCA:Server replies follow the gateway back to the user VLAN.",
  ],
  "campus-network": [
    "PC 1~Floor 1,PC 2~Floor 2,Host~Data centre|SW1~Floor 1,SW2~Floor 2,SW3~Floor 3|DS1~Distribution,DS2~Distribution|Core~Backbone|Server~Services",
    "Normal path:ADGIJ,BEGIJ,CFHIJ:Each floor has two uplinks. The selected gateway forwards traffic to the services network.",
    "OSPF:GH,HG:Distribution routers exchange routing information.",
    "Uplink failure:ADHIJ,BEHIJ,CFGIJ:Alternate uplinks carry traffic after convergence. This illustrates the redundant design.",
  ],
  "nat-pat": [
    "PC 1~192.168.10.10,PC 2~192.168.10.11,Server~192.168.10.50|SW1~Inside|R1~NAT boundary|ISP~Outside|Web~198.51.100.2,Remote PC~External",
    "Outbound:ADEFG,BDEFG:Two private hosts share a public address. The translation table distinguishes their sessions.",
    "Reply:GFEDA,GFEDB:The edge restores each private destination using the session mapping.",
    "Static NAT:HFEDC:Inbound traffic for the published address maps to the internal server.",
  ],
  "multi-area-ospf": [
    "PC 1~Area 1|SW1~User LAN|R1~Area 1|R2~ABR 1|Primary~Area 0,Backup~Area 0|R3~ABR 2|R4~Area 2|SW2~Remote LAN|PC 2~Area 2",
    "Adjacency:CD,DEG,GH:Neighbouring routers exchange Hello packets. The two Area 0 paths represent parallel transit links between the ABRs.",
    "Route exchange:HGEDC:R3 advertises reachability into the backbone. R2 advertises the remote prefix into Area 1.",
    "Lowest cost:ABCDEGHIJ:Traffic uses the lower-cost backbone link. The path labels represent links, not extra routers.",
    "Link failure:ABCDFGHIJ:The primary link goes down. Once OSPF converges, packets use the remaining backbone link.",
    "Recovery:JIHGEDCBA:After the lower-cost link returns and routes converge, replies use the primary path again.",
  ],
  "hsrp-vrrp": [
    "PC 1~VLAN 10,PC 2~VLAN 10|SW1~Shared LAN|R1~Primary,R2~Backup|ISP~Upstream|Server~Remote",
    "Primary:ACDFG,BCDFG:Both clients use the same virtual IP. R1 forwards traffic while active.",
    "Heartbeat:DCE,ECD:The gateways exchange advertisements on the shared LAN.",
    "Failover:ACEFG,BCEFG:If the tracked uplink goes down, R2 can take over the virtual gateway.",
    "Recovery:ACDFG:With preemption enabled, R1 can regain the active role after recovery.",
  ],
  "ipv6-dual-stack": [
    "PC 1~IPv4,PC 2~IPv6|SW1~Client LAN|R1~Dual stack|R2~Dual stack|SW2~Server LAN|Web~IPv4 + IPv6,DNS~Records",
    "Name lookup:ACDEFH,BCDEFH:Clients request an A or AAAA record for the service.",
    "IPv4:ACDEFG:IPv4 packets follow the IPv4 forwarding table.",
    "IPv6:BCDEFG:IPv6 traffic follows a separate routing table over the same physical links.",
    "Reply:GFEDCB:An ICMPv6 echo reply confirms the return path.",
  ],
  "bgp-connectivity": [
    "PC 1~Enterprise,Server~Local LAN|SW1~192.168.1.0/24|Edge~AS 65001|PE 1~AS 65002|Core~Provider|Web~203.0.113.0/24",
    "Peering:DE,ED:The neighbouring autonomous systems establish an eBGP session.",
    "Advertisements:ED,DE:The provider advertises the external prefix and the enterprise advertises its LAN.",
    "Forwarding:ACDEFG,BCDEFG:After route selection the enterprise forwards traffic to the provider.",
    "Return:GFEDCA:Return traffic depends on a route back to the enterprise LAN.",
  ],
  "mpls-l3vpn": [
    "PC 1~Site A|SW1~LAN A|CE 1~Customer|PE 1~VRF A|P~MPLS core|PE 2~VRF A|CE 2~Customer|SW2~LAN B|Server~Site B,Shared DNS~Services VRF",
    "VPN routes:DEF,FED:The provider edges exchange VPN routes over the core. The P router provides transport.",
    "Ingress:ABCD:PE 1 selects CUSTOMER_A from the incoming interface.",
    "Label path:DEF:The core switches the transport label. PE 2 identifies the customer forwarding context.",
    "End to end:ABCDEFGHI:The remote customer router delivers traffic to the server.",
    "Shared service:ABCDEFJ:Only the shared DNS prefix is imported into VRF A. The services VRF needs a scoped return route.",
    "Reply:IHGFEDCBA:The reply follows the customer VPN toward Site A.",
  ],
  "banking-wan-lan": [
    "PC HQ~Users,Server HQ~Services|SW HQ~VLANs|HQ router~Head office|WAN~Provider|BR router~Branch|SW BR~VLANs|PC BR~Users,Server BR~Services",
    "Branch default:HGFEDCB:The branch router uses its default route via HQ to reach the head-office service.",
    "HQ return:BCDEFGH:The HQ router uses the branch summary. It does not send unknown destinations back to the branch.",
    "HQ request:ACDEFGI:Head-office traffic follows the remote subnet route to the branch service.",
  ],
  "acls-filtering": [
    "PC 1~Users,Admin~Management|SW1~VLANs|R1~ACL boundary|SW2~Services|DNS~Resolver,Web~Application,Server~Restricted",
    "Allow:ACDEF,ACDEG:Policy permits the required user services.",
    "Restrict:ACD:Traffic outside the policy stops at the boundary.",
    "Management:BCDEH:The management VLAN has a separate access policy.",
  ],
  "ipsec-site-to-site": [
    "PC HQ~HQ LAN,Server HQ~Services|SW1~HQ|Edge A~VPN|WAN~Internet|Edge B~VPN|SW2~Branch|PC BR~Branch,Server BR~Services",
    "Tunnel:DEF,FED:The two gateways establish the protected site-to-site path.",
    "Site traffic:ACDEFGI:The edge protects the payload across the public segment.",
    "Return:HGFEDCB:Branch traffic returns to head-office services through the tunnel.",
  ],
  "firewall-dmz": [
    "Remote PC~Public|ISP~Internet|Firewall~Policy|SW DMZ~Public zone,SW LAN~Inside|Web~Public service,Server~Internal,PC 1~Staff",
    "Public service:ABCDF:Public requests terminate in the DMZ.",
    "Internal access:HEG:Internal users reach local services on the trusted segment.",
    "Outbound:HECBA:Permitted outbound sessions cross the firewall.",
    "Isolation: FDC:Unapproved DMZ traffic stops at the firewall.",
  ],
  "network-monitoring": [
    "R1~Edge,SW1~Access,Server~Host|SW MGMT~Telemetry|Zabbix~Polling,Syslog~Events|Dashboard~NOC,Alerts~Operator",
    "Polling:EDA,EDB,EDC:The collector requests device health metrics.",
    "Events:ADF,BDF,CDF:Device events reach the log collector.",
    "Review:EG,FG,EH:Correlated metrics and logs support operator review.",
  ],
  "network-automation": [
    "Inventory~Devices,Templates~Configuration|Controller~Ansible|SW MGMT~Management|R1~Edge,SW1~Access,SW2~Access|Report~Validation",
    "Prepare:AC,BC:The controller combines device inventory with reviewed templates.",
    "Apply:CDE,CDF,CDG:Approved changes travel over the management network.",
    "Validate:EH,FH,GH:Validation results feed the change report.",
  ],
  "wireless-lan": [
    "Laptop~Corporate,Phone~Guest|AP 1~Office,AP 2~Lobby|SW1~Distribution|WLC~Controller,Firewall~Policy|Server~Corporate,ISP~Internet",
    "Control: FEC,FED:The controller manages both access points.",
    "Corporate:ACEGH:Corporate clients can reach approved internal services.",
    "Guest:BDEGI:Guest traffic uses an isolated network with internet access.",
    "Roam:ADEGH:The corporate client moves to the second access point.",
  ],
  "aws-vpc": [
    "App A~Private A,App B~Private B|Route A~Private,Route B~Private|NAT A~Public A,NAT B~Public B|IGW~VPC edge|Internet~External",
    "Zone A:ACEGH:Outbound traffic from private subnet A crosses a public NAT gateway.",
    "Zone B:BDFGH:The second zone uses an illustrated parallel egress path.",
    "Reply:HGECA:Return traffic follows the existing translation.",
  ],
  "qos-implementation": [
    "IP phone~Voice,PC 1~Data,Web~Bulk|SW1~Marking|R1~WAN edge|Priority~EF 46,Standard~Data|WAN~Shaped link|R2~Remote|IP phone 2~Voice,PC 2~Data",
    "Marking:ADE,BDE,CDE:The access edge classifies voice and data.",
    "Priority: ADEFHIJ:Voice traffic uses the bounded priority queue.",
    "Data:BDEGHIK,CDEGHIK:Data shares the remaining bandwidth during congestion.",
  ],
  "enterprise-voip": [
    "PC 1~VLAN 10|Phone A~VLAN 20|SW1~Access|R1~Routing,SIP server~Call control|SW2~Remote|Phone B~VLAN 20|PC 2~VLAN 10",
    "Register:BCE,GFDCE:Phones register with the call-control service.",
    "Signalling:ECB,ECDFG:Call control coordinates the endpoints.",
    "Media:BCDFG,GFDCB:The phones exchange RTP media along the routed path.",
    "Data:ABCDFGH:Workstations use the data VLAN on the shared access ports.",
  ],
  "traffic-analysis": [
    "PC 1~Lab VM,PC 2~Lab VM|SW1~Isolated LAN|Gateway~Lab router,Wireshark~Capture|DNS~Lab service,Web~Lab service",
    "DNS:ACDF,FDCA:Trace the request and response in the lab capture.",
    "Application:BCDG,GDCB:Compare the client and service endpoints.",
    "Review:CE:A capture point illustrates how frames reach the protocol analyser.",
  ],
  "windows-monitoring": [
    "Windows~Lab VM|Security~Logons,Sysmon~Processes|Viewer~Local review,Forwarder~Log shipping|Splunk~Index|Dashboard~Events",
    "Local logs:ABD,ACD:Windows records logon and process events in separate channels.",
    "Forwarding:ABEF,ACEF:The forwarder sends selected events to the index.",
    "Review:FG:The dashboard groups related events for review.",
  ],
  "fake-news-detection": [
    "News~Dataset|Clean~Text|Tokens~Lemmas|BOW~Counts,TF-IDF~Weights|Models~6 classifiers|Metrics~Evaluation",
    "Prepare:ABC:Clean and tokenise the news text.",
    "Features:CDF,CEF:Compare count features with weighted text features.",
    "Evaluation:FG:Compare predictions using the reported evaluation metrics.",
  ],
  "deepfake-detection": [
    "Images~Dataset|Prepare~Resize|Train~Split,Test~Held out|CNN~Baseline,Xception~Transfer|Scores~Evaluation",
    "Prepare:ABC,ABD:Prepare the images and separate training from evaluation data.",
    "Training:CE,CF:Compare the custom CNN with a transfer learning model.",
    "Evaluation:DEG,DFG:Evaluate both trained models on held-out examples.",
  ],
};

function animateCase(p) {
  const [layout, ...raw] = atlas[p.id],
    academic = p.kind === "academic";
  const steps = raw.map((row) => {
    const [title, paths, note] = row.split(":");
    return { title, paths: paths.replaceAll(" ", "").split(","), note };
  });
  const columns = layout.split("|").map((s) => s.split(","));
  const w = Math.max(1000, columns.length * 153),
    h = Math.max(360, Math.max(...columns.map((c) => c.length)) * 134 + 46);
  const nodes = columns.flatMap((col, i) =>
    col.map((pair, j) => {
      const [name, sub] = pair.split("~");
      return {
        name,
        sub,
        x: 86 + ((w - 172) * i) / (columns.length - 1),
        y: 8 + ((h - 26) * (j + 0.5)) / col.length,
      };
    }),
  );
  const id = (c) => c.charCodeAt(0) - 65;
  const key = (a, b) => [a, b].sort().join("");
  const edges = new Map();
  const pairs = (path) => [...path.slice(1)].map((b, i) => [path[i], b]);
  for (const step of steps)
    for (const path of step.paths) for (const [a, b] of pairs(path)) edges.set(key(a, b), [a, b]);
  const line = (a, b, offset = 0) => {
    const s = nodes[id(a)],
      t = nodes[id(b)];
    return "M" + s.x + " " + (s.y + offset) + "L" + t.x + " " + (t.y + offset);
  };
  const art = [
    "M-23 -15H23V14H-23ZM0 14V21M-13 21H13M-13 -6L-7 0L-13 6M-3 6H8",
    "M-23 -16H23V-2H-23ZM-23 3H23V17H-23ZM-15 -9H-10M-15 10H-10M7 -9H16M7 10H16",
    "M-27 -11H27V11H-27ZM-20 -4H-15V4H-20ZM-8 -4H-3V4H-8ZM4 -4H9V4H4ZM16 -4H21V4H16Z",
    "M-23 0H23M14 -8L23 0L14 8M-14 -8L-23 0L-14 8M0 -19V19M-6 -13L0 -19L6 -13M-6 13L0 19L6 13",
    "M-16 13C-33 13 -30 -9 -17 -8C-14 -26 12 -22 14 -8C30 -10 31 13 16 13Z",
    "M-12 0H12M-20 8L-28 0L-20 -8M20 8L28 0L20 -8",
    "M-19 -12L0 -20L19 -12V0Q18 13 0 21Q-18 13 -19 0ZM-8 0L-2 6L9 -6",
    "M-12 -21H12V21H-12ZM-3 15H3",
    "M-22 0Q0 -22 22 0M-14 8Q0 -6 14 8M-5 16Q0 10 5 16",
    "M-20 17V-16H20V17ZM-11 9V-1M0 9V-10M11 9V-5",
  ];
  const box = $("#atlas");
  const role = (n) =>
    academic
      ? 9
      : /^(SW|DS|Core)/.test(n)
        ? 2
        : /^(R\d|CE|PE|P$|Edge|Gateway|HQ router|BR router|NAT|Route)/.test(n)
          ? 3
          : /^(ISP|Internet|WAN|IGW)/.test(n)
            ? 4
            : /^(Primary|Backup|Priority|Standard)/.test(n)
              ? 5
              : n === "Firewall"
                ? 6
                : /phone/i.test(n)
                  ? 7
                  : /^AP/.test(n)
                    ? 8
                    : /^(PC|Laptop|Admin|Remote PC|Windows)/.test(n)
                      ? 0
                      : 1;
  const nodeSVG = nodes
    .map(({ x, y, name, sub }, i) => {
      const k = role(name),
        color = [
          "#9caeff",
          "#ffc378",
          "#61e1bf",
          "#58cfff",
          "#a99aff",
          "#89afcf",
          "#f68c9d",
          "#68e3c1",
          "#44ddd3",
          "#9bb2ff",
        ][k];
      return (
        '<g class="device" transform="translate(' +
        x +
        " " +
        y +
        ')" color="' +
        color +
        '"><rect x="-36" y="-29" width="72" height="58" rx="' +
        (k === 3 ? 28 : 13) +
        '" stroke="currentColor" stroke-width="1.6" fill="#10253b"/><path d="' +
        art[k] +
        '" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.6" fill="none"/><text y="49">' +
        name +
        '</text><text class="subtext" y="67">' +
        sub +
        "</text></g>"
      );
    })
    .join("");
  const twin = p.id === "enterprise-switching";
  box.innerHTML =
    '<div class="networkbar"><span>' +
    nodes.length +
    " " +
    (academic ? "stages" : "nodes") +
    " · " +
    (edges.size + Number(twin)) +
    ' links</span><button id="magnify">Zoom in +</button><button id="autoFlow">Pause</button></div><div id="viewport" tabindex="0"><svg role="img" aria-label="' +
    escapeText(p.title) +
    '" viewBox="0 0 ' +
    w +
    " " +
    h +
    '"><defs><pattern id="netdots" width="20" height="20" patternUnits="userSpaceOnUse"><circle cx="10" cy="10" r="1" fill="#28435b"/></pattern></defs><rect width="100%" height="100%" fill="url(#netdots)"/>' +
    [...edges]
      .map(
        ([k, [a, b]]) =>
          '<path data-link="' +
          k +
          '" d="' +
          line(a, b, twin && k === "CD" ? -8 : 0) +
          '" stroke="#426582" stroke-width="3"/>',
      )
      .join("") +
    (twin ? '<path d="' + line("C", "D", 8) + '" stroke="#426582" stroke-width="3"/>' : "") +
    '<g id="litPaths"></g>' +
    nodeSVG +
    '</svg></div><div id="routes"></div><div id="narration"></div>';
  const svg = box.querySelector("svg"),
    play = $("#autoFlow"),
    zoom = $("#magnify");
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let at = 0,
    playing = !reduce,
    cycle;
  zoom.onclick = () => {
    const on = svg.classList.toggle("magnified");
    zoom.textContent = on ? "Fit diagram −" : "Zoom in +";
    if (!on) $("#viewport").scrollLeft = 0;
  };
  function draw(n) {
    at = n;
    const step = steps[n],
      active = step.paths.join("");
    box.querySelectorAll("#routes button").forEach((b, i) => b.setAttribute("aria-pressed", i === n));
    box
      .querySelectorAll(".device")
      .forEach((node, i) => node.classList.toggle("hot", active.includes(String.fromCharCode(65 + i))));
    const failure =
      step.title === "Link failure" || step.title === "Failover" || step.title === "Uplink failure";
    box
      .querySelectorAll("[data-link]")
      .forEach((l) =>
        l.classList.toggle(
          "down",
          failure &&
            (
              { "multi-area-ospf": ["DE", "EG"], "hsrp-vrrp": ["DF"], "campus-network": ["DG", "EG"] }[
                p.id
              ] || []
            ).includes(l.dataset.link),
        ),
      );
    $("#litPaths").innerHTML = step.paths
      .map((path, i) => {
        let route = pairs(path)
          .map(([a, b], j) => {
            const offset = twin && key(a, b) === "CD" ? -8 : 0;
            const l = line(a, b, offset);
            return j ? l.slice(l.indexOf("L")) : l;
          })
          .join("");
        const tone = i % 2 ? "#bba7ff" : "#43f5d0";
        return (
          '<path d="' +
          route +
          '" stroke="' +
          tone +
          '" fill="none" stroke-width="3" stroke-dasharray="9 6"/><circle r="7" stroke="' +
          tone +
          '" stroke-width="4" fill="white"><animateMotion path="' +
          route +
          '" dur="' +
          Math.min(5, path.length * 0.64) +
          's" begin="-0.45s" repeatCount="indefinite"/></circle>'
        );
      })
      .join("");
    svg.setCurrentTime(0.1);
    svg.querySelectorAll("animateMotion").forEach((m) => m.beginElementAt(-0.26));
    if (playing) svg.unpauseAnimations();
    else svg.pauseAnimations();
    $("#narration").innerHTML =
      "<strong>" +
      step.title +
      "</strong><p>" +
      step.note +
      "</p>" +
      step.paths.map((r) => "<div>" + [...r].map((c) => nodes[id(c)].name).join(" → ") + "</div>").join("");
    play.textContent = playing ? "Pause" : "Play";
  }
  function stop() {
    clearInterval(cycle);
    playing = false;
    svg.pauseAnimations();
    play.textContent = "Play";
  }
  function start() {
    playing = true;
    svg.unpauseAnimations();
    play.textContent = "Pause";
    cycle = setInterval(() => draw((at + 1) % steps.length), 8500);
  }
  steps.forEach((s, i) => {
    let b = document.createElement("button");
    b.textContent = i + 1 + "  " + s.title;
    b.onclick = () => {
      stop();
      draw(i);
      if (!reduce) {
        svg.unpauseAnimations();
        play.textContent = "Pause";
        playing = true;
      }
    };
    $("#routes").append(b);
  });
  play.onclick = () => (playing ? stop() : start());
  draw(0);
  let auto = playing;
  const watcher = new IntersectionObserver(
    ([entry]) => {
      if (!auto) return;
      clearInterval(cycle);
      if (entry.isIntersecting) {
        start();
      } else {
        svg.pauseAnimations();
      }
    },
    { threshold: 0.12 },
  );
  watcher.observe(box);
  box.addEventListener(
    "click",
    (e) => {
      if (e.target.closest("#routes button,#autoFlow")) {
        auto = false;
        watcher.disconnect();
      }
    },
    true,
  );
  stopFlow = () => {
    watcher.disconnect();
    stop();
  };
}
