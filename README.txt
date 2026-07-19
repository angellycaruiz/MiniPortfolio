Title: Personal Portfolio Website (Final Output)
Author: Angel Lyca A. Ruiz
Date: 05/27/2025

Description:
This personal portfolio website was created as a final project using HTML, CSS, JavaScript, XML, and Python (Flask). The site showcases personal information, projects, skills & talents, organizations, services, testimonials, and a contact form — all loaded dynamically from an XML file using JavaScript.

Technologies Used:
- HTML5
- CSS3 (for layout and responsiveness)
- JavaScript (for XML parsing and DOM rendering)
- XML (for dynamic data storage)
- Python (Flask for serving the site locally)

How It Works:
1. The app.py file runs a Flask web server locally.
2. The index.html file is the main layout of the portfolio.
3. The script.js file fetches and parses data.xml content to populate sections like Home, Portfolio, Skills and Talents, Organizations, Services, Testimonials, and Contact.
4. The style.css file ensures the layout is responsive and styled appropriately.
5. The data.xml file (located inside the static folder) contains all the portfolio content in structured XML format.


Section Breakdown:
----------------------------------------------------------

1. Sidebar Navigation
   - Contains navigation links to each section of the site.
   - Mobile responsive layout with toggle button.

2. Home
   - Displays user's full name, short tagline, and location.
   - Shows a profile image loaded dynamically from the XML data.
   - Content is rendered dynamically via JavaScript by fetching and parsing the XML file.

3. Portfolio
   - Dynamically loads project entries from the XML file.
   - Each project card includes:
     * Project title
     * Project description
     * Project image
     * A button that, when clicked, navigates to the project’s external link or detailed page.
     * A list or display of technologies used in the project.
   -  Projects are generated and inserted into the DOM using JavaScript, allowing flexible content updates without modifying the HTML code.


4. Skills & Talents
   - SKILLS: Dynamically loaded with horizontal progress bars representing proficiency levels, based on data-level attributes from the XML file.
   - TALENTS: Displayed as text items loaded from XML. Icons are added purely via CSS styling (not from XML data) to visually enhance the talents section.
   - Both sections are dynamically rendered via JavaScript for easy content updates and consistent design.

5. Organizations
   - Highlights affiliations and memberships. Each organization is shown as a card containing:
     * Organization name (with a building icon)
     * Role held (with a person icon)
     * Years of involvement (with a calendar icon)
   - Cards have a subtle hover effect for interactivity.
   - Data loaded dynamically from XML and rendered via JavaScript.

6. Services
   - Three service cards dynamically loaded from the XML file, each including a title and description.
   - Each card features a unique icon added through CSS styling to enhance visual appeal.
   - Content is generated and inserted into the DOM via JavaScript for easy updates.

7. Testimonials
   - Features a section with three testimonial cards displayed side-by-side.
   - Each card includes a circular testimonial photo, name, relationship, message, and star rating.
   - Cards are styled for clear and attractive presentation, allowing visitors to easily read each testimonial.

8. Contact
   - Displays contact information dynamically loaded from the XML file, including location, email, and phone number.
   - Location, email, and phone each have their own icons styled via CSS.
   - Social media icon links (platform and URL) are also loaded dynamically from the XML file, allowing easy updates by changing the XML data.
   - The Get in Touch section contains input fields for user messages (name, email, subject, message), structured directly in the HTML (index.html) for user interaction.
   - Includes a Send Message button that, when clicked, displays a temporary thank you message at the top right of the page, which disappears after 3 seconds or upon page refresh.
   - Embedded Google Map displays the location visually within the contact section.



How to Run:
----------------------------------
1. Make sure Python is installed.
2. Run the Flask server by typing "python app.py" in the terminal.
3. Open your browser and go to http://127.0.0.1:5000 to view the site.


Project Structure:
-----------------------------------
- app.py            → Flask backend
- templates/index.html → Main HTML structure
- static/style.css   → All styling and responsiveness
- static/script.js   → Fetches and displays XML data
- static/data.xml    → Main data source for content
- static/            → Folder for CSS, JS, XML, images, and other assets
- templates/         → Folder for HTML files


Notes:
------------------------------------
- Ensure all files are placed in the correct directories (static and templates) for Flask to serve them properly.
- The project is fully responsive and optimized for both desktop and mobile views.
- All sections (except navigation) are dynamically generated from XML data.
