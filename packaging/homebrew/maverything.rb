# ============================================================================
# Backed by the v1.1.3 GitHub release: Maverything-1.1.3.dmg is Developer ID
# signed, Apple-notarized, and stapled, so this cask installs cleanly (no
# --no-quarantine needed). Version, sha256, and url below all point at v1.1.3.
#
# Not yet submitted to the official homebrew/cask tap — usable from a personal
# tap today. On each release bump `version` + `sha256`
# (shasum -a 256 dist/Maverything-<version>.dmg); the url template follows.
# ============================================================================
cask "maverything" do
  version "1.1.3"
  sha256 "3c9aa9b5347d302208742963bb4afcaf0a2f1096db077a2b9184385750334eb8"

  url "https://github.com/kim-dongryeong/maverything/releases/download/v#{version}/Maverything-#{version}.dmg"
  name "Maverything"
  desc "Instant, system-wide, real-time file search (an Everything clone for macOS)"
  homepage "https://github.com/kim-dongryeong/maverything"

  depends_on macos: ">= :sonoma" # LSMinimumSystemVersion 14.0

  app "Maverything.app"

  # CLI + MCP tools bundled inside the app (build.sh copies them to Contents/Helpers);
  # symlink onto PATH so `mvfind` works in a terminal and `mv-mcp` works as an MCP server.
  binary "#{appdir}/Maverything.app/Contents/Helpers/mvfind"
  binary "#{appdir}/Maverything.app/Contents/Helpers/mv-mcp"

  # The saved index snapshot + app data. UserDefaults (kr.kdr.maverything) are
  # left alone by design; add "~/Library/Preferences/kr.kdr.maverything.plist"
  # here if a scorched-earth zap is preferred.
  zap trash: [
    "~/Library/Application Support/Maverything",
  ]

  # Caveat note:
  # - v1.1.3 is notarized, so it launches without a Gatekeeper prompt — no
  #   right-click -> Open and no --no-quarantine required.
end
