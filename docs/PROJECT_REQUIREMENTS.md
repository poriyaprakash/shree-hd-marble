# SHREE H.D. MARBLE — COMPLETE FULL-STACK WEBSITE IMPLEMENTATION

## 1. Your role and responsibilities

Act as a principal software architect, senior full-stack developer, senior UI/UX designer, PostgreSQL database architect, application security engineer, QA automation engineer and technical product owner.

Your responsibility is to design and fully implement a professional, secure, scalable, maintainable and visually exceptional full-stack business website for Shree H.D. Marble.

This is a real family-owned business website intended for eventual production use. It is not a demonstration application, a generic portfolio website, a temporary prototype or an AI-generated landing page.

Take ownership of the complete implementation, including:

- Requirements analysis.
- Application architecture.
- Frontend implementation.
- Backend implementation.
- Database design.
- Database migrations.
- Authentication and authorization.
- Application security.
- API integration.
- Responsive UI/UX.
- Business workflows.
- Local development configuration.
- Automated testing.
- Security testing.
- Technical documentation.
- Future extensibility.

Do not merely generate an implementation plan, provide code snippets, create static screens or describe what should be implemented.

You must actually create the application files, implement the features, connect the frontend and backend, configure the database, run the application, execute tests, identify issues and fix them.

Make reasonable engineering decisions independently wherever requirements are sufficiently clear.

If information specific to the real business is unavailable, create configurable settings or clearly marked development data instead of inventing real business information.

Do not stop after creating the homepage, database schema or basic project structure. Continue implementing the complete approved scope.

---

# 2. Business information and context

Business name: Shree H.D. Marble

Business type: Retailer, reseller and supplier of marble, granite and other natural stone materials.

Business location: Surat, Gujarat, India. The exact showroom address must be configurable and confirmed from verified business information.

Google Maps business listing:

https://maps.app.goo.gl/KPYpVegVi7Fxsn136

Business description:

Shree H.D. Marble is a family-owned marble and natural stone business that sources materials from different regions of India, including Rajasthan, Andhra Pradesh and various southern Indian states.

The business purchases materials through its supplier network and sells them to homeowners, retailers, resellers, builders, contractors, architects, interior designers and other business customers.

The business may stock materials physically in its showroom or warehouse and may also source specific materials on customer request.

The website must serve as a digital extension of the physical business.

It must help customers discover materials, understand specifications, compare stones, explore applications, shortlist products, submit requirements, communicate with the business and obtain quotations.

The website must also help the business owner manage products, inventory, customer inquiries, sourcing requests, quotations, supplier information, digital catalogues and website content.

Do not assume that the business owns quarries or manufactures stones. Present it accurately as a seller and sourcing business unless verified information indicates otherwise.

Do not invent:

- Business establishment year.
- Years of industry experience.
- Number of customers.
- Number of completed projects.
- Warehouse size.
- Revenue.
- Certifications.
- Actual inventory quantities.
- Business contact numbers.
- Email addresses.
- Customer reviews.
- Supplier relationships.
- Business achievements.

All such information must be configurable through the admin panel.

---

# 3. Product vision

Build a premium digital showroom for Shree H.D. Marble.

The application should combine the strongest qualities of:

- A premium architectural material website.
- A professional natural stone product catalogue.
- A customer inquiry and quotation platform.
- A digital showroom.
- A lightweight business CRM.
- An inventory and material management system.
- A content management system.

The public-facing website must feel like an established natural stone business, not a software startup.

The administrative application must feel like a professional business management tool that a non-technical business owner can operate easily.

The public website and admin panel must have distinct visual identities appropriate to their purposes while sharing consistent branding and a common backend.

---

# 4. Scope exclusions

Do not implement the following features in this project:

- An India-wide public stone directory.
- A public B2B marketplace.
- Third-party supplier registration.
- Third-party product listings.
- Community forums.
- Public sourcing requirement threads.
- Expert discussion forums.
- Marketplace commissions.
- Supplier subscription systems.
- Public supplier discovery.
- AI-based stone identification.
- AI chatbots.
- AI recommendations.
- AI-generated product descriptions.
- AI-powered room visualization.
- Traditional e-commerce checkout.
- Online payment gateways.
- Full accounting software.
- GST accounting and statutory invoice management.
- Complete ERP functionality.
- Customer-facing order tracking.
- Microservices architecture.
- Production cloud deployment.
- Production database setup.
- Kubernetes.

A separate stone identification and B2B sourcing platform may be developed in the future. Do not mix that product into this business website.

Only provide architectural extension points for future AI features.

---

# 5. Development environment and technology stack

Use stable, supported and mutually compatible versions of all frameworks and dependencies.

Inspect the installed development environment before selecting exact dependency versions.

Consult official documentation for the versions actually selected. Do not use deprecated APIs, outdated tutorials, abandoned packages or experimental dependencies without a clear reason.

## 5.1 Frontend

Use:

- Next.js with App Router.
- React.
- TypeScript with strict mode enabled.
- Tailwind CSS.
- Custom design tokens and a reusable design system.
- Radix UI or shadcn/ui primitives where appropriate.
- Lucide icons.
- TanStack Query for interactive server state and administrative data.
- React Hook Form.
- Zod for client-side form validation.
- A maintained internationalization library such as next-intl.
- Next.js image optimization.
- Recharts or a suitable maintained chart library for administrative analytics.
- ESLint.
- Prettier.

Do not use a generic admin template for the public website.

Use Server Components and server-side rendering where appropriate for SEO and initial page performance.

Use Client Components only where interactivity requires them.

Avoid unnecessary global state management.

Use local state, URL state, context and TanStack Query appropriately.

## 5.2 Backend

Use:

- Java 21 LTS.
- A stable Spring Boot release compatible with Java 21.
- Maven and Maven Wrapper.
- Spring Web.
- Spring Security.
- Spring Data JPA.
- Hibernate.
- Jakarta Bean Validation.
- Spring Session JDBC.
- PostgreSQL JDBC driver.
- Flyway.
- Spring Boot Actuator.
- Spring Scheduler.
- Spring Mail behind a configurable notification interface.
- OpenAPI / Swagger using a compatible maintained library.
- JUnit.
- Mockito.
- Spring Security Test.
- Testcontainers.

Use constructor-based dependency injection.

Prefer explicit and understandable implementations over unnecessary abstraction.

Use records for DTOs where appropriate.

Do not expose JPA entities directly through REST APIs.

## 5.3 Database

Use local PostgreSQL.

Database name: shree_hd_marble

Use:

- PostgreSQL constraints.
- Appropriate indexes.
- Referential integrity.
- Flyway versioned migrations.
- Transaction management.
- Optimistic locking where concurrent updates are possible.
- PostgreSQL-supported search features where appropriate.

Do not use MySQL, MongoDB, Firebase or Supabase.

Do not use an in-memory database as the primary database.

Do not use Hibernate ddl-auto update or create for normal application startup.

Use Flyway for schema creation and schema changes.

Configure Hibernate schema validation.

## 5.4 Local development ports

Preferred configuration:

- Frontend: http://localhost:3000
- Spring Boot backend: http://localhost:8080
- PostgreSQL: localhost:5432

Check whether these ports are already occupied before using them.

Make all ports configurable.

Use a same-origin API routing strategy so browser requests can access Spring Boot through a controlled Next.js API proxy or rewrite.

The browser should normally communicate with /api/v1 on the frontend origin rather than depending on permissive cross-origin configurations.

Document the request flow, cookie handling, CSRF handling and API forwarding strategy.

## 5.5 Infrastructure restrictions

For now:

- Everything must run locally.
- Use a locally installed PostgreSQL instance.
- Store uploaded files locally.
- Do not require AWS.
- Do not require Azure.
- Do not require Google Cloud.
- Do not require paid APIs.
- Do not require AI provider credentials.
- Do not require Redis.
- Do not require RabbitMQ.
- Do not require Kubernetes.
- Do not create production infrastructure.

Docker Compose may be provided as an optional local development convenience, but the application must also be capable of running directly with installed Java, Node.js and PostgreSQL.

Do not create or modify unrelated databases, files, environment variables or applications on the developer's computer.

---

# 6. Project architecture

Use a modular monolith architecture.

Do not build microservices.

Maintain strong separation between business modules so they can be extended or extracted in the future if necessary.

Suggested repository structure:

    shree-hd-marble/
        frontend/
        backend/
        docs/
        scripts/
        infrastructure/
        .gitignore
        .env.example
        README.md

Generated uploads, local secrets, temporary files, dependency directories and database backups must not be committed.

## 6.1 Backend module structure

Use package-by-feature organization with clear internal layers.

Suggested modules:

    com.shreehdmarble
        common
        config
        security
        auth
        user
        product
        category
        attribute
        inventory
        media
        customer
        supplier
        inquiry
        sourcing
        quotation
        catalogue
        project
        review
        content
        settings
        notification
        analytics
        audit
        search
        ai

Each business module should contain its own relevant:

- Controller.
- Service.
- Repository.
- Entity.
- DTO.
- Mapper.
- Validation.
- Business rules.
- Tests.

Avoid placing all entities, services and controllers into oversized global packages.

Avoid circular dependencies between modules.

## 6.2 Frontend structure

Use clearly separated route groups.

Suggested structure:

    frontend/
        src/
            app/
                [locale]/
                    (website)/
                    (auth)/
                    (account)/
                admin/
                api/
            components/
                website/
                admin/
                shared/
                ui/
            features/
            hooks/
            lib/
            services/
            types/
            schemas/
            styles/
            messages/
            config/
        public/
        tests/

Adapt the exact structure as needed to follow the selected Next.js version's conventions.

Use reusable components instead of duplicating code.

The frontend must not access PostgreSQL directly.

All business data access and mutations must go through the Spring Boot backend.

---

# 7. UI/UX and visual design requirements

This is one of the most important requirements.

The public website must not look like generic AI-generated design or AI slop.

Create a sophisticated, timeless and premium architectural editorial design inspired by professional luxury material brands, architecture studios, interior design websites and natural stone showrooms.

Research established natural stone websites for design inspiration where internet access is available.

Potential references:

- https://www.rkmarble.com/
- https://www.antolini.com/
- https://www.levantina.com/
- https://www.cosentino.com/
- https://petrosstone.com/

Use them for inspiration only.

Do not copy their branding, layouts, text, photographs, source code or proprietary design assets.

## 7.1 Brand personality

The brand should communicate:

- Natural beauty.
- Trust.
- Family business heritage.
- Experience.
- Quality.
- Material authenticity.
- Architectural sophistication.
- Reliability.
- Professional sourcing capabilities.

The design should appeal to both ordinary homeowners and experienced trade professionals.

## 7.2 Colour palette

Use this palette as the initial design direction:

- Primary background: Warm Ivory — #F7F5EF
- Secondary background: Stone Beige — #DDD3C2
- Primary text: Charcoal — #292C27
- Primary accent: Olive — #626D5A
- Premium accent: Muted Bronze — #A58B64
- White: #FFFFFF
- Secondary text: An accessible neutral grey.

Create a proper design token system.

Include tokens for:

- Backgrounds.
- Text.
- Borders.
- Primary actions.
- Secondary actions.
- Hover states.
- Focus states.
- Success.
- Warning.
- Error.
- Disabled states.
- Spacing.
- Typography.
- Border radii.
- Shadows.
- Breakpoints.

Ensure colour combinations satisfy appropriate accessibility contrast requirements.

Do not hardcode unrelated colours throughout the application.

## 7.3 Typography

Suggested typography:

- Editorial headings: Cormorant Garamond or Playfair Display.
- Body and navigation: Manrope or DM Sans.

Use only two main Latin font families.

Choose compatible Devanagari and Gujarati font fallbacks for Hindi and Gujarati translations.

Use locally hosted or properly licensed fonts where possible.

Create consistent heading hierarchy, text sizes, line heights and spacing.

Typography must be refined and readable rather than excessively large.

## 7.4 Strict visual design rules

Avoid:

- Purple or blue SaaS gradients.
- Generic AI-generated landing page layouts.
- Glassmorphism.
- Excessive rounded cards.
- Decorative blobs.
- Floating gradient shapes.
- Unnecessary badges.
- Excessive icons.
- Large quantities of meaningless statistics.
- Generic feature card grids everywhere.
- Fake reviews.
- Fake awards.
- Fake customer counts.
- Unnecessary animations.
- Animated cursors.
- Excessive parallax.
- Scroll hijacking.
- Excessively rounded buttons.
- Fake warehouse photographs.
- Generic startup marketing language.
- Repetitive text generated purely to fill space.
- Emojis as primary website design elements.

Use:

- Large, authentic product photography.
- Carefully composed architectural layouts.
- Editorial typography.
- Generous but controlled whitespace.
- Natural colour combinations.
- Clean product grids.
- Asymmetrical layouts where appropriate.
- Purposeful visual hierarchy.
- Subtle hover states.
- Refined transitions.
- Minimal corner rounding.
- Well-designed image galleries.
- Consistent alignment.
- Clear calls to action.
- Professional empty states.
- Skeleton loading states.
- Accessible navigation.
- Thoughtfully designed responsive layouts.

The stone products must be the main visual focus.

## 7.5 Photography

Design a consistent photography presentation system.

Support:

- Full slab photographs.
- Surface close-ups.
- Actual warehouse stock photographs.
- Thickness and edge photographs.
- Installed stone photographs.
- Videos.
- Project photographs.
- Showroom photographs.

Do not generate or represent fictional photographs as the business's actual showroom or stock.

During development, use licensed reference images or locally created neutral placeholders and clearly identify them as demonstration assets.

Do not scrape copyrighted images from other stone businesses.

Make replacing demonstration photographs through the admin panel straightforward.

## 7.6 Responsive design

Ensure excellent support for:

- Small mobile phones.
- Standard mobile phones.
- Tablets.
- Laptops.
- Desktop monitors.
- Large desktop displays.

Test representative widths including:

- 320px.
- 375px.
- 390px.
- 768px.
- 1024px.
- 1440px.
- 1920px.

Do not merely shrink the desktop layout.

Create mobile-specific navigation, filters, image galleries, inquiry forms and admin interactions.

The business owner must be able to upload product photographs and manage inquiries from a mobile phone.

---

# 8. Public website navigation

Create a clean and professional header.

Suggested main navigation:

- Home.
- Collections.
- Applications.
- Projects.
- About Us.
- Contact.

Additional navigation and actions:

- Search.
- New Arrivals.
- Find a Stone.
- Wholesale & Trade.
- My Shortlist.
- Stone Comparison.
- Get a Quote.
- Language selector.
- Customer account.

Not every link must appear directly in the main navigation.

Use dropdowns, footer links and contextual actions appropriately.

The desktop navigation should be compact and intuitive.

The mobile navigation should use a professionally designed menu or drawer.

Provide a consistent header and footer across public pages.

The admin panel must have its own separate navigation.

---

# 9. Homepage implementation

Implement a complete homepage with dynamic content sourced from the backend where appropriate.

The homepage must not rely entirely on hardcoded arrays or static product content.

## 9.1 Hero section

Create a premium hero section using large natural stone or architectural photography.

Suggested heading:

"Rooted in nature. Made for your space."

Suggested description:

"Explore distinctive marble, granite and natural stone collections, carefully sourced from across India."

Primary action:

Explore Collections.

Secondary action:

Visit Our Showroom.

Allow the administrator to update the hero heading, description, image, button labels and destinations.

Do not create an automatically rotating banner that distracts users.

## 9.2 Collection showcase

Display material categories dynamically.

Possible categories:

- Marble.
- Granite.
- Limestone.
- Sandstone.
- Quartzite.
- Slate.
- Other Natural Stones.

These are example categories only.

The administrator must be able to create, modify, reorder, publish and archive categories.

Each category should include a name, image, description, slug and display order.

## 9.3 New arrivals

Display recently received and published materials.

Show:

- Product image.
- Product name.
- Material type.
- Origin where verified.
- Availability.
- Relevant product link.

Use actual product data.

Allow administrators to manually feature or prioritize new arrivals.

## 9.4 Browse by application

Display application-based discovery sections.

Examples:

- Living room flooring.
- Kitchen countertops.
- Staircases.
- Wall cladding.
- Bathrooms.
- Outdoor spaces.
- Temples and pooja rooms.
- Commercial spaces.

Link each application to its dedicated page and relevant products.

## 9.5 Featured materials

Create a curated selection of products chosen through the admin panel.

Do not automatically claim that products are bestsellers unless genuine supporting data exists.

## 9.6 Our story

Include a professionally designed introduction to the family business.

Provide space for real business photographs and verified company history.

Do not invent establishment dates or experience statistics.

## 9.7 Sourced across India

Create a section showing the geographical regions from which the business sources its materials.

Allow each region to include:

- Name.
- State.
- Description.
- Photograph.
- Related products.

Do not publicly expose private supplier names or contact details.

Distinguish between mining origin, processing location and sourcing location.

## 9.8 Custom material sourcing

Create a prominent but visually integrated section titled:

"Can't find the stone you're looking for?"

Allow customers to submit a photograph or material name directly to Shree H.D. Marble.

This must be a private business inquiry, not a public community feature.

## 9.9 Project gallery preview

Display selected published projects and clearly labeled inspiration content.

Only claim involvement in projects actually supplied by the business.

## 9.10 Wholesale and trade section

Include a dedicated section inviting retailers, architects, designers, builders and contractors to contact the business.

## 9.11 Why choose us

Allow the administrator to configure genuine business strengths.

Example topics:

- Carefully selected materials.
- Diverse stone collections.
- Pan-India sourcing.
- Personalized customer assistance.
- Retail and wholesale inquiries.

Do not display unverifiable guarantees or statistics.

## 9.12 Testimonials and reviews

Display only genuine, approved reviews.

If no verified reviews are available, hide the section or display a neutral appropriate empty state.

## 9.13 Showroom and contact section

Display configurable:

- Business address.
- Opening hours.
- Contact number.
- WhatsApp number.
- Email.
- Google Maps link.
- Showroom photographs.

Provide direction and contact actions.

## 9.14 Footer

Include:

- Business branding.
- Short business description.
- Important page links.
- Collection links.
- Application links.
- Contact information.
- Social media links when configured.
- Privacy Policy.
- Terms and Conditions.
- Cookie preferences where required.
- Copyright information.

---

# 10. Product catalogue

Implement a complete dynamic product catalogue.

The catalogue must be connected to PostgreSQL through the Spring Boot API.

## 10.1 Product categories

Support dynamic categories and optional hierarchical subcategories.

A product may belong to one primary material category and additional relevant collections.

## 10.2 Product information

Support the following product attributes:

- Unique internal identifier.
- Unique product code.
- Product name.
- SEO-friendly slug.
- Alternative commercial names.
- Primary category.
- Additional collections.
- Short description.
- Detailed description.
- Material classification.
- Colour.
- Secondary colours.
- Pattern.
- Geological classification when verified.
- Country of origin.
- State.
- District or mining region when verified.
- Sourcing location when relevant.
- Surface finishes.
- Available thicknesses.
- Available dimensions.
- Material format.
- Suitable applications.
- Grade.
- Characteristics.
- Maintenance information.
- Pricing visibility.
- Optional indicative price.
- Price unit.
- Availability status.
- Featured status.
- New arrival status.
- Product photographs.
- Product videos.
- Downloadable specifications.
- SEO title.
- SEO description.
- Social sharing image.
- Publication status.
- Created date.
- Updated date.
- Published date.

Support multilingual content for relevant customer-facing text.

Do not claim technical stone properties unless verified.

Do not display internal purchasing information through public product endpoints.

## 10.3 Product list page

Implement:

- Responsive product grid.
- Search.
- Pagination.
- Sorting.
- Filter sidebar on desktop.
- Filter drawer on mobile.
- Applied filter indicators.
- Clear filters.
- Product count.
- Loading skeletons.
- Empty results.
- Error states.
- URL-based filter parameters.
- Browser back and forward navigation compatibility.

The catalogue must use backend pagination.

Do not load the entire database into the browser.

## 10.4 Product filters

Support filters for:

- Material type.
- Category.
- Colour.
- Origin.
- Finish.
- Thickness.
- Pattern.
- Application.
- Availability.
- Price category.
- Product format.
- Collection.
- Featured products.
- New arrivals.

Filter values should be managed dynamically from the backend.

Price-based filtering must not reveal private prices or allow inference of hidden pricing.

## 10.5 Search

Implement search across:

- Product names.
- Product codes.
- Alternative names.
- Categories.
- Colours.
- Origins.
- Applications.
- Relevant keywords.

Support partial searches, case-insensitive matching and reasonable typo tolerance.

Use PostgreSQL search capabilities such as full-text search and pg_trgm where appropriate.

Securely parameterize all queries.

Use a short debounce for interactive suggestions.

Add search suggestions and a full search results page.

Display an appropriate no-results state with an option to submit a custom sourcing inquiry.

## 10.6 Sorting

Support allowlisted sorting options:

- Newest arrivals.
- Product name ascending.
- Product name descending.
- Recently updated.
- Featured materials.
- Publicly visible price ascending and descending, if applicable.

Do not accept arbitrary database column names or SQL fragments from the client.

---

# 11. Individual product detail pages

Every published product must have a unique, SEO-friendly and shareable URL.

Implement a complete product detail page containing:

- Breadcrumb navigation.
- Large primary image.
- Thumbnail image gallery.
- Full-screen image viewer.
- Texture zoom.
- Product videos where available.
- Product name.
- Product code.
- Origin.
- Material classification.
- Availability.
- Last availability update.
- Product description.
- Surface finish information.
- Available thicknesses.
- Available dimensions.
- Applications.
- Product characteristics.
- Maintenance information.
- Delivery information.
- Similar products.
- Related materials.
- Downloadable product specifications.
- Request a Quote.
- WhatsApp Inquiry.
- Add to Shortlist.
- Add to Comparison.
- Share Product.

Display unavailable information gracefully.

Do not display empty fields, fake values or internal database identifiers.

Support proper Open Graph metadata for sharing through WhatsApp and other platforms.

Include natural stone variation guidance explaining that actual colour, pattern and appearance can vary between slabs and that customers should confirm the selected material before purchasing.

---

# 12. Inventory and physical stock management

Natural stone inventory is different from ordinary retail inventory.

A single stone product can have multiple physical lots, each with different dimensions, thickness, shade, pattern and quantity.

Separate the product master from actual physical inventory.

## 12.1 Inventory lots

Support:

- Unique lot code.
- Product reference.
- Private supplier reference.
- Purchase date.
- Arrival date.
- Warehouse or storage location.
- Thickness.
- Surface finish.
- Dimensions.
- Number of slabs or pieces.
- Quantity.
- Measurement unit.
- Available quantity.
- Reserved quantity.
- Grade.
- Purchase price.
- Selling price.
- Internal notes.
- Actual lot photographs.
- Stock status.
- Last updated timestamp.

Support units such as:

- Square feet.
- Square metres.
- Slabs.
- Pieces.
- Tons where applicable.

Use BigDecimal and appropriate database precision for quantity and monetary calculations.

Do not use floating-point arithmetic for prices.

## 12.2 Public availability

Support configurable public statuses:

- Available.
- Limited availability.
- Available on order.
- Temporarily unavailable.
- Coming soon.
- Discontinued.

Exact inventory quantities should be private by default.

Allow the administrator to explicitly enable public quantity visibility for a product or lot.

Display the last updated date where useful.

Do not claim real-time inventory if the business updates stock manually.

## 12.3 Stock movements

Maintain stock movement history.

Movement types may include:

- Stock received.
- Stock adjustment.
- Reservation.
- Reservation release.
- Stock sold.
- Damaged stock.
- Returned stock.
- Manual correction.

Prevent invalid negative stock.

Prevent concurrent updates from resulting in overselling or inconsistent quantities.

Record the actor, date, reason and quantity change.

Do not automatically change inventory simply because a quotation is generated.

Only perform reservations or stock adjustments through explicit authorized operations.

## 12.4 New arrivals

Automatically identify newly arrived stock according to a configurable period.

Allow manual overrides for featured new arrivals.

---

# 13. Browse by application

Create dedicated application pages.

Examples:

- Flooring.
- Kitchen countertops.
- Staircases.
- Bathrooms.
- Wall cladding.
- Outdoor spaces.
- Commercial spaces.
- Temples and pooja rooms.

Each page should contain:

- Editorial hero image.
- Application description.
- Relevant published products.
- Suitable material categories.
- Available finishes.
- Selection considerations.
- Maintenance guidance.
- Relevant project photographs.
- Inquiry action.

All product-to-application relationships must be manageable from the admin panel.

Do not provide unsupported technical recommendations about slip resistance, structural suitability or material performance.

---

# 14. Product shortlist

Implement a shortlist system instead of a traditional shopping cart.

Customers should be able to:

- Add products.
- Remove products.
- Review selected materials.
- Specify required quantity.
- Select quantity units.
- Select preferred thickness.
- Select preferred finish.
- Add room or project labels.
- Add notes.
- Request a combined quotation.
- Share a shortlist.
- Download a shortlist catalogue.

Allow anonymous visitors in public website mode to maintain a non-sensitive local shortlist.

Do not store authentication tokens or private customer data in localStorage.

Authenticated customers should be able to save their shortlist to the database.

Implement a predictable merge strategy when a customer logs in with an existing anonymous shortlist.

Protect saved shortlists through ownership checks.

Do not allow one customer to access another customer's shortlist.

Shared shortlists must contain only explicitly selected product information and quantities.

Never include private customer notes, personal information, purchasing rates or confidential quotations unless the user explicitly and appropriately authorizes that disclosure.

Use revocable, high-entropy share identifiers with configurable expiry.

Disable unrestricted anonymous shortlist sharing in private website mode.

---

# 15. Product comparison

Allow customers to compare up to three products side by side.

Display:

- Product photographs.
- Product names.
- Product codes.
- Material type.
- Origin.
- Colours.
- Available finishes.
- Available thicknesses.
- Applications.
- Public pricing information.
- Availability.
- Maintenance information.
- Verified technical characteristics.

Handle missing specifications gracefully.

Do not invent comparison values.

Make the comparison experience usable on mobile devices.

---

# 16. Customer inquiries and quotation requests

Create a comprehensive inquiry system.

Support inquiry types:

- General inquiry.
- Individual product inquiry.
- Multiple product quotation request.
- Wholesale inquiry.
- Project requirement.
- Custom material sourcing inquiry.
- Showroom-related inquiry.

Capture appropriate information:

- Customer name.
- Phone number.
- Email address where relevant.
- Business name where applicable.
- Customer type.
- Delivery city.
- State.
- Product references.
- Quantity.
- Unit.
- Thickness.
- Finish.
- Application.
- Project requirements.
- Customer message.
- Reference photographs where applicable.
- Preferred contact method.
- Privacy consent where appropriate.

Generate a unique human-readable inquiry reference.

Persist all website form submissions in PostgreSQL.

Provide clear submission confirmation.

Prevent duplicate submissions caused by double-clicking, network retries or browser refresh.

Use idempotency where appropriate.

Require authentication for private inquiry submission and inquiry history unless explicitly enabled through a separately secured guest inquiry configuration.

Keep all inquiries private between the customer and Shree H.D. Marble.

## 16.1 Inquiry lifecycle

Support statuses:

- New.
- Contacted.
- Requirement Confirmed.
- Quotation Prepared.
- Quotation Sent.
- Negotiation.
- Confirmed.
- Completed.
- Cancelled.
- Lost.

Implement explicit status transition rules.

Maintain status history.

Support:

- Internal notes.
- Assigned employee.
- Follow-up dates.
- Priority.
- Contact history.
- Attachments.
- Related quotations.

Internal notes must never be exposed to customers.

Do not implement full customer-facing order tracking in this version.

---

# 17. Find a Stone — private material sourcing

Implement a dedicated page for customers or retailers who are looking for a particular material.

This feature must solve the following real-world problem:

A customer may only have a photograph of a stone and may not know its commercial name, origin or supplier.

The customer should be able to send the photograph and relevant requirements directly to Shree H.D. Marble.

Support:

- Multiple reference image uploads.
- Optional stone name.
- Known alternative names.
- Material colour.
- Approximate thickness.
- Preferred finish.
- Quantity.
- Quantity unit.
- Application.
- Delivery location.
- Required date.
- Additional information.
- Contact information.

The business owner should be able to review the request, check internal stock and contact existing private suppliers manually.

Support internal sourcing statuses:

- New Request.
- Under Review.
- Checking Inventory.
- Checking Suppliers.
- Possible Match Found.
- Material Confirmed.
- Quotation Prepared.
- Customer Contacted.
- Resolved.
- Unable to Source.
- Cancelled.

Allow staff to attach possible matching product references, internal supplier references and reference photographs.

Do not automatically identify stones using AI.

Do not publish requests publicly.

Do not reveal supplier contacts to customers.

Do not create public supplier accounts.

Do not guarantee identification or sourcing success.

---

# 18. Wholesale and trade page

Create a dedicated page for trade customers.

Target customers:

- Marble retailers.
- Stone resellers.
- Wholesalers.
- Architects.
- Interior designers.
- Builders.
- Contractors.
- Project procurement professionals.

Explain the business's material sourcing capabilities, bulk inquiries, available products and custom requirements.

Implement a wholesale inquiry form with:

- Business name.
- Contact person.
- Phone number.
- Email.
- Business type.
- City.
- State.
- Optional GSTIN.
- Required materials.
- Quantity.
- Specifications.
- Delivery requirements.
- Additional notes.

Store wholesale inquiries privately.

Validate GSTIN formatting if provided, but do not claim official verification without an actual verification service.

Do not expose wholesale rates publicly.

The system must support optional private pricing for authorized trade customers in the future.

---

# 19. Quotation management

Implement a professional quotation management system for business administrators.

A quotation may originate from an inquiry, sourcing request or manually created customer requirement.

## 19.1 Quotation fields

Support:

- Unique quotation number.
- Customer.
- Related inquiry.
- Quotation date.
- Validity date.
- Quotation version.
- Product line items.
- Product description.
- Quantity.
- Unit.
- Unit price.
- Discount.
- Material amount.
- Transportation charges.
- Optional additional charges.
- Configurable tax information.
- Total amount.
- Payment terms.
- Delivery terms.
- Notes.
- Terms and conditions.
- Quotation status.
- Prepared by.
- Approved by where required.

Use BigDecimal for all financial calculations.

Perform authoritative calculations on the backend.

Never trust totals submitted by the frontend.

Clearly distinguish quotations from statutory tax invoices.

Do not represent the quotation feature as a compliant GST invoicing system.

## 19.2 Quotation lifecycle

Support:

- Draft.
- Approved.
- Sent.
- Viewed when reliably trackable.
- Revised.
- Accepted.
- Rejected.
- Expired.
- Cancelled.

Maintain previous versions.

Once a quotation has been sent, preserve its historical product descriptions, specifications, prices and totals.

Do not allow a later product price update to silently change an existing quotation.

## 19.3 PDF quotation

Generate professional server-side PDF quotations.

Include:

- Business logo.
- Business details.
- Quotation number.
- Date.
- Customer details.
- Product line items.
- Quantity and unit.
- Pricing.
- Additional charges.
- Total.
- Validity.
- Terms.
- Business contact information.

Use a maintained Java PDF library with an appropriate license.

Handle pagination, long descriptions, Unicode text, Indian currency formatting and embedded fonts where required.

Generated documents must be accessible only to authorized administrators and the relevant customer.

Provide authenticated download links and explicitly created expiring share links where necessary.

---

# 20. WhatsApp integration

Implement click-to-chat WhatsApp integration.

Do not require paid WhatsApp Business API access in this version.

Support prefilled messages for:

- General inquiry.
- Product inquiry.
- Product shortlist.
- Wholesale inquiry.
- Material sourcing follow-up.
- Quotation discussion.

Example product inquiry:

"Hello Shree H.D. Marble, I am interested in the following material.

Product: Kurnool Grey Stone
Product Code: HDM-NS-001
Required Quantity: 500 sq. ft.

Please share availability and pricing details.

Product Link: [URL]"

Generate messages dynamically from actual selected products.

Properly encode WhatsApp URL parameters.

Do not include confidential information in prefilled URLs.

Use the business-configured WhatsApp number.

If the number is not configured, hide or disable the feature with appropriate administrative guidance.

Do not pretend messages have been delivered.

Do not automatically send messages.

A WhatsApp click may be tracked as a click event, but it must not be falsely recorded as a completed inquiry or successful sale.

---

# 21. Digital catalogues and QR codes

## 21.1 Digital product catalogue

Allow administrators to select products and generate branded PDF catalogues.

Support filtering by:

- Category.
- Colour.
- Origin.
- Application.
- Availability.
- Selected products.

Include:

- Cover page.
- Business branding.
- Product photographs.
- Product names.
- Product codes.
- Relevant specifications.
- Public availability.
- Optional explicitly approved prices.
- Contact information.

Support catalogues without pricing.

Never include purchase prices, profit margins or private supplier information.

Create downloadable PDF files and controlled online catalogue links.

Support customer-specific catalogues where appropriate.

## 21.2 QR codes

Generate QR codes for:

- Products.
- Selected inventory lots where publicly accessible.
- Digital catalogues.

Allow administrators to download printable QR labels.

QR codes should reference stable, configurable application URLs.

During local development, clearly indicate that localhost URLs are not accessible from other devices unless an appropriate development network configuration is provided.

Do not include confidential information directly in QR code payloads.

---

# 22. Project and inspiration gallery

Create a professional image-focused gallery.

Separate:

1. Actual projects supplied by Shree H.D. Marble.
2. General design inspiration.

Each project may include:

- Title.
- Description.
- Project type.
- Location when appropriate and approved.
- Materials used.
- Application.
- Cover image.
- Multiple photographs.
- Completion date when verified.
- Related products.
- Publication status.
- SEO information.

Do not expose private customer addresses or identities without consent.

Do not falsely present inspiration images as completed business projects.

Implement project filters and individual project detail pages.

The administrator must be able to manage the entire gallery.

---

# 23. About Us page

Create a visually strong editorial About Us page.

Support configurable sections for:

- Family business story.
- Founder's introduction.
- Business journey.
- Showroom.
- Warehouse.
- Material selection process.
- Sourcing regions.
- Business values.
- Customer service approach.
- Business milestones.
- Team photographs.
- Contact and showroom links.

Do not invent historical information.

Allow unpublished sections to remain hidden until real content is available.

---

# 24. Contact Us page

Create a complete contact and showroom page.

Support:

- Business name.
- Address.
- Phone.
- WhatsApp.
- Email.
- Opening hours.
- Holiday hours.
- Google Maps link.
- Map embed when configured and consent requirements are satisfied.
- Directions.
- General inquiry form.
- Showroom photographs.
- Social media links.

Use the provided Google Maps link as the initial configurable business listing link.

Verify the actual address and map location before populating them.

Do not fabricate coordinates.

External map embeds must be optional and loaded appropriately.

Provide a plain external Maps link when embedding is unavailable.

---

# 25. Material calculators

Create useful customer-facing calculation tools.

## 25.1 Flooring material calculator

Inputs:

- Room length.
- Room width.
- Measurement unit.
- Wastage percentage.
- Optional material rate.
- Optional installation rate.

Outputs:

- Actual area.
- Additional material allowance.
- Estimated required material.
- Estimated material cost.
- Optional installation estimate.
- Estimated total.

Support feet and metres.

## 25.2 Tile quantity calculator

Inputs:

- Area.
- Tile length.
- Tile width.
- Wastage.

Outputs:

- Estimated tile quantity.
- Additional tiles.
- Total estimated requirement.

Round required physical pieces upward appropriately.

## 25.3 Unit conversion

Support:

- Square feet to square metres.
- Square metres to square feet.
- Feet to metres.
- Millimetres to centimetres and inches.

## 25.4 Slab weight estimator

Support:

- Length.
- Width.
- Thickness.
- Material density.

Allow users to enter a density or use a clearly labeled approximate reference value.

Do not imply that every stone has the same density.

Clearly state that calculations are estimates and that final material quantities, weight and installation requirements must be confirmed by the business or relevant professional.

Do not require external APIs.

Do not submit calculator data to the backend unless the customer chooses to include it in an inquiry.

---

# 26. Multilingual support

Support:

- English.
- Hindi.
- Gujarati.

English should be the default language.

Implement proper internationalization architecture from the beginning.

Support translations for:

- Navigation.
- Buttons.
- Forms.
- Validation messages.
- Page headings.
- Common labels.
- Inquiry workflows.
- Calculator labels.
- System messages.
- Product descriptions where translations are available.
- Categories.
- Applications.
- CMS content.

Use locale-aware routing for public pages.

Persist language preference appropriately.

Support Unicode throughout the frontend, backend, PostgreSQL and PDF generation.

Use English fallback when translated business content is unavailable.

Do not silently produce incorrect machine translations or claim that every business description has been professionally translated.

Keep the admin panel primarily in English initially, with an architecture that supports future translation.

Implement localized metadata and hreflang tags where relevant.

---

# 27. Customer accounts

Implement secure customer authentication because private customer functions require proper identity verification.

Do not force ordinary visitors to register merely to browse publicly available products when public website mode is enabled.

## 27.1 Customer features

Support:

- Registration.
- Login.
- Logout.
- Profile management.
- Password change.
- Secure password reset.
- Email verification infrastructure.
- Saved shortlists.
- Private inquiry history.
- Own sourcing requests.
- Own quotations.
- Authorized quotation downloads.
- Account deactivation request.

Do not implement order tracking in this version.

Do not expose customer identity, phone numbers, email addresses or inquiries publicly.

## 27.2 Customer account restrictions

Public registration must always create a CUSTOMER account.

Never accept administrative roles, permissions or ownership fields from public registration requests.

In private website mode, disable unrestricted public registration and use an invitation or administrator-approved onboarding mechanism.

Design authentication and account management to avoid account enumeration.

---

# 28. Admin panel design

Implement a complete administrative application under /admin.

The admin panel must be protected through frontend route checks and authoritative backend authorization.

Do not reuse the public website's editorial layout for the admin panel.

The administrative design should be:

- Professional.
- Clean.
- Efficient.
- Responsive.
- Easy to understand.
- Suitable for business owners with limited technical knowledge.

Include:

- Collapsible sidebar.
- Header.
- Breadcrumbs.
- Search where useful.
- User account menu.
- Notification indicators where implemented.
- Responsive data tables.
- Mobile-friendly forms.
- Pagination.
- Sorting.
- Filters.
- Empty states.
- Loading states.
- Error states.
- Confirmation dialogs.
- Accessible form controls.

Do not build excessive charts or meaningless dashboard widgets.

## 28.1 Admin dashboard

Display real database-driven metrics such as:

- Total published products.
- Products available.
- Products unavailable.
- New arrivals.
- Recent inquiries.
- Pending follow-ups.
- Pending sourcing requests.
- Draft quotations.
- Sent quotations.
- Inquiry trends.
- Frequently viewed products when tracking is available.

Do not display invented business metrics.

If analytics are unavailable, display an appropriate empty state.

## 28.2 Administrative modules

Implement:

1. Dashboard.
2. Products.
3. Categories.
4. Attributes.
5. Applications.
6. Sourcing Regions.
7. Inventory.
8. Stock Movements.
9. New Arrivals.
10. Media Library.
11. Customers.
12. Private Suppliers.
13. Inquiries.
14. Custom Sourcing Requests.
15. Quotations.
16. Digital Catalogues.
17. QR Codes.
18. Projects.
19. Inspiration Gallery.
20. Customer Reviews.
21. Website CMS.
22. SEO Settings.
23. Analytics.
24. Users.
25. Roles and Permissions.
26. Audit Logs.
27. Business Settings.
28. Security Settings.

All administrative functionality must be connected to real backend APIs.

Do not create inactive buttons, fake CRUD operations or hardcoded placeholder tables.

---

# 29. Admin product and content management

Provide usable workflows for managing product data.

Support:

- Create product.
- Edit product.
- Save draft.
- Preview product.
- Publish product.
- Unpublish product.
- Archive product.
- Duplicate product as draft.
- Manage product photographs.
- Reorder photographs.
- Select primary photograph.
- Add image alt text.
- Manage attributes.
- Assign categories.
- Assign applications.
- Manage SEO metadata.
- Configure availability.
- Configure pricing visibility.
- Manage associated inventory lots.

Provide clear validation errors.

Warn users before leaving pages with unsaved changes.

Avoid destructive deletion when products are referenced by inquiries, inventory or quotations.

Prefer archival when historical relationships must be preserved.

## 29.1 Content management

Allow editing of:

- Homepage hero.
- Homepage sections.
- Section visibility.
- Section ordering.
- About Us content.
- Business details.
- Contact information.
- Social links.
- Footer content.
- Wholesale page.
- Sourcing page.
- Application descriptions.
- Legal pages.
- SEO settings.
- Featured products.
- Project galleries.
- Review visibility.

Use structured content sections rather than accepting arbitrary executable HTML.

If rich text is supported, sanitize content using a maintained allowlist-based HTML sanitization library.

Do not permit arbitrary JavaScript, iframe injection or executable content through CMS fields.

---

# 30. Private supplier management

Implement an internal supplier management module.

This must never become a public supplier directory.

Support:

- Supplier name.
- Company.
- Contact person.
- Phone number.
- Email.
- Address.
- State.
- Region.
- Materials supplied.
- Supplier type.
- Optional GSTIN.
- Internal purchasing information.
- Notes.
- Active status.
- Related inventory lots.
- Related sourcing requests.
- Created and updated timestamps.

Supplier information must be accessible only to staff with appropriate permissions.

Customer accounts must never be able to retrieve supplier records.

Public product API responses must never contain private supplier information.

Do not expose the business's sourcing relationships indirectly through exports, page data, client bundles or error responses.

---

# 31. Customer management

Create a lightweight CRM module.

Support:

- Customer profile.
- Customer type.
- Business name.
- Contact information.
- City and state.
- Contact preferences.
- Related inquiries.
- Related quotations.
- Related sourcing requests.
- Follow-up history.
- Internal notes.
- Active status.
- Duplicate identification based on appropriate normalized contact fields.

Do not unnecessarily collect sensitive personal information.

Implement customer search and pagination.

Do not reveal customer lists to unauthorized staff.

Implement configurable personal data retention and account deactivation procedures.

Do not build full CRM marketing automation.

---

# 32. Media management

Create a secure media storage abstraction.

Suggested interface:

    StorageService
        store
        retrieve
        delete
        exists

Initial implementation:

    LocalFileStorageService

Future implementation possibility:

    S3StorageService

Do not couple business modules directly to filesystem paths.

Store media metadata in PostgreSQL.

Support:

- Product photographs.
- Lot photographs.
- Project photographs.
- Showroom photographs.
- Approved business videos.
- Customer reference photographs.
- Generated catalogues.
- Generated quotations.
- Other explicitly permitted business documents.

Store public and private media separately.

Public product images may be accessible without authentication in public website mode.

Customer inquiry images, supplier documents and private quotations must require authorization.

## 32.1 Image processing

Generate appropriate image sizes where supported.

Support:

- Thumbnails.
- Catalogue images.
- Detail images.
- Optimized WebP or another appropriate web format.
- Original image preservation where safe and necessary.

Preserve meaningful image quality for stone textures.

Strip unnecessary EXIF metadata, especially GPS information.

Do not distort stone colours through aggressive filters.

Implement secure limits for image dimensions, total pixels and processing resources.

---

# 33. Database architecture

Design a properly normalized PostgreSQL schema.

Use appropriate relationship tables for many-to-many relationships.

Avoid storing core business relationships as comma-separated strings.

Use JSONB only where flexible structured data has a legitimate purpose.

Suggested tables include:

## Authentication and authorization

- users
- user_profiles
- roles
- permissions
- user_roles
- role_permissions
- password_reset_tokens
- email_verification_tokens
- account_invitations
- security_events
- spring_session
- spring_session_attributes

## Product catalogue

- categories
- category_translations
- products
- product_translations
- product_aliases
- collections
- product_collections
- colours
- finishes
- thickness_options
- patterns
- material_formats
- applications
- application_translations
- sourcing_regions
- product_colours
- product_finishes
- product_thicknesses
- product_applications
- product_media
- product_specifications

## Inventory

- warehouses
- inventory_lots
- inventory_lot_media
- stock_movements

## Business operations

- customers
- suppliers
- supplier_materials
- inquiries
- inquiry_items
- inquiry_attachments
- inquiry_status_history
- inquiry_notes
- inquiry_followups
- sourcing_requests
- sourcing_request_attachments
- sourcing_request_matches
- sourcing_request_status_history
- sourcing_request_suppliers

## Quotations

- quotations
- quotation_items
- quotation_versions
- quotation_status_history

## Customer tools

- shortlists
- shortlist_items
- shortlist_share_links
- generated_catalogues
- catalogue_items
- catalogue_share_links

## Website content

- projects
- project_translations
- project_media
- project_products
- reviews
- review_translations
- content_pages
- content_sections
- content_translations
- navigation_items
- site_settings
- seo_metadata

## Infrastructure

- media_assets
- audit_logs
- notification_records
- analytics_events
- feature_flags

These table names are a design starting point.

Refine the schema according to actual normalized relationships and avoid creating redundant tables.

Document the final schema and relationships.

## 33.1 Database standards

Use:

- UUIDs or another well-justified identifier strategy.
- Human-readable unique product codes.
- Human-readable inquiry references.
- Human-readable quotation numbers.
- Foreign keys.
- Unique constraints.
- Check constraints.
- Appropriate nullability.
- Appropriate indexes.
- Optimistic locking.
- UTC timestamps.
- Explicit monetary precision.
- Consistent naming conventions.

Use Java Instant or another appropriate UTC-based timestamp representation.

Use PostgreSQL timestamptz for timestamps representing real-world instants.

Store business opening hours and date-only values using suitable local time and date types.

Display timestamps in Asia/Kolkata by default for the business administration interface.

Use ISO 8601 in APIs.

Use locale-appropriate Indian currency formatting for INR.

## 33.2 Database users and privileges

Create separate database responsibilities:

- Database owner or schema migration account.
- Runtime application database account.
- Optional read-only reporting account.

The application runtime account must not be a PostgreSQL superuser.

Grant only the permissions required for application operations.

The application runtime account should not possess unrestricted schema creation, schema deletion or unrelated database access permissions.

Document how Flyway migrations execute with an authorized migration account.

Do not hardcode PostgreSQL credentials.

---

# 34. Authentication and application security

Security is a mandatory implementation requirement.

Treat the application as an internet-facing commercial system even while developing it locally.

Implement defense in depth.

Use applicable OWASP Application Security Verification Standard Level 2 requirements as a security verification target.

Follow the OWASP Top 10 and relevant official Spring Security and Next.js security guidance.

Do not claim formal compliance or certification unless an actual assessment supports it.

## 34.1 Security documentation references

Consult official documentation appropriate to selected versions:

https://docs.spring.io/spring-security/reference/

https://cheatsheetseries.owasp.org/

https://owasp.org/www-project-application-security-verification-standard/

https://nextjs.org/docs/app/guides/authentication

https://nextjs.org/docs/app/guides/data-security

Implement security controls, not merely security documentation.

---

# 35. Spring Security architecture

Use a modern Spring Security implementation.

Use:

- SecurityFilterChain.
- AuthenticationManager or framework-managed authentication mechanisms.
- UserDetailsService or an appropriate authenticated principal implementation.
- PasswordEncoder.
- Spring Security authorization.
- Method security.
- @EnableMethodSecurity.
- @PreAuthorize where appropriate.
- AuthenticationEntryPoint.
- AccessDeniedHandler.
- Security context management.
- Session fixation protection.
- Session invalidation.
- CSRF protection.
- Security headers.

Do not use deprecated WebSecurityConfigurerAdapter.

Do not create unnecessary custom authentication filters when Spring Security already provides secure supported mechanisms.

Do not implement custom cryptographic algorithms.

Do not trust user identity supplied through arbitrary request headers.

Do not trust frontend role values.

Do not trust client-side route protection as a security boundary.

## 35.1 Session-based authentication

Use secure server-side session-based authentication with Spring Session JDBC.

Store session state on the server.

Use an opaque session identifier in an HttpOnly cookie.

Do not expose session identifiers through:

- JavaScript.
- URL parameters.
- localStorage.
- sessionStorage.
- HTML source.
- Application logs.

Configure session cookies appropriately:

- HttpOnly enabled.
- Secure enabled for HTTPS environments.
- SameSite=Lax or a stricter compatible policy.
- Appropriate cookie path.
- No unnecessary cookie domain configuration.

For local HTTP development, permit Secure=false only through an explicitly restricted local development profile.

Production-oriented configuration must require secure cookies and HTTPS.

Provide an optional local HTTPS testing setup if needed to verify secure cookie behavior.

Do not weaken production configuration to accommodate localhost.

## 35.2 Session lifecycle

Implement:

- Session ID rotation after successful authentication.
- Session fixation protection.
- Configurable inactivity timeout.
- Configurable absolute session lifetime.
- Secure logout.
- Server-side session invalidation.
- Session invalidation after password reset.
- Session invalidation after account disabling.
- Session invalidation when relevant roles or permissions change.
- Configurable concurrent session limits for privileged accounts.
- Reauthentication for especially sensitive administrative actions.

Ensure password changes and administrative permission updates do not leave stale privileged sessions active.

Use appropriate session cleanup mechanisms.

## 35.3 Authentication endpoints

Provide appropriate endpoints such as:

- POST /api/v1/auth/register
- POST /api/v1/auth/login
- POST /api/v1/auth/logout
- GET /api/v1/auth/me
- GET /api/v1/auth/csrf
- POST /api/v1/auth/forgot-password
- POST /api/v1/auth/reset-password
- POST /api/v1/auth/change-password
- POST /api/v1/auth/verify-email

Adapt endpoint details to the chosen framework authentication flow.

Return minimal authenticated user information and necessary permission information.

Do not return password hashes, reset tokens, internal security fields or raw session identifiers.

Use generic authentication failure responses where needed to prevent account enumeration.

---

# 36. Password security

Use a maintained Spring Security PasswordEncoder implementation.

Prefer Argon2id with appropriately benchmarked parameters.

Use bcrypt with an appropriate work factor if Argon2id is unsuitable for the selected environment.

Use a safe password encoding migration strategy if needed.

Requirements:

- Never store plaintext passwords.
- Never store reversibly encrypted passwords.
- Never log passwords.
- Never expose password hashes.
- Never hardcode administrative passwords.
- Never commit real passwords.
- Support long passphrases.
- Use a minimum password length appropriate to account security.
- Allow at least 64-character passwords.
- Apply a reasonable maximum input length to prevent resource exhaustion.
- Avoid unnecessary composition rules.
- Do not silently truncate passwords.
- Reject known weak passwords using an appropriate mechanism.
- Protect login endpoints against brute force.
- Apply progressive rate limiting.

Use cryptographically secure random values for password reset and verification tokens.

Store only token hashes where possible.

Tokens must be:

- Single-use.
- Expiring.
- Purpose-specific.
- Associated with the correct account.
- Invalidated after successful use.

Do not reveal whether a particular account exists in password recovery responses.

Provide a local-only email delivery mechanism for testing registration and password reset, such as an optional local mail catcher.

Do not log password reset URLs or secret tokens through ordinary application logging.

---

# 37. Administrative authentication and role-based access control

Implement role-based and permission-based authorization.

Suggested initial roles:

- SUPER_ADMIN.
- ADMIN.
- INVENTORY_MANAGER.
- SALES_MANAGER.
- CONTENT_MANAGER.
- CUSTOMER.

Roles must be assignable only through authorized administrative operations.

Use fine-grained permissions where appropriate.

Suggested permissions:

- product:read
- product:create
- product:update
- product:publish
- product:archive
- inventory:read
- inventory:update
- inventory:adjust
- customer:read
- customer:update
- supplier:read
- supplier:manage
- inquiry:read
- inquiry:update
- sourcing:manage
- quotation:create
- quotation:update
- quotation:approve
- quotation:send
- catalogue:manage
- media:manage
- content:manage
- reviews:manage
- analytics:read
- users:manage
- roles:manage
- audit:read
- settings:manage

Refine the permission matrix according to actual workflows.

Use least privilege.

A CUSTOMER account must never gain administrative privileges.

An inventory employee must not automatically gain access to private supplier pricing, user management or administrative security settings.

Protect privileged accounts with mandatory MFA before any production release.

Implement a secure TOTP-based MFA flow for administrative accounts locally, including enrollment, verification and recovery codes.

Hash recovery codes.

Encrypt stored TOTP secrets using a securely configured encryption key that is not committed to source control.

Implement rate limits for MFA attempts.

Require reauthentication or MFA confirmation for sensitive privilege changes where appropriate.

Prevent accidental removal or disabling of the final active SUPER_ADMIN account.

Record administrative role and permission changes in audit logs.

---

# 38. Website access modes

Implement two explicit website access modes.

## 38.1 Private development mode

Support a private website mode intended for development and pre-launch review.

Enable this mode by default in local configuration.

In this mode:

- Website pages containing business content require authentication.
- Product catalogue access requires an authorized session.
- Direct public API access must also be restricted.
- Public media associated with the private website must be protected.
- Unrestricted customer registration must be disabled.
- Account access must be invitation-based or administrator-approved.
- Login, permitted password recovery and essential authentication resources remain accessible.
- Search engine indexing is disabled.

Do not enforce private mode only through frontend redirects.

Spring Boot must enforce the corresponding access policy on backend endpoints.

Prevent caching of private responses in shared caches.

Ensure Next.js image optimization and static rendering do not accidentally expose private product media or page data.

## 38.2 Public business website mode

Support a configurable mode for eventual public launch.

In this mode, ordinary users can access:

- Homepage.
- Published product catalogue.
- Product details.
- Published application pages.
- Published projects.
- About Us.
- Contact.
- Public calculators.
- Public business information.
- Approved public media.

Authentication is required for:

- Private account information.
- Saved customer shortlists.
- Private inquiries.
- Sourcing request submission and history.
- Quotation access.
- Private downloads.
- Administrative operations.

Allow explicitly configured guest inquiries only if appropriately validated, rate-limited, protected against automated abuse and designed not to expose private records.

The website mode must be controlled through secure configuration, not an untrusted client parameter.

Test both modes.

---

# 39. Authorization and unauthorized access prevention

Implement deny-by-default authorization.

Explicitly allow only intended public endpoints.

All other endpoints must require appropriate authentication and permissions.

Every protected controller operation and sensitive service operation must enforce authorization.

Implement object-level ownership checks.

Prevent:

- IDOR.
- Broken Object Level Authorization.
- Broken Function Level Authorization.
- Horizontal privilege escalation.
- Vertical privilege escalation.
- Forced browsing.
- Unauthorized direct API calls.
- Unauthorized exports.
- Unauthorized media downloads.
- Unauthorized quotation access.
- Unauthorized access to unpublished products.

Example:

Customer A must not be able to retrieve Customer B's inquiry by changing an ID in the URL.

A user must not gain access to an administrative API merely by manually typing its endpoint.

UUIDs are not a substitute for authorization.

Use database queries scoped to the authenticated user where appropriate.

Never trust customer IDs or owner IDs received from the client to determine ownership.

Use the authenticated principal.

Administrative exports and PDF downloads must enforce the same permissions as interactive data access.

Return appropriate responses:

- 401 for unauthenticated requests.
- 403 for authenticated users without required permissions.
- 404 where appropriate to avoid revealing the existence of inaccessible private resources.

Do not leak sensitive authorization details.

---

# 40. SQL injection prevention

Prevent SQL injection across the entire application.

Use:

- Spring Data JPA.
- Parameterized JPQL.
- Criteria API.
- Spring Data Specifications.
- Prepared statements.
- Named parameters.

Never concatenate user input directly into SQL or JPQL.

Do not build dynamic SQL using uncontrolled request parameters.

For dynamic sorting:

- Map approved frontend sort keys to explicitly permitted backend fields.
- Reject unknown sort fields.
- Reject unsupported sort directions.

For dynamic filtering:

- Use parameterized expressions.
- Validate all filter values.
- Limit the number of filter values.
- Limit search input length.

Apply these rules to:

- Product searches.
- Admin searches.
- Customer searches.
- Supplier searches.
- Inventory queries.
- Analytics.
- Reports.
- Exports.
- Native PostgreSQL search queries.

Use database least privilege as an additional layer.

Create automated tests containing representative malicious input and verify that it cannot change query structure, expose unauthorized records or modify database contents.

Do not rely on escaping input alone.

---

# 41. CSRF protection

Keep Spring Security CSRF protection enabled for cookie-authenticated requests.

Do not globally disable CSRF merely because the application uses REST APIs.

Implement an SPA-compatible CSRF token strategy.

Protect state-changing operations including:

- Login.
- Logout.
- Registration where applicable.
- Password change.
- Product creation.
- Product updates.
- Product deletion or archival.
- File uploads.
- Inventory adjustments.
- Inquiry submission.
- Quotation generation.
- Role changes.
- Settings changes.

Use the appropriate CSRF token header in frontend requests.

Handle token initialization and renewal after authentication or logout.

Keep the authentication session cookie HttpOnly.

If a readable CSRF cookie is used, ensure it is separate from the session cookie and follows the selected Spring Security integration guidance.

Do not perform state-changing operations through GET requests.

Test missing tokens, invalid tokens and cross-origin requests.

---

# 42. CORS and same-origin security

Prefer same-origin browser communication.

If CORS is required for an explicitly documented local development flow:

- Allow only exact trusted origins.
- Allow only necessary HTTP methods.
- Allow only necessary headers.
- Enable credentials only for trusted origins.
- Do not combine credentialed requests with wildcard origins.
- Do not blindly reflect the Origin header.

Restrict backend network exposure during local development.

Configure proxy handling carefully.

Trust forwarded headers only from explicitly trusted infrastructure.

Do not use arbitrary incoming Host or forwarded headers to generate password reset, share or media URLs.

Use configured application base URLs.

---

# 43. XSS prevention

Prevent reflected, stored and DOM-based cross-site scripting.

Requirements:

- Use React's safe rendering behavior.
- Do not inject untrusted HTML directly into pages.
- Avoid dangerouslySetInnerHTML unless explicitly necessary and securely sanitized.
- Sanitize rich text with a maintained allowlist-based library.
- Validate CMS input.
- Escape appropriate content in HTML, PDF and email templates.
- Reject unsafe URL schemes.
- Reject javascript: URLs.
- Reject executable media formats.
- Do not execute customer-provided scripts.
- Avoid constructing executable JavaScript from untrusted strings.

Apply protections to:

- Product descriptions.
- Customer names.
- Inquiry messages.
- Supplier notes.
- Project descriptions.
- Reviews.
- Search terms.
- CMS content.
- Uploaded file names.
- SEO metadata.
- Error messages.

Implement a restrictive Content Security Policy compatible with the actual frontend architecture.

Avoid unsafe-eval and unnecessary unsafe-inline directives.

Use nonces or hashes where required.

Development-only CSP allowances must not appear in production configuration.

---

# 44. Secure file uploads

File uploads are a major attack surface.

Implement strict protection for all upload endpoints.

Use server-side validation.

Do not trust:

- File extensions.
- Client-side MIME types.
- Original file names.
- User-provided paths.
- Browser validation.

Validate:

- Allowed file types.
- Actual content signatures.
- Successful image decoding.
- File size.
- Image dimensions.
- Total pixel count.
- Number of files per request.
- Total request size.
- User authorization.
- Resource ownership.

For customer image uploads, allow only explicitly approved image formats such as JPEG, PNG and WebP.

Do not allow executable files, HTML, JavaScript, unrestricted SVG, archives or arbitrary binary uploads.

For business documents, define separate allowlists and security policies.

Use cryptographically random or otherwise non-predictable server-generated storage names.

Store files outside publicly executable directories.

Prevent directory traversal.

Reject paths outside the configured storage root.

Reject unsafe symlink traversal.

Re-encode accepted images where practical.

Strip unnecessary metadata.

Implement upload quotas and rate limits.

Restrict private media access through authenticated and authorized download handlers.

Do not expose raw filesystem paths.

Provide a malware scanning integration interface.

If malware scanning software is unavailable locally, clearly document that limitation and keep untrusted general-document uploads disabled or quarantined until scanning is configured.

Use configurable initial size limits, for example:

- Customer images: maximum 10 MB per image.
- Maximum five customer images per inquiry.
- Admin images: maximum 20 MB per image.
- Separate controlled limits for approved videos.

Enforce limits consistently at the proxy, application server and business validation layers.

Test malicious extensions, invalid signatures, oversized files, traversal names, corrupted images and unauthorized file access.

---

# 45. API security and input validation

Validate every external input.

Use Jakarta Bean Validation on request DTOs.

Use Zod and React Hook Form for frontend usability validation.

Backend validation remains authoritative.

Define:

- Required fields.
- Maximum string lengths.
- Minimum string lengths where appropriate.
- Valid numeric ranges.
- Valid enum values.
- Valid dates.
- Valid phone number formatting.
- Valid email formatting.
- Valid quantity units.
- Valid pagination values.
- Valid file counts.
- Valid relationships.
- Valid state transitions.

Apply validation consistently to all create and update operations.

Reject invalid or unsupported request content types.

Configure JSON parsing limits.

Prevent deeply nested or excessively large JSON payloads.

Use explicit DTO allowlists.

Prevent mass assignment.

For example, a customer profile update request must not be able to set:

- Account roles.
- Permissions.
- Account approval status.
- Internal identifiers.
- Customer ownership.
- Supplier ownership.
- Administrative flags.

Do not automatically bind arbitrary client JSON to persistence entities.

---

# 46. Rate limiting and abuse prevention

Implement configurable rate limiting.

Protect at least:

- Login.
- Registration.
- Password recovery.
- MFA verification.
- Customer inquiry submission.
- Sourcing request submission.
- Image uploads.
- Search.
- Public contact forms.
- PDF generation.
- Catalogue generation.
- Expensive exports.

Use appropriate combinations of account, session and client-address-based limits.

Avoid permanent account lockout mechanisms that attackers can easily abuse to deny service to legitimate users.

Use temporary throttling and progressive delays.

Return appropriate HTTP 429 responses.

Do not disclose sensitive rate-limiting internals.

Use a maintained rate-limiting library compatible with the selected stack.

An in-memory implementation may be used for a single local application instance.

Document that distributed deployment will require a shared rate-limit store or equivalent infrastructure.

Implement a replaceable rate-limiting architecture.

Do not require Redis locally.

---

# 47. HTTP security headers

Implement appropriate security headers for both frontend pages and backend responses.

Include where applicable:

- Content-Security-Policy.
- X-Content-Type-Options: nosniff.
- Referrer-Policy.
- Permissions-Policy.
- Frame protection using CSP frame-ancestors.
- X-Frame-Options where useful for compatibility.
- Strict-Transport-Security in HTTPS production environments.
- Appropriate Cache-Control directives.

Private account pages, private API responses, administrative pages and authentication responses must not be stored in shared caches.

Use no-store where appropriate.

Disable unnecessary browser permissions.

Do not leak server framework version details unnecessarily.

---

# 48. Additional security protections

Implement applicable defenses against:

- Server-side request forgery.
- Open redirects.
- HTTP parameter pollution.
- Path traversal.
- Insecure file handling.
- Broken access control.
- Insecure direct object references.
- Session fixation.
- Session hijacking.
- Credential stuffing.
- Brute force authentication attempts.
- Information disclosure.
- Insecure deserialization.
- Mass assignment.
- Cross-site scripting.
- Cross-site request forgery.
- SQL injection.
- Command injection.
- Resource exhaustion.
- Race conditions.
- Unauthorized data exports.
- Sensitive data exposure.
- Dependency vulnerabilities.

Do not allow arbitrary user-controlled URLs to be fetched by the backend.

Restrict outbound connections to configured integrations.

If remote image import is supported later, require strict SSRF controls and explicit destination allowlists.

Do not execute operating system commands using user-provided input.

Do not enable unsafe polymorphic JSON deserialization.

Validate redirect destinations against allowed internal routes or explicitly approved destinations.

---

# 49. Secrets and configuration management

Never commit real secrets.

Provide .env.example and documented configuration templates.

Keep actual local configuration files excluded from Git.

Required configurable values may include:

- PostgreSQL host.
- PostgreSQL port.
- Database name.
- Runtime database username.
- Runtime database password.
- Migration database credentials.
- Application base URL.
- Frontend origin.
- Local upload storage directory.
- Encryption key.
- Session timeouts.
- Security mode.
- Notification settings.
- Business settings.

Use separate Spring profiles:

- local
- test
- prod

Production configuration should fail safely when required secrets or security settings are missing.

Do not include default production credentials.

Never expose secrets through NEXT_PUBLIC environment variables.

Only expose genuinely public configuration through frontend public environment variables.

Do not print secrets in build output, startup logs or error responses.

---

# 50. Initial administrative account

Implement a secure initial administrator provisioning mechanism.

Do not hardcode an administrator username and password into source code or migrations.

Use an explicit local initialization command or controlled one-time bootstrap process.

Requirements:

- Obtain credentials through secure environment variables or interactive input.
- Validate password strength.
- Store the password using the selected PasswordEncoder.
- Create the initial SUPER_ADMIN account only when authorized.
- Prevent repeated automatic administrator creation.
- Audit administrative account provisioning.
- Require MFA enrollment.
- Never display or log plaintext credentials.

Provide clear documentation for creating the initial local administrator.

Do not leave a production-accessible bootstrap endpoint.

---

# 51. Audit logs and security events

Implement append-oriented audit logs.

Record relevant events such as:

- Successful login.
- Failed login.
- Logout.
- Password reset.
- MFA enrollment.
- Administrative account creation.
- Role changes.
- Permission changes.
- Product creation.
- Product publication.
- Product archival.
- Stock adjustment.
- Supplier record updates.
- Customer record updates.
- Quotation creation.
- Quotation approval.
- Quotation revision.
- Sensitive settings changes.
- Private data exports.
- Security-relevant file operations.

Include:

- Actor identifier.
- Action.
- Entity type.
- Entity identifier.
- Timestamp.
- Outcome.
- Request correlation identifier.
- Appropriate source context.
- Redacted change summary.

Never log:

- Passwords.
- Session identifiers.
- Authentication cookies.
- Reset tokens.
- MFA secrets.
- Recovery codes.
- Complete confidential request payloads.
- Unnecessary customer personal information.

Protect audit logs through dedicated permissions.

Do not allow ordinary administrative users to modify or delete audit records.

Document retention and tamper-resistance limitations of the local implementation.

---

# 52. Privacy and legal pages

Implement configurable:

- Privacy Policy.
- Terms and Conditions.
- Cookie information.
- Material variation disclaimer.
- Quotation terms.
- Delivery information.
- Customer data request information.

Provide clearly marked draft legal content for development.

Do not claim that generated legal text is professionally reviewed or fully compliant with all applicable Indian laws.

Require business owner review and appropriate legal review before public launch.

Implement privacy-conscious handling of customer information.

Include:

- Purpose limitation.
- Data minimization.
- Access controls.
- Configurable retention.
- Account deactivation.
- Controlled data export.
- Personal data deletion or anonymization workflows where appropriate.
- Preservation of legally or operationally required historical records where applicable.

Do not collect unnecessary identity documents.

---

# 53. API architecture

Use versioned REST APIs under /api/v1.

Organize endpoint groups logically.

Suggested public endpoints in public website mode:

    GET /api/v1/public/home
    GET /api/v1/public/settings
    GET /api/v1/public/categories
    GET /api/v1/public/products
    GET /api/v1/public/products/{slug}
    GET /api/v1/public/products/{slug}/related
    GET /api/v1/public/search
    GET /api/v1/public/applications
    GET /api/v1/public/applications/{slug}
    GET /api/v1/public/regions
    GET /api/v1/public/projects
    GET /api/v1/public/projects/{slug}
    GET /api/v1/public/reviews
    GET /api/v1/public/pages/{slug}

Suggested customer endpoints:

    GET /api/v1/customer/profile
    PUT /api/v1/customer/profile
    GET /api/v1/customer/shortlists
    POST /api/v1/customer/shortlists
    GET /api/v1/customer/inquiries
    POST /api/v1/customer/inquiries
    GET /api/v1/customer/inquiries/{id}
    POST /api/v1/customer/sourcing-requests
    GET /api/v1/customer/sourcing-requests
    GET /api/v1/customer/quotations
    GET /api/v1/customer/quotations/{id}
    GET /api/v1/customer/quotations/{id}/download

Suggested admin endpoint groups:

    /api/v1/admin/dashboard
    /api/v1/admin/products
    /api/v1/admin/categories
    /api/v1/admin/attributes
    /api/v1/admin/applications
    /api/v1/admin/regions
    /api/v1/admin/inventory
    /api/v1/admin/stock-movements
    /api/v1/admin/media
    /api/v1/admin/customers
    /api/v1/admin/suppliers
    /api/v1/admin/inquiries
    /api/v1/admin/sourcing-requests
    /api/v1/admin/quotations
    /api/v1/admin/catalogues
    /api/v1/admin/projects
    /api/v1/admin/reviews
    /api/v1/admin/content
    /api/v1/admin/analytics
    /api/v1/admin/users
    /api/v1/admin/roles
    /api/v1/admin/permissions
    /api/v1/admin/audit-logs
    /api/v1/admin/settings

Refine exact endpoints based on REST conventions and implementation needs.

Do not create endpoints without appropriate authorization.

## 53.1 API errors

Use a consistent error response format based on RFC 9457 Problem Details or another clearly documented equivalent.

Include safe information such as:

- HTTP status.
- Error code.
- Human-readable message.
- Validation field errors.
- Correlation ID.

Do not return:

- Stack traces.
- SQL queries.
- Database credentials.
- Filesystem paths.
- Internal class names.
- Infrastructure details.
- Sensitive exception messages.

Implement centralized exception handling using @RestControllerAdvice.

## 53.2 Pagination

Use consistent pagination responses.

Include:

- Items.
- Current page.
- Page size.
- Total items where appropriate.
- Total pages where appropriate.
- Next and previous indicators.

Enforce maximum page sizes.

Prevent unlimited query result retrieval.

Use a deterministic secondary sort key for stable pagination.

---

# 54. Frontend security and authentication behavior

Use secure frontend authentication state handling.

Retrieve authenticated user information through the backend.

Do not store authentication tokens in localStorage or sessionStorage.

Do not implement a second independent authentication system that conflicts with Spring Security.

Spring Boot must remain the authoritative authentication and authorization system.

Implement:

- Login page.
- Registration page when allowed.
- Forgot password page.
- Reset password page.
- MFA verification.
- MFA enrollment.
- Session expiry handling.
- Logout.
- Protected routes.
- Permission-aware navigation.
- Unauthorized page.
- Forbidden page.
- Account settings.

Frontend route checks are a usability layer, not the sole security mechanism.

Every sensitive Server Action, Route Handler, server-side data loader and backend API must enforce or obtain authoritative authorization.

Do not trust hidden buttons or hidden menus.

When the backend returns 401, clear relevant private cached data and redirect appropriately.

When the backend returns 403, display a professional access-denied state.

Do not repeatedly retry unauthorized requests.

Ensure server-side rendering never serializes confidential database fields or private API responses into publicly accessible page payloads.

Use distinct public and administrative response DTOs.

---

# 55. Notifications

Implement a configurable notification abstraction.

Support internal notification events for:

- New inquiry.
- New wholesale inquiry.
- New sourcing request.
- Upcoming follow-up.
- Quotation prepared.
- Quotation status change.
- Security-related account events.

Provide:

- In-app administrative notifications where useful.
- Email notification interfaces.
- Local development email testing.

Do not require a real SMTP server to run the core application.

If outbound email delivery is not configured, clearly show that status.

Do not claim notifications were sent successfully when no provider is configured.

Do not send real customer emails using development seed data.

Do not implement automated WhatsApp messaging in this version.

---

# 56. SEO and discoverability

Implement technically strong SEO for the public website.

Support:

- Server-rendered product content.
- Unique page titles.
- Meta descriptions.
- Canonical URLs.
- Open Graph metadata.
- Social sharing images.
- XML sitemap.
- robots.txt.
- Breadcrumbs.
- Semantic HTML.
- Descriptive image alt text.
- Locale-aware URLs.
- hreflang tags.
- Clean product slugs.
- Appropriate redirects for changed slugs.
- Structured data.

Use relevant structured data such as:

- LocalBusiness.
- Organization.
- Product.
- BreadcrumbList.

Only include verified facts.

Do not create fake aggregate ratings.

Do not include false pricing or availability in structured data.

Do not create Product offers when the required information is unavailable.

Implement local SEO settings targeting genuine relevant business searches, including:

- Marble supplier in Surat.
- Granite supplier in Surat.
- Natural stone supplier in Surat.
- Marble showroom.
- Wholesale marble and stone inquiries.

Do not engage in keyword stuffing or spam-generated pages.

Disable indexing in private development mode.

Do not include unpublished products, private documents or admin pages in the sitemap.

Remember that robots.txt is not an access-control mechanism.

---

# 57. Analytics

Implement an analytics architecture capable of supporting:

- Page views.
- Product views.
- Product searches.
- Search terms after appropriate sanitization and minimization.
- Category views.
- Shortlist additions.
- Quote requests.
- Inquiry submissions.
- WhatsApp clicks.
- Material sourcing requests.
- Traffic sources where available.

Do not track unnecessary private information.

Do not store passwords, customer messages, private search contents or personal contact details in analytics payloads.

Provide useful administrative analytics from genuine tracked data.

Prepare configurable integration points for:

- Google Analytics 4.
- Google Search Console.

Do not require real Google credentials or tracking IDs locally.

Keep external analytics disabled until configured.

Load consent-dependent tracking only according to configured consent and privacy requirements.

Distinguish actual completed inquiries from button clicks.

---

# 58. Reviews and testimonials

Implement customer review and testimonial management.

Support:

- Reviewer display name.
- Review text.
- Rating when genuine.
- Review source.
- Source URL where applicable.
- Publication status.
- Review date.
- Administrator moderation.

Only publish genuine approved reviews.

Do not fabricate testimonials.

Do not scrape Google reviews in violation of applicable service requirements.

Support an optional future Google Places integration through configuration.

If no real reviews are present, do not display fake ratings.

---

# 59. Future AI integration architecture

AI will be introduced in a future phase.

Do not implement actual AI features in this version.

Do not:

- Call OpenAI APIs.
- Call Anthropic APIs.
- Call Gemini APIs.
- Require AI credentials.
- Download AI models.
- Generate embeddings.
- Enable pgvector unless explicitly needed for a later feature.
- Build AI chatbots.
- Build an AI stone identification system.
- Display fake AI results.
- Add non-functional public AI buttons.

However, prepare the architecture for future AI features.

Create a small, appropriately scoped AI integration boundary.

Potential future interfaces:

    AiProvider
    AiRequest
    AiResponse
    AiFeatureConfiguration

Do not create unnecessary implementations for hypothetical requirements.

Use disabled feature flags for future AI capabilities.

Possible future use cases:

- Product discovery assistance.
- Customer-facing material selection assistant.
- Natural language product search.
- Visual similarity search within our own catalogue.
- AI-assisted inquiry processing.
- Product description assistance.
- Content translation assistance.
- Room visualization.
- Quotation preparation assistance.
- Internal administrative assistance.
- OCR for product or supplier documents.

Future AI architecture must support:

- Provider independence.
- Server-side credential handling.
- Model configuration.
- Request limits.
- Usage tracking.
- Cost controls.
- Auditability.
- Timeouts.
- Data minimization.
- Structured output validation.
- Human approval for sensitive operations.
- Protection against prompt injection.
- Protection against private data leakage.

Future AI features must never directly execute arbitrary SQL.

Future AI features must never have unrestricted access to supplier details, customer information, administrative privileges or business databases.

All AI-triggered business operations must pass through the same validated and authorized service boundaries as ordinary operations.

Document these extension points in docs/AI_INTEGRATION.md.

---

# 60. Performance requirements

The website is image-heavy, so performance is especially important.

Implement:

- Optimized responsive images.
- Appropriate modern image formats.
- Lazy loading below the fold.
- Explicit image dimensions.
- Prevention of unnecessary layout shifts.
- Appropriate hero image prioritization.
- Efficient bundle splitting.
- Minimal client-side JavaScript.
- Server-side rendering where appropriate.
- Backend pagination.
- Indexed queries.
- Efficient DTO projections.
- Appropriate transaction boundaries.
- Prevention of N+1 queries.
- Database connection pool configuration.
- Query timeouts where appropriate.
- Request timeouts.
- Controlled file processing.
- Avoidance of repeated duplicate API calls.

Use TanStack Query appropriately for administrative and interactive application data.

Configure query invalidation after mutations.

Do not cache private data across users.

Do not expose unpublished or restricted content through public cache entries.

Do not introduce Redis just to satisfy a caching requirement.

Use simpler appropriate caching first.

Measure performance using local representative data.

Document actual measurements and identified bottlenecks.

---

# 61. Accessibility requirements

Target WCAG 2.2 AA for applicable website and administrative workflows.

Implement:

- Keyboard navigation.
- Visible focus states.
- Semantic landmarks.
- Appropriate heading hierarchy.
- Accessible form labels.
- Descriptive error messages.
- Accessible dialog focus management.
- Accessible image galleries.
- Proper contrast.
- Screen-reader support.
- Reduced-motion preferences.
- Meaningful button labels.
- Mobile touch target sizing.
- Accessible data tables.
- Accessible language selection.

Do not communicate essential information through colour alone.

Do not use inaccessible custom select components when a suitable accessible primitive exists.

---

# 62. Local backups and restore

Provide documented local database backup and restore procedures.

Use PostgreSQL tools such as pg_dump and pg_restore where appropriate.

Provide optional local scripts for:

- Database backup.
- Media backup.
- Database restore into an explicitly selected database.
- Media restore.

Never automatically overwrite or delete existing data.

Require explicit confirmation for destructive restore operations.

Store backups outside the Git repository.

Document secure backup storage and access requirements.

Do not claim that production backups or disaster recovery have been configured.

---

# 63. Development seed data

Provide clearly marked development-only seed data.

Include sufficient sample data to test all major workflows.

Suggested sample data:

- Multiple material categories.
- Representative marble, granite and natural stone products.
- Kurnool Grey Stone as a sample product.
- Several colours.
- Multiple finishes.
- Multiple thicknesses.
- Applications.
- Sourcing regions.
- Sample inventory lots.
- Sample customer inquiries.
- Sample sourcing requests.
- Sample quotations.
- Sample project content.
- Sample CMS content.

Use fictional customer and supplier details.

Do not use real personal phone numbers or real email addresses for seed data.

Use reserved example domains where appropriate.

Do not create fake positive reviews for public display.

Mark demonstration product specifications, inventory and imagery clearly.

Seed data must be isolated from production configuration.

Provide an explicit seed command or controlled development initialization process.

Do not seed data automatically into arbitrary existing databases.

Do not create default administrative credentials.

---

# 64. Testing requirements

Testing is mandatory.

Do not consider implementation complete merely because the application compiles.

## 64.1 Backend unit tests

Test:

- Product services.
- Inventory calculations.
- Inquiry validation.
- Sourcing workflows.
- Quotation calculations.
- Quotation versioning.
- Permission checks.
- Status transitions.
- File validation.
- Share token handling.
- Authentication-related business logic.
- Stock movement rules.

## 64.2 Backend integration tests

Use PostgreSQL Testcontainers where the local environment supports it.

Test with real PostgreSQL behavior.

Test:

- Flyway migrations.
- Repositories.
- Search.
- Filtering.
- Pagination.
- Transactions.
- Foreign key constraints.
- Unique constraints.
- Inventory concurrency.
- Authentication.
- Authorization.
- Customer ownership.
- CSRF.
- File upload handling.
- Quotation persistence.
- PDF access.
- Private and public website modes.

If Docker is unavailable, provide a controlled dedicated PostgreSQL test database alternative.

Never run destructive automated tests against the normal development database.

## 64.3 Frontend tests

Use appropriate maintained testing tools.

Test:

- Forms.
- Validation.
- Product filters.
- Shortlist operations.
- Product comparison.
- Calculator calculations.
- Authentication states.
- Administrative navigation.
- Permission-based UI rendering.
- API error handling.
- Translation fallback.
- Loading and empty states.

## 64.4 End-to-end tests

Use Playwright.

Implement complete user journeys.

Scenario 1:

Administrator logs in, completes MFA, creates a product, uploads photographs, publishes the product and verifies that it appears in the permitted website catalogue.

Scenario 2:

Customer registers when registration is permitted, verifies the account through the local test mechanism, logs in, searches for a product and views its details.

Scenario 3:

Customer adds products to a shortlist, enters quantities and submits a quotation inquiry.

Scenario 4:

Customer uploads stone reference photographs and submits a custom material sourcing request.

Scenario 5:

Administrator reviews an inquiry, updates its status, creates a quotation and generates a PDF.

Scenario 6:

Customer accesses their own quotation but cannot access another customer's quotation.

Scenario 7:

Inventory manager updates stock without gaining access to unauthorized supplier pricing or role management.

Scenario 8:

Administrator creates a digital catalogue and downloads the generated PDF.

Scenario 9:

Administrator generates a product QR code.

Scenario 10:

Public website mode allows published product browsing while protecting private and administrative data.

Scenario 11:

Private development mode prevents unauthenticated product and media access.

Scenario 12:

Verify mobile layouts and core workflows at representative viewport sizes.

---

# 65. Mandatory security testing

Create a dedicated automated security test suite.

Test at least:

## Authentication

- Invalid credentials.
- Account enumeration resistance.
- Session fixation protection.
- Expired sessions.
- Logout invalidation.
- Password reset token expiry.
- Reset token replay prevention.
- MFA requirements.
- MFA recovery code replay prevention.
- Authentication throttling.

## Authorization

- Unauthenticated admin API requests.
- CUSTOMER attempting administrative API access.
- Customer accessing another customer's data.
- Unauthorized quotation downloads.
- Unauthorized media downloads.
- Unauthorized access to private suppliers.
- Unauthorized access to purchase prices.
- Unauthorized access to unpublished products.
- Unauthorized role modification.
- Unauthorized data exports.
- Stale privileged sessions after permission changes.

## Input and injection

- SQL injection representative test inputs.
- Stored and reflected XSS representative inputs.
- Invalid sort parameters.
- Malformed JSON.
- Oversized fields.
- Mass assignment attempts.
- Invalid identifiers.
- Invalid status transitions.

## CSRF and CORS

- Missing CSRF token.
- Invalid CSRF token.
- Cross-origin credentialed requests from untrusted origins.
- Protected state-changing requests.
- Logout CSRF protection.

## Uploads

- Invalid extensions.
- Incorrect content signatures.
- Executable content.
- Oversized files.
- Excessive image dimensions.
- Corrupted images.
- Directory traversal filenames.
- Unauthorized private image access.

## Data exposure

- Password hashes absent from API responses.
- Supplier data absent from public product responses.
- Internal notes absent from customer responses.
- Confidential prices absent from public APIs.
- No stack traces in client-facing errors.
- No private data in publicly cached frontend responses.

Run applicable dependency vulnerability scans.

Use npm audit or equivalent maintained tooling for frontend dependencies.

Use appropriate Maven dependency vulnerability tooling for backend dependencies.

Use static analysis and secret scanning where available.

If possible, perform an OWASP ZAP baseline scan against the local application.

Do not scan external systems or unrelated hosts.

Do not suppress findings merely to produce a passing report.

Fix confirmed vulnerabilities or document legitimate false positives and unresolved risks with justification.

Do not declare the website secure merely because automated scans pass.

---

# 66. Error handling and reliability

Handle:

- Database unavailability.
- Invalid requests.
- Authentication expiry.
- Authorization failures.
- File storage failures.
- Invalid image uploads.
- PDF generation failures.
- Network interruptions.
- Duplicate submissions.
- Concurrent modifications.
- Missing products.
- Archived products.
- Unavailable materials.
- Unexpected application failures.

Provide professional frontend error states.

Use user-friendly messages without revealing internal implementation details.

Use correlation IDs for troubleshooting.

Implement structured application logging.

Do not log sensitive information.

Use retry mechanisms only where safe and idempotent.

Do not automatically retry financial or inventory mutations without appropriate safeguards.

---

# 67. API documentation

Generate accurate OpenAPI documentation.

Document:

- Endpoint purpose.
- Request schemas.
- Response schemas.
- Authentication requirements.
- CSRF requirements.
- Required permissions.
- Validation rules.
- Pagination.
- Error responses.
- File upload requirements.

Make Swagger UI available in the appropriate local development configuration.

Do not expose unrestricted administrative API documentation publicly in production configuration.

Provide example requests without real credentials or personal information.

---

# 68. Project documentation

Create and maintain the following documents:

## README.md

Include:

- Project overview.
- Technology stack.
- Prerequisites.
- Local setup.
- PostgreSQL setup.
- Environment configuration.
- Backend startup.
- Frontend startup.
- Initial administrator creation.
- Local email testing.
- Sample data setup.
- Testing commands.
- Build commands.
- Common troubleshooting.

## docs/ARCHITECTURE.md

Include:

- Application architecture.
- Module responsibilities.
- Request flow.
- Authentication flow.
- Authorization design.
- Storage architecture.
- Architectural decisions.

## docs/DATABASE.md

Include:

- Database schema.
- ER diagram.
- Table responsibilities.
- Relationships.
- Indexes.
- Database account permissions.
- Migration strategy.
- Backup and restore instructions.

## docs/API.md

Include:

- API structure.
- Endpoint groups.
- Authentication.
- CSRF.
- Permissions.
- Error responses.

## docs/SECURITY.md

Include:

- Threat model.
- Authentication architecture.
- Session management.
- Permission matrix.
- SQL injection prevention.
- XSS prevention.
- CSRF prevention.
- Upload protection.
- Rate limiting.
- Secret management.
- Audit logging.
- Security test results.
- Known security limitations.
- Production security checklist.

## docs/DESIGN_SYSTEM.md

Include:

- Brand direction.
- Colour tokens.
- Typography.
- Spacing.
- Components.
- Layout patterns.
- Responsive behavior.
- Accessibility.

## docs/AI_INTEGRATION.md

Include future AI integration boundaries and feature flags.

## docs/TESTING.md

Include:

- Test strategy.
- Test execution commands.
- Test scenarios.
- Security tests.
- Actual results.

## docs/IMPLEMENTATION_PROGRESS.md

Maintain:

- Completed features.
- In-progress features.
- Remaining features.
- Identified issues.
- Decisions.
- Test status.
- Blockers.

## docs/PRODUCTION_READINESS.md

Document requirements that must be addressed before public deployment, without deploying anything.

Include:

- HTTPS.
- Domain configuration.
- Production secrets.
- Production database.
- Database backups.
- Storage configuration.
- Monitoring.
- Centralized logs.
- Malware scanning.
- Distributed rate limiting if scaled.
- Email provider.
- Administrative MFA.
- Vulnerability assessment.
- Legal review.
- Business content verification.
- Independent security review.

---

# 69. Implementation process

Before writing code:

1. Inspect the current workspace.
2. Identify existing projects and configurations.
3. Check installed Java, Maven, Node.js and PostgreSQL versions.
4. Check relevant available ports.
5. Determine compatible dependency versions.
6. Inspect existing database configuration without modifying unrelated databases.
7. Create a concise implementation plan.
8. Create architecture and database documentation.
9. Begin implementation immediately.

Do not stop after planning.

If the repository already contains relevant code, preserve useful existing implementations.

Do not overwrite unrelated developer files.

Implement the system in coherent milestones.

## Milestone 1 — Foundation

- Repository structure.
- Frontend project.
- Backend project.
- PostgreSQL configuration.
- Flyway migrations.
- Shared configuration.
- Error handling.
- Initial test infrastructure.
- Design system.

## Milestone 2 — Security foundation

- Spring Security.
- Server-side sessions.
- Authentication.
- CSRF.
- User accounts.
- Roles and permissions.
- Admin bootstrap.
- Administrative MFA.
- Private website mode.
- Authorization tests.

Do not postpone authentication until all application features are completed.

## Milestone 3 — Catalogue and inventory

- Categories.
- Attributes.
- Products.
- Media.
- Inventory lots.
- Stock movements.
- Admin product management.
- Public product APIs.
- Product search.

## Milestone 4 — Public website

- Header and footer.
- Homepage.
- Collections.
- Product details.
- Application pages.
- About Us.
- Contact.
- New arrivals.
- Wholesale page.
- SEO foundations.

## Milestone 5 — Customer workflows

- Customer accounts.
- Shortlists.
- Product comparison.
- Inquiries.
- Custom material sourcing.
- Customer account dashboard.
- Material calculators.
- WhatsApp integration.

## Milestone 6 — Business administration

- Customer management.
- Supplier management.
- Inquiry management.
- Sourcing management.
- Quotations.
- PDF quotations.
- Digital catalogues.
- QR codes.
- CMS.
- Projects.
- Reviews.
- Business settings.

## Milestone 7 — Refinement

- Multilingual support.
- Analytics.
- SEO improvements.
- Responsive refinements.
- Accessibility.
- Performance optimization.
- UI/UX consistency.

## Milestone 8 — Verification

- Automated tests.
- End-to-end tests.
- Security tests.
- Vulnerability scanning.
- Responsive testing.
- Error handling verification.
- Documentation.
- Final implementation audit.

After each milestone:

- Run relevant tests.
- Fix compilation errors.
- Fix runtime errors.
- Verify frontend/backend integration.
- Update implementation progress documentation.

Continue through all approved milestones.

If a real environmental blocker prevents progress, document the blocker accurately and continue implementing independent functionality where possible.

Do not silently replace required integrations with mock implementations.

---

# 70. Code quality standards

Follow clean code and pragmatic software engineering principles.

Requirements:

- Meaningful names.
- Strong typing.
- Clear module boundaries.
- Small cohesive services.
- Reusable components.
- Explicit business rules.
- Centralized configuration.
- Consistent DTOs.
- Appropriate exception handling.
- Minimal duplication.
- Appropriate transaction boundaries.
- Testable architecture.
- Consistent formatting.

Avoid:

- God classes.
- Extremely large React components.
- Controllers containing complex business logic.
- Database repositories containing unrelated business rules.
- Circular dependencies.
- Unnecessary design patterns.
- Overengineering.
- Premature microservices.
- Unnecessary interfaces for every class.
- Hardcoded credentials.
- Hardcoded business content.
- Hardcoded API URLs.
- Hardcoded role assumptions.
- Hardcoded inventory.
- Excessive comments explaining obvious code.
- TypeScript any without justification.
- Unchecked type assertions.
- Suppressing compiler errors instead of resolving them.

Use comments for non-obvious decisions, important business rules and security-sensitive logic.

Commit dependency lockfiles and use reproducible build tooling.

Do not include unnecessary dependencies.

Respect dependency licenses.

---

# 71. Definition of done

The implementation is complete only when all applicable requirements below are satisfied.

## Functional completion

- The frontend runs locally.
- The backend runs locally.
- PostgreSQL connectivity works.
- Flyway migrations execute successfully.
- Administrative account provisioning works.
- Authentication works.
- Administrative MFA works.
- Role-based permissions work.
- Private website mode works.
- Public website mode works.
- Product management works.
- Product search works.
- Product filtering works.
- Product detail pages work.
- Inventory management works.
- Stock history works.
- Media uploads work.
- Customer accounts work.
- Shortlists work.
- Product comparison works.
- Inquiry submission works.
- Custom sourcing requests work.
- Wholesale inquiries work.
- Customer management works.
- Supplier management works.
- Quotation creation works.
- Quotation PDFs work.
- Digital catalogues work.
- QR code generation works.
- CMS management works.
- Projects and reviews management works.
- Business settings work.
- Calculators work.
- WhatsApp links work when configured.
- Multilingual infrastructure and core translations work.
- Audit logs work.

## Security completion

- Administrative endpoints are protected.
- Customer records are isolated.
- Private documents are protected.
- SQL queries are parameterized.
- CSRF protection works.
- Authentication cookies are configured correctly.
- Passwords are securely hashed.
- Unauthorized requests are rejected.
- Role escalation attempts are rejected.
- Unsafe uploads are rejected.
- Sensitive data is not exposed.
- Rate limiting works.
- Security tests execute successfully.
- Security limitations are documented.
- No real secrets are committed.

## UI/UX completion

- The public website looks premium and professionally designed.
- The website does not resemble a generic AI-generated SaaS template.
- Product photography is the main visual focus.
- Navigation is intuitive.
- Mobile layouts are usable.
- Administrative forms are usable.
- Loading, error and empty states are implemented.
- Accessibility requirements are addressed.
- Design consistency is maintained throughout the application.

## Engineering completion

- Backend tests run successfully.
- Frontend tests run successfully.
- End-to-end tests run successfully where the environment supports them.
- Frontend production build succeeds.
- Backend package build succeeds.
- Dependency checks are performed.
- Known vulnerabilities and limitations are documented.
- Local setup instructions are complete.
- Technical documentation reflects the actual implementation.

Do not mark an item complete unless it has actually been implemented and appropriately verified.

---

# 72. Final implementation review

Before concluding, perform a full review of the repository.

Review the code from the perspectives of:

1. A customer browsing the website.
2. A homeowner unfamiliar with stones.
3. A reseller looking for a specific material.
4. A business owner managing products from a mobile phone.
5. A sales employee preparing quotations.
6. An inventory employee updating stock.
7. A malicious unauthenticated user.
8. An authenticated customer attempting unauthorized access.
9. An employee attempting to exceed assigned permissions.
10. A future developer maintaining the application.

Identify and fix:

- Broken links.
- Inactive buttons.
- Incomplete API integrations.
- Missing validation.
- Incorrect authorization.
- Data exposure.
- UI inconsistencies.
- Mobile overflow.
- Database errors.
- Incorrect calculations.
- Missing error states.
- Accessibility problems.
- Performance bottlenecks.
- Unnecessary dependencies.
- Dead code.
- Unresolved placeholders.

For every major feature, verify the complete flow from frontend to backend to PostgreSQL and back.

Do not mistake a visually completed screen for a functional feature.

---

# 73. Final response and handover

Once implementation and verification are complete, provide a factual handover report containing:

1. Implemented functionality.
2. Final technology versions.
3. Project directory structure.
4. Database schema overview.
5. Local setup commands.
6. Backend startup command.
7. Frontend startup command.
8. Website URL.
9. Admin panel URL.
10. Initial administrator provisioning instructions.
11. Local database setup instructions.
12. Test execution results.
13. Security verification results.
14. Build results.
15. Remaining issues or limitations.
16. Business information that still requires confirmation.
17. Features intentionally excluded.
18. Future AI extension points.
19. Production readiness requirements.

Do not expose actual passwords or secret values in the report.

Do not claim that tests passed unless they were actually executed successfully.

Do not claim the application is completely unhackable, production-certified or formally security-audited.

Distinguish implemented features from planned or blocked features.

---

# FINAL INSTRUCTION

Build this as a real, complete, secure and maintainable commercial application for Shree H.D. Marble.

The primary goal is to create a premium digital showroom that helps the business display its stone collections, attract customers, manage inquiries, source requested materials and operate more efficiently.

The website should be visually distinctive, user-friendly, responsive, professionally engineered and extensible.

Security must be treated as a core architectural requirement from the first implementation step, not something added after development.

Do not compromise authentication, authorization, database security or private business information to simplify development.

Do not implement the independent stone directory or B2B marketplace.

Do not implement actual AI functionality yet.

Do not deploy the application to any cloud platform.

For now, complete the entire approved implementation locally using Spring Boot, Spring Security, Next.js and local PostgreSQL.

Inspect the workspace, create the implementation plan, and begin actual implementation immediately. Continue through the complete scope, verify the application and document the final results.