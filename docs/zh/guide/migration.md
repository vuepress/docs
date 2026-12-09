# 从 v1 迁移

::: warning
VuePress v1 的插件和主题与 VuePress v2 不兼容。你需要将它们升级到与 v2 对应的版本。
:::

VuePress v2 的一些主要改动和优化：

- VuePress v2 现在使用 Vue 3 ，因此你要保证你的组件和其他客户端文件是适用于 Vue 3 的。
- VuePress v2 是使用 TypeScript 开发的，因此它现在提供了更好的类型支持。我们强烈推荐你使用 TypeScript 来开发插件和主题。 VuePress 配置文件也同样支持 TypeScript ，你可以直接使用 `.vuepress/config.ts` 。
- VuePress v2 支持使用 Webpack 和 Vite 作为打包工具。你可以在配置文件中选择你喜欢的打包工具来使用。
- VuePress v2 现在是纯 ESM 包， CommonJS 格式的配置文件不再被支持。

VuePress v2 的核心思想和流程是和 v1 一致的，但 v2 API 经过了重新设计，更加标准化。因此在将现有的 v1 项目迁移至 v2 时，你很可能会遇到一些 Breaking Changes 。本指南将帮助你将 v1 的站点 / 插件 / 主题迁移至 v2 。

- 如果你是一个普通用户，你需要阅读 [给用户](#给用户) 的指南。
- 如果你是一个插件作者，你需要阅读 [给插件作者](#给插件作者) 的指南。
- 如果你是一个主题作者，你需要阅读 [给主题作者](#给主题作者) 的指南。

## 给用户

### 用户配置变更

配置文件应该使用 ESM 格式， CommonJS 格式的配置文件已不再支持。

```diff title=".vuepress/config.ts"
- module.exports = {
-   // 用户配置
- }

+ import { defineUserConfig } from 'vuepress'
+
+ export default defineUserConfig({
+   // 用户配置
+ })
```

#### bundler

现在我们支持使用不同的打包工具。

你需要安装并在配置文件中使用 Vite 打包工具：

```bash
npm i -D @vuepress/bundler-vite@next
```

```ts title=".vuepress/config.ts"
import { viteBundler } from '@vuepress/bundler-vite'
import { defineUserConfig } from 'vuepress'

export default defineUserConfig({
  bundler: viteBundler(),
})
```

或者使用 Webpack 打包工具：

```bash
npm i -D @vuepress/bundler-webpack@next
```

```ts title=".vuepress/config.ts"
import { webpackBundler } from '@vuepress/bundler-webpack'
import { defineUserConfig } from 'vuepress'

export default defineUserConfig({
  bundler: webpackBundler(),
})
```

#### theme

不再支持通过字符串使用主题，默认主题也不再集成到 vuepress 包中。

你需要安装并在配置文件中使用默认主题：

```bash
npm i -D @vuepress/theme-default@next
```

```diff title=".vuepress/config.ts"
- module.exports = {
-   theme: '@vuepress/theme-default',
-   themeConfig: {
-     // 默认主题配置
-   },
- }

+ import { defaultTheme } from '@vuepress/theme-default'
+ import { defineUserConfig } from 'vuepress'
+
+ export default defineUserConfig({
+   theme: defaultTheme({
+     // 默认主题配置
+   })
+ })
```

::: tip

以前作为默认主题发布的主题，现在以 [`@vuepress/theme-classic`](https://ecosystem.vuejs.press/zh/themes/classic/config.html) 发布，并以 `themeClassic` 导出。它是 v1 默认主题的继任者，[默认主题变更](#默认主题变更) 一节列出的变更都适用于它。新的默认主题是从 VitePress 移植而来的另一个主题，迁移到它请参考 [从经典主题迁移](https://ecosystem.vuejs.press/zh/themes/default/migrating-from-classic.html) 。

:::

#### themeConfig

移除。直接向主题传入配置。

#### plugins

不再支持通过字符串使用插件。需要直接引入插件。

```diff title=".vuepress/config.ts"
- module.exports = {
-   plugins: [
-     [
-       '@vuepress/plugin-google-analytics',
-       {
-         id: 'G-XXXXXXXXXX',
-       },
-     ],
-   ],
- }

+ import { googleAnalyticsPlugin } from '@vuepress/plugin-google-analytics'
+ import { defineUserConfig } from 'vuepress'
+
+ export default defineUserConfig({
+   plugins: [
+     googleAnalyticsPlugin({
+         id: 'G-XXXXXXXXXX',
+     }),
+   ],
+ })
```

#### shouldPrefetch

默认值从 `() => true` 更改为 `'as-needed'` （自 v2.0.0-rc.32 起；在更早的 2.0.0-rc 版本中为 `true` ）。

现在默认只会预获取当前页面的 Markdown 内容中链接到的页面的异步资源。设置 `shouldPrefetch: true` 以恢复之前预获取所有资源的行为。`shouldPreload` 的默认值没有变化。

参考 [配置 > shouldPrefetch](../reference/config.md#shouldprefetch) 。

#### extraWatchFiles

移除。

你可以手动在 [onWatched](../reference/plugin-api.md#onwatched) Hook 中监听文件变化。

#### patterns

重命名为 `pagePatterns` 。

#### markdown.lineNumbers

移除。

相同的功能改在 [@vuepress/plugin-prismjs][prismjs] 和 [@vuepress/plugin-shiki][shiki] 提供。

#### markdown.pageSuffix

移除。

#### markdown.externalLinks

移动至 [markdown.links.externalAttrs](../reference/config.md#markdown-links) 。

#### markdown.toc

有改动。

参考 [配置 > markdown.toc](../reference/config.md#markdown-toc)

#### markdown.plugins

移除。

在 [extendsMarkdown](../reference/plugin-api.md#extendsmarkdown) Hook 中使用 markdown-it 插件。

#### markdown.extendMarkdown

移除。

使用 [extendsMarkdown](../reference/plugin-api.md#extendsmarkdown) Hook 。

#### markdown.extractHeaders

移动至 [markdown.headers](../reference/config.md#markdown-headers) 。

#### Webpack 相关配置

所有 Webpack 相关的配置都移动至 `@vuepress/bundler-webpack` 的配置项中，包括：

- `postcss`
- `stylus`
- `scss`
- `sass`
- `less`
- `chainWebpack`
- `configureWebpack`
- `evergreen`：默认值从 `false` 更改为 `true`

```diff title=".vuepress/config.ts"
- module.exports = {
-   sass: { /* ... */ },
- }

+ import { webpackBundler } from '@vuepress/bundler-webpack'
+ import { defineUserConfig } from 'vuepress'
+
+ export default defineUserConfig({
+   bundler: webpackBundler({
+     sass: { /* ... */ },
+   }),
+ })
```

请参考 [指南 > Bundler](./bundler.md) 。

### Frontmatter 变更

#### meta

移除。

改为使用 [head](../reference/frontmatter.md#head) 。例如：

```yaml
head:
  - - meta
    - name: foo
      content: bar
  - - link
    - rel: canonical
      href: foobar
  - - script
    - {}
    - console.log('hello from frontmatter');
```

和以下结构相同：

```ts title=".vuepress/config.ts"
import { defineUserConfig } from 'vuepress'

export default defineUserConfig({
  // ...
  head: [
    ['meta', { name: 'foo', content: 'bar' }],
    ['link', { rel: 'canonical', href: 'foobar' }],
    ['script', {}, `console.log('hello from frontmatter');`],
  ],
  // ...
})
```

### 永久链接 Patterns 变更

- `:i_month`：移除
- `:i_day`：移除
- `:minutes`：移除（v1 文档中未列出）
- `:seconds`：移除（v1 文档中未列出）
- `:regular`：重命名为 `:raw`

参考 [Frontmatter > permalinkPattern](../reference/frontmatter.md#permalinkpattern) 。

### 调色板系统变更

VuePress v1 的 Stylus 调色板系统 （即 `styles/palette.styl` 和 `styles/index.styl`） 不再由 VuePress Core 默认提供支持。

调色板系统提取到了 [@vuepress/plugin-palette](https://ecosystem.vuejs.press/zh/plugins/palette.html) 当中。

主题作者可以使用自己的方式来为用户提供自定义样式的能力，而不必被限制在 Stylus 当中。

如果你使用的是经典主题，那么 SASS 调色板系统仍然存在，并且大部分变量都迁移为 CSS 变量。参考 [经典主题 > 样式](https://ecosystem.vuejs.press/zh/themes/classic/styles.html) 。新的默认主题不再包含 SASS 调色板，所有颜色都是 CSS 变量，参考 [默认主题 > 样式](https://ecosystem.vuejs.press/zh/themes/default/styles.html) 。

### 约定文件变更

#### .vuepress/enhanceApp.js

重命名为 `.vuepress/client.{js,ts}` ，使用方法也有改动。

参考 [深入 > Cookbook > 客户端配置的使用方法](../advanced/cookbook/usage-of-client-config.md) 。

#### .vuepress/components/

在该目录下的文件不会被自动注册为 Vue 组件。

你需要使用 [@vuepress/plugin-register-components](https://ecosystem.vuejs.press/zh/plugins/register-components.html) ，或者在 `.vuepress/client.{js,ts}` 中手动注册你的组件。

#### .vuepress/theme/

即使该目录存在，也不会被隐式默认当作本地主题目录。

你需要在 [theme](../reference/config.md#theme) 配置项中显式引入并使用本地主题。

### Markdown 变更

- Markdown 插槽不再被支持。
- Markdown 图片语法不再支持 Webpack 别名。不以 `./` 开头的链接也会被识别为相对路径，这与原生 Markdown 图片语法的行为一致。如果你想要使用 Webpack 别名，或者使用来自外部包的图片，你应该使用 `<img>` 标签。

```diff
- ![](@alias/foo.png)
- ![](package-name/bar.png)

+ <img src="@alias/foo.png">
+ <img src="package-name/bar.png">
```

### CLI 变更

#### eject 命令

移除。

#### cache 选项

- `-c, --cache [cache]`：修改为 `--cache <cache>` ，意味着 `-c` 不再是 `cache` 选项的缩写，并且 `cache` 选项的值不再是可选的。
- `--no-cache`：重命名为 `--clean-cache` 。

### 默认主题变更

以下变更是针对旧版默认主题的，它现在以 [`@vuepress/theme-classic`](https://ecosystem.vuejs.press/zh/themes/classic/config.html) 发布，示例使用经典主题的配置 API。

#### 内置组件

- `<CodeGroup />` 和 `<CodeBlock />` 被 [代码选项卡](https://ecosystem.vuejs.press/zh/themes/classic/markdown.html#code-tabs) 替代
- `<Badge />`
  - `$badgeErrorColor` 调色板变量重命名为 `$badgeDangerColor`
  - `type` Prop 现在只接受 `tip` 、 `warning` 和 `danger`

#### 调色板系统

经典主题的调色板系统迁移为 SASS 和 CSS 变量。

参考 [经典主题 > 样式](https://ecosystem.vuejs.press/zh/themes/classic/styles.html) 。

#### 主题配置

经典主题的配置有大量变更，建议你阅读经典主题的配置参考文档来进行迁移。

参考 [经典主题 > 配置](https://ecosystem.vuejs.press/zh/themes/classic/config.html) 。

这里仅列出部分要注意的变更：

##### 侧边栏配置

```diff
- sidebar: {
-   title: 'Foo Bar',
-   path: '/foo/bar.html',
-   collapsable: true,
-   children: [
-     ['/baz', 'Baz'],
-   ],
- }

+ sidebar: {
+   text: 'Foo Bar',
+   link: '/foo/bar.html',
+   collapsible: true,
+   children: [
+     {
+       text: 'Baz',
+       link: '/baz',
+     }
+   ],
+ }
```

### 官方插件变更

查看 v2 版本的官方插件文档。

### 社区主题和插件

v1 的主题和插件和 v2 并不兼容。

请确保你在使用的主题和插件已经支持 v2 ，并前往它们各自的文档查看迁移指南。

## 给插件作者

一些主要的 Breaking Changes ：

- 你不能再在你的插件中使用其他插件了，这避免了很多由于插件嵌套引发的问题。如果你的插件依赖于别的插件，你可以在文档中列出他们，并让用户手动引入。或者，你也可以向用户提供一个插件数组以方便使用。
- 大部分 v1 Hook 都在 v2 中存在等效的 Hook 或实现方式。唯一的例外是 `extendsCli` ，它被移除了。
- Webpack 相关的 Hook 都被移除了，因为 VuePress Core 已经和 Webpack 解耦了。你可以尝试使用 [extendsBundlerOptions](../reference/plugin-api.md#extendsbundleroptions) Hook 来进行相似的操作，但要注意应适配所有不同的打包工具。

你可以参考 [深入 > 开发插件](../advanced/plugin.md) 来了解如何开发一个 v2 插件。

### 插件 API 变更

- `plugins`：移除
- `ready`：重命名为 `onPrepared`
- `updated`：重命名为 `onWatched`
- `generated`：重命名为 `onGenerated`
- `additionalPages`：移除，改为在 `onInitialized` Hook 中使用 `app.pages.push(createPage())`
- `clientDynamicModules`：移除，改为在 `onPrepared` Hook 中使用 `app.writeTemp()`
- `enhanceAppFiles`：移除，使用 `clientConfigFile` Hook
- `globalUIComponents`：移除，使用 `clientConfigFile` Hook
- `clientRootMixin`：移除，使用 `clientConfigFile` Hook
- `extendMarkdown`：重命名为 `extendsMarkdown`
- `chainMarkdown`：移除
- `extendPageData`：重命名为 `extendsPage`
- `extendsCli`：移除
- `configureWebpack`：移除
- `chainWebpack`：移除
- `beforeDevServer`：移除
- `afterDevServer`：移除

参考 [插件 API](../reference/plugin-api.md) 。

### markdown-it 升级

自 v2.0.0-rc.32 起，VuePress 内置的 markdown-it 升级至 v15 ，`@mdit-vue` 相关包升级至 v4 。这给直接使用 markdown-it 的插件和主题带来了一些 Breaking Changes ：

- markdown-it 现在自带类型声明。请从依赖中移除 `@types/markdown-it` 。
- 不再支持从 `markdown-it/lib/*` 中深层导入。请改为使用 `markdown-it` 包的导出，例如 `MarkdownIt` 构造函数及其静态类。
- `MarkdownItEnv` 类型被移除了。请改为扩展 `markdown-it.Env` （VuePress 已经扩展了 `base` 、`filePath` 、`filePathRelative` 、`importedFiles` 和 `links` ），或者使用 `vuepress/markdown` 导出的 `MarkdownEnv` 类型。
- `@mdit-vue` v4 的插件和主题应使用自带的 markdown-it 类型。

自 v2.0.0-rc.33 起，内置的标题锚点与 Emoji 扩展改由 `@mdit/plugin-anchor` 和 `@mdit/plugin-emoji` 提供，不再使用 `markdown-it-anchor` 与 `markdown-it-emoji`。这些包不再作为间接依赖安装，如果你直接导入了它们，请将它们添加到自己的依赖中；选项的变化请参考 [markdown.anchor](../reference/config.md#markdown-anchor) 和 [markdown.emoji](../reference/config.md#markdown-emoji)。

参考 [插件 API > extendsMarkdown](../reference/plugin-api.md#extendsmarkdown) 。

## 给主题作者

请先浏览 [插件 API 变更](#插件-api-变更) 和 [主题 API 变更](#主题-api-变更)。

虽然我们不允许在插件中使用其他插件了，但是你仍然可以在你的主题中使用插件。

一些主要的 Breaking Changes ：

- 所谓的 **主题目录结构约定** 不再存在。
  - `theme/enhanceApp.js` 文件不会被隐式作为 Client App Enhance 文件。你需要在 `clientConfigFile` Hook 中显式指定它。
  - `theme/global-components/` 目录下的文件不会被自动注册为 Vue 组件。你需要使用 [@vuepress/plugin-register-components](https://ecosystem.vuejs.press/zh/plugins/register-components.html) ，或者在 `clientConfigFile` 中手动注册组件。
  - `theme/layouts/` 目录下的文件不会被自动注册为布局组件。你需要在 `clientConfigFile` 中通过 `layouts` 来显式指定。
  - `theme/templates/` 目录下的文件不会被自动用作 dev / ssr 的模板。你需要通过 `templateBuild` 和 `templateDev` 配置项来显式指定。
  - 你始终需要提供一个合法的 JS 入口文件，不要再使用 `"main": "layouts/Layout.vue"` 作为主题入口。
- `themeConfig` 已经从用户配置和站点数据中移除。如果你想要像 v1 一样通过 `this.$site.themeConfig` 来访问 `themeConfig` ，我们现在建议使用 [@vuepress/plugin-theme-data](https://ecosystem.vuejs.press/zh/plugins/theme-data.html) 插件和它提供的 Composition API `useThemeData` 。
- Stylus 不再是默认的 CSS 预处理器，并且 Stylus 调色板系统不再被默认支持。如果你仍然想要使用和 v1 类似的调色板系统，可以使用 [@vuepress/plugin-palette](https://ecosystem.vuejs.press/zh/plugins/palette.html) 。
- 由 Prism.js 提供的 Markdown 代码块的语法高亮不再被默认支持。你可以选择使用 [@vuepress/plugin-prismjs][prismjs] 或 [@vuepress/plugin-shiki][shiki] ，或者用你自己的方式实现语法高亮。
- 考虑到可扩展性， `this.$site.pages` 不再可用。查看 [深入 > Cookbook > 解析路由](../advanced/cookbook/resolving-routes.md) 了解如何在 v2 中获取页面的数据。
- 路由不再设置 `scrollBehavior` 。VuePress 使用 vue-router 的实验性 [ScrollRestoration](https://router.vuejs.org/zh/experimental/scroll-restoration.html) 插件以及 `vue-router/experimental` 中的 `useScrollRestoration` 来恢复滚动位置（需要 vue-router `^5.5.1` ）。如果你的主题读取或包装了 `router.options.scrollBehavior` ，请迁移到 `useScrollRestoration` ，参考 [深入 > Cookbook > 客户端配置的使用方法 > 滚动恢复](../advanced/cookbook/usage-of-client-config.md#滚动恢复) 。

你可以参考 [深入 > 开发主题](../advanced/theme.md) 来了解如何开发一个 v2 主题。

### 主题 API 变更

#### layouts

移除。

现在你需要在客户端配置文件中设置布局组件。

参考 [深入 > 开发主题](../advanced/theme.md) 。

#### extend

重命名为 `extends` 。

你仍然可以通过 `extends: parentTheme()` 来继承一个父主题，这将会继承其插件和布局等。

你可以参考 [默认主题 > 继承](https://ecosystem.vuejs.press/zh/themes/default/extending.html) 来了解如何继承默认主题。

`@theme` 和 `@parent-theme` 别名默认被移除了，但你仍然可以使用类似的方式来开发一个可继承的主题，参考 [深入 > Cookbook > 开发一个可继承的主题](../advanced/cookbook/making-a-theme-extendable.md) 。

[prismjs]: https://ecosystem.vuejs.press/zh/plugins/prismjs.html
[shiki]: https://ecosystem.vuejs.press/zh/plugins/shiki.html
