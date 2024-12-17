const express = require("express");
const path = require("path");

const app = express();
const PORT = 3000;

app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));

app.get("/", (req, res) => {
  res.send(`
    <!doctype html>
    <html lang="en">
    <head>
      <meta charset="UTF-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <title>BMI Calculator</title>
      <link rel="stylesheet" href="/style.css" />
    </head>
    <body>
      <div class="card">
        <h1>BMI Calculator</h1>

        <form action="/calculate-bmi" method="POST" class="form">
          <label>Weight (kg)
            <input name="weight" type="number" step="0.1" min="0" required />
          </label>

          <label>Height (m)
            <input name="height" type="number" step="0.01" min="0" required />
          </label>

          <button type="submit">Calculate</button>
        </form>
      </div>
    </body>
    </html>
  `);
});

app.post("/calculate-bmi", (req, res) => {
  const weight = Number(req.body.weight);
  const height = Number(req.body.height);

  if (!Number.isFinite(weight) || !Number.isFinite(height) || weight <= 0 || height <= 0) {
    return res.status(400).send(`
      <!doctype html>
      <html lang="en">
      <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>BMI Result</title>
        <link rel="stylesheet" href="/style.css" />
      </head>
      <body>
        <div class="card">
          <h1>Error</h1>
          <p>Weight and height must be positive numbers.</p>
          <a class="link" href="/">Go back</a>
        </div>
      </body>
      </html>
    `);
  }

  const bmi = weight / (height * height);
  const bmiRounded = Math.round(bmi * 10) / 10;

  let category = "";
  let cssClass = "";

  if (bmi < 18.5) { category = "Underweight"; cssClass = "under"; }
  else if (bmi < 24.9) { category = "Normal weight"; cssClass = "normal"; }
  else if (bmi < 29.9) { category = "Overweight"; cssClass = "over"; }
  else { category = "Obese"; cssClass = "obese"; }

  res.send(`
    <!doctype html>
    <html lang="en">
    <head>
      <meta charset="UTF-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <title>BMI Result</title>
      <link rel="stylesheet" href="/style.css" />
    </head>
    <body>
      <div class="card">
        <h1>Result</h1>
        <div class="result ${cssClass}">
          <p><b>BMI:</b> ${bmiRounded}</p>
          <p><b>Category:</b> ${category}</p>
        </div>
        <a class="link" href="/">Calculate again</a>
      </div>
    </body>
    </html>
  `);
});

app.listen(PORT, () => {
  console.log(`Server running: http://localhost:${PORT}`);
});
