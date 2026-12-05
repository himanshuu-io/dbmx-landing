import type { NextConfig } from "next";

// The install commands on the site point here; the scripts live with each release, which verifies
// its download against SHA256SUMS. Temporary (307) so the target can move.
const RELEASE_DOWNLOAD = "https://github.com/stardust1420/dbmx/releases/latest/download";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: "/install.sh", destination: `${RELEASE_DOWNLOAD}/install.sh`, permanent: false },
      { source: "/install.ps1", destination: `${RELEASE_DOWNLOAD}/install.ps1`, permanent: false },
    ];
  },
};

export default nextConfig;
