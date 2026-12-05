/** Public URL of the install script. It redirects to the latest release's install script, which verifies the download against SHA256SUMS. */
export const INSTALL_SCRIPT_URL = "https://dbmx.app/install.sh";

/** One-liner users paste into Terminal on macOS or Linux. */
export const INSTALL_COMMAND = `curl --proto '=https' --tlsv1.2 -fsSL ${INSTALL_SCRIPT_URL} | sh`;

/** One-liner for PowerShell on Windows. */
export const INSTALL_COMMAND_WINDOWS = "irm https://dbmx.app/install.ps1 | iex";
