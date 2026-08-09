type PageOptions = {
  title: string
  body: string
}

export function renderPage(options: PageOptions): string {
  return `<!doctype html>
<html lang="vi">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${options.title} | Vinh Fruit Commerce</title>
  <link rel="stylesheet" href="/static/styles.css" />
</head>
<body>
  <header class="site-header">
    <a class="brand" href="/">Vinh Fruit</a>
    <nav><a href="/products">San pham</a><a href="/cart">Gio hang</a><a href="/checkout">Dat hang</a><a href="/track">Tra cuu</a><a href="/admin">Admin</a></nav>
  </header>
  <main>${options.body}</main>
</body>
</html>`
}
