# Config

## Site Config

### base

- Type: `string`

- Default: `/`

- Details:

  The base URL the site will be deployed at.

  You will need to set this if you plan to deploy your site under a sub path. It should always start and end with a slash. For example, if you plan to deploy your site to GitHub pages at `https://foo.github.io/bar/`, then you should set `base` to `"/bar/"`.

  The `base` is automatically prepended to the URLs that start with `/` in other options, so you only need to specify it once. (Except for attrs of [head](#head))

  Notice that `base` should be an absolute URL pathname starting and ending with `/` .

- Also see:
  - [Guide > Assets > Base Helper](../guide/assets.md#base-helper)
  - [Guide > Deployment](../guide/deployment.md)

### lang

- Type: `string`

- Default: `en-US`

- Details:

  Language for the site.

  This will be the `lang` attribute of the `<html>` tag in the rendered HTML.

  This can be specified in different locales.

- Also see:
  - [Config > locales](#locales)
  - [Frontmatter > lang](./frontmatter.md#lang)

### title

- Type: `string`

- Default: `''`

- Details:

  Title for the site.

  This will be the suffix for all page titles, and displayed in the navbar in the default theme.

  This can be specified in different locales.

- Also see:
  - [Config > locales](#locales)

### description

- Type: `string`

- Default: `''`

- Details:

  Description for the site.

  This will be the `content` attribute of `<meta name="description" />` tag in the rendered HTML, which will be overrode by the `description` field of page frontmatter.

  This can be specified in different locales.

- Also see:
  - [Config > locales](#locales)
  - [Frontmatter > description](./frontmatter.md#description)

### head

- Type: `HeadConfig[]`

- Default: `[]`

- Details:

  Extra tags to inject into the `<head>` tag in the rendered HTML.

  You can specify each tag in the form of `[tagName, { attrName: attrValue }, innerHTML?]`.

  This can be specified in different locales.

  Notice that if the `attrValue` is a pathname, it will be kept as-is without prepending [base](#base) automatically, so remember to prepend it manually if needed.

- Example:

  To add a custom favicon:

```ts
export default {
  head: [['link', { rel: 'icon', href: '/images/logo.png' }]],
}
```

Rendered as：

```html
<head>
  <link rel="icon" href="/images/logo.png" />
</head>
```

- Also see:
  - [Config > locales](#locales)
  - [Frontmatter > head](./frontmatter.md#head)

### locales

- Type: `{ [path: string]: Partial<SiteLocaleData> }`

- Default: `{}`

- Details:

  Specify locales for i18n support.

  Acceptable fields:
  - [lang](#lang)
  - [title](#title)
  - [description](#description)
  - [head](#head)

- Also see:
  - [Guide > I18n](../guide/i18n.md)

## Theme Config

### theme

- Type: `Theme`

- Details:

  Set the theme of your site.

  If this option is not set, the default theme will be used.

- Also see:
  - [Guide > Theme](../guide/theme.md)
  - [Default Theme > Config](https://ecosystem.vuejs.press/themes/default/config.html)

## Bundler Config

### bundler

- Type: `Bundler`

- Details:

  Set the bundler of your site.

  This option is required. `vuepress-vite` and `vuepress-webpack` are CLI shorthands that inject a default bundler (Vite and Webpack respectively). When you run the plain `vuepress` command, you need to set this option yourself, for example `bundler: viteBundler()`.

  There is no `vuepress-rspack` shorthand. To use Rspack, install `@vuepress/bundler-rspack` and set `bundler: rspackBundler()`.

- Also see:
  - [Guide > Bundler](../guide/bundler.md)
  - [Bundlers > Vite](./bundler/vite.md)
  - [Bundlers > Webpack](./bundler/webpack.md)
  - [Bundlers > Rspack](./bundler/rspack.md)

## Common Config

### source

- Type: `string`

- Details:

  The absolute path of the site source directory.

  This option is required when using `@vuepress/core` programmatically. The CLI sets it to the directory passed to the command automatically, so you usually don't need to configure it in your config file.

### dest

- Type: `string`

- Default: `` `${sourceDir}/.vuepress/dist` ``

- Details:

  Specify the output directory for `vuepress build` command.

### temp

- Type: `string`

- Default: `` `${sourceDir}/.vuepress/.temp` ``

- Details:

  Specify the directory for temporary files.

::: warning
Since VuePress will load temp files during dev and build, the temp directory should be inside project root to resolve dependencies correctly.
:::

### cache

- Type: `string`

- Default: `` `${sourceDir}/.vuepress/.cache` ``

- Details:

  Specify the directory for cache files.

### public

- Type: `string`

- Default: `` `${sourceDir}/.vuepress/public` ``

- Details:

  Specify the directory for public files.

- Also see:
  - [Guide > Assets > Public Files](../guide/assets.md#public-files)

### debug

- Type: `boolean`

- Default: `false`

- Details:

  Enable debug mode or not.

  This would be helpful for developers. Also, we are using [debug](https://github.com/visionmedia/debug) package for debug logging, which can be enabled via `DEBUG=vuepress*` environment variable.

### pagePatterns

- Type: `string[]`

- Default: `['**/*.md', '!.vuepress', '!node_modules']`

- Details:

  Specify the patterns of files you want to be resolved as pages. The patterns are relative to the source directory.

### permalinkPattern

- Type: `string | null`

- Default: `null`

- Details:

  Specify the pattern to generate permalink.

  This will be overrode by the `permalinkPattern` field of page frontmatter.

- Also see:
  - [Frontmatter > permalinkPattern](./frontmatter.md#permalinkpattern)

### userStyle

- Type: `string | null`

- Default: `null`

- Details:

  Specify the path of a custom style file, which will be injected at the bottom of the client.

  Themes can also set this option, but user config takes precedence over theme config.

## Dev Config

### host

- Type: `string`

- Default: `'0.0.0.0'`

- Details:

  Specify the host to use for the dev server.

### port

- Type: `number`

- Default: `8080`

- Details:

  Specify the port to use for the dev server.

### open

- Type: `boolean`

- Default: `false`

- Details:

  Whether to open the browser after dev-server had been started.

### templateDev

- Type: `string`

- Default: `'@vuepress/client/templates/dev.html'`

- Details:

  Specify the path of the HTML template to be used for dev.

## Build Config

### shouldPreload

- Type: `boolean | ((file: string, type: string) => boolean)`

- Default: `true`

- Details:

  A function to control what files should have `<link rel="preload">` resource hints generated. Set to `true` or `false` to enable or disable totally.

  By default, only those files that are required by current page will be preloaded. So you can keep it `true` in most cases.

### shouldPrefetch

- Type: `boolean | 'as-needed' | ((file: string, type: string) => boolean)`

- Default: `'as-needed'`

- Details:

  Controls which files get `<link rel="prefetch">` resource hints.

  - `'as-needed'` (default since v2.0.0-rc.32): only prefetch async resources of pages that are linked from the current page's Markdown content. This keeps the number of hints low on large sites.
  - `true`: prefetch async files of all other pages. This is good for small sites, which will speed up the navigation, but it might not be a good idea if you have lots of pages in your site.
  - `false`: disable prefetch hints entirely.
  - A function: return whether a file should be prefetched; it receives the file path and the resource type as arguments.

  The default was `true` in earlier 2.0.0-rc releases. Set it to `true` explicitly to restore the previous behavior.

### templateBuild

- Type: `string`

- Default: `'@vuepress/client/templates/build.html'`

- Details:

  Specify the path of the HTML template to be used for build.

### templateBuildRenderer

- Type: `TemplateRenderer`

- Default: `templateRenderer`

- Details:

  Specify the HTML template renderer to be used for build.

## Markdown Config

### markdown

- Type: `MarkdownOptions`

- Default: `{}`

- Details:

  Configure VuePress built-in Markdown syntax extensions.

  It accepts all options of [markdown-it](https://github.com/markdown-it/markdown-it), and the following additional options.

  Since v2.0.0-rc.32, VuePress uses markdown-it v15 and `@mdit-vue` v4. markdown-it ships its own type declarations (do not install `@types/markdown-it`), deep imports from `markdown-it/lib/*` are no longer supported, and `MarkdownItEnv` has been removed in favor of augmenting `markdown-it.Env`. See [Plugin API > extendsMarkdown](./plugin-api.md#extendsmarkdown) for migration details. The `code` option has been removed as well; see [markdown.code](#markdown-code).

  Since v2.0.0-rc.33, the built-in anchor and emoji extensions are provided by `@mdit/plugin-anchor` and `@mdit/plugin-emoji` instead of `markdown-it-anchor` and `markdown-it-emoji`. See [markdown.anchor](#markdown-anchor) and [markdown.emoji](#markdown-emoji) for the changes of their options.

- Also see:
  - [markdown-it > Init with presets and options](https://github.com/markdown-it/markdown-it#init-with-presets-and-options)
  - [Guide > Markdown > Syntax Extensions](../guide/markdown.md#syntax-extensions)

### markdown.anchor

- Type: `AnchorPluginOptions | false`

- Default:

```ts
import { headerLink } from '@mdit/plugin-anchor'

const defaultOptions = {
  level: [1, 2, 3, 4, 5, 6],
  permalink: headerLink({
    class: 'header-anchor',
    safariReaderFix: true,
  }),
}
```

- Details:

  Options for [`@mdit/plugin-anchor`](https://mdit-plugins.github.io/anchor.html).

  Since v2.0.0-rc.33, VuePress uses `@mdit/plugin-anchor` instead of `markdown-it-anchor`. The options are mostly compatible: `level`, `slugify`, `uniqueSlugStartIndex`, `tabIndex` and `permalink` keep working, and `permalink` accepts a generator such as `headerLink`, `linkInsideHeader` or `linkAfterHeader`. The plugin drops `failOnNonUnique`, and adds `slugifyWithState`, `getTokensText`, `defaultPlaceHolder` and a `callback(token, anchorInfo)` hook.

  Set to `false` to disable this plugin.

- Also see:
  - [`@mdit/plugin-anchor` > Options](https://mdit-plugins.github.io/anchor.html#options)
  - [Guide > Markdown > Syntax Extensions > Header Anchors](../guide/markdown.md#header-anchors)

### markdown.assets

- Type: `AssetsPluginOptions | false`

- Details:

  Options for VuePress built-in markdown-it assets plugin.

  Set to `false` to disable this plugin.

::: danger
You should not configure it unless you understand what it is for.
:::

#### markdown.assets.aliasSupport

- Type: `boolean | '@-prefix'`

- Default: `true`

- Details:

  Use aliases for non-strict relative paths.

  This is a path that does not start with `./` or `../` or `/` or `<protocol header>`:
  `<img src="path1/path2.png" />`
  - If the option is `true`. `path1` is regarded as an alias.
  - If the option is `false`. It is regarded as a relative path.
  - If the option is `"@-prefix"`. If the path starts with `@`, `path1` is regarded as an alias; Otherwise, it is regarded as a relative path.

#### markdown.assets.absolutePathPrependBase

- Type: `boolean`

- Default: `true` when using the Webpack or Rspack bundler, `false` when using Vite

- Details:

  Whether to prepend [base](#base) to absolute paths in Markdown.

  VuePress sets the default according to `bundler.type`: the Webpack and Rspack bundlers need it because they don't handle `base` for public files themselves, while Vite handles `base` for public files automatically. You should not configure it unless you know the asset paths have already been processed.

### markdown.code

- Type: `never`

- Details:

  This option has been removed.

  Code block syntax highlighting is not built in. Use [@vuepress/plugin-prismjs](https://ecosystem.vuejs.press/plugins/markdown/prismjs.html) or [@vuepress/plugin-shiki](https://ecosystem.vuejs.press/plugins/markdown/shiki.html) instead. See [Guide > Markdown > Syntax Extensions > Code Blocks](../guide/markdown.md#code-blocks) and [Migration > For Users](../guide/migration.md#for-users).

### markdown.component

- Type: `false`

- Details:

  Options for [@mdit-vue/plugin-component](https://github.com/mdit-vue/mdit-vue/tree/main/packages/plugin-component).

  Set to `false` to disable this plugin.

::: danger
You should not configure it unless you understand what it is for.
:::

### markdown.emoji

- Type: `EmojiPluginOptions | false`

- Details:

  Options for [`@mdit/plugin-emoji`](https://mdit-plugins.github.io/emoji.html).

  Since v2.0.0-rc.33, VuePress uses `@mdit/plugin-emoji` instead of `markdown-it-emoji`. It accepts the following options:

  - `definitions`: the emoji definitions, a record mapping emoji names to emojis. It replaces the former `defs` option.
  - `enabled`: the emoji names to render. If it is not specified, all emojis in `definitions` are rendered.
  - `shortcuts`: the shortcut phrases of the emojis.

  Set to `false` to disable this plugin.

- Also see:
  - [`@mdit/plugin-emoji` > Options](https://mdit-plugins.github.io/emoji.html#options)
  - [Guide > Markdown > Syntax Extensions > Emoji](../guide/markdown.md#emoji)

### markdown.frontmatter

- Type: `FrontmatterPluginOptions | false`

- Details:

  Options for [@mdit-vue/plugin-frontmatter](https://github.com/mdit-vue/mdit-vue/tree/main/packages/plugin-frontmatter).

  Set to `false` to disable this plugin.

- Also see:
  - [Guide > Page > Frontmatter](../guide/page.md#frontmatter)
  - [Node API > Page Properties > frontmatter](./node-api.md#frontmatter)

::: danger
You should not configure it unless you understand what it is for.
:::

### markdown.headers

- Type: `HeadersPluginOptions | false`

- Default:

```ts
const defaultOptions = {
  level: [2, 3],
}
```

- Details:

  Options for [@mdit-vue/plugin-headers](https://github.com/mdit-vue/mdit-vue/tree/main/packages/plugin-headers).

  Set to `false` to disable this plugin.

- Also see:
  - [Node API > Page Properties > headers](./node-api.md#headers)

### markdown.importCode

- Type: `ImportCodePluginOptions | false`

- Details:

  Options for VuePress built-in markdown-it import-code plugin.

  Set to `false` to disable this plugin.

- Also see:
  - [Guide > Markdown > Syntax Extensions > Import Code Blocks](../guide/markdown.md#import-code-blocks)

#### markdown.importCode.handleImportPath

- Type: `(str: string) => string`

- Default: `(str) => str`

- Details:

  A function to handle the import path of the import code syntax.

### markdown.links

- Type: `LinksPluginOptions | false`

- Details:

  Options for VuePress built-in markdown-it links plugin.

  It will convert the tag of internal links to [internalTag](#markdown-links-internaltag), and add extra attributes and icon to external links.

  Set to `false` to disable this plugin.

- Also see:
  - [Guide > Markdown > Syntax Extensions > Links](../guide/markdown.md#links)

#### markdown.links.internalTag

- Type: `'a' | 'RouteLink' | 'RouterLink'`

- Default: `'RouteLink'`

- Details:

  Tag for internal links.

  By default, this plugin will transform internal links to [RouteLink](./components.md#routelink).

#### markdown.links.externalAttrs

- Type: `Record<string, string>`

- Default: `{ target: '_blank', rel: 'noopener noreferrer' }`

- Details:

  Additional attributes for external links.

### markdown.sfc

- Type: `SfcPluginOptions | false`

- Details:

  Options for [@mdit-vue/plugin-sfc](https://github.com/mdit-vue/mdit-vue/tree/main/packages/plugin-sfc).

  Set to `false` to disable this plugin.

- Also see:
  - [Cookbook > Markdown and Vue SFC](../advanced/cookbook/markdown-and-vue-sfc.md)
  - [Node API > Page Properties > sfcBlocks](./node-api.md#sfcblocks)

::: danger
You should not configure it unless you understand what it is for.
:::

### markdown.slugify

- Type: `(str: string) => string`

- Details:

  The default slugify function.

### markdown.title

- Type: `false`

- Details:

  Options for [@mdit-vue/plugin-title](https://github.com/mdit-vue/mdit-vue/tree/main/packages/plugin-title).

  Set to `false` to disable this plugin.

::: danger
You should not configure it unless you understand what it is for.
:::

### markdown.toc

- Type: `TocPluginOptions | false`

- Default:

```ts
const defaultOptions = {
  level: [2, 3],
}
```

- Details:

  Options for [@mdit-vue/plugin-toc](https://github.com/mdit-vue/mdit-vue/tree/main/packages/plugin-toc).

  Set to `false` to disable this plugin.

- Also see:
  - [Guide > Markdown > Syntax Extensions > Table of Contents](../guide/markdown.md#table-of-contents)

### markdown.vPre

- Type: `VPrePluginOptions | false`

- Details:

  Options for VuePress built-in markdown-it v-pre plugin.

  Set to `false` to disable this plugin.

#### markdown.vPre.block

- Type: `boolean`

- Default: `true`

- Details:

  Add `v-pre` directive to `<pre>` tag of code block or not.

- Also see:
  - [Guide > Markdown > Syntax Extensions > Code Blocks > Wrap with v-pre](../guide/markdown.md#wrap-with-v-pre)

#### markdown.vPre.inline

- Type: `boolean`

- Default: `true`

- Details:

  Add `v-pre` directive to `<code>` tag of inline code or not.

- Also see:
  - [Guide > Markdown > Syntax Extensions > Code Blocks > Wrap with v-pre](../guide/markdown.md#wrap-with-v-pre)

## Plugin Config

### plugins

- Type: `(Plugin | Plugin[])[]`

- Details:

  Plugins to use.

  This option accepts an array, each item of which could be a plugin or an array of plugins.

- Also see:
  - [Guide > Plugin](../guide/plugin.md)

## Plugin API

User config file also works as a VuePress plugin, so all of the Plugin APIs are available except the `name` and `multiple` options.

Please check out [Plugin API Reference](./plugin-api.md) for a full list of Plugin APIs.
