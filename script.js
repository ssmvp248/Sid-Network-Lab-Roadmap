const stages = [
    {
        title: "Networking Fundamentals",
        level: "beginner",
        topics: [
            "What is a Computer Network?", "LAN, WAN, MAN, PAN",
            "Client and Server", "Peer-to-Peer vs Client-Server",
            "Network Types and Architectures", "Network Topologies",
            "Internet vs Intranet vs Extranet", "Bandwidth, Throughput and Latency"
        ]
    },
    {
        title: "Number Systems",
        level: "beginner",
        topics: [
            "Binary Number System", "Decimal Number System",
            "Hexadecimal Number System", "Binary to Decimal Conversion",
            "Decimal to Binary Conversion", "Binary to Hexadecimal",
            "Bit, Byte and Octet", "Binary Arithmetic Basics"
        ]
    },
    {
        title: "OSI & TCP/IP Models",
        level: "beginner",
        topics: [
            "OSI 7 Layers", "TCP/IP Model", "Encapsulation and Decapsulation",
            "Data Units: Bits, Frames, Packets, Segments",
            "Protocols at Each Layer", "How Data Travels Across Networks",
            "Headers and Trailers"
        ]
    },
    {
        title: "Physical Layer & Ethernet",
        level: "beginner",
        topics: [
            "Cat5e, Cat6 and Cat6a", "Fiber Optic Cables",
            "Single-Mode vs Multimode Fiber", "RJ45 Connectors",
            "Fiber Connectors", "UTP vs STP", "Ethernet Standards",
            "Ethernet Frames", "Duplex and Speed", "Physical Network Interfaces"
        ]
    },
    {
        title: "Network Devices & Switching",
        level: "beginner",
        topics: [
            "Router", "Switch", "Hub", "Bridge", "Repeater",
            "Access Point", "Firewall", "MAC Address", "Switch Operation",
            "MAC Address Table", "ARP Basics"
        ]
    },
    {
        title: "Advanced Switching",
        level: "intermediate",
        topics: [
            "VLAN Configuration", "Access Ports", "Trunk Ports",
            "802.1Q Tagging", "Native VLAN", "Inter-VLAN Routing",
            "STP", "RSTP", "EtherChannel", "LACP and PAgP", "Port Security"
        ]
    },
    {
        title: "IPv4 Addressing",
        level: "beginner",
        topics: [
            "What is an IP Address?", "IPv4 Structure",
            "Network vs Host Portion", "Public vs Private IP",
            "Static vs Dynamic IP", "Loopback Address", "APIPA Address",
            "Subnet Masks", "Default Gateway"
        ]
    },
    {
        title: "Subnetting",
        level: "intermediate",
        topics: [
            "CIDR Notation", "/8, /16, /24", "/25, /26, /27, /28",
            "Network Address", "Broadcast Address", "Usable Host Range",
            "Host Calculation", "VLSM", "FLSM", "Subnetting Practice"
        ]
    },
    {
        title: "IPv6 Addressing",
        level: "intermediate",
        topics: [
            "IPv6 Structure", "128-bit Addressing", "IPv6 Address Types",
            "Global Unicast", "Link-Local", "Unique Local", "Multicast",
            "IPv6 Subnetting Basics", "SLAAC", "DHCPv6",
            "Neighbor Discovery Protocol"
        ]
    },
    {
        title: "Routing",
        level: "intermediate",
        topics: [
            "How Routers Work", "Routing Tables",
            "Default Gateway and Default Routes", "Static Routing",
            "Dynamic Routing", "Administrative Distance", "Metric",
            "RIP Basics", "OSPF", "EIGRP Concepts", "BGP Basics"
        ]
    },
    {
        title: "Transport Layer",
        level: "intermediate",
        topics: [
            "TCP", "UDP", "TCP 3-Way Handshake",
            "TCP Connection Termination", "Port Numbers", "Well-Known Ports",
            "Flow Control", "Error Recovery", "TCP vs UDP"
        ]
    },
    {
        title: "Network Services & Protocols",
        level: "intermediate",
        topics: [
            "DHCP", "DNS", "NAT and PAT", "NTP", "SNMP",
            "HTTP and HTTPS", "FTP and SFTP", "SSH and Telnet",
            "SMTP, POP3 and IMAP", "Syslog", "ICMP"
        ]
    },
    {
        title: "Wireless Networking",
        level: "intermediate",
        topics: [
            "Wireless Networking Fundamentals", "Wi-Fi Standards: 802.11",
            "2.4 GHz, 5 GHz and 6 GHz", "Wireless Channels",
            "Channel Interference", "SSID and BSSID",
            "Access Point Configuration", "WPA2 and WPA3",
            "Wireless Roaming", "Wireless Troubleshooting"
        ]
    },
    {
        title: "WAN Technologies",
        level: "intermediate",
        topics: [
            "WAN Fundamentals", "Leased Lines", "MPLS", "Metro Ethernet",
            "Broadband Connections", "DSL and Cable Internet", "Fiber Internet",
            "Point-to-Point Connections", "Site-to-Site VPN", "SD-WAN Fundamentals"
        ]
    },
    {
        title: "Network Security",
        level: "advanced",
        topics: [
            "Network Security Fundamentals", "Firewalls",
            "Access Control Lists (ACLs)", "VPN Technologies",
            "IPsec and SSL/TLS VPN", "IDS and IPS", "AAA",
            "802.1X and NAC", "Network Segmentation", "WPA Security",
            "Common Network Attacks", "Zero Trust Fundamentals"
        ]
    },
    {
        title: "Network Availability & Performance",
        level: "advanced",
        topics: [
            "High Availability", "Network Redundancy", "HSRP and VRRP",
            "Load Balancing", "Link Failover", "QoS",
            "Traffic Prioritization", "Jitter, Packet Loss and Latency",
            "Network Capacity Planning"
        ]
    },
    {
        title: "Network Troubleshooting",
        level: "intermediate",
        topics: [
            "Troubleshooting Methodology", "Ping", "Traceroute / Tracert",
            "Ipconfig / Ifconfig", "Nslookup / Dig", "Netstat",
            "ARP Commands", "Wireshark", "tcpdump", "Packet Analysis",
            "Common Network Problems"
        ]
    },
    {
        title: "Network Monitoring & Management",
        level: "advanced",
        topics: [
            "SNMP Monitoring", "Syslog Management",
            "Network Performance Monitoring", "Bandwidth Monitoring",
            "Interface Monitoring", "Network Logs", "Configuration Backups",
            "Network Documentation", "PRTG and Zabbix",
            "Alerting and Incident Management"
        ]
    },
    {
        title: "Virtualization & Cloud Networking",
        level: "advanced",
        topics: [
            "Virtual Machines", "Virtual Switches", "Virtual Network Adapters",
            "Hypervisors", "VLAN vs VXLAN", "Cloud Networking Fundamentals",
            "Virtual Private Cloud (VPC)", "Cloud Subnets and Routing",
            "Cloud Security Groups", "Hybrid Networking",
            "Network Functions Virtualization"
        ]
    },
    {
        title: "Network Automation & Programmability",
        level: "advanced",
        topics: [
            "Linux Networking Basics", "Python Fundamentals", "JSON and YAML",
            "REST APIs", "HTTP Methods", "NETCONF and RESTCONF",
            "SSH Automation", "Netmiko", "Ansible", "Git and Version Control",
            "Cisco DevNet"
        ]
    },
    {
        title: "Enterprise Network Architecture",
        level: "advanced",
        topics: [
            "Network Design Principles", "Hierarchical Network Design",
            "Core, Distribution and Access Layers", "Campus Network Design",
            "Data Center Networking", "Spine-Leaf Architecture",
            "Network Segmentation Design", "IP Address Planning",
            "Scalability and Redundancy", "Disaster Recovery Planning"
        ]
    },
    {
        title: "Modern Networking & SDN",
        level: "advanced",
        topics: [
            "Software-Defined Networking", "Control Plane vs Data Plane",
            "Network Controllers", "OpenFlow Fundamentals", "Network Overlays",
            "VXLAN and EVPN Concepts", "Network Slicing Fundamentals",
            "Intent-Based Networking", "Network Observability",
            "Emerging Networking Technologies"
        ]
    },
    {
        title: "Practical Labs & Projects",
        level: "advanced",
        topics: [
            "Build a Small LAN", "Connect PCs Through a Switch",
            "Configure VLANs", "Configure Inter-VLAN Routing",
            "Practice Subnetting", "Configure Static Routing",
            "Configure OSPF", "Configure DHCP and DNS",
            "Build a Wireless Network", "Configure Firewall Rules and ACLs",
            "Build a Site-to-Site VPN Lab", "Capture and Analyze Packets",
            "Build a Multi-Router Enterprise Lab"
        ]
    },
    {
        title: "Certification & Career Preparation",
        level: "advanced",
        topics: [
            "CompTIA Network+", "Cisco CCST Networking", "Cisco CCNA",
            "Cisco CCNP Enterprise", "Cisco CCNP Security",
            "CompTIA Security+", "Linux Networking Skills",
            "Hands-on Lab Portfolio", "Network Documentation Samples",
            "Technical Interview Preparation"
        ]
    }
];

const STORAGE_KEY = "networklab-topic-progress";
const roadmap = document.getElementById("roadmap");
const searchInput = document.getElementById("searchInput");
const emptyState = document.getElementById("emptyState");

let completed = loadProgress();
let currentFilter = "all";

function loadProgress() {
    try {
        const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
        if (!Array.isArray(saved)) return [];
        return [...new Set(saved)].filter(key => {
            if (typeof key !== "string") return false;
            const [stageIndex, topicIndex] = key.split("-").map(Number);
            return Number.isInteger(stageIndex) && Number.isInteger(topicIndex)
                && stages[stageIndex] && stages[stageIndex].topics[topicIndex] !== undefined;
        });
    } catch {
        return [];
    }
}

function saveProgress() {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(completed));
    } catch (error) {
        console.warn("Could not save progress in this browser.", error);
    }
}

function updateProgress() {
    const total = stages.reduce((sum, stage) => sum + stage.topics.length, 0);
    const done = completed.length;
    const percentage = total ? Math.round((done / total) * 100) : 0;

    document.getElementById("progressBar").style.width = `${percentage}%`;
    document.getElementById("progressText").textContent = `${percentage}%`;
    document.getElementById("completedText").textContent =
        `${done} of ${total} topics completed`;
    document.getElementById("progressTrack").setAttribute("aria-label", "Completed topics");
    document.getElementById("progressTrack").setAttribute("aria-valuenow", String(percentage));
}

function renderStages() {
    const search = searchInput.value.trim().toLowerCase();
    roadmap.replaceChildren();

    let visible = 0;

    stages.forEach((stage, index) => {
        const searchable = `${stage.title} ${stage.topics.join(" ")}`.toLowerCase();

        if (currentFilter !== "all" && stage.level !== currentFilter) return;
        if (!searchable.includes(search)) return;

        visible++;
        const stageDone = stage.topics.every((_, topicIndex) =>
            completed.includes(`${index}-${topicIndex}`)
        );

        const card = document.createElement("article");
        card.className = `card${stageDone ? " completed" : ""}`;

        const header = document.createElement("div");
        header.className = "card-header";

        const stageLabel = document.createElement("span");
        stageLabel.className = "stage";
        stageLabel.textContent = `STAGE ${String(index + 1).padStart(2, "0")}`;

        const level = document.createElement("span");
        level.className = `level ${stage.level}`;
        level.textContent = stage.level;

        header.append(stageLabel, level);

        const title = document.createElement("h3");
        title.textContent = stage.title;

        const list = document.createElement("ul");
        list.className = "topic-list";

        stage.topics.forEach((topic, topicIndex) => {
            const key = `${index}-${topicIndex}`;
            const isDone = completed.includes(key);
            const item = document.createElement("li");
            item.className = `topic-item${isDone ? " topic-completed" : ""}`;

            const label = document.createElement("label");
            label.className = "topic-label";

            const name = document.createElement("span");
            name.className = "topic-name";
            name.textContent = topic;

            const checkbox = document.createElement("input");
            checkbox.className = "topic-checkbox";
            checkbox.type = "checkbox";
            checkbox.checked = isDone;
            checkbox.dataset.topicKey = key;
            checkbox.setAttribute("aria-label", `Mark ${topic} as ${isDone ? "not completed" : "completed"}`);

            label.append(name, checkbox);
            item.appendChild(label);
            list.appendChild(item);
        });

        const footer = document.createElement("div");
        footer.className = "card-footer";

        const count = document.createElement("span");
        count.className = "topic-count";
        const stageCompletedCount = stage.topics.filter((_, topicIndex) =>
            completed.includes(`${index}-${topicIndex}`)
        ).length;
        count.textContent = `${stageCompletedCount} / ${stage.topics.length} topics completed`;

        const status = document.createElement("span");
        status.className = "stage-status";
        status.textContent = stageDone ? "Stage completed ✓" : "In progress";

        footer.append(count, status);
        card.append(header, title, list, footer);
        roadmap.appendChild(card);
    });

    emptyState.style.display = visible === 0 ? "block" : "none";
    updateProgress();
}

roadmap.addEventListener("change", event => {
    const checkbox = event.target.closest(".topic-checkbox");
    if (!checkbox) return;

    const key = checkbox.dataset.topicKey;
    if (checkbox.checked) {
        if (!completed.includes(key)) completed.push(key);
    } else {
        completed = completed.filter(item => item !== key);
    }

    saveProgress();
    renderStages();
});

searchInput.addEventListener("input", renderStages);

document.querySelectorAll(".filter-btn").forEach(button => {
    button.addEventListener("click", () => {
        document.querySelectorAll(".filter-btn").forEach(filter => {
            filter.classList.remove("active");
            filter.setAttribute("aria-pressed", "false");
        });

        button.classList.add("active");
        button.setAttribute("aria-pressed", "true");
        currentFilter = button.dataset.level;
        renderStages();
    });
});

const totalTopics = stages.reduce((sum, stage) => sum + stage.topics.length, 0);
document.getElementById("stageCount").textContent = stages.length;
document.getElementById("topicCount").textContent = totalTopics;

renderStages();
