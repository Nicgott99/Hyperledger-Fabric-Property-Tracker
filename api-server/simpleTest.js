const { Gateway, Wallets } = require('fabric-network');
const path = require('path');
const fs = require('fs');

async function main() {
    try {
        // Load connection profile
        const ccpPath = path.resolve(__dirname, '..', 'test-network', 'organizations', 'peerOrganizations', 'org1.example.com', 'connection-org1.json');
        let ccp = JSON.parse(fs.readFileSync(ccpPath, 'utf8'));

        // Create wallet
        const walletPath = path.join(process.cwd(), 'wallet');
        const wallet = await Wallets.newFileSystemWallet(walletPath);

        // Check identity
        const identity = await wallet.get('appUser');
        if (!identity) {
            throw new Error('appUser not found in wallet');
        }

        // Connect to gateway - try different discovery settings
        const gateway = new Gateway();
        
        console.log('Trying connection with discovery disabled...');
        try {
            await gateway.connect(ccp, {
                wallet,
                identity: 'appUser',
                discovery: { enabled: false, asLocalhost: true }
            });
            
            const network = await gateway.getNetwork('mychannel');
            const contract = network.getContract('propertycontract');
            
            const result = await contract.evaluateTransaction('queryAllProperties');
            console.log('SUCCESS with discovery disabled!');
            console.log('Result:', result.toString());
            
            await gateway.disconnect();
            return;
            
        } catch (error) {
            console.log('Failed with discovery disabled:', error.message);
            await gateway.disconnect();
        }

        // Try with discovery enabled
        console.log('Trying connection with discovery enabled...');
        try {
            await gateway.connect(ccp, {
                wallet,
                identity: 'appUser',
                discovery: { enabled: true, asLocalhost: true }
            });
            
            const network = await gateway.getNetwork('mychannel');
            const contract = network.getContract('propertycontract');
            
            const result = await contract.evaluateTransaction('queryAllProperties');
            console.log('SUCCESS with discovery enabled!');
            console.log('Result:', result.toString());
            
            await gateway.disconnect();
            return;
            
        } catch (error) {
            console.log('Failed with discovery enabled:', error.message);
            await gateway.disconnect();
        }

        // Try with no discovery option
        console.log('Trying connection with default discovery...');
        await gateway.connect(ccp, {
            wallet,
            identity: 'appUser'
        });
        
        const network = await gateway.getNetwork('mychannel');
        const contract = network.getContract('propertycontract');
        
        const result = await contract.evaluateTransaction('queryAllProperties');
        console.log('SUCCESS with default discovery!');
        console.log('Result:', result.toString());
        
        await gateway.disconnect();
        
    } catch (error) {
        console.error('All connection methods failed:', error);
    }
}

main();