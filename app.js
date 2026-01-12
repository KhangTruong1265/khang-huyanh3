require('dotenv').config();

var createError = require('http-errors');
var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');

var app = express();
require('./models');

// ================= MIDDLEWARE =================
app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

// ================= API ROUTES =================
app.use('/api/categories', require('./routes/category.routes'));
app.use('/api/brands', require('./routes/brands.routes'));
app.use('/api/products', require('./routes/product.routes'));
app.use('/api/sizes', require('./routes/size.routes'));
app.use('/api/colors', require('./routes/color.routes'));
app.use('/api/variants', require('./routes/variant.routes'));
app.use('/api/users', require('./routes/user.routes'));
app.use('/api/orders', require('./routes/order.routes'));
app.use('/api/reviews', require('./routes/review.routes'));

// ================= 404 =================
app.use(function(req, res, next) {
  next(createError(404));
});

// ================= ERROR =================
app.use(function(err, req, res, next) {
  res.status(err.status || 500).json({
    error: err.message
  });
});

module.exports = app;
