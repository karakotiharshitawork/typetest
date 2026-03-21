# TypenTest - New Features Setup Guide

## ✨ New Features Added

### 1. **AI Chatbot** 💬
A helpful assistant that can answer user questions about the TypenTest platform, typing techniques, and more.

**Features:**
- 24/7 availability
- Conversation history support
- Intelligent responses about typing tests and features
- Beautiful, responsive chat interface
- Dark mode support

### 2. **Search Bar** 🔍
A search functionality in the header to help users find features and content quickly.

**Features:**
- Desktop and mobile responsive
- Smooth animations
- Easy access to search functionality

---

## 🚀 Setup Instructions

### Prerequisites
- Node.js 16+ and npm installed
- OpenAI account (for Chatbot)

### Step 1: Get OpenAI API Key

1. Go to [OpenAI Platform](https://platform.openai.com/api-keys)
2. Sign in to your account (create one if needed)
3. Click "Create new secret key"
4. Copy the generated API key
5. Keep it safe - you'll need it in the next step

### Step 2: Configure Environment Variables

1. Create a `.env.local` file in the project root (if it doesn't exist)
2. Add the following line with your OpenAI API key:
   ```
   OPENAI_API_KEY=sk-your-api-key-here
   ```
3. Save the file

### Step 3: Build and Run the Project

```bash
# Install dependencies (if needed)
npm install

# Build the project
npm run build

# Start the development server
npm run dev
```

The application will be available at `http://localhost:3000`

---

## 📱 Using the Features

### Chatbot
1. Click the **chat bubble icon** (fixed button in bottom-right corner)
2. Type your question in the input field
3. Click **Send** or press Enter
4. Get instant responses from the AI assistant

**Example questions:**
- "How do I improve my typing speed?"
- "What features does TypenTest have?"
- "How does the leaderboard work?"
- "Tips for touch typing?"

### Search Bar
1. Click the **search icon** in the header (desktop)
2. Type to search for features or content
3. Mobile users can use the search bar in the navigation menu

---

## 🔧 Configuration Details

### API Endpoint
- **Route:** `/api/chatbot`
- **Method:** POST
- **Request Body:**
  ```json
  {
    "message": "User message",
    "conversationHistory": [
      { "role": "user", "content": "Previous message" },
      { "role": "assistant", "content": "Previous response" }
    ]
  }
  ```

### Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `OPENAI_API_KEY` | Your OpenAI API key | Yes (for chatbot) |
| `DATABASE_URL` | PostgreSQL connection string | Yes |
| `JWT_SECRET` | JWT secret for auth | Yes |
| `NODE_ENV` | Environment (development/production) | Yes |

---

## ⚠️ Important Notes

1. **API Costs:** OpenAI API calls are not free. Monitor your usage on the OpenAI dashboard.
2. **Rate Limiting:** Consider implementing rate limiting for production use.
3. **Security:** Never commit `.env.local` to version control. Add it to `.gitignore`.
4. **Error Handling:** If the chatbot doesn't respond, check:
   - API key is correct and valid
   - API key has sufficient credits
   - Network connection is stable

---

## 📊 Monitoring

To monitor chatbot usage and API costs:
1. Visit [OpenAI Usage Dashboard](https://platform.openai.com/account/usage/overview)
2. Set spending limits if needed
3. Review API activity and costs regularly

---

## 🐛 Troubleshooting

### Chatbot not responding?
- Check if `OPENAI_API_KEY` is set in `.env.local`
- Verify the API key is valid in OpenAI dashboard
- Check browser console for error messages
- Ensure the backend is running properly

### Search bar not appearing?
- Clear browser cache and reload
- Check if CSS is properly compiled
- Verify Header component is imported in layout

### Build errors?
```bash
# Clear cache and reinstall
rm -rf node_modules
npm install
npm run build
```

---

## 📚 Additional Resources

- [OpenAI Documentation](https://platform.openai.com/docs)
- [Next.js API Routes](https://nextjs.org/docs/api-routes/introduction)
- [Framer Motion](https://www.framer.com/motion/)
- [Tailwind CSS](https://tailwindcss.com/)

---

## ✅ Testing Checklist

- [ ] Chatbot button appears in bottom-right corner
- [ ] Chat window opens/closes properly
- [ ] Can send messages to chatbot
- [ ] Chatbot responds with relevant answers
- [ ] Search bar visible in header
- [ ] Works on mobile and desktop
- [ ] Dark mode works for both features
- [ ] No console errors

---

## 🎉 You're All Set!

Your TypenTest application now has an intelligent chatbot assistant and search functionality. Users can get help anytime and find features easily!

For support or issues, refer to the troubleshooting section above.
