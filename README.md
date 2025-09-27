# Hyperledger Fabric Property Tracker 🏠⛓️

A comprehensive property management system built on Hyperledger Fabric blockchain technology with a modern web interface.

[![Hyperledger Fabric](https://img.shields.io/badge/Hyperledger%20Fabric-2.x-blue.svg)](https://hyperledger-fabric.readthedocs.io/)
[![Node.js](https://img.shields.io/badge/Node.js-20.x-green.svg)](https://nodejs.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](./LICENSE)

## 🌟 Features

- **Blockchain-Based Property Records**: Immutable property data stored on Hyperledger Fabric
- **Modern Web Interface**: Premium glassmorphism UI with real-time animations
- **Exact Search Functionality**: Search properties by ID or city with precise matching
- **RESTful API**: Express.js server with blockchain integration
- **Secure Authentication**: Fabric CA integration for user management
- **Real-time Updates**: Live property statistics and data visualization
- **Professional Dashboard**: Multi-section interface with sidebar navigation

## 🏗️ Architecture

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   Web Client    │    │   API Server    │    │ Hyperledger     │
│   (Frontend)    │◄──►│   (Node.js)     │◄──►│ Fabric Network  │
│                 │    │                 │    │                 │
└─────────────────┘    └─────────────────┘    └─────────────────┘
```

## 🚀 Quick Start

### Prerequisites

- Docker & Docker Compose
- Node.js 20.x or higher
- Git
- curl

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/Nicgott99/Hyperledger-Fabric-Property-Tracker.git
   cd Hyperledger-Fabric-Property-Tracker
   ```

2. **Set up Hyperledger Fabric network**
   ```bash
   cd test-network
   ./network.sh up createChannel
   ./network.sh deployCC -ccn propertycontract -ccp ../chaincode/propertycontract -ccl javascript
   ```

3. **Install and start API server**
   ```bash
   cd ../api-server
   npm install
   node enrollAdmin.js
   node registerUser.js
   node index.js
   ```

4. **Access the application**
   - Open your browser to `http://localhost:3000/client`
   - Start managing properties on the blockchain!

## 📁 Project Structure

```
Hyperledger-Fabric-Property-Tracker/
├── 📁 chaincode/
│   └── propertycontract/           # Smart contract for property management
├── 📁 api-server/
│   ├── index.js                    # Express API server
│   ├── enrollAdmin.js              # Admin enrollment script
│   ├── registerUser.js             # User registration script
│   └── package.json                # Node.js dependencies
├── 📁 property-client/
│   └── index.html                  # Premium web interface
├── 📁 test-network/
│   └── network.sh                  # Fabric network management script
├── 📄 README.md                    # Project documentation
├── 📄 LICENSE                      # MIT License
└── 📄 .gitignore                   # Git ignore rules
```

## 🔧 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/properties` | Get all properties |
| `POST` | `/properties` | Add new property |
| `GET` | `/properties/:id` | Get property by ID |
| `PUT` | `/properties/:id` | Update property |
| `DELETE` | `/properties/:id` | Delete property |
| `GET` | `/client` | Web interface |

## 💻 Usage Examples

### Adding a Property
```javascript
const property = {
    key: "PROPERTY001",
    address: "123 Blockchain Street",
    city: "CryptoCity",
    owner_name: "John Doe",
    property_type: "Residential",
    property_size: "2500 sqft"
};
```

### Searching Properties
- **By ID**: Search "PROPERTY001" → Returns exact match
- **By City**: Search "CryptoCity" → Returns all properties in that city
- **Exact Match Only**: No partial matches returned

## 🛠️ Development

### Running in Development Mode
```bash
# Terminal 1 - Start Fabric network
cd test-network
./network.sh up createChannel
./network.sh deployCC -ccn propertycontract -ccp ../chaincode/propertycontract -ccl javascript

# Terminal 2 - Start API server
cd api-server
npm run dev  # or node index.js

# Terminal 3 - Monitor logs
docker logs -f peer0.org1.example.com
```

### Smart Contract Functions
- `CreateProperty(ctx, key, address, city, ownerName, propertyType, propertySize)`
- `ReadProperty(ctx, key)`
- `UpdateProperty(ctx, key, newAddress, newCity, newOwnerName, newPropertyType, newPropertySize)`
- `DeleteProperty(ctx, key)`
- `GetAllProperties(ctx)`
- `PropertyExists(ctx, key)`

## 🧪 Testing

```bash
# Test blockchain connectivity
curl -X GET http://localhost:3000/properties

# Test property creation
curl -X POST http://localhost:3000/properties \
  -H "Content-Type: application/json" \
  -d '{"key":"TEST001","address":"Test St","city":"TestCity","owner_name":"Tester","property_type":"Test","property_size":"1000"}'
```

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📋 Requirements

- **System**: Linux/macOS/Windows with WSL2
- **Memory**: Minimum 8GB RAM
- **Storage**: 20GB free space
- **Network**: Internet connection for Docker images

## 🐛 Troubleshooting

### Common Issues

**Network not starting:**
```bash
./network.sh down
docker system prune -f
./network.sh up createChannel
```

**API connection errors:**
- Ensure Fabric network is running
- Check if ports 3000, 7051, 7054 are available
- Verify admin enrollment completed successfully

**Search not working:**
- Clear browser cache
- Check console for JavaScript errors
- Verify property data exists in blockchain

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [Hyperledger Fabric](https://hyperledger-fabric.readthedocs.io/) for blockchain infrastructure
- [Express.js](https://expressjs.com/) for API server framework
- [Font Awesome](https://fontawesome.com/) for icons
- [Google Fonts](https://fonts.google.com/) for typography

## 📞 Contact

**Project Maintainer:** [Nicgott99](https://github.com/Nicgott99)

**Project Link:** [https://github.com/Nicgott99/Hyperledger-Fabric-Property-Tracker](https://github.com/Nicgott99/Hyperledger-Fabric-Property-Tracker)

---

⭐ **Star this repository if you find it helpful!** ⭐
