cask "maverything" do
  version "1.1.11"
  sha256 "b7636c7cb01b6a53f918eb4ca1c2145fa16d8821e7ca1026ea970f4d882f129f"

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
