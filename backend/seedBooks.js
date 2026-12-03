const db = require("./db");

const books = [
  ["The Great Gatsby", "F. Scott Fitzgerald", "Classic Literature", "9780743273565", "A classic novel exploring wealth, ambition, love, and the American Dream.", 3],
  ["1984", "George Orwell", "Classic Literature", "9780451524935", "A dystopian novel about surveillance, censorship, and totalitarian power.", 4],
  ["To Kill a Mockingbird", "Harper Lee", "Classic Literature", "9780061120084", "A novel exploring justice, morality, prejudice, and compassion.", 3],
  ["Pride and Prejudice", "Jane Austen", "Classic Literature", "9780141439518", "A celebrated novel about relationships, social expectations, and personal growth.", 2],
  ["The Alchemist", "Paulo Coelho", "Fiction", "9780062315007", "A philosophical story about following dreams and discovering one's purpose.", 4],
  ["The Hobbit", "J.R.R. Tolkien", "Fantasy", "9780547928227", "A fantasy adventure following Bilbo Baggins on an unexpected journey.", 3],
  ["Dune", "Frank Herbert", "Science Fiction", "9780441172719", "An epic science-fiction story of politics, ecology, and power.", 2],
  ["Fahrenheit 451", "Ray Bradbury", "Science Fiction", "9781451673319", "A dystopian story about censorship and the importance of independent thought.", 3],
  ["The Catcher in the Rye", "J.D. Salinger", "Classic Literature", "9780316769488", "A coming-of-age novel about identity, alienation, and adolescence.", 2],
  ["The Lord of the Rings", "J.R.R. Tolkien", "Fantasy", "9780544003415", "An epic fantasy journey through Middle-earth.", 2],
  ["Harry Potter and the Sorcerer's Stone", "J.K. Rowling", "Fantasy", "9780590353427", "A young wizard discovers a magical world and his place within it.", 4],
  ["Atomic Habits", "James Clear", "Personal Development", "9780735211292", "A practical guide to building good habits and improving through small changes.", 4],
  ["Deep Work", "Cal Newport", "Personal Development", "9781455586691", "Strategies for focused work and producing valuable results.", 2],
  ["Thinking, Fast and Slow", "Daniel Kahneman", "Psychology", "9780374533557", "An exploration of the two systems that shape human judgment and decisions.", 2],
  ["The Psychology of Money", "Morgan Housel", "Finance", "9780857197689", "Lessons about wealth, behavior, risk, and financial decision-making.", 3],
  ["Sapiens", "Yuval Noah Harari", "History", "9780062316097", "A broad exploration of human history and the development of civilization.", 2],
  ["Educated", "Tara Westover", "Biography", "9780399590504", "A memoir about education, family, and personal transformation.", 2],
  ["Rich Dad Poor Dad", "Robert T. Kiyosaki", "Finance", "9781612680194", "An introduction to financial literacy and different approaches to money.", 3],
  ["The Lean Startup", "Eric Ries", "Business", "9780307887894", "A framework for developing products and businesses through experimentation.", 2],
  ["Start with Why", "Simon Sinek", "Business", "9781591846444", "An exploration of how purpose can inspire leadership and organizations.", 2],
  ["Clean Code", "Robert C. Martin", "Software Engineering", "9780132350884", "A practical guide to writing readable and maintainable code.", 3],
  ["The Pragmatic Programmer", "Andrew Hunt and David Thomas", "Software Engineering", "9780135957059", "Practical techniques and principles for effective software development.", 3],
  ["Designing Data-Intensive Applications", "Martin Kleppmann", "Computer Science", "9781449373320", "Explores the architecture of reliable and scalable data systems.", 2],
  ["Introduction to Algorithms", "Thomas H. Cormen et al.", "Computer Science", "9780262046305", "A comprehensive introduction to algorithms and computational problem-solving.", 2],
  ["Python Crash Course", "Eric Matthes", "Programming", "9781718502703", "A hands-on introduction to programming with Python.", 4],
  ["Eloquent JavaScript", "Marijn Haverbeke", "Programming", "9781593279509", "A modern introduction to JavaScript and programming concepts.", 3],
  ["You Don't Know JS Yet", "Kyle Simpson", "Programming", "9781091210099", "A deeper exploration of JavaScript's core mechanisms and behavior.", 2],
  ["Grokking Algorithms", "Aditya Bhargava", "Computer Science", "9781617292231", "An accessible visual introduction to common algorithms.", 3],
  ["Database System Concepts", "Abraham Silberschatz et al.", "Databases", "9780078022159", "An introduction to database design, management, and implementation.", 2],
  ["Computer Networking: A Top-Down Approach", "James Kurose and Keith Ross", "Computer Science", "9780136681557", "Explains computer networking through application-layer concepts and protocols.", 2],
  ["Operating System Concepts", "Abraham Silberschatz et al.", "Computer Science", "9781119800361", "An introduction to operating-system principles and implementation.", 2],
  ["Don't Make Me Think", "Steve Krug", "UI/UX Design", "9780321965516", "A practical introduction to intuitive web usability and design.", 3],
  ["The Design of Everyday Things", "Don Norman", "UI/UX Design", "9780465050659", "Explores human-centered design and how everyday objects communicate their use.", 2],
  ["About Face", "Alan Cooper et al.", "UI/UX Design", "9781118766576", "A comprehensive guide to interaction design and user-centered interfaces.", 2],
  ["Designing Interfaces", "Jenifer Tidwell et al.", "UI/UX Design", "9781492051961", "A collection of proven patterns for designing effective user interfaces.", 2],
  ["The Mom Test", "Rob Fitzpatrick", "Business", "9781492180746", "A guide to asking better customer research questions and validating ideas.", 2],
  ["Refactoring", "Martin Fowler", "Software Engineering", "9780134757599", "Techniques for improving existing code while preserving its behavior.", 2],
  ["Head First Design Patterns", "Eric Freeman and Elisabeth Robson", "Software Engineering", "9780596007126", "A visual and practical introduction to reusable software design patterns.", 2],
  ["The Complete Software Developer's Career Guide", "John Sonmez", "Software Engineering", "9780999081413", "Guidance on software development careers, technical growth, and professional skills.", 2],
  ["The 7 Habits of Highly Effective People", "Stephen R. Covey", "Personal Development", "9781982137274", "Principles for personal effectiveness, responsibility, and leadership.", 2]
];

function run() {
  db.run(
    `UPDATE books
     SET category = ?, isbn = ?, description = ?,
         cover = ?, available_copies = 3
     WHERE title = 'The Great Gatsby'`,
    [
      "Classic Literature",
      "9780743273565",
      "A classic novel exploring wealth, ambition, love, and the American Dream.",
      "https://covers.openlibrary.org/b/isbn/9780743273565-L.jpg?default=false"
    ],
    function (err) {
      if (err) {
        console.error("Could not update The Great Gatsby:", err.message);
        return db.close();
      }

      let added = 0;
      let skipped = 0;
      let index = 0;

      function next() {
        if (index >= books.length) {
          console.log("\nCollection import finished.");
          console.log("New books added:", added);
          console.log("Existing ISBNs skipped:", skipped);

          db.get("SELECT COUNT(*) AS total FROM books", [], (error, row) => {
            if (!error) console.log("Total books in database:", row.total);
            db.close();
          });
          return;
        }

        const [title, author, category, isbn, description, copies] = books[index++];

        db.get("SELECT book_id FROM books WHERE isbn = ?", [isbn], (error, existing) => {
          if (error) {
            console.error("Lookup failed:", error.message);
            return db.close();
          }

          if (existing) {
            skipped++;
            return next();
          }

          const cover = `https://covers.openlibrary.org/b/isbn/${isbn}-L.jpg?default=false`;

          db.run(
            `INSERT INTO books
             (title, author, available_copies, category, isbn, description, cover)
             VALUES (?, ?, ?, ?, ?, ?, ?)`,
            [title, author, copies, category, isbn, description, cover],
            function (insertError) {
              if (insertError) {
                console.error("Could not add:", title, insertError.message);
                return db.close();
              }

              added++;
              console.log("Added:", title);
              next();
            }
          );
        });
      }

      next();
    }
  );
}

run();
