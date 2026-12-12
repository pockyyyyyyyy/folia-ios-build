# Folia iOS 未签名包（非官方）

本仓库是社区打包，不是 Folia 官方项目。官方仓库：https://github.com/chthollyphile/folia-major

- 基础：官方 v0.8.2 源码（AGPL-3.0，见 LICENSE）。
- iOS 壳与网易云直连移植自社区项目 sorenx-a11y/folia-ios（AGPL-3.0，基于 0.7.19）：
  Capacitor 壳（ios/、capacitor.config.ts）、neteaseDirect 直连、runtimeApiBase
  自建 API 地址配置、原生 AI 设置与直连、iOS 长按菜单禁用样式。
- 构建：.github/workflows/ios-ipa.yml 在 macOS runner 上无签名 archive，
  产物为未签名 IPA，需用巨魔（TrollStore）或自签工具安装。
- 未经真机验证。QQ / 酷狗在 iOS 上仍需要自建 API 服务地址（账户页填写）；
  网易云可走手机直连，或同样填写自建地址优先使用。
