/*
 * Test connection to Fabric network
 */
const { Gateway, Wallets } = require('fabric-network');
const path = require('path');
const fs = require('fs');

async function testConnection() {
    try {
        console.log('Starting connection test...');

        // Check if connection profile exists
        const ccpPath = path.resolve(__dirname, '..', 'test-network', 'organizations', 'peerOrganizations', 'org1.example.com', 'connection-org1.json');
        console.log(`Connection profile path: ${ccpPath}`);
        
        if (!fs.existsSync(ccpPath)) {
            throw new Error('Connection profile not found!');
        }
        
        const ccp = JSON.parse(fs.readFileSync(ccpPath, 'utf8'));
        console.log('✓ Connection profile loaded');

        // Check wallet
        const walletPath = path.join(process.cwd(), 'wallet');
        console.log(`Wallet path: ${walletPath}`);
        
        if (!fs.existsSync(walletPath)) {
            throw new Error('Wallet directory not found!');
        }
        
        const wallet = await Wallets.newFileSystemWallet(walletPath);
        console.log('✓ Wallet loaded');

        // Check identity
        const identity = await wallet.get('appUser');
        if (!identity) {
            throw new Error('appUser identity not found in wallet!');
        }
        console.log('✓ appUser identity found');

        // Create gateway connection
        const gateway = new Gateway();
        await gateway.connect(ccp, {
            wallet,
            identity: 'appUser',
            discovery: { enabled: true, asLocalhost: true }
        });
        console.log('✓ Gateway connected');

        // Get network
        const network = await gateway.getNetwork('mychannel');
        console.log('✓ Network obtained');

        // Get contract
        const contract = network.getContract('propertycontract');
        console.log('✓ Contract obtained');

        // Test query
        console.log('Testing queryAllProperties...');
        const result = await contract.evaluateTransaction('queryAllProperties');
        console.log('✓ Query successful!');
        console.log('Result:', result.toString());

        await gateway.disconnect();
        console.log('✓ Gateway disconnected');
        
    } catch (error) {
        console.error('❌ Connection test failed:', error.message);
        console.error('Full error:', error);
    }
}

testConnection();