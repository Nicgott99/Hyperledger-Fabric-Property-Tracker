/*
* SPDX-License-Identifier: Apache-2.0
*/

'use strict';

const { Contract } = require('fabric-contract-api');

class PropertyContract extends Contract {

    async initLedger(ctx) {
        console.info('============= START : Initialize Ledger ===========');
        const properties = [
            { address: '123 Main St', city: 'Dhaka', property_size: '1200 sqft', owner_name: 'Alice', property_type: 'Apartment' },
            { address: '456 Oak Ave', city: 'Chittagong', property_size: '3000 sqft', owner_name: 'Bob', property_type: 'House' },
            { address: '789 Pine Road', city: 'Sylhet', property_size: '2500 sqft', owner_name: 'Carol', property_type: 'Villa' }
        ];

        for (let i = 0; i < properties.length; i++) {
            const propertyKey = 'PROPERTY' + i;
            await ctx.stub.putState(propertyKey, Buffer.from(JSON.stringify(properties[i])));
            console.info('Added <--> ', properties[i]);
        }
        console.info('============= END : Initialize Ledger ===========');
    }

    async queryProperty(ctx, propertyNumber) {
        const propertyAsBytes = await ctx.stub.getState(propertyNumber);
        if (!propertyAsBytes || propertyAsBytes.length === 0) {
            throw new Error(`${propertyNumber} does not exist`);
        }
        console.log(propertyAsBytes.toString());
        return propertyAsBytes.toString();
    }

    async addProperty(ctx, propertyNumber, address, city, property_size, owner_name, property_type) {
        console.info('============= START : Add Property ===========');
        const propertyAsBytes = await ctx.stub.getState(propertyNumber);
        if (propertyAsBytes && propertyAsBytes.length > 0) {
            throw new Error(`Property ${propertyNumber} already exists`);
        }

        const property = { address, city, property_size, owner_name, property_type };
        await ctx.stub.putState(propertyNumber, Buffer.from(JSON.stringify(property)));
        console.info('============= END : Add Property ===========');
        return JSON.stringify(property);
    }

    async queryAllProperties(ctx) {
        const startKey = '';
        const endKey = '';
        const allResults = [];
        const iterator = await ctx.stub.getStateByRange(startKey, endKey);
        let result = await iterator.next();
        while (!result.done) {
            const strValue = Buffer.from(result.value.value).toString('utf8');
            let record;
            try {
                record = JSON.parse(strValue);
            } catch (err) {
                console.log(err);
                record = strValue;
            }
            allResults.push({ Key: result.value.key, Record: record });
            result = await iterator.next();
        }
        return JSON.stringify(allResults);
    }

    async updateProperty(ctx, propertyNumber, address, city, property_size, owner_name, property_type) {
        console.info('============= START : updateProperty ===========');
        const propertyAsBytes = await ctx.stub.getState(propertyNumber);
        if (!propertyAsBytes || propertyAsBytes.length === 0) {
            throw new Error(`${propertyNumber} does not exist`);
        }

        const property = { address, city, property_size, owner_name, property_type };
        await ctx.stub.putState(propertyNumber, Buffer.from(JSON.stringify(property)));
        console.info('============= END : updateProperty ===========');
        return JSON.stringify(property);
    }

    async queryPropertiesByCity(ctx, city) {
        const allResults = [];
        const iterator = await ctx.stub.getStateByRange('', '');
        let result = await iterator.next();
        while (!result.done) {
            const strValue = Buffer.from(result.value.value).toString('utf8');
            let record;
            try {
                record = JSON.parse(strValue);
            } catch (err) {
                record = strValue;
            }
            if (record && record.city && record.city.toLowerCase() === city.toLowerCase()) {
                allResults.push({ Key: result.value.key, Record: record });
            }
            result = await iterator.next();
        }
        return JSON.stringify(allResults);
    }
}

module.exports = PropertyContract;