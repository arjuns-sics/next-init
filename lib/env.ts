import zod from "zod";

const envSchema = zod.object({
    MONGODB_URI: zod.url(),
})

const env = envSchema.parse(process.env);

export default env;