/** Public URL of the install script. It redirects to the latest release's install script, which verifies the download against SHA256SUMS. */
export const INSTALL_SCRIPT_URL = "https://dbmx.app/install.sh";

/** One-liner users paste into Terminal on macOS or Linux. */
export const INSTALL_COMMAND = `curl -fsSL ${INSTALL_SCRIPT_URL} | bash`;

/** One-liner for PowerShell on Windows. */
export const INSTALL_COMMAND_WINDOWS = "irm https://dbmx.app/install.ps1 | iex";
