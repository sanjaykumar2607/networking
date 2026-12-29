/* Sanjay Kumar — new-interface portfolio renderer
   All content comes verbatim from src/js/data.js (exported from the GitHub repo). */
(() => {
  "use strict";
  const P = window.PORTFOLIO;
  P.labs = P.labs.map((l) => ({ ...l, ...labs.find((v) => v.id === l.id), category: l.category }));
  P.securityGalleries["traffic-analysis"] = P.securityGalleries["traffic-analysis"].filter((g) =>
    /network-topology|protocol-analysis|wireshark-packet/.test(g.src),
  );
  for (const group of Object.values(P.securityGalleries))
    group.splice(0, group.length, ...group.filter((g) => !g.src.includes("project-thumbnail")));
  P.cybersecurityProjects[0].points = [
    "Reviewed captured lab traffic",
    "Compared TCP, UDP, DNS, ARP and ICMP records",
  ];

  const $ = (sel, root = document) => root.querySelector(sel);
  const esc = (s) =>
    String(s ?? "").replace(
      /[&<>"']/g,
      (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c],
    );
  let modalState = null,
    lastFocus;
  const DETAILS = Object.assign({}, window.DETAILS_CORE || {}, window.DETAILS_MORE || {});
  function projectModalHTML(p, items) {
    const d = DETAILS[p.id],
      index = items.indexOf(p),
      planned = p.status === "planned",
      academic = p.kind === "academic",
      net = p.kind === "networking",
      traffic = p.id === "traffic-analysis";
    const group = P.networkingLevels.find((l) => l.level === p.level)?.name || p.kindLabel;
    const category = categories[network.indexOf(p)];
    const serial = String(index + 1).padStart(2, "0");
    const meta = net
      ? category
      : academic
        ? index
          ? "Deep Learning"
          : "Machine Learning"
        : traffic
          ? "Packet Analysis"
          : "Security Monitoring";
    const section = (title, inner) =>
      '<section class="study"><h3>' + esc(title) + "</h3>" + inner + "</section>";
    const prose = (t) => '<div class="copybox">' + esc(t) + "</div>";
    const checks = (arr) =>
      '<div class="criteria">' +
      arr.map((t) => "<p><span>" + (planned ? "○" : "✓") + "</span>" + esc(t) + "</p>").join("") +
      "</div>";
    const pills = (a) =>
      '<div class="tech">' +
      [...new Set(a.filter(Boolean))].map((t) => "<span>" + esc(t) + "</span>").join("") +
      "</div>";
    const ids = atlas[p.id][0].split(/[|,]/).length;
    const primaryTags = p.technologies || d.tools;
    const tags = [...primaryTags, ...(d.protocols || []), ...(d.tools || [])];
    let html =
      '<div class="studyInner"><div class="series">Project ' +
      serial +
      " · " +
      esc(group) +
      "</div><h2>" +
      esc(p.title) +
      '</h2><div class="meta">' +
      (p.id === "multi-area-ospf" ? "" : "") +
      "<span>Category · " +
      esc(meta) +
      "</span><span>" +
      ids +
      (academic ? " workflow stages" : " topology nodes") +
      '</span><span class="' +
      (planned ? "planned" : "complete") +
      '">' +
      (planned ? "Planned design" : "Completed") +
      "</span></div>" +
      '<p class="caseLead">' +
      esc(descriptions[network.indexOf(p)]) +
      "</p>";
    html += section(
      academic ? "Model Workflow" : "Network Topology",
      '<div id="atlas"></div><p class="caption">Illustrative ' +
        (academic ? "model pipeline" : "topology") +
        " · " +
        (planned
          ? "Proposed design. Testing is pending."
          : "Animated paths explain the design. They are not live captures.") +
        "</p>",
    );
    html += section("Tools Used", pills(d.tools));
    html += section("Project Objective", prose(d.objective));
    html += section(
      "Problem Statement",
      '<div class="compare"><div><strong>The Problem</strong><p>' +
        esc(d.problem) +
        "</p></div><span>→</span><div><strong>" +
        (planned ? "Proposed Solution" : "The Solution") +
        "</strong><p>" +
        esc(d.solution) +
        "</p></div></div>",
    );

    html +=
      section("Technical Architecture", prose(d.architecture)) +
      section(academic ? "Tools & Methods" : "Technologies & Protocols", pills(tags));
    let tasks = d.tasks || P.academicDetails[p.id]?.sections.find((s) => s.type === "steps")?.items || [];
    if (traffic) tasks = tasks.slice(0, 3);
    const tiles = (a) =>
      '<div class="workgrid">' +
      a
        .map(
          (t, i) =>
            "<div><span>" +
            (i + 1) +
            "</span><div><strong>" +
            esc(t.title) +
            "</strong><p>" +
            esc(t.text) +
            "</p>" +
            (t.cmd ? '<pre tabindex="0">' + esc(t.cmd) + "</pre>" : "") +
            "</div></div>",
        )
        .join("") +
      "</div>";
    if (tasks.length)
      html += section(
        planned ? "Planned Configuration" : academic ? "Model Development" : "Configuration Tasks",
        tiles(tasks),
      );
    html += section(planned ? "Verification Plan" : "Verification & Testing", checks(d.verification));
    html += section(planned ? "Expected Outcomes" : "Key Outcomes", checks(d.outcomes));
    if (d.concept?.steps) html += section(d.concept.title, prose(d.concept.intro) + tiles(d.concept.steps));
    if (projects.some((v) => v.id === p.id))
      html += section("Configuration Commands & CLI Output", '<div id="console"></div>');
    const gallery = P.securityGalleries[p.id] || [];
    if (gallery.length)
      html += section(
        "Illustrative Lab Views",
        '<div class="examples">' +
          gallery
            .map(
              (g) =>
                '<figure><img loading="lazy" src="assets/' +
                esc(g.src) +
                '" alt="' +
                esc(g.caption) +
                '"><figcaption>' +
                esc(g.caption) +
                "</figcaption></figure>",
            )
            .join("") +
          "</div>",
      );
    if (d.learnings?.length)
      html += section(
        planned ? "Learning Goals" : "Key Learnings",
        '<div class="lessons">' +
          d.learnings
            .map((t) => "<div><strong>" + esc(t.title) + "</strong><p>" + esc(t.text) + "</p></div>")
            .join("") +
          "</div>",
      );
    return html + "</div>";
  }
  function caseFrame(state, idx) {
    const { item, items } = state,
      foot = $("#modalFoot"),
      head = $("#modalKicker");
    const sibling = (n) => items[(idx + n + items.length) % items.length];
    head.innerHTML =
      '<div class="shead"><div><small>' +
      esc(item.kindLabel || "Project") +
      "</small><strong>" +
      esc(item.title) +
      '</strong></div><button type="button" class="return">← Back to Portfolio</button></div>';
    const jump = (k, n) =>
      '<button type="button" id="' +
      (n < 0 ? "mPrev" : "mNext") +
      '" title="' +
      esc(sibling(n).title) +
      '"><small>' +
      k +
      " Project</small><strong>" +
      esc(sibling(n).title) +
      "</strong></button>";
    foot.innerHTML =
      '<button type="button" class="return">← Back to Projects</button>' +
      jump("Prev", -1) +
      "<span>" +
      (idx + 1) +
      " / " +
      items.length +
      "</span>" +
      jump("Next", 1);
    document.querySelectorAll("#modal .return").forEach((b) => (b.onclick = closeModal));
    animateCase(item);
  }

  function labModalHTML() {
    return '<div class="studyInner" id="labDetail"></div>';
  }
  const labPhotos = {
    "enterprise-switching": [
      ["1w6Htkk5zW512iqTgOv_n3f54GOB1jUoL", "Trunk link · VLANs 10 and 20"],
      ["1JdOrgxUAMm6nitsiLewNcxpdmgSeuhII", "Access switch · Two hosts on one subnet"],
      ["1qIqX9GfaFAdRUcTngLkrwFFdl7Od0L--", "GNS3 · LAN traffic in Wireshark"],
    ],
    "vlan-trunking-intervlan": [
      ["1w6Htkk5zW512iqTgOv_n3f54GOB1jUoL", "Trunk link · VLANs 10 and 20"],
      ["1JdOrgxUAMm6nitsiLewNcxpdmgSeuhII", "Access switch · Two hosts on one subnet"],
    ],
    "multi-area-ospf": [
      ["1kBzKcAWLtNT5VcChh8mK5PtXwCje4pJi", "GNS3 · Backbone and Area 18"],
      ["1s4FMAql3eHvzgIcxVsW1D6asV4LDhkZ0", "R1 · Two OSPF neighbors in FULL state"],
      ["1PZZT9QduaKjn81Arlxctvb71GHeXWEsj", "OSPF · Multi-area lab layout"],
      ["10kBnXz9AIqRHbetP8r7Tn-ezc3P_YHa8", "Client reachability · Ping and traceroute"],
      ["18zZle-ExnV7zjRbB97mkX1JxBPJjGfep", "OSPF with BGP edges · AS 100, 200 and 300"],
    ],
    "bgp-connectivity": [
      ["1LFItP06_vcklH8wnjlkgMuPJ0fX8HsUN", "BGP · Internal and external peers"],
      ["18zZle-ExnV7zjRbB97mkX1JxBPJjGfep", "OSPF with BGP edges · AS 100, 200 and 300"],
    ],
    "static-default-routing": [
      ["1rio9AMdgYuujQ6otSfendcAu8spdghVH", "Static routing · Multiple paths and ping test"],
      ["1xZ7e3dkQmQi_EflYp7gE_MqukW3KOSz8", "GNS3 · Alternate router paths"],
    ],
    "connectivity-troubleshooting": [
      ["10kBnXz9AIqRHbetP8r7Tn-ezc3P_YHa8", "Client reachability · Ping and traceroute"],
      ["1PhwcGLmr3z-IVKFBdtEXNwqtgNB0Sqs7", "Simulated branch · PC1 address and ping"],
      ["1zu8tJ_jeGWL17h7wVkXTYR4EeWhfdhpO", "Simulated branch · PC2 return test"],
      ["1rio9AMdgYuujQ6otSfendcAu8spdghVH", "Static routing · Multiple paths and ping test"],
    ],
    "dhcp-ipam": [
      ["1qh5ytCzyU_ymMAoX_POPlHmZkgdC0-jJ", "IOS · DHCP scope and DNS options"],
      ["1Cde8Lesw78p_HPGM_8ic9cYSiSKgFWD5", "DHCP pool · Two leased addresses"],
      ["1D3qXkZ38uh5bfpdiz908MsJ3nYE_e0OZ", "PC2 · DHCP Discover through ACK"],
      ["1FyWgMwZedPPPdmQggKqFQuul-GDV3fG2", "Wireshark · Client lease and packet details"],
    ],
    "dhcp-implementation": [
      ["1PhwcGLmr3z-IVKFBdtEXNwqtgNB0Sqs7", "Simulated branch · PC1 address and ping"],
      ["1qh5ytCzyU_ymMAoX_POPlHmZkgdC0-jJ", "IOS · DHCP scope and DNS options"],
      ["1hSVjnudJVq8xiiJQcrm6tJEZ7Qoh6rCW", "PC1 · Lease negotiation and ARP"],
      ["1D3qXkZ38uh5bfpdiz908MsJ3nYE_e0OZ", "PC2 · DHCP Discover through ACK"],
      ["1Cde8Lesw78p_HPGM_8ic9cYSiSKgFWD5", "DHCP pool · Two leased addresses"],
    ],
    "wireshark-protocols": [
      ["1LZS4ephjSci1M9IrKTK-pa0a542yrAoA", "Wireshark · DHCP and ARP"],
      ["1FyWgMwZedPPPdmQggKqFQuul-GDV3fG2", "Wireshark · Client lease and packet details"],
      ["1qIqX9GfaFAdRUcTngLkrwFFdl7Od0L--", "GNS3 · LAN traffic in Wireshark"],
      ["16wBe4mdiq6h1-rObz68CbMIHm6xYfVxX", "Router link · Capture point"],
    ],
    "banking-wan-lan": [
      ["1uRZrOMPAGqNVZR0sxMQ04K3EwyPx44KE", "Banking lab · LAN segment"],
      ["1PhwcGLmr3z-IVKFBdtEXNwqtgNB0Sqs7", "Simulated branch · PC1 address and ping"],
      ["1zu8tJ_jeGWL17h7wVkXTYR4EeWhfdhpO", "Simulated branch · PC2 return test"],
    ],
    "campus-network": [
      ["1w6Htkk5zW512iqTgOv_n3f54GOB1jUoL", "Trunk link · VLANs 10 and 20"],
      ["1JdOrgxUAMm6nitsiLewNcxpdmgSeuhII", "Access switch · Two hosts on one subnet"],
    ],
  };
  function mountGallery(id) {
    const list = labPhotos[id];
    if (!list) return;
    const wrapper = document.createElement("section");
    wrapper.className = "captures";
    wrapper.innerHTML =
      '<div class="captureHead"><button class="toggleShots" aria-expanded="true">View Lab Gallery</button><small>Related training · Google Drive</small></div><div class="drivePanel"><a class="shotLink" target="_blank" rel="noopener noreferrer"><img referrerpolicy="no-referrer" alt=""><span>Open original ↗</span></a><div class="shotBar"><button aria-label="Previous image">←</button><div aria-live="polite"></div><button aria-label="Next image">→</button></div></div>';
    const [toggle, prev, next] = wrapper.querySelectorAll("button");
    const link = wrapper.querySelector("a"),
      img = link.querySelector("img"),
      panel = wrapper.querySelector(".drivePanel");
    let pos = 0;
    function show(step) {
      pos = (pos + step + list.length) % list.length;
      const [file, title] = list[pos];
      link.href = "https://drive.google.com/file/d/" + file + "/view";
      img.alt = title;
      img.hidden = false;
      img.onerror = () => {
        img.hidden = true;
      };
      img.src = "https://lh3.googleusercontent.com/d/" + file + "=w1400";
      wrapper.querySelector(".shotBar div").textContent = pos + 1 + " / " + list.length + "  ·  " + title;
    }
    prev.hidden = next.hidden = list.length < 2;
    prev.onclick = () => show(-1);
    next.onclick = () => show(1);
    toggle.onclick = () => {
      panel.hidden = !panel.hidden;
      toggle.setAttribute("aria-expanded", String(!panel.hidden));
    };
    const heading = document.querySelector("#modalBody .studyInner h2");
    if (heading) {
      wrapper.querySelector("button").textContent = heading.closest("#labDetail")
        ? "Lab Gallery"
        : "Project Gallery";
      document.querySelector("#modalBody #atlas").closest(".study").after(wrapper);
    } else document.querySelector("#modalBody").prepend(wrapper);
    show(0);
  }

  function openModal(state) {
    if (!modalState) lastFocus = document.activeElement;
    endGuide();
    modalState = state;
    const { type, item = {} } = state;
    $("#modal").classList.toggle("fullcase", type === "project" || type === "lab");
    $("#modalKicker").textContent =
      type === "lab"
        ? "Hands-on Lab"
        : type === "project"
          ? item.kindLabel || "Project"
          : state.kicker || "Details";
    $("#modalBody").innerHTML =
      type === "plain"
        ? state.html
        : type === "lab"
          ? labModalHTML(item)
          : projectModalHTML(item, state.items);
    const project = projects.find((v) => v.id === item?.id);
    if (type === "lab")
      showLab(item, (idx) => openModal({ type: "project", item: P.networkingProjects[idx], items: ordered }));
    if (type === "project" && project) terminal(project);
    mountGallery(item.id);
    $("#modalBody").scrollTop = 0;
    $("#modalBody")
      .querySelector("[data-modal-back]")
      ?.addEventListener("click", () => {
        closeModal();
        document.getElementById(type === "lab" ? "labs" : "projects")?.scrollIntoView({ behavior: "smooth" });
      });
    const items = state.items || [];
    const idx = items.findIndex((x) => x.id === item?.id);
    const unit = type === "lab" ? "Lab" : "Project";
    $("#modalFoot").innerHTML = `
      <button type="button" id="mPrev" >← Prev ${unit}</button>
      <span style="font-size:11px;color:var(--faint)">${idx >= 0 ? `${idx + 1} / ${items.length}` : ""}</span>
      <button type="button" id="mNext" >Next ${unit} →</button>`;
    if (type === "project") caseFrame(state, idx);
    $("#mPrev")?.addEventListener("click", () => modalStep(-1));
    $("#mNext")?.addEventListener("click", () => modalStep(1));
    $("#modalFoot").hidden = !items.length;
    $("#modalBackdrop").hidden = false;
    document.body.classList.add("modal-open");
    document.querySelectorAll("main,header.mast,footer.end").forEach((el) => (el.inert = true));
    $("#modalClose").focus();
  }
  function modalStep(delta) {
    if (!modalState?.items?.length) return;
    const items = modalState.items;
    const idx = items.findIndex((x) => x.id === modalState.item.id);
    const next = items[(idx + delta + items.length) % items.length];
    if (next) openModal({ ...modalState, item: next });
  }
  function closeModal() {
    endGuide();
    $("#modalBackdrop").hidden = true;
    document.body.classList.remove("modal-open");
    document.querySelectorAll("main,header.mast,footer.end").forEach((el) => (el.inert = false));
    lastFocus?.focus({ preventScroll: true });
    modalState = null;
  }
  function bindModal() {
    $("#modalClose").addEventListener("click", closeModal);
    $("#modalBackdrop").addEventListener("click", (e) => {
      if (e.target === $("#modalBackdrop")) closeModal();
    });
    document.addEventListener("keydown", (e) => {
      if ($("#modalBackdrop").hidden) return;
      if (e.key === "Escape") closeModal();
      if (e.target.closest("#viewport,pre")) return;
      if (e.key === "ArrowLeft") modalStep(-1);
      if (e.key === "ArrowRight") modalStep(1);
    });
  }

  const profile = P.profile,
    network = P.networkingProjects;
  const pick = [0, 1, 2, 3, 4, 5, 6, 7, 8],
    ordered = network;
  const descriptions = [
    "Automated IPv4 address allocation and traced the DHCP lease lifecycle from Discover to ACK in Wireshark.",
    "Segmented users and servers with VLANs, configured trunks and inter-VLAN routing, and tested redundant links with STP and EtherChannel.",
    "Connected three floors through access and distribution switches, then tested inter-VLAN routing and alternate paths with OSPF.",
    "Compared static NAT, dynamic NAT and PAT by following private addresses and ports across the internet edge.",
    "Verified OSPF adjacencies, inspected the link-state database and traced how routes crossed the backbone between areas.",
    "Tested HSRP and VRRP gateway failover and checked how hosts retained their virtual gateway during an outage.",
    "Ran IPv4 and IPv6 side by side and verified neighbour discovery, addressing and end-to-end connectivity.",
    "Established eBGP peering, exchanged prefixes and inspected how the AS path influenced route selection.",
    "Designed a provider core with MPLS labels, separate customer VRFs and selective route sharing for common services.",
    "Linked head-office and branch VLANs across a routed WAN, using DHCP for clients and a default route at the branch.",
    "Plan standard and extended ACLs to separate user, management and server traffic. Check permitted and denied flows at the boundary.",
    "Design a site-to-site tunnel between two gateways. Verify IKE negotiation, encrypted traffic and return connectivity.",
    "Place public web services in a DMZ and define firewall rules for internet, DMZ and internal traffic.",
    "Collect SNMP health metrics and centralise syslog events. Correlate interface changes with alerts in Zabbix.",
    "Use Python and Ansible to validate inventory, review configuration changes and compare device state before and after deployment.",
    "Design controller-managed access points with separate corporate and guest networks. Test roaming and guest isolation.",
    "Plan public and private subnets across two availability zones, including route tables, NAT gateways and security groups.",
    "Classify and mark voice and data traffic. Compare queue behaviour, delay and packet loss under WAN congestion.",
    "Separate voice and data VLANs, trace SIP registration and call setup, then verify RTP delivery and voice priority.",
  ];
  const paths = {
    external: "M5 19L19 5M6 5h13v13",
    down: "M12 3v17m-7-7 7 7 7-7",
    mail: "M2 5h20v14H2z M2 6l10 7L22 6",
    arrow: "M3 12h17m-7-7 7 7-7 7",
  };
  const icon = (k) =>
    '<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"><path d="' +
    paths[k] +
    '"/></svg>';
  document.querySelectorAll("[data-icon]").forEach((el) => (el.innerHTML = icon(el.dataset.icon)));
  document.querySelectorAll(".resume").forEach((a) => (a.href = profile.resume.file));
  $("#resumeFile").href = profile.resume.file;
  $("#compose").href = "mailto:" + profile.email;
  $("#linkedin").href = profile.linkedin;
  $("#copyMail").onclick = async (e) => {
    let b = e.currentTarget;
    try {
      await navigator.clipboard.writeText(profile.email);
      b.textContent = "Copied";
    } catch {
      let t = document.createElement("textarea");
      t.value = profile.email;
      document.body.append(t);
      t.select();
      b.textContent = document.execCommand("copy") ? "Copied ✓" : "Select email to copy";
      t.remove();
    }
    setTimeout(() => (b.textContent = "Copy"), 2400);
  };
  const art = $("#fabric"),
    trigger = $("#switchRoute");
  trigger.onclick = () => {
    const backup = art.classList.toggle("failover");
    trigger.textContent = backup ? "Restore link" : "Test failover";
    trigger.setAttribute("aria-pressed", backup);
    $("#state").textContent = backup ? "Backup route active" : "Primary route active";
  };
  function motion(paused) {
    art.classList.toggle("still", paused);
    document.getElementById("home").classList.toggle("paused", paused);
    $("#pauseSim").textContent = paused ? "▶" : "Ⅱ";
    $("#pauseSim").setAttribute("aria-label", paused ? "Play animation" : "Pause animation");
  }
  motion(matchMedia("(prefers-reduced-motion: reduce)").matches);
  $("#pauseSim").onclick = () => motion(!art.classList.contains("still"));
  const menu = $("#hamburger"),
    navigation = $("#navigation");
  menu.onclick = () => menu.setAttribute("aria-expanded", navigation.classList.toggle("shown"));
  navigation.onclick = () => {
    navigation.classList.remove("shown");
    menu.setAttribute("aria-expanded", false);
  };
  function miniature(i) {
    const palette = ["#60e7d5", "#89baff", "#c4a4ff", "#ffba79"];
    const line = (path, c = 0, dash = "") =>
      '<path d="' +
      path +
      '" stroke="' +
      palette[c] +
      '" stroke-width="2" fill="none" stroke-linejoin="round" stroke-dasharray="' +
      dash +
      '"/>';
    const text = (x, y, t, c = 0, size = 11) =>
      '<text x="' +
      x +
      '" y="' +
      y +
      '" text-anchor="middle" font-family="Jet, monospace" font-size="' +
      size +
      '" fill="' +
      palette[c] +
      '">' +
      t +
      "</text>";
    const box = (x, y, w, h, c = 0) =>
      '<rect x="' +
      x +
      '" y="' +
      y +
      '" width="' +
      w +
      '" height="' +
      h +
      '" rx="8" fill="' +
      palette[c] +
      '" fill-opacity=".065" stroke="' +
      palette[c] +
      '" stroke-opacity=".55"/>';
    const router = (x, y, c = 0) =>
      '<g transform="translate(' +
      x +
      " " +
      y +
      ')"><circle r="17" stroke="' +
      palette[c] +
      '" stroke-width="1.6" fill="#102541"/>' +
      line("M-10 0H10M0 -10V10M-6 -4L-10 0 -6 4M6 -4L10 0 6 4M-4 -6L0 -10 4 -6M-4 6L0 10 4 6", c) +
      "</g>";
    const sw = (x, y, c = 0) =>
      '<g transform="translate(' +
      x +
      " " +
      y +
      ')"><rect x="-29" y="-12" width="58" height="24" rx="4" fill="#102541" stroke="' +
      palette[c] +
      '"/>' +
      line("M-20 0h40", c, "4 3") +
      "</g>";
    const arrow = (a, b, y, c) =>
      line("M" + a + " " + y + "H" + b + "l" + (a < b ? -6 : 6) + " -4", c) +
      line("M" + b + " " + y + "l" + (a < b ? -6 : 6) + " 4", c);
    const panel = (x, y, w, t, c) => box(x, y, w, 28, c) + text(x + w / 2, y + 18, t, c);
    let art = "";
    switch (i) {
      case 0:
        art = text(57, 23, "CLIENT") + text(301, 23, "DHCP", 1) + line("M57 33V145M301 33V145", 1, "3 5");
        ["Discover", "Offer", "Request", "ACK"].forEach((t, j) => {
          const y = 52 + j * 30;
          art += arrow(j % 2 ? 301 : 57, j % 2 ? 57 : 301, y, j % 2) + text(180, y - 5, t, j % 2);
        });
        break;
      case 1:
        art =
          panel(18, 22, 88, "VLAN 10", 1) +
          panel(254, 22, 88, "VLAN 20", 2) +
          line("M62 50V95M298 50V95", 1) +
          line("M91 90H269M91 100H269") +
          sw(62, 95, 1) +
          sw(298, 95, 2) +
          text(180, 77, "LACP · Po1") +
          text(180, 132, "802.1Q trunk", 1);
        break;
      case 2:
        art = text(180, 17, "DISTRIBUTION", 1) + line("M111 46H249", 1);
        [60, 180, 300].forEach((x, j) => {
          art +=
            line("M111 46L" + x + " 108L249 46", j) + sw(x, 108, j) + text(x, 140, "Floor " + (j + 1), j);
        });
        art += router(111, 46, 1) + router(249, 46, 1);
        break;
      case 3:
        art =
          panel(9, 28, 117, "192.168.10.10", 1) +
          panel(9, 101, 117, "192.168.10.11", 1) +
          line("M126 42L180 79 126 115M180 79H233") +
          router(180, 79) +
          panel(233, 65, 120, "203.0.113.1", 0) +
          text(180, 122, "PAT");
        break;
      case 4:
        art =
          box(12, 22, 104, 112, 1) +
          box(120, 22, 120, 112, 0) +
          box(244, 22, 104, 112, 2) +
          text(64, 44, "AREA 1", 1) +
          text(180, 44, "AREA 0") +
          text(296, 44, "AREA 2", 2) +
          line("M54 84H306") +
          line("M143 84V111H217V84", 1, "4 4") +
          router(54, 84, 1) +
          router(143, 84) +
          router(217, 84) +
          router(306, 84, 2);
        break;
      case 5:
        art =
          text(180, 22, "VIRTUAL IP · 192.168.10.254", 1) +
          line("M74 64L180 122", 0) +
          line("M286 64L180 122", 2, "4 4") +
          router(74, 64) +
          router(286, 64, 2) +
          sw(180, 122, 1) +
          text(65, 109, "Active") +
          text(295, 109, "Standby", 2);
        break;
      case 6:
        art =
          line("M60 79V47H300V79", 0) +
          line("M60 79V111H300V79", 2) +
          router(60, 79) +
          router(300, 79, 2) +
          text(180, 35, "IPv4 · 10.0.0.0/30") +
          text(180, 135, "IPv6 · 2001:db8:12::/64", 2);
        break;
      case 7:
        art =
          box(12, 26, 102, 108, 1) +
          box(246, 26, 102, 108, 3) +
          text(63, 50, "AS 65001", 1) +
          text(297, 50, "AS 65002", 3) +
          arrow(84, 276, 81, 1) +
          arrow(276, 84, 99, 3) +
          router(63, 90, 1) +
          router(297, 90, 3) +
          text(180, 66, "eBGP", 0);
        break;
      case 8:
        art = box(84, 20, 192, 117, 2) + text(180, 41, "MPLS CORE", 2) + line("M37 81H323", 1);
        ["CE1", "PE1", "P", "PE2", "CE2"].forEach((t, j) => {
          art += router(36 + j * 72, 81, j === 0 || j === 4 ? 0 : 2) + text(36 + j * 72, 120, t, 1);
        });
        break;
      case 9:
        art =
          box(14, 25, 94, 115, 0) +
          box(252, 25, 94, 115, 1) +
          text(61, 48, "HQ") +
          text(299, 48, "BRANCH", 1) +
          line("M62 115V79H299V115", 0) +
          router(62, 79) +
          router(299, 79, 1) +
          sw(62, 116) +
          sw(299, 116, 1) +
          panel(136, 65, 88, "WAN", 2);
        break;
      default: {
        const [layout, ...steps] = atlas[network[i].id];
        const cols = layout.split("|");
        const nodes = cols.flatMap((col, k) =>
          col
            .split(",")
            .map((name, j, group) => ({
              x: 23 + (314 * k) / (cols.length - 1),
              y: 80 + (j - (group.length - 1) / 2) * 34,
            })),
        );
        const edges = new Set();
        for (const row of steps)
          for (const route of row.split(":")[1].trim().split(",")) {
            for (let j = 1; j < route.length; j++) edges.add([route[j - 1], route[j]].sort().join(""));
          }
        art = text(
          180,
          20,
          [
            "ACL boundary",
            "Site-to-site tunnel",
            "Firewall zones",
            "Telemetry",
            "Inventory workflow",
            "Controller & access points",
            "Two availability zones",
            "WAN queues",
            "Voice & data",
          ][i - 10],
          1,
        );
        for (const pair of edges) {
          const [u, v] = [...pair].map((x) => nodes[x.charCodeAt(0) - 65]);
          art += line("M" + u.x + " " + u.y + " L" + v.x + " " + v.y, 1);
        }
        nodes.forEach(
          ({ x, y }, j) =>
            (art +=
              '<circle cx="' +
              x +
              '" cy="' +
              y +
              '" r="8" fill="#102542" stroke="' +
              palette[j % 3] +
              '" stroke-width="2"/>'),
        );
        art += text(
          180,
          147,
          steps
            .map((s) => s.split(":")[0])
            .slice(0, 3)
            .join(" · "),
          0,
          10,
        );
      }
    }
    return '<svg class="mini" viewBox="0 0 360 160" aria-hidden="true">' + art + "</svg>";
  }

  const categories = [
    "Network Services",
    "Switching",
    "Campus Design",
    "NAT / PAT",
    "Dynamic Routing",
    "High Availability",
    "IPv6",
    "BGP",
    "MPLS / VPN",
    "Enterprise",
    "ACL Security",
    "IPsec VPN",
    "Firewall / DMZ",
    "Monitoring",
    "Automation",
    "Wireless",
    "AWS Cloud",
    "QoS",
    "VoIP",
  ];
  const symbols = [3, 2, 0, 1, 1, 2, 0, 1, 2, 3, 3, 1, 2, 0, 3, 0, 2, 1, 0];
  function card(i) {
    const p = network[i],
      tags = p.technologies.slice(0, 4);
    const level = P.networkingLevels.find((l) => l.level === p.level)?.name;
    const planned = p.status === "planned";
    const mark =
      '<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.6"><path d="' +
      [
        "M9 2h6v6H9zM12 8v5M5 16v-3h14v3M2 16h6v6H2zM16 16h6v6h-6z",
        "M4 7h16m-4-4 4 4-4 4M20 17H4m4-4-4 4 4 4",
        "M2 7l10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5",
        "M3 3h18v7H3zM3 14h18v7H3zM6 6h2M6 17h2",
      ][symbols[i]] +
      '"/></svg>';
    return (
      '<button class="caseCard" data-project="' +
      p.id +
      '"><span class="caseTop">' +
      mark +
      "<small>" +
      categories[i] +
      '</small></span><strong class="caseName">' +
      esc(p.title) +
      '</strong><span class="caseText">' +
      esc(descriptions[i]) +
      '</span><span class="caseTags">' +
      tags.map((t) => "<span>" + esc(t) + "</span>").join("") +
      '</span><span class="illustration">' +
      miniature(i) +
      '</span><span class="caseLevel' +
      (planned ? " practice" : "") +
      '">' +
      (planned ? "Planned · Networking Project" : "Completed · Level " + p.level + " · " + esc(level)) +
      '</span><span class="caseLink">View Details ↗ </span></button>'
    );
  }
  $("#featured").innerHTML = pick.map(card).join("");
  $("#remaining").innerHTML = [9].map(card).join("");
  $("#plannedList").innerHTML = network.map((p, i) => (p.status === "planned" ? card(i) : "")).join("");
  const labTitles = [
    "Static and default routes",
    "OSPF neighbour states",
    "EIGRP route selection",
    "VLANs and trunking",
    "EtherChannel and STP",
    "DHCP lease lifecycle",
    "DNS resolution",
    "Troubleshooting a lost connection",
    "ARP and ICMP in Wireshark",
    "Lab device inventory",
    "Windows event analysis",
    "Security log review",
  ];
  const labOrder = [7, 8, 1, 3, 5, 0, 2, 4, 6, 9, 10, 11];
  function labRow(i) {
    const x = P.labs[i],
      done = x.status === "completed";
    const mark = [
      "route",
      "network",
      "route",
      "layers",
      "link",
      "server",
      "globe",
      "radar",
      "wave",
      "monitor",
      "log",
      "shield",
    ][i];
    return (
      '<button class="labTile" data-lab="' +
      x.id +
      '"><span class="caseTop">' +
      symbol(mark, 20) +
      "<small>" +
      esc(x.category) +
      '</small></span><strong class="caseName">' +
      esc(labTitles[i]) +
      '</strong><span class="caseText">' +
      esc(x.objective) +
      '</span><span class="caseTags">' +
      x.tools.map((t) => "<span>" + esc(t) + "</span>").join("") +
      '</span><span class="caseLevel ' +
      (done ? "" : "practice") +
      '">' +
      (done ? "Completed" : "Practising") +
      " · " +
      x.points.length +
      ' activities</span><span class="caseLink">View Lab Details ↗</span></button>'
    );
  }
  $("#courseList").innerHTML = [3, 0, 1, 2, 5]
    .map((i) => {
      const c = window.CERTIFICATES[i];
      return (
        '<div><img width="54" height="34" loading="lazy" src="' +
        esc(c.logo) +
        '" alt=""><span>' +
        esc(c.title) +
        "</span><small>" +
        esc(c.issuer) +
        "</small>" +
        (c.verifyUrl
          ? '<a href="' + esc(c.verifyUrl) + '" target="_blank" rel="noopener">View badge ↗</a>'
          : "") +
        "</div>"
      );
    })
    .join("");
  $("#main").addEventListener("click", (e) => {
    const t = e.target.closest("[data-project],[data-lab]");
    if (!t) return;
    const isLab = !!t.dataset.lab,
      items = isLab ? labOrder.map((i) => P.labs[i]) : ordered;
    const item = items.find((x) => x.id === (t.dataset.lab || t.dataset.project));
    if (item) openModal({ type: isLab ? "lab" : "project", items, item });
  });
  const domains = [
    [
      "Networking Fundamentals",
      "M12 2a10 10 0 1 0 0 20 10 10 0 1 0 0-20M2 12h20M12 2Q3 12 12 22Q21 12 12 2",
      "OSI Model|TCP/IP|IPv4 & IPv6|Subnetting|LAN/WAN",
    ],
    [
      "Routing",
      "M4 7h16m-4-4 4 4-4 4M20 17H4m4-4-4 4 4 4",
      "Static Routing|Default Routing|OSPF|Multi-Area OSPF|EIGRP & BGP basics",
    ],
    [
      "Switching",
      "M2 7l10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5",
      "VLANs|Trunking|Inter-VLAN Routing|STP/RSTP|EtherChannel|LACP / PAgP",
    ],
    [
      "Core Network Services",
      "M3 3h18v7H3zM3 14h18v7H3zM6 6h2M6 17h2",
      "DNS|DHCP|NAT / PAT|ARP|ICMP|HSRP / VRRP",
    ],
    [
      "Tools & troubleshooting",
      "M3 3h18v18H3zM6 8l4 4-4 4m7 0h5",
      "GNS3|Cisco Packet Tracer|Wireshark|Ping & traceroute|Splunk|Sysmon",
    ],
    ["Operating Systems", "M3 3h18v14H3zM12 17v4M7 21h10", "Windows|Linux|Cisco IOS"],
  ];
  const shapes = {
    network: "M9 2h6v6H9zM12 8v5M5 16v-3h14v3M2 16h6v6H2zM16 16h6v6h-6z",
    route:
      "M7 5h10a3.5 3.5 0 0 1 0 7H7a3.5 3.5 0 0 0 0 7h10M7 5a2 2 0 1 1-4 0 2 2 0 1 1 4 0M21 19a2 2 0 1 1-4 0 2 2 0 1 1 4 0",
    layers: domains[2][1],
    server: domains[3][1],
    monitor: domains[5][1],
    globe: domains[0][1],
    arrows: domains[1][1],
    terminal: "M4 6l6 6-6 6m9 0h8",
    turn: "M5 3v9a3 3 0 0 0 3 3h12m-5-5 5 5-5 5",
    grid: "M3 3h18v18H3zM12 3v18M3 12h18",
    branch: "M6 3v18M6 14q11 0 11-8M14 3h6v4h-6z",
    link: "M10 7H7a5 5 0 0 0 0 10h3M14 7h3a5 5 0 0 1 0 10h-3M7 12h10",
    wave: "M2 12h5l3-9 4 18 3-9h5",
    shield: "M12 2 4 5v7q0 6 8 10 8-4 8-10V5Z",
    log: "M5 2h10l4 4v16H5zM8 10h8m-8 4h8m-8 4h5",
    radar: "M12 2a10 10 0 1 0 10 10M12 7a5 5 0 1 0 5 5M12 12 21 3",
    windows: "M3 4l8-1v8H3zM14 3l7-1v9h-7zM3 14h8v7l-8-1zM14 14h7v8l-7-1z",
  };
  const symbol = (name, size = 16) =>
    '<svg aria-hidden="true" width="' +
    size +
    '" height="' +
    size +
    '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.7"><path d="' +
    shapes[name] +
    '"/></svg>';
  Object.assign(shapes, {
    buildings: "M2 21V9h6v12M8 21V3h10v18M18 13h4v8H2M11 7h4m-4 4h4m-4 4h4m-4 4h4",
    ospf: "M6 12l5-6m-4 7 10-2m-3 7 4-5M6 13a2 2 0 1 1-4 0 2 2 0 1 1 4 0M14 5a2 2 0 1 1-4 0 2 2 0 1 1 4 0M22 11a2 2 0 1 1-4 0 2 2 0 1 1 4 0M15 19a2 2 0 1 1-4 0 2 2 0 1 1 4 0",
    bolt: "M14 2 4 14h7l-1 8 10-12h-7z",
    trunk: "M6 7v14M6 10l8 7M9 5a3 3 0 1 1-6 0 3 3 0 1 1 6 0M20 18a3 3 0 1 1-6 0 3 3 0 1 1 6 0",
    fin: "M2 3h20v18H2zM3 16h4q2-9 11-10-5 5-1 10h5",
    port: "M3 5h18v13h-5v3H8v-3H3zM7 6v5m3-5v5m4-5v5m3-5v5",
    eye: "M1 12Q12 0 23 12 12 24 1 12ZM16 12a4 4 0 1 1-8 0 4 4 0 1 1 8 0",
    dhcp: "M3 9V3h18v6H3zM12 9v5M4 18v-4h16v4M2 18h4v3H2zM18 18h4v3h-4zM6 6h3",
  });
  domains[0][2] = "OSI Model|TCP/IP|IPv4 Addressing|IPv6|Subnetting|LAN/WAN";
  domains[1][2] = "Static Routing|Default Routing|OSPF|Multi-Area OSPF|Basic EIGRP and BGP concepts";
  domains[4][0] = "Tools";
  domains[4][2] = "GNS3|Cisco Packet Tracer|Wireshark|Nmap|Splunk|Sysmon|Ping & traceroute";
  domains[5][2] = "Windows|Linux|RHEL fundamentals|Cisco IOS";
  const marks = [
    "layers arrows network globe grid buildings",
    "turn turn ospf ospf bolt",
    "layers trunk route branch link link",
    "globe dhcp arrows port radar shield",
    "desktop cisco fin eye splunk windows radar",
    "windows penguin penguin server",
  ];
  const special = {
    desktop: "🖥️",
    penguin: "🐧",
    windows:
      '<svg viewBox="0 0 18 18" fill="currentColor"><path d="M1 1h7v7H1zM10 1h7v7h-7zM1 10h7v7H1zM10 10h7v7h-7z"/></svg>',
    cisco:
      '<svg viewBox="0 0 32 22"><path stroke="currentColor" stroke-width="2" d="M2 7v4M6 4v7M10 1v11M14 5v6M18 5v6M22 1v11M26 4v7M30 7v4"/><text x="16" y="21" fill="currentColor" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="9">CISCO</text></svg>',
    splunk:
      '<svg viewBox="0 0 42 20"><text x="0" y="15" fill="currentColor" font-family="Arial" font-weight="bold" font-size="11">splunk&gt;</text></svg>',
  };
  function skillIcon(key) {
    const tone = ["turn", "bolt", "trunk", "route", "ospf", "arrows"].includes(key)
      ? "orange"
      : ["terminal", "globe", "dhcp", "port"].includes(key)
        ? "purple"
        : key === "radar"
          ? "green"
          : "cyan";
    return (
      '<i class="glyph ' + tone + " " + key + '" aria-hidden="true">' + (special[key] || symbol(key)) + "</i>"
    );
  }
  $(".domains").innerHTML = domains
    .map(
      ([title, path, terms], i) =>
        "<div>" +
        skillIcon(["network", "route", "layers", "server", "terminal", "monitor"][i]) +
        "<h3>" +
        title +
        "</h3><div>" +
        terms
          .split("|")
          .map((t, j) => "<span>" + skillIcon(marks[i].split(" ")[j]) + t + "</span>")
          .join("") +
        "</div></div>",
    )
    .join("");

  $("#labList").innerHTML = labOrder.slice(0, 6).map(labRow).join("");
  $("#otherLabs").innerHTML = labOrder.slice(6).map(labRow).join("");

  const anchors = [...navigation.querySelectorAll("a")];
  const sections = anchors.map((a) => $(a.hash));
  let currentLink, navFrame;
  function updateCurrent() {
    const bottom = scrollY + innerHeight >= document.documentElement.scrollHeight - 3;
    const line = Math.max(100, Math.min(320, innerHeight * 0.36));
    const active = bottom
      ? anchors.at(-1)
      : anchors[sections.findLastIndex((s) => s.getBoundingClientRect().top <= line)] || anchors[0];
    if (active !== currentLink) {
      currentLink?.removeAttribute("aria-current");
      active.setAttribute("aria-current", "location");
      currentLink = active;
    }
    if (!navigation.offsetWidth) return;
    const { left, top } = navigation.getBoundingClientRect(),
      r = active.getBoundingClientRect();
    const values = [
      r.left - left + navigation.scrollLeft,
      r.top - top + navigation.scrollTop,
      r.width,
      r.height,
    ];
    ["--pill-x", "--pill-y", "--pill-w", "--pill-h"].forEach((key, i) => {
      const val = values[i] + "px";
      if (navigation.style.getPropertyValue(key) !== val) navigation.style.setProperty(key, val);
    });
  }
  function queueNav() {
    if (navFrame) return;
    navFrame = requestAnimationFrame(() => {
      navFrame = 0;
      updateCurrent();
    });
  }
  updateCurrent();
  addEventListener("scroll", queueNav, { passive: true });
  addEventListener("resize", queueNav);
  document.fonts.ready.then(queueNav);
  const navObserver = new ResizeObserver(queueNav);
  [navigation, ...anchors, ...sections].forEach((el) => navObserver.observe(el));
  new MutationObserver(updateCurrent).observe(navigation, { attributes: true, attributeFilter: ["class"] });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && navigation.classList.contains("shown")) {
      navigation.onclick();
      menu.focus();
    }
  });
  document.addEventListener("click", (e) => {
    if (!e.target.closest(".mast")) navigation.onclick();
  });

  bindModal();
})();

// One viewport-sized layer keeps the same network behind each section.
function networkSky() {
  const canvas = document.querySelector("#networkSky"),
    ctx = canvas.getContext("2d");
  let w,
    h,
    nodes = [],
    edges = [],
    frame,
    last = 0,
    phase = 0;
  function resize() {
    w = innerWidth;
    h = innerHeight;
    const scale = Math.min(devicePixelRatio, 1.6);
    canvas.width = Math.round(w * scale);
    canvas.height = Math.round(h * scale);
    ctx.setTransform(scale, 0, 0, scale, 0, 0);
    let seed = 351;
    function rand() {
      seed = (seed * 16807) % 2147483647;
      return seed / 2147483647;
    }
    const size = w < 640 ? 115 : 176;
    nodes = [];
    edges = [];
    for (let x = -size / 2; x < w + size / 2; x += size)
      for (let y = -size / 2; y < h + size / 2; y += size) {
        nodes.push({
          x: x + rand() * size,
          y: y + rand() * size,
          p: rand() * 6.28,
          r: rand(),
          depth: rand(),
        });
      }
    nodes.forEach((a, i) =>
      nodes.slice(i + 1).forEach((b) => {
        const d = Math.hypot(a.x - b.x, a.y - b.y);
        if (d < size * 1.51 && rand() > 0.17) edges.push([a, b, 0.11 + 0.24 * (1 - d / (size * 1.51))]);
      }),
    );
    draw();
  }
  function draw() {
    ctx.clearRect(0, 0, w, h);
    for (const n of nodes) {
      n.u = n.x + 16 * Math.cos(phase + n.p);
      n.v = n.y + 20 * Math.sin(phase * 0.78 + n.p * 2);
    }
    ctx.lineWidth = 1;
    for (const [a, b, alpha] of edges) {
      ctx.strokeStyle = "rgba(56,139,196," + alpha * (0.37 + 0.65 * a.depth) + ")";
      ctx.beginPath();
      ctx.moveTo(a.u, a.v);
      ctx.lineTo(b.u, b.v);
      ctx.stroke();
    }
    for (const n of nodes) {
      const hot = n.r > 0.85;
      ctx.shadowBlur = hot ? 9 : 0;
      ctx.shadowColor = "#1ce6ff";
      ctx.fillStyle = hot ? "#63e9ffd9" : n.depth > 0.55 ? "#649ac5a6" : "#3583a288";
      ctx.beginPath();
      ctx.arc(n.u, n.v, hot ? 2.6 : 1 + n.depth, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.shadowBlur = 0;
  }
  function loop(t) {
    if (t - last > 40) {
      phase += Math.min(80, t - last) * 0.00024;
      last = t;
      draw();
    }
    frame = requestAnimationFrame(loop);
  }
  function sync() {
    cancelAnimationFrame(frame);
    if (!document.hidden && !document.querySelector("#home").classList.contains("paused"))
      frame = requestAnimationFrame(loop);
  }
  resize();
  sync();
  addEventListener("resize", resize);
  document.addEventListener("visibilitychange", sync);
  new MutationObserver(sync).observe(document.querySelector("#home"), {
    attributes: true,
    attributeFilter: ["class"],
  });
}
networkSky();

function animateHero() {
  const canvas = document.querySelector("#heroNet"),
    ctx = canvas.getContext("2d"),
    video = document.querySelector("#networkFilm"),
    control = document.querySelector("#skyPause"),
    theme = document.querySelector("#themeSwitch");
  let particles = [],
    frame,
    visible = true,
    paused = matchMedia("(prefers-reduced-motion: reduce)").matches;
  class Particle {
    constructor() {
      this.x = Math.random() * canvas.width;
      this.y = Math.random() * canvas.height;
      this.size = Math.random() * 2 + 1;
      this.speedX = (Math.random() - 0.5) * 0.5;
      this.speedY = (Math.random() - 0.5) * 0.5;
      this.opacity = Math.random() * 0.5 + 0.2;
    }

    update() {
      this.x += this.speedX;
      this.y += this.speedY;

      if (this.x < 0 || this.x > canvas.width) this.speedX *= -1;
      if (this.y < 0 || this.y > canvas.height) this.speedY *= -1;
    }

    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(59, 130, 246, ${this.opacity})`;
      ctx.fill();
    }
  }

  const resizeCanvas = () => {
    canvas.width = canvas.clientWidth;
    canvas.height = canvas.clientHeight;
    initParticles();
  };

  const initParticles = () => {
    particles = [];
    const numParticles = Math.floor((canvas.width * canvas.height) / 15000);
    for (let i = 0; i < numParticles; i++) {
      particles.push(new Particle());
    }
  };

  const drawConnections = () => {
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance < 120) {
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(59, 130, 246, ${0.1 * (1 - distance / 120)})`;
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      }
    }
  };

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach((p) => {
      p.update();
      p.draw();
    });
    drawConnections();
  }
  function loop() {
    draw();
    frame = requestAnimationFrame(loop);
  }
  function sync() {
    cancelAnimationFrame(frame);
    control.textContent = paused ? "▶" : "Ⅱ";
    control.setAttribute("aria-label", (paused ? "Play" : "Pause") + " background animation");
    if (paused || !visible || document.hidden) {
      video.pause();
      return;
    }
    video.muted = true;
    video.play().catch(() => {});
    loop();
  }
  function setTheme(light) {
    document.documentElement.classList.toggle("day", light);
    theme.title = light ? "Switch to dark theme" : "Switch to light theme";
    theme.setAttribute("aria-label", theme.title);
  }
  let light = false;
  try {
    light = localStorage.getItem("portfolio-theme") === "light";
  } catch {}
  setTheme(light);
  theme.onclick = () => {
    light = !light;
    setTheme(light);
    try {
      localStorage.setItem("portfolio-theme", light ? "light" : "dark");
    } catch {}
  };
  control.onclick = () => {
    paused = !paused;
    sync();
  };
  new ResizeObserver(() => {
    resizeCanvas();
    draw();
  }).observe(canvas);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    sync();
  }).observe(canvas);
  document.addEventListener("visibilitychange", sync);
  resizeCanvas();
  draw();
  sync();
}
animateHero();

for (const group of document.querySelectorAll("details.other")) {
  group.addEventListener("toggle", () => {
    if (!group.open) return;
    const first = group.querySelector("button");
    first.focus({ preventScroll: true });
    first.scrollIntoView({
      block: "nearest",
      behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
    });
  });
}
