class ExpressError extends Error {
    constructor(statusCode, message) {
        super();
        this.statusCode = statusCode;
        this.message= message;
    }
}
//MIDDLEWARE
module.exports = ExpressError;
//Provides a structured way to send error responses from your Express routes or middleware
