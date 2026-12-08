// The one place projects are declared. Add an entry to `featured` (has its own page in this repo)
// or `others` (links straight to its repository); the home page renders both.
const GITHUB = "https://github.com/MawCeron";

const PROJECTS = {
  featured: [
    {
      name: "lazyftp",
      split: 4,   // "lazy" + "ftp": the second part takes the accent, as in its own header
      accent: "var(--teal)",
      blurb: "A simple, keyboard-driven TUI client inspired by lazygit. Dual panes, batch transfers, live progress.",
      image: "assets/lazyftp.png",
      size: [1400, 845],
      alt: "lazyftp connected over SFTP: local and remote panels side by side, two files uploaded and one downloaded",
      version: "v0.4.3",
      meta: "Go, Bubble Tea and Lip Gloss. MIT license.",
      page: "lazyftp/",
      repo: GITHUB + "/lazyftp",
    },
    {
      name: "justwrite",
      accent: "var(--cyan)",
      blurb: "A distraction-free editor. Black screen, a centered page, and one line at the foot that tells you where you are.",
      image: "assets/justwrite.png",
      size: [1400, 795],
      alt: "justwrite open on a draft: a centred page of text with the version, file name and F1 Help on one line at the foot",
      version: "v1.0.1",
      meta: "Go and Bubble Tea. MIT license.",
      page: "justwrite/",
      repo: GITHUB + "/justwrite",
    },
    {
      name: "Wassup",
      accent: "#2ec27e",  // the app icon's green (GNOME Green 4)
      blurb: "An unofficial, native WhatsApp client for GNOME. No web view: the daemon and the window use about 64 MB together, where clients that wrap WhatsApp Web use hundreds.",
      image: "wassup/chat-dark.png",
      size: [1280, 1000],
      alt: "A group chat in Wassup, dark style: a link preview, a voice note with its waveform, a forwarded message, a deleted one, an edited reply and a mention, next to a list of chats with unread counts",
      version: "v0.2.0",
      meta: "Go, Rust, GTK 4 and libadwaita. GPL‑3.0 license.",
      page: "wassup/",
      repo: GITHUB + "/Wassup",
    },
    {
      name: "AIS",
      accent: "#f5a524",  // the app icon's amber
      blurb: "Interrupts hyperfocus at the times you choose: a black screen on every monitor, eight seconds with no way out, then a Dismiss button somewhere.",
      image: "ais/overlay.png",
      size: [1920, 1080],
      alt: "An AIS interrupt: a black screen with the message Lunch time. Step away. and a blue Dismiss button near the bottom right",
      version: "No release yet",
      meta: "Rust, iced and tiny-skia. Linux and Windows. MIT license.",
      page: "ais/",
      repo: GITHUB + "/ais",
    },
    {
      name: "Myne",
      accent: "#5f8dd3",  // the app icon's blue
      blurb: "A desktop editor for groff documents written with the mom macros. Write on the left, read the PDF on the right; every save compiles it.",
      image: "assets/myne.png",
      size: [1400, 891],
      alt: "Myne with a mom document in the editor on the left and its compiled PDF on the right",
      version: "No release yet",
      meta: "Rust, GTK 4 and libadwaita. GPL‑3.0 license.",
      page: "https://github.com/calmecac-dev/myne",   // until it has its own page here
      repo: "https://github.com/calmecac-dev/myne",
    },
    {
      name: "SEDA Asistencia",
      accent: "#f2477f",  // the app's pink, a step lighter so small text keeps 4.5:1 on the page
      blurb: "Attendance for a home nursing service. Nurses check in and out by scanning the patient's QR code with their phone; the office manages staff, patients, shifts and reports from a desktop panel.",
      image: "assets/seda.png",
      size: [1440, 900],
      alt: "The SEDA Asistencia attendance report: visits and hours per nurse for November 2026, with sample names",
      version: "In production",
      meta: "SvelteKit, Svelte 5, TypeScript and PocketBase. Private client project, so there is no public site or code.",
    },
  ],
  others: [
    {
      name: "pix2ansi",
      blurb: "Convert images to ANSI escape code art for your terminal. A Go rewrite of px2ansi by Nellousan, distributed as a single binary. PNG, JPEG and WebP; needs a 24-bit color terminal.",
      meta: "Go. MIT license.",
      repo: GITHUB + "/pix2ansi",
    },
    {
      name: "transmute",
      blurb: "A command-line unit converter: distance, weight, volume, temperature, speed, area, pressure, energy, data and time, with metric, imperial, historical and astronomical units.",
      meta: "Go. MIT license.",
      repo: GITHUB + "/transmute",
    },
    {
      name: "csRenamer",
      blurb: "A Windows desktop app for batch renaming files, with a live preview of every change before it is applied. A C# / .NET 8 clone of pyRenamer.",
      meta: "C# and .NET 8. MIT license.",
      repo: GITHUB + "/csRenamer",
    },
    {
      name: "dnrf",
      blurb: "Definitely Not Road Fighter: a top-down driving game in the spirit of Road Fighter, built in Go with Ebitengine.",
      meta: "Go. Early development.",
      repo: GITHUB + "/dnrf",
    },
    {
      name: "Michi Linux",
      blurb: "An independent, minimalist GNU/Linux distribution built from Linux From Scratch, with systemd, XBPS packages, a labwc Wayland desktop and a small set of its own apps, like the sysnyan system monitor.",
      meta: "Linux From Scratch. Early development.",
      repo: "https://github.com/michi-linux",
    },
  ],
};
