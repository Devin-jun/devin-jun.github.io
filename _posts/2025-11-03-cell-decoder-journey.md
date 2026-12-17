---
# ---------------------------------------------------------------------------
# HOW TO WRITE AND PUBLISH A POST
#
# 1. Create a Markdown file in _posts/ named YYYY-MM-DD-slug.md. The date is
#    the publish date and the slug becomes the URL (/blog/YYYY/MM/slug/).
#    Use lowercase ASCII words joined by hyphens for the slug, also for
#    Chinese posts (put the Chinese title in `title:` instead).
# 2. Fill in the front matter (this block between the two --- lines) and
#    write Markdown below it. The first paragraph doubles as the excerpt when
#    `description` is missing.
# 3. Commit and push. The post then shows up on /blog/, in "Latest Posts" on
#    the homepage and in /feed.xml.
# Drafts go in _drafts/ (never published); preview them locally with
# `bundle exec jekyll serve --drafts`.
#
# FRONT MATTER FIELDS
# title:          Required. Quote it if it contains a colon or special characters.
# date:           Optional. "YYYY-MM-DD HH:MM:SS +0800"; overrides the filename date.
# description:    Recommended. One or two sentences for cards, the blog index,
#                 search results and social previews.
# tags:           Optional. [tag one, tag two]; shown as badges and used by
#                 the /blog/ tag filter.
# image:          Optional cover image under images/ or a full https:// URL.
# image_alt:      Optional. Short description of the cover image.
# math:           Optional. true loads MathJax for this post only.
# lang:           Optional. zh-CN for posts written mainly in Chinese.
# published:      Optional. false keeps a file in _posts/ out of the site.
# external_url:   Optional. For articles published elsewhere (e.g. a WeChat
#                 official account): cards and the blog index link straight to
#                 this URL, and the post page shows a button to it.
# source:         Optional. Where the external article lives; replaces the
#                 reading time in the meta line.
# external_label: Optional. Text of the button to the external article.
# ---------------------------------------------------------------------------
title: "走夜路，请放声歌唱 —— Cell Decoder研究历程回顾"
description: "我的第一个博士课题 Cell Decoder 从构思、投稿被拒到发表于 Genome Biology 的完整历程，以及一路走来的经验与反思。"
tags: [科研随笔, Cell Decoder]
lang: zh-CN
external_url: "https://mp.weixin.qq.com/s/b2MAkemqCfFKAUDf44PhIA"
source: "Lifeomics 公众号"
external_label: "在公众号阅读全文"
---

这是我研究生期间的第一个课题。近期我们关于可解释深度学习和单细胞注释的工作 Cell Decoder 在 Genome Biology 上发表，我借这个机会总结经验、复盘反思，希望这段经历能给遇到类似处境的后来者一些激励、一些慰藉：不必畏惧夜路暗淡，前方自有出口。

全文发表在 Lifeomics 公众号，分为以下几个部分：

- 做什么样的研究？
- 如何解决真实的生物学问题？
- 从完成到发表，需要多少时间？
- 写在最后
