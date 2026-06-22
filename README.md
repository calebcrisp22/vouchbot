# Ash Vouches Bot 💗

A Discord vouch bot that only you can use.

## Setup

1. **Install Node.js 18+** from https://nodejs.org

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Create your `.env` file:**
   ```bash
   cp .env.example .env
   ```
   Then open `.env` and paste your bot token after the `=`.

4. **Invite the bot to your server:**
   - Go to https://discord.com/developers/applications
   - Select your app → OAuth2 → URL Generator
   - Check `bot` and `applications.commands`
   - Copy the link and open it to invite the bot

5. **Run the bot:**
   ```bash
   npm start
   ```

## Commands

| Command | Description |
|---|---|
| `/vouch message: [text] stars: [1-5]` | Post a vouch embed with pink heart reaction |
| `/restore_vouches` | Restore vouches (owner only) |

Only your Discord account can use these commands. Anyone else gets an ❌ private error.

## Keep it running 24/7

- **Free option:** [Railway](https://railway.app) or [Render](https://render.com) — upload this folder and set `DISCORD_TOKEN` as an environment variable.
- **VPS:** Run `npm start` inside a `screen` or `pm2` session.
