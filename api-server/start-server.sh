#!/bin/bash

# Navigate to the test-network directory to set up environment
cd /home/alvie/fabric-samples/test-network

# Set up Fabric environment variables
export PATH=${PWD}/../bin:$PATH
export FABRIC_CFG_PATH=$PWD/../config/
export CORE_PEER_TLS_ENABLED=true
export CORE_PEER_LOCALMSPID="Org1MSP"
export CORE_PEER_TLS_ROOTCERT_FILE=${PWD}/organizations/peerOrganizations/org1.example.com/peers/peer0.org1.example.com/tls/ca.crt
export CORE_PEER_MSPCONFIGPATH=${PWD}/organizations/peerOrganizations/org1.example.com/users/Admin@org1.example.com/msp
export CORE_PEER_ADDRESS=localhost:7051

# Navigate to api-server directory and start the server
cd /home/alvie/fabric-samples/api-server
echo "Starting API server with Fabric environment..."
node index.js
