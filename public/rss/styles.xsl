<?xml version="1.0" encoding="utf-8"?>
<xsl:stylesheet version="3.0" xmlns:xsl="http://www.w3.org/1999/XSL/Transform">
  <xsl:output method="html" version="1.0" encoding="UTF-8" indent="yes" />
  <xsl:template match="/">
    <html xmlns="http://www.w3.org/1999/xhtml" lang="en">
      <head>
        <meta charset="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <title><xsl:value-of select="/rss/channel/title" /> — RSS Feed</title>
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
        <style>
          * { box-sizing: border-box; }
          body {
            margin: 0;
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
            background: #0b1120;
            color: #e2e8f0;
            line-height: 1.6;
          }
          .wrap {
            max-width: 820px;
            margin: 0 auto;
            padding: 2.5rem 1.25rem 4rem;
          }
          .banner {
            background: linear-gradient(135deg, #0f172a 0%, #111c36 55%, #0c233c 100%);
            border: 1px solid #1e293b;
            border-radius: 12px;
            padding: 1.5rem 1.75rem;
            margin-bottom: 1.75rem;
          }
          .pill {
            display: inline-block;
            font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
            font-size: 0.74rem;
            font-weight: 600;
            color: #38bdf8;
            background: rgba(56, 189, 248, 0.12);
            border: 1px solid rgba(56, 189, 248, 0.3);
            padding: 0.2rem 0.6rem;
            border-radius: 999px;
            margin-bottom: 0.65rem;
          }
          h1 {
            margin: 0 0 0.45rem;
            font-size: 1.6rem;
            color: #f8fafc;
          }
          .desc {
            margin: 0 0 1rem;
            font-size: 0.94rem;
            color: #cbd5e1;
          }
          .sub-box {
            padding: 0.75rem 1rem;
            border-radius: 8px;
            background: #0b1120;
            border: 1px solid #334155;
            font-size: 0.84rem;
            color: #94a3b8;
          }
          .sub-box code {
            color: #38bdf8;
            font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
          }
          .back-link {
            display: inline-block;
            margin-top: 0.9rem;
            color: #38bdf8;
            text-decoration: none;
            font-size: 0.88rem;
            font-weight: 600;
          }
          .back-link:hover { color: #7dd3fc; }
          .item {
            background: #0f172a;
            border: 1px solid #1e293b;
            border-radius: 10px;
            padding: 1.2rem 1.35rem;
            margin-bottom: 1rem;
          }
          .item h2 {
            margin: 0 0 0.4rem;
            font-size: 1.12rem;
          }
          .item h2 a {
            color: #f1f5f9;
            text-decoration: none;
          }
          .item h2 a:hover { color: #38bdf8; }
          .meta {
            font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
            font-size: 0.76rem;
            color: #94a3b8;
            margin-bottom: 0.55rem;
          }
          .item p {
            margin: 0;
            font-size: 0.92rem;
            color: #cbd5e1;
          }
        </style>
      </head>
      <body>
        <div class="wrap">
          <div class="banner">
            <div class="pill">RSS 2.0 Web Feed</div>
            <h1><xsl:value-of select="/rss/channel/title" /></h1>
            <p class="desc"><xsl:value-of select="/rss/channel/description" /></p>
            <div class="sub-box">
              <strong>How to subscribe:</strong> Copy this page URL (<code>https://nand-pi-desk.github.io/rss.xml</code>) into any RSS reader (Feedly, Inoreader, NetNewsWire, Reeder) to receive new engineering notes automatically.
            </div>
            <a class="back-link" href="/">← Back to NAND PI Notes</a>
          </div>

          <xsl:for-each select="/rss/channel/item">
            <article class="item">
              <div class="meta"><xsl:value-of select="pubDate" /></div>
              <h2>
                <a>
                  <xsl:attribute name="href">
                    <xsl:value-of select="link" />
                  </xsl:attribute>
                  <xsl:value-of select="title" />
                </a>
              </h2>
              <p><xsl:value-of select="description" /></p>
            </article>
          </xsl:for-each>
        </div>
      </body>
    </html>
  </xsl:template>
</xsl:stylesheet>
