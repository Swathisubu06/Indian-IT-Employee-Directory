# Indian IT Employee Directory

## Project Overview

The Indian IT Employee Directory is a web application that fetches employee data from a public REST API and displays it dynamically in a user-friendly interface. The project demonstrates API integration using the Fetch API, along with loading states, error handling, and search functionality.

## API Used

This project uses the Random User API to retrieve employee information dynamically.

API Endpoint:

https://randomuser.me/api/?results=20&nat=in

The application fetches Indian user profiles and transforms the data into a professional IT employee directory by assigning employees to popular Indian technology companies and generating company-based email addresses.

## Features

* Fetch API integration
* Dynamic data rendering
* Loading state while data is being fetched
* Error handling for failed API requests
* Employee search/filter functionality
* Professional employee directory interface
* Responsive card-based layout

## Technologies Used

* HTML5
* CSS3
* JavaScript (ES6)
* Fetch API
* Random User API

## How It Works

1. When the webpage loads, JavaScript sends a GET request to the Random User API.
2. The API returns employee information in JSON format.
3. The application processes the data and assigns employees to Indian IT companies such as TCS, Infosys, Wipro, HCL, Tech Mahindra, Zoho, Reliance, Flipkart, Paytm, and Freshworks.
4. Custom company-based email addresses are generated dynamically.
5. Employee information is displayed as interactive cards.
6. Users can search employees by name using the search bar.
7. Loading and error states provide feedback during API requests.

## Learning Outcomes

Through this project, I learned:

* How REST APIs work
* How to fetch data using JavaScript Fetch API
* How to handle asynchronous operations with async/await
* How to manage loading and error states
* How to dynamically generate HTML content using JavaScript
* How to implement search and filtering functionality
* How to deploy a web application using GitHub Pages or Netlify
