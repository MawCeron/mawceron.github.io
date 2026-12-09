// The one place projects are declared. `featured` are the slides of Selected work (each with a
// picture); `others` are the rows of Other projects (each links straight to its repository).
const GITHUB = "https://github.com/MawCeron";

const PROJECTS = {
  featured: [
    {
      name: "lazyftp",
      accent: "var(--teal)",
      kind: "FTP and SFTP client for the terminal",
      blurb: "A simple, keyboard-driven TUI client inspired by lazygit. Dual panes, batch transfers, live progress.",
      image: "assets/lazyftp.png",
      size: [1400, 845],
      alt: "lazyftp connected over SFTP: local and remote panels side by side, two files uploaded and one downloaded",
      version: "v0.4.3",
      stack: "Go, Bubble Tea and Lip Gloss",
      license: "MIT license",
      page: "lazyftp/",
      repo: GITHUB + "/lazyftp",
    },
    {
      name: "justwrite",
      accent: "var(--cyan)",
      kind: "Distraction-free editor",
      blurb: "Black screen, a centered page, and one line at the foot that tells you where you are.",
      image: "assets/justwrite.png",
      size: [1400, 795],
      alt: "justwrite open on a draft: a centred page of text with the version, file name and F1 Help on one line at the foot",
      version: "v1.0.1",
      stack: "Go and Bubble Tea",
      license: "MIT license",
      page: "justwrite/",
      repo: GITHUB + "/justwrite",
    },
    {
      name: "Wassup",
      accent: "#2ec27e",  // the app icon's green (GNOME Green 4)
      kind: "WhatsApp client for GNOME",
      blurb: "Unofficial and native, with no web view: the daemon and the window use about 64 MB together, where clients that wrap WhatsApp Web use hundreds.",
      image: "wassup/chat-dark.png",
      size: [1280, 1000],
      alt: "A group chat in Wassup, dark style: a link preview, a voice note with its waveform, a forwarded message, a deleted one, an edited reply and a mention, next to a list of chats with unread counts",
      version: "v0.2.0",
      stack: "Go, Rust, GTK 4 and libadwaita",
      license: "GPL‑3.0 license",
      icon: "wassup/icon.svg",
      page: "wassup/",
      repo: GITHUB + "/Wassup",
    },
    {
      name: "AIS",
      accent: "#f5a524",  // the app icon's amber
      kind: "Interrupts hyperfocus",
      blurb: "At the times you choose, a black screen covers every monitor for eight seconds with no way out, then a Dismiss button appears somewhere.",
      image: "ais/overlay.png",
      size: [1920, 1080],
      alt: "An AIS interrupt: a black screen with the message Lunch time. Step away. and a blue Dismiss button near the bottom right",
      version: "No release yet",
      stack: "Rust, iced and tiny-skia, for Linux and Windows",
      license: "MIT license",
      icon: "ais/icon.svg",
      page: "ais/",
      repo: GITHUB + "/ais",
    },
    {
      name: "Myne",
      accent: "#5f8dd3",  // the app icon's blue
      kind: "Editor for groff and mom",
      blurb: "Write on the left, read the PDF on the right; every save compiles it.",
      image: "assets/myne.png",
      size: [1400, 891],
      alt: "Myne with a mom document in the editor on the left and its compiled PDF on the right",
      version: "No release yet",
      stack: "Rust, GTK 4 and libadwaita",
      license: "GPL‑3.0 license",
      icon: "assets/myne.svg",
      page: null,   // no page of its own yet: the repository stands in for it
      repo: "https://github.com/calmecac-dev/myne",
    },
    {
      name: "SEDA Asistencia",
      accent: "#f2477f",  // the app's pink, a step lighter so small text keeps 4.5:1 on the page
      kind: "Attendance for a home nursing service",
      blurb: "Nurses check in and out by scanning the patient's QR code with their phone; the office manages staff, patients, shifts and reports from a desktop panel.",
      image: "assets/seda.png",
      size: [1600, 900],
      alt: "SEDA Asistencia with sample data: the office's shift timeline for six patients, and a nurse's phone with a large Scan QR button and her next visit",
      version: "In production",
      stack: "SvelteKit, Svelte 5, TypeScript and PocketBase",
      license: "Private client project",
      page: null,
      repo: null,   // private: no public site or code
    },
  ],
  others: [
    { name: "pix2ansi", kind: "Images as ANSI art in the terminal", stack: "Go", status: "MIT license", repo: GITHUB + "/pix2ansi" },
    { name: "transmute", kind: "Unit converter for the command line", stack: "Go", status: "MIT license", repo: GITHUB + "/transmute" },
    { name: "csRenamer", kind: "Batch file renamer for Windows", stack: "C# and .NET 8", status: "MIT license", repo: GITHUB + "/csRenamer" },
    { name: "dnrf", kind: "A top-down driving game", stack: "Go and Ebitengine", status: "Early development", repo: GITHUB + "/dnrf" },
    { name: "Michi Linux", kind: "A Linux distribution built from scratch", stack: "Linux From Scratch", status: "Early development", repo: "https://github.com/michi-linux" },
  ],
};
