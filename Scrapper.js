import puppeteer from 'puppeteer'

async function ScrapQuestions(url) {
  const browser = puppeteer.launch({ headless: true })
  const page = (await browser).newPage()
  await (await page).goto(url, { waitUntil: 'networkidle2' })

  const questions = await (await page).evaluate(() => {
    const questionElements = document.querySelectorAll('.question')
    const questionList = []
    questionElements.forEach((element) => {
      const title = element.querySelector('.question-title')?.innerText || ''
      const content = element.querySelector('.question-content')?.innerText || ''
      questionList.push({ title, content })
    })
    return questionList
  })

  await (await browser).close()
  return questions
}


ScrapQuestions("https://www.16personalities.com/free-personality-test").then(
  (questions) => {
    console.log(questions);
  }
);

