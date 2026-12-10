# 公开部署说明

本目录是纯静态网站，不需要Node.js、数据库或服务器运行时。部署入口为 `index.html`。

## 方案一：Netlify Drop（最快）

1. 打开 https://app.netlify.com/drop 。
2. 登录Netlify。
3. 将整个 `ai-tco-model` 文件夹，或打包后的ZIP解压文件夹，拖入页面。
4. Netlify会生成一个公开HTTPS链接。
5. 可在站点设置中修改二级域名或绑定自有域名。

适用于快速演示。以后修改文件后，需要重新上传部署。

## 方案二：GitHub Pages

1. 新建一个GitHub仓库，例如 `ai-economics-model`。
2. 将本目录内所有文件上传到仓库根目录。
3. 进入仓库 `Settings → Pages`。
4. 在 `Build and deployment` 中选择 `Deploy from a branch`。
5. Branch选择 `main`，目录选择 `/ (root)`，保存。
6. GitHub生成类似以下地址：

   `https://<用户名>.github.io/ai-economics-model/`

适用于需要版本管理和持续维护的公开项目。

## 方案三：Vercel

1. 将本目录放入GitHub仓库。
2. 在Vercel导入该仓库。
3. Framework Preset选择 `Other`。
4. 不填写Build Command，Output Directory使用 `.`。
5. 部署后获得公开HTTPS链接。

## 数据分享边界

- 网站公开后，每位访问者的输入仍保存在其自己的浏览器中。
- 访问者不会看到发布者本机已有的测算数据。
- 分享具体测算时，应从对应模型导出JSON快照，并让接收者在下游模型中显式导入。
- 清除浏览器站点数据会删除本机保存的输入，重要测算应及时导出。
- 当前网站没有账号、权限控制或服务器数据库，不适合直接存放机密成本和供应商报价。

## 私有分享

如果数据敏感，建议使用以下任一方式：

- Netlify/Vercel团队访问控制；
- 企业内部静态服务器；
- VPN或零信任网关后的内部站点；
- 后续增加登录、项目数据库和权限控制。
