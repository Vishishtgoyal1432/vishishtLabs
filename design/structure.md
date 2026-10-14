VishishtLabs/
│
├── public/
│   ├── images/
│   │   ├── hero/
│   │   ├── projects/
│   │   ├── skills/
│   │   ├── certificates/
│   │   ├── icons/
│   │   └── logos/
│   │
│   ├── resume/
│   ├── favicon.ico
│   └── robots.txt
│
├── src/
│
│   ├── app/
│   │
│   │   ├── api/
│   │   │
│   │   ├── contact/
│   │   │   └── route.js
│   │   │
│   │   ├── github/
│   │   │   └── route.js
│   │   │
│   │   ├── projects/
│   │   │   └── route.js
│   │   │
│   │   ├── certificates/
│   │   │   └── route.js
│   │   │
│   │   └── admin/
│   │       └── route.js
│   │
│   │
│   │   ├── about/
│   │   ├── projects/
│   │   ├── blog/
│   │   ├── certificates/
│   │   ├── contact/
│   │   ├── admin/
│   │   ├── dashboard/
│   │   ├── layout.js
│   │   ├── page.js
│   │   ├── loading.js
│   │   ├── not-found.js
│   │   └── globals.css
│   │
│   ├── components/
│   │
│   │   ├── ui/
│   │   │
│   │   ├── navbar/
│   │   ├── footer/
│   │   ├── hero/
│   │   ├── buttons/
│   │   ├── cards/
│   │   ├── sections/
│   │   ├── forms/
│   │   ├── modal/
│   │   ├── loaders/
│   │   ├── animations/
│   │   ├── icons/
│   │   └── shared/
│   │
│   ├── lib/
│   │
│   │   ├── mongodb.js
│   │   ├── github.js
│   │   ├── cloudinary.js
│   │   ├── mail.js
│   │   ├── validations.js
│   │   └── utils.js
│   │
│   ├── models/
│   │
│   │   ├── Contact.js
│   │   ├── Project.js
│   │   ├── Certificate.js
│   │   ├── Blog.js
│   │   └── User.js
│   │
│   ├── hooks/
│   │
│   │   ├── useScroll.js
│   │   ├── useTheme.js
│   │   └── useAnimation.js
│   │
│   ├── context/
│   │
│   │   ├── ThemeContext.js
│   │   ├── LoadingContext.js
│   │   └── AppContext.js
│   │
│   ├── services/
│   │
│   │   ├── contact.js
│   │   ├── github.js
│   │   ├── projects.js
│   │   └── certificates.js
│   │
│   ├── data/
│   │
│   │   ├── skills.js
│   │   ├── experience.js
│   │   ├── timeline.js
│   │   ├── socialLinks.js
│   │   └── constants.js
│   │
│   ├── styles/
│   │
│   │   ├── animations.css
│   │   └── variables.css
│   │
│   └── middleware.js
│
├── .env.local
├── .gitignore
├── jsconfig.json
├── next.config.mjs
├── eslint.config.mjs
├── package.json
├── README.md
└── LICENSE



Instead of creating folders like hero, about, projects directly under components, I'd recommend a structure that's easier to maintain as the app grows:


components/
│
├── layout/
│   ├── Navbar.jsx
│   ├── Footer.jsx
│   └── Container.jsx
│
├── sections/
│   ├── Hero.jsx
│   ├── About.jsx
│   ├── Skills.jsx
│   ├── Projects.jsx
│   ├── Experience.jsx
│   ├── Contact.jsx
│   └── ...
│
├── ui/
│   ├── Button.jsx
│   ├── Card.jsx
│   ├── Badge.jsx
│   ├── Input.jsx
│   ├── Modal.jsx
│   ├── Loader.jsx
│   └── ...
│
└── shared/
    ├── ThemeToggle.jsx
    ├── SocialLinks.jsx
    └── ScrollToTop.jsx















Navbar
Footer
Hero
About
Projects
Skills
Experience
Timeline
Certificates
GitHub Stats
Tech Stack
Resume
Contact Form
Social Links
Testimonials (optional)
Blog Cards
Project Cards
Skill Cards
Loader
Cursor
Theme Toggle
Scroll Progress
Back To Top











 db - 

Contacts
Projects
Certificates
Blogs
Users (future)
Messages

 apis -

/api/contact
/api/projects
/api/github
/api/blog
/api/certificates
/api/admin



enverment var - 


MONGODB_URI=

NEXT_PUBLIC_BASE_URL=

GITHUB_USERNAME=
GITHUB_TOKEN=

EMAIL_USER=
EMAIL_PASS=

RESEND_API_KEY=

CLOUDINARY_CLOUD_NAME=
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=