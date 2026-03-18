# Cloudinary Upload Preset Setup

The 400 error means your Cloudinary upload preset needs to be configured correctly.

## Step-by-Step Setup

### 1. Login to Cloudinary
Go to: https://cloudinary.com/console

### 2. Navigate to Upload Settings
- Click on **Settings** (gear icon) in top right
- Click on **Upload** tab in left sidebar

### 3. Create Upload Preset
Scroll down to **Upload presets** section and click **Add upload preset**

### 4. Configure the Preset

**Basic Settings:**
- **Preset name**: `Acre_And_Nest` (must match exactly!)
- **Signing Mode**: **Unsigned** (IMPORTANT!)
- **Folder**: `gallery` (optional, for organization)

**Image Transformations (Optional but Recommended):**
- **Format**: Auto
- **Quality**: Auto
- **Max Width**: 1920
- **Max Height**: 1920

**Access Control:**
- **Use filename**: Yes
- **Unique filename**: Yes
- **Overwrite**: No

### 5. Save the Preset
Click **Save** at the bottom

### 6. Verify Your Credentials

Make sure your `.env` file has the correct values:

```
VITE_CLOUDINARY_CLOUD_NAME=dtnuwjtt3
VITE_CLOUDINARY_UPLOAD_PRESET=Acre_And_Nest
```

**IMPORTANT**: The preset name is case-sensitive!

### 7. Test Upload
- Restart your dev server: `npm run dev`
- Go to Admin Panel → Gallery
- Try uploading an image

## Common Issues

### Issue 1: "Invalid upload preset"
- **Solution**: Make sure preset name in `.env` matches exactly (case-sensitive)
- Check: `Acre_And_Nest` vs `acre_and_nest`

### Issue 2: "Upload preset must be unsigned"
- **Solution**: In Cloudinary console, set Signing Mode to **Unsigned**

### Issue 3: "Invalid cloud name"
- **Solution**: Verify cloud name in `.env` matches your Cloudinary account

## Quick Test

After setup, check browser console for detailed error messages. The updated code will now show the exact Cloudinary error.

## Alternative: Use Default Preset

If you want to test quickly, you can use Cloudinary's default unsigned preset:

1. In Cloudinary Console → Settings → Upload
2. Find the **Enable unsigned uploading** section
3. Note the default preset name (usually `ml_default` or similar)
4. Update your `.env`:
   ```
   VITE_CLOUDINARY_UPLOAD_PRESET=ml_default
   ```

## Verification Checklist

✅ Cloudinary account is active
✅ Upload preset exists and is named `Acre_And_Nest`
✅ Preset signing mode is set to **Unsigned**
✅ Cloud name in `.env` matches Cloudinary dashboard
✅ Preset name in `.env` matches exactly (case-sensitive)
✅ Dev server restarted after changing `.env`

After completing these steps, image uploads should work!
