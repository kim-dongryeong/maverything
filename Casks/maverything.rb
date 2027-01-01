cask "maverything" do
  version "1.1.13"
  sha256 "4c5399307f26fedf7c220bc7f65af43255f867b8af20e3f7b38255176c7f34dd"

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
