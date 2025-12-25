# Assets Folder Structure

## Images
- `public/images/profile/` - Your profile photos
- `public/images/projects/[project-name]/` - Individual project folders with multiple images
- `public/images/certificates/` - Certificate images

## Videos  
- `public/videos/projects/[project-name]/` - Project demo videos organized by project

## Project Structure Example
```
public/
├── images/
│   ├── profile/
│   │   └── profile.jpg
│   ├── projects/
│   │   ├── ecommerce-platform/
│   │   │   ├── main.jpg
│   │   │   ├── dashboard.jpg
│   │   │   ├── mobile.jpg
│   │   │   └── admin-panel.jpg
│   │   ├── ai-task-manager/
│   │   │   ├── main.jpg
│   │   │   ├── ai-features.jpg
│   │   │   └── analytics.jpg
│   │   └── [other-projects]/
│   └── certificates/
└── videos/
    └── projects/
        ├── ecommerce-platform/
        │   ├── demo.mp4
        │   └── features.mp4
        └── [other-projects]/
```

## Usage
- Main project image: `/images/projects/[project-name]/main.jpg`
- Additional images: `/images/projects/[project-name]/[feature].jpg`
- Demo videos: `/videos/projects/[project-name]/demo.mp4`
