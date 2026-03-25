# Quick GitHub Deployment

## Fastest Method (Command Line)

### 1. Open Terminal in Project Folder
```bash
cd c:\Users\Gerome\OneDrive\Desktop\is-project\inv-sys
```

### 2. Initialize Git
```bash
git init
git add .
git commit -m "Initial commit: Inventory Management System"
```

### 3. Create GitHub Repository
1. Go to https://github.com/new
2. Repository name: `inventory-management-system`
3. Click "Create repository"

### 4. Push to GitHub
```bash
git remote add origin https://github.com/YOUR_USERNAME/inventory-management-system.git
git branch -M main
git push -u origin main
```

Replace `YOUR_USERNAME` with your GitHub username.

---

## Using GitHub Desktop (No Commands)

### 1. Download & Install
https://desktop.github.com/

### 2. Sign In
Open GitHub Desktop → Sign in with GitHub

### 3. Add Project
File → Add Local Repository → Browse to project folder

### 4. Commit
- Summary: "Initial commit"
- Click "Commit to main"

### 5. Publish
Click "Publish repository" → Choose name → Publish

---

## Important Files to Check

### .gitignore (Already created)
Make sure it includes:
```
node_modules/
database/*.db
.env
dist/
*.log
```

### README.md (Update with your info)
```markdown
# Inventory Management System

Professional inventory system with React and Express.

## Installation
npm install
npm run dev

## Login
Username: admin
Password: admin123
```

---

## After Publishing

Your repository will be at:
```
https://github.com/YOUR_USERNAME/inventory-management-system
```

---

## Future Updates

When you make changes:

**Command Line:**
```bash
git add .
git commit -m "Updated features"
git push
```

**GitHub Desktop:**
1. Make changes
2. Write commit message
3. Click "Commit to main"
4. Click "Push origin"

---

## Need Help?

Full guide: See `GITHUB_DEPLOYMENT.md`

Common issues:
- Permission denied → Set git config
- Repository not found → Check remote URL
- Large files → Check .gitignore

---

**That's it! Your code is now on GitHub! 🎉**
