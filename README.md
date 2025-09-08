# 🧪 Web Application Testing – Playwright

This repository contains **functional and end-to-end testing** of web applications using **Playwright**. Test scenarios are based on application functionality and user experience, with multiple test steps for each case. Screenshots and PDF reports are included.

---

## 🛠 Tools and Framework
- **Playwright** – end-to-end testing framework  
- **Language:** JavaScript (Node.js)  
- **IDE:** VSCode 
- **Test Priority:** HP – High, MP – Medium, LP – Low  

---

## 🌐 Tested Websites

| Website | Description | Link / Repository |
|---------|------------|-----------------|
| Zazzle | Functional and UX testing of web-shop scenarios | Zazzle |  [Visit](https://www.zazzle.com) |
| Sauce Demo | Functional and UX testing of web-shop scenarios | [Visit](https://www.saucedemo.com) |

---

## 📝 Test Scenarios Overview

### ZAZZLE
- **Task 2 & 3:** Test applications according to the listing.  
- **Test Cases:** Product search, cart operations, checkout, user registration, login, reviews, creating custom products.  
- **Scenario Steps:** Each test case includes at least five steps covering navigation, input, action, and expected result.

### SAUCE DEMO
- **Task 2 & 3:** Test applications based on functional flows and user experience.  
- **Test Cases:** Adding products to cart, deleting items, filtering products, checkout, validation of inputs.  
- **Preconditions:** User login is required for certain scenarios.  

- **Priority Labels:**  
  - **HP** – High Priority  
  - **MP** – Medium Priority  
  - **LP** – Low Priority  

---

## 📄 PDF Report
**Filename:** `Zadatak - izvjestaj.pdf`  
**Description:** Detailed report including all test scenarios, steps, screenshots, and results.

[📥 Download PDF](./Report/Zadatak%20-%20izvjestaj.pdf)

---

## 📂 Repository Structure
```
sauce-demo-playwright/
├─ .github/
│  └─ workflows/
├─ Report/
│  └─ Zadatak - izvjestaj.pdf
├─ tests-examples/
├─ tests/
├─ .gitignore
├─ README.md
├─ package-lock.json
├─ package.json
└─ playwright.config.ts
```


---

## ⚡ How to Use
```
1. Clone the repository:
git clone https://github.com/yourusername/Playwright-Web-Testing.git
2. Install dependencies:
npm install
3. Run tests:
npx playwright test
4. View PDF report in Report folder for detailed test results.
```

