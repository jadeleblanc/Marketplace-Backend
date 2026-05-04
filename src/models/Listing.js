const mongoose = require('mongoose');

const ListingSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        trim: true,
    },
    description: {
        type: String,
        required: true,
        trim: true,
    },
    price: {
        type: Number,
        required: true,
    },
    category: {
        type: String,
        required: true,
        enum: ['Vêtements', 'Électronique', 'Meubles', 'Livres', 'Sports','Autres'],
    },
    images: {
        type: [String],
        default: [],
    },
    status: {
        type: String,
        enum: ['Active', 'Reserved', 'Sold'],
        default: 'Active',
    },
    seller: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    }
}, {
    timestamps: true,
});

module.exports = mongoose.model('Listing', ListingSchema);
