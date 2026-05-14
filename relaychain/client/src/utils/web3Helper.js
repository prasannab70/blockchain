import { ethers } from 'ethers';

const CONTRACT_ABI = [
  "function submitRecord(uint256 id, string memory dataHash) public",
  "function verifyRecord(uint256 id) external",
  "function rejectRecord(uint256 id) external",
  "function getRecord(uint256 id) public view returns (tuple(string dataHash, address submittedBy, uint256 timestamp, bool verified, bool rejected))",
  "function getVerifiedIds() public view returns (uint256[])",
  "function isVerified(uint256 id) public view returns (bool)",
  "function addAuthorized(address user) external",
  "function removeAuthorized(address user) external",
];

const CONTRACT_ADDRESS = import.meta.env.VITE_CONTRACT_ADDRESS || '';
const RPC_URL = import.meta.env.VITE_RPC_URL || 'http://127.0.0.1:8545';

export async function connectWallet() {
  if (!window.ethereum) throw new Error('MetaMask not installed');
  await window.ethereum.request({ method: 'eth_requestAccounts' });
  const provider = new ethers.BrowserProvider(window.ethereum);
  return provider.getSigner();
}

export function getContract(signerOrProvider) {
  if (!CONTRACT_ADDRESS) throw new Error('Contract address not configured');
  return new ethers.Contract(CONTRACT_ADDRESS, CONTRACT_ABI, signerOrProvider);
}

export async function submitToBlockchain(id, dataHash) {
  const signer = await connectWallet();
  const contract = getContract(signer);
  const numericId = typeof id === 'string' ? parseInt(id.slice(-8), 16) : id;
  const tx = await contract.submitRecord(numericId, dataHash);
  const receipt = await tx.wait();
  return receipt.hash;
}

export async function verifyOnBlockchain(id) {
  const signer = await connectWallet();
  const contract = getContract(signer);
  const numericId = typeof id === 'string' ? parseInt(id.slice(-8), 16) : id;
  const tx = await contract.verifyRecord(numericId);
  const receipt = await tx.wait();
  return receipt.hash;
}

export async function getRecordFromChain(id) {
  const provider = new ethers.JsonRpcProvider(RPC_URL);
  const contract = getContract(provider);
  const numericId = typeof id === 'string' ? parseInt(id.slice(-8), 16) : id;
  return contract.getRecord(numericId);
}
