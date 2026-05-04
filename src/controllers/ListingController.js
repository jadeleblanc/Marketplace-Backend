const Listing = require("../models/Listing");

// GET /api/listings
exports.getListings = async (req, res) => {
    try {
        const { category, status, minPrice, maxPrice } = req.query;

        const filter = {};
        if (category) filter.category = category;
        if (status) filter.status = status;
        if (minPrice || maxPrice) {
            filter.price = {};
            if (minPrice) filter.price.$gte = Number(minPrice);
            if (maxPrice) filter.price.$lte = Number(maxPrice);
        }

        const listings = await Listing.find(filter)
        .populate('seller', 'name avatar')
        .sort({ createdAt: -1 });
        
            res.json({ listings });
    
        } catch (error) {
            res.status(500).json({ message: "Error server", error: error.message });
        }
    };
    
    // GET /api/listings/:id
    exports.getListingById = async (req, res) => {
        try {
            const listing = await Listing.findById(req.params.id)
            .populate('seller', 'name avatar email');

            if (!listing) {
                return res.status(404).json({ message: "Listing not found" });
            }

            console.log('Listing trouvé:', listing);
            res.json({ listing });

        } catch (error) {
            console.log('Erreur get listing by id:', error.message);
            res.status(500).json({ message: "Error server", error: error.message });
        }
    };

// POST /api/listings
exports.createListing = async (req, res) => {
    try {
        const { title, description, price, category, images } = req.body;

        const listing = await Listing.create({
            title,
            description,
            price,
            category,
            images,
            seller: req.user.id,
        });

        res.status(201).json(listing);
    } catch (error) {
        console.log('Erreur create listing:', error.message);
        res.status(500).json({ message: "Error server", error: error.message });
    }
};

// PUT /api/listings/:id
exports.updateListing = async (req, res) => {
    try {
        const listing = await Listing.findById(req.params.id);

        if (!listing) {
            return res.status(404).json({ message: "Listing not found" });
        }
        if (listing.seller.toString() !== req.user.id) {
            return res.status(403).json({ message: "Unauthorized" });
        }

        const updated = await Listing.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true }
        );

        res.json(updated);

    } catch (error) {
        res.status(500).json({ message: "Error server", error: error.message });
    }
};

// DELETE /api/listings/:id
exports.deleteListing = async (req, res) => {
    try {
        const listing = await Listing.findById(req.params.id);

        if (!listing) {
            return res.status(404).json({ message: 'Listing not found' });
        }

        if (listing.seller.toString() !== req.user.id) {
            return res.status(403).json({ message: 'Unauthorized' });
        }

        await listing.deleteOne();
        res.json({ message: 'Listing deleted' });
    } catch (error) {
        res.status(500).json({ message: 'Error server', error: error.message });
    }
};