const { ethers } = require("ethers");
require("dotenv").config();

async function test() {
  try {
    // Connect to Sepolia using RPC_URL from .env
    const provider = new ethers.JsonRpcProvider(process.env.RPC_URL);

    // Fetch the latest block number
    const blockNumber = await provider.getBlockNumber();
    console.log("Connected to Sepolia!");
    console.log("Latest block number:", blockNumber);
  } catch (error) {
    console.error(" Connection failed:", error.message);
  }
}

test();