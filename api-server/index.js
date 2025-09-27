/*
 * Simple API Server that mimics peer CLI approach
 */
const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const { exec } = require('child_process');
const path = require('path');

const app = express();
const port = 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Serve static files from the parent directory
app.use(express.static(path.join(__dirname, '..')));

// Root route to serve the simple property client
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, '..', 'property-client', 'index.html'));
});

// Alternative route for the simple property client
app.get('/client', (req, res) => {
    res.sendFile(path.join(__dirname, '..', 'property-client', 'index.html'));
});

// API status route
app.get('/status', (req, res) => {
    res.json({ 
        status: 'running', 
        message: 'PropertyLedger API Server is operational',
        endpoints: {
            dashboard: 'http://localhost:3000/',
            main_ui: 'http://localhost:3000/app',
            simple_ui: 'http://localhost:3000/client',
            api_properties: 'http://localhost:3000/properties',
            api_add: 'http://localhost:3000/add-property',
            api_update: 'http://localhost:3000/update-property'
        }
    });
});

// Helper function to execute peer commands
function executePeerCommand(command) {
    return new Promise((resolve, reject) => {
        const testNetworkPath = path.resolve(__dirname, '..', 'test-network');
        const fullCommand = `cd ${testNetworkPath} && export PATH=\${PWD}/../bin:$PATH && export FABRIC_CFG_PATH=$PWD/../config/ && export CORE_PEER_TLS_ENABLED=true && export CORE_PEER_LOCALMSPID="Org1MSP" && export CORE_PEER_TLS_ROOTCERT_FILE=\${PWD}/organizations/peerOrganizations/org1.example.com/peers/peer0.org1.example.com/tls/ca.crt && export CORE_PEER_MSPCONFIGPATH=\${PWD}/organizations/peerOrganizations/org1.example.com/users/Admin@org1.example.com/msp && export CORE_PEER_ADDRESS=localhost:7051 && ${command}`;
        
        console.log('Executing command:', command);
        exec(fullCommand, { timeout: 30000 }, (error, stdout, stderr) => {
            if (error) {
                console.error('Command error:', error);
                reject(error);
            } else if (stderr && stderr.includes('Error:')) {
                console.error('Stderr error:', stderr);
                reject(new Error(stderr));
            } else {
                console.log('Command output:', stdout);
                resolve(stdout.trim());
            }
        });
    });
}

// API Endpoints

// GET endpoint to query all properties
app.get('/properties', async (req, res) => {
    try {
        console.log('Querying for all properties using peer CLI...');
        
        if (req.query.key) {
            // Search by unique ID
            const command = `peer chaincode query -C mychannel -n propertycontract -c '{"function":"queryProperty","Args":["${req.query.key}"]}'`;
            const result = await executePeerCommand(command);
            const property = JSON.parse(result);
            res.json([{ Key: req.query.key, Record: property }]);
        } else if (req.query.city) {
            // Search by city name
            const command = `peer chaincode query -C mychannel -n propertycontract -c '{"function":"queryPropertiesByCity","Args":["${req.query.city}"]}'`;
            const result = await executePeerCommand(command);
            const properties = JSON.parse(result);
            res.json(properties);
        } else {
            // Get all properties
            const command = `peer chaincode query -C mychannel -n propertycontract -c '{"function":"queryAllProperties","Args":[]}'`;
            const result = await executePeerCommand(command);
            const properties = JSON.parse(result);
            res.json(properties);
        }
        
    } catch (error) {
        console.error('Error getting properties:', error);
        res.status(500).json({ error: 'Failed to get data!', details: error.message });
    }
});

// POST endpoint to add a new property
app.post('/add-property', async (req, res) => {
    try {
        const { key, address, city, property_size, owner_name, property_type } = req.body;
        
        if (!key || !address || !city || !property_size || !owner_name || !property_type) {
            return res.status(400).json({ 
                error: 'All fields are required: key, address, city, property_size, owner_name, property_type' 
            });
        }

        console.log(`Adding property with key: ${key}`);
        
        const command = `peer chaincode invoke -o localhost:7050 --ordererTLSHostnameOverride orderer.example.com --tls --cafile "\${PWD}/organizations/ordererOrganizations/example.com/orderers/orderer.example.com/msp/tlscacerts/tlsca.example.com-cert.pem" -C mychannel -n propertycontract --peerAddresses localhost:7051 --tlsRootCertFiles "\${PWD}/organizations/peerOrganizations/org1.example.com/peers/peer0.org1.example.com/tls/ca.crt" --peerAddresses localhost:9051 --tlsRootCertFiles "\${PWD}/organizations/peerOrganizations/org2.example.com/peers/peer0.org2.example.com/tls/ca.crt" -c '{"function":"addProperty","Args":["${key}","${address}","${city}","${property_size}","${owner_name}","${property_type}"]}'`;
        
        await executePeerCommand(command);
        res.json({ message: 'Property added successfully' });
        
    } catch (error) {
        console.error('Error adding property:', error);
        res.status(500).json({ error: 'Failed to add property!', details: error.message });
    }
});

// POST endpoint to update an existing property
app.post('/update-property', async (req, res) => {
    try {
        const { key, address, city, property_size, owner_name, property_type } = req.body;
        
        if (!key || !address || !city || !property_size || !owner_name || !property_type) {
            return res.status(400).json({ 
                error: 'All fields are required: key, address, city, property_size, owner_name, property_type' 
            });
        }

        console.log(`Updating property with key: ${key}`);
        
        const command = `peer chaincode invoke -o localhost:7050 --ordererTLSHostnameOverride orderer.example.com --tls --cafile "\${PWD}/organizations/ordererOrganizations/example.com/orderers/orderer.example.com/msp/tlscacerts/tlsca.example.com-cert.pem" -C mychannel -n propertycontract --peerAddresses localhost:7051 --tlsRootCertFiles "\${PWD}/organizations/peerOrganizations/org1.example.com/peers/peer0.org1.example.com/tls/ca.crt" --peerAddresses localhost:9051 --tlsRootCertFiles "\${PWD}/organizations/peerOrganizations/org2.example.com/peers/peer0.org2.example.com/tls/ca.crt" -c '{"function":"updateProperty","Args":["${key}","${address}","${city}","${property_size}","${owner_name}","${property_type}"]}'`;
        
        await executePeerCommand(command);
        res.json({ message: 'Property updated successfully' });
        
    } catch (error) {
        console.error('Error updating property:', error);
        res.status(500).json({ error: 'Failed to update property!', details: error.message });
    }
});

app.listen(port, () => console.log(`Server is running at http://localhost:${port}`));

module.exports = app;