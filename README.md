  ##Coffee-R-Us ☕.

 A React-based coffee shop application built with React, Vite and Javascript.
 Coffee-R-Us allows customers to browse and search coffee products,while administrators can manage the product catalogue.

  ##Features,

. Home page: introduce the Coffee-R-Us application.
. Shop page: Displays available coffee products and provides search functionality.
. Admin Potal: Allows administrators to create, view, update and delete products.
. Client-side: Navigation between Home, Shop and Admin pages using React Router.
. Custom Hook: Reusable useProducts hook manages product fetching and state.
. REST API: JSON server provides the mock backend for product data.  

  ##Technologies Used,

. React
. Vite
. javascript
. React Router DOM
. CSS
. Vitest
. React Testing Library

  ##Project Structure,

 coffee-r-us/
 |- public/
 |- src/
 |    |-__tests__/
 |    |- assets/
 |    |- hooks/
 |    |     |__useProducts.js
 |    |- pages/
 |    |     |- Admin.jsx
 |    |     |- Home.jsx
 |    |     |- Shop.jsx
 |    |-App.jsx
 |    |-index.css
 |    |-main.jsx
 |- db.json
 |- package.json
 |- vite.config.js

   ##Installation and setup,

 prerequisites
 . Node.js and npm installed.
 . Visual Studio Code or another code editor.
1. create the React project
Create a project folder named coffee-r-us, open it in vs code, and run:
npm create vite@latest . -- --template react

2. install dependencies
npm install
npm install react-router-dom json-server
npm install -D vitest @testing-library/react @testing-library/jest-dom @testing-library/user-event jsdom

3. configure the project
. Configure Vitest in vite.config.js.
. Create db.json in the project root for product data.
. Configure the JSON server script in package.json.
. Set up the Reaction application, pages, hooks and routing.

4. start the backend
npm run server
The JSON server API runs at:
http://localhost:3001

5. start thr frontend
Open a second terminal and run:
npm run dev
open the local URL provided by vite in your browser.

6. Run tests
npm run test:run

7. Create a production build
npm run build
The production files are generated in the dist folder.

 ##Product Management (CRUD),
The Admin Portal supports:
. Create: Add new coffee products.
. Read: Retieve and display products.
. Update: Edit existing product details.
. Delete: Remove products from catalogue.

Product data i managed through JSON server using REST API requests.

  ##Testing,
The project uses vitest and React Testing Library to test React pages and user interactions.

run the tests using:
npm run test:run

 ##Author.
Developed as aReact-based software engeneering project. 


    


