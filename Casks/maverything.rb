cask "maverything" do
  version "1.1.14"
  sha256 "83c608cd3db5db792fa3ed844aa7671bf64eb303264ac23d8ee11410875e103e"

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
