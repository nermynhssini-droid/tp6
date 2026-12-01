import { ethers } from "ethers";
const provider = new ethers.JsonRpcProvider("http://127.0.0.1:8545");
const alice = await provider.getSigner(0);
const bobAddr = ethers.Wallet.createRandom().address;

await provider.send("evm_setAutomine", [false]);
for (let i = 0; i < 5; i++)
  await alice.sendTransaction({ to: bobAddr, value: 1n }); // ne pas faire tx.wait() ici !
await provider.send("evm_mine", []);
const b = await provider.send("eth_getBlockByNumber", ["latest", false]);
console.log(b.transactions.length);
await provider.send("evm_setAutomine", [true]); // à remettre