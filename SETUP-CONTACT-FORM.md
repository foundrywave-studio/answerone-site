# Contact Form Setup Instructions

The contact form on the Contact page uses [Web3Forms](https://web3forms.com), a free service for handling form submissions on static websites.

## Setup Steps

### 1. Create a Web3Forms Account

1. Go to [https://web3forms.com](https://web3forms.com)
2. Click **"Get Started - It's Free"**
3. Sign up with your email address (no credit card required)

### 2. Get Your Access Key

1. After signing up, you'll be taken to your dashboard
2. Click **"Create Access Key"**
3. Enter a name for your form (e.g., "AnswerOne Contact Form")
4. Copy the **Access Key** (it will look something like: `a1b2c3d4-1234-5678-90ab-cdef12345678`)

### 3. Configure the Contact Form

1. Open `src/app/contact/page.tsx`
2. Find this line (around line 31):
   ```typescript
   access_key: 'YOUR_WEB3FORMS_ACCESS_KEY', // Replace with actual key from web3forms.com
   ```
3. Replace `YOUR_WEB3FORMS_ACCESS_KEY` with your actual access key from Web3Forms:
   ```typescript
   access_key: 'a1b2c3d4-1234-5678-90ab-cdef12345678',
   ```

### 4. Configure Email Settings (Optional)

By default, form submissions will be sent to the email address you used to sign up for Web3Forms.

To customize where submissions are sent:

1. Log in to your Web3Forms dashboard
2. Click on your access key
3. Go to **Settings**
4. Update the **Email Address** to receive submissions at a different email
5. You can also configure:
   - Auto-responder (send confirmation email to user)
   - Subject line customization
   - Redirect URL after submission
   - Spam filtering settings

### 5. Test the Form

1. Build and run your site locally:
   ```bash
   bun run dev
   ```
2. Navigate to the Contact page
3. Fill out and submit the form
4. Check your email for the submission

### Features Included

✅ **Form Validation** - Required fields are validated
✅ **Loading State** - Shows "Sending..." while submitting
✅ **Success Message** - Displays confirmation after submission
✅ **Error Handling** - Shows error message if submission fails
✅ **Form Reset** - Clears form after successful submission
✅ **Spam Protection** - Web3Forms includes built-in spam filtering

### Customization

You can customize the form behavior in `src/app/contact/page.tsx`:

- **Success message**: Line 42-44
- **Error message**: Line 47-49
- **Form fields**: Lines 174-230
- **Submit button text**: Line 233

### Troubleshooting

**Form not submitting?**
- Make sure you replaced `YOUR_WEB3FORMS_ACCESS_KEY` with your actual key
- Check browser console for errors
- Verify your internet connection

**Not receiving emails?**
- Check your spam folder
- Verify the email address in your Web3Forms dashboard
- Make sure you're using the correct access key

**Want to use a different service?**
The form can be easily adapted to work with other services like:
- Formspree
- EmailJS
- Netlify Forms
- Cloudflare Pages Functions

Just update the `handleSubmit` function to match the API requirements of your chosen service.

## Support

- **Web3Forms Documentation**: https://docs.web3forms.com
- **Web3Forms Support**: support@web3forms.com
- **Same Support**: support@same.new
