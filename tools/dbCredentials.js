exports.host = process.env.DB_HOST;
exports.user = process.env.DB_USER;
exports.password = process.env.DB_PASSWORD;
exports.database = process.env.DB_NAME;
exports.port = Number(process.env.DB_PORT || 3306);
