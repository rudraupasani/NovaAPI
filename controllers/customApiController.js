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
        let customApis = {};
        const fileContent = fs.readFileSync(storagePath, 'utf8');
        
        if (fileContent.trim()) {
            try {
                customApis = JSON.parse(fileContent);
            } catch (e) {
                console.warn('Corruption detected in custom_apis.json, resetting to empty.');
                customApis = {};
            }
        }
        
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
        const isVercel = process.env.VERCEL || process.env.NOW_REGION;
        let message = 'Internal server error.';
        if (isVercel) {
            message = 'Deployment Error: Vercel uses a read-only filesystem. Persistent file writes are not supported. Use a database for production custom APIs.';
        } else if (err.code === 'EACCES') {
            message = 'Permission denied writing to data file.';
        }
        res.status(500).json({ status: 'error', message, detail: err.message });
    }
};

exports.getCustomApi = (req, res) => {
    const { slug } = req.params;

    try {
        const fileContent = fs.readFileSync(storagePath, 'utf8');
        let customApis = {};
        
        if (fileContent.trim()) {
            try {
                customApis = JSON.parse(fileContent);
            } catch (e) {
                console.warn('Corruption detected in custom_apis.json during read.');
                customApis = {};
            }
        }
        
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
