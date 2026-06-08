import 'dotenv/config'
import { Markup, Telegraf } from 'telegraf'
import { LINKS } from './links.js'

const bot = new Telegraf(process.env.BOT_TOKEN!)

const links = LINKS
bot.command('start', (ctx) => {
  ctx.reply(
    "Ви сканували QR код та перейшли до цього бота, тому дякуємо що обираєте нас, ось наші Посилання:",
    Markup.inlineKeyboard([
      [Markup.button.url(links[0].name, links[0].link)],
      [Markup.button.url(links[1].name, links[1].link)],
      [Markup.button.url(links[2].name, links[2].link)],
    ])
  )
})



bot.launch()
console.log("Бот запущен");

