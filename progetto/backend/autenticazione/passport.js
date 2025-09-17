import passport from "passport";
import { Strategy as JwtStrategy, ExtractJwt } from "passport-jwt";
import db from "./db.js";
import dotenv from "dotenv";

dotenv.config();
const SECRET = process.env.SECRET;

passport.use(new JwtStrategy({
    secretOrKey: SECRET,
    jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken()
}, async (payload, done) => {
    try {
        const user = await db.oneOrNone("SELECT * FROM users WHERE email = $1", [payload.email]);
        if (user) return done(null, user);
        else return done(null, false);
    } catch (error) {
        return done(error, false);
    }
}));

export default passport;
