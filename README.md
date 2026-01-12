# Dual Dashboard Portfolio - Documentation

This project is a high-fidelity, dual-dashboard portfolio designed for professionals who are both developers and designers.

## 🚀 Getting Started

1. **Install Dependencies**: `bun install` or `npm install`
2. **Run Dev Server**: `bun dev` or `npm run dev`
3. **Build for Production**: `bun build` or `npm run build`

## 🎨 Tailwind CSS Classes Guide

This project uses **Tailwind CSS** for styling. Here are the core concepts and classes used:

### Layout & Spacing
- `container`: Centers content with a maximum width and horizontal padding.
- `flex`, `grid`: Used for alignment and responsive layouts.
- `items-center`, `justify-between`: Align elements within flex containers.
- `p-`, `m-`: Padding and margin (e.g., `p-4` = 1rem padding).
- `gap-`: Spacing between items in flex or grid layouts.

### Theme & Colors
- `bg-background`: Main background color (responsive to light/dark mode).
- `text-foreground`: Main text color.
- `text-muted-foreground`: Dimmed text for descriptions.
- `border`: Adds a subtle border.
- `bg-primary`, `text-primary`: Brand accent colors.
- `backdrop-blur-md`: Frosted glass effect for the navbar.

### Responsive Design
- `md:`, `lg:`: Breakpoints for different screen sizes (e.g., `md:flex` only shows on tablet and above).

## 👤 How to Change the Profile Picture

To update your profile information, including the profile picture:

1. Open `src/data/mock-data.ts`.
2. Locate the `PROFILE` object.
3. Update the `avatar` field with the URL of your new image.
   ```typescript
   export const PROFILE = {
     name: "Your Name",
     avatar: "https://your-new-image-url.com/image.jpg",
     // ...
   }
   ```

## 🖼️ How to Upload Images

### 1. Using a Hosted URL (easiest)
Simply upload your image to a service like Google Drive, Dropbox, or a dedicated image host, and use the direct link in `src/data/mock-data.ts`.

### 2. Using Blink Storage (Professional)
If you want to use the built-in storage:
1. In your code (e.g., a hidden admin page or a simple script), use the Blink SDK:
   ```typescript
   import { blink } from "@/lib/blink";

   const handleUpload = async (file: File) => {
     const { publicUrl } = await blink.storage.upload(file, `portfolio/${file.name}`);
     console.log("Your new Image URL:", publicUrl);
   };
   ```
2. Copy the `publicUrl` and paste it into `src/data/mock-data.ts` for the corresponding project or company logo.

### 3. Adding Project Images
Update the `PROJECTS` array in `src/data/mock-data.ts`:
```typescript
export const PROJECTS = [
  {
    id: "1",
    title: "New Project",
    image: "PASTE_YOUR_IMAGE_URL_HERE",
    // ...
  }
]
```

### 4. Adding Company Logo
Update the `COMPANY` object in `src/data/mock-data.ts`:
```typescript
export const COMPANY = {
  name: "Hello Co-Operations",
  logo: "PASTE_YOUR_LOGO_URL_HERE",
  // ...
}
```

## 📧 Contact & Email Functionality

The "Work With Us" button in the **Company Section** automatically scrolls the user down to the **Contact Section**.

### Email Sending
When a user fills out the contact form and clicks "Send Message", an email is sent to **hellocooperations@gmail.com** using the `blink.notifications.email` API.

- **Success Feedback**: A success notification (toast) appears when the email is sent.
- **Error Handling**: A clear error message is shown if the send fails.

## 📁 Folder Structure

- `src/components`: UI elements (hero, projects, skills, etc.)
- `src/data/mock-data.ts`: **Central place to edit all content.**
- `src/hooks`: Custom React hooks (dashboard state, theme toggle).
- `src/lib/blink.ts`: Blink SDK initialization.
- `src/layouts`: Page layouts.

---

Built with ❤️ by [Blink](https://blink.new)
