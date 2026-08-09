# E2E Test Cases

Run production E2E:

```bash
set -a && . /home/ubuntu/.openclaw/workspace/secrets/vinh-fruit-commerce.env && set +a
npm run e2e:prod
```

## Scenario 1: Admin manages product
- Admin creates a product with price, cost, stock and active status.
- Admin updates price/stock.
- Public product search finds the product.
- Admin hides the E2E product after the test.

## Scenario 2: Customer buys product
- Customer gets cart quote for the E2E product.
- Customer checks out with contact, address, bank deposit and proof URL.
- Customer tracks order by order code and phone.
- Tracking includes payment timeline.

## Scenario 3: Admin manages order/payment/shipment
- Admin confirms order status.
- Admin marks payment as paid.
- Admin creates shipment with tracking code.
- Order detail API returns items, payment and shipment.

## Scenario 4: Agent advises and closes order
- Agent ingests customer consultation message.
- Admin replies to conversation.
- Agent creates order from the consultation.
- Agent creates social post draft for product.

## Expected Result
The script exits with status 0 and prints JSON containing:
- `ok: true`
- `productId`
- `customerOrder`
- `agentOrder`
- step timing details

## Notes
- The script creates real production test orders/messages/posts.
- It hides the E2E product at the end instead of hard-deleting it.
- Test customer phones are fixed smoke values: `0900001001`, `0900001002`.
