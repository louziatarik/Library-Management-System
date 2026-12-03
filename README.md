# \# BookNest – Library Management System

# 

# \*\*A modern web-based library management system built to simplify book discovery, borrowing, and library administration.\*\*

# 

# BookNest is a full-stack library management application developed as part of the Software Engineering Project Training course by Group 3. It provides an organized platform for students to explore books, manage their borrowing activities, and maintain personal reading lists, while administrators can manage the library's resources and operations through a dedicated dashboard.

# 

# \## Features

# 

# \### Student Features

# \- \*\*User Authentication:\*\* Account registration, login, and authenticated sessions.

# \- \*\*Book Catalogue:\*\* Browse, search, and explore available books.

# \- \*\*Book Details:\*\* View book information, descriptions, categories, and availability.

# \- \*\*Borrowing Management:\*\* View personal loans and borrowing information.

# \- \*\*Wishlist:\*\* Save books for future reference.

# \- \*\*Profile Management:\*\* Access and manage personal account information.

# 

# \### Administrator Features

# \- \*\*Admin Dashboard:\*\* Overview of library activities and management functions.

# \- \*\*Book Management:\*\* Add, view, edit, and remove books.

# \- \*\*Category Management:\*\* Create, update, and organize book categories.

# \- \*\*Loan Management:\*\* Monitor borrowing records and manage loan returns.

# \- \*\*Student Management:\*\* View and manage registered student accounts.

# 

# \### Security and Authentication

# \- Password hashing using bcryptjs.

# \- JSON Web Token (JWT)-based authentication.

# \- Role-based access for students and administrators.

# \- Password recovery functionality with optional email configuration through SMTP.

# 

# \## Technology Stack

# 

# | Area | Technologies |

# |---|---|

# | Frontend | React 19, Vite |

# | Styling | Tailwind CSS 4 |

# | Routing | React Router |

# | Icons | Lucide React |

# | Backend | Node.js, Express 5 |

# | Database | SQLite |

# | Authentication | JWT, bcryptjs |

# | Email | Nodemailer |

# | Development Tools | Git, GitHub, npm |

# 

# \## Project Structure

# 

# ```text

# Library-Management-System/

# │

# ├── backend/

# │   ├── server.js

# │   ├── db.js

# │   ├── seedBooks.js

# │   ├── package.json

# │   └── library.db

# │

# ├── frontend/

# │   ├── public/

# │   ├── src/

# │   │   ├── components/

# │   │   ├── pages/

# │   │   ├── services/

# │   │   ├── data/

# │   │   └── App.jsx

# │   ├── package.json

# │   └── index.html

# │

# └── README.md

# ```

# 

# \## Getting Started

# 

# \### Prerequisites

# 

# Make sure the following tools are installed:

# 

# \- Node.js and npm

# \- Git

# 

# \### 1. Clone the Repository

# 

# ```bash

# git clone https://github.com/louziatarik/Library-Management-System.git

# cd Library-Management-System

# ```

# 

# \### 2. Set Up the Backend

# 

# Open a terminal:

# 

# ```bash

# cd backend

# npm install

# ```

# 

# Create a `.env` file inside the `backend` directory and configure the required environment variables:

# 

# ```env

# PORT=3000

# FRONTEND\_URL=http://localhost:5173

# JWT\_SECRET=replace\_with\_a\_secure\_random\_secret

# ```

# 

# For email-based password recovery, configure the SMTP settings required by the application. Do not commit real credentials or secrets to GitHub.

# 

# Start the backend:

# 

# ```bash

# npm start

# ```

# 

# The backend should be available at:

# 

# `http://localhost:3000`

# 

# \### 3. Set Up the Frontend

# 

# Open another terminal from the project root:

# 

# ```bash

# cd frontend

# npm install

# ```

# 

# Create a `.env` file inside the `frontend` directory:

# 

# ```env

# VITE\_API\_URL=http://localhost:3000

# ```

# 

# Start the frontend development server:

# 

# ```bash

# npm run dev

# ```

# 

# Open the local address displayed by Vite, normally:

# 

# `http://localhost:5173`

# 

# \### 4. Build the Frontend

# 

# To generate an optimized production build:

# 

# ```bash

# npm run build

# ```

# 

# The generated files will be placed in the `frontend/dist` directory.

# 

# \## Database

# 

# BookNest uses SQLite to store application data, including user accounts, books, and borrowing records.

# 

# The backend database is managed through the application's database module.

# 

# A sample book seeding script is also included:

# 

# ```bash

# node seedBooks.js

# ```

# 

# Run this command from the `backend` directory only when you intentionally want to add the sample book records. The script skips books that already exist.

# 

# \## Screenshots

# 

# Screenshots of the application's main interfaces will be added here, including:

# 

# \- Student Dashboard

# \- Book Catalogue

# \- Book Details

# \- My Loans

# \- Wishlist

# \- Administrator Dashboard

# \- Manage Books

# \- Manage Categories

# \- Manage Loans

# \- Manage Students

# 

# \## Development Team

# 

# \*\*Group 3 – Software Engineering Project Training\*\*

# 

# Developed as an academic full-stack web application project.

# 

# \*\*Repository:\*\* \[Library-Management-System](https://github.com/louziatarik/Library-Management-System)

# 

# \---

# 

# \*BookNest – Making library management simpler and more accessible.\*

