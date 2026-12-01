import { ethers } from "ethers";
const w = ethers.Wallet.createRandom();
console.log("privée ", w.privateKey);
console.log("publique", w.signingKey.publicKey);
console.log("adresse ", w.address);
console.log("phrase ", w.mnemonic.phrase);