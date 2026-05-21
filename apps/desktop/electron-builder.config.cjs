const releaseSigning = process.env.AURA_RELEASE_SIGNING === "true";
const updateUrl = process.env.AURA_UPDATE_URL || "";
const updateProvider = process.env.AURA_UPDATE_PROVIDER || (updateUrl ? "generic" : "github");
const githubOwner = process.env.AURA_GITHUB_OWNER || "twohemp-design";
const githubRepo = process.env.AURA_GITHUB_REPO || "aura-desktop-mac";
const githubReleaseType = process.env.AURA_GITHUB_RELEASE_TYPE || "prerelease";
const protocols = [
  {
    name: "Aura",
    schemes: ["aura"],
  },
];

/** @type {import('electron-builder').Configuration} */
module.exports = {
  appId: "ru.aurahub.desktop",
  productName: "Aura",
  electronVersion: "42.2.0",
  afterPack: releaseSigning ? undefined : "scripts/after-pack.cjs",
  directories: {
    output: "release",
  },
  files: [
    "dist/**/*",
    "assets/**/*",
    "package.json",
  ],
  extraResources: [
    {
      from: "assets",
      to: "assets",
    },
  ],
  publish: updateProvider === "github"
    ? [
        {
          provider: "github",
          owner: githubOwner,
          repo: githubRepo,
          releaseType: githubReleaseType,
        },
      ]
    : updateUrl
      ? [
          {
            provider: "generic",
            url: updateUrl,
          },
        ]
      : null,
  mac: {
    category: "public.app-category.productivity",
    hardenedRuntime: releaseSigning,
    icon: "assets/aura-icon.icns",
    notarize: releaseSigning,
    protocols,
    target: ["dmg", "zip"],
    artifactName: "Aura-${version}-${arch}.${ext}",
    extendInfo: {
      NSCameraUsageDescription: "Aura needs camera access for video calls.",
      NSMicrophoneUsageDescription: "Aura needs microphone access for voice and video calls.",
      NSScreenCaptureDescription: "Aura needs screen recording access when you share your screen.",
    },
  },
  dmg: {
    artifactName: "Aura-${version}-${arch}.${ext}",
    contents: [
      {
        x: 130,
        y: 220,
      },
      {
        x: 410,
        y: 220,
        type: "link",
        path: "/Applications",
      },
    ],
  },
  win: {
    signAndEditExecutable: releaseSigning,
    icon: "assets/aura-icon.ico",
    protocols,
    target: ["nsis"],
    artifactName: "Aura-Setup-${version}.${ext}",
  },
  nsis: {
    oneClick: true,
    perMachine: false,
    createDesktopShortcut: true,
    createStartMenuShortcut: true,
  },
};
