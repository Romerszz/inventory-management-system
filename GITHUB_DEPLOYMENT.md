# GitHub Deployment Guide

## Prerequisites

1. **Git installed** - Download from https://git-scm.com/
2. **GitHub account** - Sign up at https://github.com/
3. **GitHub Desktop (Optional)** - Download from https://desktop.github.com/

## Method 1: Using Git Command Line (Recommended)

### Step 1: Initialize Git Repository

Open terminal/command prompt in your project folder:

```bash
cd c:\Users\Gerome\OneDrive\Desktop\is-project\inv-sys
git init
```

### Step 2: Add All Files

```bash
git add .
```

### Step 3: Create First Commit

```bash
git commit -m "Initial commit: Professional Inventory Management System"
```

### Step 4: Create GitHub Repository

1. Go to https://github.com/
2. Click the **"+"** icon (top right)
3. Select **"New repository"**
4. Fill in:
   - **Repository name:** `inventory-management-system`
   - **Description:** `Professional inventory management system with React and Express`
   - **Visibility:** Choose Public or Private
   - **DO NOT** check "Initialize with README" (we already have files)
5. Click **"Create repository"**

### Step 5: Connect to GitHub

Copy the commands from GitHub (they'll look like this):

```bash
git remote add origin https://github.com/YOUR_USERNAME/inventory-management-system.git
git branch -M main
git push -u origin main
```

Replace `YOUR_USERNAME` with your actual GitHub username.

### Step 6: Push Your Code

```bash
git push -u origin main
```

Enter your GitHub credentials when prompted.

---

## Method 2: Using GitHub Desktop (Easier)

### Step 1: Install GitHub Desktop

Download and install from https://desktop.github.com/

### Step 2: Sign In

1. Open GitHub Desktop
2. Click **File → Options → Accounts**
3. Sign in with your GitHub account

### Step 3: Add Your Project

1. Click **File → Add Local Repository**
2. Browse to: `c:\Users\Gerome\OneDrive\Desktop\is-project\inv-sys`
3. Click **Add Repository**

If it says "not a git repository":
1. Click **"Create a repository"** instead
2. Choose the folder
3. Click **"Create Repository"**

### Step 4: Make Initial Commit

1. You'll see all your files in the left panel
2. In the bottom left:
   - **Summary:** `Initial commit`
   - **Description:** `Professional Inventory Management System`
3. Click **"Commit to main"**

### Step 5: Publish to GitHub

1. Click **"Publish repository"** (top right)
2. Fill in:
   - **Name:** `inventory-management-system`
   - **Description:** `Professional inventory management system`
   - **Keep code private:** Check if you want it private
3. Click **"Publish Repository"**

Done! Your code is now on GitHub.

---

## Method 3: Using VS Code (If you use VS Code)

### Step 1: Open Project in VS Code

```bash
cd c:\Users\Gerome\OneDrive\Desktop\is-project\inv-sys
code .
```

### Step 2: Initialize Git

1. Click the **Source Control** icon (left sidebar)
2. Click **"Initialize Repository"**

### Step 3: Stage and Commit

1. Click the **"+"** icon next to "Changes" to stage all files
2. Type commit message: `Initial commit: Professional Inventory System`
3. Click the **✓** checkmark to commit

### Step 4: Publish to GitHub

1. Click **"Publish to GitHub"** button
2. Choose repository name: `inventory-management-system`
3. Choose Public or Private
4. Click **"Publish"**

---

## Verify Your Repository

After publishing, visit:
```
https://github.com/YOUR_USERNAME/inventory-management-system
```

You should see all your files!

---

## Update .gitignore (Important!)

Make sure your `.gitignore` file includes:

```
# Dependencies
node_modules/
server/node_modules/

# Database
database/*.db
database/*.db-shm
database/*.db-wal

# Environment
.env
.env.local
server/.env

# Build
dist/
build/

# Logs
*.log
npm-debug.log*

# OS
.DS_Store
Thumbs.db

# IDE
.vscode/
.idea/
*.swp
*.swo
```

---

## Future Updates

### When you make changes:

**Using Command Line:**
```bash
git add .
git commit -m "Description of changes"
git push
```

**Using GitHub Desktop:**
1. Make your changes
2. Write commit message
3. Click "Commit to main"
4. Click "Push origin"

**Using VS Code:**
1. Make your changes
2. Click Source Control icon
3. Stage changes (+)
4. Write commit message
5. Click ✓ to commit
6. Click "..." → Push

---

## Add README to GitHub

Your repository should have a good README. Here's what to include:

```markdown
# Inventory Management System

Professional inventory management system built with React and Express.

## Features

- Dashboard with real-time statistics
- Product management (CRUD operations)
- Category organization
- Supplier management
- Transaction tracking
- Stock level monitoring

## Tech Stack

- **Frontend:** React 18, React Router, Recharts, Vite
- **Backend:** Express, SQLite3, CORS
- **Authentication:** Context API

## Installation

1. Clone the repository:
   \`\`\`bash
   git clone https://github.com/YOUR_USERNAME/inventory-management-system.git
   cd inventory-management-system
   \`\`\`

2. Install dependencies:
   \`\`\`bash
   npm install
   \`\`\`

3. Start the application:
   \`\`\`bash
   npm run dev
   \`\`\`

4. Access at http://localhost:5173

## Login Credentials

- **Username:** admin
- **Password:** admin123

## Screenshots

[Add screenshots here]

## License

MIT
```

---

## Common Issues & Solutions

### Issue: "Permission denied"
**Solution:** 
```bash
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"
```

### Issue: "Repository not found"
**Solution:** Check the remote URL:
```bash
git remote -v
```

If wrong, update it:
```bash
git remote set-url origin https://github.com/YOUR_USERNAME/inventory-management-system.git
```

### Issue: "Failed to push"
**Solution:** Pull first, then push:
```bash
git pull origin main --rebase
git push origin main
```

### Issue: Large files error
**Solution:** Make sure `node_modules` and `database/*.db` are in `.gitignore`

---

## Deploy to GitHub Pages (Optional)

To host the frontend on GitHub Pages:

1. Install gh-pages:
   ```bash
   npm install --save-dev gh-pages
   ```

2. Add to `package.json`:
   ```json
   "homepage": "https://YOUR_USERNAME.github.io/inventory-management-system",
   "scripts": {
     "predeploy": "npm run build",
     "deploy": "gh-pages -d dist"
   }
   ```

3. Deploy:
   ```bash
   npm run deploy
   ```

**Note:** Backend won't work on GitHub Pages (frontend only). You'll need a separate backend host.

---

## Next Steps

1. ✅ Push code to GitHub
2. 📝 Add screenshots to README
3. 🏷️ Add topics/tags to repository
4. ⭐ Make repository public (if you want)
5. 📄 Add LICENSE file
6. 🚀 Deploy backend to Heroku/Railway/Render
7. 🌐 Deploy frontend to Vercel/Netlify

---

## Support

If you encounter issues:
1. Check GitHub's documentation: https://docs.github.com/
2. Check Git documentation: https://git-scm.com/doc
3. Search Stack Overflow: https://stackoverflow.com/

---

**Your repository URL will be:**
```
https://github.com/YOUR_USERNAME/inventory-management-system
```

Replace `YOUR_USERNAME` with your actual GitHub username.
