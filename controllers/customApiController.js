const fs = require('fs');
const path = require('path');
const storagePath = path.join(__dirname, '../data/custom_apis.json');

// Ensure storage exists
if (!fs.existsSync(storagePath)) {
    fs.writeFileSync(storagePath, JSON.stringify({}));
}

exports.createCustomApi = (req, res) => {
    const { slug, data } = req.body;

    if (!slug || !data) {
        return res.status(400).json({ status: 'error', message: 'Slug and JSON data are required.' });
    }

    try {
        const customApis = JSON.parse(fs.readFileSync(storagePath, 'utf8'));
        
        if (customApis[slug]) {
            return res.status(400).json({ status: 'error', message: 'API slug already exists.' });
        }

        // Validate JSON data
        let parsedData;
        try {
            parsedData = typeof data === 'string' ? JSON.parse(data) : data;
        } catch (e) {
            return res.status(400).json({ status: 'error', message: 'Invalid JSON format.' });
        }

        customApis[slug] = parsedData;
        fs.writeFileSync(storagePath, JSON.stringify(customApis, null, 2));

        res.status(201).json({
            status: 'success',
            message: 'API created successfully!',
            url: `/api/custom/${slug}`
        });
    } catch (err) {
        console.error('Error creating custom API:', err);
        res.status(500).json({ status: 'error', message: 'Internal server error.' });
    }
};

exports.getCustomApi = (req, res) => {
    const { slug } = req.params;

    try {
        const customApis = JSON.parse(fs.readFileSync(storagePath, 'utf8'));
        const data = customApis[slug];

        if (!data) {
            return res.status(404).json({ status: 'error', message: 'Custom API not found.' });
        }

        res.json(data);
    } catch (err) {
        console.error('Error fetching custom API:', err);
        res.status(500).json({ status: 'error', message: 'Internal server error.' });
    }
};
