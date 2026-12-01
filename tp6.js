import { ethers } from "ethers";
const provider = new ethers.JsonRpcProvider(
  "http://127.0.0.1:8545", undefined, { cacheTimeout: -1 });
const alice = await provider.getSigner(0);
const adrAlice = await alice.getAddress();
const bob = ethers.Wallet.createRandom().connect(provider);

const tx = await alice.sendTransaction({
  to:  '0x8626f6940e2eb28930efb4cef49b2d1f2c9c1199', value: ethers.parseEther("1.5") });
const recu = await tx.wait();

const avant = await provider.getBalance(adrAlice, recu.blockNumber - 1);
const apres = await provider.getBalance(adrAlice, recu.blockNumber);

console.log("Bloc", recu.blockNumber, "Gaz", recu.gasUsed);
console.log("Prix effectif (wei)", recu.gasPrice);
console.log("Frais (ETH)", ethers.formatEther(recu.gasUsed * recu.gasPrice));
console.log("Alice a perdu", ethers.formatEther(avant - apres));
console.log("Bob", ethers.formatEther(await provider.getBalance(bob.address)));
console.log("Nonce Alice", await provider.getTransactionCount(adrAlice));