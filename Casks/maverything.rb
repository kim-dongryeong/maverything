cask "maverything" do
  version "1.1.12"
  sha256 "9a3be2712abff891b9530e1c62b6b08433c7240152a188c7b6126a3b3d9bc887"

  url "https://github.com/kim-dongryeong/maverything/releases/download/v#{version}/Maverything-#{version}.dmg"
  name "Maverything"
  desc "File search that shows matching names as you type"
  homepage "https://kimdongryeong.kr/maverything/"

  auto_updates true
  depends_on macos: :sonoma

  app "Maverything.app"
  binary "#{appdir}/Maverything.app/Contents/Helpers/mvfind"
  binary "#{appdir}/Maverything.app/Contents/Helpers/mv-mcp"

  zap trash: "~/Library/Application Support/Maverything"
end
