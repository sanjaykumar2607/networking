const $ = (s) => document.querySelector(s),
  all = (s) => document.querySelectorAll(s);
const escapeText = (t) => String(t).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
const bullets = (a) => "<ul>" + a.map((t) => "<li>" + escapeText(t) + "</li>").join("") + "</ul>";
let stopFlow, timer;
function endGuide() {
  stopFlow?.();
  stopFlow = null;
  clearInterval(timer);
  timer = null;
}
const icons = [
  "M3 12h18m-4-4 4 4-4 4M7 4 3 8l4 4M3 8h11",
  "M2 7l10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5",
  "M3 3h18v7H3zM3 14h18v7H3zM6 6h2M6 17h2",
  "M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0M15 15l6 6",
  "M12 2l9 4v6q0 6-9 10Q3 18 3 12V6zM8 12l3 3 5-6",
];
const labExamples = {
  "static-default-routing": [
    "LAN|Router|Next hop",
    "Cisco IOS",
    [
      "Specific route",
      "012",
      "A matching subnet takes priority over the default route.",
      "show ip route 192.168.20.0",
      'Routing entry for 192.168.20.0/24|Known via "static"|* 10.0.0.2',
      "static",
      "The router has an explicit route for the remote LAN.",
    ],
    [
      "Fallback route",
      "012",
      "A packet without a more specific match uses the default route.",
      "show ip route static",
      "S  192.168.20.0/24 via 10.0.0.2|S* 0.0.0.0/0 via 10.0.0.2",
      "S*",
      "The asterisk marks a candidate default. The next hop is 10.0.0.2.",
    ],
  ],
  "multi-area-ospf": [
    "Area 1|Backbone|Area 2",
    "Cisco IOS",
    [
      "Form adjacency",
      "01",
      "The area border router synchronises its database with a neighbour.",
      "show ip ospf neighbor",
      "Neighbor ID     State    Address|2.2.2.2         FULL/DR  10.0.12.2",
      "FULL",
      "FULL means database synchronisation is complete. DR is the designated router.",
    ],
    [
      "Learn a route",
      "210",
      "Summary information reaches Area 1 through Area 0.",
      "show ip route ospf",
      "O    10.1.2.0/24 via 10.0.12.2|O IA 10.2.2.0/24 via 10.0.12.2",
      "O IA",
      "IA identifies a route learned from another OSPF area.",
    ],
  ],
  "eigrp-fundamentals": [
    "Router 1|Router 2|LAN 2",
    "Cisco IOS",
    [
      "Neighbour",
      "10",
      "A neighbouring router becomes available for route exchange.",
      "show ip eigrp neighbors",
      "H  Address    Interface  Hold|0  10.0.0.2   Gi0/0      13",
      "10.0.0.2",
      "Router 1 sees this neighbour through Gi0/0.",
    ],
    [
      "Route selection",
      "012",
      "Traffic uses the next hop selected for LAN 2.",
      "show ip route eigrp",
      "D  192.168.20.0/24 [90/3072] via 10.0.0.2",
      "D  ",
      "D identifies an internal EIGRP route. 90 is the administrative distance.",
    ],
  ],
  "vlan-trunking-intervlan": [
    "VLAN 10|Switch|Gateway",
    "Cisco IOS",
    [
      "Access port",
      "01",
      "An untagged client frame enters VLAN 10.",
      "show vlan brief",
      "VLAN  Name     Status   Ports|10    USERS    active   Gi0/1|20    VOICE    active   Gi0/2",
      "USERS",
      "Gi0/1 belongs to the USERS broadcast domain.",
    ],
    [
      "Tagged trunk",
      "12",
      "The switch carries VLAN 10 toward the routing interface.",
      "show interfaces trunk",
      "Port    Encapsulation  Status|Gi0/24  802.1q         trunking",
      "trunking",
      "The uplink is operating as an 802.1Q trunk. Check allowed VLANs separately.",
    ],
  ],
  "stp-rstp-etherchannel": [
    "Access|Po1|Core",
    "Cisco IOS",
    [
      "Loop prevention",
      "012",
      "STP selects a forwarding path and blocks an alternate path.",
      "show spanning-tree vlan 10",
      "Interface  Role  State|Po1        Root  FWD|Gi0/3      Altn  BLK",
      "BLK",
      "The alternate link is blocked to prevent a Layer 2 loop.",
    ],
    [
      "Link bundle",
      "012",
      "The forwarding path uses a logical bundle of two physical links.",
      "show etherchannel summary",
      "Group  Port-channel  Protocol  Ports|1      Po1(SU)       LACP      Gi0/1(P) Gi0/2(P)",
      "Po1(SU)",
      "Po1 is a Layer 2 channel in use. Both P flags indicate bundled members.",
    ],
  ],
  "dhcp-implementation": [
    "Client|Switch|DHCP",
    "Wireshark",
    ...["Discover", "Offer", "Request", "ACK"].map((name, i) => [
      name,
      i % 2 ? "210" : "012",
      [
        "A client broadcasts to find a DHCP server.",
        "The server proposes an address.",
        "The client asks for that address.",
        "The server confirms the lease.",
      ][i],
      "Frame " + (i + 1) + " · " + name,
      "Transaction ID: 0x12345678|Message type: " +
        name +
        "|" +
        ["Source: 0.0.0.0", "Your IP: 192.168.1.10", "Requested IP: 192.168.1.10", "Your IP: 192.168.1.10"][
          i
        ],
      "Message type",
      [
        "The client has no address yet.",
        "An offer is a proposal. The lease is not confirmed yet.",
        "The requested address matches the offer.",
        "The ACK completes this exchange. The matching transaction ID ties the four frames together.",
      ][i],
    ]),
  ],
  "dns-resolution": [
    "Client|Resolver|DNS server",
    "Windows",
    [
      "Query",
      "012",
      "The client asks its resolver for a host address. On a cache miss the resolver may query another server.",
      "nslookup app.test",
      "Server:  resolver.test|Address: 192.0.2.53|Name:    app.test|Address: 192.0.2.20",
      "192.0.2.53",
      "The first address identifies the resolver. The final address belongs to the requested host.",
    ],
    [
      "Cache",
      "210",
      "The answer returns to the client. After a system lookup, Windows can cache the result.",
      "ipconfig /displaydns",
      "Record Name . . . : app.test|Time To Live . . : 120|A (Host) Record . : 192.0.2.20",
      "Time To Live",
      "The cached record has 120 seconds remaining in this example.",
    ],
  ],
  "connectivity-troubleshooting": [
    "PC|Gateway|Branch",
    "Windows",
    [
      "Local gateway",
      "01",
      "Check the first hop before investigating the remote network.",
      "ping 192.168.1.1",
      "Reply from 192.168.1.1: bytes=32 time=1ms TTL=64|Sent = 4, Received = 4, Lost = 0",
      "Lost = 0",
      "All four gateway probes returned. The remote path still needs a separate check.",
    ],
    [
      "Trace path",
      "012",
      "Trace the route from the client to the branch host.",
      "tracert 192.168.20.10",
      "1   1 ms   1 ms   1 ms   192.168.1.1|2  12 ms  13 ms  12 ms   192.168.20.10",
      "192.168.20.10",
      "The destination responded at hop two. A successful trace does not verify application health.",
    ],
  ],
  "wireshark-protocols": [
    "Host A|Switch|Host B",
    "Wireshark",
    [
      "ARP request",
      "012",
      "Host A needs the local destination’s MAC address.",
      "ARP request",
      "Ethernet destination: ff:ff:ff:ff:ff:ff|Who has 192.168.1.20? Tell 192.168.1.10",
      "Who has",
      "The request is broadcast on the local network.",
    ],
    [
      "ARP reply",
      "210",
      "Host B returns its hardware address.",
      "ARP reply",
      "Sender IP: 192.168.1.20|Sender MAC: 02:00:00:00:00:20",
      "Sender MAC",
      "Host A can now associate the IP address with this MAC address.",
    ],
    [
      "Echo request",
      "012",
      "Host A sends an ICMP echo request.",
      "ICMP request",
      "Type: 8 (Echo request)|Sequence: 1",
      "Type: 8",
      "Type 8 starts an IPv4 ping exchange.",
    ],
    [
      "Echo reply",
      "210",
      "Host B replies with the matching sequence number.",
      "ICMP reply",
      "Type: 0 (Echo reply)|Sequence: 1",
      "Type: 0",
      "Type 0 confirms a reply. Match the sequence and identifier to the request.",
    ],
  ],
  "nmap-discovery": [
    "Lab VM|Inventory|Review",
    "Inventory",
    [
      "Expected state",
      "01",
      "Review the documented service list for an isolated lab VM.",
      "Asset record",
      "Asset: Lab VM A|Expected service: Local web application",
      "Expected service",
      "This is the approved baseline for the exercise.",
    ],
    [
      "Compare",
      "12",
      "Compare the recorded observations with the approved baseline.",
      "Review summary",
      "Asset: Lab VM A|Inventory comparison: Match",
      "Match",
      "The example record agrees with the baseline. This is an inventory review, not a security assessment.",
    ],
  ],
  "sysmon-event-viewer": [
    "Windows|Event log|Viewer",
    "Event Viewer",
    [
      "Sign-in",
      "012",
      "Windows records a successful logon in the Security log.",
      "Security · 4624",
      "Channel: Security|Event ID: 4624|Account: Sanjay",
      "4624",
      "4624 means a successful logon. A failed logon uses 4625.",
    ],
    [
      "Process",
      "012",
      "Sysmon records process creation in its own operational log.",
      "Sysmon · 1",
      "Channel: Sysmon Operational|Event ID: 1|Image: notepad.exe",
      "Event ID",
      "Sysmon event 1 records process creation. Check the provider before interpreting the ID.",
    ],
  ],
  "splunk-basic-searches": [
    "Source|Index|Dashboard",
    "Splunk",
    [
      "Indexed events",
      "01",
      "Windows records arrive in the searchable index.",
      "Event sample",
      "Source: Security|EventCode: 4625|Host: LAB-PC",
      "4625",
      "This record represents one failed sign-in.",
    ],
    [
      "Summarise",
      "12",
      "Group events by code to see the counts in a dashboard.",
      "Event counts",
      "EventCode   Count|4624        24|4625         3",
      "4625",
      "Three failed logons occurred in the example window. Counts alone do not establish malicious activity.",
    ],
  ],
};

function labSymbol(name) {
  if (/Switch|Po1|Core/.test(name)) return 1;
  if (/DHCP|server|Resolver|Index|log/.test(name)) return 2;
  if (/Router|Next hop|Gateway|Backbone/.test(name)) return 0;
  if (/Viewer|Review|Dashboard/.test(name)) return 3;
  if (/LAN|Area|Branch|Source/.test(name)) return 5;
  return 7;
}
const labMaps = [
  ["PC1~Client|SW1~LAN|R1~Gateway|R2~Branch,ISP~Upstream|Server~Remote LAN", "AB CDF", "ABCE"],
  ["PC1~Local LAN|R1~Area 1|R2~ABR|R3~ABR|R4~Area 2|PC2~Remote LAN", "BC,CD,DE", "EDCB,ABCDEF"],
  ["PC1~LAN 1|R1~EIGRP|R2~Next hop|SW2~LAN 2|PC2~Host", "CB", "ABCDE"],
  ["PC1~VLAN 10,PC2~VLAN 20|SW1~Access|SW2~802.1Q|R1~Gateway", "AC,BC", "CDE"],
  ["PC1~Client|SW1~Access|SW2~Alternate,Po1~Two links|Core~Root bridge", "BCE", "ABDE"],
  ["PC1~Client,PC2~Client|SW1~Access|R1~DHCP server", "ACD,ACB", "DCA", "ACD,ACB", "DCA"],
  ["PC1~Client|SW1~Access|Resolver~Local DNS|DNS server~Authoritative", "ABCD", "DCBA"],
  ["PC1~Client|SW1~Access|R1~Gateway|R2~Branch|PC2~Remote host", "ABC", "ABCDE"],
  ["Host A~Sender|SW1~Access|Host B~Target,PC3~Same VLAN", "ABC,ABD", "CBA", "ABC", "CBA"],
  ["Lab VM~Isolated|Inventory~Baseline|Review~Comparison|Report~Findings", "AB", "BCD"],
  ["Windows~Endpoint|Security~Logon,Sysmon~Process|Viewer~Event logs", "ABD", "ACD"],
  [
    "Windows~Event source|Forwarder~Collection|Index~Storage|Search~Event count|Dashboard~Review",
    "ABC",
    "CDE",
  ],
];
function showLab(x, related) {
  const body = $("#labDetail");
  const [, tool, ...steps] = labExamples[x.id];
  const n = window.PORTFOLIO.labs.findIndex((v) => v.id === x.id);
  const [layout, ...paths] = labMaps[n],
    id = "lab-" + x.id;
  atlas[id] = [
    layout,
    ...steps.map(([title, , desc], i) => title + ":" + paths[i] + ":" + desc.replaceAll(":", " –")),
  ];
  const title = n >= 9 ? "Workflow animation" : "Network topology";
  body.innerHTML =
    '<div class="series">' +
    escapeText(x.category) +
    " · " +
    (x.status === "completed" ? "Completed" : "Practising") +
    "</div><h2>" +
    escapeText(x.title) +
    '</h2><div class="tech">' +
    x.tools.map((t) => "<span>" + escapeText(t) + "</span>").join("") +
    '</div><section class="study"><h3>' +
    title +
    '</h3><div id="atlas"></div></section><section class="study"><h3>STAR walkthrough</h3><div id="story"></div></section><section class="study"><h3>' +
    tool +
    " · " +
    (["Windows", "Cisco IOS"].includes(tool) ? "CLI output" : "Example output") +
    '</h3><div id="console"><div class="maphead">Illustrative output · Select a step</div><div id="tabs"></div><div id="screen"></div></div></section>';
  const story = $("#story");
  story.innerHTML =
    [
      ["Situation", x.situation],
      ["Task", x.objective],
      ["Action", x.points],
      ["Result", x.outcome],
    ]
      .map(
        ([title, s], i) =>
          '<div class="star"><span>' +
          title[0] +
          "</span><div><h3>" +
          title +
          (i === 3 && x.status !== "completed" ? " · Progress so far" : "") +
          "</h3>" +
          (i === 2 ? bullets(s) : "<p>" + escapeText(s) + "</p>") +
          "</div></div>",
      )
      .join("") +
    (x.index != null
      ? '<button id="related">Explore project → ' +
        window.PORTFOLIO.networkingProjects[x.index].title +
        "</button>"
      : "");
  if ($("#related"))
    $("#related").onclick = () => {
      related(x.index);
    };

  const tabs = $("#tabs");
  steps.forEach(([name, route, desc, cmd, raw, match, meaning], i) => {
    const b = document.createElement("button");
    b.textContent = name;
    b.onclick = () => {
      Array.from(tabs.children).forEach((t) => t.setAttribute("aria-pressed", t === b));
      const prompt = tool === "Cisco IOS" ? "Sanjay# " : tool === "Windows" ? "C:\\Users\\Sanjay> " : "";
      $("#screen").innerHTML =
        '<div class="termbar">' +
        tool +
        " · " +
        name +
        '<button id="wrap">Wrap lines</button></div><pre tabindex="0"><span>' +
        escapeText(prompt + cmd) +
        "</span>" +
        raw
          .split("|")
          .map((l) => '<span class="' + (l.includes(match) ? "key" : "") + '">' + escapeText(l) + "</span>")
          .join("") +
        '</pre><div class="reading"><bdi>What to look for</bdi>' +
        escapeText(meaning) +
        "</div>";
      $("#wrap").onclick = (e) =>
        (e.target.textContent = $("#screen pre").classList.toggle("wrapped")
          ? "Preserve columns"
          : "Wrap lines");
      if (matchMedia("(max-width:760px)").matches) $("#wrap").click();
    };
    tabs.append(b);
  });
  tabs.firstChild.click();
  animateCase({ id, title: x.title, kind: "lab" });
}

icons.push(
  "M12 8v5M3 17v-4h18v4M9 2h6v6H9zM1 17h5v5H1zM10 17h5v5h-5zM18 17h5v5h-5z",
  "M4 6l6 6-6 6m9 0h8",
  "M3 3h18v13H3zM12 16v5m-5 0h10",
);
function caseTabs(project) {
  const main = $("#modalBody"),
    hero = main.querySelector(".detail-hero");
  const bar = document.createElement("div");
  bar.id = "caseTabs";
  hero.after(bar);
  const names = ["Flow", "Design", "Setup", "CLI & checks"];
  const groups = [[$("#walk")], [], [], [$("#console")]];
  main.querySelectorAll(".detail-sec,.tools-box").forEach((part) => {
    const heading = part.querySelector("h3")?.textContent || "";
    const group =
      /Configuration Tasks|Tools Used/.test(heading) || part.matches(".tools-box")
        ? 2
        : /Verification|Outcomes|Learnings/.test(heading)
          ? 3
          : /Topology|Architecture|Technologies/.test(heading)
            ? 1
            : 0;
    groups[group].push(part);
  });
  for (const group of groups) group.forEach((el) => main.append(el));
  for (const [i, name] of names.entries()) {
    const b = document.createElement("button");
    b.textContent = name;
    b.onclick = () => {
      stopFlow?.();
      groups.forEach((group, n) => group.forEach((el) => (el.hidden = n !== i)));
      Array.from(bar.children).forEach((t) => t.setAttribute("aria-pressed", b === t));
      if (i === 0) stopFlow = walkthrough(project);
      main.scrollTop = 0;
    };
    bar.append(b);
  }
  terminal(project);
  bar.firstChild.click();
}
