# Learn Meeting SDK

A project to learn how to use the **Zoom Meeting SDK** with **Vite** and **React**.

## Description

This project demonstrates how to integrate the Zoom Meeting SDK into a React application running on Vite. It includes validation of URL parameters to fetch meeting details such as name, title, start time, duration, password, signature, and ZAK token.

## Packages Used

- **[Meeting SDK](https://developers.zoom.us/docs/meeting-sdk/)** – Zoom Meeting SDK for web

## Getting Started

### Run the Development Server

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
````

### Open in Browser

Go to [http://localhost:5173](http://localhost:5173) with query parameters:

```
http://localhost:5173/?email=john.doe@yahoo.com&meeting_number=89686404867&role=1
```

* `email`: User email
* `meeting_number`: Zoom meeting number
* `role`: User role (1 for host, 0 for participant)

### API Validation

The app validates the URL parameters and sends them to an API to get the following meeting details:

* `name`
* `meeting_title`
* `meeting_start`
* `meeting_duration`
* `meeting_number`
* `meeting_password`
* `signature`
* `zak` (if role is 1)

Example API response:

```json
{
  "success": true,
  "message": "Meeting signature generated!",
  "data": {
    "name": "John Doe",
    "meeting_title": "First Meeting",
    "meeting_start": "2025-09-12T17:00:00.000Z",
    "meeting_duration": 40,
    "meeting_number": "89686404867",
    "meeting_password": "XXXXXX",
    "signature": "my_signature",
    "zak": "my_zak_token"
  }
}
```

### Usage

1. Make sure your development server is running.
2. Open the URL with the required query parameters.
3. The app will fetch meeting information from the API and initialize the Zoom Meeting SDK.
4. Join the meeting with the provided credentials and signature.

## Reference

* [Zoom Meetings SDK React Sample](https://github.com/zoom/meetingsdk-react-sample)

```

I can also make an **enhanced version** with sections like **Project Flow, Screenshots, and Troubleshooting** so it looks more professional if you want. Do you want me to do that too?
```
