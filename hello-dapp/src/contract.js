import { ethers } from "ethers";
import HelloWorld from "./artifacts/HelloWorld.json";

const RPC_URL = "http://127.0.0.1:7545"; 
const PRIVATE_KEY = "0xe56db3631ffe4fc954c02677281ebaff0994d886d819e2fd82586c7fb6b79379"; 

let provider, wallet, contract;

export const loadBlockchain = async () => {
  provider = new ethers.JsonRpcProvider(RPC_URL);
  wallet = new ethers.Wallet(PRIVATE_KEY, provider);

  const contractAddress = HelloWorld.networks["5777"].address;
  const abi = HelloWorld.abi;

  contract = new ethers.Contract(contractAddress, abi, wallet);
};

export const getName = async () => await contract.yourName();
export const setName = async (newName) => {
  const tx = await contract.setName(newName);
  await tx.wait();
};
