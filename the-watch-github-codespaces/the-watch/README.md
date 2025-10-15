# THE WATCH — Expo + Firebase (GitHub/Codespaces Ready)

## Run in GitHub Codespaces
1. Create a GitHub repo and upload these files.
2. Click green **Code** → **Codespaces** → **Create codespace on main**.
3. When it opens (terminal at bottom):
   ```bash
   npm run start
   ```
4. In Expo DevTools, click **Run in web browser** (or press **w**). When the forwarded **Port 19006** appears, **Open in Browser**.

## Firebase setup
- Create Firebase project → Add Web app → copy config into `src/lib/firebase.js`.
- Enable **Authentication → Email/Password**.
- Enable **Firestore** → paste `firestore.rules.txt` into Rules → **Publish**.

## Features
- Separate chat rooms: **Veterans** and **Family**
- **Help** button → creates a private thread with the **on-duty Alpha**
- **Mute but read** moderation via **Alpha/Admin Panel**