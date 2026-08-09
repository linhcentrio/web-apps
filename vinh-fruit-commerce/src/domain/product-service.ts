import { all, first } from '../db/d1'
import { createId } from '../lib/id'
import type { Product } from './models'

const productSelect = `
  SELECT p.*, c.name AS category_name
  FROM products p
  LEFT JOIN product_categories c ON c.id = p.category_id
`

export async function listProducts(db: D1Database, options: { includeInactive?: boolean; q?: string; category?: string } = {}): Promise<Product[]> {
  const clauses: string[] = []
  const binds: unknown[] = []
  if (!options.includeInactive) clauses.push("p.status = 'active'")
  if (options.q) {
    clauses.push('(p.name LIKE ? OR p.sku LIKE ? OR p.origin LIKE ?)')
    const q = `%${options.q}%`
    binds.push(q, q, q)
  }
  if (options.category) {
    clauses.push('(c.slug = ? OR p.category_id = ?)')
    binds.push(options.category, options.category)
  }
  const where = clauses.length ? `WHERE ${clauses.join(' AND ')}` : ''
  return all<Product>(db, `${productSelect} ${where} ORDER BY p.status = 'active' DESC, p.updated_at DESC`, ...binds)
}

export async function getProductBySlug(db: D1Database, slug: string): Promise<Product | null> {
  return first<Product>(db, `${productSelect} WHERE p.slug = ? LIMIT 1`, slug)
}

export async function getProductById(db: D1Database, id: string): Promise<Product | null> {
  return first<Product>(db, `${productSelect} WHERE p.id = ? LIMIT 1`, id)
}

export async function upsertProduct(db: D1Database, input: Partial<Product> & { name: string; slug: string }): Promise<Product> {
  const id = input.id || createId('prod')
  const existing = await getProductById(db, id)
  const now = new Date().toISOString()
  if (existing) {
    await db.prepare(`UPDATE products SET category_id=?, sku=?, name=?, slug=?, unit=?, origin=?, description=?, image_url=?, cost_price=?, retail_price=?, sale_price=?, stock_qty=?, status=?, updated_at=? WHERE id=?`).bind(
      input.category_id ?? existing.category_id,
      input.sku ?? existing.sku,
      input.name ?? existing.name,
      input.slug ?? existing.slug,
      input.unit ?? existing.unit,
      input.origin ?? existing.origin,
      input.description ?? existing.description,
      input.image_url ?? existing.image_url,
      input.cost_price ?? existing.cost_price,
      input.retail_price ?? existing.retail_price,
      input.sale_price ?? existing.sale_price,
      input.stock_qty ?? existing.stock_qty,
      input.status ?? existing.status,
      now,
      id
    ).run()
  } else {
    await db.prepare(`INSERT INTO products (id, category_id, sku, name, slug, unit, origin, description, image_url, cost_price, retail_price, sale_price, stock_qty, status, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`).bind(
      id, input.category_id ?? null, input.sku ?? null, input.name, input.slug, input.unit ?? 'kg', input.origin ?? null,
      input.description ?? null, input.image_url ?? null, input.cost_price ?? 0, input.retail_price ?? 0, input.sale_price ?? null,
      input.stock_qty ?? 0, input.status ?? 'draft', now, now
    ).run()
  }
  const product = await getProductById(db, id)
  if (!product) throw new Error('product_write_failed')
  return product
}
