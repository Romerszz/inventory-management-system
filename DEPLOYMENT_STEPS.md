# Step-by-Step GitHub Deployment (With Screenshots Guide)

## Choose Your Method

### ⚡ Method 1: Command Line (5 minutes)
Best for: Developers comfortable with terminal

### 🖱️ Method 2: GitHub Desktop (3 minutes)
Best for: Beginners, visual interface

### 💻 Method 3: VS Code (4 minutes)
Best for: VS Code users

---

## Method 1: Command Line (Detailed)

### Step 1: Open Command Prompt
1. Press `Windows + R`
2. Type `cmd`
3. Press Enter

### Step 2: Navigate to Project
```bash
cd c:\Users\Gerome\OneDrive\Desktop\is-project\inv-sys
```

### Step 3: Check Git Installation
```bash
git --version
```

If you see an error, install Git from: https://git-scm.com/download/win

### Step 4: Configure Git (First Time Only)
```bash
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"
```

### Step 5: Initialize Repository
```bash
git init
```

You should see: `Initialized empty Git repository`

### Step 6: Add All Files
```bash
git add .
```

### Step 7: Create First Commit
```bash
git commit -m "Initial commit: Professional Inventory Management System"
```

### Step 8: Create GitHub Repository
1. Open browser
2. Go to https://github.com/
3. Click your profile picture (top right)
4. Click "Your repositories"
5. Click green "New" button
6. Fill in:
   - **Repository name:** `inventory-management-system`
   - **Description:** `Professional inventory management system with React and Express`
   - **Public** or **Private** (your choice)
   - **DO NOT** check any boxes (no README, no .gitignore, no license)
7. Click "Create repository"

### Step 9: Copy Commands from GitHub
GitHub will show you commands like:
```bash
git remote add origin https://github.com/YOUR_USERNAME/inventory-management-system.git
git branch -M main
git push -u origin main
```

### Step 10: Run Those Commands
Copy and paste each command into your terminal.

When prompted for credentials:
- **Username:** Your GitHub username
- **Password:** Use Personal Access Token (not your password)

### Step 11: Create Personal Access Token (If Needed)
1. Go to https://github.com/settings/tokens
2. Click "Generate new token" → "Generate new token (classic)"
3. Give it a name: "Inventory System"
4. Check: `repo` (all repo permissions)
5. Click "Generate token"
6. **COPY THE TOKEN** (you won't see it again!)
7. Use this token as your password

### Step 12: Verify
Go to: `https://github.com/YOUR_USERNAME/inventory-management-system`

You should see all your files!

---

## Method 2: GitHub Desktop (Easiest)

### Step 1: Download GitHub Desktop
1. Go to https://desktop.github.com/
2. Click "Download for Windows"
3. Install the application

### Step 2: Sign In
1. Open GitHub Desktop
2. Click "Sign in to GitHub.com"
3. Click "Continue with browser"
4. Authorize GitHub Desktop
5. Click "Finish"

### Step 3: Add Your Project
1. Click "File" → "Add local repository"
2. Click "Choose..."
3. Navigate to: `c:\Users\Gerome\OneDrive\Desktop\is-project\inv-sys`
4. Click "Select Folder"

If you see "This directory does not appear to be a Git repository":
1. Click "create a repository" link
2. Click "Create Repository"

### Step 4: Review Files
You'll see all your files listed on the left side.

### Step 5: Make First Commit
1. Look at bottom left corner
2. In "Summary" field, type: `Initial commit`
3. In "Description" field, type: `Professional Inventory Management System with authentication`
4. Click blue "Commit to main" button

### Step 6: Publish to GitHub
1. Click "Publish repository" button (top toolbar)
2. A dialog appears:
   - **Name:** `inventory-management-system`
   - **Description:** `Professional inventory management system`
   - **Keep this code private:** Check if you want it private
3. Click "Publish Repository"

### Step 7: Wait for Upload
You'll see a progress bar. Wait for it to complete.

### Step 8: View on GitHub
1. Click "Repository" → "View on GitHub"
2. Your browser opens with your repository!

---

## Method 3: VS Code

### Step 1: Open Project in VS Code
1. Open VS Code
2. Click "File" → "Open Folder"
3. Navigate to: `c:\Users\Gerome\OneDrive\Desktop\is-project\inv-sys`
4. Click "Select Folder"

### Step 2: Open Source Control
1. Click the Source Control icon (left sidebar, looks like a branch)
2. Or press `Ctrl + Shift + G`

### Step 3: Initialize Repository
1. Click "Initialize Repository" button
2. Wait a moment

### Step 4: Stage All Files
1. You'll see all files under "Changes"
2. Hover over "Changes" and click the "+" icon
3. All files move to "Staged Changes"

### Step 5: Commit
1. Type commit message in the text box: `Initial commit: Inventory System`
2. Click the checkmark (✓) above the text box
3. Or press `Ctrl + Enter`

### Step 6: Publish to GitHub
1. Click "Publish to GitHub" button
2. Choose repository name: `inventory-management-system`
3. Choose Public or Private
4. Click "Publish to GitHub"

### Step 7: Sign In (If Prompted)
1. VS Code will open browser
2. Sign in to GitHub
3. Authorize VS Code
4. Return to VS Code

### Step 8: Wait for Upload
Progress bar shows at bottom. Wait for completion.

### Step 9: View Repository
Click "Open on GitHub" when prompted.

---

## Verify Your Upload

### Check These Things:

1. **All files are there:**
   - src/ folder
   - server/ folder
   - package.json
   - README.md
   - etc.

2. **No sensitive files:**
   - No `node_modules/` folder
   - No `.env` files
   - No `database/*.db` files

3. **README displays:**
   - Should show your README content on the main page

---

## Make Your Repository Look Professional

### Add Topics/Tags
1. Go to your repository on GitHub
2. Click the gear icon next to "About"
3. Add topics: `react`, `express`, `inventory-management`, `nodejs`, `sqlite`
4. Click "Save changes"

### Add Description
1. Click gear icon next to "About"
2. Add description: "Professional inventory management system with React and Express"
3. Click "Save changes"

### Add Website (Optional)
If you deploy it, add the URL in the "Website" field.

---

## Update Your Code Later

### Using Command Line:
```bash
# Make your changes first, then:
git add .
git commit -m "Description of what you changed"
git push
```

### Using GitHub Desktop:
1. Make your changes
2. Open GitHub Desktop
3. Write commit message
4. Click "Commit to main"
5. Click "Push origin" (top toolbar)

### Using VS Code:
1. Make your changes
2. Click Source Control icon
3. Click "+" to stage changes
4. Write commit message
5. Click checkmark to commit
6. Click "..." → "Push"

---

## Troubleshooting

### "Git is not recognized"
**Solution:** Install Git from https://git-scm.com/download/win

### "Permission denied"
**Solution:** Use Personal Access Token instead of password
1. Go to https://github.com/settings/tokens
2. Generate new token
3. Use token as password

### "Repository not found"
**Solution:** Check the URL
```bash
git remote -v
```

### "Large files" error
**Solution:** Check `.gitignore` includes:
```
node_modules/
database/*.db
```

### "Failed to push"
**Solution:**
```bash
git pull origin main --rebase
git push origin main
```

---

## Your Repository URL

After publishing, your repository will be at:
```
https://github.com/YOUR_USERNAME/inventory-management-system
```

Replace `YOUR_USERNAME` with your actual GitHub username.

---

## Next Steps After Publishing

1. ✅ Add screenshots to README
2. ✅ Add topics/tags
3. ✅ Star your own repository
4. ✅ Share the link
5. ✅ Add to your portfolio

---

## Need More Help?

- GitHub Docs: https://docs.github.com/
- Git Tutorial: https://git-scm.com/docs/gittutorial
- GitHub Desktop Help: https://docs.github.com/en/desktop

---

**Congratulations! Your project is now on GitHub! 🎉**
