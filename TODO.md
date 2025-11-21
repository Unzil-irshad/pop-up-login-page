# Clone Patrick Template into React App

## Information Gathered
- Current React app has basic sections: Home, About, Projects, Contact using React Fullpage.
- Template is a vCard/resume site with sections: Home (Started), About, Resume, Portfolio (Works), Blog, Contacts.
- Template features: Particles background, card-based layout, theme switcher, preloader, header menu, services, pricing, fun facts, clients, contact form, map.
- Current app uses dark theme with gold accents; template has similar but more detailed styling.
- Template uses HTML, CSS (styles.min.css), JS (scripts.min.js, particles.js), and Google Fonts.
- Key feature: Smooth card transitions when navigating between sections (awesome phase changes).

## Plan
- Replace React Fullpage with a custom card-based layout to exactly replicate the template's card switching.
- Update App.jsx to have a page container with card-inners for each section, managed by state for active card.
- Create components for each card: HomeCard, AboutCard, ResumeCard, PortfolioCard, BlogCard, ContactCard.
- Add Header component with logo and navigation menu that switches cards.
- Add Preloader component.
- Add ThemePanel component for color switcher.
- Update CSS to closely match template styles: card layout, particles, responsive grid, animations, etc.
- Add particles effect to Home card using particles.js.
- Populate components with exact template content (services, pricing, fun facts, clients, etc.).
- Add images/assets placeholders or download from template if possible.
- Implement smooth transitions between cards on navigation click.
- Ensure mobile responsiveness and all template features.

## Dependent Files to Edit
- src/App.jsx: Replace fullpage with card container and state management for active card.
- src/components/Home.jsx: Update to HomeCard with particles background.
- src/components/About.jsx: Update to AboutCard with services, pricing, fun facts, clients.
- src/components/Projects.jsx: Rename to PortfolioCard and update content.
- src/components/Contact.jsx: Update to ContactCard with map and form.
- src/styles/App.css: Overhaul to match template CSS exactly.
- Create new: src/components/ResumeCard.jsx, src/components/BlogCard.jsx, src/components/Header.jsx, src/components/Preloader.jsx, src/components/ThemePanel.jsx.

## Followup Steps
- Install additional dependencies if needed (e.g., react-particles for particles effect, google-maps-react for map).
- Test navigation and smooth card transitions.
- Add assets (images, icons) to public folder.
- Verify particles effect, theme switcher, and all interactive elements.
- Ensure exact clone including animations and responsiveness.
