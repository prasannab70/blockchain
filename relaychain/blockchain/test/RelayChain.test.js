import { expect } from "chai";
import hre from "hardhat";
const { ethers } = hre;

describe("RelayChain", function () {
  let relayChain;
  let owner, verifier, unauthorized, submitter;

  beforeEach(async function () {
    [owner, verifier, unauthorized, submitter] = await ethers.getSigners();
    const RelayChain = await ethers.getContractFactory("RelayChain");
    relayChain = await RelayChain.deploy();
    await relayChain.waitForDeployment();
  });

  // Test 1: Should deploy with correct owner
  it("Should deploy with correct owner", async function () {
    expect(await relayChain.owner()).to.equal(owner.address);
  });

  // Test 2: Should submit a record successfully
  it("Should submit a record successfully", async function () {
    const tx = await relayChain
      .connect(submitter)
      .submitRecord(1, "abc123hash");
    await tx.wait();

    const record = await relayChain.getRecord(1);
    expect(record.dataHash).to.equal("abc123hash");
    expect(record.submittedBy).to.equal(submitter.address);
    expect(record.verified).to.equal(false);
    expect(record.rejected).to.equal(false);
    expect(await relayChain.recordCount()).to.equal(1);
  });

  // Test 3: Should verify a record when authorized
  it("Should verify a record when authorized", async function () {
    await relayChain.connect(submitter).submitRecord(1, "hash1");

    // Owner is authorized by default
    const tx = await relayChain.connect(owner).verifyRecord(1);
    await tx.wait();

    const record = await relayChain.getRecord(1);
    expect(record.verified).to.equal(true);
  });

  // Test 4: Should reject unauthorized verify attempt
  it("Should reject unauthorized verify attempt", async function () {
    await relayChain.connect(submitter).submitRecord(1, "hash1");

    await expect(
      relayChain.connect(unauthorized).verifyRecord(1)
    ).to.be.revertedWith("Not authorized");
  });

  // Test 5: Should reject a record when authorized
  it("Should reject a record when authorized", async function () {
    await relayChain.connect(submitter).submitRecord(1, "hash1");

    const tx = await relayChain.connect(owner).rejectRecord(1);
    await tx.wait();

    const record = await relayChain.getRecord(1);
    expect(record.rejected).to.equal(true);
  });

  // Test 6: Should return correct record data from getRecord
  it("Should return correct record data from getRecord", async function () {
    await relayChain.connect(submitter).submitRecord(42, "unique_hash_42");

    const record = await relayChain.getRecord(42);
    expect(record.dataHash).to.equal("unique_hash_42");
    expect(record.submittedBy).to.equal(submitter.address);
    expect(record.verified).to.equal(false);
    expect(record.rejected).to.equal(false);
    expect(record.timestamp).to.be.gt(0);
  });

  // Test 7: Should return verified IDs array after verifications
  it("Should return verified IDs array after verifications", async function () {
    await relayChain.connect(submitter).submitRecord(10, "h10");
    await relayChain.connect(submitter).submitRecord(20, "h20");
    await relayChain.connect(submitter).submitRecord(30, "h30");

    await relayChain.connect(owner).verifyRecord(10);
    await relayChain.connect(owner).verifyRecord(30);

    const verifiedIds = await relayChain.getVerifiedIds();
    expect(verifiedIds.length).to.equal(2);
    expect(verifiedIds[0]).to.equal(10);
    expect(verifiedIds[1]).to.equal(30);
  });

  // Test 8: Should add and remove authorized verifiers
  it("Should add and remove authorized verifiers", async function () {
    // Add verifier
    await relayChain.connect(owner).addAuthorized(verifier.address);
    expect(await relayChain.authorizedVerifiers(verifier.address)).to.equal(
      true
    );

    // Verifier can now verify
    await relayChain.connect(submitter).submitRecord(1, "hash1");
    await relayChain.connect(verifier).verifyRecord(1);
    const record = await relayChain.getRecord(1);
    expect(record.verified).to.equal(true);

    // Remove verifier
    await relayChain.connect(owner).removeAuthorized(verifier.address);
    expect(await relayChain.authorizedVerifiers(verifier.address)).to.equal(
      false
    );

    // Verifier can no longer verify
    await relayChain.connect(submitter).submitRecord(2, "hash2");
    await expect(
      relayChain.connect(verifier).verifyRecord(2)
    ).to.be.revertedWith("Not authorized");
  });
});
