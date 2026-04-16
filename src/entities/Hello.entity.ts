import { Entity, PrimaryKey, Property } from "@mikro-orm/decorators/legacy"
import { BigIntType } from "@mikro-orm/core"

@Entity()
export class Hello {

    @PrimaryKey({ type: new BigIntType("number") })
    id!: number

    @Property()
    greeting!: string;

    constructor(greeting: string) {
        this.greeting = greeting;
    }

}
