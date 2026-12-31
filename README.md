# Siddheswari Website

Siddheswari Website is a responsive React and Vite application for a pharmaceutical distribution business. It provides a public company website, product browsing, an order-preview experience, and a management dashboard for distribution operations.

The current repository is primarily a frontend application. Data is stored in browser storage for demonstration and preview purposes, and no API or database server is included in the present project structure.

## Table of Contents

- [Overview](#overview)
- [Purpose](#purpose)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Frontend Setup](#frontend-setup)
- [Backend Setup](#backend-setup)
- [Available Routes](#available-routes)
- [Data Storage](#data-storage)
- [Useful Tips](#useful-tips)
- [Conclusion](#conclusion)
- [Support and Contact](#support-and-contact)

## Overview

The website presents three pharmaceutical distribution firms:

- New Siddheswari Distributors
- New Gita Enterprise
- Maa Kali Enterprise

Visitors can learn about the firms, view partner companies, browse sample product inventory, submit a mail-based contact enquiry, and explore an internal management dashboard.

The dashboard includes registration, attendance, inventory, ledger, sales and purchase, payment, analytics, and company-directory interfaces.

## Purpose

The project demonstrates a complete digital presence and business-management interface for a medical distribution network. Its goals are to:

- Publish business information and distribution services
- Make products and partner companies easy to browse
- Provide a simple order and inventory preview
- Centralize common business operations in a management dashboard
- Present a responsive experience on desktop and mobile devices

## Features

| Feature | Description |
|---|---|
| Public website | Firm information, services, partner companies, articles, and contact information |
| Animated introduction | Branded loading screen and page-load transitions |
| Responsive navigation | Desktop sidebar and mobile navigation layouts |
| Product store | Search and filter products by name or company |
| Demo shopping cart | Add products, update quantities, and view an order summary |
| Stock preview | Product stock is updated locally after a demo checkout |
| CSV, Excel, and PDF export | Export filtered product inventory in multiple formats |
| CSV import | Upload product inventory from a CSV file |
| Company directory | View, add, and manage firm partner companies |
| Login preview | Browser-session-based demo sign-in |
| Forgot password modal | Frontend password-change interface |
| Dashboard | Summary cards, news, complaints, and navigation to management modules |
| Staff attendance | Attendance interface for staff records |
| Register book | Shop and staff registration interface |
| Ledger books | My, party, and staff ledger views |
| Purchase and sales | Separate purchase and sales workflows |
| Payment interface | Payment summary and available payment methods |
| Analytics | Reports and chart-based performance views |
| Contact enquiry | Opens the visitor's email application with an enquiry message |
| WhatsApp and phone links | Direct access to business contact channels |

## Tech Stack

| Area | Technology |
|---|---|
| Library | React 19 |
| Build tool | Vite 7 |
| Routing | React Router DOM 7 |
| Styling | Tailwind CSS 4, Bootstrap 5, custom CSS |
| Animation | Framer Motion |
| Charts | Recharts |
| Icons | Font Awesome 7, Bootstrap Icons, Lucide React |
| PDF and document output | jsPDF and jsPDF-AutoTable |
| Browser data | `localStorage` and `sessionStorage` |
| Contact | Mail-based enquiry using the browser `mailto:` action |
| Package manager | npm |

## Project Structure

```text
Siddheswari-Website/
|-- frontend/
|   |-- public/
|   |   |-- assets/
|   |   |-- New Gita.jpg
|   |   |-- New Siddheswari.jpg
|   |-- src/
|   |   |-- components/             # Header, footer, sidebar, loader, and shared UI
|   |   |-- Dashboard/
|   |   |   |-- Components/         # Dashboard header and navigation
|   |   |   |-- Pages/              # Dashboard feature pages
|   |   |   |-- Popup/              # Dashboard dialogs and import/export UI
|   |   |-- data/
|   |   |   |-- companyDirectory.js # Company directory seed and browser storage
|   |   |   |-- products.js         # Product seed and inventory storage
|   |   |-- pages/                  # Public and standalone pages
|   |   |-- utils/
|   |   |   |-- demoSession.js      # Demo login and cart session keys
|   |   |-- App.jsx                 # Routes and public/dashboard layouts
|   |   |-- main.jsx                # React entry point
|   |-- package.json
|   |-- vite.config.js
|-- app_frontend/                    # Empty directory reserved for a separate frontend
|-- README.md
```

## Frontend Setup

### Requirements

- Node.js 20.19 or newer is recommended
- npm
- A modern web browser

### Installation

```powershell
cd frontend
npm install
```

### Start the development server

```powershell
npm run dev
```

Open the local URL displayed by Vite, usually `http://localhost:5173`.

### Create a production build

```powershell
npm run build
```

The production files are generated in `frontend/dist/`.

### Preview the production build

```powershell
npm run preview
```

### Run lint checks

```powershell
npm run lint
```

## Backend Setup

A backend server, REST API, database configuration, authentication service, and server-side environment file are not currently included in this repository.

The demo implementation uses browser storage instead:

| Data | Browser storage |
|---|---|
| Demo sign-in status | `sessionStorage` |
| Demo cart | `sessionStorage` |
| Product inventory | `localStorage` |
| Company directory | `localStorage` |

For a real production deployment, connect the dashboard and store to a backend with database-backed inventory, secure authentication, order processing, ledger records, attendance data, and role-based authorization. Replace browser-only demo data before using the system for real business records.

## Available Routes

| Route | Page |
|---|---|
| `/` | Public home page |
| `/products` | Product store |
| `/login` | Demo login |
| `/register` | Register page |
| `/articals` | Firm articles and company information |
| `/dashboard` | Dashboard overview |
| `/dashboard/analytics` | Reports and analytics |
| `/dashboard/profile` | Profile page |
| `/dashboard/payment` | Payment page |
| `/dashboard/ledger` | Ledger books |
| `/dashboard/ledger/:partyId` | Party ledger detail |
| `/dashboard/staffattendance` | Staff attendance |
| `/dashboard/registerbook` | Shop and staff register book |
| `/dashboard/products` | Product inventory |
| `/dashboard/companies` | Protected company directory |
| `/dashboard/purchase-sale` | Purchase and sales book |

## Data Storage

This project is currently a functional frontend prototype:

- Login accepts the demo form submission and creates a browser-session sign-in state.
- Product stock and company data are preserved by `localStorage` in the current browser.
- The cart is kept in `sessionStorage`.
- Demo orders reduce the browser inventory but do not send data to a server.
- CSV and document exports operate in the browser.
- Clearing browser storage resets demo inventory and directory changes.

## Useful Tips

- Run the project from the `frontend` directory.
- Use `npm install` after pulling dependency changes.
- Use `npm run lint` before commits.
- Use `npm run build` to verify that production assets compile successfully.
- Keep sample and production data separate.
- Do not store passwords or sensitive customer information only in browser storage.
- Avoid resizing or importing product images as logos larger than 200 KB in the company-directory preview.
- Clear the relevant `localStorage` or `sessionStorage` entries when resetting demo state.
- Deploy `frontend/dist` to a static host that supports SPA route fallback to `index.html`.
- Add a backend and environment configuration before a production release.

## Conclusion

Siddheswari Website is a polished React frontend prototype for an established pharmaceutical distribution network. It combines a public business website with a responsive management console and browser-based demo workflows. The next stage for production use is integration with a secure backend, persistent database, verified authentication, and server-side order and ledger management.

## Support and Contact

| Channel | Details |
|---|---|
| Primary phone | [+91 99331 52581](tel:+919933152581) |
| Alternate phone | [+91 80163 27633](tel:+918016327633) |
| WhatsApp | [80163 27633](https://wa.me/918016327633) |
| Email | [siddheswaritelecomghatal@gmail.com](mailto:siddheswaritelecomghatal@gmail.com) |
| Address | Kushpata, Ghatal, Paschim Medinipur, West Bengal |
| Development repository | [rka2005/Siddheswari-Website](https://github.com/rka2005/Siddheswari-Website) |
