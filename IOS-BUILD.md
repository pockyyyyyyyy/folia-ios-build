# Folia iOS 未签名包（非官方）

本仓库是社区打包，不是 Folia 官方项目。官方仓库：https://github.com/chthollyphile/folia-major

- 基础：官方 v0.8.2 源码（AGPL-3.0，见 LICENSE）。
- iOS 壳与网易云直连移植自社区项目 sorenx-a11y/folia-ios（AGPL-3.0，基于 0.7.19）：
  Capacitor 壳（ios/、capacitor.config.ts）、neteaseDirect 直连、runtimeApiBase
  自建 API 地址配置、原生 AI 设置与直连、iOS 长按菜单禁用样式。
- 构建：维护者令牌没有 workflow 权限，无法新增 workflow 文件；借用上游已有的
  Folium 2 deps-archive smoke workflow（可手动触发、含 macOS runner），
  其脚本 test/manual/folium2DepsArchiveSmoke.mjs 在本分支被改作 iOS 打包器：
  vite build + cap copy + xcodebuild 无签名 archive，IPA 以 base64 放进
  该 workflow 上传的报告 artifact。产物为未签名 IPA，需用巨魔或自签工具安装。
- 未经真机验证。QQ / 酷狗在 iOS 上仍需要自建 API 服务地址（账户页填写）；
  网易云可走手机直连，或同样填写自建地址优先使用。
