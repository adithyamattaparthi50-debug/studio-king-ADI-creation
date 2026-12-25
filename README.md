# EditX Studio

## Video Editing Services App

EditX Studio is a responsive web application for video
editing, poster design, photo editing, thumbnails and
creative services.

Customers can submit their editing requirements, while
editors can showcase their work and manage local orders.

---

## Features

- Responsive mobile-friendly interface
- Seven editing and design services
- Affordable Indian rupee pricing
- Customer booking form
- Automatic order ID generation
- Order status management
- Editor portfolio management
- WhatsApp contact
- CSV order export
- Browser local storage
- No external libraries required

---

## Service Price List

| Service | Starting Price |
|---------|---------------|
| Poster Design | ₹30 |
| Thumbnail Design | ₹40 |
| Photo Editing | ₹40 |
| Short Video Editing | ₹30 |
| Instagram Reel Editing | ₹50 |
| Video Editing | ₹80 |
| Advanced Video Editing | ₹100 |

Prices can be customized in index.html.

---

## Technologies Used

- HTML5
- CSS3
- JavaScript
- Browser Local Storage
- GitHub Pages

---

## Project Structure

EditX-Studio/
├── index.html
└── README.md

---

## Run Locally

1. Download or copy index.html.
2. Open it using a modern web browser.
3. Select an editing service.
4. Enter the customer details.
5. Submit the order.
6. View the order in Order Management.

No installation is required.

---

## Deploy Using GitHub Pages

1. Create a GitHub account.
2. Create a new repository.
3. Enter the repository name:

   editx-studio

4. Set the repository to Public.
5. Upload these files:

   - index.html
   - README.md

6. Open repository Settings.
7. Select Pages.
8. Under Build and deployment:

   - Source: Deploy from a branch
   - Branch: main
   - Folder: /root

9. Click Save.
10. Open the generated GitHub Pages website link.

The website URL will generally look like:

https://YOUR-USERNAME.github.io/editx-studio/

---

## WhatsApp Configuration

Open index.html and find:

const WHATSAPP_NUMBER = "919000000000";

Replace the sample number with your own
WhatsApp number including the country code.

Do not include the plus symbol or spaces.

Example format:

919876543210

The WhatsApp button opens a conversation.
It does not automatically send an order.

---

## Change Service Prices

Find the services array inside index.html.

Example:

{
    name: "Video Editing",
    price: 80,
    icon: "🎞️",
    description: "Transitions and effects."
}

Change the price value as required.

---

## Order Management

Available order statuses:

- Pending
- Accepted
- In Progress
- Completed
- Cancelled

Orders can also be exported as a CSV file.

---

## Portfolio

Editors can add:

- Project title
- Project category
- Public HTTPS project link

Use public links to original work that you
have permission to showcase.

---

## Current Limitations

This is a frontend prototype.

- Orders are saved in the current browser only.
- Customers and editors do not share a database.
- No automatic payment processing.
- No real-time notifications.
- No secure login or editor authentication.
- No direct video file uploads.
- Order statuses are demonstration controls.
- Browser data can be cleared by the user.

Do not collect sensitive customer information
or publish private order exports.

---

## Future Development

- Secure customer accounts
- Separate editor dashboard
- Shared online database
- Editor registration
- Admin authentication
- Project file uploads
- Payment integration
- Real-time order notifications
- Commission management

---

## License

This project may be modified for personal
learning and portfolio demonstration.

## Project Name

EditX Studio — Creative Editing Services
