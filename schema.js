const Joi = require("joi");
const { getMaxListeners } = require("./models/review");

module.exports.listingSchema = Joi.object({
  listing: Joi.object({
    title: Joi.string().required(),
    description: Joi.string().required(),
    image: Joi.string().allow("", null),
    price: Joi.number().required(),
    country: Joi.string().required(),
    location: Joi.string().required(),
    category: Joi.string().required()
  }).required()
});


module.exports.reviewSchema = Joi.object({
  review: Joi.object({
    rating: Joi.number().required().min(1).max(5),
    //review: Joi.string().required(),
    comment: Joi.string().required(),
  }).required(),
});