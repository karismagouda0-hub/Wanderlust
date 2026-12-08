
const mongoose = require("mongoose");
const Schema = mongoose.Schema;

// Import passport-local-mongoose
const passportLocalMongoose = require("passport-local-mongoose").default;

const userSchema = new Schema({
    email: {
        type: String,
        required: true
    }
});

// Apply Passport plugin
userSchema.plugin(passportLocalMongoose);

// Export User model
module.exports = mongoose.model("User", userSchema);
