export interface StatItem {
  value: string;
  label: string;
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  period: string;
  location: string;
  current?: boolean;
  summary?: string;
  points: string[];
  tags: string[];
}

export type ProjectCategory = "bsp" | "kernel" | "firmware" | "robotics";

export interface ProjectLink {
  label: string;
  url: string;
}

export interface ProjectItem {
  id: string;
  category: ProjectCategory;
  categoryLabel: string;
  title: string;
  stackLine: string;
  period: string;
  github: string | null;
  links?: ProjectLink[];
  award?: string;
  /** File in public/images. Without one, the card shows `cover` as a text panel. */
  image?: string;
  cover?: string[];
  imagePosition?: string;
  description: string;
  points: string[];
  stack: string[];
  feature?: boolean;
}

export interface SkillGroup {
  title: string;
  skills: string[];
}

const base = import.meta.env.BASE_URL;
const img = (name: string) => `${base}images/${name}`;

export const RESUME_PDF_URL = `${base}Vasudev_Kesharwani_Resume.pdf`;
export const ABOUT_IMAGE = img("naviguide.webp");

export const PATCH_URL =
  "https://lore.kernel.org/all/20270124180341.20193-1-kesharwanivasudev@gmail.com/";
export const LAYER_INDEX_URL =
  "https://layers.openembedded.org/layerindex/branch/master/layer/meta-rag/";

export const profile = {
  name: "Vasudev Kesharwani",
  firstName: "Vasudev",
  lastName: "Kesharwani",
  role: "Embedded Linux BSP & Firmware Engineer",
  summary:
    "Firmware engineer (bare-metal and FreeRTOS on ARM Cortex-M) now doing Linux kernel, driver and BSP work on ARM64, with 2+ years of experience. I build custom Linux BSPs for Raspberry Pi 5, sent an upstream patch for its RP1 driver, and maintain meta-rag, a Yocto layer listed in the OpenEmbedded Layer Index.",
  email: "kesharwanivasudev@gmail.com",
  phone: "+91 7987182311",
  linkedin: "https://www.linkedin.com/in/vasudev-kesharwani-466503201/",
  github: "https://github.com/Vasu-Eng",
  upwork: "https://www.upwork.com/freelancers/~012014fa4cb4749bb6",
  instagram: "https://www.instagram.com/techyprojects/",
  location: "Ahmedabad, Gujarat, India",
  coords: "23.03°N 72.58°E",
};

export const services = [
  {
    title: "Custom Yocto Linux image and BSP for your embedded board",
    body: "Build fixes, custom meta-layers and images, or a full bring-up: kernel configuration, Device Tree, boot flow and reproducible builds.",
    url: "https://www.upwork.com/services/product/development-it-a-custom-yocto-linux-image-and-bsp-for-your-embedded-board-2130914228936735528",
  },
  {
    title: "STM32, ESP32 or AVR firmware bug found and fixed",
    body: "Debugging of unstable firmware on the bench, with a written report covering the cause, the fix and how it was tested.",
    url: "https://www.upwork.com/services/product/development-it-your-stm32-esp32-or-avr-firmware-bug-found-and-fixed-with-a-report-2130908275357088552",
  },
];

export const stats: StatItem[] = [
  { value: "2+ yrs", label: "Firmware, Robotics & Embedded Linux" },
  { value: "11 µs", label: "Worst-Case Latency, PREEMPT_RT on Pi 5 (from 20 µs)" },
  { value: "20 ms", label: "Embedded-to-ROS Latency, IIT Bombay" },
  { value: "AIR 5", label: "e-Yantra IIT Bombay · 3,000+ Teams" },
];

export const award = {
  rank: "All India Rank 5",
  outOf: "among 3,000+ teams",
  competition: "e-Yantra Robotics Competition 2022–23",
  organizer: "IIT Bombay",
  detail:
    "Our team built a ROS1 Noetic robotics stack for the KrishiBot theme and finished in the national Top 5, which led to the e-Yantra Summer Internship Program (eYSIP) at IIT Bombay. I returned as a finalist in the e-Yantra Innovation Challenge 2023–24 with a radar-based smart blind stick.",
  link: "https://e-yantra.org",
};

export const marqueeItems: string[] = [
  "Upstream Kernel Patch",
  "ARM64 Kernel BSP",
  "PREEMPT_RT",
  "Device Tree Overlays",
  "Yocto / OpenEmbedded",
  "meta-rag Maintainer",
  "FreeRTOS",
  "STM32F4 / F7",
  "ESP32",
  "Raspberry Pi 5",
  "ROS1 / ROS2",
  "UART / SPI / I2C / CAN",
  "IIT Bombay e-Yantra AIR 5",
];

export const experience: ExperienceItem[] = [
  {
    id: "maharshi",
    company: "Maharshi Industries Pvt. Ltd. (MIPL)",
    role: "Embedded Systems Lead",
    period: "Sept 2026 — Present",
    location: "Ahmedabad, Gujarat",
    current: true,
    points: [
      "Building the Yocto/OpenEmbedded BSP for Raspberry Pi 5 robot controllers: custom meta-layers, machine configuration, BitBake and image recipes, kernel configuration, Device Tree and boot flow, with reproducible cross-compiled builds.",
      "Leading kernel, Device Tree, bootloader and hardware-software integration, including peripheral interfaces and the validation strategy.",
      "Developing long-range LoRa wireless links with Heltec V3.2 and V4.1 (ESP32-S3 + SX1262) modules.",
    ],
    tags: ["Yocto", "BitBake", "Linux Kernel", "Device Tree", "ARM64", "Raspberry Pi 5", "LoRa"],
  },
  {
    id: "addverb",
    company: "Addverb Technologies Ltd., R&D",
    role: "Embedded & Control Engineer",
    period: "Aug 2024 — Jul 2026",
    location: "Noida, U.P.",
    points: [
      "Developed and debugged real-time firmware in Embedded C on FreeRTOS: DMA, interrupts, UART, SPI, I2C and CAN drivers, ISR/task synchronization and watchdog-based fault handling.",
      "Performed controller bring-up, production validation and on-site fault diagnosis for robotic control systems.",
      "Built PLC control software for Autonomous Mobile Robots in Siemens TIA Portal: state-machine logic, motion sequencing, safety interlocks and diagnostics.",
      "Designed AGV/AMR electrical systems in EPLAN (schematics, I/O mapping, BOM release) and integrated Kinco, MOONS' and RoboteQ motor drives.",
    ],
    tags: ["Embedded C", "FreeRTOS", "CAN", "SEGGER SystemView", "TIA Portal", "EPLAN", "AMR / AGV"],
  },
  {
    id: "eyantra-internship",
    company: "IIT Bombay, ERTS Lab",
    role: "Embedded Linux Intern (eYSIP)",
    period: "May 2023 — Jul 2023",
    location: "Mumbai",
    points: [
      "Built ROS1/ROS2 interfaces between embedded controllers and ROS for an air-ground robotics platform, at 20 ms end-to-end latency.",
      "Integrated ROS2 Foxy, ROS Noetic and Gazebo with a simulated DJI Tello UAV, and debugged the camera pipeline with ORB-SLAM3 and GridMap.",
    ],
    tags: ["ROS1", "ROS2 Foxy", "Gazebo", "ORB-SLAM3", "Latency Profiling"],
  },
];

export const leadership: ExperienceItem[] = [
  {
    id: "walcms",
    company: "WaLC&MS",
    role: "Co-Founder",
    period: "Apr 2023 — Jul 2024",
    location: "Indore",
    points: [
      "Hardware startup selling automatic water-pump controllers for homes, in a wired and a fully wireless model.",
      "Wrote and deployed the module firmware, built to handle power cuts and dropped wireless links.",
    ],
    tags: ["Product", "Firmware", "Wireless"],
  },
  {
    id: "zrescue",
    company: "ZRescue",
    role: "Founder",
    period: "May 2022 — Jul 2023",
    location: "SGSITS Incubation Forum, Indore",
    points: [
      "Founded a robotics and hardware team building a device that speeds up road-accident detection and response.",
      "The team also built Cherry, a ROS surveillance robot featured in Amar Ujala (June 2023).",
    ],
    tags: ["C++", "PlatformIO", "ROS Noetic"],
  },
  {
    id: "src",
    company: "SGSITS Robotics Club (SRC)",
    role: "Chief Technical Officer",
    period: "Apr 2022 — Aug 2024",
    location: "Indore",
    points: [
      "Led the club's technical direction and robotics projects as CTO from March 2023, after a year as Technical Team Lead.",
    ],
    tags: ["Leadership", "Robotics"],
  },
  {
    id: "oepp",
    company: "OEPP Innovations Pvt. Ltd.",
    role: "Summer Intern",
    period: "May 2022 — Jul 2022",
    location: "Indore",
    points: [
      "Worked on IoT and Arduino-based embedded projects, including SIMCOM cellular modems over AT commands.",
    ],
    tags: ["IoT", "Arduino", "SIMCOM"],
  },
];

export const projects: ProjectItem[] = [
  {
    id: "rp1-irq-affinity",
    category: "kernel",
    categoryLabel: "Upstream Linux Kernel",
    title: "Upstream Patch: IRQ Affinity for the Raspberry Pi 5 RP1 Driver",
    stackLine: "drivers/misc/rp1/rp1_pci.c · irq_chip · PCIe MSI-X",
    period: "Sent 24 Dec 2026",
    github: null,
    links: [{ label: "Read on LKML", url: PATCH_URL }],
    cover: [
      "[PATCH] misc: rp1: Add irq_set_affinity support",
      "drivers/misc/rp1/rp1_pci.c",
      "Status: awaiting maintainer review",
    ],
    description:
      "The RP1 interrupt chip had no .irq_set_affinity, so no RP1 interrupt (Ethernet, USB, GPIO) could be moved between CPUs and irqbalance could not spread them. I wrote the missing support and sent it upstream.",
    points: [
      "Forwards the affinity request to each interrupt's parent PCIe MSI-X vector and copies back its effective affinity.",
      "Tested on mainline v7.4-rc7 on a Pi 5 (BCM2712 D0) by pinning the Ethernet interrupt to each of CPU0–CPU3 under traffic.",
      "Sent to the RP1, misc and IRQ maintainers and LKML. Awaiting maintainer review.",
    ],
    stack: ["Linux Kernel C", "irq_chip", "MSI-X", "RP1", "BCM2712"],
    feature: true,
  },
  {
    id: "rpi5-custom-bsp",
    category: "bsp",
    categoryLabel: "Embedded Linux & BSP",
    title: "Custom Real-Time Embedded Linux BSP for Raspberry Pi 5",
    stackLine: "Linux 6.18.y · PREEMPT_RT · Device Tree",
    period: "May 2026 — Present",
    github: "https://github.com/Vasu-Eng/rpi5-custom-embedded-linux-platform",
    image: img("rpi5-bsp.webp"),
    description:
      "An ARM64 BSP built without Yocto or Buildroot: kernel, Device Tree, BusyBox root filesystem, initramfs and cross toolchain/sysroot in one reproducible source-to-image build.",
    points: [
      "PREEMPT_RT cut worst-case cyclictest latency from 20 µs to 11 µs under about 8× CPU load, across 3 runs.",
      "Benchmarking framework for PREEMPT_DYNAMIC and PREEMPT_RT kernels using cyclictest, stress-ng, oslat and hwlatdetect.",
      "Customized the boot/init flow and validated UART, SPI, I2C, GPIO, LCD and camera on hardware.",
      "Debugged ELF/dynamic-loader, initramfs init, TTY/console and boot failures.",
    ],
    stack: ["Linux 6.18.y", "PREEMPT_RT", "Device Tree", "BusyBox", "initramfs", "cyclictest"],
  },
  {
    id: "air-gapped-ai",
    category: "bsp",
    categoryLabel: "Embedded Linux & BSP",
    title: "Chatbot OS: Air-Gapped AI on a USB-Bootable Yocto Linux",
    stackLine: "Yocto · kernel config · initramfs · llama.cpp",
    period: "Nov 2026 — Present",
    github: "https://github.com/Vasu-Eng/meta-rag",
    links: [{ label: "Layer Index", url: LAYER_INDEX_URL }],
    image: img("chatbotos.webp"),
    imagePosition: "center 20%",
    description:
      "A Yocto distribution that boots from USB into RAM on UEFI x86-64 laptops and runs a local LLM fully offline. Its meta-rag layer, which I maintain, is published in the OpenEmbedded Layer Index.",
    points: [
      "Air gap enforced in the kernel configuration: no network drivers and no internal disk access.",
      "SHA-256-verified squashfs and a 31-check QEMU test suite.",
      "meta-rag provides recipes for the llama.cpp runtime, models, document ingestion and answers with source citations.",
    ],
    stack: ["Yocto", "OpenEmbedded", "BitBake", "squashfs", "llama.cpp", "RAG", "QEMU"],
  },
  {
    id: "rpi-linux-lcd",
    category: "kernel",
    categoryLabel: "Kernel & Drivers",
    title: "Raspberry Pi 5 Kernel Customization: ILI9341 SPI Display",
    stackLine: "Linux 6.18.y · DRM · SPI · Device Tree",
    period: "Jul 2026 — Aug 2026",
    github: "https://github.com/Vasu-Eng/linux-rpi-custom",
    cover: ["compatible = \"ilitek,ili9341\";", "RP1 SPI0 → DRM tiny/ili9341", "fork of raspberrypi/linux"],
    description:
      "Brought up an ILI9341 SPI LCD on Raspberry Pi 5 by extending the in-tree DRM driver and describing the hardware in Device Tree.",
    points: [
      "Extended DRM tiny/ili9341 with a generic ilitek,ili9341 OF/SPI match.",
      "Wrote an RP1 SPI0 Device Tree overlay with DC/reset GPIOs and enabled SPI0 in the BCM2712 board DTS.",
      "Maintained custom BSP and PREEMPT_RT kernel defconfigs.",
    ],
    stack: ["DRM", "SPI", "Device Tree", "RP1", "BCM2712"],
  },
  {
    id: "i2c-char-driver",
    category: "kernel",
    categoryLabel: "Kernel & Drivers",
    title: "Linux Kernel I2C Character Driver",
    stackLine: "Kernel C · I2C subsystem · regmap · Device Tree",
    period: "May 2026 — Present",
    github: null,
    cover: ["i2c_client → regmap → cdev", "open · read · write · ioctl", "sysfs attributes"],
    description:
      "An I2C client character driver built on the kernel I2C subsystem and regmap, and bound through Device Tree.",
    points: [
      "Implements file operations, ioctl and sysfs attributes for userspace access.",
      "Validated bus transactions with an oscilloscope across repeated boot cycles.",
    ],
    stack: ["Kernel C", "I2C", "regmap", "ioctl", "sysfs"],
  },
  {
    id: "freertos-stm32",
    category: "firmware",
    categoryLabel: "Firmware & IoT",
    title: "FreeRTOS Real-Time Firmware on STM32",
    stackLine: "STM32F410RB · STM32CubeIDE · SEGGER SystemView",
    period: "2026",
    github: "https://github.com/Vasu-Eng/FreeRTOS_Project",
    image: img("stm32.webp"),
    description:
      "STM32 firmware exercising the FreeRTOS patterns used in real-time control: deterministic task timing and non-blocking design.",
    points: [
      "Priority-based preemptive tasks, producer-consumer queues, and binary and counting semaphores.",
      "Event groups for multi-flag synchronization and ISR-to-task signalling.",
    ],
    stack: ["FreeRTOS", "STM32F4", "Embedded C", "SystemView"],
  },
  {
    id: "eyantra-krishi",
    category: "robotics",
    categoryLabel: "Robotics",
    title: "KrishiBot: e-Yantra Robotics Competition",
    stackLine: "ROS1 Noetic · Gazebo · UR arm · Robotiq 85",
    period: "2022 — 23",
    github: "https://github.com/Vasu-Eng/eyrc-2022_KB-1948",
    award: "All India Rank 5 / 3,000+ teams",
    cover: ["AIR 5 / 3,000+ teams", "KrishiBot theme · Team KB-1948", "IIT Bombay e-Yantra 2022–23"],
    description:
      "Our team's robotics stack for IIT Bombay's KrishiBot greenhouse theme, which finished All India Rank 5.",
    points: [
      "Built perception, control and mission logic on ROS1 Noetic.",
      "Simulated in Gazebo with a UR robotic arm and a Robotiq 85 gripper.",
    ],
    stack: ["ROS1 Noetic", "Gazebo", "Python"],
  },
  {
    id: "naviguide",
    category: "robotics",
    categoryLabel: "Assistive Technology",
    title: "NaviGuide: Radar-Based Smart Blind Stick",
    stackLine: "Radar sensing · Audio feedback",
    period: "2023 — 24",
    github: null,
    links: [{ label: "Watch Demo", url: "https://www.instagram.com/reel/CrHSE7-g8HZ/" }],
    award: "eYIC 2023–24 Finalist",
    image: img("naviguide-stick.webp"),
    imagePosition: "center 85%",
    description:
      "A walking stick that helps visually impaired people navigate, using radar instead of the usual ultrasonic sensor.",
    points: [
      "Radar covers a wider area, and audio feedback guides the user.",
      "Reached the finals of IIT Bombay's e-Yantra Innovation Challenge 2023–24.",
    ],
    stack: ["Radar", "Embedded System", "Audio Feedback"],
  },
  {
    id: "cherry",
    category: "robotics",
    categoryLabel: "Robotics",
    title: "Cherry: ROS Surveillance Robot",
    stackLine: "ROS Noetic · Live video · Internet control",
    period: "2023",
    github: null,
    links: [
      {
        label: "Amar Ujala Article",
        url: "https://www.amarujala.com/madhya-pradesh/indore/artificial-intelligence-ai-robotics-innovation-sgsits-security-grocery-delivery-2023-06-02",
      },
    ],
    image: img("cherry.webp"),
    description:
      "A low-cost patrol robot built by my ZRescue team with Suyash Sharma and Jayesh Kumar Sharma. It is driven over the internet and streams photos and video.",
    points: [
      "Built from parts available in India for about ₹10,000–20,000.",
      "Featured in Amar Ujala in June 2023, where Suyash and Jayesh presented it for the team.",
    ],
    stack: ["ROS Noetic", "Raspberry Pi Camera", "Robotics"],
  },
  {
    id: "walcms-product",
    category: "firmware",
    categoryLabel: "Firmware & IoT",
    title: "WaLC&MS: Wireless Water Pump Controller",
    stackLine: "Startup product · Wireless sensor modules",
    period: "2023 — 24",
    github: null,
    image: img("walcms.webp"),
    description:
      "A home water-pump controller that switches the pump from the overhead-tank level, so the tank never overflows. I co-founded the startup and wrote the module firmware.",
    points: [
      "Pro Auto: wireless sensor transmitter, optional extender, receiver and motor-controller module.",
      "Classic Auto: control panel with Start/Stop, motor status and tank-level display.",
      "Includes a dry-run test, and units were installed beside existing pump starters.",
    ],
    stack: ["Embedded Firmware", "Wireless", "Motor Control", "Product Design"],
  },
  {
    id: "zrescue-device",
    category: "firmware",
    categoryLabel: "Firmware & IoT",
    title: "ZRescue: Road Accident Detection Device",
    stackLine: "C++ · PlatformIO",
    period: "2022 — 23",
    github: "https://github.com/Vasu-Eng/IRescue-hardware-code",
    links: [{ label: "Incubator", url: "https://www.sgsitsincubationforum.com/graduated" }],
    cover: ["detect → locate → alert", "With or without internet", "SGSITS Incubation Forum"],
    description:
      "A device and protocol designed to cut the time it takes to detect a road accident and reach emergency services.",
    points: [
      "Sends the casualty's location and contacts nearby emergency services, with or without an internet connection.",
      "Incubated at the SGSITS Incubation Forum. I led the project and wrote the device firmware.",
    ],
    stack: ["C++", "PlatformIO", "IoT"],
  },
  {
    id: "chiku",
    category: "robotics",
    categoryLabel: "Robotics",
    title: "CHIKU: Autonomous Three-Wheeled Robot",
    stackLine: "Arduino Nano · HC-SR04 · Servo scan",
    period: "Published build",
    github: "https://github.com/Vasu-Eng/CHIKU-Autonomous-Obstacle-Avoider",
    links: [
      {
        label: "Instructables",
        url: "https://www.instructables.com/CHIKU-the-Versatile-Three-Wheeled-Bot/",
      },
    ],
    award: "Platforuma Best Attendee Award",
    image: img("chiku.webp"),
    imagePosition: "left bottom",
    description:
      "An obstacle-avoiding robot built from scratch that scans a 150° arc and steers toward the clearest sector.",
    points: [
      "Reduced 150 one-degree readings to five 30° sectors that match the sensor's beam angle.",
      "An IR sensor takes over below 2 cm, where ultrasonic readings are unreliable.",
    ],
    stack: ["Arduino Nano", "Ultrasonic", "IR", "L293D", "Li-ion + BMS"],
  },
  {
    id: "awssm",
    category: "firmware",
    categoryLabel: "Firmware & IoT",
    title: "AWSSM: Water Monitoring Board with Custom PCB",
    stackLine: "Double-layer PCB · OLED",
    period: "Hardware prototype",
    github: null,
    image: img("awssm.webp"),
    description:
      "The control board for a remote water-storage monitor. I designed the double-layer PCB and had it fabricated at JLCPCB.",
    points: [
      "0.96-inch OLED with mode, reset and on/off keys.",
      "Planned as an IoT system with remote control and malfunction alerts.",
    ],
    stack: ["PCB Design", "IoT", "OLED"],
  },
  {
    id: "smart-dustbin",
    category: "firmware",
    categoryLabel: "Firmware & IoT",
    title: "Smart Dustbin: One Sensor, Two Functions",
    stackLine: "Arduino UNO · HC-SR04 · Servo linkage",
    period: "Published build",
    github: null,
    links: [
      {
        label: "Instructables",
        url: "https://www.instructables.com/Smart-Dustbin-Automated-Open-Close-and-Garbage-Lev/",
      },
    ],
    image: img("dustbin.webp"),
    description:
      "Opens its lid automatically and measures the garbage level with a single ultrasonic sensor on a servo-driven linkage.",
    points: [
      "Faces outward to detect a user within 50 cm, then down into the bin to measure fill level.",
      "Derived the bin geometry from the sensor's 30° beam angle.",
    ],
    stack: ["Arduino UNO", "Servo", "NewPing"],
  },
];

export const skillGroups: SkillGroup[] = [
  {
    title: "01. Linux Kernel & Drivers",
    skills: [
      "Kernel Modules",
      "Character & Platform Drivers",
      "irq_chip",
      "I2C / SPI Subsystems",
      "regmap",
      "Device Tree & Overlays",
      "Kernel Configuration",
      "PREEMPT_RT",
      "sysfs",
      "ioctl",
    ],
  },
  {
    title: "02. Boot & Build",
    skills: [
      "Yocto",
      "OpenEmbedded",
      "BitBake",
      "U-Boot",
      "wic",
      "initramfs",
      "squashfs",
      "QEMU",
      "yocto-check-layer",
      "GCC",
      "Cross Compilation",
      "Make / CMake",
      "Git",
    ],
  },
  {
    title: "03. Firmware & RTOS",
    skills: [
      "Bare-Metal Firmware",
      "FreeRTOS",
      "ARM Cortex-M/A",
      "DMA",
      "Interrupts / NVIC",
      "ISR-Task Sync",
      "Watchdog",
      "ADC",
      "Timers",
    ],
  },
  {
    title: "04. Platforms & SoCs",
    skills: [
      "Raspberry Pi 4/5 (BCM2711 / BCM2712, RP1)",
      "STM32F4/F7 (Cortex-M4/M7)",
      "ESP32-S3 / ESP32-C3 / ESP32-CAM",
      "AVR / Arduino",
      "x86-64 UEFI",
    ],
  },
  {
    title: "05. Protocols & Wireless",
    skills: [
      "UART",
      "SPI",
      "I2C",
      "CAN / CANopen (CiA402)",
      "Modbus",
      "LoRa (SX1262)",
      "SIMCOM Modems (AT Commands)",
    ],
  },
  {
    title: "06. Debugging & Tools",
    skills: [
      "GDB / cross-GDB",
      "ftrace",
      "dmesg",
      "readelf",
      "JTAG / SWD",
      "Oscilloscope",
      "Logic Analyzer",
      "SEGGER SystemView",
    ],
  },
  {
    title: "07. Robotics & Control",
    skills: [
      "ROS1 / ROS2",
      "Gazebo",
      "AMR / AGV Systems",
      "Siemens TIA Portal (PLC)",
      "EPLAN",
      "Motor Drive Integration",
    ],
  },
  {
    title: "08. Programming",
    skills: ["C", "C++", "Python", "Shell"],
  },
];

export const education = {
  institution: "Shri G. S. Institute of Technology and Science, Indore",
  degree: "B.Tech. Electronics & Telecommunication",
  period: "Mar 2020 — Apr 2024",
  cgpa: "7.58/10",
  school: "Class X 93% · Class XII 83% · JEE Main 2020 rank 35,068",
};
