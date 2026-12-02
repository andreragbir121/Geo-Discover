# Geo Discover

**Course:** ITEC 346 – Web Server-Side Programming  
**Project:** Midterm Practical Project – Angular Application Development & Public API Integration  
**Live Application:** `https://geo-discover-pink.vercel.app/`

---

## Project Overview

**Geo Discover** is a frontend information management web application built with **Angular** and **TypeScript**. It consumes live geographical data asynchronously from the **Open-Meteo Geocoding REST API** (`https://geocoding-api.open-meteo.com/v1/search`) and pairs it with country flag visuals from **FlagCDN** (`https://flagcdn.com`).

Users can browse global destinations, search by city or country name, bookmark locations during their session, and submit personal travel preferences using a validated Angular Reactive Form.

---

## Key Features

- **Asynchronous REST API Integration:** Uses Angular `HttpClient` and RxJS `Observables` in `CountryService` to fetch live location data without blocking the UI.
- **Dynamic Search & Filtering:** Two-way data binding (`[(ngModel)]`) lets users query destinations in real time or reset the view.
- **Component Architecture:** Modular standalone components (`CountryListComponent`, `CountryCardComponent`, `FeedbackFormComponent`) communicating via `@Input()` and `@Output()`.
- **Reactive Form & Validation:** Client-side validation (`Validators.required`, `Validators.email`, `Validators.minLength`, `Validators.pattern`) with clear error messages and local session storage.
- **Centralized Error Handling:** Handles network failures (`status === 0`), empty search inputs, zero-match queries, and server errors (`500+`) with user-friendly feedback banners.
- **Unit Testing:** Jasmine/Karma test suites covering component rendering, `HttpTestingController` API calls, error handling, and form validation.

---

## Technologies Used

- **Framework:** Angular (Standalone Components, Angular Router, Reactive Forms)
- **Language:** TypeScript, HTML5, CSS3
- **Public API:** [Open-Meteo Geocoding API](https://open-meteo.com/en/docs/geocoding-api)
- **Testing:** Jasmine & Karma (`HttpClientTesting`)

---

## Local Setup & Execution Instructions

### Note on Ignored Files (`.gitignore`)
To keep the repository clean and lightweight, generated folders and dependency directories listed in `.gitignore`—including `/node_modules/`, `/.angular/`, `/dist/`, `/out-tsc/`, `/coverage/`, and `*.tsbuildinfo`—are not committed to GitHub. Running the setup steps below regenerates these folders automatically on your local machine.

### Prerequisites
- [Node.js](https://nodejs.org/) (active LTS version, which includes `npm`)
- [Angular CLI](https://angular.dev/tools/cli) (installed globally via `npm install -g @angular/cli`, or executed via `npx ng`)

### 1. Clone the Repository

```bash
git clone [https://github.com/YOUR_USERNAME/geo_discover.git](https://github.com/andreragbir121/geo_discover.git)
cd geo_discover

---

## Project Structure

```text
src/
└── app/
    ├── components/
    │   ├── country-card/         # Child card component (@Input / @Output)
    │   ├── country-list/         # Main explore view, search bar, loading & error states
    │   └── feedback-form/        # Reactive form for saving local travel preferences
    ├── models/
    │   └── country.ts            # TypeScript interface for API response data
    ├── services/
    │   ├── country.service.ts    # HttpClient GET requests & centralized error handling
    │   └── country.service.spec.ts
    ├── app.config.ts             # Router and HttpClient providers
    ├── app.routes.ts             # Route definitions ('/' and '/request')
    └── app.ts / app.html         # Root shell and navigation bar