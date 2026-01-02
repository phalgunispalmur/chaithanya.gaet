# Cloudinary Setup Guide

This guide will help you set up Cloudinary for image storage in your CGAE Trust website.

## Why Cloudinary?

- **Free Tier**: 25GB storage, 25GB bandwidth per month
- **Image Optimization**: Automatic format conversion, compression, and resizing
- **CDN**: Fast global image delivery
- **No Firebase Storage Costs**: Avoid Firebase Storage pricing

## Step 1: Create Cloudinary Account

1. Go to [https://cloudinary.com](https://cloudinary.com)
2. Click "Sign Up for Free"
3. Create your account with email/password
4. Verify your email address

## Step 2: Get Your Cloudinary Credentials

1. After logging in, go to your **Dashboard**
2. You'll see your account details:
   - **Cloud Name**: (e.g., `your-cloud-name`)
   - **API Key**: (e.g., `123456789012345`)
   - **API Secret**: (e.g., `abcdefghijklmnopqrstuvwxyz123456`)

## Step 3: Create Upload Preset

1. In your Cloudinary dashboard, go to **Settings** → **Upload**
2. Scroll down to **Upload presets**
3. Click **Add upload preset**
4. Configure the preset:
   - **Preset name**: `cgae-trust-images` (or any name you prefer)
   - **Signing Mode**: Select **Unsigned**
   - **Folder**: `cgae-trust` (optional, for organization)
   - **Allowed formats**: `jpg,png,webp,gif`
   - **Max file size**: `10000000` (10MB)
   - **Image transformations**: Leave default or add:
     - Quality: Auto
     - Format: Auto
5. Click **Save**

## Step 4: Configure Environment Variables ✅ COMPLETED

Your `.env` file has already been configured with your Cloudinary credentials:

```env
# Cloudinary Configuration - CONFIGURED ✅
VITE_CLOUDINARY_CLOUD_NAME=dnfda1o7y
VITE_CLOUDINARY_API_KEY=973887225835423
VITE_CLOUDINARY_API_SECRET=tK-QXpAnCtDiNcD5bNqTKF1B-rY
VITE_CLOUDINARY_UPLOAD_PRESET=cgae-trust-images
```

**Your credentials are already set up:**
- ✅ Cloud Name: `dnfda1o7y`
- ✅ API Key: `973887225835423`
- ✅ API Secret: `tK-QXpAnCtDiNcD5bNqTKF1B-rY`
- ⚠️ Upload Preset: `cgae-trust-images` (needs to be created in Step 3)

## Step 5: Test the Integration

1. Restart your development server:
   ```bash
   npm run dev
   ```

2. Go to the admin panel and try uploading an image in:
   - Programs section
   - Gallery section

3. Check the browser console - you should see "Uploading to Cloudinary..." message

## Step 6: Verify Images are Stored in Cloudinary

1. Go to your Cloudinary dashboard
2. Click on **Media Library**
3. You should see your uploaded images in the `cgae-trust` folder
4. The images in your website will now load from Cloudinary URLs

## Fallback Behavior

If Cloudinary is not configured (missing environment variables), the system will automatically fall back to Firebase Storage. This ensures your website continues to work even if Cloudinary setup is incomplete.

## Benefits After Setup

✅ **Free Image Storage**: No more Firebase Storage costs
✅ **Automatic Optimization**: Images are automatically compressed and optimized
✅ **Fast Loading**: CDN delivery for faster image loading
✅ **Format Conversion**: Automatic WebP conversion for modern browsers
✅ **Responsive Images**: Easy image resizing and cropping

## Troubleshooting

### Images not uploading to Cloudinary
- Check that all environment variables are set correctly
- Verify the upload preset exists and is set to "Unsigned"
- Check browser console for error messages

### Images still uploading to Firebase
- Make sure you've restarted the development server after adding environment variables
- Check that `VITE_CLOUDINARY_CLOUD_NAME` and `VITE_CLOUDINARY_UPLOAD_PRESET` are both set

### Upload preset errors
- Ensure the upload preset is set to "Unsigned" mode
- Check that the preset name matches exactly in your `.env` file

## Security Notes

- The API Secret is not used in the frontend (only for server-side operations)
- Upload presets with "Unsigned" mode are safe for frontend use
- Consider setting up folder restrictions and file size limits in your upload preset

## Next Steps

Once Cloudinary is working, you can:
1. Set up automatic image transformations
2. Configure advanced upload restrictions
3. Set up webhooks for image processing notifications
4. Explore Cloudinary's AI-powered features

For more advanced features, refer to the [Cloudinary Documentation](https://cloudinary.com/documentation).