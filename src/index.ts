import { serve } from '@hono/node-server'
import { Hono } from 'hono'
import { TsMorphMetadataProvider } from "@mikro-orm/reflection"
import { Hello } from "./entities/Hello.entity.js"
import { MikroORM } from "@mikro-orm/sqlite"

const orm = await MikroORM.init({
  metadataProvider: TsMorphMetadataProvider,
  entities: [Hello],
  dbName: ':memory:',
});

await orm.schema.create()

const greetingOptions = ["normal", "strange", "act", "like", "never", "change", "no no no", "being", "weirdo", "don't", "alone", "locked", "inside", "judgement"]

const app = new Hono()

app.get('/', (c) => {
  return c.text('Hello Hono!')
})

app.post('/', async (c) => {
  const em = orm.em.fork()
  const greeting = greetingOptions[Math.floor(Math.random() * greetingOptions.length)] + " " + greetingOptions[Math.floor(Math.random() * greetingOptions.length)] + " " + greetingOptions[Math.floor(Math.random() * greetingOptions.length)]
  em.persist(new Hello(greeting))
  await em.flush()
  return c.text(`Hello Post created greeting: ${greeting}`)
})

app.get('/all', async (c) => {
  const em = orm.em.fork()
  const hellos = await em.findAll(Hello)
  return c.text(`All Hellos: ${JSON.stringify(hellos, null, 2)}`)
})

serve({
  fetch: app.fetch,
  port: 3000
}, (info) => {
  console.log(`Server is running on http://localhost:${info.port}`)
})
