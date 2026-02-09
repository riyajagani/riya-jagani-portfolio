# 🚀 Easiest Way to Deploy Your Portfolio

Since we removed the complex backend and contact form, your website is now a **Static Site**. This means it's super easy and 100% FREE to deploy!

You have two amazing options. **Option 1 (Netlify Drop)** is the absolute easiest.

---

## 🏆 Option 1: Netlify (Drag & Drop) - Recommended
*Best for: Quickest deployment, no accounts needed locally.*

1.  **Go to:** [app.netlify.com/drop](https://app.netlify.com/drop)
2.  **Log in** (or sign up) with GitHub or Email.
3.  **Find your project folder** on your computer:
    *   `Documents/Projects/portfolio website`
4.  **Drag and drop** the entire `portfolio website` folder into the Netlify box.
5.  **Wait a few seconds**... and you're online! 
6.  Netlify will give you a random URL (e.g., `cool-site-12345.netlify.app`).
7.  **Click "Domain Settings"** to change it to something like `riya-jagani.netlify.app`.

---

## 🥈 Option 2: Vercel (Command Line)
*Best for: Professional developers, automatic updates from GitHub.*

1.  **Install Vercel CLI** (Open Terminal/Command Prompt):
    ```bash
    npm install -g vercel
    ```
2.  **Login**:
    ```bash
    vercel login
    ```
3.  **Deploy**:
    *   Navigate to your project folder:
        ```bash
        cd "c:\Users\rjaga\OneDrive\Documents\Projects\portfolio website"
        ```
    *   Run the deploy command:
        ```bash
        vercel
        ```
    *   **Answer the prompts:**
        *   Set up and deploy? **Y**
        *   Which scope? (Select your account)
        *   Link to existing project? **N**
        *   Project name? **riya-portfolio** (or default)
        *   Directory? **./** (Just press Enter)
        *   Want to modify settings? **N**

4.  **Done!** It will give you a Production URL (e.g., `https://riya-portfolio.vercel.app`).

---

## 🥉 Option 3: GitHub Pages
*Best if you code is already on GitHub.*

1.  **Push your code** to a GitHub repository.
2.  Go to repository **Settings** -> **Pages**.
3.  Under **Source**, select `main` branch.
4.  Click **Save**.
5.  Wait 1-2 minutes, and your site will be live at `https://yourusername.github.io/repo-name`.

---

## 🧹 Cleanup (Optional)
Since we aren't using the backend anymore, you can safely ignore or delete the `backend` folder locally before deploying. It won't affect the live site.

**Enjoy your new portfolio! 🚀**
