# Abhay’s GetMyServ submission checklist

Keep this guide outside the repository. Upload only the extracted project source, including its lockfile, SQL, testing notes, AI disclosure and collection. Exclude node_modules, dist, your CV and any personal information. Use Node 24 and run npm ci and npm start in the project folder. Open http://127.0.0.1:3000. In a second terminal run npm run counts and npm test. Review the code and repeat the five cases yourself before submitting.

## Capture the requested evidence

1. Import postman/GetMyServ.postman_collection.json in Postman Desktop while the server runs.
2. Open List all providers and click Send. Capture the GET URL, 200 OK and formatted JSON response. Capture a second screenshot of the Test Results tab showing the five assertions.
3. Send Unknown API route. Optionally capture the JSON 404 and two checks. Crop personal workspace details.
4. Record your own screen and voice. The prompts below are speaking notes. Use your own words and only describe checks you actually performed.
5. Verify the repository and video are accessible to the reviewer. Reply in the skill-task thread before 29 December 2026, 10:43 AM IST. The original application already included the CV.

## Three-minute walkthrough

**0:00–0:25 — Show the page.** Introduce yourself and the exercise. Point out the sample listings, city, service, ratings and starting price. Explain that all data is fictional.

**0:25–1:00 — Demonstrate search.** Type Mysuru to show three matches. Select Cleaning to narrow that list to Fresh Floor. Type zzzx to show the empty state and use Reset. Open a provider and press Escape. Resize to mobile.

**1:00–1:30 — Explain React.** Open src/main.jsx and src/filter.js. Point to the fetch, the query and category state, and the filter conditions. Explain why ten rows can be filtered locally. Show why both conditions must pass. Mention server pagination for a larger dataset.

**1:30–2:00 — Show Postman.** Send GET /api/providers and show the JSON array and tests. Point to the route in app.js and the table in sql/sample.sql. The server loads the seed into an in-memory database on startup. Explain how the app handles a failed request.

**2:00–2:20 — Show SQL.** Open sql/providers-by-city.sql and run npm run counts. Each row represents one provider. GROUP BY creates a group per city and COUNT(*) counts its rows. The counts 4, 3, 2 and 1 add up to ten.

**2:20–3:00 — Testing and AI disclosure.** Show TESTING.md, demonstrate the padded Mysuru search and run npm test. Explain the original bug and how trim fixes it. Describe AI assistance honestly, including code generation, design, checks, documentation and debugging. Explain any changes you made yourself.

## Reply template — fill in links and attach actual screenshots first

Dear GetMyServ Team,

Thank you for the opportunity to complete the Full-Stack Developer Intern assessment. Please find my submission below.

GitHub repository — [repository link]  
Screen recording — [video link]

The repository includes the React page, Node.js API, SQL query, five manual test cases, a bug report and a Postman collection. I have attached the Postman screenshots.

I used ChatGPT (Codex) to generate the implementation, design, sample data, SQL, tests and documentation, and to run checks and correct a search issue. I would be happy to discuss the implementation and design choices in an interview.

Best regards,  
Abhay Praveen Hegde  
+91 87921 17628  
abhayhegde.05@gmail.com  
https://www.linkedin.com/in/abhay-hegde-6b2b26298
