const axios = require("axios");
const fs = require("fs").promises;

async function fetchQuestions() {
  try {
    const res = await axios.get(
      "https://www.16personalities.com/free-personality-test"
    );

    await fs.writeFile(
      "response.json",
      JSON.stringify(res.data, null, 2),
      "utf8"
    );

    console.log("Data saved successfully to response.json");
  } catch (error) {
    console.error("Error fetching or saving data:", error.message);
  }
}

fetchQuestions();
