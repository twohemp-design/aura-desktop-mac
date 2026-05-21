const updateProvider = process.env.AURA_UPDATE_PROVIDER || (process.env.AURA_UPDATE_URL ? "generic" : "github");
const required = [];

if (process.env.AURA_RELEASE_SIGNING !== "true") {
  required.push("AURA_RELEASE_SIGNING=true");
}

if (updateProvider === "generic" && !process.env.AURA_UPDATE_URL) {
  required.push("AURA_UPDATE_URL");
}

if (updateProvider === "github") {
  if (!process.env.AURA_GITHUB_OWNER) {
    required.push("AURA_GITHUB_OWNER");
  }

  if (!process.env.AURA_GITHUB_REPO) {
    required.push("AURA_GITHUB_REPO");
  }
}

if (!process.env.CSC_LINK || !process.env.CSC_KEY_PASSWORD) {
  required.push("CSC_LINK + CSC_KEY_PASSWORD");
}

const hasAppleIdNotarization = Boolean(
  process.env.APPLE_ID
  && process.env.APPLE_APP_SPECIFIC_PASSWORD
  && process.env.APPLE_TEAM_ID,
);
const hasAppleApiKeyNotarization = Boolean(
  process.env.APPLE_API_KEY
  && process.env.APPLE_API_KEY_ID
  && process.env.APPLE_API_ISSUER,
);

if (!hasAppleIdNotarization && !hasAppleApiKeyNotarization) {
  required.push(
    "APPLE_ID + APPLE_APP_SPECIFIC_PASSWORD + APPLE_TEAM_ID or APPLE_API_KEY + APPLE_API_KEY_ID + APPLE_API_ISSUER",
  );
}

if (required.length > 0) {
  console.error("macOS release builds require production signing/notarization/update configuration:");
  for (const key of required) {
    console.error(`- ${key}`);
  }
  process.exit(1);
}
