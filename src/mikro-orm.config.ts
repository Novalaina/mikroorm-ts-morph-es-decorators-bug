import { defineConfig } from "@mikro-orm/sqlite"
import { TsMorphMetadataProvider } from "@mikro-orm/reflection"
import { Hello } from "./entities/Hello.entity.js"

export default defineConfig({
    metadataProvider: TsMorphMetadataProvider,
    entities: [Hello],
    dbName: ':memory:',
})
