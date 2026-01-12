# PhotoPro


# Photographer Dashboard & Website

This project is a photographer's portfolio and admin dashboard, built with React, React Router, and lazy loading for page components. It includes both public-facing and admin-facing sections. The public side features a landing page, galleries, booking system, and client testimonials, while the admin side provides an intuitive dashboard for managing bookings, photos, galleries, and more.

## Features

### Public Side (User-Facing)
- **Landing Page** with an animated hero section like a wedding card.
- **About Page** detailing the photographer's story.
- **Gallery Page** to showcase photos.
- **Photos Page** for a detailed view of individual photos.
- **Contact Page** for inquiries.
- **Login Page** for user authentication.
- **Testimonials** from clients.
- **Booking Section** to schedule photoshoots.

### Admin Side
- **Admin Dashboard** with a summary of bookings, growth, contacts, and photos.
- **Manage Photos** section for uploading, editing, and deleting photos.
- **Manage Galleries** for organizing and managing photo galleries.
- **Manage Contacts** for handling user inquiries.
- **Manage Bookings** to approve/reject and view bookings.
- **Manage Queries** for managing user inquiries and questions.
- **Settings** page for site-wide configuration.

### Design
- **Glassmorphism Effect** for a modern, sleek design.
- Fully **Responsive Design** for mobile, tablet, and desktop devices.

### Routing
- **Public Routes**: Routes that are accessible to all users (home, about, gallery, etc.).
- **Admin Routes**: Protected routes for managing the photographer's work, users, and settings.

### Key Routes:
- `/` - Home page (public)
- `/about` - About page (public)
- `/gallery` - Gallery page (public)
- `/photos` - Photos page (public)
- `/contact` - Contact page (public)
- `/login` - Login page (public)
  
#### Admin Routes (Protected):
- `/admin` - Admin dashboard
- `/admin/manage/photos` - Manage photos
- `/admin/manage/galleries` - Manage galleries
- `/admin/manage/contacts` - Manage contacts
- `/admin/manage/bookings` - Manage bookings
- `/admin/manage/queries` - Manage queries
- `/admin/settings` - Admin settings

---

## Getting Started

To get started with this project, follow the steps below:

### Prerequisites

- **Node.js** and **npm** installed on your machine.

You can download and install Node.js from [here](https://nodejs.org/).

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/your-username/photographer-dashboard.git
   cd photographer-dashboard
   ```

2. Install the dependencies:

   ```bash
   npm install
   ```

3. Start the development server:

   ```bash
   npm start
   ```

   The application will be accessible at `http://localhost:3000`.

### Project Structure

```plaintext
src/
│
├── components/
│   ├── layout/
│   │   ├── AdminLayout.js
│   │   ├── Header.js
│   │   └── Footer.js
│   ├── auth/
│   │   └── ProtectedRoute.js
│   └── ui/
│       ├── Loader.js
│       └── Button.js
│
├── pages/
│   ├── Home.js
│   ├── About.js
│   ├── Gallery.js
│   ├── Photos.js
│   ├── Contact.js
│   ├── Login.js
│   ├── admin/
│   │   ├── Dashboard.js
│   │   ├── ManagePhotos.js
│   │   ├── ManageGalleries.js
│   │   ├── ManageContacts.js
│   │   ├── ManageBookings.js
│   │   ├── ManageQueries.js
│   │   └── Settings.js
│   └── NotFound.js
│
├── App.js
├── index.js
└── .gitignore
```

### Usage

Once the development server is running, you can navigate through the following sections:

- **Public pages**: You can view the portfolio, galleries, and contact form as any user would.
- **Admin pages**: Admin users can access and manage photos, galleries, bookings, queries, and settings by visiting `/admin`.

### Conditional Header Rendering

- The **Header** component is hidden on admin routes like `/admin`, but is visible on public pages.
- This behavior is controlled using the `useLocation` hook from `react-router-dom`, which checks the current URL to conditionally render the `Header`.

### Lazy Loading

- Pages are lazy-loaded using React’s `React.lazy()` method, which helps improve the performance by splitting the bundle and only loading components when needed.

---

## Dependencies

- **React**: Frontend library used for building the UI.
- **React Router**: For handling routing between pages.
- **React Lazy & Suspense**: For lazy loading components and showing a loading spinner during page load.
- **Tailwind CSS**: For utility-first CSS styling.
- **React Icons**: For displaying various icons in the UI.

---

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

