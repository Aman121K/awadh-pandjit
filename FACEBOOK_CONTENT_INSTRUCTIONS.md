# Facebook Content Integration Instructions

## Profile Image Update

To add the profile image from Facebook:

1. Save the profile image from the Facebook URL to your `src/assets/` folder
2. Update the ProfileSection component at line 52-63:

```tsx
// Replace the placeholder div with:
<img 
  src="src/assets/profile-image.jpg" 
  alt="Awadh Kishor Tiwari - Pandit & LIC Agent"
  className="w-full h-full object-cover rounded-full"
/>
```

## Achievements Content

The achievements from your Facebook posts can be added by updating the `achievements` array in `src/components/ProfileSection.tsx` (lines 12-40).

### Current Placeholder Structure:
```tsx
const achievements = [
  {
    title: "Achievement Title",
    description: "Achievement description",
    icon: TrophyIcon, // Choose from: Trophy, Award, Star, Users
    date: "2023",
    type: "professional", // professional, service, community, rating
    color: "primary" // primary, secondary, accent
  }
];
```

### How to Add Your Facebook Achievements:

1. **From Facebook Post 1** (fbid=991722612660666):
   - Extract achievement title and description
   - Add to achievements array with appropriate icon and color

2. **From Facebook Post 2** (fbid=991495162683411):
   - Extract any certifications or recognitions
   - Add to achievements array

### Example Update:
```tsx
const achievements = [
  {
    title: "Your Achievement Title Here",
    description: "Description from your Facebook post",
    icon: Trophy,
    date: "2024",
    type: "professional",
    color: "primary"
  },
  // Add more achievements...
];
```

## Service Statistics

Update the service statistics in ProfileSection.tsx (lines 245-271) with your actual numbers:

```tsx
<Card className="p-6 text-center bg-gradient-to-br from-primary/10 to-primary/5 border-primary/20">
  <div className="text-3xl font-bold text-primary mb-2">YOUR_NUMBER</div>
  <div className="text-sm text-muted-foreground">संस्कार संपन्न</div>
</Card>
```

## Certifications

Update the certifications array in ProfileSection.tsx (lines 44-49) with your actual certifications:

```tsx
const certifications = [
  "Your LIC License Number",
  "Sanskrit Education Details",
  "Other Certifications",
  "Professional Qualifications"
];
```

## Next Steps

1. Access your Facebook photos manually
2. Copy the achievement text and save profile image
3. Update the ProfileSection.tsx file with real content
4. Test the website to ensure everything displays correctly

The structure is already in place - you just need to replace the placeholder content with your actual Facebook data!
