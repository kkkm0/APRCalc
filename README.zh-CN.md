# APRCalc 年化计算器

[English](README.md)

极简的双向联动年化收益计算器。一个页面、一张收益表：输入任意两个独立条件（本金、年化率、任意周期收益金额），其余数据实时联动。单利 APR，一年按 365 天。纯静态 HTML/CSS/JS，支持 PWA 离线，无后端、无统计，数据仅保存在浏览器 LocalStorage。

## 文件
`index.html` · `style.css` · `app.js` · `sw.js` · `manifest.webmanifest` · `icon.svg`

## 部署到 GitHub Pages
1. 新建仓库，将文件推送到 `main` 分支根目录。
2. Settings → Pages → Source 选 *Deploy from a branch* → `main` / `(root)` → Save。
3. 访问 `https://<用户名>.github.io/<仓库名>/`。所有路径均为相对路径，兼容项目子路径。
4. 把 `index.html` 页脚中的 GitHub 链接改为你的仓库地址。

## 绑定自定义域名
1. Settings → Pages → Custom domain，填写如 `apr.example.com` 并保存（会自动生成 `CNAME` 文件）。
2. 在域名服务商处添加 `CNAME apr → <用户名>.github.io`（根域名请按 GitHub 文档添加 A 记录）。
3. 证书签发后勾选 *Enforce HTTPS*。

## 计算规则
年收益＝本金×年化率；日收益＝年收益÷365；N 天＝年收益÷365×N；月÷12；季÷4；半年÷2。反推：年化率＝周期收益÷本金÷周期年数。修改代码后请更新 `sw.js` 中的 `V`，以便已安装的 PWA 刷新缓存。

MIT 许可证。
