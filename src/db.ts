import "reflect-metadata"
import { DataSource } from "typeorm"
export const AppDataSource = new DataSource({
    type: 'sqlite',
    database: 'data.db',
    synchronize: false,
    entities: ['src/models/*.ts'],   //
    migrations: ['migrations/*.ts'],
})
export let DB: DataSource | undefined = undefined
export const initDb = async () => {
    DB = await AppDataSource.initialize()
        .then(async (db) => {
            console.log("Data Source initialized!");
            return db
        })
        .catch((error) => {
            console.error(error)
            return undefined
        });
}