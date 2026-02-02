# Webhook 101 🔗

A simple demo showing how webhooks work using Node.js and Express.

## What is a Webhook?

A webhook is just an HTTP POST request sent automatically when something happens.

Think of it like this:

- **Without webhook:** You keep refreshing your email to check for new messages
- **With webhook:** You get a notification the moment a new email arrives

That's it. No magic.

## Simulation
https://github.com/user-attachments/assets/b38b673f-591c-4057-b87a-d088b0debe17



## Webhook vs Polling

```
┌─────────────────────────────────────────────────────────────────┐
│ POLLING (Old Way)                                               │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│   Client              Server                                    │
│     │                   │                                       │
│     │── Any updates? ──→│                                       │
│     │←──── No ─────────│                                       │
│     │                   │                                       │
│     │── Any updates? ──→│                                       │
│     │←──── No ─────────│                                       │
│     │                   │                                       │
│     │── Any updates? ──→│                                       │
│     │←──── No ─────────│                                       │
│     │                   │                                       │
│     │── Any updates? ──→│                                       │
│     │←──── Yes! ────────│                                       │
│                                                                 │
│   ❌ Wastes resources                                           │
│   ❌ Delayed response                                           │
│   ❌ Unnecessary server load                                    │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────┐
│ WEBHOOK (Better Way)                                            │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│   Client              Server                                    │
│     │                   │                                       │
│     │   (waiting...)    │                                       │
│     │                   │                                       │
│     │                   │  ← Event happens                      │
│     │                   │                                       │
│     │←── Here's data ───│                                       │
│     │                   │                                       │
│                                                                 │
│   ✅ Real-time                                                  │
│   ✅ Efficient                                                  │
│   ✅ No wasted requests                                         │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

| Aspect         | Polling                     | Webhook                       |
| -------------- | --------------------------- | ----------------------------- |
| Who initiates? | Client                      | Server                        |
| Real-time?     | No (depends on interval)    | Yes                           |
| Resource usage | High                        | Low                           |
| Complexity     | Simple to implement         | Needs endpoint setup          |
| Best for       | Simple apps, legacy systems | Production apps, integrations |

## Webhook vs WebSocket

| Aspect     | Webhook                   | WebSocket                     |
| ---------- | ------------------------- | ----------------------------- |
| Connection | One-time HTTP request     | Persistent connection         |
| Direction  | One-way (server → client) | Two-way                       |
| Use case   | Event notifications       | Real-time chat, live updates  |
| Overhead   | Low                       | Higher (maintains connection) |

**When to use what:**

- **Webhook:** Payment confirmation, CI/CD triggers, notifications
- **WebSocket:** Chat apps, live dashboards, multiplayer games

## Webhook in CI/CD

Webhooks are the backbone of modern CI/CD pipelines.

```
┌─────────────────────────────────────────────────────────────────┐
│                                                                 │
│   Developer pushes code                                         │
│         │                                                       │
│         ▼                                                       │
│   ┌──────────┐    webhook    ┌──────────┐                      │
│   │  GitHub  │ ────────────→ │ Jenkins  │                      │
│   └──────────┘               └──────────┘                      │
│                                    │                            │
│                                    ▼                            │
│                              Build & Test                       │
│                                    │                            │
│                                    ▼                            │
│                                 Deploy                          │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

**How it works:**

1. You push code to GitHub
2. GitHub sends a webhook to Jenkins/GitHub Actions
3. CI/CD pipeline starts automatically
4. Your app gets built, tested, and deployed

**Without webhooks:** You'd have to manually trigger builds or poll for changes.

## Real-World Webhook Examples

| Service     | Event              | What happens                       |
| ----------- | ------------------ | ---------------------------------- |
| **Stripe**  | Payment successful | Update order status, send receipt  |
| **GitHub**  | Code pushed        | Trigger CI/CD pipeline             |
| **Slack**   | Message posted     | Log to analytics, trigger bot      |
| **Shopify** | Order placed       | Update inventory, notify warehouse |
| **Twilio**  | SMS received       | Process incoming message           |

## How This Demo Works

```
┌─────────────────────────────────────────────────────────────────┐
│                                                                 │
│   You (curl/Postman)                                            │
│         │                                                       │
│         │ POST /trigger                                         │
│         ▼                                                       │
│   ┌──────────────┐                                              │
│   │    Sender    │  (port 3000)                                 │
│   │   server     │                                              │
│   └──────────────┘                                              │
│         │                                                       │
│         │ POST /webhook (this is the webhook!)                  │
│         ▼                                                       │
│   ┌──────────────┐                                              │
│   │   Receiver   │  (port 3001)                                 │
│   │   server     │                                              │
│   └──────────────┘                                              │
│         │                                                       │
│         ▼                                                       │
│   Logs the data (in real apps: save to DB, send email, etc.)   │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

## Quick Start

### 1. Clone and install

```bash
git clone https://github.com/asimar007/webhook-101.git
cd webhook-101
npm install
```

### 2. Start the server

```bash
node index.js
```

### 3. Trigger a webhook

Open another terminal:

```bash
curl -X POST http://localhost:3000/trigger \
  -H "Content-Type: application/json" \
  -d '{"userId": "007", "email": "asimsk777@gmail.com"}'
```

### 4. See the result

```
📤 Sending webhook...
📥 Webhook received: { event: 'user.created', data: { userId: '007', email: 'asimsk777@gmail.com' } }
```

## Key Takeaways

1. **Webhook = HTTP POST triggered by an event**
2. **Polling asks repeatedly, webhooks notify once**
3. **You need an endpoint to receive webhooks**
4. **Always respond with 200 OK quickly**
5. **Process heavy tasks asynchronously**

## Best Practices

- ✅ Respond quickly (return 200 before processing)
- ✅ Make your endpoint idempotent (handle duplicate deliveries)
- ✅ Verify webhook signatures (security)
- ✅ Log incoming webhooks (debugging)
- ✅ Handle failures gracefully (retry logic)

## Resources

- [Stripe Webhooks Guide](https://stripe.com/docs/webhooks)
- [GitHub Webhooks Docs](https://docs.github.com/en/webhooks)
- [Webhook.site](https://webhook.site) - Test webhooks online

Built while learning. Hope it helps you too! 🚀
